// Rendered by the Worker rather than prerendered, so the PageSpeed scores on it are the ones
// Google measured this morning. With none to read, the page shows none.

import type { PageServerLoad } from './$types';
import { scoresForPage } from '#lib/server/scores.js';

export const prerender = false;

export const load: PageServerLoad = async () => ({
	scores: await scoresForPage(),
	now: Date.now()
});
