// What a site check says, in plain words: the verdict sentence, the receipt's lines, and the
// comparison with itrium.id. Rules here, wording in content.ts, layout in CheckResult.svelte.

import { CHECK } from './content.js';
import { dayAndMonth } from './scores.js';
import type { Summary } from '../../pagespeed/rules.js';

/** Google's own line between a good and a slow first paint, in milliseconds. */
export const QUICK = 1800;

export const host = (url: string) => {
	try {
		return new URL(url).hostname.replace(/^www\./, '');
	} catch {
		return url;
	}
};

export const seconds = (milliseconds: number) => `${(milliseconds / 1000).toFixed(1)} seconds`;
export const short = (milliseconds: number) => `${(milliseconds / 1000).toFixed(1)} s`;

export const size = (bytes: number) =>
	bytes < 1_000_000
		? `${Math.max(1, Math.round(bytes / 1000))} KB`
		: `${(bytes / 1_000_000).toFixed(1)} MB`;

const jakarta = new Intl.DateTimeFormat('en-GB', {
	timeZone: 'Asia/Jakarta',
	day: 'numeric',
	month: 'long',
	year: 'numeric',
	hour: '2-digit',
	minute: '2-digit',
	hourCycle: 'h23'
});

/** A moment as people in Jakarta would write it: 3 December 2026, 14:05 WIB. */
export const when = (iso: string) => `${jakarta.format(new Date(iso)).replace(' at ', ', ')} WIB`;

/** A day as people in Jakarta would write it: 3 December 2026. */
export const day = (time: number | string) =>
	new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Jakarta', dateStyle: 'long' }).format(
		new Date(time)
	);

/** Places on the page some people can't use: every failing check's count added up. */
export const places = (summary: Summary) =>
	summary.problems ? summary.problems.reduce((sum, { count }) => sum + count, 0) : null;

/** The verdict: a headline sentence about the phone, then a paragraph of what else matters. */
export function verdict(url: string, phone: Summary, computer: Summary) {
	const name = host(url);
	const words = CHECK.verdict;
	const first = phone.timings.firstPaint;
	const opening =
		first <= QUICK ? words.quick(name, seconds(first)) : words.slow(name, seconds(first));
	const others = phone.others?.length;
	const ending =
		others === undefined ? words.unknown : others === 0 ? words.alone : words.watched(others);

	const lead: string[] = [];
	const desk = computer.timings.firstPaint;
	const compared =
		desk < first * 0.85 ? 'quicker' : desk > first * 1.15 ? 'slower' : 'about the same';
	lead.push(words.computer(seconds(desk), compared));
	if (phone.bytes !== null) lead.push(words.data(size(phone.bytes)));
	const count = places(phone);
	if (count !== null) lead.push(count === 0 ? words.usable : words.unusable(count));
	return { headline: opening + ending, lead: lead.join(' '), emphasis: seconds(first) };
}

/** The receipt's lines for one measurement; null where Google's answer didn't say. */
export function receipt(summary: Summary) {
	const lines = CHECK.receipt.lines;
	return [
		{ label: lines.firstPaint, value: short(summary.timings.firstPaint) },
		{ label: lines.largestPaint, value: short(summary.timings.largestPaint) },
		{ label: lines.bytes, value: summary.bytes === null ? null : size(summary.bytes) },
		{ label: lines.others, value: summary.others === null ? null : String(summary.others.length) },
		{ label: lines.places, value: places(summary)?.toString() ?? null }
	];
}

/** itrium.id's own bill, as one line, from the scores measured each day. */
export function ours(summary: Summary | undefined, now: Date) {
	if (!summary) return null;
	// Today by the calendar in Jakarta, not the last 24 hours.
	const date = (time: Date | string) =>
		new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Jakarta' }).format(new Date(time));
	const when =
		date(summary.measuredAt) === date(now) ? 'today' : `on ${dayAndMonth(summary.measuredAt)}`;
	const others =
		summary.others === null
			? CHECK.receipt.unknown.toLowerCase()
			: summary.others.length === 0
				? CHECK.receipt.noOthers
				: `${summary.others.length} other companies`;
	return CHECK.receipt.ours(
		short(summary.timings.firstPaint),
		summary.bytes === null ? CHECK.receipt.unknown.toLowerCase() : size(summary.bytes),
		others,
		summary.scores.performance,
		when
	);
}
