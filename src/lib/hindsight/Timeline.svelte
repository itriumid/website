<script lang="ts">
	import { HINDSIGHT } from '#lib/content.js';
	import Sound from './Sound.svelte';
	import { HELD } from './sound.js';

	const { held } = HINDSIGHT;
</script>

<!-- Hindsight's timeline, as a photo frame long enough to run off the desk: everything it holds, and
     the part to save in pink. The buttons are the application's own, and they really choose: they're
     radio buttons, and CSS moves the pink (.held in src/app.css). -->
<div
	class="held frame rounded-l-3xl py-6 pr-9 pl-4 shadow-xl shadow-black/30 sm:py-8 sm:pr-16 sm:pl-8 xl:rotate-[0.8deg] xl:pr-20 xl:pl-20"
>
	<p class="flex items-center gap-2.5 font-semibold sm:text-lg">
		<span class="size-3 shrink-0 rounded-full border-2 border-accent-edge bg-accent"></span>
		{held.from}
	</p>
	<p class="mt-1 text-muted">
		{held.amount.before}<b class="font-semibold text-text">{held.amount.figure}</b>{held.amount
			.after}
	</p>
	<div
		class="relative mt-5 h-36 rounded-2xl border border-border bg-surface sm:h-44 xl:h-52"
		aria-hidden="true"
	>
		<!-- What's oldest fades away, as it does in memory. -->
		<Sound
			bars={HELD}
			class="absolute inset-x-0 inset-y-4 h-[calc(100%-2rem)] w-full [mask-image:linear-gradient(90deg,transparent,black_14%)] stroke-muted/50"
		/>
		<Sound
			bars={HELD}
			class="held-sound absolute inset-x-0 inset-y-4 h-[calc(100%-2rem)] w-full stroke-accent-edge"
		/>
		<span class="absolute inset-x-0 -inset-y-1.5 overflow-x-clip">
			<span class="held-part absolute inset-0 border-l-2 border-accent-edge bg-accent/16"></span>
		</span>
		<span class="absolute -inset-y-1.5 right-0 border-r-2 border-accent-edge"></span>
		<span class="held-part pointer-events-none absolute inset-0">
			<span
				class="absolute top-1/2 -left-1.5 h-8.5 w-3.5 -translate-y-1/2 rounded-md border-2 border-accent-edge bg-accent"
			></span>
		</span>
		<span
			class="absolute top-1/2 -right-1.5 h-8.5 w-3.5 -translate-y-1/2 rounded-md border-2 border-accent-edge bg-accent"
		></span>
	</div>
	<p class="mt-2.5 flex justify-between text-muted tabular-nums" aria-hidden="true">
		<span>{held.start}</span><span>{held.end}</span>
	</p>
	<fieldset class="mt-4">
		<legend class="sr-only">{held.save}</legend>
		<div class="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
			{#each held.choices as choice (choice.id)}
				<label class="relative cursor-pointer">
					<input
						type="radio"
						name="save"
						value={choice.id}
						checked={choice.id === 'choose'}
						class="peer absolute inset-0 size-full cursor-pointer opacity-0"
					/>
					<span
						class="flex min-h-11 items-center justify-center rounded-xl border border-control-border bg-elevated px-2 font-medium peer-checked:border-accent-edge peer-checked:bg-accent peer-checked:font-semibold peer-checked:text-on-accent peer-hover:border-text peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-text sm:px-4.5"
					>
						{choice.label}
					</span>
				</label>
			{/each}
		</div>
	</fieldset>
</div>
