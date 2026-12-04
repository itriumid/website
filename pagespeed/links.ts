// Result links: a visitor's result, kept only when they ask for a link, for `LINK_LIFETIME`. Apart
// from Cloudflare so it can be tested in Node.
//
// The result travels through the visitor's browser (in the form that asks for the link), so it is
// signed when the Worker measures it and checked before it's kept: without that, anyone could
// make an itrium.id link showing whatever scores they liked for any site.

import type { Summary } from './rules.js';

/** What a link shows: the address checked and both measurements. Nothing about the visitor. */
export type Result = { url: string; mobile: Summary; desktop: Summary };

export const LINK_LIFETIME = 30 * 24 * 60 * 60 * 1000;
/** The largest result kept, in bytes of JSON. A real one is a few kilobytes. */
export const LINK_LIMIT = 64 * 1024;
/** Links one visitor may make in a day, and everyone together. */
export const LINKS_PER_VISITOR = 10;
export const LINKS_PER_DAY = 200;

/** A link's code: 16 characters from an alphabet with no look-alikes, 80 bits, as Flint's. */
const ALPHABET = '23456789abcdefghjkmnpqrstuvwxyz';
export const CODE = /^[2-9a-hjkmnp-z]{16}$/;

export function newCode(random: (bytes: Uint8Array) => Uint8Array): string {
	const bytes = random(new Uint8Array(16));
	return [...bytes].map((byte) => ALPHABET[byte % ALPHABET.length]).join('');
}

async function key(secret: string): Promise<CryptoKey> {
	return crypto.subtle.importKey(
		'raw',
		new TextEncoder().encode(secret),
		{ name: 'HMAC', hash: 'SHA-256' },
		false,
		['sign', 'verify']
	);
}

const hex = (bytes: ArrayBuffer) =>
	[...new Uint8Array(bytes)].map((byte) => byte.toString(16).padStart(2, '0')).join('');

/** The signature for a result's JSON, as hex. */
export async function sign(json: string, secret: string): Promise<string> {
	return hex(await crypto.subtle.sign('HMAC', await key(secret), new TextEncoder().encode(json)));
}

/** The result, when `json` is one and `signature` is its own; otherwise null. */
export async function verify(
	json: string,
	signature: string,
	secret: string
): Promise<Result | null> {
	if (json.length > LINK_LIMIT || !/^[0-9a-f]{64}$/.test(signature)) return null;
	const bytes = new Uint8Array(signature.match(/../g)!.map((pair) => parseInt(pair, 16)));
	const ok = await crypto.subtle.verify(
		'HMAC',
		await key(secret),
		bytes,
		new TextEncoder().encode(json)
	);
	if (!ok) return null;
	try {
		const result = JSON.parse(json) as Result;
		return result.url && result.mobile && result.desktop ? result : null;
	} catch {
		return null;
	}
}
