// A result someone made a link to: read from the PageSpeed Worker, which deletes it 30 days after
// it was made. Rendered by the site's Worker, never prerendered.

import type { PageServerLoad } from './$types';
import { bindings, oursNow } from '#lib/server/check.js';
import { CODE, type Result } from '../../../../../pagespeed/links.js';

export const prerender = false;

export const load: PageServerLoad = async ({ params, setHeaders }) => {
	setHeaders({ 'Cache-Control': 'no-store, no-transform', 'X-Robots-Tag': 'noindex' });
	const { PAGESPEED } = await bindings();
	// In development the binding has no Worker behind it: a pretend result stands in.
	if (import.meta.env.DEV) {
		const { pretendResult } = await import('#lib/server/check-pretend.js');
		const result = pretendResult('https://www.example.co.id/');
		return { kept: { result, ends: Date.now() + 30 * 86_400_000 }, ours: await oursNow() };
	}
	if (!CODE.test(params.code)) return { kept: null };
	// Only a link the PageSpeed Worker says it doesn't have is called expired; anything else wrong
	// on the way is said as that, since the result may well still be kept.
	const answer = PAGESPEED
		? await PAGESPEED.fetch(new Request(`https://pagespeed/links/${params.code}`)).catch(() => null)
		: null;
	if (answer?.status === 404) return { kept: null };
	try {
		if (answer?.status !== 200) throw new Error(`the PageSpeed Worker answered ${answer?.status}`);
		const { json, expires } = (await answer.json()) as { json: string; expires: number };
		return { kept: { result: JSON.parse(json) as Result, ends: expires }, ours: await oursNow() };
	} catch {
		return { kept: null, unavailable: true };
	}
};
