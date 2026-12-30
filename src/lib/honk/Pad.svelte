<script lang="ts">
	interface Props {
		name: string;
		/** The number in its hotkey, Control and Option with it: a pad with one is a favorite too. */
		hotkey?: string;
		/** Halfway through its sound, or all of the way. */
		state?: 'playing' | 'played';
		class?: string;
	}

	const { name, hotkey, state, class: className = '' }: Props = $props();
</script>

<!-- One of Honk's sound pads, drawn as the application draws it: the hotkey and the favorite's star
     at the top, the name at the bottom. Its colors are the surface's own, so it turns with a frame. -->
<span
	class="pad flex aspect-square flex-col justify-between border bg-surface leading-tight {state
		? `pad-${state} border-accent-edge`
		: 'border-border'} {className}"
>
	<span
		class="pad-hotkey flex min-h-[1.25em] items-center justify-between text-[0.9375em] {state
			? 'text-text'
			: 'text-muted'}"
		aria-hidden="true"
	>
		{#if hotkey}
			<span>⌃⌥{hotkey}</span>
			<svg viewBox="0 0 20 20" class="size-[1em]" fill="currentColor">
				<path d="M10 1.8l2.5 5.3 5.8.7-4.3 4 1.1 5.7-5.1-2.8-5.1 2.8 1.1-5.7-4.3-4 5.8-.7z" />
			</svg>
		{/if}
	</span>
	<span class="font-medium">{name}</span>
</span>
