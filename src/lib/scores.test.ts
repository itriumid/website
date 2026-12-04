import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { summarize } from '../../pagespeed/rules.js';
import { measured, shows } from './scores.js';

describe('measured', () => {
	const at = '2026-12-02T20:05:00Z'; // 03:05 on 3 December in Jakarta
	it('says this morning on the day it was measured, in Jakarta', () => {
		expect(measured(at, new Date('2026-12-03T15:00:00Z'))).toEqual({
			fresh: true,
			when: 'this morning'
		});
	});
	it('says yesterday the next day, before that morning’s run', () => {
		expect(measured(at, new Date('2026-12-03T18:00:00Z')).when).toBe('yesterday');
	});
	it('gives the date, and says it is stale, after that', () => {
		expect(measured(at, new Date('2026-12-06T10:00:00Z'))).toEqual({
			fresh: false,
			when: 'on 3 December'
		});
	});
});

describe('shows', () => {
	it('writes the first paint in seconds', () => {
		const summary = summarize(
			JSON.parse(readFileSync('pagespeed/fixtures/itrium-mobile.json', 'utf8')),
			'mobile'
		);
		expect(shows(summary)).toMatch(/^\d+\.\d seconds$/);
	});
});
