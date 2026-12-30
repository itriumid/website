<script lang="ts">
	// One bar for each number, as a percentage of the drawing's height, stretched to fill it.
	const { bars, class: className = '' }: { bars: readonly number[]; class?: string } = $props();
	const lines = $derived(
		bars.map((height, index) => `M${index + 0.5} ${50 - height / 2}v${height}`).join('')
	);
</script>

<svg
	viewBox="0 0 {bars.length} 100"
	preserveAspectRatio="none"
	aria-hidden="true"
	class={className}
	stroke-width="0.64"
>
	<path d={lines} />
</svg>
