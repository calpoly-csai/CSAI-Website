<!-- checkout page  -->
<script>
	import CartItem from './CartItem.svelte';
	import {
		cartItems,
		removeFromCart,
		increaseQuantity,
		decreaseQuantity
	} from '$lib/merch/stores/cartStore';
	import { goto } from '$app/navigation';

	function goToForm() {
		goto('/merch-portal/form');
	}

	// subscribing to the cart store
	$: items = $cartItems;
	$: totalPrice = items.reduce((acc, item) => acc + item.price * item.quantity, 0).toFixed(2);
	$: totalItems = items.reduce((acc, item) => acc + item.quantity, 0);
</script>

<div
	class="grid grid-cols-2 gap-10 pb-[220px] pl-[220px] max-[1024px]:grid-cols-1 max-[1024px]:place-items-center max-[1024px]:gap-[30px] max-[1024px]:px-[30px] max-[1024px]:pt-0 max-[1024px]:pb-0 max-[767px]:gap-[30px] max-[767px]:px-[30px] max-[767px]:pt-0 max-[767px]:pb-0 min-[768px]:max-[1024px]:min-h-[80vh]"
>
	<div
		class="flex max-h-[800px] max-w-[500px] flex-col max-[767px]:m-0 max-[767px]:max-h-[350px] max-[767px]:p-0 max-[1024px]:max-h-[650px]"
	>
		<div>
			<h3 class="max-[767px]:text-[22px]">CONFIRM YOUR ORDER</h3>
			<div class="flex flex-row justify-between">
				<h5 class="font-light">PRODUCT</h5>
				<h5 class="font-light">TOTAL</h5>
			</div>
			<div class="mb-5 mt-0 h-px w-full bg-[#ccc] p-0" />
		</div>
		<div class="flex-grow overflow-y-auto pr-[10px]">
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
	</div>
	<div class="mt-10 max-[1024px]:mb-0 max-[1024px]:mt-0 max-[767px]:mb-10">
		<div
			class="flex max-w-[400px] flex-col rounded-[20px] bg-[#ededec] p-16 max-[767px]:p-[35px] max-[1024px]:mb-0 max-[1024px]:w-full max-[1024px]:max-w-[500px]"
		>
			<h4>ORDER SUMMARY</h4>
			<div class="flex justify-between border-b border-[rgba(2,8,38,0.08)] text-[rgb(94,94,121)]">
				{totalItems} items
			</div>
			<div class="flex flex-row justify-between">
				<p>SUBTOTAL</p>
				<p><strong>${totalPrice}</strong></p>
			</div>

			<!-- <div class="member-info">
				<h5>ARE YOU A CSAI DONOR?</h5>
				<p>
					Dont forget that if you make a donation of $5 or more, you qualify for donor benefits,
					including $5 off one merch order!
				</p>
			</div> -->
		</div>
		<div>
			<button
				class="mt-[50px] h-[60px] w-[400px] rounded-[30px] bg-[#282e57] text-center max-[767px]:w-full max-[1024px]:mb-10 max-[1024px]:w-full max-[1024px]:max-w-[500px]"
				on:click={goToForm}
			>
				Checkout
			</button>
		</div>
	</div>
</div>
