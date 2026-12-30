import { readFileSync, readdirSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { STYLESHEET_URL, accentLineProblems, paletteProblems } from '@itrium/palettes/check';
import { CODE_COLORS, PALETTES } from '@itrium/palettes/palettes';

// Rhodonite as this site uses it: the package's colors with our stylesheet on top, checked by the
// package's own checker, the way decision 0001 in the handbook asks every application to. Since
// 0.3.0 the checker reads theme rules in either quote and pink lines drawn with Tailwind classes,
// which is how this site writes both.

const stylesheet = () => readFileSync('src/app.css', 'utf8');
const css = () => readFileSync(STYLESHEET_URL, 'utf8') + stylesheet();
const ours = () =>
	[
		'src/app.css',
		...readdirSync('src', { recursive: true, encoding: 'utf8' })
			.filter((file) => file.endsWith('.svelte') || file === 'lib/styles.ts')
			.map((file) => `src/${file}`)
	].map((name) => ({ name, text: readFileSync(name, 'utf8') }));

describe('colors', () => {
	it('meet level AA in every theme state', () => {
		expect(paletteProblems(css())).toEqual([]);
	});

	it('draw pink lines in --accent-edge, which reaches 3:1 in light mode', () => {
		expect(accentLineProblems(ours())).toEqual([]);
	});

	it("keep the code sample's colors equal to the package's, which it checks at level AA", () => {
		const ruleFor = (scheme: 'dark' | 'light') => {
			const light = stylesheet().indexOf('@media (prefers-color-scheme: light)');
			return scheme === 'dark' ? stylesheet().slice(0, light) : stylesheet().slice(light);
		};
		for (const scheme of ['dark', 'light'] as const) {
			for (const [name, color] of Object.entries(CODE_COLORS[scheme].syntax)) {
				expect(ruleFor(scheme), `--code-${name} in ${scheme} mode`).toMatch(
					new RegExp(`--code-${name}: ${color};`, 'i')
				);
			}
		}
	});

	// A frame takes the other theme, and /rhodonite puts an editor in one.
	it("give code in a frame the other theme's colors", () => {
		const frames = stylesheet()
			.split(/\.frame \{/)
			.slice(1)
			.map((rule) => rule.split('}')[0]);
		expect(frames).toHaveLength(2);
		const [onLight, onDark] = frames;
		for (const [name, color] of Object.entries(CODE_COLORS.dark.syntax))
			expect(onLight, `--code-${name}`).toMatch(new RegExp(`--code-${name}: ${color};`, 'i'));
		for (const [name, color] of Object.entries(CODE_COLORS.light.syntax))
			expect(onDark, `--code-${name}`).toMatch(new RegExp(`--code-${name}: ${color};`, 'i'));
	});

	// Honk's page shows each palette it comes in as a sticker, in colors copied from the package.
	it.each(PALETTES)("keep the $id sticker's colors equal to the package's", ({ id }) => {
		const tokens = (text: string, selector: string) =>
			new Map(
				[
					...(text.split(`${selector} {`)[1]?.split('}')[0] ?? '').matchAll(
						/(--[a-z-]+):\s*([^;]+);/g
					)
				].map(([, name, value]) => [name, value.toLowerCase()])
			);
		const packaged = readFileSync(STYLESHEET_URL, 'utf8');
		const theirs = tokens(packaged, id === 'rhodonite' ? ':root' : `:root[data-palette="${id}"]`);
		const copied = tokens(stylesheet(), `.flavor-${id}`);
		expect(copied.size).toBeGreaterThan(0);
		for (const [name, value] of copied) expect(value, `${name} in ${id}`).toBe(theirs.get(name));
	});

	// The checks above only count if they can fail on this site's own way of writing things.
	it("catch a light color of ours that's too pale, in single quotes as we write them", () => {
		const pale =
			css() +
			"@media (prefers-color-scheme: light) { :root:not([data-theme='dark']) { --muted: #aaaaaa; } }";
		expect(paletteProblems(pale)).not.toEqual([]);
	});

	it('catch a pink line drawn as a Tailwind class, and let --accent-edge through', () => {
		expect(
			accentLineProblems([{ name: 'x.svelte', text: '<p class="border-b border-accent">' }])
		).not.toEqual([]);
		expect(
			accentLineProblems([
				{ name: 'x.svelte', text: '<p class="border-accent-edge bg-accent text-accent-text">' }
			])
		).toEqual([]);
	});
});
