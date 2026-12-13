<script lang="ts">
	import { resolve } from '$app/paths';
	import Arrow from '#lib/Arrow.svelte';
	import ClosingPanel from '#lib/ClosingPanel.svelte';
	import PageHero from '#lib/PageHero.svelte';
	import Seo from '#lib/Seo.svelte';
	import { sectionHeading, secondaryButton } from '#lib/styles.js';
	import { FREE_PROMISE, FREE_STUFF, MODS, SITE_URL } from '#lib/content.js';

	// Game mods sit under Freebies, which search engines are told here; on the page, the closing
	// panel leads back to it.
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

<PageHero title={MODS.heading} tagline={MODS.tagline} introduction={MODS.introduction} />

<!-- One section per game, named for the game the mods are for. Each mod is a card that opens its
     page; the game's own notice closes its section, quietly. -->
{#each MODS.games as game (game.id)}
	<section id={game.id} aria-labelledby="{game.id}-heading" class="scroll-mt-8">
		<div class="mx-auto max-w-5xl px-5 py-20 sm:px-8">
			<h2 id="{game.id}-heading" class={sectionHeading}>{game.heading}</h2>
			<p class="mt-3 max-w-2xl text-lg leading-relaxed text-muted">{game.body}</p>
			<ul class="mt-8 grid gap-5 lg:grid-cols-2">
				{#each game.mods as mod (mod.page)}
					<li>
						<a
							href={resolve(mod.page)}
							class="group flex h-full flex-col rounded-2xl border border-border bg-surface p-6 transition hover:border-accent-edge motion-safe:hover:-translate-y-1 sm:p-8"
						>
							<h3 class="text-2xl font-bold tracking-tight text-balance">{mod.name}</h3>
							<p class="mt-3 leading-relaxed text-muted">{mod.summary}</p>
							<ul class="mt-5 flex flex-wrap gap-2 text-sm">
								{#each mod.facts as fact (fact)}
									<li class="rounded-full border border-accent-edge px-3 py-1">{fact}</li>
								{/each}
							</ul>
							<p class="mt-auto inline-flex items-center gap-2 pt-6 font-semibold text-accent-text">
								{mod.label}
								<Arrow class="transition-transform motion-safe:group-hover:translate-x-1" />
							</p>
						</a>
					</li>
				{/each}
			</ul>
			<p class="mt-10 max-w-3xl text-sm leading-relaxed text-muted">{game.notice}</p>
		</div>
	</section>
{/each}

<ClosingPanel>
	<p class="max-w-3xl text-2xl leading-snug font-medium text-balance sm:text-3xl">{FREE_PROMISE}</p>
	<div class="mt-8">
		<a href={resolve('/free-stuff')} class={secondaryButton}>{FREE_STUFF.more}</a>
	</div>
</ClosingPanel>
