<script>
	import DotGrid from '$lib/components/DotGrid.svelte';
	import Card from './Card.svelte';
	import { CloudIcon, MapIcon, MessageCircleIcon } from 'svelte-feather-icons';

	let cards = [
		{
			title: 'Argo',
			description: 'An immersive panoramic tour that guides users around the Cal Poly campus.',
			icon: MapIcon,
			repositoryLink: 'https://github.com/calpoly-csai/virtual-tour-concept'
		},
		{
			title: 'Nimbus',
			description:
				'A voice assistant to help Cal Poly students navigate academics and campus life.',
			icon: CloudIcon,
			repositoryLink: 'https://github.com/calpoly-csai/api'
		},
		{
			title: 'Swanton Chatbot',
			description: 'An interactive chat bot for visitors of the Swanton Pacific Ranch.',
			icon: MessageCircleIcon,
			repositoryLink: 'https://github.com/calpoly-csai/swanton'
		},
		{
			title: 'CS+AI Discord Bot',
			description: 'The goated discord bot of the CS+AI discord server!',
			icon: MessageCircleIcon,
			repositoryLink: 'https://github.com/calpoly-csai/CSAI-Discord-Bot'
		},
		{
			title: 'Pseudocode LLM Project',
			description:
				'A LLM pipeline to mimic reasoning models with non-reasoning models. Red Light, Blue Light: A recreation of the mini-game from Squid Games with computer vision and player tracking.',
			icon: MessageCircleIcon,
			repositoryLink: 'https://github.com/calpoly-csai/RedLight-BlueLight'
		},
		{
			title: 'MealPrepAI',
			description:
				'An AI assistant to make the most out of your fridge and optimize your meal prep.',
			icon: MessageCircleIcon,
			repositoryLink: 'https://github.com/calpoly-csai/MealPrepAI'
		},
		{
			title: 'NoteVision',
			description: 'An AI platform to get the most out of your notes.',
			icon: MessageCircleIcon,
			repositoryLink: 'https://github.com/calpoly-csai/NoteVision'
		}
	];
</script>

<section
	class="relative flex min-h-screen w-full flex-col items-center justify-center overflow-x-hidden bg-background-light px-[50px] py-[100px] max-[735px]:px-[25px] max-[735px]:py-[75px] [@media(min-height:1400px)]:[min-height:auto]"
	id="projects"
>
	<h2 class="mb-[60px] text-center max-[735px]:mb-[40px] max-[735px]:text-left">Projects</h2>
	<img
		class="absolute bottom-0 left-0 w-full"
		src="/images/chart-backdrop.svg"
		aria-hidden="true"
		alt="chart-backdrop"
	/>
	<div class="absolute bottom-0 right-0 p-5">
		<DotGrid rows={4} columns={15} color="white" />
	</div>
	<ul
		class="flex h-min list-none flex-wrap items-stretch justify-center self-center m-0 p-0 max-[735px]:flex-col max-[735px]:items-center"
	>
		{#each cards as card}
			<Card {...card}>
				<svelte:component this={card.icon} slot="icon" />
			</Card>
		{/each}
	</ul>
</section>
