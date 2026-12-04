<script lang="ts">
	import { resolve } from '$app/paths';
	import { CHECK, THREADS_URL } from '#lib/content.js';
	import { primaryButton, secondaryButton } from '#lib/styles.js';
	import { day, receipt, verdict, when } from '#lib/verdict.js';
	import type { Result } from '../../../pagespeed/links.js';
	import type { Strategy } from '../../../pagespeed/rules.js';
	import AddressBar from './AddressBar.svelte';

	interface Props {
		result: Result;
		/** itrium.id's own bill on each, from the daily scores; null where there's none. */
		ours: Record<Strategy, string | null>;
		/** The Worker's signature of the result, so a link can be made from it. None on a link. */
		signature?: string;
		/** When a saved result was measured and when its link ends, on the link's own page. */
		saved?: { ends: number };
	}

	const { result, ours, signature, saved }: Props = $props();
	const said = $derived(verdict(result.url, result.mobile, result.desktop));
	// The headline with its one emphasized figure: the seconds people wait on a phone.
	const [before, ...rest] = $derived(said.headline.split(said.emphasis));
	const after = $derived(rest.join(said.emphasis));
	const strategies = $derived([
		{ key: 'mobile' as const, label: CHECK.receipt.phone, summary: result.mobile },
		{ key: 'desktop' as const, label: CHECK.receipt.computer, summary: result.desktop }
	]);
	const { details } = CHECK;
	const scoreNames = ['performance', 'accessibility', 'bestPractices', 'seo'] as const;
	/** Companies listed before the rest fold away. */
	const SHOWN = 10;
</script>

