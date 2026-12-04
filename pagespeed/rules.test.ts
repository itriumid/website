import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import {
	ATTEMPTS,
	CALLS_PER_DAY,
	CHECKS_PER_VISITOR,
	DROP,
	LONGEST,
	SPACING,
	TELL_AFTER,
	address,
	admit,
	choose,
	commit,
	distrust,
	request,
	reserve,
	summarize,
	tally,
	today,
	midnight,
	type Summary
} from './rules.js';

const fixture = (name: string) =>
	JSON.parse(readFileSync(new URL(`./fixtures/${name}.json`, import.meta.url), 'utf8'));

const itrium = fixture('itrium-mobile');
const flint = fixture('flint-desktop');
const tracked = fixture('tracked-mobile');

describe('request', () => {
	it('asks for every category, on the strategy given', () => {
		const url = new URL(request('https://itrium.id/', 'mobile', 'secret'));
		expect(url.searchParams.get('strategy')).toBe('mobile');
		expect(url.searchParams.get('fields')).not.toMatch(/Screenshot/);
		expect(url.searchParams.getAll('category')).toEqual([
			'performance',
			'accessibility',
			'best-practices',
			'seo'
		]);
	});
});

describe('distrust', () => {
	it('trusts real answers', () => {
		expect(distrust(itrium, 'https://itrium.id/')).toBeNull();
		expect(distrust(flint, 'https://flint.itrium.id/')).toBeNull();
	});

	it('refuses an error from Google', () => {
		expect(distrust({ error: { code: 500 } }, 'https://itrium.id/')).toMatch(/500/);
	});

	it('refuses a page Lighthouse could not load', () => {
		const failed = structuredClone(itrium);
		failed.lighthouseResult.runtimeError = { code: 'FAILED_DOCUMENT_REQUEST' };
		expect(distrust(failed, 'https://itrium.id/')).toMatch(/FAILED_DOCUMENT_REQUEST/);
	});

	it('refuses a page that answered with an error', () => {
		const down = structuredClone(itrium);
		down.lighthouseResult.audits['http-status-code'] = { score: 0 };
		expect(distrust(down, 'https://itrium.id/')).toMatch(/error/);
	});

	it('refuses a missing score', () => {
		const partial = structuredClone(itrium);
		partial.lighthouseResult.categories.performance.score = null;
		expect(distrust(partial, 'https://itrium.id/')).toMatch(/performance/);
	});

	it('refuses a score or a time out of range, which means the answer changed shape', () => {
		const strange = structuredClone(itrium);
		strange.lighthouseResult.categories.seo.score = 97;
		expect(distrust(strange, 'https://itrium.id/')).toMatch(/seo score out of range/);
		const negative = structuredClone(itrium);
		negative.lighthouseResult.audits['speed-index'].numericValue = -1;
		expect(distrust(negative, 'https://itrium.id/')).toMatch(/speed-index out of range/);
	});

	it('refuses a measurement of another site, unless the site is a visitor’s', () => {
		expect(distrust(itrium, 'https://flint.itrium.id/')).toMatch(/instead/);
		expect(distrust(itrium, 'https://flint.itrium.id/', false)).toBeNull();
	});
});

describe('summarize', () => {
	it('reads a fast, clean site', () => {
		const summary = summarize(itrium, 'mobile');
		expect(summary.scores).toEqual({
			performance: 100,
			accessibility: 100,
			bestPractices: 100,
			seo: 100
		});
		expect(summary.others).toEqual([]);
		expect(summary.cookies).toBe(0);
		expect(summary.problems).toEqual([]);
		expect(summary.bytes).toBeGreaterThan(0);
	});

	it('keeps the final address without a query a redirect added', () => {
		const redirected = structuredClone(itrium);
		redirected.lighthouseResult.finalDisplayedUrl = 'https://itrium.id/?session=abc#top';
		expect(summarize(redirected, 'mobile').url).toBe('https://itrium.id/');
	});

	it('records the Lighthouse version', () => {
		expect(summarize(itrium, 'mobile').lighthouse).toBe('13.6.0');
	});

	it('says unknown, never none, when the answer leaves something out', () => {
		const sparse = structuredClone(tracked);
		delete sparse.lighthouseResult.entities;
		delete sparse.lighthouseResult.audits['total-byte-weight'];
		delete sparse.lighthouseResult.audits['third-party-cookies'];
		delete sparse.lighthouseResult.categories.accessibility.auditRefs;
		const summary = summarize(sparse, 'mobile');
		expect(summary.others).toBeNull();
		expect(summary.bytes).toBeNull();
		expect(summary.cookies).toBeNull();
		expect(summary.problems).toBeNull();
		expect(summary.scores.performance).toBe(27);
	});

	it('says the problems are unknown when a weighted check is missing from the answer', () => {
		const partial = structuredClone(flint);
		delete partial.lighthouseResult.audits['heading-order'];
		expect(summarize(partial, 'desktop').problems).toBeNull();
	});

	it('says cookies are unknown when the check failed without listing them', () => {
		const partial = structuredClone(tracked);
		delete partial.lighthouseResult.audits['third-party-cookies'].details;
		partial.lighthouseResult.audits['third-party-cookies'].score = 0;
		expect(summarize(partial, 'mobile').cookies).toBeNull();
		partial.lighthouseResult.audits['third-party-cookies'].score = 1;
		expect(summarize(partial, 'mobile').cookies).toBe(0);
	});

	it('names the accessibility checks a site fails', () => {
		const summary = summarize(flint, 'desktop');
		expect(summary.scores.accessibility).toBe(98);
		expect(summary.problems?.map(({ id }) => id)).toContain('heading-order');
	});

	it('lists other companies and their cookies on a tracked site', () => {
		const summary = summarize(tracked, 'mobile');
		expect(summary.scores.performance).toBe(27);
		expect(summary.scores.accessibility).toBe(72);
		expect(summary.others?.length).toBeGreaterThan(5);
		expect(summary.others?.some(({ category }) => category === 'ad')).toBe(true);
		expect(summary.cookies).toBeGreaterThan(0);
		expect(summary.problems).toHaveLength(8);
		for (const problem of summary.problems ?? []) expect(problem.count).toBeGreaterThanOrEqual(1);
	});
});

