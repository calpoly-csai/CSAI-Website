<!-- TODO: responsive -->
<script>
	import { cartItems } from '$lib/merch/stores/cartStore';
	$: items = $cartItems;
	$: subtotal = items.reduce((acc, item) => acc + item.price * item.quantity, 0);
</script>

<!-- payment section + submit button for final checkout page -->

<div>
	<span>PAYMENT</span>
	<div class="grid max-w-[500px] grid-cols-[10fr_1fr] gap-[5px] p-0">
		<span class="text-[12px] font-semibold text-[#1a1818]">Subtotal:</span>
		<span class="text-[13px] font-semibold text-[#203c89]">${subtotal.toFixed(2)}</span>
		<!-- {#if discountApplied}
			<span>Discount:</span>
			<span>-$5.00</span>
		{/if} -->
	</div>
</div>
