<script lang="ts">
	import DeskOpening from '#lib/DeskOpening.svelte';
	import DownloadSheet from '#lib/DownloadSheet.svelte';
	import MenuBar from '#lib/MenuBar.svelte';
	import MoreFreebies from '#lib/MoreFreebies.svelte';
	import Screenshot from '#lib/Screenshot.svelte';
	import Seo from '#lib/Seo.svelte';
	import Sound from '#lib/hindsight/Sound.svelte';
	import Timeline from '#lib/hindsight/Timeline.svelte';
	import { HELD, SCRAMBLED } from '#lib/hindsight/sound.js';
	import colorsDark from '#lib/screenshots/hindsight-colors-dark.webp?w=400;800;1200;1600&enhanced';
	import colorsLight from '#lib/screenshots/hindsight-colors-light.webp?w=400;800;1200;1600&enhanced';
	import menuDark from '#lib/screenshots/hindsight-menu-dark.webp?w=400;562&enhanced';
	import menuLight from '#lib/screenshots/hindsight-menu-light.webp?w=400;562&enhanced';
	import { deskBody, deskHeading, primaryButton, secondaryButton } from '#lib/styles.js';
	import { DOWNLOADS, HINDSIGHT, SITE_URL } from '#lib/content.js';

	const application = {
		'@context': 'https://schema.org',
		'@type': 'SoftwareApplication',
		name: 'Hindsight',
		description: HINDSIGHT.description,
		url: `${SITE_URL}/hindsight`,
		applicationCategory: 'UtilitiesApplication',
		operatingSystem: 'macOS, Windows, Linux',
		offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
		publisher: { '@type': 'Organization', name: 'Itrium', url: SITE_URL }
	};

	// Each promise is a strip of the same sound: fading, since memory is all that holds it;
	// scrambled; and a clip, which stays here.
	const [memory, encrypted, local] = HINDSIGHT.promises;
	const strip = 'block h-22 w-full';
	/** The scrambled cells of one kind, as short lines across. */
	const cells = (kind: string) =>
		SCRAMBLED.flatMap((row, y) =>
			[...row].map((cell, x) => (cell === kind ? `M${x + 0.1} ${y * 12.5 + 6.25}h0.8` : ''))
		).join('');
</script>

<Seo
	title={HINDSIGHT.title}
	description={HINDSIGHT.description}
	path="/hindsight"
	structuredData={application}
/>

