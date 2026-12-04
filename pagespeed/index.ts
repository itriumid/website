// PageSpeed scores on Cloudflare. Each day, a cron trigger measures our sites and keeps the scores
// in the KV namespace itrium.id reads them from. Visitors' checks come from itrium.id through a
// service binding, wait their turn at the Gate, and stream back how they're going as lines of
// JSON. Every call to Google, the day's and visitors' alike, waits its turn at the same Gate, and
// runs in a Measurer of its own.

import { DurableObject } from 'cloudflare:workers';
import {
	CALLS_PER_DAY,
	LONGEST,
	SPACING,
	TIMEOUT,
	address,
	admit,
	midnight,
	reserve,
	today
} from './rules';
import type { Strategy, Summary } from './rules';
import { BOARD, everyDay, measure, visitorCheck, type World } from './work';
import {
	genuine,
	LINK_LIFETIME,
	LINKS_PER_DAY,
	LINKS_PER_VISITOR,
	newCode,
	sign,
	verify
} from './links';

/** Who sends the owner's emails: Email Sending, set up for this subdomain only, so itrium.id's own
 * mail stays with its provider. */
const FROM = { name: 'itrium.id PageSpeed', email: 'pagespeed@notification.itrium.id' };

type Turn = { start: number; ahead: number } | { refused: 'visitor' | 'everyone' | 'busy' };

/**
 * One for the whole Worker: the next free moment to call Google, and today's counts. A visitor is
 * counted by their address, mixed with a random value that changes every day so the stored code
 * can't be turned back into the address; at midnight in Jakarta all of it is deleted.
 */
export class Gate extends DurableObject<Env> {
	/**
	 * A turn for `calls` calls to Google. A visitor's (`who` is their address) counts toward the
	 * day's limits, and is refused past them or when the wait would pass `LONGEST`. A retry of a
	 * visitor's call counts toward the day's calls too, and is refused once they're used up; the
	 * daily job's counts toward nothing.
	 *
	 * Between reading the counts and writing them back, only storage is awaited, which keeps other
	 * requests out (a Durable Object's input gate): the visitor's code is worked out first, since
	 * hashing would let another request in and act on the same counts.
	 */
	async enter(calls: number, who: { visitor: string } | 'retry' | 'daily'): Promise<Turn> {
		const storage = this.ctx.storage;
		await this.today();
		const salt = (await storage.get<string>('salt'))!;
		const visitor = typeof who === 'object' ? await code(who.visitor, salt) : '';
		// Hashing let other requests in; if a new day began meanwhile, the code is yesterday's.
		if (!(await this.sameDay(salt))) return this.enter(calls, who);
		const now = Date.now();
		const turn = reserve((await storage.get<number>('next')) ?? 0, now, calls);
		if (who === 'daily') {
			await storage.put('next', turn.next);
			return { start: turn.start, ahead: turn.ahead };
		}
		const total = (await storage.get<number>('total')) ?? 0;
		if (who === 'retry') {
			if (total + calls > CALLS_PER_DAY) return { refused: 'everyone' };
			await storage.put({ next: turn.next, total: total + calls });
			return { start: turn.start, ahead: turn.ahead };
		}
		const mine = (await storage.get<number>(visitor)) ?? 0;
		const allowed = admit(total, mine, calls);
		if (allowed !== 'ok') return { refused: allowed };
		if (turn.start - now > LONGEST) return { refused: 'busy' };
		await storage.put({ next: turn.next, total: total + calls, [visitor]: mine + 1 });
		return { start: turn.start, ahead: turn.ahead };
	}

	/** Whether a visitor (their address) may make another result link today. */
	async enterLink(visitor: string): Promise<boolean> {
		const storage = this.ctx.storage;
		await this.today();
		// The code first, so nothing but storage is awaited between reading the counts and writing.
		const salt = (await storage.get<string>('salt'))!;
		const key = `link-${await code(visitor, salt)}`;
		if (!(await this.sameDay(salt))) return this.enterLink(visitor);
		const total = (await storage.get<number>('links')) ?? 0;
		const mine = (await storage.get<number>(key)) ?? 0;
		if (total >= LINKS_PER_DAY || mine >= LINKS_PER_VISITOR) return false;
		await storage.put({ links: total + 1, [key]: mine + 1 });
		return true;
	}

