// PageSpeed scores for the pages that show them, read from the KV namespace the PageSpeed Worker
// writes each day (`pagespeed/`). Null when there's nothing to read: while pages are prerendered,
// in the local preview, or when KV can't be reached, so a page shows no scores rather than failing.
//
// Bindings come from `cloudflare:workers`: the Cloudflare adapter doesn't pass them to SvelteKit
// with each request. The module is loaded only here, because the local preview runs the build in
// Node, which can't load it at all.

import { BOARD, type Board } from '../../../pagespeed/work.js';

export type { Board };
export type { Kept, Summary } from '../../../pagespeed/rules.js';

export async function readScores(): Promise<Board | null> {
	const kv = await import('cloudflare:workers').then(
		({ env }) => env.SCORES,
		() => undefined
	);
	if (!kv) return null;
	try {
		return ((await kv.get(BOARD, 'json')) as Board | null) ?? null;
	} catch {
		return null;
	}
}

/** The scores for a page to show: KV's, or in development the fixtures' (there's no KV). */
export async function scoresForPage(): Promise<Board | null> {
	const board = await readScores();
	if (board || !import.meta.env.DEV) return board;
	return (await import('./check-pretend.js')).pretendBoard();
}
