<script lang="ts">
	export let rows = 7;
	export let columns = 12;
	export let margin = 12;
	export let size = 5;
	export let color = 'var(--color-background-mid)';
	let dotList = Array(rows * columns);
</script>

<div
	class="grid grid-rows-[repeat(var(--rows),min-content)] grid-cols-[repeat(var(--columns),min-content)]"
	aria-hidden="true"
	style="--columns:{columns};--rows:{rows};--size:{size}px;--margin:{margin}px; --color:{color}"
>
	{#each dotList as _}
		<div class="m-[var(--margin)] h-[var(--size)] w-[var(--size)] rounded-full bg-[var(--color)]" />
	{/each}
</div>
