<script lang="ts">
	import { page } from '$app/state';
	import { resolve } from '$app/paths';
	import Arrow from '#lib/Arrow.svelte';
	import DeskOpening from '#lib/DeskOpening.svelte';
	import Tompel from '#lib/Tompel.svelte';
	import { ERROR_PAGE } from '#lib/content.js';

	const missing = $derived(page.status === 404);
	// Where a stale link most likely meant to go.
	const places = [
		{ label: 'Freebies', href: resolve('/free-stuff') },
		{ label: 'Services', href: resolve('/services') },
		{ label: 'Contact', href: resolve('/#contact') },
		{ label: 'Home', href: resolve('/') }
	];
</script>

<svelte:head>
	<title>{missing ? 'Page not found' : 'Something went wrong'} · Itrium</title>
</svelte:head>

<!-- The home page's desk, with an empty spot where a photo was, and Tompel looking for it. -->
<div class="desk overflow-x-clip">
	<DeskOpening
		title={missing ? ERROR_PAGE.missing.title : ERROR_PAGE.broken.title}
		introduction={missing ? ERROR_PAGE.missing.body : ERROR_PAGE.broken.body}
		side="right"
	>
		<ul class="mt-6">
			{#each places as place (place.label)}
				<li class="border-t border-border">
					<a
						href={place.href}
						class="group flex min-h-14 items-center justify-between text-xl font-bold tracking-tight hover:text-accent-text"
					>
						{place.label}
						<Arrow
							class="text-accent-text transition-transform motion-safe:group-hover:translate-x-1"
						/>
					</a>
				</li>
			{/each}
		</ul>
		{#snippet object()}
			<div class="relative h-64 sm:h-88 xl:mt-20 xl:ml-20 xl:h-104" aria-hidden="true">
				<span
					class="absolute inset-0 rotate-1 rounded-2xl border-3 border-dashed border-control-border bg-bg xl:rotate-2"
				></span>
				<Tompel
					pose="looking"
					class="absolute right-6 bottom-5 [--zoom:2] sm:right-14 sm:bottom-9 sm:[--zoom:3]"
				/>
			</div>
		{/snippet}
	</DeskOpening>
</div>
