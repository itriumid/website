<script lang="ts">
	import ContactActions from '#lib/ContactActions.svelte';
	import DeskOpening from '#lib/DeskOpening.svelte';
	import Screenshot from '#lib/Screenshot.svelte';
	import Seo from '#lib/Seo.svelte';
	import drajat from '#lib/screenshots/lintech-drajat-photo.webp?w=400;800;1200;1600;2304&enhanced';
	import home from '#lib/screenshots/lintech-home-light.webp?w=400;800;1200;1440&enhanced';
	import panorama from '#lib/screenshots/lintech-panorama.webp?w=400;800;1200;1600;2176&enhanced';
	import { secondaryButton } from '#lib/styles.js';
	import { resolve } from '$app/paths';
	import { day } from '#lib/verdict.js';
	import { CHECK, CONTACT_HINT, LINTECH, SCORES } from '#lib/content.js';

	const { data } = $props();
	// Measured when the site last changed, not daily: the date says which change.
	const kept = $derived(data.scores?.lintech);
	const { caseStudy } = SCORES;
	const scoreNames = ['performance', 'accessibility', 'bestPractices', 'seo'] as const;

	// Two photos as the client's site shows them, each captured from it at twice the size: the ferry
	// at 1152 by 560, and the way in to the 360° view at 1088 by 454, which phones see the middle of.
	const [project, yard] = LINTECH.highlights;
	const photos = [
		{ ...project, picture: drajat, shape: '', tilt: 'xl:rotate-[0.6deg]' },
		{
			...yard,
			picture: panorama,
			shape: 'aspect-[3/2] object-cover sm:aspect-auto',
			tilt: 'xl:-rotate-[0.5deg] min-[90rem]:-mx-16'
		}
	];
	const bigHeading = 'text-4xl font-bold tracking-tight text-balance sm:text-5xl';
</script>

<Seo
	title={LINTECH.title}
	description={LINTECH.description}
	path="/work/lintech-shipping"
	image={LINTECH.socialImage}
/>

<!-- The home page's desk, with the client's photo opened: their site, two large photos from it, what
     it does on one sheet, and at the end how it measures beside a letter, as the home page ends.
     Quieter than our own things' pages: it speaks for a client, so everything lies nearly straight. -->
