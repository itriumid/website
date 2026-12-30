<script lang="ts">
	import { resolve } from '$app/paths';
	import Arrow from '#lib/Arrow.svelte';
	import DeskOpening from '#lib/DeskOpening.svelte';
	import MoreFreebies from '#lib/MoreFreebies.svelte';
	import Seo from '#lib/Seo.svelte';
	import Alert from '#lib/gleaner/Alert.svelte';
	import { deskBody, primaryButton, sheetHeading, textLink } from '#lib/styles.js';
	import { FREE_STUFF, GLEANER_MOD, MODS, SITE_URL } from '#lib/content.js';

	// Game mods sit under Freebies, which search engines are told here; on the page, its end leads back
	// to it.
	const structuredData = {
		'@context': 'https://schema.org',
		'@type': 'BreadcrumbList',
		itemListElement: [
			{
				'@type': 'ListItem',
				position: 1,
				name: FREE_STUFF.heading,
				item: `${SITE_URL}/free-stuff`
			},
			{ '@type': 'ListItem', position: 2, name: MODS.heading, item: `${SITE_URL}/mods` }
		]
	};
</script>

<Seo title={MODS.title} description={MODS.description} path="/mods" {structuredData} />

<!-- The home page's desk, with the newest mod's photo on it: what it puts on the player's screen.
     Under it, a sheet for each mod with its roadmap: what's out now (in pink), what was
     there before it and what's later, kept in step with its milestones. One section per game; the game's own notice
     closes it, quietly. -->
<div class="desk overflow-x-clip">
	<DeskOpening
		title={MODS.heading}
		highlighted="mods"
		tagline={MODS.tagline}
		introduction={MODS.introduction}
		side="right"
	>
		{#snippet object()}
			<!-- The alert's words are on the page it opens, so the link is named by its sticker alone. -->
			<a
				href={resolve(GLEANER_MOD.page)}
				class="relative block rounded-2xl pb-9 transition-transform duration-300 ease-out motion-safe:hover:rotate-0 xl:mt-6 xl:rotate-1"
			>
				<div aria-hidden="true"><Alert class="pb-16 sm:pb-20 xl:pl-20" /></div>
				<span
					class="sticker travels-gleaner-sticker absolute right-3 bottom-0 -rotate-3 rounded-[1.6rem] px-5 py-3 shadow-lg shadow-black/25 sm:right-6"
				>
					<span class="block font-bold sm:text-lg">{GLEANER_MOD.name}</span>
					<span class="block text-muted">{GLEANER_MOD.facts[0]}</span>
				</span>
			</a>
		{/snippet}
	</DeskOpening>

	<div class="mx-auto max-w-6xl space-y-12 px-3 sm:px-5">
		{#each MODS.games as game (game.id)}
			<section id={game.id} aria-label={game.heading} class="scroll-mt-20">
				<div
					class="letter rounded-[1.75rem] px-6 pt-10 pb-8 shadow-2xl shadow-black/30 sm:px-12 sm:pt-14 sm:pb-10"
				>
					{#each game.mods as mod (mod.page)}
						<div class="flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
							<div>
								<h2 class={sheetHeading}>{mod.name}</h2>
								<p class={deskBody}>{mod.line}</p>
							</div>
							<a href={resolve(mod.page)} class="group {primaryButton}">
								{mod.label}
								<Arrow class="ml-2 transition-transform motion-safe:group-hover:translate-x-1" />
							</a>
						</div>
						<h3 class="sr-only">{MODS.roadmapLabel}</h3>
						<ol class="mt-10 grid gap-x-10 gap-y-9 md:grid-cols-3">
							{#each mod.roadmap as lane (lane.name)}
								<li>
									<h4
										class="border-b-3 pb-3 text-lg font-bold tracking-tight {'current' in lane
											? 'border-accent-edge text-accent-text'
											: 'border-border'}"
									>
										{lane.name}{'version' in lane ? ` · ${lane.version}` : ''}
									</h4>
									<ul>
										{#each lane.items as item (item)}
											<li class="border-b border-border py-3 leading-snug">{item}</li>
										{/each}
									</ul>
								</li>
							{/each}
						</ol>
						<p class="mt-5">
							<a href={mod.milestones} rel="external" class="{textLink} font-semibold">
								{MODS.milestones}
							</a>
						</p>
					{/each}
					<p class="mt-5 max-w-3xl text-sm leading-relaxed text-muted">{game.notice}</p>
				</div>
			</section>
		{/each}
	</div>

	<MoreFreebies show={['tallOrder', 'deskmate', 'honk']} />
</div>
