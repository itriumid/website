import { describe, expect, it } from 'vitest';
import { CODE, LINK_LIMIT, newCode, sign, verify } from './links.js';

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

describe('newCode', () => {
	it('makes 16 characters from the alphabet', () => {
		const code = newCode((bytes) => crypto.getRandomValues(bytes));
		expect(code).toMatch(CODE);
	});
});
