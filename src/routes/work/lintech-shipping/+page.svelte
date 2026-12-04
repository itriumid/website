<script lang="ts">
	import ClosingPanel from '#lib/ClosingPanel.svelte';
	import Screenshot from '#lib/Screenshot.svelte';
	import PageHero from '#lib/PageHero.svelte';
	import Seo from '#lib/Seo.svelte';
	import drajatLight from '#lib/screenshots/lintech-drajat-light.webp?w=400;800;1200;1440&enhanced';
	import facilityLight from '#lib/screenshots/lintech-facility-light.webp?w=400;800;1200;1440&enhanced';
	import homeLight from '#lib/screenshots/lintech-home-light.webp?w=400;800;1200;1440&enhanced';
	import { buttonStack, primaryButton, secondaryButton, sectionHeading } from '#lib/styles.js';
	import { resolve } from '$app/paths';
	import { day } from '#lib/verdict.js';
	import { CHECK, CONTACT_HINT, EMAIL, LINTECH, SCORES, THREADS_URL } from '#lib/content.js';

	const { data } = $props();
	// Measured when the site last changed, not daily: the date says which change.
	const kept = $derived(data.scores?.lintech);
	const { caseStudy } = SCORES;
	const scoreNames = ['performance', 'accessibility', 'bestPractices', 'seo'] as const;

	// Each highlight's screenshot: the client's site at 1440 by 960, in its light theme for every
	// visitor (its ivory and blue sit better beside our colors than its navy does).
	const images = { drajat: drajatLight, facility: facilityLight };
</script>

<Seo
	title={LINTECH.title}
	description={LINTECH.description}
	path="/work/lintech-shipping"
	image={LINTECH.socialImage}
/>

<PageHero title={LINTECH.name} tagline={LINTECH.tagline} introduction={LINTECH.introduction}>
	{#snippet actions()}
		<!-- Secondary: pink is for the conversation, at the end, not for leaving at the top. -->
		<a href={LINTECH.siteUrl} rel="external" class={secondaryButton}>{LINTECH.siteLabel}</a>
	{/snippet}
	{#snippet media()}
		<Screenshot
			light={homeLight}
			alt={LINTECH.screenshot}
			lazy={false}
			class="rounded-xl border border-border"
		/>
	{/snippet}
</PageHero>

<section>
	<div class="mx-auto max-w-5xl space-y-20 px-5 py-20 sm:px-8">
		{#each LINTECH.highlights as highlight, index (highlight.title)}
			{@const image = images[highlight.image]}
			<div class="reveal grid items-center gap-8 md:grid-cols-2 md:gap-12">
				<div class={index % 2 === 1 ? 'md:order-last' : ''}>
					<h2 class="text-2xl font-semibold tracking-tight">{highlight.title}</h2>
					<p class="mt-3 text-lg leading-relaxed text-muted">{highlight.body}</p>
				</div>
				<Screenshot
					light={image}
					alt={highlight.alt}
					sizes="(min-width: 48rem) 30rem, 100vw"
					class="rounded-xl border border-border"
				/>
			</div>
		{/each}
	</div>
</section>

<section class="border-t border-border">
	<div class="mx-auto max-w-5xl px-5 py-20 sm:px-8">
		<h2 class={sectionHeading}>What else it does</h2>
		<ul class="mt-10 grid gap-x-12 gap-y-8 sm:grid-cols-2">
			{#each LINTECH.features as feature (feature.title)}
				<li>
					<h3 class="font-semibold">{feature.title}</h3>
					<p class="mt-2 leading-relaxed text-muted">{feature.body}</p>
				</li>
			{/each}
		</ul>
	</div>
</section>

{#if kept}
	<!-- How the finished site measures, phone beside computer: a small ruled table in the
	     receipt's manner, numbers right-aligned, dated by the change it measured. -->
	<section class="border-t border-border">
		<div class="mx-auto grid max-w-5xl gap-x-16 gap-y-8 px-5 py-20 sm:px-8 md:grid-cols-2">
			<div>
				<h2 class={sectionHeading}>{caseStudy.heading}</h2>
				<p class="mt-5 max-w-md leading-relaxed text-muted">
					{caseStudy.body(day(kept.mobile.measuredAt))}
				</p>
				<p class="mt-6">
					<a
						href="{resolve('/check')}#why"
						class="inline-flex min-h-11 items-center font-semibold underline decoration-accent-edge decoration-2 underline-offset-4 hover:text-accent-text"
					>
						{SCORES.why}
					</a>
				</p>
			</div>
			<table class="w-full self-start text-left">
				<thead>
					<tr class="border-b-2 border-text text-sm text-muted">
						<td class="pb-3"></td>
						<th scope="col" class="pb-3 text-right font-semibold">{caseStudy.phone}</th>
						<th scope="col" class="pb-3 text-right font-semibold">{caseStudy.computer}</th>
					</tr>
				</thead>
				<tbody>
					<tr class="border-b border-dashed border-control-border/60">
						<th scope="row" class="py-3 font-normal">{caseStudy.shows}</th>
						<td class="py-3 text-right font-bold tabular-nums">
							{caseStudy.seconds(kept.mobile.timings.firstPaint)}
						</td>
						<td class="py-3 text-right font-bold tabular-nums">
							{caseStudy.seconds(kept.desktop.timings.firstPaint)}
						</td>
					</tr>
					{#each scoreNames as score (score)}
						<tr class="border-b border-dashed border-control-border/60 last:border-b-0">
							<th scope="row" class="py-3 font-normal">{CHECK.details.scores[score].name}</th>
							<td class="py-3 text-right font-bold tabular-nums">{kept.mobile.scores[score]}</td>
							<td class="py-3 text-right font-bold tabular-nums">
								{kept.desktop.scores[score]}
							</td>
						</tr>
					{/each}
				</tbody>
			</table>
		</div>
	</section>
{/if}

<ClosingPanel>
	<h2 class="max-w-2xl text-3xl font-bold tracking-tight text-balance sm:text-4xl">
		{LINTECH.closing.heading}
	</h2>
	<p class="mt-5 max-w-2xl text-lg leading-relaxed text-muted">{LINTECH.closing.body}</p>
	<div class="mt-8 {buttonStack}">
		<!-- Threads leads: most clients first meet us there. Email is for whoever prefers it. -->
		<a href={THREADS_URL} rel="external" class={primaryButton}>Message us on Threads</a>
		<a href="mailto:{EMAIL}" class={secondaryButton}>{EMAIL}</a>
	</div>
	<p class="mt-6 max-w-xl leading-relaxed text-muted">{CONTACT_HINT}</p>
</ClosingPanel>
