// The site checker's server side: the PageSpeed Worker's lines turned into the HTML that streams
// into the wait screen. No JavaScript reaches the visitor; each state is a piece of HTML, and CSS
// shows the newest (app.css).

import { render } from 'svelte/server';
import CheckMessage from '#lib/check/CheckMessage.svelte';
import CheckResult from '#lib/check/CheckResult.svelte';
import { HOST, MARKER } from '#lib/check/stream.js';
import { CHECK } from '#lib/content.js';
import { ours } from '#lib/verdict.js';
import type { Result } from '../../../pagespeed/links.js';
import type { Strategy } from '../../../pagespeed/rules.js';
import { scoresForPage } from './scores.js';

/** One line of a check, as the PageSpeed Worker streams it (`pagespeed/index.ts`). */
export type Line =
	| { state: 'invalid'; reason: string }
	| { state: 'refused'; why: 'visitor' | 'everyone' | 'busy' }
	| { state: 'queued'; ahead: number }
	| { state: 'measuring'; url: string }
	| { state: 'done'; json: string; signature: string }
	| { state: 'failed'; reason: string };

/** The site's bindings, or none where there are none: in the local preview, and while building. */
export const bindings = () =>
	import('cloudflare:workers').then(
		({ env }) => env,
		() => ({}) as Awaited<typeof import('cloudflare:workers')>['env']
	);

/** The visitor's address, which the Worker counts checks by and never keeps. */
export const visitor = (request: Request, fallback: () => string) => {
	const forwarded = request.headers.get('CF-Connecting-IP');
	if (forwarded) return forwarded;
	try {
		return fallback();
	} catch {
		return 'unknown';
	}
};

const entities: Record<string, string> = {
	'&': '&amp;',
	'<': '&lt;',
	'>': '&gt;',
	'"': '&quot;',
	"'": '&#39;'
};
export const escape = (text: string) =>
	text.replace(/[&<>"']/g, (character) => entities[character]);

/**
 * The wait screen, as prerendered, with the address put in: split where the check's lines go.
 * Read from the site's own files on Cloudflare, or rendered by SvelteKit in development.
 */
export async function shell(
	fetch: typeof globalThis.fetch,
	origin: string,
	name: string
): Promise<[string, string]> {
	const { ASSETS } = await bindings();
	const response = ASSETS
		? await ASSETS.fetch(new Request(new URL('/check/wait', origin)))
		: await fetch('/check/wait');
	if (!response.ok) throw new Error(`the wait screen answered ${response.status}`);
	const html = (await response.text()).replaceAll(HOST, escape(name));
	const at = html.indexOf(MARKER);
	if (at < 0) throw new Error('the wait screen has no stream marker');
	return [html.slice(0, at), html.slice(at + MARKER.length)];
}

/** The newest state while waiting, placed under the wait screen's note. */
export const status = (text: string) =>
	`<p class="status row-start-4 mt-6 font-semibold lg:col-start-2 lg:row-start-3" role="status">${escape(text)}</p>`;

type Message = Exclude<keyof typeof CHECK.messages, 'failed'>;

export const message = (which: Message, value?: string) =>
	render(CheckMessage, { props: { ...CHECK.messages[which], value } }).body;

export const failed = (name: string, value: string) =>
	render(CheckMessage, {
		props: {
			heading: CHECK.messages.failed.heading(name),
			body: CHECK.messages.failed.body,
			value
		}
	}).body;

/** itrium.id's own bill on each, from the daily scores, to set beside a visitor's result. */
export async function oursNow(): Promise<Record<Strategy, string | null>> {
	const board = await scoresForPage();
	const now = new Date();
	return {
		mobile: ours(board?.itrium?.mobile, now),
		desktop: ours(board?.itrium?.desktop, now)
	};
}

/** A result, with itrium.id's own bill beside it. */
export const result = async (kept: Result, signature: string) =>
	render(CheckResult, { props: { result: kept, ours: await oursNow(), signature } }).body;

/** The Worker's lines, one object each, as they arrive. */
export async function* lines(body: ReadableStream<Uint8Array>): AsyncGenerator<Line> {
	const reader = body.getReader();
	const decoder = new TextDecoder();
	let pending = '';
	for (;;) {
		const { value, done } = await reader.read();
		pending += decoder.decode(value, { stream: !done });
		const parts = pending.split('\n');
		pending = parts.pop() ?? '';
		for (const part of parts) if (part.trim()) yield JSON.parse(part) as Line;
		if (done) break;
	}
	if (pending.trim()) yield JSON.parse(pending) as Line;
}

/** The HTML for each state of a check, ending with a result or a message. */
export async function* fragments(
	source: AsyncIterable<Line>,
	typed: string,
	name: string
): AsyncGenerator<string> {
	try {
		for await (const line of source) {
			switch (line.state) {
				case 'queued':
					yield status(CHECK.wait.queued(Math.max(1, line.ahead)));
					break;
				case 'measuring':
					yield status(CHECK.wait.measuring);
					break;
				case 'invalid':
					return yield message('invalid', typed);
				case 'refused':
					return yield message(line.why, typed);
				case 'failed':
					return yield failed(name, typed);
				case 'done':
					return yield await result(JSON.parse(line.json) as Result, line.signature);
			}
		}
	} catch {
		// Fall through: a check that stops without a last line has no result to show.
	}
	yield message('unavailable', typed);
}

/** A whole page from the wait screen and one piece of HTML, for answers that don't wait. */
export async function page(fetch: typeof globalThis.fetch, origin: string, html: string) {
	const [head, tail] = await shell(fetch, origin, '');
	return head + html + tail;
}

export const HTML = {
	'Content-Type': 'text/html; charset=utf-8',
	'Cache-Control': 'no-store, no-transform',
	'X-Robots-Tag': 'noindex'
};
