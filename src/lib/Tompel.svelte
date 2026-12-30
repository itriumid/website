<script lang="ts">
	type Pose = 'sitting' | 'pleased' | 'typing' | 'looking' | 'washing' | 'yawning';

	interface Props {
		pose: Pose;
		/** What he's doing, where he's more than company: he's left out for screen readers without it. */
		label?: string;
		/** His size too, as whole multiples only: [--zoom:3]. Twice his own pixels, without one. */
		class?: string;
	}

	const { pose, label, class: className = '' }: Props = $props();

	const poses: Record<Pose, string> = {
		sitting: '',
		pleased: 'pose-pleased',
		typing: 'pose-typing',
		looking: 'pose-looking',
		washing: 'pose-washing',
		yawning: 'pose-yawning'
	};
</script>

<!-- Tompel, one pose at a time, cut from the picture of all six that Deskmate's own code drew. -->
<span
	class="pose {poses[pose]} {className}"
	role={label ? 'img' : undefined}
	aria-label={label}
	aria-hidden={label ? undefined : 'true'}
></span>