const run = (performance: number) => ({ scores: { performance } }) as unknown as Summary;

describe('choose', () => {
	it('keeps the first steady run at once', () => {
		const first = run(97);
		expect(choose([first], run(100), 1)).toEqual({ keep: first, done: true });
	});

	it('keeps anything when nothing was kept before', () => {
		const first = run(40);
		expect(choose([first], undefined, 1)).toEqual({ keep: first, done: true });
	});

	it('measures again after a fall bigger than DROP', () => {
		expect(choose([run(100 - DROP - 1)], run(100), 1)).toEqual({ keep: null, done: false });
	});

	it('keeps the median once every attempt fell', () => {
		const runs = [run(60), run(80), run(70)];
		expect(choose(runs, run(100), ATTEMPTS).keep).toBe(runs[2]);
	});

	it('keeps nothing when no attempt could be trusted', () => {
		expect(choose([], run(100), ATTEMPTS)).toEqual({ keep: null, done: true });
	});
});

describe('tally', () => {
	const now = '2026-12-03T20:00:00.000Z';

	it('tells once, after TELL_AFTER days of failure', () => {
		let failures;
		const tells = [];
		for (let day = 0; day < TELL_AFTER + 2; day++) {
			const result = tally(failures, false, now);
			failures = result.failures;
			tells.push(result.tell);
		}
		expect(tells.filter((tell) => tell === 'failing')).toHaveLength(1);
		expect(tells[TELL_AFTER - 1]).toBe('failing');
	});

	it('says it recovered only if it told it was failing', () => {
		expect(tally({ since: now, count: 1, told: false }, true, now).tell).toBeNull();
		expect(tally({ since: now, count: 3, told: true }, true, now)).toEqual({
			failures: undefined,
			tell: 'recovered'
		});
	});
});

describe('commit', () => {
	it('reads the first word when it is a commit', () => {
		expect(commit('3d79e6a1f2 2026-12-03T10:00:00Z\n')).toBe('3d79e6a1f2');
	});

	it('refuses anything else', () => {
		expect(commit('<!DOCTYPE html>')).toBeNull();
		expect(commit('')).toBeNull();
	});
});

describe('reserve', () => {
	it('starts at once when nothing waits', () => {
		expect(reserve(0, 1000, 2)).toEqual({ start: 1000, next: 1000 + 2 * SPACING, ahead: 0 });
	});

	it('queues behind earlier calls, counting checks ahead', () => {
		const result = reserve(1000 + 4 * SPACING, 1000, 2);
		expect(result.start).toBe(1000 + 4 * SPACING);
		expect(result.ahead).toBe(2);
		expect(result.start - 1000).toBeLessThanOrEqual(LONGEST);
	});
});

describe('admit', () => {
	it('lets a visitor check until their day’s checks are used', () => {
		expect(admit(0, CHECKS_PER_VISITOR - 1, 2)).toBe('ok');
		expect(admit(0, CHECKS_PER_VISITOR, 2)).toBe('visitor');
	});

	it('stops everyone once the day’s calls are used', () => {
		expect(admit(CALLS_PER_DAY - 2, 0, 2)).toBe('ok');
		expect(admit(CALLS_PER_DAY - 1, 0, 2)).toBe('everyone');
	});
});

describe('today and midnight', () => {
	it('follow Jakarta’s day', () => {
		// 23:30 UTC on 3 December is 06:30 on 4 December in Jakarta.
		const now = Date.parse('2026-12-03T23:30:00Z');
		expect(today(now)).toBe('2026-12-04');
		expect(new Date(midnight(now)).toISOString()).toBe('2026-12-04T17:00:00.000Z');
		expect(today(Date.parse('2026-12-03T16:59:59Z'))).toBe('2026-12-03');
	});
});

describe('address', () => {
	it('makes a bare name whole', () => {
		expect(address(' lintechshipping.co.id ')).toEqual({ url: 'https://lintechshipping.co.id/' });
		expect(address('http://shop.co.id/about#team')).toEqual({ url: 'http://shop.co.id/about' });
		expect(address('shop.co.id/order?email=a@b.id&token=x')).toEqual({
			url: 'https://shop.co.id/order'
		});
	});

	it.each([
		'',
		'localhost',
		'http://localhost:3000',
		'192.168.1.1',
		'http://[::1]/',
		'ftp://files.co.id',
		'javascript:alert(1)',
		'https://user:pass@site.co.id',
		'printer.local',
		'https://site.co.id:8443/'
	])('refuses %j', (typed) => {
		expect('reason' in address(typed)).toBe(true);
	});
});