	/** Whether the day a code was made for, by its salt, is still the day stored and the clock's. */
	private async sameDay(salt: string) {
		const storage = this.ctx.storage;
		return (
			(await storage.get<string>('salt')) === salt &&
			(await storage.get<string>('date')) === today(Date.now())
		);
	}

	/** Starts the day's counts afresh when the day has changed in Jakarta. */
	private async today() {
		const now = Date.now();
		const storage = this.ctx.storage;
		if ((await storage.get<string>('date')) === today(now)) return;
		const next = await storage.get<number>('next');
		await storage.deleteAll();
		// The midnight clean-up is set before the day is recorded, so a day is never without it.
		await storage.setAlarm(midnight(now));
		await storage.put({ date: today(now), salt: crypto.randomUUID(), total: 0, next: next ?? 0 });
	}

	async alarm() {
		const next = await this.ctx.storage.get<number>('next');
		await this.ctx.storage.deleteAll();
		if (next && next > Date.now()) await this.ctx.storage.put('next', next);
	}
}

/**
 * One call to Google. Its answer is large, and a Worker on the free plan has 10 milliseconds of
 * CPU to read it; a Durable Object has far more. A new one for each call, holding nothing.
 */
export class Measurer extends DurableObject<Env> {
	async run(url: string, strategy: Strategy, sameSite: boolean): Promise<Summary | string> {
		const timed = (address: string) => fetch(address, { signal: AbortSignal.timeout(TIMEOUT) });
		return measure(timed, this.env.PAGESPEED_API_KEY, url, strategy, sameSite);
	}
}

/**
 * One result link: the result a visitor asked to keep, deleted by an alarm `LINK_LIFETIME` after it
 * was made. Named by the link's code, so each link has storage of its own.
 */
export class Link extends DurableObject<Env> {
	async keep(json: string): Promise<number> {
		const expires = Date.now() + LINK_LIFETIME;
		// The deletion is set first, so a result is never kept without it.
		await this.ctx.storage.setAlarm(expires);
		await this.ctx.storage.put({ json, expires });
		return expires;
	}

	async read(): Promise<{ json: string; expires: number } | null> {
		const [json, expires] = [
			await this.ctx.storage.get<string>('json'),
			await this.ctx.storage.get<number>('expires')
		];
		if (!json || !expires || expires <= Date.now()) return null;
		return { json, expires };
	}

	async alarm() {
		await this.ctx.storage.deleteAll();
	}
}

const sleep = (milliseconds: number) =>
	new Promise<void>((resolve) => setTimeout(resolve, Math.max(0, milliseconds)));

const gate = (env: Env) => env.GATE.get(env.GATE.idFromName('google'));

/** Waits for a turn that wasn't refused. */
async function wait(turn: Turn) {
	if ('start' in turn) await sleep(turn.start - Date.now());
}

/** The jobs' world. `who` says whose turn each call to Google takes. */
function world(env: Env, who: 'retry' | 'daily' | null): World {
	return {
		fetch: (url) => fetch(url, { signal: AbortSignal.timeout(10_000) }),
		measure: async (url, strategy, sameSite) => {
			if (who) {
				const turn = await gate(env).enter(1, who);
				if ('refused' in turn) return 'the day’s calls to Google are used up';
				await wait(turn);
			}
			return env.MEASURER.get(env.MEASURER.newUniqueId()).run(url, strategy, sameSite);
		},
		store: {
			get: (key) => env.SCORES.get(key),
			put: (key, value) => env.SCORES.put(key, value),
			delete: (key) => env.SCORES.delete(key)
		},
		now: () => new Date(),
		wait: sleep,
		tell: async (subject, text) => {
			await env.EMAIL.send({ from: FROM, to: env.OWNER_EMAIL, subject, text });
		}
	};
}

async function code(visitor: string, salt: string): Promise<string> {
	const data = new TextEncoder().encode(`${salt}:${visitor}`);
	const digest = await crypto.subtle.digest('SHA-256', data);
	const hex = [...new Uint8Array(digest)].map((byte) => byte.toString(16).padStart(2, '0'));
	return `visitor:${hex.join('')}`;
}

