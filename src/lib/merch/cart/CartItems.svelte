<!-- displays the items in cart  in final checkout page (which has no + - delete)-->
<script lang="ts">
	import {
		cartItems,
		removeFromCart,
		increaseQuantity,
		decreaseQuantity
	} from '$lib/merch/stores/cartStore';
	import CartItem from './CartItem.svelte';

	// subscribing to the cart store
	$: items = $cartItems;
</script>

<div class="flex h-full flex-grow origin-top-left scale-[0.9] flex-col">
	<div>
		<h3>YOUR CART</h3>
		<div class="mx-6 flex flex-row justify-between">
			<h5 class="mb-0 font-light">PRODUCT</h5>
			<h5 class="mb-0 font-light">TOTAL</h5>
		</div>
		<div class="my-[15px] h-px w-full bg-[#ccc]" />
	</div>
	<div
		class="flex-grow overflow-y-auto pr-[10px] [&_.total-price]:ml-[180px] min-[200px]:max-[429px]:[&_.total-price]:ml-[70px] min-[430px]:[&_.total-price]:ml-[140px]"
	>
		{#if items.length > 0}
			{#each items as item (item.id + '-' + item.size)}
				<div class="mb-[30px]">
					<CartItem {item} {increaseQuantity} {decreaseQuantity} {removeFromCart} readOnly={true} />
				</div>
			{/each}
		{:else}
			<p>Your cart is empty</p>
		{/if}
	</div>
</div>
