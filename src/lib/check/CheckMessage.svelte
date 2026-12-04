<script lang="ts">
	import AddressBar from './AddressBar.svelte';

	interface Props {
		heading: string;
		body: string;
		/** The address as typed, so trying again is one press. */
		value?: string;
	}

	const { heading, body, value }: Props = $props();
</script>

<!-- Why there's no result, and the way on: the same panel as a result's, with the address kept. -->
<div class="check-final px-3 pb-20 sm:px-5 sm:pb-28">
	<section class="band mx-auto max-w-6xl rounded-3xl">
		<div class="mx-auto max-w-5xl px-6 py-14 sm:px-10 sm:py-20">
			<h1
				class="max-w-3xl text-3xl leading-tight font-bold tracking-tight text-balance sm:text-5xl"
			>
				{heading}
			</h1>
			<p class="mt-5 max-w-2xl text-lg leading-relaxed text-muted">{body}</p>
			<div class="mt-10 max-w-3xl"><AddressBar {value} /></div>
		</div>
	</section>
</div>
