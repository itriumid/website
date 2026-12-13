<script lang="ts">
	import { measured, shows, toolScore } from '#lib/scores.js';
	import type { Picture } from '@sveltejs/enhanced-img';
	import { resolve } from '$app/paths';
	import Arrow from '#lib/Arrow.svelte';
	import ClosingPanel from '#lib/ClosingPanel.svelte';
	import Screenshot from '#lib/Screenshot.svelte';
	import Seo from '#lib/Seo.svelte';
	import amberDark from '#lib/screenshots/amber-dark.webp?w=400;800;1200;1440&enhanced';
	import amberLight from '#lib/screenshots/amber-light.webp?w=400;800;1200;1440&enhanced';
	import hindsightDark from '#lib/screenshots/hindsight-hero-dark.webp?w=400;800;1200;1600;1824&enhanced';
	import hindsightLight from '#lib/screenshots/hindsight-hero-light.webp?w=400;800;1200;1600;1824&enhanced';
	import honkDark from '#lib/screenshots/main-dark.webp?w=400;800;1200;1600;2224&enhanced';
	import honkLight from '#lib/screenshots/main-light.webp?w=400;800;1200;1600;2224&enhanced';
	import rhodoniteDark from '#lib/screenshots/rhodonite-sample-dark.webp?w=400;800;1200;1664&enhanced';
	import rhodoniteLight from '#lib/screenshots/rhodonite-sample-light.webp?w=400;800;1200;1664&enhanced';
	import splitBillDark from '#lib/screenshots/split-bill-dark.webp?w=400;800;1200;1440&enhanced';
	import splitBillLight from '#lib/screenshots/split-bill-light.webp?w=400;800;1200;1440&enhanced';
	import tallOrder from '#lib/screenshots/tall-order-village.webp?w=640;1280&enhanced';
	import tompel from '#lib/screenshots/deskmate-tompel.png?url';
	import {
		AMBER,
		DESKMATE_ITEM,
		DOWNLOADS,
		FLINT,
		FREE_PROMISE,
		FREE_STUFF,
		HINDSIGHT_ITEM,
		HONK_ITEM,
		RHODONITE_ITEM,
		SCORES,
		TALL_ORDER_ITEM
	} from '#lib/content.js';

	// Each thing is shown where it lives: the browser tools in a browser window with their address,
	// the computer's applications in an application window, the game as its own pixel field, and
	// the theme as the editor it colors. Deskmate has no window: Tompel sits on Hindsight's.
	type Item = (typeof FREE_STUFF.groups)[number]['items'][number];
	// A window is too small for a whole application, so each shows one part of its capture you can
	// read at that size, enlarged about a point (`crop`): Amber's task list, the bill's split,
	// Honk's sounds, and what Hindsight holds and saves. Their `sizes` allow for that enlargement.
	const pictures: Record<string, { light: Picture; dark?: Picture; crop?: string }> = {
		[AMBER.name]: { light: amberLight, dark: amberDark, crop: 'scale-160 origin-[70%_27%]' },
		[FLINT.name]: {
			light: splitBillLight,
			dark: splitBillDark,
			crop: 'object-bottom scale-190 origin-[50%_97%]'
		},
		[HONK_ITEM.name]: { light: honkLight, dark: honkDark, crop: 'scale-150 origin-[15%_60%]' },
		[HINDSIGHT_ITEM.name]: {
			light: hindsightLight,
			dark: hindsightDark,
			crop: 'scale-140 origin-[50%_49%]'
		},
		[TALL_ORDER_ITEM.name]: { light: tallOrder },
		// Code reads from the left; about ten lines of it, so the editor ends near where the game does.
		[RHODONITE_ITEM.name]: {
			light: rhodoniteLight,
			dark: rhodoniteDark,
			crop: 'object-left-top lg:aspect-[9/4]'
		}
	};
	const group = (id: string) => FREE_STUFF.groups.find((each) => each.id === id)!;
	const browser = group('browser');
	const computer = group('computer');
	const games = group('games');
	const programmers = group('programmers');
	const windows = computer.items.filter((item) => item !== DESKMATE_ITEM);

	const { data } = $props();
	const now = $derived(new Date(data.now));
	/** How soon a measured tool shows on a phone, and when Google said so. */
	const toolLine = (name: string) => {
		const speed = toolScore(data.scores, name);
		return speed ? SCORES.toolDated(shows(speed), measured(speed.measuredAt, now).when) : null;
	};

	const action =
		'inline-flex min-h-11 items-center gap-2 font-semibold text-accent-text hover:underline hover:decoration-accent-edge hover:decoration-2 hover:underline-offset-4';
	const source =
		'inline-flex min-h-11 items-center text-sm text-muted underline decoration-border decoration-1 underline-offset-4 hover:text-text hover:decoration-accent-edge';
	const windowFrame = 'flex flex-col overflow-hidden rounded-xl border border-border bg-surface';
	// From the top unless the crop says otherwise: two object-position classes on one image would
	// leave the winner to the stylesheet's order.
	const shot = (item: Item) => {
		const crop = pictures[item.name].crop ?? '';
		return `aspect-[8/5] w-full object-cover ${crop.includes('object-') ? '' : 'object-top'} ${crop}`;
	};
