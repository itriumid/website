// The PageSpeed Worker's two jobs, with Cloudflare handed in so Node can test them: measuring our
// sites each day, and checking a visitor's site once. `index.ts` supplies the real measurements,
// storage, clock and email; the tests supply stand-ins.

import {
	ATTEMPTS,
	SITES,
	STRATEGIES,
	choose,
	commit,
	distrust,
	request,
	summarize,
	tally,
	type Answer,
	type Failures,
	type Kept,
	type Site,
	type Strategy,
	type Summary
} from './rules.js';

/** What the jobs need from the world around them. */
export type World = {
	/** Fetches a client's build file. */
	fetch: (url: string) => Promise<Response>;
	/** One measurement by Google, or why it can't be trusted: `measure` below, after waiting a
	 * turn. */
	measure: (url: string, strategy: Strategy, sameSite: boolean) => Promise<Summary | string>;
	/** The scores and failure records itrium.id shares with this Worker. */
	store: {
		get: (key: string) => Promise<string | null>;
		put: (key: string, value: string) => Promise<void>;
		delete: (key: string) => Promise<void>;
	};
	now: () => Date;
	/** Waits, between attempts. */
	wait: (milliseconds: number) => Promise<void>;
	/** Tells the owner something, by email. */
	tell: (subject: string, text: string) => Promise<void>;
};

/** How long to wait before measuring again after a measurement that couldn't be trusted. */
export const PAUSE = 30_000;
/**
 * How long the daily run may keep starting measurements. A Cron Trigger stops after 15 minutes;
 * past this, a measurement already started can still wait its turn (`LONGEST`) and time out
 * (`TIMEOUT`), and every outcome and the board are still written in time.
 */
export const BUDGET = 10 * 60_000;

/** Where a site's scores and its run of failures are kept. */
export const scoresKey = (id: string) => `scores:${id}`;
/** Every site's kept scores in one value, so a page that shows them reads KV once. */
export const BOARD = 'scores';
export type Board = { [id: string]: Kept };
export const failuresKey = (id: string) => `failures:${id}`;

/**
 * One measurement, or why it can't be trusted. Anything unexpected counts as untrusted. Google's
 * answer is large, so on Cloudflare this runs in a Durable Object of its own, which has the CPU
 * time to read it, and only the summary comes back.
 */
export async function measure(
	fetch: (url: string) => Promise<Response>,
	key: string,
	url: string,
	strategy: Strategy,
	sameSite: boolean
): Promise<Summary | string> {
	try {
		const response = await fetch(request(url, strategy, key));
		if (response.status === 429) return 'Google is limiting calls';
		// An error's body never gets a say in the scores, however it's shaped.
		if (!response.ok) return `Google answered ${response.status}`;
		const answer = (await response
			.json()
			.catch(() => ({ error: { code: response.status } }))) as Answer;
		const reason = distrust(answer, url, sameSite);
		return reason ?? summarize(answer, strategy);
	} catch (error) {
		return `could not reach Google: ${error instanceof Error ? error.message : 'unknown'}`;
	}
}

/**
 * The measurement to keep for one of our sites on one strategy, or null with the reasons none
 * could be. Measures up to `ATTEMPTS` times, pausing between, and lets `choose` decide.
 */
export async function measureSite(
	world: World,
	url: string,
	strategy: Strategy,
	previous: Summary | undefined,
	ends = Infinity
): Promise<{ keep: Summary | null; reasons: string[] }> {
	const runs: Summary[] = [];
	const reasons: string[] = [];
	for (let attempt = 1; attempt <= ATTEMPTS; attempt++) {
		const pause = attempt > 1 ? PAUSE : 0;
		if (world.now().getTime() + pause >= ends) {
			reasons.push('the day’s run was out of time');
			return { keep: choose(runs, previous, ATTEMPTS).keep, reasons };
		}
		if (pause) await world.wait(pause);
		const result = await world.measure(url, strategy, true);
		if (typeof result === 'string') reasons.push(result);
		else runs.push(result);
		const { keep, done } = choose(runs, previous, attempt);
		if (done) return { keep, reasons };
	}
	return { keep: null, reasons };
}

