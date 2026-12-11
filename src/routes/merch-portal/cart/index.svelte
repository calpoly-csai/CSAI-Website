<script>
	import Checkout from '$lib/merch/cart/Checkout.svelte';
	import { ArrowLeftIcon } from 'svelte-feather-icons';

	const handleBack = () => {
		window.history.back();
	};
</script>

<div class="mt-[90px]">
	<button
		class="ml-[50px] mt-0 border-0 bg-transparent text-black hover:rounded-full hover:bg-[rgba(107,110,167,0.1)] max-[1020px]:ml-0 max-[1020px]:mb-[30px]"
		on:click={handleBack}
	>
		<ArrowLeftIcon />
	</button>
	<Checkout />
</div>
