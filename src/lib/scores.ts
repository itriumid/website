// The daily PageSpeed scores, as the pages that show them say them: plain words, and always when
// Google measured them, so a number that has gone stale says so. Wording in content.ts.

import type { Summary } from '../../pagespeed/rules.js';
import type { Board } from '../../pagespeed/work.js';

const jakartaDate = (time: number | string | Date) =>
	new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Jakarta' }).format(new Date(time));

/** A day as people in Jakarta say it, without the year: 3 December. */
export const dayAndMonth = (time: string) =>
	new Intl.DateTimeFormat('en-GB', {
		timeZone: 'Asia/Jakarta',
		day: 'numeric',
		month: 'long'
	}).format(new Date(time));

/**
 * When a measurement was made, as a visitor in Jakarta would say it. The daily run starts at 03:00
 * there, so a measurement from today was made this morning.
 */
export function measured(iso: string, now: Date): { fresh: boolean; when: string } {
	const day = jakartaDate(iso);
	if (day === jakartaDate(now)) return { fresh: true, when: 'this morning' };
	if (day === jakartaDate(now.getTime() - 86_400_000)) return { fresh: true, when: 'yesterday' };
	return { fresh: false, when: `on ${dayAndMonth(iso)}` };
}

/** Seconds to the first thing on screen, written out: 0.9 seconds. */
export const shows = (summary: Summary) =>
	`${(summary.timings.firstPaint / 1000).toFixed(1)} seconds`;

/** Which of our sites' scores belong to a free item, by its name. */
const TOOLS: Record<string, string> = { Amber: 'amber', Flint: 'flint' };

/** A free item's phone measurement, if it's one of the sites measured each morning. */
export const toolScore = (board: Board | null, name: string) =>
	TOOLS[name] ? board?.[TOOLS[name]]?.mobile : undefined;
