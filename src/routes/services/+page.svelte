<script lang="ts">
	import { measured, shows } from '#lib/scores.js';
	import { resolve } from '$app/paths';
	import ClosingPanel from '#lib/ClosingPanel.svelte';
	import PageHero from '#lib/PageHero.svelte';
	import Seo from '#lib/Seo.svelte';
	import { buttonStack, primaryButton, secondaryButton, sectionHeading } from '#lib/styles.js';
	import {
		CONTACT_BODY,
		CONTACT_HEADING,
		CONTACT_HINT,
		EMAIL,
		PRICING,
		SCORES,
		THREADS_URL
	} from '#lib/content.js';

	// The price columns' width, shared by the column heads and every row so the prices line up.
	const row = 'grid grid-cols-2 gap-x-8 gap-y-2 md:grid-cols-[1fr_11rem_11rem] md:gap-y-3';
	const { columns } = PRICING;

	const { data } = $props();
	// itrium.id's own phone measurement, under the claim that our sites are quick on a phone.
	const site = $derived(data.scores?.itrium?.mobile);
	const proof = $derived(
		site ? SCORES.services(shows(site), measured(site.measuredAt, new Date(data.now)).when) : ''
	);
</script>

<Seo title={PRICING.title} description={PRICING.description} path="/services" />

<PageHero title={PRICING.heading} tagline={PRICING.tagline} introduction={PRICING.introduction}>
	<p class="mt-5 max-w-2xl font-medium">{PRICING.currencies}</p>
</PageHero>

<!-- One ruled list, like a printed price list: rupiah and dollars side by side. On phones the
     column heads go, and Rp and US$ say which is which; screen readers hear each price's column. -->
