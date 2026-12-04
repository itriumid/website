import { describe, expect, it } from 'vitest';
import { CODE, LINK_LIMIT, genuine, newCode, sign, verify } from './links.js';

const result = JSON.stringify({ url: 'https://toko-contoh.id/', mobile: {}, desktop: {} });

describe('sign and verify', () => {
	it('accepts a result with its own signature', async () => {
		const signature = await sign(result, 'secret');
		expect(await verify(result, signature, 'secret')).toMatchObject({
			url: 'https://toko-contoh.id/'
		});
	});

	it('refuses a changed result, another secret, or a malformed signature', async () => {
		const signature = await sign(result, 'secret');
		expect(await verify(result.replace('toko', 'lain'), signature, 'secret')).toBeNull();
		expect(await verify(result, signature, 'other')).toBeNull();
		expect(await verify(result, 'zz', 'secret')).toBeNull();
	});

	it('refuses anything too large, signed or not', async () => {
		const large = JSON.stringify({ url: 'x', mobile: 'a'.repeat(LINK_LIMIT), desktop: {} });
		expect(await verify(large, await sign(large, 'secret'), 'secret')).toBeNull();
	});
});

describe('newCode and genuine', () => {
	it('makes a code that carries its own signature', async () => {
		const code = await newCode((bytes) => crypto.getRandomValues(bytes), 'secret');
		expect(code).toMatch(CODE);
		expect(await genuine(code, 'secret')).toBe(true);
		expect(await genuine(code, 'another secret')).toBe(false);
	});

	it('refuses a made-up code before any link is looked up', async () => {
		const code = await newCode((bytes) => crypto.getRandomValues(bytes), 'secret');
		const changed = (code[0] === '2' ? '3' : '2') + code.slice(1);
		expect(await genuine(changed, 'secret')).toBe(false);
		expect(await genuine('2'.repeat(22), 'secret')).toBe(false);
		expect(await genuine('not a code', 'secret')).toBe(false);
	});
});
