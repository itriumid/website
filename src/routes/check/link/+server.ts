// Makes a link to a result, only when the visitor presses the button for it. The PageSpeed Worker
// checks the result's signature, so nobody can make a link to scores it never measured, and keeps
// the result for 30 days; nothing about the visitor is kept with it.

import { redirect } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { HTML, bindings, message, page, visitor } from '#lib/server/check.js';

export const prerender = false;

export const POST: RequestHandler = async ({ request, fetch, url, getClientAddress }) => {
	const form = await request.formData().catch(() => null);
	const result = form?.get('result');
	const signature = form?.get('signature');
	const { PAGESPEED } = await bindings();

	// In development the binding has no Worker behind it: a pretend link stands in.
	if (import.meta.env.DEV) redirect(303, '/check/r/pretendpretendpr');
	let code: string | null = null;
	let refused = false;
	if (PAGESPEED && typeof result === 'string' && typeof signature === 'string') {
		const body = new FormData();
		body.set('result', result);
		body.set('signature', signature);
		const answer = await PAGESPEED.fetch(
			new Request('https://pagespeed/links', {
				method: 'POST',
				body,
				headers: { 'X-Visitor': visitor(request, getClientAddress) }
			})
		).catch(() => null);
		if (answer?.status === 201) code = ((await answer.json()) as { code: string }).code;
		else refused = answer !== null;
	} else {
		refused = true;
	}
	if (code) redirect(303, `/check/r/${code}`);
	const html = await page(fetch, url.origin, message(refused ? 'linkRefused' : 'unavailable'));
	return new Response(html, { status: refused ? 429 : 503, headers: HTML });
};
