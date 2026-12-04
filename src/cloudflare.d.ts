// The part of Cloudflare's runtime the site's server code uses: the bindings in `wrangler.jsonc`.
// Cloudflare's full types are only loaded for the PageSpeed Worker (`pagespeed/`).
declare module 'cloudflare:workers' {
	export const env: {
		/** The scores the PageSpeed Worker writes each day. Missing in the local preview. */
		SCORES?: { get(key: string, type: 'json'): Promise<unknown> };
		/** The PageSpeed Worker, for visitors' checks. Missing in the local preview. */
		PAGESPEED?: { fetch(request: Request): Promise<Response> };
		/** The site's own files, prerendered pages included. Missing in the local preview. */
		ASSETS?: { fetch(request: Request): Promise<Response> };
	};
}
