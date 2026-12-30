<script lang="ts">
	import { resolve } from '$app/paths';
	import Arrow from '#lib/Arrow.svelte';
	import DeskOpening from '#lib/DeskOpening.svelte';
	import MoreFreebies from '#lib/MoreFreebies.svelte';
	import Seo from '#lib/Seo.svelte';
	import Alert from '#lib/gleaner/Alert.svelte';
	import Tick from '#lib/gleaner/Tick.svelte';
	import {
		deskBody,
		deskHeading,
		primaryButton,
		secondaryButton,
		sheetHeading,
		textLink
	} from '#lib/styles.js';
	import {
		DISCORD_URL,
		DOWNLOADS,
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
	const { measured } = GLEANER.performance;

	const step = 'flex items-center gap-3 text-3xl font-bold tracking-tight lg:text-2xl xl:text-3xl';
	const stepNumber =
		'grid size-10 shrink-0 place-items-center rounded-full border-2 text-lg tracking-normal';
	const note = 'mt-1.5 leading-relaxed text-muted';
	const way = 'text-lg font-bold tracking-tight';
</script>

<Seo
	title={GLEANER.title}
	description={GLEANER.description}
	path="/mods/gleaner"
	{structuredData}
/>

<!-- The home page's desk, with what Gleaner puts on the player's screen, then one carcass's life as
     a line across it. No screenshot: the mod's words are the picture. -->
<div class="desk overflow-x-clip">
	<DeskOpening
		title={GLEANER_MOD.short}
		highlighted={GLEANER_MOD.short}
		subtitle={GLEANER_MOD.rest}
		tagline={GLEANER.tagline}
		introduction={GLEANER.introduction}
		side="right"
	>
		{#snippet actions()}
			{#if workshopUrl}
				<a href={workshopUrl} rel="external" class={primaryButton}>{install.get.workshop.label}</a>
			{:else}
				<a href={install.get.zip.url} rel="external" class={primaryButton}>
					{install.get.zip.label}
				</a>
			{/if}
			<a href="#download" class={secondaryButton}>{GLEANER.otherWays}</a>
		{/snippet}
		{#snippet object()}
			<figure aria-label={GLEANER.alert.label} class="xl:mt-6">
				<Alert class="pb-16 sm:pb-20 xl:rotate-1 xl:pl-20" />
			</figure>
			<p
				class="sticker travels-gleaner-sticker relative mx-3 -mt-10 max-w-md rounded-[1.6rem] px-5 py-4 leading-normal shadow-lg shadow-black/25 sm:mr-6 sm:ml-auto sm:-rotate-2"
			>
				{measured.before}<b class="font-bold">{measured.figure}</b>{measured.after}
			</p>
		{/snippet}
	</DeskOpening>

	<!-- One carcass's life, from death to rot: across the desk, and off it, on wider screens, and down
	     on phones. Gleaner's own stop is the sticker. -->
	<section aria-labelledby="life" class="mx-auto max-w-6xl px-5 pb-16 sm:pb-20 lg:pb-28">
		<h2 id="life" class={deskHeading}>{GLEANER.life.label}</h2>
		<ol
			class="relative mt-10 grid gap-9 before:absolute before:inset-y-0 before:left-1.5 before:w-0.75 before:rounded-full before:bg-control-border lg:mt-14 lg:grid-cols-[0.85fr_1.25fr_1fr_0.85fr] lg:items-start lg:before:inset-y-auto lg:before:top-2 lg:before:left-0 lg:before:h-0.75 lg:before:w-[calc(50%+50vw)]"
		>
			{#each GLEANER.life.stops as stop (stop.when)}
				{#if 'gleaner' in stop}
					<li class="pl-5 lg:-mt-6 lg:pl-0">
						<div
							class="relative rounded-[1.6rem] border-5 border-accent-edge bg-accent px-5 py-5 text-on-accent shadow-lg shadow-black/25 sm:px-6 lg:-rotate-1"
						>
							<h3 class="text-xl leading-tight font-bold tracking-tight">{stop.when}</h3>
							<p class="mt-2 leading-relaxed">{stop.body}</p>
						</div>
					</li>
				{:else}
					<li class="relative pl-9 lg:pt-10 lg:pl-0">
						<span
							class="absolute top-0.5 left-0 size-4.5 rounded-full bg-control-border ring-4 ring-bg lg:top-0"
							aria-hidden="true"
						></span>
						<h3 class="text-xl leading-tight font-bold tracking-tight">{stop.when}</h3>
						<p class="mt-2 leading-relaxed text-muted">{stop.body}</p>
					</li>
				{/if}
			{/each}
		</ol>
	</section>

	<!-- Get it, turn it on, forget about it. The third step is Gleaner's job, so its number is the one
	     in pink. -->
	<section
		id="download"
		aria-label={install.label}
		class="mx-auto max-w-6xl scroll-mt-20 px-3 sm:px-5"
	>
		<div
			class="letter rounded-[1.75rem] px-6 pt-9 pb-10 shadow-2xl shadow-black/30 sm:px-12 sm:pt-14 sm:pb-14"
		>
			<p class="leading-relaxed text-muted sm:text-lg">{install.requires}</p>
			<ol class="mt-7 grid gap-x-12 gap-y-12 lg:grid-cols-[1.1fr_1fr_1fr]">
				<li>
					<h2 class={step}>
						<span class="{stepNumber} border-control-border">1</span>{install.get.title}
					</h2>
					<h3 class="mt-6 {way}">{install.get.workshop.name}</h3>
					{#if workshopUrl}
						<p class={note}>{install.get.workshop.note}</p>
						<a href={workshopUrl} rel="external" class="mt-4 {primaryButton}">
							{install.get.workshop.label}
						</a>
					{:else}
						<p class={note}>{install.get.workshop.soon}</p>
					{/if}
					<h3 class="mt-7 {way}">{install.get.zip.name}</h3>
					<p class={note}>{install.get.zip.note}</p>
					<a
						href={install.get.zip.url}
						rel="external"
						class="mt-4 {workshopUrl ? secondaryButton : primaryButton}"
					>
						{install.get.zip.label}
					</a>
					<p class="mt-4 flex flex-wrap items-center gap-x-5 text-muted">
						<a href={install.get.harmony.url} rel="external" class={textLink}>
							{install.get.harmony.label}
						</a>
						<a href={install.get.releases} rel="external" class={textLink}>{DOWNLOADS.releases}</a>
						<a href={GLEANER.sourceUrl} rel="external" class={textLink}>{DOWNLOADS.source}</a>
					</p>
				</li>
				<li>
					<h2 class={step}>
						<span class="{stepNumber} border-control-border">2</span>{install.turnOn.title}
					</h2>
					{#each install.turnOn.ways as each (each.name)}
						<h3 class="mt-6 {way}">{each.name}</h3>
						<p class={note}>{each.text}</p>
					{/each}
					<p class="mt-6 leading-relaxed text-muted">{install.turnOn.then}</p>
					<!-- The mod's row in the mod list, drawn plainly: a ticked box and its name. -->
					<p
						aria-hidden="true"
						class="mt-5 flex items-center gap-3 rounded-xl border border-control-border px-4 py-3 leading-snug font-semibold"
					>
						<Tick />{install.turnOn.listed}
					</p>
				</li>
				<li>
					<h2 class={step}>
						<span class="{stepNumber} border-accent-edge bg-accent text-on-accent">3</span>
						{install.forget.title}
					</h2>
					<ul class="mt-6">
						{#each install.forget.lines as line (line)}
							<li class="border-t border-border py-4 leading-relaxed">{line}</li>
						{/each}
					</ul>
				</li>
			</ol>
		</div>
	</section>

	<div
		class="mx-auto max-w-6xl space-y-16 px-5 pt-16 sm:space-y-20 sm:pt-20 lg:space-y-28 lg:pt-28"
	>
		<section aria-labelledby="does">
			<h2 id="does" class={sheetHeading}>{GLEANER.featuresHeading}</h2>
			<ul class="mt-8 grid sm:grid-cols-2 sm:gap-x-14">
				{#each GLEANER.features as feature (feature.title)}
					<li class="border-t border-control-border py-5 sm:py-6">
						<h3 class="text-lg font-bold tracking-tight">{feature.title}</h3>
						<p class="mt-1.5 leading-relaxed text-muted">{feature.body}</p>
					</li>
				{/each}
			</ul>
		</section>

		<!-- What a setting says about itself, beside the promise that every one does. -->
		<section
			aria-labelledby="settings"
			class="grid items-center gap-x-18 gap-y-10 lg:grid-cols-[minmax(0,32rem)_minmax(0,1fr)]"
		>
			<figure
				aria-label={GLEANER.settings.sampleLabel}
				class="frame reveal rounded-2xl px-5 py-6 leading-relaxed shadow-xl shadow-black/30 sm:-rotate-1 sm:px-8 sm:py-7"
			>
				<p class="flex items-center justify-between gap-4 text-xl font-bold tracking-tight">
					{GLEANER.settings.sample.name}<Tick />
				</p>
				<p class="mt-2 text-muted">{GLEANER.settings.sample.body}</p>
				<dl class="mt-4 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1.5 border-t border-border pt-4">
					{#each GLEANER.settings.sample.lines as line (line.term)}
						<dt class="font-semibold">{line.term}:</dt>
						<dd class="text-muted">{line.text}</dd>
					{/each}
				</dl>
			</figure>
			<div>
				<h2 id="settings" class={deskHeading}>{GLEANER.settings.heading}</h2>
				<p class={deskBody}>{GLEANER.settings.body}</p>
			</div>
		</section>

		<section
			aria-labelledby="performance"
			class="letter -mx-2 grid gap-x-16 gap-y-6 rounded-[1.75rem] px-6 pt-9 pb-5 shadow-2xl shadow-black/30 sm:mx-0 sm:px-12 sm:pt-12 sm:pb-8 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)]"
		>
			<div>
				<h2 id="performance" class={deskHeading}>{GLEANER.performance.heading}</h2>
				<p class={deskBody}>{GLEANER.performance.body}</p>
			</div>
			<ul>
				{#each GLEANER.performance.promises as promise (promise.title)}
					<li class="border-t border-border py-5 lg:first:border-t-0 lg:first:pt-1">
						<h3 class="text-lg font-bold tracking-tight">{promise.title}</h3>
						<p class="mt-1.5 leading-relaxed text-muted">{promise.body}</p>
					</li>
				{/each}
			</ul>
		</section>

		<section aria-labelledby="help">
			<h2 id="help" class={deskHeading}>{GLEANER.help.heading}</h2>
			<p class="{deskBody} max-w-3xl">{GLEANER.help.body}</p>
			<p class="mt-6 flex flex-wrap gap-3">
				<a href={DISCORD_URL} rel="external" class={secondaryButton}>{GLEANER.help.discord}</a>
				<a href={GLEANER.help.issuesUrl} rel="external" class={secondaryButton}>
					{GLEANER.help.issues}
				</a>
			</p>
			<!-- Ludeon's notice, required with every RimWorld mod: in view, but quiet. -->
			<p class="mt-10 max-w-3xl text-sm leading-relaxed text-muted sm:mt-12">{LUDEON_NOTICE}</p>
		</section>
	</div>

	<!-- The way onward is the way up: the other game mods, then everything else we make for free. -->
	<MoreFreebies show={['tallOrder', 'deskmate', 'honk']}>
		{#snippet first()}
			<a href={resolve('/mods')} class="group gap-2 font-semibold {textLink}">
				{MODS.more}
				<Arrow class="transition-transform motion-safe:group-hover:translate-x-1" />
			</a>
		{/snippet}
	</MoreFreebies>
</div>
