<script lang="ts">
	import { dayAndMonth, measured, shows, toolScore } from '#lib/scores.js';
	import { resolve } from '$app/paths';
	import Arrow from '#lib/Arrow.svelte';
	import ClosingPanel from '#lib/ClosingPanel.svelte';
	import Screenshot from '#lib/Screenshot.svelte';
	import Seo from '#lib/Seo.svelte';
	import amberDark from '#lib/screenshots/amber-dark.webp?w=400;800;1200;1440&enhanced';
	import amberLight from '#lib/screenshots/amber-light.webp?w=400;800;1200;1440&enhanced';
	import lintechDrajat from '#lib/screenshots/lintech-drajat-light.webp?w=400;800;1200;1440&enhanced';
	import lintechFacility from '#lib/screenshots/lintech-facility-light.webp?w=400;800;1200;1440&enhanced';
	import splitBillDark from '#lib/screenshots/split-bill-dark.webp?w=400;800;1200;1440&enhanced';
	import splitBillLight from '#lib/screenshots/split-bill-light.webp?w=400;800;1200;1440&enhanced';
	import { buttonStack, primaryButton, secondaryButton, sectionHeading } from '#lib/styles.js';
	import {
		AMBER,
		BUILT,
		CONTACT_BODY,
		CONTACT_HEADING,
		CONTACT_HINT,
		EMAIL,
		FLINT,
		LINTECH,
		PRICING,
		SCORES,
		THREADS_URL,
		WORK
	} from '#lib/content.js';

	// The price columns' width, shared by the column heads and every row so the prices line up.
	const row = 'grid grid-cols-2 gap-x-4 md:grid-cols-[minmax(0,1fr)_10rem_8.5rem]';
	const { columns } = PRICING;
	const link =
		'inline-flex min-h-11 items-center gap-2 font-semibold text-accent-text underline decoration-accent-edge decoration-2 underline-offset-4';

	const { data } = $props();
	const now = $derived(new Date(data.now));
	// itrium.id's own phone measurement, under the claim that our sites are quick on a phone.
	const site = $derived(data.scores?.itrium?.mobile);
	const proof = $derived(
		site ? SCORES.services(shows(site), measured(site.measuredAt, now).when) : ''
	);
	const lintech = $derived(data.scores?.lintech?.mobile);
	// The row of the list Lintech's site belongs to, so its entry can say what that kind costs.
	const lintechRow = PRICING.groups
		.flatMap((group) => group.items)
		.find((item) => 'example' in item && item.example === 'lintech');

	// In the order of their pictures: Amber's behind on the left, Flint's in front on the right.
	const tools = [AMBER, FLINT];
	/** A tool's line: how soon it shows on a phone, and when Google said so. */
	const toolLine = (name: string) => {
		const speed = toolScore(data.scores, name);
		return speed ? SCORES.toolDated(shows(speed), measured(speed.measuredAt, now).when) : null;
	};
</script>

<Seo title={PRICING.title} description={PRICING.description} path="/services" />

<!-- The ledger beside the work: the price list on the left, what it has bought on the right, so a
     visitor reads a price and sees one we built in the same glance. Each list row with an example
     links to it. From lg the two sit side by side; below, the list comes first, then the work. -->
<div
	class="mx-auto grid max-w-6xl gap-x-12 gap-y-16 px-5 pt-6 pb-20 sm:px-8 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:items-start lg:px-0"
