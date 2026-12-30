<script lang="ts">
	import Arrow from '#lib/Arrow.svelte';
	import ContactActions from '#lib/ContactActions.svelte';
	import type { Picture } from '@sveltejs/enhanced-img';
	import { resolve } from '$app/paths';
	import Seo from '#lib/Seo.svelte';
	import Screenshot from '#lib/Screenshot.svelte';
	import mark from '#lib/itrium-mark.svg';
	import lintechHome from '#lib/screenshots/lintech-home-light.webp?w=480;960&enhanced';
	import tallOrderVillage from '#lib/screenshots/tall-order-village.webp?w=480;960&enhanced';
	import amberLight from '#lib/screenshots/amber-light.webp?w=480;960&enhanced';
	import amberDark from '#lib/screenshots/amber-dark.webp?w=480;960&enhanced';
	import flintLight from '#lib/screenshots/split-bill-light.webp?w=480;960&enhanced';
	import flintDark from '#lib/screenshots/split-bill-dark.webp?w=480;960&enhanced';
	import honkPadLight from '#lib/screenshots/honk-pad-light.webp?w=480;558&enhanced';
	import honkPadDark from '#lib/screenshots/honk-pad-dark.webp?w=480;558&enhanced';
	import { measured, shows } from '#lib/scores.js';
	import {
		AMBER,
		CONTACT_BODY,
		CONTACT_HINT,
		CONTACT_HEADING,
		DESCRIPTION,
		DESK,
		DISCORD_URL,
		EMAIL,
		FLINT,
		GITHUB_URL,
		GRAY_AREA,
		HONK_ITEM,
		INSTAGRAM_URL,
		LETTER,
		LINTECH,
		NAME_STORY,
		SCORES,
		SITE_URL,
		TALL_ORDER_ITEM,
		THREADS_URL,
		TITLE
	} from '#lib/content.js';

	const organization = {
		'@context': 'https://schema.org',
		'@type': 'Organization',
		name: 'Itrium',
		url: SITE_URL,
		logo: `${SITE_URL}/icon-512.png`,
		email: EMAIL,
		description: DESCRIPTION,
		sameAs: [GITHUB_URL, INSTAGRAM_URL, THREADS_URL, DISCORD_URL]
	};

	const { data } = $props();
	const now = $derived(new Date(data.now));
	// itrium.id's own phone measurement, said under How we work.
	const site = $derived(data.scores?.itrium?.mobile);

	type Frame = {
		name: string;
		label: string;
		/** A page of this site, or else an outside address. */
		page?: '/work/lintech-shipping' | '/tall-order' | '/honk';
		url?: string;
		light: Picture;
		/** The frame is the other theme's surface, so it shows the other theme's screenshot. */
		dark?: Picture;
		/** The frame's tilt: a little on phones, more on the desk. */
		tilt: string;
		/** Where it lies on the wide desk: left of the letter, or right of it. */
		place: string;
		/** Its name while pages change, so it grows into the same photo on the page it opens. */
		travels?: string;
	};

	// Client work and our own things on one desk: a client's site sits beside our game.
	const made: Frame[] = [
		{
			name: LINTECH.name,
			label: DESK.made.lintech,
			page: '/work/lintech-shipping',
			light: lintechHome,
			tilt: '-rotate-2 xl:-rotate-6',
			place: 'xl:col-start-1 xl:row-start-1 xl:mt-16 xl:mr-6',
			travels: 'travels-lintech'
		},
		{
			name: AMBER.name,
			label: DESK.made.amber,
			url: AMBER.url,
			light: amberLight,
			dark: amberDark,
			tilt: 'rotate-2 xl:rotate-5',
			place: 'xl:col-start-3 xl:row-start-1 xl:mt-2 xl:ml-6'
		},
		{
			name: TALL_ORDER_ITEM.name,
			label: DESK.made.tallOrder,
			page: '/tall-order',
			light: tallOrderVillage,
			tilt: '-rotate-2 xl:rotate-4',
			place: 'xl:col-start-1 xl:row-start-2 xl:row-span-2 xl:mt-10 xl:mr-10 xl:ml-6'
		},
		{
			name: FLINT.name,
			label: DESK.made.flint,
			url: FLINT.url,
			light: flintLight,
			dark: flintDark,
			tilt: 'rotate-2 xl:-rotate-4',
			place: 'xl:col-start-3 xl:row-start-2 xl:mt-10 xl:ml-10'
		},
		{
			name: HONK_ITEM.name,
			label: DESK.made.honk,
			page: '/honk',
			light: honkPadLight,
			dark: honkPadDark,
			tilt: '-rotate-2 xl:rotate-6',
			place: 'xl:col-start-3 xl:row-start-3 xl:row-span-2 xl:mt-10 xl:ml-12 xl:w-48 2xl:ml-24',
			travels: 'travels-honk'
		}
	];

	const values: { title: string; body: string; free?: boolean }[] = [
		DESK.values.honest,
		DESK.values.privacy,
		{ ...DESK.values.free, free: true }
	];
	// Each sticker stuck on at its own angle.
	const stickerTilt = ['-rotate-2', 'rotate-2 sm:mt-5', '-rotate-1 sm:mt-1'];
