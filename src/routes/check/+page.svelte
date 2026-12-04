<script lang="ts">
	import AddressBar from '#lib/check/AddressBar.svelte';
	import PageHero from '#lib/PageHero.svelte';
	import Seo from '#lib/Seo.svelte';
	import { sectionHeading } from '#lib/styles.js';
	import { CHECK } from '#lib/content.js';

	const { why } = CHECK;
</script>

<Seo title={CHECK.title} description={CHECK.description} path="/check" />

<PageHero title={CHECK.heading} tagline={CHECK.tagline} introduction={CHECK.introduction}>
	<div class="mt-10 max-w-3xl">
		<AddressBar>
			<p class="mt-3 text-sm leading-relaxed text-muted">{CHECK.kept}</p>
		</AddressBar>
	</div>
</PageHero>

<!-- The case for the numbers, in one place: every score on the site links here. A ruled list,
     like the price list: what each score stands for on the left, why it matters on the right. -->
<section id="why" class="mx-auto max-w-5xl scroll-mt-8 px-5 pt-20 pb-24 sm:px-8 sm:pt-28">
	<h2 class={sectionHeading}>{why.heading}</h2>
	<p class="mt-5 max-w-2xl text-lg leading-relaxed text-muted">{why.introduction}</p>
	<dl class="mt-12 border-t border-text">
		{#each why.reasons as reason (reason.heading)}
			<div class="grid gap-2 border-b border-border py-6 md:grid-cols-[18rem_1fr] md:gap-10">
				<dt class="text-lg font-semibold">{reason.heading}</dt>
				<dd class="max-w-2xl leading-relaxed text-muted">{reason.body}</dd>
			</div>
		{/each}
	</dl>
</section>