<div class="desk overflow-x-clip">
	<DeskOpening
		title={LINTECH.name}
		tagline={LINTECH.tagline}
		introduction={LINTECH.introduction}
		side="left"
	>
		{#snippet actions()}
			<!-- Secondary: pink is for the conversation, at the end, not for leaving at the top. -->
			<a href={LINTECH.siteUrl} rel="external" class={secondaryButton}>{LINTECH.siteLabel}</a>
		{/snippet}
		{#snippet object()}
			<div
				class="frame travels-lintech relative rounded-2xl p-2 shadow-xl shadow-black/30 sm:p-3 xl:-rotate-1"
			>
				<Screenshot
					light={home}
					alt={LINTECH.screenshot}
					lazy={false}
					sizes="(min-width: 80rem) 52rem, 100vw"
					class="aspect-[8/5] rounded-xl object-cover object-top"
				/>
				<p
					class="sticker sticker-dot absolute -bottom-7 left-5 -rotate-2 rounded-[1.6rem] px-5 py-3 font-bold shadow-lg shadow-black/25 xl:left-12"
				>
					{LINTECH.live}
				</p>
			</div>
		{/snippet}
	</DeskOpening>

	<div class="mx-auto max-w-6xl space-y-10 px-3 pb-20 sm:px-5 lg:space-y-16 lg:pb-28">
		{#each photos as photo (photo.title)}
			<section
				class="frame reveal rounded-2xl p-2 pb-6 shadow-xl shadow-black/30 sm:p-3 sm:pb-8 {photo.tilt}"
			>
				<Screenshot
					light={photo.picture}
					alt={photo.alt}
					sizes="(min-width: 90rem) 80rem, (min-width: 40rem) 100vw, 160vw"
					class="rounded-xl {photo.shape}"
				/>
				<div
					class="grid gap-x-12 gap-y-3 px-3 pt-6 sm:px-6 sm:pt-8 lg:grid-cols-[20rem_minmax(0,1fr)]"
				>
					<h2 class="text-2xl font-bold tracking-tight text-balance sm:text-3xl">{photo.title}</h2>
					<p class="max-w-2xl leading-relaxed text-muted sm:text-lg">{photo.body}</p>
				</div>
			</section>
		{/each}
	</div>

	<!-- What else it does, on one sheet: the customers' gains in two columns, the team's in a third. -->
	<section aria-labelledby="features" class="mx-auto max-w-6xl px-3 sm:px-5">
		<div class="letter rounded-[1.75rem] px-6 py-10 shadow-2xl shadow-black/30 sm:px-12 sm:py-16">
			<h2 id="features" class={bigHeading}>{LINTECH.features.heading}</h2>
			<div class="mt-10 grid gap-x-14 gap-y-12 lg:grid-cols-[2fr_1fr]">
				{#each LINTECH.features.groups as group, index (group.heading)}
					<div>
						<h3 class="border-b-2 border-text pb-3 text-xl font-bold tracking-tight">
							{group.heading}
						</h3>
						<ul class="grid gap-x-14 {index === 0 ? 'sm:grid-cols-2' : ''}">
							{#each group.items as item (item.title)}
								<li class="pt-6">
									<h4 class="text-lg font-semibold">{item.title}</h4>
									<p class="mt-1 leading-relaxed text-muted">{item.body}</p>
								</li>
							{/each}
						</ul>
					</div>
				{/each}
			</div>
		</div>
	</section>

	<div
		class="mx-auto grid max-w-6xl grid-cols-1 items-start gap-10 px-3 py-20 sm:px-5 lg:gap-16 lg:py-28 {kept
			? 'lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]'
			: ''}"
	>
		{#if kept}
			<!-- How the finished site measures, phone beside computer: a small ruled table in the
			     receipt's manner, numbers right-aligned, dated by the change it measured. -->
			<section
				aria-labelledby="measures"
				class="frame reveal mx-auto w-full max-w-2xl rounded-2xl p-7 shadow-xl shadow-black/30 sm:p-9 md:rotate-1 lg:mt-14"
			>
				<h2 id="measures" class="text-2xl font-bold tracking-tight">{caseStudy.heading}</h2>
				<table class="mt-5 w-full text-left">
					<thead>
						<tr class="border-b-2 border-text text-muted">
							<td class="pb-3"></td>
							<th scope="col" class="pb-3 pl-3 text-right font-semibold">{caseStudy.phone}</th>
							<th scope="col" class="pb-3 pl-3 text-right font-semibold">{caseStudy.computer}</th>
						</tr>
					</thead>
					<tbody>
						<tr class="border-b border-dashed border-control-border/60">
							<th scope="row" class="py-3 font-normal">{caseStudy.shows}</th>
							<td class="py-3 pl-3 text-right font-bold tabular-nums">
								{caseStudy.seconds(kept.mobile.timings.firstPaint)}
							</td>
							<td class="py-3 pl-3 text-right font-bold tabular-nums">
								{caseStudy.seconds(kept.desktop.timings.firstPaint)}
							</td>
						</tr>
						{#each scoreNames as score (score)}
							<tr class="border-b border-dashed border-control-border/60 last:border-b-0">
								<th scope="row" class="py-3 font-normal">{CHECK.details.scores[score].name}</th>
								<td class="py-3 pl-3 text-right font-bold tabular-nums">
									{kept.mobile.scores[score]}
								</td>
								<td class="py-3 pl-3 text-right font-bold tabular-nums">
									{kept.desktop.scores[score]}
								</td>
							</tr>
						{/each}
					</tbody>
				</table>
				<p class="mt-5 leading-relaxed text-muted">{caseStudy.body(day(kept.mobile.measuredAt))}</p>
				<p class="mt-3">
					<a
						href="{resolve('/check')}#why"
						class="inline-flex min-h-11 items-center font-semibold underline decoration-accent-edge decoration-2 underline-offset-4 hover:text-accent-text"
					>
						{SCORES.why}
					</a>
				</p>
			</section>
		{/if}

		<section
			aria-labelledby="closing"
			class="letter reveal mx-auto w-full max-w-2xl rounded-[1.75rem] px-6 py-12 shadow-2xl shadow-black/30 sm:px-12 sm:py-14 md:-rotate-1"
		>
			<h2 id="closing" class={bigHeading}>{LINTECH.closing.heading}</h2>
			<p class="mt-5 text-lg leading-relaxed text-muted">{LINTECH.closing.body}</p>
			<div class="mt-8"><ContactActions /></div>
			<p class="mt-6 leading-relaxed text-muted">{CONTACT_HINT}</p>
		</section>
	</div>
</div>
