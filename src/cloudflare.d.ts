// The part of Cloudflare's runtime the site's server code uses: the bindings in `wrangler.jsonc`.
// Cloudflare's full types are only loaded for the PageSpeed Worker (`pagespeed/`).
declare module 'cloudflare:workers' {
	export const env: {
		/** The PageSpeed Worker: the day's scores, and visitors' checks. Missing in the local preview. */
		PAGESPEED?: { fetch(request: Request): Promise<Response> };
		/** The site's own files, prerendered pages included. Missing in the local preview. */
		ASSETS?: { fetch(request: Request): Promise<Response> };
	};
}
