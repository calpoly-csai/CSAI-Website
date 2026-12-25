<!-- product display grid -->
<script>
	import ProductCard from './ProductCard.svelte';
	export let products;
</script>

<div
	class="mt-[10px] grid grid-cols-[repeat(3,0.33fr)] gap-[50px] px-[120px] pb-24 font-inter max-[1024px]:grid-cols-2 max-[1024px]:px-[60px] max-[1024px]:pt-5 max-[896px]:grid-cols-1 max-[896px]:px-10 max-[896px]:pb-[106px] max-[896px]:pt-0 min-[1540px]:grid-cols-4 min-[1540px]:gap-[70px] min-[1540px]:px-[200px]"
>
	{#each products as product}
		<ProductCard {product} />
	{/each}
</div>
