<!-- individual product card for product display grid -->
<script>
	export let product;
</script>

<div class="p-[10px] text-center hover:scale-110 hover:border-black">
	<a class="text-inherit no-underline" href={`/merch-portal/products/${product.id}`}>
		<div class="relative w-full overflow-hidden bg-white pt-[100%]">
			<img
				class="absolute left-1/2 top-1/2 mb-2 h-auto max-h-full max-w-full w-full -translate-x-1/2 -translate-y-1/2 object-contain"
				src={product.images[0]}
				alt={product.name}
			/>
		</div>
		<h2 class="m-0 text-[21px]">{product.name}</h2>
		<p>${product.price}</p>
	</a>
</div>
