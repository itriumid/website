import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { TELL_AFTER, type Kept, type Site } from './rules.js';
import {
	BOARD,
	BUDGET,
	daily,
	everyDay,
	failuresKey,
	measure,
	scoresKey,
	visitorCheck,
	type World
} from './work.js';

const fixture = (name: string) =>
	readFileSync(new URL(`./fixtures/${name}.json`, import.meta.url), 'utf8');
const good = fixture('itrium-mobile');

const ours: Site = { id: 'itrium', name: 'itrium.id', url: 'https://itrium.id/', kind: 'ours' };
const client: Site = {
	id: 'client',
	name: 'Client',
	url: 'https://itrium.id/',
	kind: 'client',
	build: 'https://itrium.id/build.txt'
};

/** A world whose Google answers with `answers` in turn (the last one repeating). */
function world(answers: (string | Error)[], build = 'abc1234 2026-12-03') {
	const data = new Map<string, string>();
	const told: string[] = [];
	const calls: string[] = [];
	let index = 0;
	const fetch = async (url: string) => {
		calls.push(url);
		if (url.includes('build.txt')) return new Response(build, { status: build ? 200 : 404 });
		const answer = answers[Math.min(index++, answers.length - 1)];
		if (answer instanceof Error) throw answer;
		return new Response(answer);
	};
	const value: World = {
		fetch,
		measure: (url, strategy, sameSite) => measure(fetch, 'secret', url, strategy, sameSite),
		store: {
			get: async (key) => data.get(key) ?? null,
			put: async (key, text) => void data.set(key, text),
			delete: async (key) => void data.delete(key)
		},
		now: () => new Date('2026-12-03T20:00:00Z'),
		wait: async () => {},
		tell: async (subject) => void told.push(subject)
	};
	return {
		world: value,
		data,
		told,
		calls,
		kept: () => JSON.parse(data.get(scoresKey('itrium')) ?? 'null') as Kept
	};
}

/** The good answer with another performance score. */
function slower(performance: number) {
	const answer = JSON.parse(good);
	answer.lighthouseResult.categories.performance.score = performance / 100;
	return JSON.stringify(answer);
}

