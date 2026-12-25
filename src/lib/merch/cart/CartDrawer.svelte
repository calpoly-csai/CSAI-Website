<!-- cart sliding drawer -->
<script lang="ts">
	import { goto } from '$app/navigation';
	import { isDrawerOpen, toggleDrawer } from '$lib/merch/stores/cartDrawerStore';
	import {
		cartItems,
		removeFromCart,
		increaseQuantity,
		decreaseQuantity
	} from '$lib/merch/stores/cartStore';
	import CartItem from './CartItem.svelte';

	// redirects to cart page
	function goToCart() {
		goto('/merch-portal/cart');
	}

	// subscribing to the cart store
	$: items = $cartItems;
	$: totalPrice = items.reduce((acc, item) => acc + item.price * item.quantity, 0).toFixed(2);
</script>

<div
	class="fixed right-0 top-0 z-[100] flex h-full w-[500px] translate-x-full flex-col bg-[#f0f2f5] p-5 shadow-[-4px_0_8px_rgba(0,0,0,0.2)] transition-transform duration-300 ease-in-out max-[520px]:w-4/5"
	class:translate-x-0={$isDrawerOpen}
>
	<div>
		<h3>YOUR CART</h3>
		<div class="flex flex-row justify-between">
			<h5 class="font-light">PRODUCT</h5>
			<h5 class="font-light">TOTAL</h5>
		</div>
		<div class="mb-5 mt-0 h-px w-full bg-[#ccc] p-0" />
	</div>
	<div
		class="flex-grow overflow-y-auto pr-[10px] max-[520px]:mx-auto max-[520px]:w-[290px] max-[520px]:max-w-full max-[520px]:box-border max-[520px]:p-[10px]"
	>
		{#if items.length > 0}
			{#each items as item (item.id + '-' + item.size)}
				<div class="mb-[30px]">
					<CartItem {item} {increaseQuantity} {decreaseQuantity} {removeFromCart} />
				</div>
			{/each}
		{:else}
			<p>Your cart is empty</p>
		{/if}
	</div>

	<div class="relative bottom-0">
		<div class="my-5 h-px w-full bg-[#ccc]" />
		<div class="mx-5 flex items-center justify-between">
			<p class="font-light">TOTAL</p>
			<p class="font-light">{totalPrice}USD</p>
		</div>
		<div>
			<button
				class="ml-0 mt-0 w-[470px] rounded-[30px] bg-[#282e57] text-center hover:text-[#aabdcc] max-[520px]:ml-5 max-[520px]:w-4/5"
				on:click={goToCart}
			>
				Checkout
			</button>
		</div>
	</div>
</div>

{#if $isDrawerOpen}
	<div
		class="fixed left-0 top-0 z-[99] h-screen w-screen bg-[rgba(0,0,0,0.4)]"
		on:click={toggleDrawer}
	/>
{/if}
