<script lang="ts">
	import { CHECK } from '#lib/content.js';
	import { HOST } from './stream.js';
</script>

<!-- The wait: prerendered once, then sent ahead of every check by /check/result, with the address
     put in. The check's lines arrive after the stream marker, as this section's last children,
     and CSS shows the newest (app.css). -->
<div class="check-wait-outer px-3 pb-20 sm:px-5 sm:pb-28">
	<section
		class="check-wait band mx-auto grid max-w-6xl gap-x-14 rounded-3xl px-6 py-14 sm:px-10 sm:py-20 lg:grid-cols-[auto_minmax(0,1fr)] lg:px-16"
	>
		<h1
			class="row-start-2 text-3xl leading-tight font-bold tracking-tight [overflow-wrap:anywhere] sm:text-5xl lg:col-start-2 lg:row-start-1"
		>
			{CHECK.wait.heading(HOST)}
		</h1>
		<p
			class="row-start-3 mt-4 max-w-xl text-lg leading-relaxed text-muted lg:col-start-2 lg:row-start-2"
		>
			{CHECK.wait.note}
		</p>
		<!-- A phone, and the page appearing on it piece by piece. Drawn, so it says nothing. -->
		<div
			aria-hidden="true"
			class="row-start-1 mb-10 flex justify-center lg:col-start-1 lg:row-span-4 lg:mb-0 lg:items-center"
		>
			<div
				class="check-phone flex h-56 w-28 flex-col gap-2 rounded-[1.6rem] border-2 border-control-border bg-surface p-3 pt-5 sm:h-72 sm:w-36"
			>
				<div class="h-2 w-10 rounded-full bg-control-border"></div>
				<div class="mt-1 h-16 rounded-lg bg-border sm:h-24"></div>
				<div class="h-1.5 rounded-full bg-control-border/70"></div>
				<div class="h-1.5 w-4/5 rounded-full bg-control-border/70"></div>
				<div class="h-1.5 w-3/5 rounded-full bg-control-border/70"></div>
				<div class="mt-auto h-6 w-16 rounded-full border-2 border-control-border"></div>
			</div>
		</div>
		<div class="row-start-5 mt-10 max-w-xl lg:col-start-2 lg:row-start-4">
			<h2 class="text-sm font-semibold text-muted">{CHECK.wait.factsHeading}</h2>
			<ul class="check-facts mt-3 grid text-lg leading-relaxed">
				{#each CHECK.wait.facts as fact (fact)}
					<li>{fact}</li>
				{/each}
			</ul>
		</div>
		<template id="check-stream"></template>
	</section>
</div>
