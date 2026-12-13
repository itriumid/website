<script lang="ts">
	import { resolve } from '$app/paths';
	import Arrow from '#lib/Arrow.svelte';
	import ClosingPanel from '#lib/ClosingPanel.svelte';
	import PageHero from '#lib/PageHero.svelte';
	import Seo from '#lib/Seo.svelte';
	import { primaryButton, secondaryButton } from '#lib/styles.js';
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

	const link =
		'inline-flex min-h-11 items-center underline decoration-accent-edge decoration-2 underline-offset-4 hover:text-accent-text';
</script>

<Seo title={MODS.title} description={MODS.description} path="/mods" {structuredData} />

<!-- The page is a roadmap board: each mod a row, its name and way in on the left, and on the
     right what's out now (in pink), what's next and what's later, kept in step with its
     milestones. One block per game; the game's own notice closes it, quietly. -->
<PageHero title={MODS.heading} tagline={MODS.tagline} introduction={MODS.introduction}>
	{#each MODS.games as game (game.id)}
		<section id={game.id} aria-label={game.heading} class="mt-14 scroll-mt-8">
			<ul>
				{#each game.mods as mod (mod.page)}
					<li
						class="grid gap-x-10 gap-y-8 border-t-2 border-border pt-8 pb-10 lg:grid-cols-[18rem_1fr]"
					>
						<div>
							<h2 class="text-3xl font-bold tracking-tight text-balance">{mod.name}</h2>
							<p class="mt-3 text-sm text-muted">{mod.facts[0]} · {mod.line}</p>
							<a href={resolve(mod.page)} class="group mt-6 {primaryButton}">
								{mod.label}
								<Arrow class="ml-2 transition-transform motion-safe:group-hover:translate-x-1" />
							</a>
						</div>
						<div>
							<h3 class="sr-only">{MODS.roadmapLabel}</h3>
							<ol class="grid gap-y-8 sm:grid-cols-3">
								{#each mod.roadmap as lane (lane.name)}
									<li class="sm:border-l sm:border-border sm:px-6">
										<h4
											class="text-sm font-semibold {'current' in lane
												? 'text-accent-text'
												: 'text-muted'}"
										>
											{lane.name}{'version' in lane ? ` · ${lane.version}` : ''}
										</h4>
										<ul class="mt-3">
											{#each lane.items as item (item)}
												<li class="border-t border-border py-2.5 leading-snug">{item}</li>
											{/each}
										</ul>
									</li>
								{/each}
							</ol>
							<p class="mt-6 text-sm sm:px-6">
								<a href={mod.milestones} rel="external" class={link}>{MODS.milestones}</a>
							</p>
						</div>
					</li>
				{/each}
			</ul>
			<p class="max-w-3xl text-sm leading-relaxed text-muted">{game.notice}</p>
		</section>
	{/each}
</PageHero>

<ClosingPanel>
	<p class="max-w-3xl text-2xl leading-snug font-medium text-balance sm:text-3xl">{FREE_PROMISE}</p>
	<div class="mt-8">
		<a href={resolve('/free-stuff')} class={secondaryButton}>{FREE_STUFF.more}</a>
	</div>
</ClosingPanel>
