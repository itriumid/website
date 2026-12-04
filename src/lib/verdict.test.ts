import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { summarize } from '../../pagespeed/rules.js';
import { day, ours, places, receipt, size, verdict, when } from './verdict.js';

const fixture = (name: string) =>
	JSON.parse(readFileSync(`pagespeed/fixtures/${name}.json`, 'utf8'));
const tracked = summarize(fixture('tracked-mobile'), 'mobile');
const clean = summarize(fixture('itrium-mobile'), 'mobile');

describe('verdict', () => {
	it('says how long a slow site makes people wait, and who watches', () => {
		const { headline } = verdict('https://www.example.com/', tracked, tracked);
		expect(headline).toMatch(
			/^On a phone, people wait \d+\.\d seconds before example\.com shows them anything, and \d+ other companies see the visit\.$/
		);
	});

	it('says a quick, clean site is quick and unwatched', () => {
		const { headline, lead } = verdict('https://itrium.id/', clean, clean);
		expect(headline).toMatch(
			/^On a phone, itrium\.id shows something in \d\.\d seconds, and no other company sees the visit\.$/
		);
		expect(lead).toMatch(/found nothing some people can.t use/);
	});

	it('leaves out what Google did not say', () => {
		const sparse = { ...tracked, others: null, bytes: null, problems: null };
		const { headline, lead } = verdict('https://example.com/', sparse, sparse);
		expect(headline).not.toMatch(/compan/);
		expect(lead).not.toMatch(/downloads|places/);
	});
});

describe('receipt', () => {
	it('itemizes a visit, and says unknown rather than zero', () => {
		expect(receipt(tracked).every(({ value }) => value !== null)).toBe(true);
		const sparse = receipt({ ...tracked, bytes: null, others: null, problems: null });
		expect(sparse.filter(({ value }) => value === null)).toHaveLength(3);
	});
});

describe('places and size', () => {
	it('adds up every failing check', () => {
		expect(places(tracked)).toBeGreaterThanOrEqual(tracked.problems!.length);
		expect(places(clean)).toBe(0);
	});

	it('writes sizes the way people say them', () => {
		expect(size(180_000)).toBe('180 KB');
		expect(size(3_400_000)).toBe('3.4 MB');
	});
});

describe('ours', () => {
	it('says when itrium.id was measured', () => {
		const line = ours(clean, new Date(clean.measuredAt));
		expect(line).toMatch(/^For comparison, itrium\.id today: .*no other companies, 100 \/ 100\.$/);
		expect(ours(undefined, new Date())).toBeNull();
	});

	it('goes by the date in Jakarta, so a score from before midnight is not today', () => {
		const late = { ...clean, measuredAt: '2026-12-03T16:00:00Z' }; // 23:00 in Jakarta
		expect(ours(late, new Date('2026-12-03T16:30:00Z'))).toMatch(/itrium\.id today:/);
		expect(ours(late, new Date('2026-12-03T18:00:00Z'))).toMatch(/itrium\.id on 3 December:/);
	});
});

describe('when and day', () => {
	it('writes times in Jakarta', () => {
		expect(when('2026-12-03T07:05:00Z')).toBe('3 December 2026, 14:05 WIB');
		expect(day('2026-12-03T20:00:00Z')).toBe('4 December 2026');
	});
});
