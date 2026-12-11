<script>
	import { GithubIcon, InstagramIcon, LinkedinIcon, YoutubeIcon } from 'svelte-feather-icons';

	const socialMedia = [
		{ label: 'Github', icon: GithubIcon, link: 'https://github.com/calpoly-csai' },
		{
			label: 'LinkedIn',
			icon: LinkedinIcon,
			link: 'https://www.linkedin.com/school/csai-cal-poly/mycompany/'
		},
		{ label: 'Instagram', icon: InstagramIcon, link: 'https://www.instagram.com/calpolycsai/' },
		{
			label: 'Youtube',
			icon: YoutubeIcon,
			link: 'https://www.youtube.com/channel/UCAJUPERHzznsXHyFSACpjJw'
		}
	];

	const footerNav = [
		{ title: 'Home', link: '/' },
		{ title: 'Team', link: '/team' },
		{ title: 'Projects', link: '/#projects' },
		{ title: 'Contact Us', link: '/#get-involved' }
	];
</script>

<footer
	class="relative z-20 grid w-full grid-rows-[1fr] grid-cols-[auto_auto_1fr_auto] items-start bg-white p-[50px] shadow-[0_0_20px_#00000012] max-[735px]:p-[35px]"
>
	<img class="h-[90px]" src="/images/logo-black.png" alt="CSAI Logo" />
	<nav class="ml-10 max-w-[250px]">
		<h3 class="mb-[10px] text-[25px]">Navigation</h3>
		<ul class="m-0 list-none p-0">
			{#each footerNav as { title, link }}
				<li>
					<a
						class="my-[5px] block font-[inherit] text-text-dark underline visited:text-[#838383]"
						href={link}>{title}</a
					>
				</li>
			{/each}
		</ul>
	</nav>
	<ul class="m-0 list-none self-end justify-self-end p-0 text-right">
		{#each socialMedia as { icon, link, label }}
			<button
				class="wrapper mx-[10px] inline-block h-[30px] w-[30px] max-[735px]:mx-0 max-[735px]:my-[10px] max-[735px]:block"
				aria-label={label}
			>
				<a class="text-primary hover:text-primary-variant" href={link} target="_blank"
					><svelte:component this={icon} /></a
				>
			</button>
		{/each}
	</ul>
</footer>