{#snippet promise(text: { title: string; body: string })}
	<h2 class="mt-5 text-2xl font-bold tracking-tight text-balance">{text.title}</h2>
	<p class="mt-2 leading-relaxed text-muted">{text.body}</p>
{/snippet}

<!-- The home page's desk, with what Hindsight holds laid across it: its timeline, then the menu it
     saves from, and the same sound three ways, one for each promise. -->
<div class="desk overflow-x-clip">
	<DeskOpening
		title="Hindsight"
		highlighted="Hindsight"
		tagline={HINDSIGHT.tagline}
		introduction={HINDSIGHT.introduction}
		side="right"
		bleeds
	>
		{#snippet actions()}
			<a href="#download" class={primaryButton}>Download Hindsight</a>
			<a href={HINDSIGHT.sourceUrl} rel="external" class={secondaryButton}>{DOWNLOADS.source}</a>
		{/snippet}
		{#snippet object()}
			<Timeline />
			<section
				aria-labelledby="timeline"
				class="max-w-xl px-2 pt-10 pr-8 sm:pt-12 xl:pr-0 xl:pl-20"
			>
				<h2 id="timeline" class={deskHeading}>{HINDSIGHT.timeline.title}</h2>
				<p class={deskBody}>{HINDSIGHT.timeline.body}</p>
			</section>
		{/snippet}
	</DeskOpening>

	<div
		class="mx-auto max-w-6xl space-y-16 px-5 pb-12 sm:space-y-20 sm:pb-16 lg:space-y-28 lg:pb-20"
	>
		<section
			aria-labelledby="menu"
			class="grid items-center justify-center gap-10 md:grid-cols-[minmax(0,23rem)_minmax(0,30rem)] md:gap-12 lg:gap-22"
		>
			<div
				class="frame reveal mx-auto w-full max-w-[23rem] -rotate-1 rounded-2xl p-2.5 shadow-xl shadow-black/30 sm:-rotate-2"
			>
				<MenuBar icon="microphone" time="14:22" />
				<span class="mt-1.5 block overflow-hidden rounded-xl border border-border">
					<Screenshot light={menuDark} dark={menuLight} alt={HINDSIGHT.menu.alt} sizes="24rem" />
				</span>
			</div>
			<div>
				<h2 id="menu" class={deskHeading}>{HINDSIGHT.menu.title}</h2>
				<p class={deskBody}>{HINDSIGHT.menu.body}</p>
			</div>
		</section>

		<div
			class="letter -mx-2 rounded-[1.75rem] px-6 pt-9 pb-4 shadow-2xl shadow-black/30 sm:mx-0 sm:px-12 sm:pt-14 sm:pb-8"
		>
			<ul class="grid gap-9 md:grid-cols-3 md:gap-8 lg:gap-12">
				<li>
					<Sound
						bars={HELD.slice(70, 114)}
						class="{strip} [mask-image:linear-gradient(90deg,transparent_5%,black_60%)] stroke-accent-edge"
					/>
					{@render promise(memory)}
				</li>
				<li>
					<svg
						viewBox="0 0 {SCRAMBLED[0].length} 100"
						preserveAspectRatio="none"
						aria-hidden="true"
						class={strip}
						stroke-width="10.5"
					>
						<path d={cells('0')} class="stroke-border" />
						<path d={cells('1')} class="stroke-muted" />
					</svg>
					{@render promise(encrypted)}
				</li>
				<li>
					<span
						class="flex h-22 items-center gap-3.5 rounded-2xl border border-control-border px-4"
						aria-hidden="true"
					>
						<span
							class="grid size-11 shrink-0 place-items-center rounded-full border border-accent-edge bg-accent"
						>
							<svg viewBox="0 0 20 20" class="size-4.5 fill-on-accent">
								<path d="M6 4l10 6-10 6z" />
							</svg>
						</span>
						<Sound bars={HELD.slice(90, 134)} class="h-14 min-w-0 flex-1 stroke-accent-edge" />
					</span>
					{@render promise(local)}
				</li>
			</ul>
			<ul class="mt-9 grid sm:grid-cols-2 sm:gap-x-14 md:mt-12">
				{#each HINDSIGHT.features as feature (feature.title)}
					<li class="border-t border-border py-5 sm:py-6">
						<h3 class="text-lg font-bold tracking-tight">{feature.title}</h3>
						<p class="mt-1.5 leading-relaxed text-muted">{feature.body}</p>
					</li>
				{/each}
			</ul>
		</div>

		<section
			aria-labelledby="colors"
			class="grid items-center gap-x-18 gap-y-10 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)]"
		>
			<div>
				<h2 id="colors" class={deskHeading}>{HINDSIGHT.colors.title}</h2>
				<p class={deskBody}>{HINDSIGHT.colors.body}</p>
			</div>
			<div class="frame reveal rotate-1 rounded-2xl p-2 shadow-xl shadow-black/30 sm:p-3">
				<Screenshot
					light={colorsDark}
					dark={colorsLight}
					alt={HINDSIGHT.colors.alt}
					sizes="(min-width: 64rem) 44rem, 100vw"
					class="rounded-xl"
				/>
			</div>
		</section>

		<!-- What to know before recording anyone, right above the download, and too big to miss. -->
		<section
			aria-labelledby="people"
			class="sticker mx-auto max-w-4xl rounded-[1.6rem] px-6 py-6 shadow-lg shadow-black/25 sm:-rotate-1 sm:px-10 sm:py-9"
		>
			<h2 id="people" class={deskHeading}>{HINDSIGHT.people.heading}</h2>
			<p class="mt-3 leading-relaxed sm:text-lg">{HINDSIGHT.people.body}</p>
		</section>
	</div>

	<DownloadSheet
		downloads={HINDSIGHT.downloads}
		unsigned={HINDSIGHT.unsigned}
		allDownloads={HINDSIGHT.allDownloads}
		installHint={HINDSIGHT.installHint}
		sourceUrl={HINDSIGHT.sourceUrl}
	/>

	<MoreFreebies show={['honk', 'tallOrder', 'amber']} />
</div>
