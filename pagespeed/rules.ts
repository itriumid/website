// What the PageSpeed Worker decides, apart from Cloudflare so it can be tested in Node: which sites
// are measured and how, what a PageSpeed answer says in the few numbers the site shows, whether a
// measurement can be trusted, how calls to Google are spaced out, and what a visitor may check.

export type Strategy = 'mobile' | 'desktop';
export const STRATEGIES: readonly Strategy[] = ['mobile', 'desktop'];

/**
 * The sites whose scores itrium.id shows. Our own products are measured every day. A client's
 * site is measured again only when we have changed it: its build file says which commit is live,
 * and articles its team publishes don't change that.
 */
export type Site =
	| { id: string; name: string; url: string; kind: 'ours' }
	| { id: string; name: string; url: string; kind: 'client'; build: string };

export const SITES: readonly Site[] = [
	{ id: 'itrium', name: 'itrium.id', url: 'https://itrium.id/', kind: 'ours' },
	{ id: 'flint', name: 'Flint', url: 'https://flint.itrium.id/', kind: 'ours' },
	{ id: 'amber', name: 'Amber', url: 'https://amber.itrium.id/', kind: 'ours' },
	{
		id: 'lintech',
		name: 'Lintech Energy Shipping',
		url: 'https://lintechshipping.co.id/',
		kind: 'client',
		build: 'https://lintechshipping.co.id/build.txt'
	}
];

/** One measurement, phone or computer, in the numbers the site shows. */
export type Summary = {
	strategy: Strategy;
	/** The address measured, after any redirect. */
	url: string;
	/** When Google measured it (ISO 8601). */
	measuredAt: string;
	/** Each out of 100. */
	scores: { performance: number; accessibility: number; bestPractices: number; seo: number };
	/** Milliseconds, except `shift`, which is Cumulative Layout Shift and has no unit. */
	timings: {
		firstPaint: number;
		largestPaint: number;
		blocking: number;
		shift: number;
		speedIndex: number;
	};
	/** The Lighthouse version that measured it: a new major version can score differently. */
	lighthouse: string | null;
	/*
	 * The rest is null when the answer didn't say: shown as unknown, never as zero or none, so a
	 * change in Google's answer can't make a page look lighter or cleaner than it is.
	 */
	/** Everything the page downloaded, in bytes. */
	bytes: number | null;
	/** Other companies the page loads something from, with what kind of company each is. */
	others: { name: string; category: string | null }[] | null;
	/** Cookies set by other companies. */
	cookies: number | null;
	/** Accessibility checks the page fails, each with how many places fail it. */
	problems: { id: string; count: number; title?: string }[] | null;
};

/** What itrium.id keeps for a site: the last measurement it trusts, on both. */
export type Kept = {
	mobile: Summary;
	desktop: Summary;
	/** For a client's site, the commit that was live when it was measured. */
	commit?: string;
};

/** A run of failures for a site: when they began, and whether its owner has been told. */
export type Failures = { since: string; count: number; told: boolean };

// The parts of a PageSpeed answer read here. Everything else in it is ignored.
type Audit = {
	score: number | null;
	title?: string;
	numericValue?: number;
	details?: { items?: unknown[] };
};
export type Answer = {
	error?: { code?: number; message?: string };
	lighthouseResult?: {
		requestedUrl?: string;
		finalDisplayedUrl?: string;
		fetchTime?: string;
		lighthouseVersion?: string;
		runtimeError?: { code?: string };
		configSettings?: { formFactor?: string };
		categories?: {
			[id: string]: { score: number | null; auditRefs?: { id: string; weight: number }[] };
		};
		audits?: { [id: string]: Audit };
		entities?: { name: string; isFirstParty?: boolean; category?: string }[];
	};
};

const CATEGORIES = {
	performance: 'performance',
	accessibility: 'accessibility',
	bestPractices: 'best-practices',
	seo: 'seo'
} as const;

