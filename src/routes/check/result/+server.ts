// A check, answered as one HTML page that arrives in pieces: the wait screen at once, a line each
// time the check moves on, then the result or why there's none. No JavaScript: the browser shows
// each piece as it comes, and CSS shows only the newest (app.css).

import type { RequestHandler } from './$types';
import { address } from '../../../../pagespeed/rules.js';
import { host } from '#lib/verdict.js';
import {
	HTML,
	bindings,
	fragments,
	lines,
	message,
	shell,
	visitor,
	type Line
} from '#lib/server/check.js';

export const prerender = false;

export const POST: RequestHandler = async ({ request, fetch, url, getClientAddress }) => {
	const form = await request.formData().catch(() => null);
	const typed = String(form?.get('address') ?? '')
		.trim()
		.slice(0, 2000);
	const found = address(typed);
	const name = 'url' in found ? host(found.url) : typed;
	const [head, tail] = await shell(fetch, url.origin, name);

	const { PAGESPEED } = await bindings();
	let source: AsyncIterable<Line> | null = null;
	if ('url' in found && import.meta.env.DEV) {
		// In development the binding has no Worker behind it: a pretend check stands in.
		source = (await import('#lib/server/check-pretend.js')).pretend(found.url);
	} else if ('url' in found && PAGESPEED) {
		const body = new FormData();
		body.set('address', found.url);
		const answer = await PAGESPEED.fetch(
			new Request('https://pagespeed/check', {
				method: 'POST',
				body,
				headers: { 'X-Visitor': visitor(request, getClientAddress) }
			})
		).catch(() => null);
		if (answer?.ok && answer.body) source = lines(answer.body);
	}

	const encoder = new TextEncoder();
	const stream = new ReadableStream<Uint8Array>({
		async start(controller) {
			const send = (html: string) => controller.enqueue(encoder.encode(html));
			send(head);
			if ('reason' in found) send(message('invalid', typed));
			else if (!source) send(message('unavailable', typed));
			else for await (const html of fragments(source, typed, name)) send(html);
			send(tail);
			controller.close();
		}
	});
	return new Response(stream, { headers: HTML });
};