<section class="mx-auto max-w-5xl px-5 pt-4 pb-20 sm:px-8 md:pt-16" aria-label={PRICING.heading}>
	<div
		class="{row} hidden border-b border-text pb-3 text-sm font-semibold text-muted md:grid"
		aria-hidden="true"
	>
		<span>{columns.name}</span>
		<span class="text-right">{columns.idr}</span>
		<span class="text-right">{columns.usd}</span>
	</div>

	{#each PRICING.groups as group (group.heading)}
		<h2
			class="mt-14 text-2xl font-semibold tracking-tight first-of-type:mt-0 md:first-of-type:mt-8"
		>
			{group.heading}
		</h2>
		<ul class="md:mt-2">
			{#each group.items as item (item.name)}
				<li class="{row} items-baseline border-b border-border py-5 first:pt-3 md:first:pt-5">
					<div class="col-span-2 md:col-span-1">
						<h3 class="text-lg font-semibold sm:text-xl">{item.name}</h3>
						<p class="mt-1 max-w-xl leading-relaxed text-muted">{item.body}</p>
					</div>
					{#if 'ask' in item.price}
						<p class="col-span-2 font-semibold text-muted md:text-right">{item.price.ask}</p>
					{:else}
						{@const price = item.price}
						{#each [{ label: columns.idr, amount: price.idr }, { label: columns.usd, amount: price.usd }] as cell, index (cell.label)}
							<!-- Dollars sit right on phones too, wherever the row's last line is. -->
							<p class={index === 1 ? 'text-right' : 'md:text-right'}>
								<span class="sr-only">{cell.label}</span>
								<span>
									<span class="text-sm text-muted md:block">{PRICING.from}</span>
									<span class="text-lg font-bold tabular-nums md:text-xl">{cell.amount}</span>
									{#if 'per' in price}
										<span class="hidden text-sm text-muted md:block">{price.per}</span>
									{/if}
								</span>
							</p>
						{/each}
						<!-- On phones there's no room for "a month" beside both prices: said once, for both. -->
						{#if 'per' in price}
							<p class="col-span-2 -mt-1 text-right text-sm text-muted md:hidden">{price.per}</p>
						{/if}
					{/if}
				</li>
			{/each}
		</ul>
	{/each}

	<p class="mt-8 max-w-2xl leading-relaxed text-muted">{PRICING.changes}</p>
	<p class="mt-6">
		<a
			href={THREADS_URL}
			rel="external"
			class="inline-flex min-h-11 items-center font-semibold underline decoration-accent-edge decoration-2 underline-offset-4 hover:text-accent-text"
		>
			{PRICING.onward}
		</a>
	</p>
</section>

<!-- What happens between the first message and the finished site, before what it runs on. -->
<section class="border-t border-border">
	<div class="mx-auto max-w-5xl px-5 py-20 sm:px-8">
		<h2 class={sectionHeading}>{PRICING.process.heading}</h2>
		<ol class="mt-8 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
			{#each PRICING.process.steps as step, index (step.title)}
				<li>
					<p class="text-3xl font-bold text-accent-text tabular-nums" aria-hidden="true">
						{String(index + 1).padStart(2, '0')}
					</p>
					<h3 class="mt-3 font-semibold">{step.title}</h3>
					<p class="mt-2 leading-relaxed text-muted">{step.body}</p>
				</li>
			{/each}
		</ol>
	</div>
</section>

<!-- Hosting isn't a price: it's how we build, so it gets its own section, after the list. -->
<section class="border-t border-border">
	<div class="mx-auto grid max-w-5xl gap-x-12 gap-y-6 px-5 py-20 sm:px-8 md:grid-cols-2">
		<h2 class="{sectionHeading} md:col-span-2">{PRICING.hosting.heading}</h2>
		<p class="text-lg leading-relaxed text-muted">{PRICING.hosting.body}</p>
		<div>
			<p class="text-lg leading-relaxed text-muted">{PRICING.hosting.handover}</p>
			<p class="mt-4 text-sm leading-relaxed text-muted">{PRICING.hosting.note}</p>
		</div>
	</div>
</section>

<section class="border-t border-border">
	<div class="mx-auto max-w-5xl px-5 py-20 sm:px-8">
		<h2 class={sectionHeading}>{PRICING.every.heading}</h2>
		<p class="mt-4 max-w-2xl leading-relaxed text-muted">{PRICING.every.note}</p>
		<ul class="mt-10 grid gap-x-12 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
			{#each PRICING.every.items as feature (feature.title)}
				<li>
					<h3 class="font-semibold">{feature.title}</h3>
					<p class="mt-2 leading-relaxed text-muted">{feature.body}</p>
					{#if 'proof' in feature && site}
						<p class="mt-2 text-sm leading-relaxed text-muted tabular-nums">
							{proof}
						</p>
					{/if}
				</li>
			{/each}
		</ul>
	</div>
</section>

<!-- What moves a price, beside what's paid to others: the two things an estimate leaves out. -->
<section class="border-t border-border">
	<div class="mx-auto grid max-w-5xl gap-x-12 gap-y-14 px-5 py-20 sm:px-8 md:grid-cols-2">
		{#each [PRICING.more, PRICING.separately] as list (list.heading)}
			<div>
				<h2 class="text-2xl font-semibold tracking-tight">{list.heading}</h2>
				<ul class="mt-6 border-t border-border">
					{#each list.items as line (line)}
						<li class="border-b border-border py-3 leading-relaxed text-muted">{line}</li>
					{/each}
				</ul>
			</div>
		{/each}
	</div>
</section>

<!-- The free check, for anyone with a site already: the way to see what we mean by quality. -->
<section class="border-t border-border">
	<div class="mx-auto max-w-5xl px-5 py-20 sm:px-8">
		<h2 class="max-w-2xl {sectionHeading}">{PRICING.check.heading}</h2>
		<p class="mt-5 max-w-2xl text-lg leading-relaxed text-muted">{PRICING.check.body}</p>
		<p class="mt-8">
			<a href={resolve('/check')} class={secondaryButton}>{PRICING.check.action}</a>
		</p>
	</div>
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
