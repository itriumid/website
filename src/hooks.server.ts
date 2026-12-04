// Pages the Worker renders get the headers `_headers` gives every static file: the
// Content-Security-Policy, no-transform (which keeps Cloudflare's analytics out), and the rest.

import type { Handle } from '@sveltejs/kit/hooks';
import file from '../_headers?raw';
import { everyPage } from '#lib/server/headers.js';

const headers = everyPage(file);

export const handle: Handle = async ({ event, resolve }) => {
	const response = await resolve(event);
	for (const [name, value] of headers) {
		if (!response.headers.has(name)) response.headers.set(name, value);
	}
	return response;
};
