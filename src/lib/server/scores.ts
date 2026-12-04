// PageSpeed scores for the pages that show them, asked of the PageSpeed Worker (`pagespeed/`),
// which keeps them in KV. The site has no binding to KV itself, so nothing on it, previews
// included, can change them. Null when there's nothing to read: while pages are prerendered, in
// the local preview, or when the Worker can't be reached, so a page shows no scores rather than
// failing.
//
// Bindings come from `cloudflare:workers`: the Cloudflare adapter doesn't pass them to SvelteKit
// with each request. The module is loaded only here, because the local preview runs the build in
// Node, which can't load it at all.

import type { Board } from '../../../pagespeed/work.js';

export type { Board };
export type { Kept, Summary } from '../../../pagespeed/rules.js';

export async function readScores(): Promise<Board | null> {
	const pagespeed = await import('cloudflare:workers').then(
		({ env }) => env.PAGESPEED,
		() => undefined
	);
	if (!pagespeed) return null;
	try {
		const answer = await pagespeed.fetch(new Request('https://pagespeed/scores'));
		if (!answer.ok) return null;
		return ((await answer.json()) as Board | null) ?? null;
	} catch {
		return null;
	}
}

/** The scores for a page to show: the Worker's, or in development the fixtures' (there's none). */
export async function scoresForPage(): Promise<Board | null> {
	const board = await readScores();
	if (board || !import.meta.env.DEV) return board;
	return (await import('./check-pretend.js')).pretendBoard();
}
