<script lang="ts">
	import { CONTACT, EMAIL, INSTAGRAM_URL, THREADS_URL } from '#lib/content.js';
	import { primaryButton } from '#lib/styles.js';

	const link =
		'underline decoration-accent-edge decoration-1 underline-offset-4 transition-colors hover:text-text';
</script>

<!-- Email leads wherever contact appears: one place to write at length, with a screenshot or a link.
     A direct message is offered quietly under it, for whoever lives on Instagram or Threads. The
     address is plain text too, selected whole with one click, for anyone who'd rather copy it. -->
<div>
	<p class="flex flex-wrap items-center gap-x-5 gap-y-3">
		<a href="mailto:{EMAIL}" class={primaryButton}>{CONTACT.email}</a>
		<span class="font-medium select-all">{EMAIL}</span>
	</p>
	<p class="mt-4 text-sm text-muted">
		{CONTACT.dm.before}<a href={INSTAGRAM_URL} rel="external" class={link}>Instagram</a>{CONTACT.dm
			.and}<a href={THREADS_URL} rel="external" class={link}>Threads</a>{CONTACT.dm.after}
	</p>
</div>
