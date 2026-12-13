<script lang="ts">
	import { resolve } from '$app/paths';
	import ClosingPanel from '#lib/ClosingPanel.svelte';
	import PageHero from '#lib/PageHero.svelte';
	import Seo from '#lib/Seo.svelte';
	import { buttonStack, primaryButton, secondaryButton, sectionHeading } from '#lib/styles.js';
	import {
		DISCORD_URL,
		DOWNLOADS,
		FREE_PROMISE,
		FREE_STUFF,
		GLEANER,
		GLEANER_MOD,
		LUDEON_NOTICE,
		MODS,
		SITE_URL
	} from '#lib/content.js';

	const url = `${SITE_URL}/mods/gleaner`;
	// The mod, and where it sits: Freebies, then Game mods, then Gleaner.
	const structuredData = {
		'@context': 'https://schema.org',
		'@graph': [
			{
				'@type': 'SoftwareApplication',
				name: GLEANER_MOD.name,
				description: GLEANER.description,
				url,
				applicationCategory: 'GameApplication',
				operatingSystem: 'Windows, macOS, Linux',
				license: 'https://opensource.org/license/mit',
				offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
				publisher: { '@type': 'Organization', name: 'Itrium', url: SITE_URL }
			},
			{
				'@type': 'BreadcrumbList',
				itemListElement: [
					{
						'@type': 'ListItem',
						position: 1,
						name: FREE_STUFF.heading,
						item: `${SITE_URL}/free-stuff`
					},
					{ '@type': 'ListItem', position: 2, name: MODS.heading, item: `${SITE_URL}/mods` },
					{ '@type': 'ListItem', position: 3, name: GLEANER_MOD.name, item: url }
				]
			}
		]
	};

	// The ways to get it: the Workshop once it's there, and the zip always.
	const ways = [GLEANER.get.workshop, GLEANER.get.zip].filter((way) => way !== undefined);

	const link =
		'inline-flex min-h-11 items-center underline decoration-accent-edge decoration-2 underline-offset-4 hover:text-accent-text';
</script>

<Seo
	title={GLEANER.title}
	description={GLEANER.description}
	path="/mods/gleaner"
	{structuredData}
/>

