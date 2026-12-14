<script lang="ts">
	import { GithubIcon } from 'svelte-feather-icons';
	export let title: string;
	export let description: string;
	export let repositoryLink: string;
</script>

<li
	class="relative my-[30px] mx-[15px] grid w-[330px] max-w-[90%] rounded-[9px] border border-[#dbdbdb] bg-background-light px-[30px] pb-[30px] pt-[50px] shadow-[0_0_30px_rgba(0,0,0,0.08)] max-[735px]:my-[35px] max-[735px]:mx-0"
>
	<div
		class="absolute left-10 top-0 grid h-[80px] w-[80px] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-secondary-variant p-5 text-white"
	>
		<slot name="icon" />
	</div>
	<div class="content">
		<h3>{title}</h3>
		<p>{description}</p>
	</div>

	<ul class="m-0 list-none self-end justify-self-end p-0">
		<li>
			<a href={repositoryLink} target="_blank"><GithubIcon size="34" /></a>
		</li>
	</ul>
</li>
