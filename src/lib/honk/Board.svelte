<script lang="ts">
	import { HONK } from '#lib/content.js';
	import Pad from './Pad.svelte';

	const { board } = HONK;
	const choices = [{ id: 'all', name: board.all }, ...board.categories];
</script>

<!-- Honk itself, as a photo frame grown to the size of a desk: its sample sounds as pads, and its
     categories as buttons that really filter them. They're radio buttons, and CSS does the rest
     (.board in src/app.css). On phones the pads are two rows you swipe, so the board doesn't
     push the page down; its height holds whichever category is chosen. -->
<section
	aria-labelledby="categories"
	class="board frame travels-honk relative rounded-3xl p-4 shadow-xl shadow-black/30 sm:p-6 xl:rotate-[1.5deg] xl:py-7 xl:pr-7 xl:pl-17"
>
	<h2 id="categories" class="sr-only">{board.title}</h2>
	<fieldset>
		<legend class="sr-only">{board.filter}</legend>
		<div class="flex flex-wrap gap-2">
			{#each choices as choice (choice.id)}
				<label class="relative cursor-pointer">
					<input
						type="radio"
						name="category"
						value={choice.id}
						checked={choice.id === 'all'}
						class="peer absolute inset-0 size-full cursor-pointer opacity-0"
					/>
					<span
						class="flex min-h-11 items-center rounded-full border border-control-border px-4 font-medium peer-checked:border-accent-edge peer-checked:bg-accent peer-checked:text-on-accent peer-hover:bg-elevated peer-checked:peer-hover:bg-accent peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-text"
					>
						{choice.name}
					</span>
				</label>
			{/each}
		</div>
	</fieldset>
	<!-- A stop for the keyboard, though the list isn't a control: on phones it scrolls sideways, and
	     Safari, unlike other browsers, doesn't let the keyboard into a scrolling area by itself. Mic
	     Drop is in no category, so without this the keyboard couldn't bring it into view there. -->
	<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
	<ul
		aria-label={board.label}
		tabindex="0"
		class="-mx-4 mt-4 grid auto-cols-[7.25rem] grid-flow-col grid-rows-[repeat(2,7.25rem)] gap-2.5 overflow-x-auto px-4 pb-1 max-sm:-outline-offset-2 sm:mx-0 sm:auto-cols-auto sm:grid-flow-row sm:grid-cols-5 sm:grid-rows-3 sm:gap-3 sm:overflow-visible sm:px-0 sm:pb-0"
	>
		{#each board.sounds as sound (sound.name)}
			<li data-category={sound.category ?? 'none'}>
				<Pad
					name={sound.name}
					hotkey={sound.hotkey}
					state={sound.playing ? 'playing' : undefined}
					class="h-full rounded-2xl p-3"
				/>
			</li>
		{/each}
	</ul>
	<!-- Under the pads, and in the last row's two empty places wherever they're tall enough for it. -->
	<div
		class="mt-4 leading-snug min-[50rem]:absolute min-[50rem]:right-6 min-[50rem]:bottom-6 min-[50rem]:mt-0 min-[50rem]:w-[calc((100%-3rem)*2/5-1rem)] xl:right-7 xl:bottom-7 xl:w-[calc((100%-6rem)*2/5-0.75rem)] xl:max-[90rem]:text-[0.9375rem]"
	>
		<p class="font-medium">{board.body}</p>
		<p class="mt-2 text-muted">{board.silent}</p>
	</div>
</section>
