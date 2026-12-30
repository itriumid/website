<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		title: string;
		/** The end of the title that's under a highlighter stroke: a name of one or two words. */
		highlighted?: string;
		/** The rest of a long name, smaller, as part of the heading. */
		subtitle?: string;
		/** A line under the title, set in pink. */
		tagline?: string;
		introduction: string | Snippet;
		/** The page's buttons. */
		actions?: Snippet;
		/** What else the letter holds, such as a list of links. */
		children?: Snippet;
		/** What the page is about: the photo that was opened, now large. */
		object: Snippet;
		/** Which side of the letter it lies on. A photo that travels here keeps the side it had. */
		side: 'left' | 'right';
		/** It runs off the right of the screen, since it's too long to be shown whole. */
		bleeds?: boolean;
	}

	const {
		title,
		highlighted = '',
		subtitle,
		tagline,
		introduction,
		actions,
		children,
		object,
		side,
		bleeds = false
	}: Props = $props();

	const plain = $derived(title.slice(0, title.length - highlighted.length));
	const size = $derived.by(() => {
		if (!highlighted) return 'text-5xl sm:text-6xl';
		return title.length < 6 ? 'text-6xl sm:text-8xl' : 'text-5xl sm:text-7xl xl:text-[4.25rem]';
	});
	const place = $derived.by(() => {
		if (side === 'left') return 'xl:col-start-1 xl:-mr-20 xl:-ml-10 min-[90rem]:-ml-24';
		return bleeds
			? 'xl:col-start-2 xl:-ml-10 -mr-6 sm:-mr-8 min-[72rem]:-mr-[calc((100vw-69.5rem)/2+2rem)]'
			: 'xl:col-start-2 xl:-mr-14 xl:-ml-10 min-[90rem]:-mr-22';
	});
</script>

<!-- The top of a page opened from the home page's desk: the letter, and what was opened beside it,
     tucked under the letter's edge. Under 1280px the letter comes first, then the object. -->
<section
	class="mx-auto grid max-w-6xl grid-cols-1 items-start gap-6 px-3 pt-6 pb-16 sm:gap-8 sm:px-5 xl:gap-0 xl:pt-14 xl:pb-28 {side ===
	'right'
		? 'xl:grid-cols-[27rem_minmax(0,1fr)]'
		: 'xl:grid-cols-[minmax(0,1fr)_29rem]'}"
>
	<article
		class="letter travels-letter relative z-10 mx-auto w-full max-w-2xl rounded-[1.75rem] px-6 pt-9 pb-8 shadow-2xl shadow-black/30 sm:px-12 sm:pt-11 sm:pb-9 xl:row-start-1 {side ===
		'right'
			? 'xl:col-start-1 xl:mt-12 xl:-rotate-1'
			: 'xl:col-start-2 xl:mt-16 xl:rotate-1 xl:px-11'}"
	>
		<h1 class="leading-none font-bold tracking-tight text-balance {size}">
			{plain}{#if highlighted}<span class="highlight whitespace-nowrap">
					{highlighted}
				</span>{/if}{#if subtitle}<span class="sr-only">:</span>
				<span class="mt-4 block text-xl font-semibold tracking-normal text-muted">
					{subtitle}
				</span>{/if}
		</h1>
		{#if tagline}
			<p
				class="text-2xl leading-snug font-medium text-balance text-accent-text {subtitle
					? 'mt-4'
					: 'mt-6'}"
			>
				{tagline}
			</p>
		{/if}
		<p class="mt-4 leading-relaxed text-muted sm:text-lg">
			{#if typeof introduction === 'string'}{introduction}{:else}{@render introduction()}{/if}
		</p>
		{#if actions}<div class="mt-6 flex flex-wrap gap-3 sm:mt-8">{@render actions()}</div>{/if}
		{@render children?.()}
	</article>
	<div class="min-w-0 xl:row-start-1 {place}">{@render object()}</div>
</section>
