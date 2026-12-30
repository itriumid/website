<script lang="ts">
	import { resolve } from '$app/paths';
	import DeskOpening from '#lib/DeskOpening.svelte';
	import DownloadSheet from '#lib/DownloadSheet.svelte';
	import MoreFreebies from '#lib/MoreFreebies.svelte';
	import Seo from '#lib/Seo.svelte';
	import dialog from '#lib/screenshots/tall-order-dialog.webp?w=1280&enhanced';
	import fight from '#lib/screenshots/tall-order-fight.webp?w=1280&enhanced';
	import map from '#lib/screenshots/tall-order-map.webp?w=1280&enhanced';
	import village from '#lib/screenshots/tall-order-village.webp?w=1280&enhanced';
	import Crop from '#lib/tall-order/Crop.svelte';
	import { deskBody, deskHeading, primaryButton, secondaryButton, textLink } from '#lib/styles.js';
	import { DISCORD_URL, EMAIL, SITE_URL, TALL_ORDER } from '#lib/content.js';

	const game = {
		'@context': 'https://schema.org',
		'@type': 'VideoGame',
		name: 'Felterra: Tall Order',
		description: TALL_ORDER.description,
		url: `${SITE_URL}/tall-order`,
		genre: 'Action',
		gamePlatform: ['Windows', 'macOS', 'Linux'],
		operatingSystem: 'Windows, macOS, Linux',
		offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
		publisher: { '@type': 'Organization', name: 'Itrium', url: SITE_URL }
	};

	// Where each card is in the screenshot of the fight, and how it lies on the desk.
	const cards = [
		{
			shape: 'aspect-[301/81]',
			place: 'w-[425.25%] left-[-57.81%] top-[-776.54%]',
			tilt: '-rotate-3 max-md:-translate-x-[6%]'
		},
		{
			shape: 'aspect-[301/81]',
			place: 'w-[425.25%] left-[-162.79%] top-[-776.54%]',
			tilt: 'rotate-[1.5deg] max-md:translate-x-[5%] max-md:-translate-y-1.5 md:translate-y-3.5'
		},
		{
			shape: 'aspect-[306/84]',
			place: 'w-[418.3%] left-[-262.75%] top-[-746.43%]',
			tilt: 'max-md:-translate-x-[2%] max-md:-translate-y-3 max-md:-rotate-2 md:rotate-4'
		}
	];
	const caption = 'px-3 pt-5 sm:px-5';
	const link = `${textLink} font-semibold`;
</script>

<Seo
	title={TALL_ORDER.title}
	description={TALL_ORDER.description}
	path="/tall-order"
	structuredData={game}
/>

<!-- The home page's desk, with the game's photo opened: a fight, the cards it deals, the places in
     it, and the Elder's own words. The game's own readouts are left out of the photo. -->
