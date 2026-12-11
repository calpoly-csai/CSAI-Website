<script lang="ts">
	import DotGrid from '$lib/components/DotGrid.svelte';
	import { onMount } from 'svelte';
	import OfficerCard from './_components/OfficerCard.svelte';

	interface MemberData {
		login: string;
		id: number;
		node_id: string;
		avatar_url: string;
		html_url: string;
	}

	const officerPath = '/images/officers/';

	// Executive Board
	const executiveBoard = [
		{ name: 'Jason Jelincic', title: 'President', image: 'Jason Jelincic.jpg' },
		{ name: 'Parker Jones', title: 'Director of Meetings', image: 'ParkerJones.jpg' },
		{ name: 'Muzart Tuman', title: 'Director of Projects', image: 'MuzTum_Muzart Tuman.jpeg' },
		{
			name: 'Thomas Spieler',
			title: 'Director of Operations and Finances',
			image: 'ThomasSpieler.jpg'
		},
		{ name: 'Isha Varrier', title: 'Director of External Affairs', image: 'IshaVarrier.png' }
	];

	// Officer Positions by Branch
	const externalAffairsBranch = [
		{ name: 'Weston Patrick', title: 'Outreach Officer', image: 'Weston Patrick.JPEG' },
		{ name: 'Hannah Bratten', title: 'Social Media Lead', image: 'Hannah Bratten.jpeg' },
		{ name: 'Rachana Raju', title: 'Event Coordinator', image: 'RachanaRaju.jpg' }
	];

	const meetingsBranch = [
		{ name: 'Sumedha Kadurthi', title: 'Meeting Lead', image: 'Sumedha Kundurthi.jpg' },
		{ name: 'Jacob Timmer', title: 'Meeting Lead', image: 'JacobSelfPortrait_Jacob Timmer.jpg' },
		{ name: 'Harini Baskar', title: 'Meeting Lead', image: 'HariniBaskar.png' },
		{ name: 'Omar Alim Mohamed', title: 'Meeting Lead', image: 'omar_m.png' }
	];

	const projectsBranch = [
		{
			name: 'Alexios Sideris',
			title: 'Associate Director of Projects',
			image: 'Alexios Sideris.jpg'
		},
		{ name: 'Logan Barker', title: 'Project Lead', image: 'Logan Barker.jpeg' },
		{ name: 'Gus Flusser', title: 'Project Lead', image: 'gus_flusser.png' },
		{ name: 'Pranav Athreya', title: 'Project Lead', image: 'Pranav Athreya.jpeg' },
		{ name: 'Logan Beard', title: 'Project Lead', image: 'Logan Beard.jpg' },
		{ name: 'Ivan Torriani', title: 'Project Lead', image: '1737017852096_Ivan Torriani.jpg' },
		{ name: 'Zach Mattes', title: 'Project Lead', image: 'IMG_4512_Zachary Mattes.jpg' },
		{ name: 'Misha Bandi', title: 'Project Lead', image: 'MishaBandi.jpg' }
	];

	const administrativeBranch = [
		{ name: 'Sharon Liang', title: 'Webmaster', image: 'SharonLiang.jpg' },
		{ name: 'Ammara Amin', title: 'Associate Webmaster', image: 'Ammara Amin.jpg' }
	];

	let members: MemberData[] = [];

	async function getMembers() {
		try {
			let res = await fetch('https://api.github.com/orgs/calpoly-csai/members');
			members = await res.json();
		} catch {
			return;
		}
	}

	onMount(getMembers);
</script>

<svelte:head>
	<title>CSAI Team</title>
	<meta name="theme-color" content="#2992e5" />
	<meta
		name="description"
		content="The CSAI team works on open-source projects and competitions to grow as data scientists."
	/>
</svelte:head>

