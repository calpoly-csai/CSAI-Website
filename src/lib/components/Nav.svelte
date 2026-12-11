<script lang="ts">
	import { goto } from '$app/navigation';
	import MediaQuery from 'svelte-media-query';
	import { breakpoints } from '../../modules/utils';
	import { MenuIcon, XIcon } from 'svelte-feather-icons';
	import { fly } from 'svelte/transition';
	const routes = [
		{ title: 'Home', href: '/' },
		{ title: 'Team', href: '/team' },
		{ title: 'Merch', href: '/merch-portal' },
		{ title: 'Projects', href: '/#projects' },
		{ title: 'Contact Us', href: '/#get-involved' }
	];

	let showMenu = false;

	async function logoClicked() {
		if (location.pathname !== '/') {
			await goto('/');
		}
		window.scrollTo({ top: 0, behavior: 'smooth' });
	}

	async function showMemberForm() {
		if (location.pathname !== '/') {
			await goto('/');
		}
		setTimeout(() => {
			document.getElementById('get-involved').scrollIntoView({ behavior: 'smooth' });
		}, 400);
	}
</script>

<MediaQuery query={breakpoints.small} let:matches>
	{#if matches}
		<!-- Small Nav Menu -->
		<nav
			class="fixed left-0 top-0 z-[100] flex w-full items-center justify-between bg-background-dark px-[30px] py-[15px] text-white"
		>
			<button class="wrapper" on:click={logoClicked}>
				<img class="mr-5 h-10" src="/images/logo-white.png" alt="CSAI Logo" />
			</button>
			<button class="wrapper" on:click={() => (showMenu = true)}>
				<MenuIcon size="30" />
			</button>
			{#if showMenu}
				<ul
					class="fixed left-0 top-0 z-[100] m-0 h-full w-full list-none bg-background-dark p-[50px]"
					transition:fly={{ x: 500 }}
				>
					{#each routes as route}
						<li class="my-3 block" on:click={() => (showMenu = false)}>
							<a
								class="cursor-pointer text-[40px] font-bold text-white no-underline visited:text-white"
								href={route.href}>{route.title}</a
							>
						</li>
					{/each}
					<button
						class="wrapper absolute right-[25px] top-[25px]"
						on:click={() => (showMenu = false)}><XIcon size="30" /></button
					>
				</ul>
			{/if}
		</nav>
	{:else}
		<!-- Large Nav Menu -->
		<nav
			class="fixed left-0 top-0 z-[100] flex w-full items-center justify-between bg-background-dark px-[60px] py-5"
		>
			<div class="flex items-center justify-start">
				<button class="wrapper" on:click={logoClicked}>
					<img class="mr-5 h-10" src="/images/logo-white.png" alt="CSAI Logo" />
				</button>
				<ul class="m-0 list-none p-0">
					{#each routes as route}
						<li class="mx-[15px] inline-block">
							<a class="text-[17px] text-white no-underline visited:text-white" href={route.href}
								>{route.title}</a
							>
						</li>
					{/each}
				</ul>
			</div>
			<div class="flex items-center justify-end">
				<button on:click={showMemberForm}>Join Us</button>
			</div>
		</nav>
	{/if}
</MediaQuery>
