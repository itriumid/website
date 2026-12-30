<script lang="ts">
	import type { Picture } from '@sveltejs/enhanced-img';
	import { resolve } from '$app/paths';
	import Arrow from '#lib/Arrow.svelte';
	import Screenshot from '#lib/Screenshot.svelte';
	import amberDark from '#lib/screenshots/amber-dark.webp?w=480;960;1440&enhanced';
	import amberLight from '#lib/screenshots/amber-light.webp?w=480;960;1440&enhanced';
	import hindsightDark from '#lib/screenshots/hindsight-hero-dark.webp?w=480;960;1440&enhanced';
	import hindsightLight from '#lib/screenshots/hindsight-hero-light.webp?w=480;960;1440&enhanced';
	import village from '#lib/screenshots/tall-order-village.webp?w=480;960&enhanced';
	import {
		AMBER,
		DESK,
		FREE_PROMISE,
		FREE_STUFF,
		HINDSIGHT_ITEM,
		TALL_ORDER_ITEM
	} from '#lib/content.js';

	type More = {
		name: string;
		line: string;
		page?: '/hindsight' | '/tall-order';
		url?: string;
		light: Picture;
		dark?: Picture;
		/** The part of the picture that can be read at this size, enlarged about a point. */
		crop: string;
		tilt: string;
	};

	const more: More[] = [
		{
			name: HINDSIGHT_ITEM.name,
			line: HINDSIGHT_ITEM.summary,
			page: '/hindsight',
			light: hindsightLight,
			dark: hindsightDark,
			crop: 'scale-190 origin-[42%_44%]',
			tilt: '-rotate-3'
		},
		{
			name: TALL_ORDER_ITEM.name,
			line: DESK.made.tallOrder,
			page: '/tall-order',
			light: village,
			crop: 'scale-130 origin-[60%_80%]',
			tilt: 'rotate-2 md:mt-4'
		},
		{
			name: AMBER.name,
			line: DESK.made.amber,
			url: AMBER.url,
			light: amberLight,
			dark: amberDark,
			crop: 'scale-350 origin-[41%_44%]',
			tilt: '-rotate-1 md:mt-1'
		}
	];
	const frame =
		'frame block rounded-2xl p-2 pb-4 shadow-xl shadow-black/30 transition-transform duration-300 ease-out motion-safe:hover:scale-[1.03] motion-safe:hover:rotate-0';
</script>

<!-- The end of a free thing's page: what free means here, and three more photos off the desk.
     On phones they're a row you swipe, as on the home page. -->
<section
	class="mx-auto grid max-w-6xl grid-cols-1 items-center gap-x-14 gap-y-8 px-3 py-14 sm:px-5 sm:py-20 lg:grid-cols-[minmax(0,25rem)_minmax(0,1fr)] lg:py-28"
>
	<div class="px-2 lg:px-0">
		<p class="max-w-2xl text-xl leading-relaxed font-medium">{FREE_PROMISE}</p>
		<p class="mt-4">
			<a
				href={resolve('/free-stuff')}
				class="group inline-flex min-h-11 items-center gap-2 font-semibold underline decoration-accent-edge decoration-2 underline-offset-4 hover:text-accent-text"
			>
				{FREE_STUFF.more}
				<Arrow class="transition-transform motion-safe:group-hover:translate-x-1" />
			</a>
		</p>
	</div>
	<ul
		class="-mx-3 flex snap-x snap-mandatory scroll-px-5 gap-5 overflow-x-auto px-5 py-6 sm:-mx-5 sm:scroll-px-8 sm:px-8 md:mx-0 md:grid md:grid-cols-3 md:items-start md:gap-3 md:overflow-visible md:px-0"
	>
		{#each more as item (item.name)}
			<li class="w-60 shrink-0 snap-start md:w-auto">
				{#snippet photo()}
					<span class="block overflow-hidden rounded-xl">
						<Screenshot
							light={item.dark ?? item.light}
							dark={item.light}
							alt=""
							sizes="(min-width: 64rem) 32rem, 50rem"
							class="aspect-[8/5] object-cover {item.crop}"
						/>
					</span>
					<span class="mt-3 block px-1.5 font-semibold">
						{item.name}{#if item.url}<Arrow
								class="ml-1 -rotate-45 align-[-0.125em] text-muted"
							/><span class="sr-only">{DESK.made.opens(new URL(item.url).host)}</span>{/if}
					</span>
					<span class="mt-0.5 block px-1.5 leading-snug text-muted">{item.line}</span>
				{/snippet}
				{#if item.page}
					<a href={resolve(item.page)} class="{frame} {item.tilt}">{@render photo()}</a>
				{:else}
					<a href={item.url} rel="external" class="{frame} {item.tilt}">{@render photo()}</a>
				{/if}
			</li>
		{/each}
	</ul>
</section>