<article class="min-h-screen w-full bg-background-light">
	<div class="fixed left-0 top-0 h-full w-full">
		<div class="absolute right-0 top-0">
			<DotGrid rows={7} columns={12} />
		</div>

		<div class="absolute bottom-0 left-0">
			<DotGrid rows={5} columns={11} />
		</div>
		<div class="absolute bottom-0 right-0 w-1/2">
			<img class="w-full" src="/images/arcs.svg" alt="arcs" />
		</div>
	</div>
	<section
		class="relative min-h-min w-full overflow-x-hidden px-[60px] pb-[120px] pt-[180px] max-[735px]:px-[30px] max-[735px]:pb-[60px] max-[735px]:pt-[140px]"
	>
		<div class="mx-auto mb-10 max-w-[1200px]">
			<h2
				class="mx-auto mb-5 max-w-[1200px] text-left text-[2.5em] font-bold tracking-[-0.02em] text-primary max-[735px]:text-left"
			>
				CSAI Team
			</h2>
			<p class="m-0 max-w-[600px] text-left text-[1.1em] leading-[1.6] text-text-dark opacity-80">
				The officer team is available to assist members on their AI learning paths, advise
				development leaders on community projects, and carry out the administrative processes of the
				club.
			</p>
		</div>

		<div class="mx-auto my-[60px] max-w-[1200px] text-left">
			<span
				class="mb-[30px] inline-block rounded-[20px] bg-primary px-5 py-2 text-[0.9em] font-semibold uppercase tracking-[0.05em] text-white"
				>Executive Board</span
			>
			<ul class="m-0 flex list-none flex-wrap justify-start gap-[25px] p-0">
				{#each executiveBoard as { name, title, image }}
					<OfficerCard {name} {title} image={officerPath + image} />
				{/each}
			</ul>
		</div>

		<div class="mx-auto my-[60px] max-w-[1200px] text-left">
			<span
				class="mb-[30px] inline-block rounded-[20px] bg-[#1e3a8a] px-5 py-2 text-[0.9em] font-semibold uppercase tracking-[0.05em] text-white"
				>Administrative</span
			>
			<ul class="m-0 flex list-none flex-wrap justify-start gap-[25px] p-0">
				{#each administrativeBranch as { name, title, image }}
					<OfficerCard {name} {title} image={officerPath + image} />
				{/each}
			</ul>
		</div>

		<div class="mx-auto my-[60px] max-w-[1200px] text-left">
			<span
				class="mb-[30px] inline-block rounded-[20px] bg-[#3b82f6] px-5 py-2 text-[0.9em] font-semibold uppercase tracking-[0.05em] text-white"
				>External Affairs</span
			>
			<ul class="m-0 flex list-none flex-wrap justify-start gap-[25px] p-0">
				{#each externalAffairsBranch as { name, title, image }}
					<OfficerCard {name} {title} image={officerPath + image} />
				{/each}
			</ul>
		</div>

		<div class="mx-auto my-[60px] max-w-[1200px] text-left">
			<span
				class="mb-[30px] inline-block rounded-[20px] bg-[#60a5fa] px-5 py-2 text-[0.9em] font-semibold uppercase tracking-[0.05em] text-white"
				>Meetings</span
			>
			<ul class="m-0 flex list-none flex-wrap justify-start gap-[25px] p-0">
				{#each meetingsBranch as { name, title, image }}
					<OfficerCard {name} {title} image={officerPath + image} />
				{/each}
			</ul>
		</div>

		<div class="mx-auto my-[60px] max-w-[1200px] text-left">
			<span
				class="mb-[30px] inline-block rounded-[20px] bg-[#93c5fd] px-5 py-2 text-[0.9em] font-semibold uppercase tracking-[0.05em] text-white"
				>Projects</span
			>
			<ul class="m-0 flex list-none flex-wrap justify-start gap-[25px] p-0">
				{#each projectsBranch as { name, title, image }}
					<OfficerCard {name} {title} image={officerPath + image} />
				{/each}
			</ul>
		</div>
	</section>
	<section
		class="relative min-h-min w-full overflow-x-hidden bg-[linear-gradient(135deg,rgba(41,146,229,0.02)_0%,rgba(41,146,229,0.05)_100%)] px-[60px] pb-[120px] pt-[60px] max-[735px]:px-[30px] max-[735px]:pb-[60px] max-[735px]:pt-[60px]"
	>
		<div class="mx-auto mb-10 max-w-[1200px]">
			<h2
				class="mb-5 max-w-none text-left text-[2.5em] font-bold tracking-[-0.02em] text-primary max-[735px]:text-left"
			>
				Contributors
			</h2>
			<p class="m-0 max-w-[600px] text-left text-[1.1em] leading-[1.6] text-text-dark opacity-80">
				CSAI community members apply their software engineering skills to large-scale collaborative
				projects. Thank you to everyone who has contributed.
			</p>
		</div>

		<ul class="mx-auto m-0 w-full max-w-[1200px] list-none p-0">
			{#each members as member}
				<li class="m-0 inline-block p-0">
					<a
						class="m-2 block cursor-pointer rounded-lg border-l-4 border-primary bg-background-mid px-[25px] py-[15px] text-[16px] text-primary no-underline shadow-[0_2px_15px_rgba(0,0,0,0.08)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary hover:text-white hover:shadow-[0_4px_20px_rgba(0,0,0,0.15)]"
						href={member.html_url}
						target="_blank">{member.login}</a
					>
				</li>
			{/each}
		</ul>
	</section>
</article>
