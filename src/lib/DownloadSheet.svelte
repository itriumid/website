<script module lang="ts">
	import type { Snippet } from 'svelte';

	interface Download {
		system: string;
		note: string;
		primary: { label: string; url: string };
		others: readonly { label: string; url: string }[];
		installHint?: string;
		install?: string;
	}

	interface Props {
		downloads: readonly Download[];
		/** What the system says the first time, and how to get past it, by system. */
		unsigned: {
			heading: string;
			body: string;
			steps: readonly { system: string; body: string }[];
			moreUrl?: string;
		};
		allDownloads: { body: string; url: string };
		/** The same builds in a store, such as itch.io, linked beside the releases. */
		store?: { label: string; url: string };
		/** A line under the heading, such as how the files come packed. */
		note?: string;
		/** The install command's hint, when every system shares one. */
		installHint?: string;
		sourceUrl?: string;
		/** What else the sheet holds under the downloads, past a line across it. */
		children?: Snippet;
		/** Stuck on the sheet's corner, and last to be read: under everything else before 1024px. */
		sticker?: Snippet;
	}
</script>

<script lang="ts">
	import Arrow from '#lib/Arrow.svelte';
	import { primaryButton, sheetHeading, textLink as link } from '#lib/styles.js';
	import { DOWNLOADS } from '#lib/content.js';

	const {
		downloads,
		unsigned,
		allDownloads,
		store,
		note,
		installHint,
		sourceUrl,
		children,
		sticker
	}: Props = $props();

	const stepFor = (system: string) => unsigned.steps.find((step) => step.system === system)?.body;
</script>

<!-- The downloads as one sheet on the desk, straight, since it's here to be used: a column per
     system, each with its button and, right under it, the one step the system asks for the first
     time. Extra formats and the install command wait behind "Other versions", a plain disclosure
     that needs no script. -->
<section id="download" class="mx-auto max-w-6xl scroll-mt-20 px-3 sm:px-5">
	<div
		class="letter relative rounded-[1.75rem] px-6 pt-10 pb-10 shadow-2xl shadow-black/30 sm:px-12 sm:pt-16 sm:pb-14"
	>
		<h2 class={sheetHeading}>Download</h2>
		<p class="mt-5 max-w-2xl text-2xl leading-snug font-semibold text-balance">
			{unsigned.heading}
		</p>
		<p class="mt-3 max-w-2xl leading-relaxed text-muted sm:text-lg">{unsigned.body}</p>
		{#if note}<p class="mt-3 max-w-2xl leading-relaxed text-muted sm:text-lg">{note}</p>{/if}
		<!-- Phones can't run these, and a visitor holding one should know before they tap. -->
		<p class="mt-6 rounded-xl bg-elevated px-4 py-3 sm:hidden">{DOWNLOADS.phone}</p>

		<!-- Each system's note takes a row they all share, so the buttons line up. -->
		<ol
			class="mt-9 grid gap-x-12 gap-y-8 sm:mt-12 sm:gap-y-12 lg:grid-cols-3 lg:grid-rows-[auto_auto_1fr] lg:gap-y-0"
		>
			{#each downloads as download (download.system)}
				{@const step = stepFor(download.system)}
				{@const hint = download.installHint ?? installHint}
				<li class="lg:row-span-3 lg:grid lg:grid-rows-subgrid">
					<h3 class="text-2xl font-bold tracking-tight">{download.system}</h3>
					<p class="mt-1.5 leading-relaxed text-muted">{download.note}</p>
					<div class="mt-5">
						<a href={download.primary.url} rel="external" class={primaryButton}>
							{download.primary.label}
						</a>
						{#if step}
							<p class="mt-5 leading-relaxed text-muted">
								<span class="block font-semibold text-text">{DOWNLOADS.firstTime}</span>
								{step}
							</p>
						{/if}
						{#if download.others.length > 0 || download.install}
							<details class="group mt-2">
								<summary
									class="inline-flex min-h-11 cursor-pointer list-none items-center gap-2 font-semibold text-accent-text [&::-webkit-details-marker]:hidden"
								>
									{DOWNLOADS.others}
									<Arrow
										class="transition-transform group-open:rotate-90 motion-reduce:transition-none"
									/>
								</summary>
								{#if download.others.length > 0}
									<ul class="flex flex-wrap gap-x-5">
										{#each download.others as other (other.url)}
											<li><a href={other.url} rel="external" class={link}>{other.label}</a></li>
										{/each}
									</ul>
								{/if}
								{#if download.install}
									<p class="mt-2 leading-relaxed text-muted">{hint}</p>
									<pre
										class="mt-2 rounded-xl bg-elevated px-4 py-3 text-sm whitespace-pre-wrap"><code
											class="cursor-text select-all">{download.install}</code
										></pre>
								{/if}
							</details>
						{/if}
					</div>
				</li>
			{/each}
		</ol>

		<p class="mt-8 text-muted sm:mt-10">{allDownloads.body}</p>
		<p class="mt-1 flex flex-wrap items-center gap-x-6 text-muted">
			<a href={allDownloads.url} rel="external" class={link}>{DOWNLOADS.releases}</a>
			{#if store}
				<a href={store.url} rel="external" class={link}>{store.label}</a>
			{/if}
			{#if unsigned.moreUrl}
				<a href={unsigned.moreUrl} rel="external" class={link}>{DOWNLOADS.fullSteps}</a>
			{/if}
			{#if sourceUrl}
				<a href={sourceUrl} rel="external" class={link}>{DOWNLOADS.source}</a>
			{/if}
		</p>
		{#if children}
			<div class="mt-10 border-t border-border pt-10 sm:mt-12 sm:pt-12">{@render children()}</div>
		{/if}
		{@render sticker?.()}
	</div>
</section>
