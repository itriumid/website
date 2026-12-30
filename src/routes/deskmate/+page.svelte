<script lang="ts">
	import { resolve } from '$app/paths';
	import DeskOpening from '#lib/DeskOpening.svelte';
	import DownloadSheet from '#lib/DownloadSheet.svelte';
	import MoreFreebies from '#lib/MoreFreebies.svelte';
	import Seo from '#lib/Seo.svelte';
	import Tompel from '#lib/Tompel.svelte';
	import {
		deskBody,
		deskHeading,
		primaryButton,
		secondaryButton,
		sheetHeading,
		textLink
	} from '#lib/styles.js';
	import { DESKMATE, DOWNLOADS, SITE_URL } from '#lib/content.js';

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

	// All he's told of what's typed: keys, and a click or two.
	const told = Array.from({ length: 15 }, (_, index) =>
		index === 4 || index === 12 ? 'click' : 'key'
	);
	const command =
		'block rounded-xl border border-border bg-bg px-4 py-3 font-mono text-sm leading-relaxed text-text';
</script>

<Seo
	title={DESKMATE.title}
	description={DESKMATE.description}
	path="/deskmate"
	structuredData={application}
/>

<!-- The first window's dots clear the letter, which lies on its corner. -->
{#snippet titleBar(tucked = false)}
	<div
		class="flex h-9 items-center gap-1.5 border-b border-border px-4 {tucked ? 'xl:pl-16' : ''}"
		aria-hidden="true"
	>
		<span class="size-3 rounded-full bg-border"></span>
		<span class="size-3 rounded-full bg-border"></span>
		<span class="size-3 rounded-full bg-border"></span>
	</div>
{/snippet}

<!-- The home page's desk, with Tompel sitting on whatever's on it: a window, the download sheet, a
     terminal. He's always a whole multiple of his own size, so his pixels stay square. -->
<div class="desk overflow-x-clip">
	<DeskOpening
		title="Felterra: Deskmate"
		highlighted="Deskmate"
		tagline={DESKMATE.tagline}
		side="right"
	>
		{#snippet introduction()}
			{DESKMATE.introduction.before}<a
				href={resolve('/tall-order')}
				class="text-text underline decoration-accent-edge decoration-2 underline-offset-4 hover:text-accent-text"
			>
				Felterra: Tall Order
			</a>{DESKMATE.introduction.after}
		{/snippet}
		{#snippet actions()}
			<a href="#download" class={primaryButton}>Download Deskmate</a>
			<a href={DESKMATE.sourceUrl} rel="external" class={secondaryButton}>{DOWNLOADS.source}</a>
		{/snippet}
		{#snippet object()}
			<!-- Pointing at him pets him. -->
			<div
				class="group relative z-10 mx-auto -mb-1 h-57 w-58.5 sm:h-76 sm:w-78 xl:-mt-6"
				role="img"
				aria-label={DESKMATE.sitting}
			>
				<Tompel
					pose="sitting"
					class="absolute inset-0 [--zoom:3] group-hover:opacity-0 sm:[--zoom:4]"
				/>
				<Tompel
					pose="pleased"
					class="absolute inset-0 opacity-0 [--zoom:3] group-hover:opacity-100 sm:[--zoom:4]"
				/>
			</div>
			<div class="frame rounded-2xl shadow-xl shadow-black/30">
				{@render titleBar(true)}
				<ul class="grid gap-x-9 gap-y-6 px-6 pt-6 pb-8 sm:grid-cols-2 sm:px-8 xl:pr-10 xl:pl-16">
					{#each DESKMATE.features as feature (feature.title)}
						<li>
							<h2 class="text-lg leading-snug font-bold tracking-tight text-balance">
								{feature.title}
							</h2>
							<p class="mt-1.5 leading-relaxed text-muted">{feature.body}</p>
						</li>
					{/each}
				</ul>
			</div>
		{/snippet}
	</DeskOpening>

	<div class="mx-auto max-w-6xl px-5 pb-10 sm:pb-12">
		<section aria-labelledby="privacy">
			<h2 id="privacy" class={sheetHeading}>{DESKMATE.privacy.heading}</h2>
			<!-- What's typed, and what reaches him of it. The words under it say the same. He stomps while
			     it's pointed at. -->
			<div
				class="typing mt-8 grid items-center gap-6 sm:mt-12 lg:grid-cols-[minmax(0,1fr)_6rem_minmax(0,1.15fr)] lg:gap-7"
				aria-hidden="true"
			>
				<div class="frame -rotate-1 rounded-2xl shadow-xl shadow-black/30">
					{@render titleBar()}
					<p class="px-5 pt-5 pb-9 text-xl leading-normal font-medium sm:px-6 sm:text-2xl">
						{DESKMATE.privacy.typed}<span
							class="cursor ml-0.5 inline-block h-[1.2em] w-0.75 bg-accent-edge align-[-0.2em]"
						></span>
					</p>
				</div>
				<svg
					viewBox="0 0 120 24"
					class="mx-auto my-6 w-20 rotate-90 stroke-accent-edge lg:my-0 lg:w-full lg:rotate-0"
					fill="none"
					stroke-width="4"
					stroke-linecap="round"
					stroke-linejoin="round"
				>
					<path d="M2 12h112M104 3l12 9-12 9" />
				</svg>
				<div class="flex items-end gap-4 sm:gap-5">
					<span class="stomp relative h-38 w-39 shrink-0 md:h-57 md:w-58.5">
						<Tompel pose="typing" class="absolute inset-0 [--zoom:2] md:[--zoom:3]" />
						<Tompel pose="sitting" class="absolute inset-0 opacity-0 [--zoom:2] md:[--zoom:3]" />
					</span>
					<span class="flex flex-wrap gap-1.5 pb-3 sm:gap-2">
						{#each told as word, index (index)}
							<span
								class="rounded-lg border px-2.5 py-0.5 font-semibold {word === 'click'
									? 'border-accent-edge bg-accent text-on-accent'
									: 'border-border bg-surface'} {index > 9 ? 'max-md:hidden' : ''}"
							>
								{word}
							</span>
						{/each}
					</span>
				</div>
			</div>
			<div
				class="letter relative -mx-2 mt-2 rounded-[1.75rem] px-6 pt-8 pb-5 shadow-2xl shadow-black/30 sm:mx-auto sm:max-w-4xl sm:px-12 sm:pt-10 sm:pb-7"
			>
				<div class="space-y-4 leading-relaxed text-muted sm:text-lg">
					{#each DESKMATE.privacy.body as paragraph (paragraph)}<p>{paragraph}</p>{/each}
				</div>
				<p class="mt-2">
					<a href={DESKMATE.privacy.url} rel="external" class="{textLink} font-semibold">
						{DESKMATE.privacy.link}
					</a>
				</p>
			</div>
		</section>
	</div>

	<div class="relative mx-auto max-w-6xl pt-35.5 md:pt-53">
		<Tompel
			pose="looking"
			class="absolute top-0 right-8 z-10 [--zoom:2] sm:right-20 md:[--zoom:3]"
		/>
		<DownloadSheet
			downloads={DESKMATE.downloads}
			unsigned={DESKMATE.unsigned}
			allDownloads={DESKMATE.allDownloads}
			store={DESKMATE.store}
			sourceUrl={DESKMATE.sourceUrl}
		>
			<h2 class={deskHeading}>{DESKMATE.typing.heading}</h2>
			<dl class="mt-6 grid gap-x-12 gap-y-6 lg:grid-cols-3">
				{#each DESKMATE.typing.steps as step (step.system)}
					<div>
						<dt class="text-lg font-bold tracking-tight">{step.system}</dt>
						<dd class="mt-1.5 leading-relaxed text-muted">
							{step.body}
							{#if 'command' in step}
								<code class="my-3 select-all {command}">{step.command}</code>
								{step.note}
							{/if}
						</dd>
					</div>
				{/each}
			</dl>
			<p class="mt-7 max-w-3xl leading-relaxed text-muted sm:text-lg">
				{DESKMATE.typing.without}
				{DESKMATE.typing.wayland}
			</p>
		</DownloadSheet>
	</div>

	<!-- Deskmate for Herdr: the same Tompel, in Herdr, on the terminal that installs him there. -->
	<section
		aria-labelledby="herdr"
		class="mx-auto grid max-w-6xl items-end gap-x-18 gap-y-10 px-5 pt-16 sm:pt-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,30rem)] lg:pt-24"
	>
		<div>
			<h2 id="herdr" class={deskHeading}>{DESKMATE.herdr.heading}</h2>
			<p class={deskBody}>{DESKMATE.herdr.body}</p>
			<p class="mt-4 leading-relaxed text-muted sm:text-lg">{DESKMATE.herdr.privacy}</p>
		</div>
		<div>
			<Tompel
				pose="washing"
				class="relative z-10 mr-6 -mb-1 ml-auto [--zoom:2] sm:mr-8 md:[--zoom:3]"
			/>
			<div class="frame rounded-2xl shadow-xl shadow-black/30">
				{@render titleBar()}
				<div class="px-5 pt-5 pb-5 sm:px-6">
					<p class="leading-normal font-semibold">{DESKMATE.herdr.install}</p>
					<!-- A line too long for a phone wraps inside the box rather than scrolling it. -->
					<pre class="mt-3 [overflow-wrap:anywhere] whitespace-pre-wrap select-all {command}"><code
							>{DESKMATE.herdr.commands.join('\n')}</code
						></pre>
					<p class="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2">
						<a href={DESKMATE.herdr.sourceUrl} rel="external" class={secondaryButton}>
							{DOWNLOADS.source}<span class="sr-only">: Felterra: Deskmate for Herdr</span>
						</a>
						<a href={DESKMATE.herdr.about.url} rel="external" class="{textLink} font-semibold">
							{DESKMATE.herdr.about.label}
						</a>
					</p>
				</div>
			</div>
		</div>
	</section>

	<MoreFreebies show={['tallOrder', 'honk', 'hindsight']} />
</div>
