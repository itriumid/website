<script lang="ts">
	import { GLEANER } from '#lib/content.js';

	const { class: className = '' }: { class?: string } = $props();
	const { alert } = GLEANER;
</script>

<!-- Gleaner's alert, as a photo frame: its own words, soonest to rot first. -->
<div
	class="frame travels-gleaner rounded-2xl px-5 pt-6 shadow-xl shadow-black/30 sm:px-8 sm:pt-8 {className}"
>
	<p class="flex items-center gap-3 text-2xl font-bold tracking-tight">
		<span class="size-3.5 shrink-0 rounded-full border-2 border-accent-edge bg-accent"></span>
		{alert.title}
	</p>
	<p class="mt-1.5 leading-normal text-muted">{alert.body}</p>
	<ul class="mt-4 border-t border-border">
		{#each alert.carcasses as carcass (carcass.animal)}
			<li
				class="grid grid-cols-[1fr_auto] gap-x-4 gap-y-0.5 border-b border-border py-3 leading-snug sm:grid-cols-[7rem_6.5rem_1fr]"
			>
				<span class="font-semibold">{carcass.animal}</span>
				<span class="text-muted">{carcass.rots}</span>
				<span class="text-muted max-sm:col-span-2">{carcass.reason}</span>
			</li>
		{/each}
	</ul>
	<p class="mt-3.5 leading-normal text-muted">{alert.hint}</p>
</div>