<div class="desk overflow-x-clip">
	<DeskOpening
		title="Felterra: Tall Order"
		highlighted="Tall Order"
		tagline={TALL_ORDER.tagline}
		introduction={TALL_ORDER.introduction}
		side="right"
	>
		{#snippet actions()}
			<a href="#download" class={primaryButton}>Download Tall Order</a>
			<a href={DISCORD_URL} rel="external" class={secondaryButton}>Join us on Discord</a>
		{/snippet}
		{#snippet object()}
			<div
				class="frame rounded-2xl p-2 shadow-xl shadow-black/30 sm:p-3 xl:-ml-6 xl:rotate-[1.2deg]"
			>
				<Crop
					picture={fight}
					alt={TALL_ORDER.fight.alt}
					class="aspect-[16/11] rounded-xl"
					place="top-[-6%] left-[-40%] w-[158%]"
					lazy={false}
				/>
			</div>
			<ul
				aria-label={TALL_ORDER.fight.cards.label}
				class="relative z-20 -mt-8 flex flex-col items-center md:-mt-7 md:flex-row md:items-start md:justify-center md:gap-4 xl:-mt-14 xl:justify-end xl:gap-5"
			>
				{#each cards as card, index (index)}
					<li class="card w-[min(18.8rem,86%)] drop-shadow-xl md:shrink {card.tilt}">
						<Crop
							picture={fight}
							alt={TALL_ORDER.fight.cards.names[index]}
							class="rounded-sm {card.shape}"
							place={card.place}
							lazy={false}
						/>
					</li>
				{/each}
			</ul>
		{/snippet}
	</DeskOpening>

	<div
		class="mx-auto max-w-6xl space-y-16 px-5 pb-16 sm:space-y-20 sm:pb-20 lg:space-y-24 lg:pb-24"
	>
		<section aria-labelledby="fight" class="max-w-3xl">
			<h2 id="fight" class={deskHeading}>{TALL_ORDER.fight.title}</h2>
			<p class={deskBody}>{TALL_ORDER.fight.body}</p>
		</section>

		<!-- The two places, each no wider than its part of the screenshot, so its pixels are drawn at
		     their own size. Phones see the part around Tompel's next stop, and the village's middle. -->
		<div class="grid gap-10 sm:gap-14 lg:gap-18">
			<section
				aria-labelledby="map"
				class="frame reveal w-full max-w-[58.875rem] -rotate-[0.7deg] rounded-2xl p-2 pb-6 shadow-xl shadow-black/30 sm:p-3 sm:pb-7"
			>
				<Crop
					picture={map}
					alt={TALL_ORDER.map.alt}
					class="aspect-[10/9] rounded-xl sm:aspect-[918/622]"
					place="top-[-13%] left-[-94%] w-[225%] sm:top-[-5.14%] sm:left-[-19.72%] sm:w-[139.43%]"
				/>
				<div class={caption}>
					<h2 id="map" class={deskHeading}>{TALL_ORDER.map.title}</h2>
					<p class="{deskBody} max-w-3xl">{TALL_ORDER.map.body}</p>
				</div>
			</section>
			<section
				aria-labelledby="village"
				class="frame reveal w-full max-w-[61.5rem] rotate-[0.8deg] justify-self-end rounded-2xl p-2 pb-6 shadow-xl shadow-black/30 sm:p-3 sm:pb-7"
			>
				<Crop
					picture={village}
					alt={TALL_ORDER.village.alt}
					class="aspect-[4/3] rounded-xl md:aspect-[960/520]"
					place="top-[-6%] left-[-55%] w-[178%] md:top-[-36.54%] md:left-[-13.54%] md:w-[133.33%]"
				/>
				<div class={caption}>
					<h2 id="village" class={deskHeading}>{TALL_ORDER.village.title}</h2>
					<p class="{deskBody} max-w-3xl">{TALL_ORDER.village.body}</p>
				</div>
			</section>
		</div>

		<section aria-labelledby="elder">
			<!-- The game's own dialog box, in its own colors whichever theme the page is in. -->
			<figure
				class="flavor flavor-rhodonite reveal mx-auto flex max-w-4xl items-center gap-4 rounded-sm border-3 border-bg p-4 shadow-xl ring-3 shadow-black/30 ring-border sm:gap-6 sm:px-7 sm:py-6"
			>
				<Crop
					picture={dialog}
					alt={TALL_ORDER.elder.alt}
					class="aspect-[72/100] w-18 shrink-0 sm:w-27"
					place="top-[-561%] left-[-37.5%] w-[1777.78%]"
				/>
				<div>
					<p class="text-lg font-bold text-accent sm:text-xl">
						{TALL_ORDER.elder.name}
					</p>
					<blockquote
						class="mt-1 text-xl leading-snug font-medium text-balance sm:text-3xl sm:leading-snug"
					>
						{TALL_ORDER.elder.says}
					</blockquote>
				</div>
			</figure>
			<div class="mx-auto mt-10 max-w-2xl sm:mt-12">
				<h2 id="elder" class={deskHeading}>{TALL_ORDER.elder.title}</h2>
				<p class={deskBody}>{TALL_ORDER.elder.body}</p>
			</div>
		</section>

		<ul class="grid sm:grid-cols-2 sm:gap-x-14">
			{#each TALL_ORDER.features as feature (feature.title)}
				<li class="border-t border-control-border py-5 sm:py-6">
					<h2 class="text-lg font-bold tracking-tight">{feature.title}</h2>
					<p class="mt-1.5 leading-relaxed text-muted">{feature.body}</p>
				</li>
			{/each}
		</ul>

		<div class="items-center lg:grid lg:grid-cols-[minmax(0,1fr)_23rem]">
			<div
				class="letter -mx-2 rounded-[1.75rem] px-6 pt-9 pb-10 shadow-2xl shadow-black/30 sm:mx-0 sm:p-12"
			>
				<h2 class={deskHeading}>{TALL_ORDER.free.heading}</h2>
				<p class={deskBody}>{TALL_ORDER.free.body}</p>
				<p class="mt-2 flex flex-wrap gap-x-6">
					<a href={resolve('/tall-order/privacy')} class={link}>Privacy</a>
					<a href={resolve('/tall-order/terms')} class={link}>Terms</a>
				</p>
				<h2 class="mt-7 {deskHeading}">{TALL_ORDER.art.heading}</h2>
				<p class={deskBody}>{TALL_ORDER.art.body}</p>
			</div>
			<section
				aria-labelledby="together"
				class="sticker relative mx-2 -mt-4 rounded-[1.6rem] px-6 pt-6 pb-4 shadow-lg shadow-black/25 sm:mx-10 lg:mt-0 lg:mr-0 lg:-ml-6 lg:rotate-2"
			>
				<h2 id="together" class={deskHeading}>{TALL_ORDER.together.heading}</h2>
				<p class="mt-2 leading-relaxed">{TALL_ORDER.together.body}</p>
				<p class="mt-1 flex flex-wrap gap-x-6">
					<a href="mailto:{EMAIL}" class={link}>{EMAIL}</a>
					<a href={DISCORD_URL} rel="external" class={link}>Discord</a>
				</p>
			</section>
		</div>
	</div>

	<DownloadSheet
		downloads={TALL_ORDER.downloads}
		unsigned={TALL_ORDER.unsigned}
		allDownloads={TALL_ORDER.allDownloads}
		store={TALL_ORDER.store}
		note={TALL_ORDER.downloadsNote}
		sourceUrl={TALL_ORDER.sourceUrl}
	/>

	<MoreFreebies show={['deskmate', 'honk', 'hindsight']} />
</div>
