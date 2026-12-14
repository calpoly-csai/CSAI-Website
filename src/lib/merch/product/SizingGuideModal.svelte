<!-- sizing guide pop up modal -->
<script>
	let shown = false;
	export function show() {
		shown = true;
		lockScroll();
	}
	export function hide() {
		shown = false;
		unlockScroll();
	}

	// disabling background scroll
	function lockScroll() {
		document.body.style.overflow = 'hidden';
	}

	// enabling background scroll
	function unlockScroll() {
		document.body.style.overflow = '';
	}
</script>

<!-- closes modal if esc key is pressed -->
<svelte:window
	on:keydown={(e) => {
		if (e.code === 'Escape') {
			hide();
		}
	}}
/>
{#if shown}
	<div class="fixed left-0 top-0 z-[200] h-[200vh] w-full overflow-hidden bg-[rgba(0,0,0,0.6)]">
		<div
			class="mx-auto my-[15%] max-h-[500px] max-w-[80vw] overflow-y-auto bg-white p-8 shadow-[0_4px_6px_rgba(0,0,0,0.1)]"
		>
			<span class="float-right cursor-pointer hover:font-bold" on:click={() => hide()}>
				&times;</span
			>
			<slot />
		</div>
	</div>
{/if}
