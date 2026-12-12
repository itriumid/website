<script lang="ts">
	import { resolve } from '$app/paths';
	import ClosingPanel from '#lib/ClosingPanel.svelte';
	import PageHero from '#lib/PageHero.svelte';
	import Downloads from '#lib/Downloads.svelte';
	import Seo from '#lib/Seo.svelte';
	import poses from '#lib/screenshots/deskmate-poses.png?url';
	import tompel from '#lib/screenshots/deskmate-tompel.png?url';
	import { primaryButton, secondaryButton, sectionHeading } from '#lib/styles.js';
	import { DESKMATE, DOWNLOADS, FREE_PROMISE, FREE_STUFF, SITE_URL } from '#lib/content.js';

	const application = {
		'@context': 'https://schema.org',
		'@type': 'SoftwareApplication',
		name: 'Felterra: Deskmate',
		description: DESKMATE.description,
		url: `${SITE_URL}/deskmate`,
		applicationCategory: 'UtilitiesApplication',
		operatingSystem: 'macOS, Windows, Linux',
		offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
		publisher: { '@type': 'Organization', name: 'Itrium', url: SITE_URL }
	};

	const link =
		'inline-flex min-h-11 items-center underline decoration-accent-edge decoration-2 underline-offset-4 hover:text-accent-text';
</script>

<Seo
	title={DESKMATE.title}
	description={DESKMATE.description}
	path="/deskmate"
	structuredData={application}
/>

<PageHero
	title="Felterra: Deskmate"
	tagline={DESKMATE.tagline}
	introduction={DESKMATE.introduction}
>
	{#snippet actions()}
		<a href="#download" class={primaryButton}>Download Deskmate</a>
		<a href={DESKMATE.sourceUrl} rel="external" class={secondaryButton}>Source code</a>
	{/snippet}
	{#snippet media()}
		<!-- Six of his poses as Deskmate's own code draws them, on no ground of their own, each of his
		     pixels drawn as two by two (one to one on phones, where two would not fit), so it suits both
		     themes. -->
		<img
			src={poses}
			alt={DESKMATE.poses}
			width="516"
			height="328"
			class="mx-auto w-[16.125rem] [image-rendering:pixelated] sm:w-[32.25rem]"
		/>
	{/snippet}
</PageHero>

<section>
	<div class="mx-auto max-w-5xl px-5 py-20 sm:px-8">
		<ul class="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
			{#each DESKMATE.features as feature (feature.title)}
				<li>
					<h2 class="font-semibold">{feature.title}</h2>
					<p class="mt-2 leading-relaxed text-muted">{feature.body}</p>
				</li>
			{/each}
		</ul>
		<p class="mt-10 text-muted">
			{DESKMATE.fromTallOrder.before}<a href={resolve('/tall-order')} class="{link} text-text">
				Felterra: Tall Order
			</a>{DESKMATE.fromTallOrder.after}
		</p>
	</div>
</section>

<!-- What he can see, beside him at the size he sits on a screen, doubled. -->
<section class="border-t border-border">
	<div
		class="mx-auto grid max-w-5xl items-center gap-10 px-5 py-20 sm:px-8 md:grid-cols-[1fr_auto]"
	>
		<div>
			<h2 class={sectionHeading}>{DESKMATE.privacy.heading}</h2>
			<p class="mt-5 max-w-2xl text-lg leading-relaxed text-muted">{DESKMATE.privacy.body}</p>
			<p class="mt-4">
				<a href={DESKMATE.privacy.url} rel="external" class={link}>{DESKMATE.privacy.link}</a>
			</p>
		</div>
		<img
			src={tompel}
			alt=""
			width="192"
			height="160"
			class="justify-self-center [image-rendering:pixelated]"
		/>
	</div>
</section>

<section class="border-t border-border">
	<div class="mx-auto max-w-5xl px-5 py-20 sm:px-8">
		<h2 class={sectionHeading}>{DESKMATE.typing.heading}</h2>
		<dl class="mt-8 grid gap-x-10 gap-y-6 sm:grid-cols-3">
			{#each DESKMATE.typing.steps as step (step.system)}
				<div>
					<dt class="font-semibold">{step.system}</dt>
					<dd class="mt-2 leading-relaxed text-muted">
						{step.body}
						{#if 'command' in step}
							<code
								class="mt-2 block rounded-lg border border-border bg-surface px-3 py-2 font-mono text-sm text-text select-all"
							>
								{step.command}
							</code>
							<span class="mt-2 block">{step.note}</span>
						{/if}
					</dd>
				</div>
			{/each}
		</dl>
		<p class="mt-8 max-w-2xl leading-relaxed text-muted">{DESKMATE.typing.without}</p>
		<p class="mt-3 max-w-2xl leading-relaxed text-muted">{DESKMATE.typing.wayland}</p>
	</div>
</section>

<Downloads
	downloads={DESKMATE.downloads}
	unsigned={DESKMATE.unsigned}
	allDownloads={DESKMATE.allDownloads}
	store={DESKMATE.store}
	sourceUrl={DESKMATE.sourceUrl}
/>

<!-- Deskmate for Herdr: the same Tompel, in Herdr, with how to install him there. -->
<section class="border-t border-border">
	<div class="mx-auto max-w-5xl px-5 py-20 sm:px-8">
		<h2 class={sectionHeading}>{DESKMATE.herdr.heading}</h2>
		<p class="mt-5 max-w-2xl text-lg leading-relaxed text-muted">{DESKMATE.herdr.body}</p>
		<p class="mt-4 max-w-2xl leading-relaxed text-muted">{DESKMATE.herdr.privacy}</p>
		<p class="mt-8 max-w-2xl font-semibold">{DESKMATE.herdr.install}</p>
		<!-- A line too long for a phone wraps inside the box rather than scrolling it. -->
		<pre
			class="mt-3 max-w-2xl rounded-lg border border-border bg-surface px-4 py-3 font-mono text-sm leading-relaxed [overflow-wrap:anywhere] whitespace-pre-wrap text-text select-all"><code
				>{DESKMATE.herdr.commands.join('\n')}</code
			></pre>
		<p class="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
			<a href={DESKMATE.herdr.sourceUrl} rel="external" class={secondaryButton}>
				{DOWNLOADS.source}<span class="sr-only">: Felterra: Deskmate for Herdr</span>
			</a>
			<a href={DESKMATE.herdr.about.url} rel="external" class={link}>
				{DESKMATE.herdr.about.label}
			</a>
		</p>
	</div>
</section>

<ClosingPanel>
	<p class="max-w-3xl text-2xl leading-snug font-medium text-balance sm:text-3xl">{FREE_PROMISE}</p>
	<div class="mt-8">
		<a href={resolve('/free-stuff')} class={secondaryButton}>{FREE_STUFF.more}</a>
	</div>
</ClosingPanel>
