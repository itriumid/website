<script lang="ts">
	import type { Snippet } from 'svelte';
	import { resolve } from '$app/paths';
	import { CHECK } from '#lib/content.js';
	import { primaryButton, secondaryButton } from '#lib/styles.js';

	interface Props {
		/** The address checked, when there is one: the button then checks it again. */
		value?: string;
		/** Lines under the field, such as when Google measured it. */
		children?: Snippet;
		/** Pink when checking is the page's main action; plain beside a result, whose is Ask us. */
		primary?: boolean;
	}

	const { value = '', children, primary = true }: Props = $props();
</script>

<!-- The checker's one control, the same before a check and after one. A plain form: it posts to
     /check/result, which answers with the wait screen and then the result. -->
<form method="post" action={resolve('/check/result')}>
	<label for="check-address" class="text-sm font-semibold">{CHECK.field}</label>
	<div class="mt-2 flex flex-col gap-3 sm:flex-row">
		<input
			id="check-address"
			name="address"
			type="text"
			inputmode="url"
			autocomplete="url"
			autocapitalize="none"
			spellcheck="false"
			required
			maxlength="2000"
			{value}
			placeholder={CHECK.placeholder}
			class="min-h-12 min-w-0 flex-1 rounded-full border border-control-border bg-surface px-5 text-base placeholder:text-muted"
		/>
		<button
			type="submit"
			class="{primary ? primaryButton : secondaryButton} min-h-12 justify-center px-8"
		>
			{value ? CHECK.again : CHECK.submit}
		</button>
	</div>
	{@render children?.()}
</form>
