<script lang="ts">
	import DeskOpening from '#lib/DeskOpening.svelte';
	import MoreFreebies from '#lib/MoreFreebies.svelte';
	import Screenshot from '#lib/Screenshot.svelte';
	import Seo from '#lib/Seo.svelte';
	import Editor from '#lib/rhodonite/Editor.svelte';
	import hindsightDark from '#lib/screenshots/hindsight-timeline-dark.webp?w=480;960&enhanced';
	import hindsightLight from '#lib/screenshots/hindsight-timeline-light.webp?w=480;960&enhanced';
	import honkDark from '#lib/screenshots/main-dark.webp?w=480;960&enhanced';
	import honkLight from '#lib/screenshots/main-light.webp?w=480;960&enhanced';
	import {
		deskBody,
		deskHeading,
		primaryButton,
		secondaryButton,
		sheetHeading
	} from '#lib/styles.js';
	import { DOWNLOADS, RHODONITE, SITE_URL } from '#lib/content.js';

	const application = {
		'@context': 'https://schema.org',
		'@type': 'SoftwareApplication',
		name: 'Rhodonite Theme',
		description: RHODONITE.description,
		url: `${SITE_URL}/rhodonite`,
		applicationCategory: 'DeveloperApplication',
		operatingSystem: 'macOS, Windows, Linux',
		offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
		publisher: { '@type': 'Organization', name: 'Itrium', url: SITE_URL }
	};

	// Swatch fills. Written out in full, so Tailwind finds each class in the source.
	const fills: Record<string, string> = {
		'#2B2B2B': 'bg-[#2B2B2B]',
		'#FEBFCA': 'bg-[#FEBFCA]',
		'#C46475': 'bg-[#C46475]',
		'#F2F2F2': 'bg-[#F2F2F2]',
		'#AAAAAA': 'bg-[#AAAAAA]',
		'#6B6B6B': 'bg-[#6B6B6B]',
		'#A9C9A0': 'bg-[#A9C9A0]',
		'#3F7339': 'bg-[#3F7339]',
		'#E6CF98': 'bg-[#E6CF98]',
		'#7F6216': 'bg-[#7F6216]',
		'#9FB5D8': 'bg-[#9FB5D8]',
		'#3A5F93': 'bg-[#3A5F93]',
		'#9DCEC7': 'bg-[#9DCEC7]',
		'#2F7069': 'bg-[#2F7069]',
		'#F58C9D': 'bg-[#F58C9D]',
		'#B03A4F': 'bg-[#B03A4F]'
	};

	const groups = [
		{ label: RHODONITE.colors.paletteLabel, colors: RHODONITE.colors.palette },
		{ label: RHODONITE.colors.codeLabel, colors: RHODONITE.colors.code }
	];
	// Five paint chips to a row, each lying at its own angle, and the second row at others.
	const chipTilt = ['-rotate-2', 'rotate-1', '-rotate-1', 'rotate-2', '-rotate-1'];

	const command =
		'mt-3 rounded-xl border border-border bg-bg px-4 py-3 font-mono text-sm leading-relaxed';
</script>

<Seo
	title={RHODONITE.title}
	description={RHODONITE.description}
	path="/rhodonite"
	structuredData={application}
/>

<!-- The home page's desk, with two editors on it, one in each theme, then what the pink marks and
     the colors as paint chips. -->
