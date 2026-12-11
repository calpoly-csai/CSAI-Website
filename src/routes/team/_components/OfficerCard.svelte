<script>
	export let image = '';
	export let name = '';
	export let title = '';
</script>

<li
	class="relative m-5 grid w-[400px] grid-cols-[auto_1fr] overflow-hidden rounded-[7px] bg-white shadow-[0_0_10px_rgba(0,0,0,0.1)]"
>
	<img
		class="h-[150px] w-[150px] object-cover object-center max-[735px]:w-[125px]"
		src={image}
		alt={name}
	/>
	<div class="self-center justify-self-center p-5">
		<h3 class="mb-[3px] text-[20px] font-bold">{name}</h3>
		<p class="m-0 text-[15px] font-normal">{title}</p>
	</div>
</li>
