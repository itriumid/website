// Development only: a check that pretends to be the PageSpeed Worker, from the fixtures, so the
// checker can be seen without Cloudflare. Addresses with "limit" in them are refused, with "fail"
// they fail, and with "quick" they are itrium.id's own measurement.

import { readFileSync } from 'node:fs';
import { summarize } from '../../../pagespeed/rules.js';
import type { Line } from './check.js';

const sleep = (milliseconds: number) => new Promise((resolve) => setTimeout(resolve, milliseconds));
const fixture = (name: string) =>
	JSON.parse(readFileSync(`pagespeed/fixtures/${name}.json`, 'utf8'));

export function pretendResult(url: string) {
	const quick = url.includes('quick');
	return {
		url,
		mobile: summarize(fixture(quick ? 'itrium-mobile' : 'tracked-mobile'), 'mobile'),
		desktop: summarize(fixture('flint-desktop'), 'desktop')
	};
}

export async function* pretend(url: string): AsyncGenerator<Line> {
	if (url.includes('limit')) return yield { state: 'refused', why: 'visitor' };
	yield { state: 'queued', ahead: 2 };
	await sleep(1500);
	yield { state: 'queued', ahead: 1 };
	await sleep(1500);
	yield { state: 'measuring', url };
	await sleep(3000);
	if (url.includes('fail')) return yield { state: 'failed', reason: 'pretend' };
	yield { state: 'done', json: JSON.stringify(pretendResult(url)), signature: 'pretend' };
}

export function pretendBoard() {
	const mobile = summarize(fixture('itrium-mobile'), 'mobile');
	const desktop = summarize(fixture('flint-desktop'), 'desktop');
	const now = new Date().toISOString();
	const today = (summary: typeof mobile) => ({ ...summary, measuredAt: now });
	const kept = { mobile: today(mobile), desktop: today(desktop) };
	return { itrium: kept, flint: kept, amber: kept, lintech: { ...kept, commit: 'pretend' } };
}
