// The headers `_headers` gives every page (its `/*` block). Cloudflare applies `_headers` only to
// the static files it serves; pages the Worker renders get the same headers from
// `hooks.server.ts`, read from the same file, so the policy has one place to change.

/** The headers of the `/*` block of a `_headers` file, in order. */
export function everyPage(file: string): [string, string][] {
	const headers: [string, string][] = [];
	let inBlock = false;
	for (const line of file.split('\n')) {
		if (!line.trim() || line.trimStart().startsWith('#')) continue;
		if (!/^\s/.test(line)) {
			inBlock = line.trim() === '/*';
			continue;
		}
		if (!inBlock) continue;
		const colon = line.indexOf(':');
		if (colon > 0) headers.push([line.slice(0, colon).trim(), line.slice(colon + 1).trim()]);
	}
	return headers;
}
