<!-- ui for a single item in the cart -->
<script lang="ts">
	export let item;
	export let increaseQuantity;
	export let decreaseQuantity;
	export let removeFromCart;
	export let readOnly = false; //used for form page where increase/decrease quantity is disabled
	import { PlusIcon, MinusIcon, TrashIcon } from 'svelte-feather-icons';

	// calculate total price for the specific item
	$: specificItemTotalPrice = (item.price * item.quantity).toFixed(2);
</script>

<div class="flex max-[550px]:max-w-[49px] items-start">
	<img
		src={item.images[0]}
		alt={item.name}
		class="mr-3 h-20 w-20 rounded-lg object-cover max-[550px]:mb-[10px] max-[550px]:h-[50px] max-[550px]:w-[50px]"
	/>
	<div class="flex flex-col max-[550px]:w-full">
		<p class="m-0 text-[17px] font-medium max-[550px]:text-[16px]">{item.name}</p>
		<p class="m-0 text-[14px] text-[#333] max-[550px]:text-[12px]">${item.price.toFixed(2)}</p>
		<p class="m-0 text-[14px] text-[#333] max-[550px]:text-[12px]">SIZE: {item.size}</p>
		<!-- quantity controls and delete button -->
		{#if !readOnly}
			<div
				class="mt-[10px] flex w-full max-w-[200px] items-center justify-between max-[550px]:justify-start"
			>
				<button
					class="border-0 bg-transparent text-[#333] hover:text-[#aabdcc] max-[550px]:p-5"
					on:click={() => decreaseQuantity(item.id, item.size)}
				>
					<MinusIcon size="15" />
				</button>
				<span class="mx-[10px] text-[18px] font-normal">{item.quantity}</span>
				<button
					class="border-0 bg-transparent text-[#333] hover:text-[#aabdcc] max-[550px]:p-5"
					on:click={() => increaseQuantity(item.id, item.size)}
				>
					<PlusIcon size="15" />
				</button>
				<button
					class="border-0 bg-transparent text-[#333] hover:text-[#ce4444] max-[550px]:p-5"
					on:click={() => removeFromCart(item.id, item.size)}
				>
					<TrashIcon size="15" />
				</button>
			</div>
		{:else}
			<p>Quantity: {item.quantity}</p>
		{/if}
	</div>
	<div>
		<p
			class="total-price ml-[120px] m-0 text-[14px] text-[#333] max-[550px]:mt-[10px] max-[550px]:ml-[90px] max-[550px]:text-[12px]"
		>
			${specificItemTotalPrice}
		</p>
	</div>
</div>