/** What happened to one site on one day, for the log and the tests. */
export type Outcome = {
	id: string;
	result: 'measured' | 'unchanged' | 'failed';
	reasons: string[];
};

/**
 * One site's daily measuring. Ours is measured; a client's only when its build file names a commit
 * other than the one measured last. A day counts as failed when anything that should have been
 * measured couldn't be, or a client's build file couldn't be read: the last trusted scores stay
 * either way. `kept` is the site's record afterwards, new or not.
 */
export async function measureDay(
	world: World,
	site: Site,
	ends = Infinity
): Promise<Outcome & { kept: Kept | undefined }> {
	const stored = await world.store.get(scoresKey(site.id));
	const kept: Kept | undefined = stored ? JSON.parse(stored) : undefined;
	const reasons: string[] = [];
	let live: string | undefined;

	if (site.kind === 'client') {
		live = (await readBuild(world, site.build)) ?? undefined;
		if (!live) reasons.push('its build file could not be read');
	}

	if (reasons.length) return { id: site.id, result: 'failed', reasons, kept };
	if (site.kind === 'client' && kept && kept.commit === live) {
		return { id: site.id, result: 'unchanged', reasons, kept };
	}
	const next: Partial<Kept> = { ...kept, ...(live ? { commit: live } : {}) };
	let complete = true;
	for (const strategy of STRATEGIES) {
		const { keep, reasons: why } = await measureSite(
			world,
			site.url,
			strategy,
			kept?.[strategy],
			ends
		);
		reasons.push(...why.map((reason) => `${strategy}: ${reason}`));
		if (keep) next[strategy] = keep;
		else complete = false;
	}
	// A client deployed while it was measured may have one strategy from each build.
	if (site.kind === 'client' && complete && (await readBuild(world, site.build)) !== live) {
		complete = false;
		reasons.push('its build changed while it was measured');
	}
	// Our own sites keep whichever strategy was measured, each dated. A client's scores change
	// only when both are measured for the same new commit, so its record never mixes two builds,
	// and a half-measured change is measured again tomorrow.
	let record = kept;
	if (next.mobile && next.desktop && (complete || site.kind !== 'client')) {
		record = next as Kept;
		await world.store.put(scoresKey(site.id), JSON.stringify(record));
	}
	return { id: site.id, result: complete ? 'measured' : 'failed', reasons, kept: record };
}

/**
 * Counts a site's day toward its run of failures, and after `TELL_AFTER` failed days tells the
 * owner, once, until it recovers. The record changes only after an email is sent, so one that
 * fails is sent again next time.
 */
export async function report(
	world: World,
	site: Site,
	outcome: Outcome,
	kept: Kept | undefined,
	published = true
) {
	const { reasons } = outcome;
	const failuresStored = await world.store.get(failuresKey(site.id));
	const failures: Failures | undefined = failuresStored ? JSON.parse(failuresStored) : undefined;
	const now = world.now().toISOString();
	const { failures: after, tell } = tally(failures, outcome.result !== 'failed', now);
	const send = (subject: string, text: string) =>
		world.tell(subject, text).then(
			() => true,
			() => false
		);
	let keepFailures = after;
	if (tell === 'failing') {
		const sent = await send(
			`${site.name}'s scores haven't been measured since ${after!.since.slice(0, 10)}`,
			[
				`PageSpeed couldn't measure ${site.url} for ${after!.count} days in a row.`,
				`itrium.id still shows the last scores it trusted, measured ${measuredAt(kept)}.`,
				'',
				'What went wrong today:',
				...reasons.map((reason) => `- ${reason}`),
				'',
				"You'll get one more email when it measures again."
			].join('\n')
		);
		if (!sent) {
			keepFailures = { ...after!, told: false };
			reasons.push('the email to the owner could not be sent');
		}
	} else if (tell === 'recovered' && !published) {
		// Told once the scores are on itrium.id: the failures stay until then.
		keepFailures = failures;
	} else if (tell === 'recovered') {
		const sent = await send(
			`${site.name}'s scores are being measured again`,
			outcome.result === 'unchanged'
				? `PageSpeed could read ${site.name}'s build again today. It hasn't changed, so itrium.id still shows the scores measured ${measuredAt(kept)}.`
				: `PageSpeed measured ${site.url} again today, and itrium.id shows the new scores within a minute.`
		);
		if (!sent) {
			keepFailures = failures;
			reasons.push('the email to the owner could not be sent');
		}
	}
	if (keepFailures) await world.store.put(failuresKey(site.id), JSON.stringify(keepFailures));
	else if (failures) await world.store.delete(failuresKey(site.id));
}