const TIMINGS = {
	firstPaint: 'first-contentful-paint',
	largestPaint: 'largest-contentful-paint',
	blocking: 'total-blocking-time',
	shift: 'cumulative-layout-shift',
	speedIndex: 'speed-index'
} as const;

/**
 * The parts of the answer to send back. Google can't pick fields inside the audits, but leaving
 * out the screenshots and the rest makes the answer about a third smaller.
 */
const FIELDS =
	'lighthouseResult(requestedUrl,finalDisplayedUrl,fetchTime,lighthouseVersion,runtimeError,' +
	'categories,audits,' +
	'entities(name,isFirstParty,category))';

/** How long to wait for Google's answer before counting it a failure. A slow failure otherwise
 * holds on for two minutes, and that time is paid for. */
export const TIMEOUT = 60_000;

/** The address that asks Google to measure a page on phone or computer, in every category. */
export function request(url: string, strategy: Strategy, key: string): string {
	const query = new URLSearchParams({ url, strategy, key, fields: FIELDS });
	for (const category of Object.values(CATEGORIES)) query.append('category', category);
	return `https://www.googleapis.com/pagespeedonline/v5/runPagespeed?${query}`;
}

/**
 * Why an answer can't be trusted, or null when it can. Google reporting an error, Lighthouse
 * failing to load the page, a page that answered with an error status (a flaky connection, a
 * server down for a minute), a missing score, or a measurement of another site than the one
 * asked for (a redirect to a parked page or a challenge) all mean the numbers aren't the site's.
 * A visitor's own site may redirect anywhere it likes (`sameSite` false): that's still their site.
 */
export function distrust(answer: Answer, asked: string, sameSite = true): string | null {
	if (answer.error) return `Google answered ${answer.error.code ?? 'an error'}`;
	const result = answer.lighthouseResult;
	if (!result) return 'no measurement in the answer';
	if (result.runtimeError?.code) return `Lighthouse failed: ${result.runtimeError.code}`;
	if (result.audits?.['http-status-code']?.score === 0) return 'the page answered with an error';
	// A score outside 0 to 1, or a time that isn't a finite, positive number, means Google's answer
	// has changed shape, not that the page got a strange score.
	for (const id of Object.values(CATEGORIES)) {
		const score = result.categories?.[id]?.score;
		if (typeof score !== 'number') return `no ${id} score`;
		if (!(score >= 0 && score <= 1)) return `${id} score out of range: ${score}`;
	}
	for (const id of Object.values(TIMINGS)) {
		const value = result.audits?.[id]?.numericValue;
		if (typeof value !== 'number') return `no ${id}`;
		if (!Number.isFinite(value) || value < 0) return `${id} out of range: ${value}`;
	}
	if (!result.fetchTime || !result.finalDisplayedUrl) return 'no time or address measured';
	if (sameSite && host(result.finalDisplayedUrl) !== host(asked)) {
		return `measured ${host(result.finalDisplayedUrl)} instead`;
	}
	return null;
}