<PageHero title={GLEANER_MOD.name} tagline={GLEANER.tagline} introduction={GLEANER.introduction}>
	{#snippet actions()}
		<a href="#download" class={primaryButton}>{GLEANER.download}</a>
		<a href={GLEANER.sourceUrl} rel="external" class={secondaryButton}>{DOWNLOADS.source}</a>
	{/snippet}
	<!-- In the text column, so the ruler starts on the title's edge. -->
	<div class="mt-14">
		<!-- One carcass's life, from death to rot, as a ruler: across on wider screens, down on
		     phones. Gleaner's own stop is the one in pink. No screenshot: the mechanism is the
		     picture. -->
		<figure aria-labelledby="life-heading">
			<h2 id="life-heading" class="text-lg font-semibold">{GLEANER.life.label}</h2>
			<ol class="mt-8 grid md:grid-cols-4">
				{#each GLEANER.life.stops as stop (stop.when)}
					{@const ours = 'gleaner' in stop}
					<li
						class="relative border-l border-border pb-8 pl-6 last:border-transparent last:pb-0 md:border-t md:border-l-0 md:pt-6 md:pr-6 md:pb-0 md:pl-0"
					>
						<span
							aria-hidden="true"
							class="absolute rounded-full {ours
								? 'top-0.5 -left-2 size-4 border-2 border-accent-edge bg-accent md:-top-2 md:left-0'
								: 'top-1.5 -left-[5px] size-2.5 bg-muted md:-top-[5px] md:left-0'}"
						></span>
						<p class="font-semibold {ours ? 'text-accent-text' : ''}">{stop.when}</p>
						<p class="mt-2 text-sm leading-relaxed text-muted">{stop.body}</p>
					</li>
				{/each}
			</ol>
		</figure>
	</div>
</PageHero>

<section>
	<div class="mx-auto max-w-5xl px-5 py-20 sm:px-8">
		<h2 class={sectionHeading}>{GLEANER.featuresHeading}</h2>
		<ul class="mt-8 grid gap-x-12 md:grid-cols-2">
			{#each GLEANER.features as feature (feature.title)}
				<li class="border-t border-border py-6">
					<h3 class="text-lg font-semibold">{feature.title}</h3>
					<p class="mt-2 max-w-xl leading-relaxed text-muted">{feature.body}</p>
				</li>
			{/each}
		</ul>
	</div>
</section>

<!-- What a setting says about itself, beside the promise that every one does. -->
<section class="border-t border-border">
	<div class="mx-auto grid max-w-5xl items-center gap-10 px-5 py-20 sm:px-8 md:grid-cols-2">
		<div>
			<h2 class={sectionHeading}>{GLEANER.settings.heading}</h2>
			<p class="mt-5 text-lg leading-relaxed text-muted">{GLEANER.settings.body}</p>
		</div>
		<figure
			aria-label={GLEANER.settings.sampleLabel}
			class="rounded-xl border border-border bg-surface p-5 text-sm leading-relaxed sm:p-6"
		>
			<p class="text-base font-semibold">{GLEANER.settings.sample.name}</p>
			<p class="mt-2 text-muted">{GLEANER.settings.sample.body}</p>
			<dl class="mt-4 grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 border-t border-border pt-4">
				{#each GLEANER.settings.sample.lines as line (line.term)}
					<dt class="font-semibold">{line.term}:</dt>
					<dd class="text-muted">{line.text}</dd>
				{/each}
			</dl>
		</figure>
	</div>
</section>

<section class="border-t border-border">
	<div class="mx-auto max-w-5xl px-5 py-20 sm:px-8">
		<h2 class={sectionHeading}>{GLEANER.performance.heading}</h2>
		<p class="mt-5 max-w-2xl text-lg leading-relaxed text-muted">{GLEANER.performance.body}</p>
		<!-- The one measured figure, underlined rather than colored. -->
		<p class="mt-8 max-w-3xl text-2xl leading-snug font-semibold text-balance">
			{GLEANER.performance.measured.before}<span
				class="underline decoration-accent-edge decoration-4 underline-offset-[6px]"
			>
				{GLEANER.performance.measured.figure}
			</span>{GLEANER.performance.measured.after}
		</p>
		<ul class="mt-10 border-t border-border">
			{#each GLEANER.performance.promises as promise (promise.title)}
				<li class="grid gap-x-10 gap-y-2 border-b border-border py-6 lg:grid-cols-[13rem_1fr]">
					<h3 class="text-lg font-semibold">{promise.title}</h3>
					<p class="max-w-2xl leading-relaxed text-muted">{promise.body}</p>
				</li>
			{/each}
		</ul>
	</div>
</section>

<!-- Ruled rows, like every download section on the site: one per way to get it. -->
<section id="download" class="scroll-mt-8 border-t border-border">
	<div class="mx-auto max-w-5xl px-5 py-20 sm:px-8">
		<h2 class={sectionHeading}>{GLEANER.get.heading}</h2>
		<p class="mt-5 text-lg text-muted">{GLEANER.get.requires}</p>
		<ol class="mt-10 border-t border-border">
			{#each ways as way (way.url)}
				<li class="grid gap-x-10 gap-y-4 border-b border-border py-8 lg:grid-cols-[13rem_1fr]">
					<div>
						<h3 class="text-2xl font-bold tracking-tight">{way.name}</h3>
						<p class="mt-1 text-sm text-muted">{way.note}</p>
					</div>
					<div>
						<a href={way.url} rel="external" class={primaryButton}>{way.label}</a>
						{#if 'step' in way}
							<p class="mt-4 max-w-xl text-sm leading-relaxed text-muted">{way.step}</p>
						{/if}
					</div>
				</li>
			{/each}
		</ol>
		<p class="mt-6 flex flex-wrap items-center gap-x-5 text-sm text-muted">
			<a href={GLEANER.get.releases} rel="external" class={link}>{DOWNLOADS.releases}</a>
			<a href={GLEANER.sourceUrl} rel="external" class={link}>{DOWNLOADS.source}</a>
		</p>
	</div>
</section>

<section class="border-t border-border">
	<div class="mx-auto max-w-5xl px-5 py-20 sm:px-8">
		<h2 class={sectionHeading}>{GLEANER.help.heading}</h2>
		<p class="mt-5 max-w-2xl text-lg leading-relaxed text-muted">{GLEANER.help.body}</p>
		<p class="mt-8 flex flex-wrap gap-3">
			<a href={DISCORD_URL} rel="external" class={secondaryButton}>{GLEANER.help.discord}</a>
			<a href={GLEANER.help.issuesUrl} rel="external" class={secondaryButton}>
				{GLEANER.help.issues}
			</a>
		</p>
		<!-- Ludeon's notice, required with every RimWorld mod: in view, but quiet. -->
		<p class="mt-16 max-w-3xl text-sm leading-relaxed text-muted">{LUDEON_NOTICE}</p>
	</div>
</section>

<!-- The way onward is the way up: the other game mods, then everything else we make for free. -->
<ClosingPanel>
	<p class="max-w-3xl text-2xl leading-snug font-medium text-balance sm:text-3xl">{FREE_PROMISE}</p>
	<div class="mt-8 {buttonStack}">
		<a href={resolve('/mods')} class={secondaryButton}>{MODS.more}</a>
		<a href={resolve('/free-stuff')} class={secondaryButton}>{FREE_STUFF.more}</a>
	</div>
</ClosingPanel>
