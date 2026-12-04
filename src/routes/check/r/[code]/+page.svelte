<script lang="ts">
	import CheckMessage from '#lib/check/CheckMessage.svelte';
	import CheckResult from '#lib/check/CheckResult.svelte';
	import { CHECK } from '#lib/content.js';

	const { data } = $props();
</script>

<svelte:head>
	<title>{CHECK.link.title}</title>
	<meta name="robots" content="noindex" />
</svelte:head>

{#if data.kept && data.ours}
	<CheckResult result={data.kept.result} ours={data.ours} saved={{ ends: data.kept.ends }} />
{:else if 'unavailable' in data}
	<CheckMessage
		heading={CHECK.messages.unavailable.heading}
		body={CHECK.messages.unavailable.body}
	/>
{:else}
	<CheckMessage heading={CHECK.link.missingHeading} body={CHECK.link.missing} />
{/if}