/** One site's whole daily turn: measured, then counted and told. */
export async function daily(
	world: World,
	site: Site,
	ends = Infinity
): Promise<Outcome & { kept: Kept | undefined }> {
	const outcome = await measureDay(world, site, ends);
	await report(world, site, outcome, outcome.kept);
	return outcome;
}

/**
 * Every site's daily turn, in three steps. Each site is measured, one after another, so one site's
 * trouble can't stop the others, and within `BUDGET`, so a slow day still gets through every
 * step. Then the board is written, from the records the turns kept (not read back from KV, which
 * may not show a write at once), on top of the last board, so a site that couldn't be read keeps
 * its place. Only then is each day counted and the owner told, so a recovery email goes out with
 * the new scores already shown, and a site whose turn broke counts as a failed day too.
 */
export async function everyDay(world: World, sites: readonly Site[] = SITES): Promise<Outcome[]> {
	const ends = world.now().getTime() + BUDGET;
	const turns: { site: Site; outcome: Outcome; kept: Kept | undefined }[] = [];
	for (const site of sites) {
		try {
			const { kept, ...outcome } = await measureDay(world, site, ends);
			turns.push({ site, outcome, kept });
		} catch (error) {
			const reason = error instanceof Error ? error.message : 'unknown';
			turns.push({
				site,
				outcome: { id: site.id, result: 'failed', reasons: [reason] },
				kept: undefined
			});
		}
	}
	let board: Board | null = {};
	try {
		const last = JSON.parse((await world.store.get(BOARD)) ?? '{}') as Board;
		for (const { id } of sites) if (last[id]) board[id] = last[id];
	} catch {
		// With the last board unreadable, it's rebuilt only if every site has its record in hand;
		// otherwise it stays as it is rather than lose a site's last trusted scores.
		board = turns.every(({ kept }) => kept) ? {} : null;
	}
	if (board) for (const { site, kept } of turns) if (kept) board[site.id] = kept;
	// Nothing at all to show is never written over what's shown now. A board that can't be written
	// still leaves every day counted; only recovery emails wait, since they say the scores show.
	let published = false;
	if (board && Object.keys(board).length) {
		published = await world.store.put(BOARD, JSON.stringify(board)).then(
			() => true,
			() => false
		);
	}
	if (board && Object.keys(board).length && !published) {
		for (const { outcome } of turns) outcome.reasons.push('the board could not be written');
	}
	for (const { site, outcome, kept } of turns) {
		try {
			await report(world, site, outcome, kept, published);
		} catch (error) {
			outcome.reasons.push(
				`its failures could not be counted: ${error instanceof Error ? error.message : 'unknown'}`
			);
		}
	}
	return turns.map(({ outcome }) => outcome);
}

/**
 * A visitor's site, on phone and computer at once. One more try for a strategy whose answer
 * couldn't be trusted, since a visitor waits for it; nothing is kept afterwards.
 */
export async function visitorCheck(
	world: World,
	url: string
): Promise<{ mobile: Summary; desktop: Summary } | { reason: string }> {
	const once = async (strategy: Strategy) => {
		const first = await world.measure(url, strategy, false);
		return typeof first === 'string' ? world.measure(url, strategy, false) : first;
	};
	const [mobile, desktop] = await Promise.all(STRATEGIES.map(once));
	if (typeof mobile === 'string') return { reason: mobile };
	if (typeof desktop === 'string') return { reason: desktop };
	return { mobile, desktop };
}

async function readBuild(world: World, url: string): Promise<string | null> {
	try {
		const response = await world.fetch(`${url}?${world.now().getTime()}`);
		if (!response.ok) return null;
		return commit(await response.text());
	} catch {
		return null;
	}
}

function measuredAt(kept: Kept | undefined): string {
	return kept ? kept.mobile.measuredAt.slice(0, 10) : 'never';
}
