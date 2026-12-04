import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { everyPage } from './headers.js';

describe('everyPage', () => {
	const headers = new Map(everyPage(readFileSync('_headers', 'utf8')));

	it('reads the policy and the cache rule rendered pages need', () => {
		expect(headers.get('Content-Security-Policy')).toMatch(/default-src 'none'/);
		expect(headers.get('Cache-Control')).toMatch(/\bno-transform\b/);
		expect(headers.get('X-Content-Type-Options')).toBe('nosniff');
	});

	it('reads only the /* block, and skips comments', () => {
		const file = '# note\n/*\n  A: 1\n# inside: no\n  B: two: parts\n/other\n  C: 3\n';
		expect(everyPage(file)).toEqual([
			['A', '1'],
			['B', 'two: parts']
		]);
	});
});