>
	<section aria-labelledby="prices" class="lg:pl-24">
		<h1 id="prices" class="text-5xl font-bold tracking-tight text-balance sm:text-7xl">
			{PRICING.heading}
		</h1>
		<p class="mt-5 text-2xl leading-snug font-medium text-balance text-accent-text sm:text-3xl">
			{PRICING.tagline}
		</p>
		<p class="mt-5 max-w-xl text-lg leading-relaxed text-muted">{PRICING.introduction}</p>
		<p class="mt-4 max-w-xl font-medium">{PRICING.currencies}</p>
		<div class="mt-8 {buttonStack}">
			<a href={THREADS_URL} rel="external" class={primaryButton}>Message us on Threads</a>
			<a href="mailto:{EMAIL}" class={secondaryButton}>{EMAIL}</a>
		</div>

		<!-- One ruled list, like a printed price list: rupiah and dollars side by side. On phones the
		     column heads go, and Rp and US$ say which is which; screen readers hear each price's column. -->
		<div
			class="{row} mt-12 hidden border-b border-text pb-3 text-sm font-semibold text-muted md:grid"
			aria-hidden="true"
		>
			<span>{columns.name}</span>
			<span class="text-right">{columns.idr}</span>
			<span class="text-right whitespace-nowrap">{columns.usd}</span>
		</div>

		{#each PRICING.groups as group, index (group.heading)}
			<h2
				class="text-xl font-semibold tracking-tight text-balance {index === 0
					? 'mt-12 md:mt-8'
					: 'mt-12'}"
			>
				{group.heading}
			</h2>
			<ul class="mt-1">
				{#each group.items as item (item.name)}
					<li class="{row} items-baseline gap-y-1 border-b border-border py-4">
						<h3 class="col-span-2 text-lg font-semibold md:col-span-1 md:text-base">{item.name}</h3>
						{#if 'ask' in item.price}
							<p class="col-span-2 font-semibold text-muted md:text-right">{item.price.ask}</p>
						{:else}
							{@const price = item.price}
							{#each [{ label: columns.idr, amount: price.idr }, { label: columns.usd, amount: price.usd }] as cell, cellIndex (cell.label)}
								<!-- Dollars sit right on phones too. -->
								<p class="whitespace-nowrap {cellIndex === 1 ? 'text-right' : 'md:text-right'}">
									<span class="sr-only">{cell.label}</span>
									<span class="text-sm text-muted">{PRICING.from}</span>
									<span class="font-bold tabular-nums md:text-lg">{cell.amount}</span>
									{#if 'per' in price}
										<span class="block text-sm text-muted">{price.per}</span>
									{/if}
								</p>
							{/each}
						{/if}
						<p class="col-span-2 max-w-xl leading-relaxed text-muted md:col-span-3">
							{item.body}
						</p>
						{#if 'example' in item && item.example}
							<a href="#{item.example}" class="{link} col-span-2 -my-2 text-sm md:col-span-3">
								{BUILT.rowLink[item.example]}
								<Arrow />
							</a>
						{/if}
					</li>
				{/each}
			</ul>
		{/each}

		<p class="mt-8 max-w-xl leading-relaxed text-muted">{PRICING.changes}</p>
	</section>

	<!-- The work column: client work first, then what we build for ourselves. A new client is one
	     more entry here. Client sites show in their light theme, whatever ours. -->
	<div>
		<section
			id="built"
			aria-labelledby="built-heading"
			class="band scroll-mt-6 rounded-3xl p-6 sm:p-10"
		>
			<h2 id="built-heading" class={sectionHeading}>{BUILT.heading}</h2>

			<article id="lintech" class="mt-10 scroll-mt-6">
				<h3 class="text-xl font-semibold tracking-tight text-balance sm:text-2xl">
					{LINTECH.tagline}
				</h3>
				<p class="mt-2 text-sm font-semibold text-accent-text">{LINTECH.name}</p>
				<p class="mt-3 leading-relaxed text-muted">{LINTECH.summary}</p>
				<!-- Two of its pages, fanned: the facility over the ferry's project page. -->
				<div class="relative mt-8 aspect-[6/5]" aria-hidden="true">
					<div class="absolute top-0 left-0 w-[90%]">
						<Screenshot
							light={lintechFacility}
							sizes="(min-width: 64rem) 28rem, 90vw"
							alt=""
							lazy={false}
							class="rounded-xl border border-border shadow-2xl shadow-black/25"
						/>
					</div>
					<div class="absolute right-0 bottom-0 w-[68%]">
						<Screenshot
							light={lintechDrajat}
							sizes="(min-width: 64rem) 21rem, 68vw"
							alt=""
							lazy={false}
							class="rounded-xl border border-border shadow-2xl shadow-black/30"
						/>
					</div>
				</div>
				{#if lintechRow && !('ask' in lintechRow.price)}
					<p class="mt-8 font-medium">
						{BUILT.kind(lintechRow.name, lintechRow.price.idr, lintechRow.price.usd)}
					</p>
				{/if}
				{#if lintech}
					<p class="mt-2 text-sm text-muted tabular-nums">
						{SCORES.chip(lintech.scores.performance, dayAndMonth(lintech.measuredAt))}
					</p>
				{/if}
				<a href={resolve('/work/lintech-shipping')} class="{link} mt-4">
					{WORK.more}
					<Arrow />
				</a>
			</article>

			<div id="ours" class="mt-14 scroll-mt-6 border-t border-border pt-10">
				<h3 class="text-xl font-semibold tracking-tight sm:text-2xl">{BUILT.ours}</h3>
				<p class="mt-2 leading-relaxed text-muted">{BUILT.oursBody}</p>
				<!-- Both tools fanned like the client's pages: Amber's list behind, Flint's bill split in front,
				     a tall crop of the narrow column it runs in. -->
				<div class="relative mt-8 aspect-[6/5]" aria-hidden="true">
					<div
						class="absolute top-0 left-0 w-[88%] overflow-hidden rounded-xl border border-border shadow-2xl shadow-black/25"
					>
						<Screenshot
							light={amberLight}
							dark={amberDark}
							alt=""
							sizes="(min-width: 64rem) 27rem, 88vw"
						/>
					</div>
					<div
						class="absolute right-0 bottom-0 aspect-[3/4] w-[44%] overflow-hidden rounded-xl border border-border shadow-2xl shadow-black/30"
					>
						<Screenshot
							light={splitBillLight}
							dark={splitBillDark}
							alt=""
							sizes="(min-width: 64rem) 22rem, 60vw"
							class="h-full object-cover object-bottom"
						/>
					</div>
				</div>
				<ul class="mt-8 grid gap-x-6 gap-y-8 sm:grid-cols-2">
					{#each tools as tool (tool.name)}
						<li>
							<h4 class="text-lg font-semibold">{tool.name}</h4>
							<p class="mt-1 text-sm leading-relaxed text-muted">{tool.summary}</p>
							{#if toolLine(tool.name)}
								<p class="mt-1 text-sm text-muted tabular-nums">{toolLine(tool.name)}</p>
							{/if}
							<a href={tool.url} rel="external" class="{link} text-sm">
								{tool.label}
								<Arrow />
							</a>
						</li>
					{/each}
				</ul>
				<a href={resolve('/free-stuff')} class="{link} mt-8 text-sm">
					{BUILT.rest}
					<Arrow />
				</a>
			</div>
		</section>

		<!-- What happens between the first message and the finished site, under the work it made. -->
		<section aria-labelledby="process" class="mt-16 sm:px-10 lg:px-10">
			<h2 id="process" class={sectionHeading}>{PRICING.process.heading}</h2>
			<ol class="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-1">
				{#each PRICING.process.steps as step, index (step.title)}
					<li class="grid grid-cols-[3rem_minmax(0,1fr)] gap-x-4">
						<p class="text-3xl font-bold text-accent-text tabular-nums" aria-hidden="true">
							{String(index + 1).padStart(2, '0')}
						</p>
						<div>
							<h3 class="font-semibold">{step.title}</h3>
							<p class="mt-1 leading-relaxed text-muted">{step.body}</p>
						</div>
					</li>
				{/each}
			</ol>
		</section>
	</div>
</div>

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
