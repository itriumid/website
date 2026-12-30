<script lang="ts">
	import DeskOpening from '#lib/DeskOpening.svelte';
	import DownloadSheet from '#lib/DownloadSheet.svelte';
	import MoreFreebies from '#lib/MoreFreebies.svelte';
	import Screenshot from '#lib/Screenshot.svelte';
	import Seo from '#lib/Seo.svelte';
	import Board from '#lib/honk/Board.svelte';
	import MenuBar from '#lib/honk/MenuBar.svelte';
	import Pad from '#lib/honk/Pad.svelte';
	import importDark from '#lib/screenshots/import-dark.webp?w=400;800;1160&enhanced';
	import importLight from '#lib/screenshots/import-light.webp?w=400;800;1160&enhanced';
	import popoverDark from '#lib/screenshots/popover-dark.webp?w=400;640&enhanced';
	import popoverLight from '#lib/screenshots/popover-light.webp?w=400;640&enhanced';
	import { primaryButton, secondaryButton } from '#lib/styles.js';
	import { DOWNLOADS, HONK, SITE_URL } from '#lib/content.js';

	const application = {
		'@context': 'https://schema.org',
		'@type': 'SoftwareApplication',
		name: 'Honk',
		description: HONK.description,
		url: `${SITE_URL}/honk`,
		applicationCategory: 'MultimediaApplication',
		operatingSystem: 'macOS, Windows, Linux',
		offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
		publisher: { '@type': 'Organization', name: 'Itrium', url: SITE_URL }
	};

	// The pads that lie loose on the desk are two from the board.
	const sound = (hotkey: string) => HONK.board.sounds.find((each) => each.hotkey === hotkey)!;
	const pressed = sound('2');
	const routed = sound('3');

	const heading = 'text-3xl font-bold tracking-tight text-balance';
	const body = 'mt-3 leading-relaxed text-muted sm:text-lg';
	const key =
		'key block aspect-square rounded-2xl border border-border bg-elevated p-1 pb-2 shadow-xl shadow-black/30 sm:w-31 sm:shrink-0 sm:rounded-3xl sm:p-1.5 sm:pb-3.5';
	const keyFace =
		'flex size-full flex-col justify-between rounded-xl bg-surface px-1 py-1.5 text-[0.6875rem] font-medium min-[23rem]:px-2 min-[23rem]:text-xs text-muted sm:rounded-2xl sm:px-3.5 sm:py-2.5 sm:text-base';
	const keySymbol = 'self-end text-lg leading-none text-text sm:text-3xl';
	// Each palette's sticker at its own angle.
	const stickerTilt = ['-rotate-3', 'rotate-2 sm:mt-6', '-rotate-1', 'rotate-3 sm:mt-4'];
</script>

<Seo title={HONK.title} description={HONK.description} path="/honk" structuredData={application} />

<!-- The home page's desk, with Honk's photo opened: the board, then the things on it that show what
     Honk does, each with its few words. -->
