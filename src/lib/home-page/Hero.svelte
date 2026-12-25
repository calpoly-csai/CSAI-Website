<script>
	import scrollTrackable from '../../modules/scrollTrackable';
	let scrollP = 0;
</script>

<section
	class="relative min-h-screen w-full overflow-x-hidden bg-[radial-gradient(circle_at_top,rgba(41,146,229,0.18),transparent_45%),linear-gradient(180deg,rgba(255,255,255,0.92),rgba(255,255,255,0.82))] px-[50px] py-[100px] max-[735px]:px-[25px] max-[735px]:py-[75px] [@media(min-height:1400px)]:[min-height:auto]"
	id="hero"
	use:scrollTrackable={(progress) => (scrollP = progress)}
>
	<div
		class="fixed left-1/2 top-1/2 flex max-h-full max-w-full -translate-x-1/2 -translate-y-1/2 flex-col items-center"
	>
		<div class="grid h-[210px] w-[210px] place-items-center rounded-full bg-primary-variant">
			<img class="h-[150px]" src="/images/logo-white.png" alt="CSAI Logo" />
		</div>
		<h1 class="mb-0 mt-[15px]" aria-label="CSAI">CS + AI</h1>
		<p class="m-0 p-0 text-center">
			Computer Science and Artificial Intelligence Club <br />Cal Poly San Luis Obispo
		</p>
	</div>
</section>
