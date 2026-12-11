<script lang="ts">
	import InvolvementForm from './InvolvementForm.svelte';
	type FormType = 'speaker' | 'member' | 'partner';
	const choices: { title: string; formType: FormType }[] = [
		{ title: 'Host a Workshop', formType: 'speaker' },
		{ title: 'Become a Member', formType: 'member' },
		{ title: 'Partner with Us', formType: 'partner' }
	];
	let formIndex = 1;
	$: activeFormInfo = choices[formIndex];
</script>

<section
	class="relative min-h-screen w-full overflow-x-hidden bg-background-dark px-[50px] py-[100px] pb-[130px] text-center text-white max-[735px]:px-[25px] max-[735px]:py-[75px] [@media(min-height:1400px)]:[min-height:auto]"
	id="get-involved"
>
	<header class="mt-[50px]">
		<h2 class="m-0 max-[735px]:text-left">Get Involved</h2>
		<h3 class="font-normal max-[735px]:text-left">There are many ways to participate</h3>
	</header>
	<div class="mx-auto max-w-[700px]">
		<nav class="relative my-10 flex w-full justify-around overflow-hidden rounded-[10px] bg-white">
			<div
				class="absolute left-0 top-0 z-0 h-full bg-primary-variant transition-transform duration-300"
				style="transform: translateX({formIndex * 100}%); width: {(1 / choices.length) * 100}%;"
			/>
			{#each choices as { title }, i}
				<button
					class="z-[1] w-full py-4 text-text-dark bg-transparent duration-300"
					on:click={() => (formIndex = i)}
					style="color: {i === formIndex ? `white` : `initial`};">{title}</button
				>
			{/each}
		</nav>

		<article>
			<InvolvementForm formType={activeFormInfo.formType} />
		</article>
	</div>
</section>