<div class="desk overflow-x-clip">
	<DeskOpening
		title="Honk"
		highlighted
		tagline={HONK.tagline}
		introduction={HONK.introduction}
		side="right"
	>
		{#snippet actions()}
			<a href="#download" class={primaryButton}>Download Honk</a>
			<a href={HONK.sourceUrl} rel="external" class={secondaryButton}>{DOWNLOADS.source}</a>
		{/snippet}
		{#snippet object()}<Board />{/snippet}
	</DeskOpening>

	<div
		class="mx-auto max-w-6xl space-y-16 px-5 pb-16 sm:space-y-20 sm:pb-24 lg:space-y-28 lg:pb-36"
	>
		<div class="grid items-center gap-14 sm:gap-16 lg:grid-cols-[minmax(0,1fr)_23rem] lg:gap-20">
			<!-- Three keys, and the pad they play. -->
			<section aria-labelledby="hotkeys" class="hotkey">
				<div
					class="mb-9 grid grid-cols-[1fr_1fr_1fr_1.3fr] items-center gap-2 sm:mb-12 sm:flex sm:gap-4"
					aria-hidden="true"
				>
					<span class="{key} -rotate-3">
						<span class={keyFace}><span class={keySymbol}>⌃</span>control</span>
					</span>
					<span class="{key} rotate-2">
						<span class={keyFace}><span class={keySymbol}>⌥</span>option</span>
					</span>
					<span class="{key} -rotate-1">
						<span class={keyFace}>
							<span class="m-auto text-3xl font-semibold text-text sm:text-5xl">
								{pressed.hotkey}
							</span>
						</span>
					</span>
					<Pad
						name={pressed.name}
						hotkey={pressed.hotkey}
						state="played"
						class="rotate-3 rounded-2xl p-2 text-[length:min(1rem,3.75vw)] shadow-xl shadow-black/30 sm:ml-4 sm:w-38 sm:shrink-0 sm:rounded-3xl sm:p-4 sm:text-lg"
					/>
				</div>
				<h2 id="hotkeys" class={heading}>{HONK.hotkeys.title}</h2>
				<p class="{body} max-w-lg">{HONK.hotkeys.body}</p>
			</section>

			<section
				aria-labelledby="popover"
				class="frame reveal mx-auto w-full max-w-[23rem] rotate-1 rounded-2xl p-2.5 pb-6 shadow-xl shadow-black/30 sm:rotate-2"
			>
				<MenuBar />
				<!-- The capture's own outline is cropped off and drawn again, so its corners stay crisp.
				     Phones see down to the favorites. -->
				<span class="mt-1.5 block overflow-hidden rounded-xl border border-border">
					<Screenshot
						light={popoverDark}
						dark={popoverLight}
						alt={HONK.popover.alt}
						sizes="24rem"
						class="aspect-[32/35] scale-[1.03] object-cover object-top sm:aspect-auto"
					/>
				</span>
				<div class="px-3 pt-5">
					<h2 id="popover" class="text-2xl font-bold tracking-tight">{HONK.popover.title}</h2>
					<p class="mt-2 leading-relaxed text-muted sm:text-lg">{HONK.popover.body}</p>
				</div>
			</section>
		</div>

		<div
			class="grid items-center gap-14 sm:gap-16 lg:grid-cols-[minmax(0,34rem)_minmax(0,1fr)] lg:gap-20"
		>
			<section
				aria-labelledby="share"
				class="frame reveal mx-auto w-full max-w-[34rem] -rotate-1 rounded-2xl p-2.5 pb-7 shadow-xl shadow-black/30"
			>
				<!-- The dialog fills the picture: the capture has a wide margin around it. -->
				<span class="block overflow-hidden rounded-xl">
					<Screenshot
						light={importDark}
						dark={importLight}
						alt={HONK.share.alt}
						sizes="(min-width: 40rem) 42rem, 125vw"
						class="aspect-[10/7] scale-[1.23] object-cover"
					/>
				</span>
				<div class="px-3 pt-5 sm:px-5">
					<h2 id="share" class="text-2xl font-bold tracking-tight">{HONK.share.title}</h2>
					<p class="mt-2 leading-relaxed text-muted sm:text-lg">{HONK.share.body}</p>
				</div>
			</section>

			<!-- One pad, played to two places. -->
			<section aria-labelledby="outputs">
				<div class="mb-9 flex max-w-lg items-center" aria-hidden="true">
					<Pad
						name={routed.name}
						hotkey={routed.hotkey}
						state="playing"
						class="z-10 w-28 shrink-0 -rotate-2 rounded-2xl p-3 shadow-xl shadow-black/30 sm:w-38 sm:rounded-3xl sm:p-4 sm:text-lg"
					/>
					<svg
						viewBox="0 0 120 180"
						preserveAspectRatio="none"
						class="h-44 min-w-8 flex-1 stroke-accent-edge"
						fill="none"
						stroke-width="3"
					>
						<path
							d="M0 90C60 90 50 40 120 40M0 90C60 90 50 140 120 140"
							vector-effect="non-scaling-stroke"
						/>
					</svg>
					<span class="grid shrink-0 gap-8">
						{#each HONK.outputs.settings as output, index (output.label)}
							<span
								class="frame rounded-2xl px-4 py-3 font-semibold shadow-xl shadow-black/30 {index
									? '-rotate-1'
									: 'rotate-1'}"
							>
								<span class="block text-sm font-medium text-muted">{output.label}</span>
								{output.name}
							</span>
						{/each}
					</span>
				</div>
				<h2 id="outputs" class={heading}>{HONK.outputs.title}</h2>
				<p class={body}>{HONK.outputs.body}</p>
			</section>
		</div>

		<section
			aria-labelledby="colors"
			class="grid items-center gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,24rem)_minmax(0,1fr)]"
		>
			<div>
				<h2 id="colors" class={heading}>{HONK.colors.title}</h2>
				<p class={body}>{HONK.colors.body}</p>
			</div>
			<!-- The names are in the sentence beside them, so screen readers skip the stickers. -->
			<ul class="grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-1" aria-hidden="true">
				{#each HONK.colors.palettes as palette, index (palette.id)}
					<li
						class="sticker flavor flavor-{palette.id} rounded-[1.6rem] p-3.5 pb-4 shadow-lg shadow-black/25 {stickerTilt[
							index
						]}"
					>
						<span class="grid grid-cols-4 gap-1.5 sm:grid-cols-2 sm:gap-2">
							{#each [0, 1, 2, 3] as pad (pad)}
								<span
									class="pad aspect-square rounded-lg border bg-surface sm:rounded-xl {pad === 1
										? 'pad-playing border-accent-edge'
										: 'border-border'}"
								></span>
							{/each}
						</span>
						<span class="mt-3 block leading-tight font-semibold">{palette.name}</span>
					</li>
				{/each}
			</ul>
		</section>
	</div>

	<DownloadSheet
		downloads={HONK.downloads}
		unsigned={HONK.unsigned}
		allDownloads={HONK.allDownloads}
		sourceUrl={HONK.sourceUrl}
	>
		{#snippet sticker()}
			<div
				class="sticker mt-8 max-w-md rounded-[1.6rem] px-5 py-4 shadow-lg shadow-black/25 lg:absolute lg:-top-14 lg:right-8 lg:mt-0 lg:w-80 lg:rotate-2"
			>
				<h3 class="sticker-dot text-lg font-bold">{HONK.library.title}</h3>
				<p class="mt-1 leading-snug text-muted">{HONK.library.body}</p>
			</div>
		{/snippet}
	</DownloadSheet>

	<MoreFreebies />
</div>
