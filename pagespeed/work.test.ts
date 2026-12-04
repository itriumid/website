import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { TELL_AFTER, type Kept, type Site } from './rules.js';
import {
	BOARD,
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
