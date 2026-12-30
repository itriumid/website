<script lang="ts">
	// The code sample, colored the way the theme colors TypeScript. Kept as data rather than
	// markup, so formatting the file can't change the whitespace inside the <pre>.
	type Kind = 'plain' | 'comment' | 'keyword' | 'string' | 'number' | 'type' | 'function' | 'mark';
	const kinds: Record<Kind, string> = {
		plain: '',
		comment: 'text-muted italic',
		keyword: 'text-code-pink',
		string: 'text-code-sage',
		number: 'text-code-sand',
		type: 'text-code-teal',
		function: 'text-code-blue',
		mark: 'text-code-punctuation'
	};
	const sample: [Kind, string][][] = [
		[['comment', '// Pink means something: one accent, used on purpose']],
		[
			['keyword', 'import'],
			['mark', ' { '],
			['plain', 'contrast'],
			['mark', ' } '],
			['keyword', 'from'],
			['string', ' "./color"'],
			['mark', ';']
		],
		[],
		[
			['keyword', 'const'],
			['plain', ' accent '],
			['mark', '= '],
			['string', '"#febfca"'],
			['mark', ';']
		],
		[
			['keyword', 'const'],
			['plain', ' minimumContrast '],
			['mark', '= '],
			['number', '4.5'],
			['mark', ';']
		],
		[],
		[
			['keyword', 'interface'],
			['type', ' Tab'],
			['mark', ' {']
		],
		[
			['plain', '  title'],
			['mark', ': '],
			['type', 'string'],
			['mark', ';']
		],
		[
			['plain', '  active'],
			['mark', ': '],
			['type', 'boolean'],
			['mark', ';']
		],
		[['mark', '}']],
		[],
		[
			['keyword', 'export function'],
			['function', ' edgeColor'],
			['mark', '('],
			['plain', 'tab'],
			['mark', ': '],
			['type', 'Tab'],
			['mark', '): '],
			['type', 'string'],
			['mark', ' | '],
			['type', 'null'],
			['mark', ' {']
		],
		[
			['keyword', '  return'],
			['plain', ' tab'],
			['mark', '.'],
			['plain', 'active '],
			['mark', '? '],
			['plain', 'accent '],
			['mark', ': '],
			['number', 'null'],
			['mark', ';']
		],
		[['mark', '}']],
		[],
		[
			['keyword', 'export function'],
			['function', ' readable'],
			['mark', '('],
			['plain', 'text'],
			['mark', ': '],
			['type', 'string'],
			['mark', ', '],
			['plain', 'surface'],
			['mark', ': '],
			['type', 'string'],
			['mark', '): '],
			['type', 'boolean'],
			['mark', ' {']
		],
		[
			['keyword', '  return'],
			['function', ' contrast'],
			['mark', '('],
			['plain', 'text'],
			['mark', ', '],
			['plain', 'surface'],
			['mark', ') >= '],
			['plain', 'minimumContrast'],
			['mark', ';']
		],
		[['mark', '}']]
	];

	// Ends each line of the sample, so copying it keeps the line breaks.
	const newline = '\n';

	interface Props {
		/** The one behind is only a picture: the same file, in the other theme. */
		behind?: boolean;
		class?: string;
	}

	const { behind = false, class: className = '' }: Props = $props();
</script>

<!-- An editor window in the theme: the active tab carries the pink line, as it does in the editor.
     Real text, so it follows the visitor's light or dark setting like the rest of the page. -->
<div class="overflow-hidden rounded-2xl bg-bg shadow-xl shadow-black/30 {className}">
	<div
		class="flex border-b border-border text-sm sm:text-base {behind ? '' : 'xl:pl-10'}"
		aria-hidden="true"
	>
		<span class="border-t-2 border-r border-t-accent-edge border-r-border px-4 py-2.5">
			palette.ts
		</span>
		<span class="border-t-2 border-r border-t-transparent border-r-border px-4 py-2.5 text-muted">
			README.md
		</span>
	</div>
	<!-- The one behind shows only its edge on narrow screens, too little for a line of code. -->
	<pre
		class="px-5 py-5 font-mono text-sm leading-relaxed {behind
			? 'invisible overflow-hidden xl:visible'
			: 'overflow-x-auto xl:pl-14 min-[90rem]:text-[0.9375rem] min-[90rem]:leading-relaxed xl:min-[90rem]:pl-16'}"><code
			>{#each sample as line, index (index)}{#each line as [kind, text], part (part)}<span
						class={kinds[kind]}>{text}</span
					>{/each}{newline}{/each}</code
		></pre>
</div>