<div class="desk overflow-x-clip">
	<DeskOpening
		title="Rhodonite"
		highlighted="Rhodonite"
		tagline={RHODONITE.tagline}
		introduction={RHODONITE.introduction}
		side="right"
	>
		{#snippet actions()}
			<a href="#install" class={primaryButton}>Install the theme</a>
			<a href={RHODONITE.sourceUrl} rel="external" class={secondaryButton}>{DOWNLOADS.source}</a>
		{/snippet}
		{#snippet object()}
			<div class="relative">
				<div
					class="absolute inset-x-0 top-0 left-6 -rotate-1 xl:left-20 xl:-rotate-[1.5deg]"
					aria-hidden="true"
				>
					<Editor behind class="border border-border" />
				</div>
				<figure
					aria-label={RHODONITE.sample}
					class="relative pt-13 pr-3 xl:pt-33 xl:pr-6 min-[90rem]:pr-16"
				>
					<Editor class="frame xl:rotate-1" />
				</figure>
			</div>
			<section aria-labelledby="system" class="max-w-xl px-2 pt-10 sm:pt-12 xl:pl-20">
				<h2 id="system" class={deskHeading}>{RHODONITE.system.title}</h2>
				<p class={deskBody}>{RHODONITE.system.body}</p>
			</section>
		{/snippet}
	</DeskOpening>

	<div
		class="mx-auto max-w-6xl space-y-16 px-5 pb-16 sm:space-y-20 sm:pb-24 lg:space-y-28 lg:pb-36"
	>
		<section
			aria-labelledby="pink"
			class="grid items-center gap-x-18 gap-y-10 lg:grid-cols-[minmax(0,34rem)_minmax(0,1fr)]"
		>
			<!-- A window with nothing in it but where the pink goes: the active tab, what has focus, the
			     cursor and the main button. -->
			<div
				class="typing frame reveal overflow-hidden rounded-2xl shadow-xl shadow-black/30 sm:-rotate-1"
				aria-hidden="true"
			>
				<div class="flex h-10 border-b border-border">
					{#each [true, false, false] as active, index (index)}
						<span
							class="flex w-24 items-center border-t-4 border-r border-r-border pr-6 pl-4 sm:w-32 {active
								? 'border-t-accent-edge'
								: 'border-t-transparent'}"
						>
							<span class="h-2 flex-1 rounded-full bg-border"></span>
						</span>
					{/each}
				</div>
				<div class="grid min-h-60 grid-cols-[7rem_1fr] sm:min-h-72 sm:grid-cols-[11rem_1fr]">
					<div class="grid content-start gap-4.5 border-r border-border px-4.5 py-5.5">
						<span class="h-2.5 w-[70%] rounded-full bg-border"></span>
						<span class="h-2.5 w-[52%] rounded-full bg-border"></span>
						<span
							class="h-2.5 w-[86%] rounded-full bg-border outline-3 outline-offset-6 outline-accent-edge"
						></span>
						<span class="h-2.5 w-[60%] rounded-full bg-border"></span>
						<span class="h-2.5 w-[44%] rounded-full bg-border"></span>
					</div>
					<div class="relative grid content-start gap-4.5 px-6 py-6">
						<span class="h-2.5 w-[62%] rounded-full bg-border"></span>
						<span class="h-2.5 w-[80%] rounded-full bg-border"></span>
						<span class="h-2.5 w-[38%] rounded-full bg-border"></span>
						<span class="relative h-2.5 w-[54%] rounded-full bg-border">
							<span class="cursor absolute -top-1.5 -right-3 h-5.5 w-0.75 bg-accent-edge"></span>
						</span>
						<span class="h-2.5 w-[71%] rounded-full bg-border"></span>
						<span class="h-2.5 w-[30%] rounded-full bg-border"></span>
						<span
							class="absolute right-5 bottom-5 rounded-full border border-accent-edge bg-accent px-5 py-1.5 text-sm font-semibold text-on-accent"
						>
							{RHODONITE.pink.button}
						</span>
					</div>
				</div>
			</div>
			<div>
				<h2 id="pink" class={deskHeading}>{RHODONITE.pink.heading}</h2>
				<p class={deskBody}>{RHODONITE.pink.body}</p>
			</div>
		</section>

		<section aria-labelledby="colors">
			<div class="grid gap-x-12 gap-y-6 lg:grid-cols-[1fr_minmax(0,34rem)]">
				<h2 id="colors" class={sheetHeading}>{RHODONITE.colors.heading}</h2>
				<div>
					<h3 class="text-2xl font-bold tracking-tight">{RHODONITE.readable.title}</h3>
					<p class="mt-2 leading-relaxed text-muted sm:text-lg">{RHODONITE.readable.body}</p>
				</div>
			</div>
			{#each groups as group, row (group.label)}
				<h3 class="mt-10 text-2xl font-bold tracking-tight">{group.label}</h3>
				<ul class="mt-5 grid grid-cols-2 gap-3 md:grid-cols-5 md:gap-3.5">
					{#each group.colors as color, index (color.name)}
						<li
							class="chip rounded-2xl bg-surface p-2 pb-4 shadow-lg shadow-black/25 last:max-md:col-span-2 sm:p-2.5 {chipTilt[
								(index + row * 2) % 5
							]}"
						>
							<span
								class="flex aspect-[5/4] overflow-hidden rounded-xl border border-border {index ===
								4
									? 'max-md:aspect-[3/1]'
									: ''}"
								aria-hidden="true"
							>
								<span class="flex-1 {fills[color.dark]}"></span>
								{#if color.light}<span class="flex-1 {fills[color.light]}"></span>{/if}
							</span>
							<h4 class="mt-3 px-1 text-lg leading-tight font-semibold">{color.name}</h4>
							<p class="mt-1 px-1 leading-snug text-muted">{color.use}</p>
							<p class="mt-1.5 px-1 font-mono text-sm">
								{#if color.light}
									{color.dark}
									{RHODONITE.colors.darkLabel}<br />
									{color.light}
									{RHODONITE.colors.lightLabel}
								{:else}
									{color.dark}
								{/if}
							</p>
						</li>
					{/each}
				</ul>
			{/each}
		</section>

		<section
			aria-labelledby="everywhere"
			class="grid items-center gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,24rem)_minmax(0,1fr)]"
		>
			<div>
				<h2 id="everywhere" class={deskHeading}>{RHODONITE.everywhere.title}</h2>
				<p class={deskBody}>{RHODONITE.everywhere.body}</p>
			</div>
			<div class="flex items-start">
				<div
					class="frame reveal flex-1 -rotate-2 rounded-2xl p-1.5 shadow-xl shadow-black/30 sm:p-2.5"
				>
					<span class="block overflow-hidden rounded-xl">
						<Screenshot
							light={honkDark}
							dark={honkLight}
							alt={RHODONITE.everywhere.honk}
							sizes="(min-width: 64rem) 36rem, 85vw"
							class="aspect-[4/3] origin-[18%_40%] scale-165 object-cover object-top"
						/>
					</span>
				</div>
				<div
					class="frame reveal mt-8 -ml-5 flex-1 rotate-2 rounded-2xl p-1.5 shadow-xl shadow-black/30 sm:mt-10 sm:p-2.5"
				>
					<span class="block overflow-hidden rounded-xl">
						<Screenshot
							light={hindsightDark}
							dark={hindsightLight}
							alt={RHODONITE.everywhere.hindsight}
							sizes="(min-width: 64rem) 36rem, 85vw"
							class="aspect-[4/3] origin-[50%_40%] scale-115 object-cover"
						/>
					</span>
				</div>
			</div>
		</section>
	</div>

	<section id="install" class="mx-auto max-w-6xl scroll-mt-20 px-3 sm:px-5">
		<div
			class="letter rounded-[1.75rem] px-6 pt-10 pb-10 shadow-2xl shadow-black/30 sm:px-12 sm:pt-16 sm:pb-14"
		>
			<h2 class={sheetHeading}>{RHODONITE.install.heading}</h2>
			<div class="mt-8 grid gap-x-14 gap-y-10 lg:grid-cols-[1.15fr_1fr]">
				<div class="min-w-0">
					<h3 class="text-2xl font-bold tracking-tight text-balance">
						{RHODONITE.install.openVsx.heading}
					</h3>
					<p class="mt-3 leading-relaxed text-muted">{RHODONITE.install.openVsx.body}</p>
					<pre class="{command} [overflow-wrap:anywhere] whitespace-pre-wrap"><code
							class="cursor-text select-all">{RHODONITE.install.openVsx.command}</code
						></pre>
					<p class="mt-3 leading-relaxed text-muted">{RHODONITE.install.openVsx.note}</p>
					<a href={RHODONITE.install.openVsx.url} rel="external" class="mt-5 {primaryButton}">
						{RHODONITE.install.openVsx.linkLabel}
					</a>
				</div>
				<div class="min-w-0">
					<h3 class="text-2xl font-bold tracking-tight">{RHODONITE.install.vscode.heading}</h3>
					<p class="mt-3 leading-relaxed text-muted">{RHODONITE.install.vscode.body}</p>
					<a href={RHODONITE.install.vscode.url} rel="external" class="mt-5 {secondaryButton}">
						{RHODONITE.install.vscode.linkLabel}
					</a>
				</div>
			</div>
			<div
				class="mt-10 grid items-start gap-x-12 gap-y-4 border-t border-border pt-9 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] xl:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]"
			>
				<p class="leading-relaxed text-muted sm:text-lg">{RHODONITE.install.then}</p>
				<pre class="{command} overflow-x-auto lg:mt-0"><code class="cursor-text select-all"
						>{RHODONITE.install.settings}</code
					></pre>
			</div>
		</div>
	</section>

	<MoreFreebies show={['honk', 'hindsight', 'tallOrder']} />
</div>