/** The numbers the site shows, from an answer `distrust` accepted. */
export function summarize(answer: Answer, strategy: Strategy): Summary {
	const result = answer.lighthouseResult!;
	const audits = result.audits!;
	const score = (id: string) => Math.round(result.categories![id].score! * 100);
	const value = (id: string) => audits[id].numericValue!;
	const references = result.categories!.accessibility.auditRefs;
	// A weighted check missing from the answer leaves the list unknown, rather than passed.
	const complete = references?.every(({ id, weight }) => weight <= 0 || id in audits) ?? false;
	const problems = (complete ? references : undefined)
		?.filter(({ id, weight }) => {
			// A check that doesn't apply to the page has no score; it isn't failed.
			const score = audits[id]?.score;
			return weight > 0 && typeof score === 'number' && score < 1;
		})
		.map(({ id }) => ({
			id,
			count: Math.max(1, audits[id].details?.items?.length ?? 1),
			// Google's own name for the check, shown where content.ts has no plain one.
			...(typeof audits[id].title === 'string'
				? { title: audits[id].title.replace(/`/g, '').slice(0, 200) }
				: {})
		}));
	return {
		strategy,
		// Without its query, which a redirect may have added, as the address typed is kept without.
		url: result.finalDisplayedUrl!.split(/[?#]/)[0],
		measuredAt: result.fetchTime!,
		scores: {
			performance: score(CATEGORIES.performance),
			accessibility: score(CATEGORIES.accessibility),
			bestPractices: score(CATEGORIES.bestPractices),
			seo: score(CATEGORIES.seo)
		},
		timings: {
			firstPaint: Math.round(value(TIMINGS.firstPaint)),
			largestPaint: Math.round(value(TIMINGS.largestPaint)),
			blocking: Math.round(value(TIMINGS.blocking)),
			shift: Math.round(value(TIMINGS.shift) * 1000) / 1000,
			speedIndex: Math.round(value(TIMINGS.speedIndex))
		},
		lighthouse: result.lighthouseVersion ?? null,
		bytes: known(audits['total-byte-weight']?.numericValue, Math.round),
		others:
			result.entities
				?.filter((entity) => !entity.isFirstParty)
				.map((entity) => ({ name: entity.name, category: entity.category ?? null })) ?? null,
		// A page with no cookies from others passes the audit with no items listed.
		cookies: cookieCount(audits['third-party-cookies']),
		problems: problems ?? null
	};
}

/**
 * How many points of performance a new measurement may fall below the last trusted one before
 * it's measured again. Lighthouse varies a few points from run to run; a bigger fall is more often
 * a bad run than a worse site.
 */
export const DROP = 10;
/** Measurements of one site and strategy in one go, at most, counting the first. */
export const ATTEMPTS = 3;

/**
 * Which of a run of measurements to keep. The first that doesn't fall more than `DROP` below the
 * last trusted one is kept at once (`done`). After `ATTEMPTS`, the median by performance of those
 * taken is kept: if the site really got slower, every run says so, and the number shown follows.
 * With nothing trusted to keep, nothing is (`null`), and the last trusted measurement stays.
 */
export function choose(
	runs: Summary[],
	previous: Summary | undefined,
	attempts: number
): { keep: Summary | null; done: boolean } {
	const steady = runs.find(
		(run) => !previous || run.scores.performance >= previous.scores.performance - DROP
	);
	if (steady) return { keep: steady, done: true };
	if (attempts < ATTEMPTS) return { keep: null, done: false };
	if (runs.length === 0) return { keep: null, done: true };
	const sorted = [...runs].sort((a, b) => a.scores.performance - b.scores.performance);
	return { keep: sorted[Math.floor((sorted.length - 1) / 2)], done: true };
}

/** Days of failure in a row after which the site's owner is told, once, until it recovers. */
export const TELL_AFTER = 2;

/** The failure record after a day that failed (`ok` false) or succeeded, and whether to tell. */
export function tally(
	failures: Failures | undefined,
	ok: boolean,
	now: string
): { failures: Failures | undefined; tell: 'failing' | 'recovered' | null } {
	if (ok) return { failures: undefined, tell: failures?.told ? 'recovered' : null };
	const next = failures
		? { ...failures, count: failures.count + 1 }
		: { since: now, count: 1, told: false };
	if (next.count >= TELL_AFTER && !next.told) {
		return { failures: { ...next, told: true }, tell: 'failing' };
	}
	return { failures: next, tell: null };
}

/** The commit a client's build file names: its first word, if it looks like a commit. */
export function commit(build: string): string | null {
	const word = build.trim().split(/\s+/)[0] ?? '';
	return /^[0-9a-f]{7,40}$/.test(word) ? word : null;
}

/*
 * Spacing calls to Google. PageSpeed allows a few hundred calls per 100 seconds per key, and
 * reports a lower limit per caller too, so calls are kept to one every `SPACING` milliseconds
 * whoever makes them. Each caller is given the next free moment; a visitor who'd wait longer
 * than `LONGEST` is told it's busy instead.
 */
export const SPACING = 2000;
export const LONGEST = 60_000;

/** The moment a call may start, given the next free one, and the next free one after it. */
export function reserve(
	next: number,
	now: number,
	calls: number
): { start: number; next: number; ahead: number } {
	const start = Math.max(next, now);
	return {
		start,
		next: start + calls * SPACING,
		// Calls waiting before this one, counted as checks of two calls each.
		ahead: Math.ceil((start - now) / SPACING / 2)
	};
}

/*
 * How much visitors may use. The free plan's daily allowances are shared with every other Itrium
 * Worker, and the tightest for this one is Durable Object time: each call to Google keeps one
 * waiting, about 2.5 GB-seconds a call and 7.5 at most (`TIMEOUT`), of 13,000 a day for the whole
 * account. 250 calls a day is about 5% of it, 14% if every call ran to the timeout. Raise it with
 * a paid plan.
 */
export const CALLS_PER_DAY = 250;
/** Checks one visitor (one address) may start in a day. Many phones share an address on mobile
 * networks, so it isn't lower. */
export const CHECKS_PER_VISITOR = 5;

/** Today's date in Jakarta, when the counts start again. */
export function today(now: number): string {
	return new Date(now + 7 * 3600_000).toISOString().slice(0, 10);
}

/** The next midnight in Jakarta, in milliseconds. */
export function midnight(now: number): number {
	return Date.parse(`${today(now)}T00:00:00Z`) - 7 * 3600_000 + 24 * 3600_000;
}

/** Whether a visitor may start a check of `calls` calls, given today's counts. */
export function admit(total: number, mine: number, calls: number): 'ok' | 'visitor' | 'everyone' {
	if (total + calls > CALLS_PER_DAY) return 'everyone';
	if (mine >= CHECKS_PER_VISITOR) return 'visitor';
	return 'ok';
}

/**
 * The address a visitor typed, made whole, or why it can't be checked. A bare name gets https://.
 * Only public web addresses: no other schemes, no names without a dot, no addresses by number, no
 * local names, no passwords in the address, no other ports.
 */
export function address(typed: string): { url: string } | { reason: string } {
	const text = typed.trim();
	if (!text) return { reason: 'empty' };
	if (text.length > 2000) return { reason: 'too long' };
	let url: URL;
	try {
		url = new URL(/^[a-z][a-z0-9+.-]*:/i.test(text) ? text : `https://${text}`);
	} catch {
		return { reason: 'not an address' };
	}
	if (url.protocol !== 'https:' && url.protocol !== 'http:') return { reason: 'not a web address' };
	if (url.username || url.password) return { reason: 'has a password' };
	if (url.port) return { reason: 'has a port' };
	const name = url.hostname.toLowerCase();
	if (!name.includes('.') || name.endsWith('.')) return { reason: 'not a public name' };
	if (/^[\d.]+$/.test(name) || name.startsWith('[')) return { reason: 'a number, not a name' };
	if (/(^|\.)(localhost|local|internal|home|lan|test|example|invalid)$/.test(name)) {
		return { reason: 'not a public name' };
	}
	// A query can carry a name or a token; it's never sent to Google, and so never kept in a link.
	url.hash = '';
	url.search = '';
	return { url: url.href };
}

function known<T>(value: number | undefined, shape: (value: number) => T): T | null {
	return typeof value === 'number' && Number.isFinite(value) && value >= 0 ? shape(value) : null;
}

function cookieCount(audit: Audit | undefined): number | null {
	if (!audit || (audit.score === null && !audit.details)) return null;
	const items = audit.details?.items;
	if (items) return items.length;
	// Passed with nothing listed means none; failed with nothing listed says nothing of how many.
	return audit.score === 1 ? 0 : null;
}

function host(url: string): string {
	try {
		return new URL(url).hostname.replace(/^www\./, '');
	} catch {
		return '';
	}
}
