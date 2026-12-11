<script lang="ts">
	import DotGrid from '$lib/components/DotGrid.svelte';
	import { mapRange } from '../../modules/utils';
	import scrollTrackable from '../../modules/scrollTrackable';
	let p = 0;
	$: textStyle = `
	opacity: ${mapRange(p, [0, 0.3], [0, 1], true)};
	transform: translateY(${mapRange(p, [0, 0.3], [100, 0], true)}px)
	`;
</script>

<section
	class="relative min-h-screen w-full overflow-x-hidden bg-background-light px-[50px] py-[100px] grid grid-cols-2 grid-rows-[1fr] shadow-[0_0_40px_#00000030] max-[800px]:grid-cols-1 max-[800px]:grid-rows-[1fr_1fr] max-[735px]:px-[25px] max-[735px]:py-[75px] [@media(min-height:1400px)]:[min-height:auto]"
	id="who-we-are"
>
	<div class="absolute right-0 top-0">
		<DotGrid rows={4} />
	</div>
	<div class="absolute bottom-0 left-0">
		<DotGrid rows={4} columns={15} />
	</div>
	<div
		class="z-[5] self-center justify-self-center will-change-transform"
		use:scrollTrackable={(progress) => (p = progress)}
		style={textStyle}
	>
		<h2 class="max-[735px]:text-left">Who We Are</h2>
		<p class="w-[340px]">
			A group of Cal Poly students inspired to use machine learning to solve problems and grow as a
			community. We believe that self driven learning and the pursuit of impactful solutions are the
			best ways to grow as developers and people.
		</p>
	</div>
	<img
		class="z-[5] max-w-[50%] self-center justify-self-center"
		src="/images/data-scientist.svg"
		alt="Data scientist"
	/>
</section>