{#snippet company(other: { name: string; category: string | null })}
	<li class="flex items-baseline justify-between gap-4 py-2">
		<span class="font-medium">{other.name}</span>
		{#if other.category}
			<span class="shrink-0 text-right text-sm text-muted">
				{CHECK.categories[other.category] ?? other.category}
			</span>
		{/if}
	</li>
{/snippet}

<!-- A result is a bill for one visit: the verdict in words, and the visit itemized beside it in
     what visitors pay. The class check-final tells the wait screen to step aside (app.css). -->
<div class="check-final check-result">
	<section class="px-3 sm:px-5">
		<div class="band mx-auto max-w-6xl rounded-3xl">
			<div class="mx-auto max-w-5xl px-6 py-8 sm:px-10">
				<AddressBar value={result.url} primary={false}>
					<p class="mt-3 text-sm text-muted">
						{#if saved}
							{CHECK.link.kept(day(result.mobile.measuredAt), day(saved.ends))}
						{:else}
							{CHECK.measured(when(result.mobile.measuredAt))}
						{/if}
					</p>
				</AddressBar>
			</div>
		</div>
	</section>

	<section
		class="mx-auto grid max-w-5xl gap-12 px-5 pt-12 pb-16 sm:px-8 sm:pt-16 lg:grid-cols-[minmax(0,1fr)_26rem] lg:grid-rows-[auto_1fr] lg:gap-x-14 lg:gap-y-10"
	>
		<div>
			<!-- On paper the address bar is gone, so what was checked, and when, is said here. -->
			<p class="mb-4 hidden text-sm print:block">
				{result.url} · {saved
					? CHECK.link.kept(day(result.mobile.measuredAt), day(saved.ends))
					: CHECK.measured(when(result.mobile.measuredAt))}
			</p>
			<h1 class="text-3xl leading-tight font-bold tracking-tight text-balance sm:text-4xl">
				{before}<span
					class="underline decoration-accent-edge decoration-4 underline-offset-[0.2em] [text-decoration-skip-ink:none]"
				>
					{said.emphasis}
				</span>{after}
			</h1>
			<p class="mt-6 max-w-xl text-lg leading-relaxed text-muted">{said.lead}</p>
		</div>

		<!-- On phones the receipt comes between the verdict and these; beside both on wide screens. -->
		<div class="max-lg:order-last lg:col-start-1 lg:row-start-2">
			<div class="check-noprint flex flex-col gap-3 sm:flex-row sm:flex-wrap">
				<!-- Threads leads wherever contact appears: most clients first meet us there. -->
				<a href={THREADS_URL} rel="external" class="{primaryButton} justify-center">
					{CHECK.actions.ask}
				</a>
				{#if signature}
					<form method="post" action={resolve('/check/link')} class="contents">
						<input type="hidden" name="result" value={JSON.stringify(result)} />
						<input type="hidden" name="signature" value={signature} />
						<button type="submit" class="{secondaryButton} justify-center">
							{CHECK.actions.link}
						</button>
					</form>
				{/if}
			</div>
			<div class="check-noprint mt-6 max-w-xl space-y-2 text-sm leading-relaxed text-muted">
				{#if signature}<p>{CHECK.actions.linkNote}</p>{/if}
				<p>{CHECK.actions.print}</p>
			</div>
			<p class="check-noprint mt-6">
				<a
					href={resolve('/check')}
					class="inline-flex min-h-11 items-center font-semibold underline decoration-accent-edge decoration-2 underline-offset-4 hover:text-accent-text"
				>
					{CHECK.another}
				</a>
			</p>
		</div>

		<!-- The receipt: a card of dashed lines, figures right-aligned, a solid rule over the total. -->
		<div
			class="self-start rounded-2xl border border-border bg-surface p-6 sm:p-7 lg:col-start-2 lg:row-span-2 lg:row-start-1"
		>
			<div class="flex flex-wrap items-center justify-between gap-x-4 gap-y-3">
				<h2 class="text-lg font-bold">{CHECK.receipt.heading}</h2>
				<fieldset class="flex rounded-full border border-control-border p-1 text-sm font-semibold">
					<legend class="sr-only">{CHECK.receipt.on}</legend>
					{#each strategies as strategy (strategy.key)}
						<label
							class="inline-flex min-h-11 cursor-pointer items-center rounded-full px-4 transition-colors has-checked:bg-text has-checked:text-bg has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-(--focus)"
						>
							<input
								type="radio"
								name="check-strategy"
								value={strategy.key}
								checked={strategy.key === 'mobile'}
								class="check-tab sr-only"
							/>
							{strategy.label}
						</label>
					{/each}
				</fieldset>
			</div>
			<p class="mt-1 text-sm text-muted">{CHECK.receipt.note}</p>

			{#each strategies as strategy (strategy.key)}
				<div data-strategy={strategy.key}>
					<h3 class="mt-5 hidden font-semibold print:block">{strategy.label}</h3>
					<dl class="mt-4">
						{#each receipt(strategy.summary) as line (line.label)}
							<div
								class="flex items-baseline justify-between gap-6 border-b border-dashed border-control-border/60 py-3 last:border-b-0"
							>
								<dt>{line.label}</dt>
								{#if line.value === null}
									<dd class="shrink-0 text-right text-muted">{CHECK.receipt.unknown}</dd>
								{:else}
									<dd class="shrink-0 text-right font-bold tabular-nums">{line.value}</dd>
								{/if}
							</div>
						{/each}
					</dl>
					<dl class="mt-1 flex items-baseline justify-between gap-6 border-t-2 border-text pt-4">
						<dt class="font-semibold">{CHECK.receipt.total}</dt>
						<dd class="text-2xl font-bold tabular-nums">
							{strategy.summary.scores.performance}<span class="text-base font-semibold text-muted">
								/ 100
							</span>
						</dd>
					</dl>
					{#if ours[strategy.key]}
						<p class="mt-5 text-sm leading-relaxed text-muted">{ours[strategy.key]}</p>
					{/if}
				</div>
			{/each}
			<p class="check-noprint mt-3 text-sm">
				<a
					href="{resolve('/check')}#why"
					class="inline-flex min-h-11 items-center font-semibold underline decoration-accent-edge decoration-2 underline-offset-4 hover:text-accent-text"
				>
					{CHECK.why.link}
				</a>
			</p>
		</div>
	</section>

	<!-- What the receipt's lines are made of, for whoever wants to read on. -->
	<section class="mx-auto max-w-5xl px-5 pb-24 sm:px-8">
		{#each strategies as strategy (strategy.key)}
			{@const summary = strategy.summary}
			<div data-strategy={strategy.key} class="border-t border-border pt-12">
				<h2 class="mb-8 hidden text-xl font-bold print:block">{strategy.label}</h2>
				<div class="grid gap-12 lg:grid-cols-3 lg:gap-10">
					<div>
						<h2 class="text-xl font-bold tracking-tight">{details.scoresHeading}</h2>
						<dl class="mt-5 space-y-5">
							{#each scoreNames as score (score)}
								<div>
									<div class="flex items-baseline justify-between gap-4">
										<dt class="font-semibold">{details.scores[score].name}</dt>
										<dd
											class="font-bold tabular-nums {summary.scores[score] < 50
												? 'text-code-rose'
												: ''}"
										>
											{summary.scores[score]}
										</dd>
									</div>
									<dd class="mt-1 text-sm leading-relaxed text-muted">
										{details.scores[score].means}
									</dd>
								</div>
							{/each}
						</dl>
					</div>

					<div>
						<h2 class="text-xl font-bold tracking-tight">{details.othersHeading}</h2>
						{#if summary.others === null}
							<p class="mt-5 text-muted">{details.othersUnknown}</p>
						{:else if summary.others.length === 0}
							<p class="mt-5 text-muted">{details.othersNone}</p>
						{:else}
							{@const shown = summary.others.slice(0, SHOWN)}
							{@const more = summary.others.slice(SHOWN)}
							<ul class="mt-5 divide-y divide-border">
								{#each shown as other (other.name)}
									{@render company(other)}
								{/each}
							</ul>
							{#if more.length}
								<!-- A long list folds away: a disclosure the browser draws, no script. -->
								<details class="group border-t border-border">
									<summary
										class="inline-flex min-h-11 cursor-pointer items-center font-semibold underline decoration-accent-edge decoration-2 underline-offset-4 hover:text-accent-text print:hidden"
									>
										{details.more(more.length)}
									</summary>
									<ul class="divide-y divide-border">
										{#each more as other (other.name)}
											{@render company(other)}
										{/each}
									</ul>
								</details>
							{/if}
						{/if}
					</div>

					<div>
						<h2 class="text-xl font-bold tracking-tight">{details.problemsHeading}</h2>
						{#if summary.problems === null}
							<p class="mt-5 text-muted">{details.problemsUnknown}</p>
						{:else if summary.problems.length === 0}
							<p class="mt-5 text-muted">{details.problemsNone}</p>
						{:else}
							<ul class="mt-5 divide-y divide-border">
								{#each summary.problems as problem (problem.id)}
									<li class="flex items-baseline justify-between gap-4 py-2">
										<span>{CHECK.problems[problem.id] ?? problem.title ?? problem.id}</span>
										<span class="shrink-0 text-right text-sm font-semibold text-code-rose">
											{details.places(problem.count)}
										</span>
									</li>
								{/each}
							</ul>
						{/if}
					</div>
				</div>
			</div>
		{/each}
	</section>
</div>
