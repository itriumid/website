<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		title: string;
		/** A highlighter stroke under the title, for a name of one word. */
		highlighted?: boolean;
		/** A line under the title, set in pink. */
		tagline: string;
		introduction: string;
		/** The page's buttons. */
		actions: Snippet;
		/** What the page is about: the photo that was opened, now large. */
		object: Snippet;
		/** Which side of the letter it lies on: the side its photo has on the home page's desk. */
		side: 'left' | 'right';
	}

	const {
		title,
		highlighted = false,
		tagline,
		introduction,
		actions,
		object,
		side
	}: Props = $props();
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
		<h1
			class="font-bold tracking-tight text-balance {highlighted
				? 'text-6xl leading-none sm:text-8xl'
				: 'text-5xl leading-none sm:text-6xl'}"
		>
			{#if highlighted}<span class="highlight">{title}</span>{:else}{title}{/if}
		</h1>
		<p class="mt-6 text-2xl leading-snug font-medium text-balance text-accent-text">{tagline}</p>
		<p class="mt-4 leading-relaxed text-muted sm:text-lg">{introduction}</p>
		<div class="mt-6 flex flex-wrap gap-3 sm:mt-8">{@render actions()}</div>
	</article>
	<div
		class="min-w-0 xl:row-start-1 {side === 'right'
			? 'xl:col-start-2 xl:-mr-14 xl:-ml-10 min-[90rem]:-mr-22'
			: 'xl:col-start-1 xl:-mr-20 xl:-ml-10 min-[90rem]:-ml-24'}"
	>
		{@render object()}
	</div>
</section>