describe('daily', () => {
	it('keeps a trusted measurement for each strategy', async () => {
		const { world: w, kept } = world([good]);
		expect((await daily(w, ours)).result).toBe('measured');
		expect(kept().mobile.scores.performance).toBe(100);
		expect(kept().desktop.strategy).toBe('desktop');
	});

	it('retries an untrusted answer and keeps the good one', async () => {
		const { world: w, kept, told } = world([new Error('reset'), '{"error":{"code":500}}', good]);
		const outcome = await daily(w, ours);
		expect(outcome.result).toBe('measured');
		expect(outcome.reasons).toHaveLength(2);
		expect(kept().mobile.scores.performance).toBe(100);
		expect(told).toEqual([]);
	});

	it('never replaces good scores with bad answers, and tells after TELL_AFTER days', async () => {
		const { world: w, data, kept, told } = world([good]);
		await daily(w, ours);
		const before = kept();
		const broken = world(['{"error":{"code":503}}']);
		broken.data.set(scoresKey('itrium'), data.get(scoresKey('itrium'))!);
		for (let day = 1; day <= TELL_AFTER + 1; day++) {
			expect((await daily(broken.world, ours)).result).toBe('failed');
		}
		expect(broken.kept()).toEqual(before);
		expect(broken.told).toHaveLength(1);
		expect(told).toEqual([]);
	});

	it('says when it recovers, and forgets the failures', async () => {
		const { world: w, data, told } = world([good]);
		data.set(failuresKey('itrium'), JSON.stringify({ since: 'x', count: 3, told: true }));
		await daily(w, ours);
		expect(told).toHaveLength(1);
		expect(data.has(failuresKey('itrium'))).toBe(false);
	});

	it('keeps a sudden fall only once every attempt agrees', async () => {
		const { world: w, data } = world([good]);
		await daily(w, ours);
		const fallen = world([slower(60), slower(62), slower(58)]);
		fallen.data.set(scoresKey('itrium'), data.get(scoresKey('itrium'))!);
		await daily(fallen.world, ours);
		expect(fallen.kept().mobile.scores.performance).toBe(60);
	});

	it('measures a client again only when its commit changes', async () => {
		const first = world([good]);
		expect((await daily(first.world, client)).result).toBe('measured');
		const google = (calls: string[]) => calls.filter((url) => url.includes('googleapis')).length;
		const same = world([good]);
		same.data.set(scoresKey('client'), first.data.get(scoresKey('client'))!);
		expect((await daily(same.world, client)).result).toBe('unchanged');
		expect(google(same.calls)).toBe(0);
		const changed = world([good], 'def5678 2026-12-04');
		changed.data.set(scoresKey('client'), first.data.get(scoresKey('client'))!);
		expect((await daily(changed.world, client)).result).toBe('measured');
		expect(JSON.parse(changed.data.get(scoresKey('client'))!).commit).toBe('def5678');
	});

	it('never mixes two builds of a client when only one strategy is measured', async () => {
		const first = world([good]);
		await daily(first.world, client);
		const before = first.data.get(scoresKey('client'))!;
		// The new build measures on a phone, then every computer answer fails.
		const half = world([good, '{"error":{"code":500}}'], 'def5678 2026-12-04');
		half.data.set(scoresKey('client'), before);
		expect((await daily(half.world, client)).result).toBe('failed');
		expect(half.data.get(scoresKey('client'))).toBe(before);
	});

	it('refuses an answer Google sent with an error status, whatever its body', async () => {
		const fetch = async () => new Response(good, { status: 500 });
		expect(await measure(fetch, 'secret', 'https://itrium.id/', 'mobile', true)).toBe(
			'Google answered 500'
		);
	});

	it('keeps the owner untold when the email can’t be sent, and sends it again', async () => {
		const broken = world(['{"error":{"code":503}}']);
		const failing = { ...broken.world, tell: async () => Promise.reject(new Error('no')) };
		for (let day = 1; day <= TELL_AFTER; day++) await daily(failing, ours);
		expect(JSON.parse(broken.data.get(failuresKey('itrium'))!).told).toBe(false);
		await daily(broken.world, ours);
		expect(broken.told).toHaveLength(1);
		expect(JSON.parse(broken.data.get(failuresKey('itrium'))!).told).toBe(true);
	});

	it('keeps the failures when the recovery email can’t be sent, to send it again', async () => {
		const { world: w, data, told } = world([good]);
		data.set(failuresKey('itrium'), JSON.stringify({ since: 'x', count: 3, told: true }));
		await daily({ ...w, tell: async () => Promise.reject(new Error('no')) }, ours);
		expect(data.has(failuresKey('itrium'))).toBe(true);
		await daily(w, ours);
		expect(told).toHaveLength(1);
		expect(data.has(failuresKey('itrium'))).toBe(false);
	});

	it('keeps a client’s scores when it deploys while being measured', async () => {
		const first = world([good]);
		await daily(first.world, client);
		const before = first.data.get(scoresKey('client'))!;
		let reads = 0;
		const deploying = world([good]);
		deploying.data.set(scoresKey('client'), before);
		const builds = ['def5678 2026-12-04', 'fed9876 2026-12-04'];
		const moving: World = {
			...deploying.world,
			fetch: async (url) =>
				url.includes('build.txt')
					? new Response(builds[Math.min(reads++, 1)])
					: deploying.world.fetch(url)
		};
		const outcome = await daily(moving, client);
		expect(outcome.result).toBe('failed');
		expect(outcome.reasons).toContain('its build changed while it was measured');
		expect(deploying.data.get(scoresKey('client'))).toBe(before);
	});

	it('counts an unreadable build file as a failure', async () => {
		const { world: w } = world([good], '');
		expect((await daily(w, client)).result).toBe('failed');
	});
});

