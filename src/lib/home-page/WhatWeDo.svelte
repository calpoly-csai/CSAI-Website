<script lang="ts">
	import { assets } from '$app/paths';
	import { onMount, onDestroy } from 'svelte';
	import { fly } from 'svelte/transition';
	const activities = [
		{
			title: 'Competitions',
			description: 'Team up with fellow members and build models to solve data science problems.',
			icon: assets + '/images/Competitions.svg'
		},

		{
			title: 'Guest Speakers',
			description: 'Network with and learn from industry professionals.',
			icon: assets + '/images/Speakers.svg'
		},
		{
			title: 'Hangouts',
			description:
				'At our core, we are a commmunity. Members meet up weekly to talk about life and de-stress.',
			icon: assets + '/images/Hangouts.svg'
		},
		{
			title: 'Workshops',
			description: 'Learn about and apply new machine learning techniques.',
			icon: assets + '/images/Workshop.svg'
		},
		{
			title: 'Projects',
			description: 'Create software solutions for challenges in the SLO community and beyond.',
			icon: assets + '/images/Projects.svg'
		}
	];
	let activeIndex = 0;
	let activityUpdateInterval: NodeJS.Timer;
	let intervalDuration = 4000;
	let currentActivity: typeof activities[number];
	let activitesList: HTMLUListElement;
	$: {
		currentActivity = activities[activeIndex];
		if (activitesList) {
			let offsetX = (activitesList?.children[activeIndex] as HTMLElement).offsetLeft - 30;
			activitesList?.scrollTo({ left: offsetX, behavior: 'smooth' });
		}
	}

	function resetInterval() {
		clearInterval(activityUpdateInterval);
		activityUpdateInterval = setInterval(() => {
			activeIndex = (activeIndex + 1) % activities.length;
		}, intervalDuration);
	}

	onMount(resetInterval);
	onDestroy(() => clearInterval(activityUpdateInterval));

	function selectActivity(index: number) {
		activeIndex = index;
		resetInterval();
	}
</script>

<section
	class="relative min-h-screen w-full overflow-x-hidden bg-background-light px-[50px] py-[100px] text-center max-[735px]:px-[25px] max-[735px]:py-[75px] [@media(min-height:1400px)]:[min-height:auto]"
	id="what-we-do"
>
	<h2 class="m-0 max-[735px]:text-left">What We Do</h2>
	<ul
		class="mx-auto mb-[30px] mt-0 flex w-min max-w-full list-none flex-nowrap overflow-x-auto p-0"
		bind:this={activitesList}
	>
		{#each activities as activity, i}
			<button
				class="m-[10px] block whitespace-nowrap bg-transparent text-[22px] text-[#b1b1b1] transition-all duration-[400ms]"
				class:text-primary-variant={i === activeIndex}
				class:font-bold={i === activeIndex}
				on:click={() => selectActivity(i)}>{activity.title}</button
			>
		{/each}
	</ul>
	<div class="relative mx-auto mt-[50px] h-[400px] w-[400px] max-w-[90%]">
		{#key currentActivity}
			<div
				class="absolute left-0 top-0 w-full"
				in:fly={{ y: 15, duration: 700, delay: 400 }}
				out:fly={{ y: 15, duration: 300 }}
			>
				<img class="h-[300px] max-w-[80%]" src={currentActivity.icon} alt={currentActivity.title} />
				<p class="mx-auto">{currentActivity.description}</p>
			</div>
		{/key}
	</div>
</section>
