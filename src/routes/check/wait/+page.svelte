<script lang="ts">
	import CheckWait from '#lib/check/CheckWait.svelte';
	import { CHECK } from '#lib/content.js';
</script>

<!-- Never visited on its own: /check/result sends it ahead of each check (CheckWait.svelte). -->
<svelte:head>
	<title>{CHECK.title}</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<CheckWait />