</script>

<Seo title={TITLE} description={DESCRIPTION} path="/" structuredData={organization} />

<!-- The home page is a desk. The letter introduces us in the middle; what we've made, for clients
     and for everyone, sits around it in photo frames; what we hold to is on stickers under it.
     On phones the letter comes first, then the stickers, then the frames in a row you swipe. -->
<div class="desk">
	<section class="overflow-hidden px-3 pt-10 pb-4 sm:px-5 xl:pt-16 xl:pb-24">
		<!-- Old links to the home page's sections land on the desk. -->
		<span id="services" class="block scroll-mt-8"></span>
		<div
			class="mx-auto grid max-w-7xl grid-cols-1 gap-x-10 xl:grid-cols-[minmax(0,1fr)_minmax(0,40rem)_minmax(0,1fr)] xl:grid-rows-[auto_auto_auto_auto]"
		>
			<article
				class="letter travels-letter relative mx-auto w-full max-w-2xl rounded-[1.75rem] px-6 pt-16 pb-9 shadow-2xl shadow-black/30 sm:px-12 md:-rotate-1 xl:col-start-2 xl:row-span-3 xl:row-start-1 xl:max-w-none"
			>
				<!-- Our mark, stuck on the letter's corner like a sticker. -->
				<span
					class="absolute -top-7 right-6 size-20 rotate-6 overflow-hidden rounded-[1.4rem] shadow-xl ring-[5px] shadow-black/40 ring-text sm:size-24 xl:-top-12 xl:right-auto xl:-left-8 xl:size-28 xl:-rotate-6"
					aria-hidden="true"
				>
					<img src={mark} alt="" width="112" height="112" class="size-full scale-[1.07]" />
				</span>
				<!-- The name gets its own line wherever our font wraps it anyway, so it never jumps to a
			     second line when the font arrives. Measure again if the greeting or the font changes. -->
				<h1 class="text-5xl leading-none font-bold tracking-tight text-balance sm:text-7xl">
					{LETTER.greeting[0]}
					<span class="highlight block w-fit min-[422px]:inline">{LETTER.greeting[1]}</span>
				</h1>
				<p class="mt-6 max-w-xl text-lg leading-relaxed text-muted sm:text-xl">{LETTER.note}</p>
				<p class="mt-4 max-w-xl text-lg leading-relaxed text-muted sm:text-xl">{NAME_STORY}</p>
				<p class="mt-6 text-lg font-medium italic">{LETTER.signature}</p>
				<div class="mt-8"><ContactActions /></div>
			</article>

			<!-- What we hold to. The free one is a door to the free stuff. -->
			<section aria-labelledby="values" class="xl:col-start-2 xl:row-start-4">
				<h2 id="values" class="sr-only">{DESK.values.heading}</h2>
				<ul
					class="mt-12 flex flex-col gap-4 px-2 sm:flex-row sm:flex-wrap sm:justify-center xl:mt-14 xl:flex-nowrap"
				>
					{#each values as value, index (value.title)}
						<li
							class="sticker rounded-[1.6rem] shadow-lg shadow-black/25 sm:w-60 xl:w-auto xl:flex-1 {stickerTilt[
								index
							]}"
						>
							{#snippet text()}
								<span class="sticker-dot block font-bold">
									<span
										class={value.free
											? 'underline decoration-accent-edge decoration-2 underline-offset-4'
											: ''}
									>
										{value.title}
									</span>{#if value.free}<Arrow class="ml-1.5 align-[-0.125em]" />{/if}
								</span>
								<span class="mt-1 block text-sm leading-snug text-muted">{value.body}</span>
							{/snippet}
							{#if value.free}
								<a
									href={resolve('/free-stuff')}
									class="block rounded-[1.25rem] px-5 py-3.5 transition-colors hover:bg-elevated focus-visible:outline-offset-[-6px]"
								>
									{@render text()}
								</a>
							{:else}
								<p class="px-5 py-3.5">{@render text()}</p>
							{/if}
						</li>
					{/each}
				</ul>
			</section>

			<!-- What we've made: one list, a swiped row on phones, a grid on tablets (its last row centered), and on wide
		     screens spread around the letter (the list steps aside with display: contents, so each
		     frame takes its own place in the desk's grid). -->
			<section aria-labelledby="made" class="mt-14 xl:contents">
				<span id="work" class="block scroll-mt-8"></span>
				<span id="free-stuff" class="block scroll-mt-8"></span>
				<span id="tools" class="block scroll-mt-8"></span>
				<span id="games" class="block scroll-mt-8"></span>
				<h2 id="made" class="px-2 text-2xl font-bold tracking-tight xl:sr-only">
					{DESK.made.heading}
				</h2>
				<ul
					class="-mx-3 flex snap-x snap-mandatory scroll-px-5 gap-6 overflow-x-auto px-5 pt-6 pb-8 sm:-mx-5 sm:scroll-px-8 sm:px-8 md:mx-0 md:flex-wrap md:justify-center md:overflow-visible md:px-2 xl:contents"
				>
					{#each made as frame (frame.name)}
						<li
							class="w-60 shrink-0 snap-start md:w-auto md:max-xl:w-[calc((100%-3rem)/3)] {frame.place}"
						>
							{#snippet picture()}
								<Screenshot
									light={frame.dark ?? frame.light}
									dark={frame.light}
									alt=""
									lazy={false}
									sizes="(min-width: 80rem) 16rem, (min-width: 48rem) 30vw, 15rem"
									class="aspect-[8/5] rounded-xl object-cover object-top"
								/>
								<span class="mt-2.5 block px-1 font-semibold">
									{frame.name}{#if frame.url}<Arrow
											class="ml-1 -rotate-45 align-[-0.125em] text-muted"
										/><span class="sr-only">{DESK.made.opens(new URL(frame.url).host)}</span>{/if}
								</span>
								<span class="block px-1 text-sm text-muted">{frame.label}</span>
							{/snippet}
							<!-- A page of this site, or an outside one: two links, so an outside one says so. -->
							{#if frame.page}
								<a
									href={resolve(frame.page)}
									class="frame group block rounded-2xl p-2 pb-3 shadow-xl shadow-black/30 transition-transform duration-300 ease-out motion-safe:hover:scale-[1.03] motion-safe:hover:rotate-0 {frame.tilt} {frame.travels}"
								>
									{@render picture()}
								</a>
							{:else}
								<a
									href={frame.url}
									rel="external"
									class="frame group block rounded-2xl p-2 pb-3 shadow-xl shadow-black/30 transition-transform duration-300 ease-out motion-safe:hover:scale-[1.03] motion-safe:hover:rotate-0 {frame.tilt}"
								>
									{@render picture()}
								</a>
							{/if}
						</li>
					{/each}
				</ul>
			</section>
		</div>
	</section>

	<!-- The rest of the desk: how we work on a note in a white frame, beside a reply card for
     writing to us, the letter's answer. -->
	<div
		class="mx-auto grid max-w-6xl grid-cols-1 items-start gap-12 px-3 pb-20 sm:px-5 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16 lg:pb-28"
	>
		<section
			id="how-we-work"
			aria-labelledby="how"
			class="frame reveal mx-auto w-full max-w-xl scroll-mt-8 rounded-2xl p-7 shadow-xl shadow-black/30 sm:p-9 md:rotate-1 lg:mt-20"
		>
			<h2 id="how" class="text-2xl font-bold tracking-tight">How we work</h2>
			<p class="mt-4 text-lg leading-relaxed">{GRAY_AREA}</p>
			{#if site}
				{@const age = measured(site.measuredAt, now)}
				<!-- Our own site, measured like any other: the proof under the claim, and the way to the
			     checker for anyone who wants theirs measured the same way. -->
				<p class="mt-5 leading-relaxed text-muted">
					{SCORES.site(shows(site), site.scores.performance)}
					{age.fresh ? SCORES.daily(age.when) : SCORES.stale(age.when)}
				</p>
				<p class="mt-3">
					<a
						href={resolve('/check')}
						class="inline-flex min-h-11 items-center font-semibold underline decoration-accent-edge decoration-2 underline-offset-4 hover:text-accent-text"
					>
						{SCORES.checkYours}
					</a>
				</p>
			{/if}
		</section>

		<section
			id="contact"
			aria-labelledby="contact-heading"
			class="letter reveal mx-auto w-full max-w-2xl scroll-mt-8 rounded-[1.75rem] px-6 py-12 shadow-2xl shadow-black/30 sm:px-12 sm:py-14 md:-rotate-1"
		>
			<h2 id="contact-heading" class="text-3xl font-bold tracking-tight text-balance sm:text-5xl">
				{CONTACT_HEADING}
			</h2>
			<p class="mt-5 text-lg leading-relaxed text-muted">{CONTACT_BODY}</p>
			<div class="mt-8"><ContactActions /></div>
			<p class="mt-6 leading-relaxed text-muted">{CONTACT_HINT}</p>
		</section>
	</div>
</div>
