<script lang="ts">
	import type { Picture } from '@sveltejs/enhanced-img';

	interface Props {
		picture: Picture;
		alt: string;
		/** The shape of the part shown, such as aspect-[918/622]. */
		class: string;
		/** Where the whole screenshot lies behind that part: its width, left and top, in percent. */
		place: string;
		lazy?: boolean;
	}

	const { picture, alt, class: className, place, lazy = true }: Props = $props();
</script>

<!-- A part of one of the game's screenshots. Several parts of one can be shown and it's fetched once.
     The game has one look, not a light and a dark, so each serves both themes. Its pixels are doubled
     from the game's 640 by 360, so it's fetched whole, never a smaller copy that would blur them. -->
<span class="relative block overflow-hidden {className}">
	<picture>
		{#each Object.entries(picture.sources) as [format, srcset] (format)}
			<source type="image/{format}" {srcset} />
		{/each}
		<img
			src={picture.img.src}
			{alt}
			width={picture.img.w}
			height={picture.img.h}
			loading={lazy ? 'lazy' : 'eager'}
			decoding="async"
			class="pixels absolute h-auto max-w-none {place}"
		/>
	</picture>
</span>
