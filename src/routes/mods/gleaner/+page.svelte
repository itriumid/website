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

	const install = GLEANER.install;
	const workshopUrl = install.get.workshop.url;

	const link =
		'inline-flex min-h-11 items-center underline decoration-accent-edge decoration-2 underline-offset-4 hover:text-accent-text';
</script>

<Seo
	title={GLEANER.title}
	description={GLEANER.description}
	path="/mods/gleaner"
	{structuredData}
/>

<!-- The opening is the install path: get it, turn it on, forget about it. The third step is
     Gleaner's job, so it's the one in pink. -->
<PageHero title={GLEANER_MOD.name} tagline={GLEANER.tagline} introduction={GLEANER.introduction}>
	<section id="download" aria-label={install.label} class="mt-14 scroll-mt-8">
		<ol class="grid border-t-2 border-border lg:grid-cols-[1fr_1fr_1.15fr]">
			<li class="border-b border-border py-8 lg:border-b-0 lg:pr-8">
				<p class="text-sm font-semibold text-muted">1</p>
				<h2 class="mt-2 text-3xl font-bold tracking-tight">{install.get.title}</h2>
				<p class="mt-3 text-sm text-muted">{install.requires}</p>
				<div class="mt-6 grid gap-6">
					<div>
						<h3 class="font-semibold">{install.get.workshop.name}</h3>
						{#if workshopUrl}
							<p class="mt-1 text-sm leading-relaxed text-muted">{install.get.workshop.note}</p>
							<a href={workshopUrl} rel="external" class="mt-4 {primaryButton}">
								{install.get.workshop.label}
							</a>
						{:else}
							<p class="mt-1 text-sm leading-relaxed text-muted">{install.get.workshop.soon}</p>
						{/if}
					</div>
					<div>
						<h3 class="font-semibold">{install.get.zip.name}</h3>
						<p class="mt-1 text-sm leading-relaxed text-muted">{install.get.zip.note}</p>
						<a
							href={install.get.zip.url}
							rel="external"
							class="mt-4 {workshopUrl ? secondaryButton : primaryButton}"
						>
							{install.get.zip.label}
						</a>
					</div>
				</div>
				<p class="mt-4 flex flex-wrap items-center gap-x-5 text-sm text-muted">
					<a href={install.get.harmony.url} rel="external" class={link}>
						{install.get.harmony.label}
					</a>
					<a href={install.get.releases} rel="external" class={link}>{DOWNLOADS.releases}</a>
					<a href={GLEANER.sourceUrl} rel="external" class={link}>{DOWNLOADS.source}</a>
				</p>
			</li>
			<li class="border-b border-border py-8 lg:border-b-0 lg:border-l lg:px-8">
				<p class="text-sm font-semibold text-muted">2</p>
				<h2 class="mt-2 text-3xl font-bold tracking-tight">{install.turnOn.title}</h2>
				<dl class="mt-6 grid gap-4 text-sm leading-relaxed">
					{#each install.turnOn.ways as way (way.name)}
						<div>
							<dt class="font-semibold">{way.name}</dt>
							<dd class="mt-1 text-muted">{way.text}</dd>
						</div>
					{/each}
				</dl>
				<p class="mt-4 text-sm leading-relaxed text-muted">{install.turnOn.then}</p>
				<!-- The mod's row in the mod list, drawn plainly: a ticked box and its name. -->
				<p
					aria-hidden="true"
					class="mt-6 inline-flex items-center gap-3 rounded-xl border border-border bg-elevated px-4 py-3 text-sm font-semibold"
				>
					<svg viewBox="0 0 20 20" class="size-5 shrink-0" fill="none">
						<rect
							x="0.5"
							y="0.5"
							width="19"
							height="19"
							rx="4.5"
							class="fill-accent stroke-accent-edge"
						/>
						<path
							d="M5.5 10.5l3 3 6-7"
							stroke="currentColor"
							stroke-width="2"
							stroke-linecap="round"
							stroke-linejoin="round"
							class="text-on-accent"
						/>
					</svg>
					{install.turnOn.listed}
				</p>
			</li>
			<li class="py-8 lg:border-l lg:border-border lg:pl-8">
				<p class="text-sm font-semibold text-muted">3</p>
				<h2 class="mt-2 text-3xl font-bold tracking-tight text-accent-text">
					{install.forget.title}
				</h2>
				<ul class="mt-6 border-b border-border">
					{#each install.forget.lines as line (line)}
						<li class="border-t border-border py-3 leading-relaxed">{line}</li>
					{/each}
				</ul>
			</li>
		</ol>
	</section>
</PageHero>

<!-- Step three, up close: one carcass's life from death to rot, as a ruler across on wider
     screens and down on phones. Gleaner's own stop is the one in pink. No screenshot: the
     mechanism is the picture. -->
<section>
	<div class="mx-auto max-w-5xl px-5 py-20 sm:px-8">
		<figure aria-labelledby="life-heading">
			<h2 id="life-heading" class={sectionHeading}>{GLEANER.life.label}</h2>
			<ol class="mt-10 grid md:grid-cols-4">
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
</section>

<section class="border-t border-border">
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