</script>

<Seo title={FREE_STUFF.title} description={FREE_STUFF.description} path="/free-stuff" />

{#snippet caption(item: Item)}
	<div class="flex flex-1 flex-col px-4 pt-1 pb-1">
		<!-- Its source sits beside its name, so the caption ends on the one thing to do. -->
		<div class="flex items-center justify-between gap-x-3">
			<h3 class="text-xl font-bold tracking-tight">{item.name}</h3>
			<a href={item.sourceUrl} rel="external" class="{source} shrink-0">
				{DOWNLOADS.source}<span class="sr-only">: {item.name}</span>
			</a>
		</div>
		<p class="leading-snug text-muted">{item.summary}</p>
		{#if toolLine(item.name)}
			<!-- How soon it shows on a phone, and when Google said so. -->
			<p class="mt-1 text-sm text-muted tabular-nums">{toolLine(item.name)}</p>
		{/if}
		<p class="mt-auto pt-2">
			{#if 'page' in item}
				<a href={resolve(item.page)} class={action}>{item.label} <Arrow /></a>
			{:else}
				<a href={item.url} rel="external" class={action}>
					{item.label}
					<Arrow class="-rotate-45" />
				</a>
			{/if}
		</p>
	</div>
{/snippet}

<!-- A picture that opens the same thing as its caption's link, kept out of the tab order and
     from screen readers so each item is announced once. -->
{#snippet picture(item: Item, sizes: string, className: string)}
	{#snippet image()}
		<Screenshot
			light={pictures[item.name].light}
			dark={pictures[item.name].dark}
			alt=""
			{sizes}
			class={className}
		/>
	{/snippet}
	{#if 'page' in item}
		<a href={resolve(item.page)} tabindex="-1" aria-hidden="true" class="block overflow-hidden">
			{@render image()}
		</a>
	{:else}
		<a
			href={item.url}
			rel="external"
			tabindex="-1"
			aria-hidden="true"
			class="block overflow-hidden"
		>
			{@render image()}
		</a>
	{/if}
{/snippet}

<div class="mx-auto max-w-6xl px-5 pt-10 pb-20 sm:px-8 lg:pt-4">
	<header class="grid items-end gap-x-12 gap-y-4 lg:grid-cols-[auto_1fr]">
		<h1 class="text-5xl font-extrabold tracking-[-0.04em] sm:text-7xl">{FREE_STUFF.heading}</h1>
		<p class="max-w-2xl text-lg leading-relaxed text-muted lg:justify-self-end">
			{FREE_STUFF.introduction}
		</p>
	</header>

	<!-- The groups come in the order they're read and tabbed through: browser, computer, games,
	     programmers. From 1024px they stand in two columns that each run on (the browser, then the
	     game; the computer, then the theme): the first row is the browser's height, the last the
	     theme's, and the middle one grows to whichever of the computer and the game needs more, so
	     neither column waits for the other to end. -->
	<div
		class="mt-12 grid items-start gap-x-10 gap-y-16 lg:mt-8 lg:grid-cols-2 lg:grid-rows-[auto_1fr_auto]"
	>
		<!-- In your browser: each in a browser window, with its address. -->
		<section
			id={browser.id}
			aria-labelledby="{browser.id}-heading"
			class="scroll-mt-8 lg:col-start-1 lg:row-start-1"
		>
			<h2 id="{browser.id}-heading" class="text-2xl font-bold tracking-tight">
				{browser.heading}
			</h2>
			<p class="mt-1 text-muted lg:min-h-[4.5rem]">{browser.body}</p>
			<ul class="mt-6 grid gap-5 sm:grid-cols-2">
				{#each browser.items as item (item.name)}
					<li class={windowFrame}>
						<div
							class="flex h-8 items-center gap-1.5 border-b border-border px-3"
							aria-hidden="true"
						>
							<span class="size-2.5 rounded-full bg-border"></span>
							<span class="size-2.5 rounded-full bg-border"></span>
							<span class="size-2.5 rounded-full bg-border"></span>
							{#if 'url' in item}
								<span class="ml-2 flex-1 truncate rounded-md bg-bg px-2 py-0.5 text-xs text-muted">
									{new URL(item.url).host}
								</span>
							{/if}
						</div>
						{@render picture(
							item,
							'(min-width: 64rem) 32rem, (min-width: 40rem) 85vw, 190vw',
							shot(item)
						)}
						{@render caption(item)}
					</li>
				{/each}
			</ul>
		</section>
		<!-- On your computer: each in an application window, with Tompel on Hindsight's title bar. -->
		<section
			id={computer.id}
			aria-labelledby="{computer.id}-heading"
			class="deskmate-band scroll-mt-8 lg:col-start-2 lg:row-span-2 lg:row-start-1"
		>
			<h2 id="{computer.id}-heading" class="text-2xl font-bold tracking-tight">
				{computer.heading}
			</h2>
			<p class="mt-1 text-muted sm:pr-32 lg:min-h-[4.5rem]">{computer.body}</p>
			<ul class="mt-6 grid gap-5 sm:grid-cols-2">
				{#each windows as item (item.name)}
					{@const tompelHere = item === HINDSIGHT_ITEM}
					<li class="relative {tompelHere ? 'mt-16 sm:mt-0' : ''}">
						{#if tompelHere}
							<img
								src={tompel}
								alt=""
								width="96"
								height="80"
								class="tompel pointer-events-none absolute -top-[4.6rem] right-3 [image-rendering:pixelated]"
							/>
						{/if}
						<div class="{windowFrame} h-full">
							<div
								class="flex h-8 items-center gap-1.5 bg-text px-3 text-xs font-medium text-bg dark:bg-bg dark:text-text"
								aria-hidden="true"
							>
								<span class="size-2.5 rounded-full bg-muted/60"></span>
								<span class="size-2.5 rounded-full bg-muted/60"></span>
								<span class="size-2.5 rounded-full bg-muted/60"></span>
								<span class="ml-2">{item.name}</span>
							</div>
							{@render picture(
								item,
								'(min-width: 64rem) 32rem, (min-width: 40rem) 85vw, 190vw',
								shot(item)
							)}
							{@render caption(item)}
						</div>
					</li>
				{/each}
			</ul>
			<!-- Deskmate, under the windows he sits on. -->
			<div class="mt-4 flex flex-wrap items-baseline gap-x-5 border-t border-border pt-3">
				<h3 class="text-xl font-bold tracking-tight">{DESKMATE_ITEM.name}</h3>
				<p class="text-muted">{FREE_STUFF.deskmateHere}</p>
				<p class="mt-1 basis-full leading-snug text-muted">{DESKMATE_ITEM.summary}</p>
				<p class="flex flex-wrap items-center gap-x-5">
					<a href={resolve('/deskmate')} class="deskmate-link {action}">
						{DESKMATE_ITEM.label}
						<Arrow />
					</a>
					<a href={DESKMATE_ITEM.sourceUrl} rel="external" class={source}>
						{DOWNLOADS.source}<span class="sr-only">: {DESKMATE_ITEM.name}</span>
					</a>
				</p>
			</div>
		</section>
		<!-- Games: the game's own pixel field, framed, its label a plate set on it. -->
		<section
			id={games.id}
			aria-labelledby="{games.id}-heading"
			class="scroll-mt-8 lg:col-start-1 lg:row-span-2 lg:row-start-2"
		>
			<h2 id="{games.id}-heading" class="text-2xl font-bold tracking-tight">{games.heading}</h2>
			<p class="mt-1 text-muted">{games.body}</p>
			{#each games.items as item (item.name)}
				<div
					class="relative mt-6 overflow-hidden rounded-xl border-4 border-text bg-text dark:border-elevated"
				>
					{@render picture(
						item,
						'(min-width: 64rem) 38rem, 100vw',
						'aspect-video w-full object-cover [image-rendering:pixelated] lg:aspect-square'
					)}
					<!-- The plate takes the other theme, like a photo frame on the home page. -->
					<div class="frame sm:absolute sm:bottom-4 sm:left-4 sm:max-w-xs sm:rounded-lg">
						{@render caption(item)}
					</div>
				</div>
			{/each}
			<!-- Game mods live inside the games they change, so they come under the game, the way
			     Deskmate comes under the windows. -->
			<div class="mt-4 flex flex-wrap items-baseline gap-x-5 border-t border-border pt-3">
				<h3 class="text-xl font-bold tracking-tight">{FREE_STUFF.mods.heading}</h3>
				<p class="mt-1 basis-full leading-snug text-muted">{FREE_STUFF.mods.body}</p>
				<p>
					<a href={resolve('/mods')} class={action}>{FREE_STUFF.mods.label} <Arrow /></a>
				</p>
			</div>
		</section>
		<!-- For programmers: the theme in the editor it colors. -->
		<section
			id={programmers.id}
			aria-labelledby="{programmers.id}-heading"
			class="scroll-mt-8 lg:col-start-2 lg:row-start-3"
		>
			<h2 id="{programmers.id}-heading" class="text-2xl font-bold tracking-tight">
				{programmers.heading}
			</h2>
			<p class="mt-1 text-muted">{programmers.body}</p>
			{#each programmers.items as item (item.name)}
				<div class="{windowFrame} mt-6">
					{@render picture(item, '(min-width: 64rem) 28rem, 100vw', shot(item))}
					{@render caption(item)}
				</div>
			{/each}
		</section>
	</div>
</div>

<ClosingPanel>
	<p class="max-w-3xl text-2xl leading-snug font-medium text-balance sm:text-3xl">{FREE_PROMISE}</p>
</ClosingPanel>
