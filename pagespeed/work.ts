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
	previous: Summary | undefined
): Promise<{ keep: Summary | null; reasons: string[] }> {
	const runs: Summary[] = [];
	const reasons: string[] = [];
	for (let attempt = 1; attempt <= ATTEMPTS; attempt++) {
		if (attempt > 1) await world.wait(PAUSE);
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
 * One site's daily turn. Ours is measured; a client's only when its build file names a commit
 * other than the one measured last. A day counts as failed when anything that should have been
 * measured couldn't be, or a client's build file couldn't be read: the last trusted scores stay
 * either way, and after `TELL_AFTER` such days the owner is told.
 */
export async function daily(world: World, site: Site): Promise<Outcome> {
	const stored = await world.store.get(scoresKey(site.id));
	const kept: Kept | undefined = stored ? JSON.parse(stored) : undefined;
	const reasons: string[] = [];
	let live: string | undefined;

	if (site.kind === 'client') {
		live = (await readBuild(world, site.build)) ?? undefined;
		if (!live) reasons.push('its build file could not be read');
	}

	let result: Outcome['result'];
	if (reasons.length) {
		result = 'failed';
	} else if (site.kind === 'client' && kept && kept.commit === live) {
		result = 'unchanged';
	} else {
		const next: Partial<Kept> = { ...kept, ...(live ? { commit: live } : {}) };
		let complete = true;
		for (const strategy of STRATEGIES) {
			const { keep, reasons: why } = await measureSite(world, site.url, strategy, kept?.[strategy]);
			reasons.push(...why.map((reason) => `${strategy}: ${reason}`));
			if (keep) next[strategy] = keep;
			else complete = false;
		}
		// A client's commit is recorded only once both are measured, so a half-measured change is
		// measured again tomorrow.
		if (!complete && live) next.commit = kept?.commit;
		if (next.mobile && next.desktop) {
			await world.store.put(scoresKey(site.id), JSON.stringify(next));
		}
		result = complete ? 'measured' : 'failed';
	}

	const failuresStored = await world.store.get(failuresKey(site.id));
	const failures: Failures | undefined = failuresStored ? JSON.parse(failuresStored) : undefined;
	const now = world.now().toISOString();
	const { failures: after, tell } = tally(failures, result !== 'failed', now);
	if (after) await world.store.put(failuresKey(site.id), JSON.stringify(after));
	else if (failures) await world.store.delete(failuresKey(site.id));
	if (tell === 'failing') {
		await world.tell(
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
	} else if (tell === 'recovered') {
		await world.tell(
			`${site.name}'s scores are being measured again`,
			`PageSpeed measured ${site.url} again today, and itrium.id shows the new scores.`
		);
	}
	return { id: site.id, result, reasons };
}

/** Every site's daily turn, one after another, so one site's trouble can't stop the others. */
export async function everyDay(world: World, sites: readonly Site[] = SITES): Promise<Outcome[]> {
	const outcomes: Outcome[] = [];
	for (const site of sites) {
		try {
			outcomes.push(await daily(world, site));
		} catch (error) {
			outcomes.push({
				id: site.id,
				result: 'failed',
				reasons: [error instanceof Error ? error.message : 'unknown']
			});
		}
	}
	const board: Board = {};
	for (const site of sites) {
		// One site's unreadable scores leave it off the board, not the others.
		try {
			const stored = await world.store.get(scoresKey(site.id));
			if (stored) board[site.id] = JSON.parse(stored);
		} catch {
			continue;
		}
	}
	await world.store.put(BOARD, JSON.stringify(board));
	return outcomes;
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