describe('everyDay', () => {
	it('writes every site’s scores into one value', async () => {
		const { world: w, data } = world([good]);
		await everyDay(w, [ours, client]);
		const board = JSON.parse(data.get(BOARD)!);
		expect(Object.keys(board)).toEqual(['itrium', 'client']);
		expect(board.client.commit).toBe('abc1234');
	});

	it('builds the board from what it kept, not from reading KV back', async () => {
		const { world: w, data } = world([good]);
		// KV that hasn't caught up: a read straight after a write still finds nothing.
		const stale: World = { ...w, store: { ...w.store, get: async () => null } };
		await everyDay(stale, [ours]);
		expect(Object.keys(JSON.parse(data.get(BOARD)!))).toEqual(['itrium']);
	});

	it('stops starting measurements after BUDGET, and still records every site and the board', async () => {
		const { world: w, data } = world(['{"error":{"code":503}}']);
		const earlier = world([good]);
		await daily(earlier.world, ours);
		data.set(scoresKey('itrium'), earlier.data.get(scoresKey('itrium'))!);
		let clock = new Date('2026-12-03T20:00:00Z').getTime();
		// Every measurement takes a minute and fails, as on a day Google times out.
		const slow: typeof w = {
			...w,
			now: () => new Date(clock),
			wait: async (milliseconds) => void (clock += milliseconds),
			measure: async (...call) => {
				clock += 60_000;
				return w.measure(...call);
			}
		};
		const outcomes = await everyDay(slow, [
			ours,
			{ ...ours, id: 'flint' },
			{ ...ours, id: 'amber' }
		]);
		expect(outcomes.map(({ id }) => id)).toEqual(['itrium', 'flint', 'amber']);
		expect(outcomes.at(-1)?.reasons.join()).toContain('out of time');
		expect(clock - new Date('2026-12-03T20:00:00Z').getTime()).toBeLessThanOrEqual(BUDGET + 60_000);
		expect(Object.keys(JSON.parse(data.get(BOARD)!))).toEqual(['itrium']);
		expect(data.has(failuresKey('amber'))).toBe(true);
	});

	it('never writes an empty board over the one shown, and keeps sites it couldn’t read', async () => {
		const { world: w, data } = world(['{"error":{"code":503}}']);
		data.set(BOARD, JSON.stringify({ itrium: { shown: true }, gone: { shown: true } }));
		await everyDay(w, [ours]);
		expect(JSON.parse(data.get(BOARD)!)).toEqual({ itrium: { shown: true } });
		const empty = world(['{"error":{"code":503}}']);
		await everyDay(empty.world, [ours]);
		expect(empty.data.has(BOARD)).toBe(false);
	});

	it('tells the owner of recovery only after the board shows the new scores', async () => {
		const { world: w, data } = world([good]);
		data.set(failuresKey('itrium'), JSON.stringify({ since: 'x', count: 3, told: true }));
		let boardWhenTold: string | undefined;
		await everyDay({ ...w, tell: async () => void (boardWhenTold = data.get(BOARD)) }, [ours]);
		expect(JSON.parse(boardWhenTold!).itrium.mobile.scores.performance).toBe(100);
	});

	it('leaves the board alone when it can’t be read and a site’s record is missing', async () => {
		const { world: w, data } = world([good]);
		data.set(BOARD, '{');
		const reads: World = {
			...w,
			store: {
				...w.store,
				get: async (key) => (key === scoresKey('client') ? '{' : (data.get(key) ?? null))
			}
		};
		await everyDay(reads, [ours, client]);
		expect(data.get(BOARD)).toBe('{');
	});

	it('still counts every day when the board can’t be written, and holds recovery emails', async () => {
		const { world: w, data, told } = world(['{"error":{"code":503}}']);
		data.set(failuresKey('itrium'), JSON.stringify({ since: 'x', count: 1, told: false }));
		const recovering = world([good]);
		recovering.data.set(
			failuresKey('itrium'),
			JSON.stringify({ since: 'x', count: 3, told: true })
		);
		const unwritable = (base: World, store: Map<string, string>): World => ({
			...base,
			store: {
				...base.store,
				put: async (key, value) => {
					if (key === BOARD) throw new Error('KV is down');
					store.set(key, value);
				}
			}
		});
		await everyDay(unwritable(w, data), [ours]);
		expect(JSON.parse(data.get(failuresKey('itrium'))!).count).toBe(2);
		expect(told).toHaveLength(1);
		await everyDay(unwritable(recovering.world, recovering.data), [ours]);
		expect(recovering.told).toEqual([]);
		expect(recovering.data.has(failuresKey('itrium'))).toBe(true);
	});

	it('counts a site whose turn broke as a failed day', async () => {
		const { world: w, data } = world([good]);
		const broken: World = {
			...w,
			store: {
				...w.store,
				get: async (key) => (key === scoresKey('itrium') ? '{' : (data.get(key) ?? null))
			}
		};
		await everyDay(broken, [ours]);
		expect(JSON.parse(data.get(failuresKey('itrium'))!).count).toBe(1);
	});

	it('goes on to the next site when one throws', async () => {
		const { world: w } = world([good]);
		const broken = { ...w, store: { ...w.store, get: async () => '{' } };
		const outcomes = await everyDay(broken, [ours, client]);
		expect(outcomes.map(({ result }) => result)).toEqual(['failed', 'failed']);
	});
});

describe('visitorCheck', () => {
	it('measures both, allowing another site after a redirect', async () => {
		const { world: w } = world([good]);
		const result = await visitorCheck(w, 'https://elsewhere.co.id/');
		expect('mobile' in result && result.desktop.strategy).toBe('desktop');
	});

	it('gives the reason when a second try fails too', async () => {
		const { world: w } = world(['{"error":{"code":400}}']);
		expect(await visitorCheck(w, 'https://elsewhere.co.id/')).toEqual({
			reason: 'Google answered 400'
		});
	});
});
