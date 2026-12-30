<script lang="ts">
	const { icon, time }: { icon: 'speaker' | 'microphone'; time: string } = $props();
</script>

<!-- A Mac's menu bar, plainly drawn, with an application's popover or menu open under it: its icon is
     the pink one. -->
<div
	class="flex h-9 items-center justify-end gap-3 rounded-t-xl border border-border bg-elevated px-3 text-sm font-semibold text-muted"
	aria-hidden="true"
>
	<span class="size-3 rounded-sm bg-border"></span>
	<span class="size-3 rounded-sm bg-border"></span>
	<span class="grid h-6 w-7 place-items-center rounded-md bg-accent text-on-accent">
		<svg
			viewBox="0 0 24 24"
			class="size-4"
			fill="none"
			stroke="currentColor"
			stroke-width="2"
			stroke-linecap="round"
			stroke-linejoin="round"
		>
			{#if icon === 'speaker'}
				<path
					d="M4 9.5v5h3.2L12 18.5v-13L7.2 9.5zM15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"
				/>
			{:else}
				<path
					d="M12 3a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3zM5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3"
				/>
			{/if}
		</svg>
	</span>
	<span class="size-3 rounded-sm bg-border"></span>
	<span class="tabular-nums">{time}</span>
</div>
