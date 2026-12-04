<script lang="ts">
	import { resolve } from '$app/paths';
	import ClosingPanel from '#lib/ClosingPanel.svelte';
	import PageHero from '#lib/PageHero.svelte';
	import Seo from '#lib/Seo.svelte';
	import WorkCard from '#lib/WorkCard.svelte';
	import { buttonStack, primaryButton, secondaryButton } from '#lib/styles.js';
	import {
		CONTACT_BODY,
		CONTACT_HEADING,
		CONTACT_HINT,
		EMAIL,
		THREADS_URL,
		WORK
	} from '#lib/content.js';

	const { data } = $props();
</script>

<Seo title={WORK.title} description={WORK.description} path="/work" />

<PageHero title={WORK.heading} introduction={WORK.introduction} />

<!-- One card per client, each as wide as the page, so a single entry looks deliberate. -->
<section class="mx-auto max-w-5xl px-5 py-20 sm:px-8" aria-label={WORK.heading}>
	<WorkCard level="h2" speed={data.scores?.lintech?.mobile} />
	<p class="mt-12">
		<a
			href={resolve('/services')}
			class="inline-flex min-h-11 items-center font-semibold underline decoration-accent-edge decoration-2 underline-offset-4 hover:text-accent-text"
		>
			{WORK.services}
		</a>
	</p>
</section>

<ClosingPanel>
	<h2 class="max-w-2xl text-3xl font-bold tracking-tight text-balance sm:text-4xl">
		{CONTACT_HEADING}
	</h2>
	<p class="mt-5 max-w-2xl text-lg leading-relaxed text-muted">{CONTACT_BODY}</p>
	<div class="mt-8 {buttonStack}">
		<!-- Threads leads: most clients first meet us there. Email is for whoever prefers it. -->
		<a href={THREADS_URL} rel="external" class={primaryButton}>Message us on Threads</a>
		<a href="mailto:{EMAIL}" class={secondaryButton}>{EMAIL}</a>
	</div>
	<p class="mt-6 max-w-xl leading-relaxed text-muted">{CONTACT_HINT}</p>
</ClosingPanel>