/** A visitor's check, streamed: queued (with checks ahead), measuring, then one last line. */
async function check(request: Request, env: Env, context: ExecutionContext): Promise<Response> {
	const form = await request.formData().catch(() => null);
	const typed = form?.get('address');
	const found = address(typeof typed === 'string' ? typed : '');
	const { readable, writable } = new TransformStream<string, string>();
	const writer = writable.getWriter();
	const say = (line: object) => writer.write(`${JSON.stringify(line)}\n`);

	context.waitUntil(
		(async () => {
			try {
				if ('reason' in found) return void (await say({ state: 'invalid', reason: found.reason }));
				const visitor = request.headers.get('X-Visitor') ?? 'unknown';
				const turn = await gate(env).enter(2, { visitor });
				if ('refused' in turn) return void (await say({ state: 'refused', why: turn.refused }));
				// While waiting, say how many checks are still ahead every few seconds.
				while (Date.now() < turn.start) {
					await say({ state: 'queued', ahead: Math.ceil((turn.start - Date.now()) / SPACING / 2) });
					await sleep(Math.min(turn.start - Date.now(), 2 * SPACING));
				}
				await say({ state: 'measuring', url: found.url });
				// The first call for each strategy has its turn already, the second one `SPACING` after
				// the first, as the Gate reserved them; a retry waits for a turn of its own.
				const called = new Set<Strategy>();
				const reserved = world(env, null);
				const retrying = world(env, 'retry');
				const result = await visitorCheck(
					{
						...reserved,
						measure: async (url, strategy, sameSite) => {
							if (called.has(strategy)) return retrying.measure(url, strategy, sameSite);
							const slot = called.size;
							called.add(strategy);
							await sleep(turn.start + slot * SPACING - Date.now());
							return reserved.measure(url, strategy, sameSite);
						}
					},
					found.url
				);
				if ('reason' in result) {
					await say({ state: 'failed', reason: result.reason });
				} else {
					// Signed, so a link can later be made from it without measuring again.
					const json = JSON.stringify({ url: found.url, ...result });
					await say({ state: 'done', json, signature: await sign(json, env.LINK_SECRET) });
				}
			} catch {
				await say({ state: 'failed', reason: 'unexpected' });
			} finally {
				await writer.close();
			}
		})()
	);
	return new Response(readable.pipeThrough(new TextEncoderStream()), {
		headers: { 'Content-Type': 'application/x-ndjson', 'Cache-Control': 'no-store' }
	});
}

/** Keeps a signed result as a link, if the visitor may make one today. Answers its code. */
async function makeLink(request: Request, env: Env): Promise<Response> {
	const form = await request.formData().catch(() => null);
	const json = form?.get('result');
	const signature = form?.get('signature');
	if (typeof json !== 'string' || typeof signature !== 'string')
		return answer({ refused: 'invalid' }, 400);
	if (!(await verify(json, signature, env.LINK_SECRET))) return answer({ refused: 'invalid' }, 400);
	const visitor = request.headers.get('X-Visitor') ?? 'unknown';
	if (!(await gate(env).enterLink(visitor))) return answer({ refused: 'often' }, 429);
	const linkCode = await newCode((bytes) => crypto.getRandomValues(bytes), env.LINK_SECRET);
	const expires = await env.LINK.get(env.LINK.idFromName(linkCode)).keep(json);
	return answer({ code: linkCode, expires }, 201);
}

async function readLink(linkCode: string, env: Env): Promise<Response> {
	if (!(await genuine(linkCode, env.LINK_SECRET))) return answer({ missing: true }, 404);
	const kept = await env.LINK.get(env.LINK.idFromName(linkCode)).read();
	return kept ? answer(kept, 200) : answer({ missing: true }, 404);
}

const answer = (body: object, status: number) =>
	new Response(JSON.stringify(body), {
		status,
		headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' }
	});

export default {
	async fetch(request, env, context) {
		const { pathname } = new URL(request.url);
		if (pathname === '/check' && request.method === 'POST') return check(request, env, context);
		if (pathname === '/links' && request.method === 'POST') return makeLink(request, env);
		const match = /^\/links\/([^/]+)$/.exec(pathname);
		if (match && request.method === 'GET') return readLink(match[1], env);
		// The day's scores, for itrium.id's pages: the site reads them here rather than from KV, so
		// nothing on the site, previews included, can write them.
		if (pathname === '/scores' && request.method === 'GET') {
			return new Response(await env.SCORES.get(BOARD), {
				headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' }
			});
		}
		return new Response(null, { status: 404 });
	},

	async scheduled(_controller, env, context) {
		context.waitUntil(
			everyDay(world(env, 'daily')).then((outcomes) => {
				// Only what happened to our own sites: no visitor's address is ever logged.
				for (const outcome of outcomes) console.log(JSON.stringify(outcome));
			})
		);
	}
} satisfies ExportedHandler<Env>;
