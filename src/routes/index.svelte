<script context="module">
	export const prerender = true;
</script>

<script lang="ts">
	import Hero from '$lib/home-page/Hero.svelte';
	import WhoWeAre from '$lib/home-page/WhoWeAre.svelte';
	import WhatWeDo from '$lib/home-page/WhatWeDo.svelte';
	import Meetings from '$lib/home-page/Meetings.svelte';
	import Projects from '$lib/home-page/Projects/Projects.svelte';
	import GetInvolved from '$lib/home-page/GetInvolved/GetInvolved.svelte';
	import { onMount } from 'svelte';

	function handleWaypointNavigation() {
		let waypoint = window.location.hash;
		if (!waypoint) return;
		let el = document.querySelector(waypoint);
		el?.scrollIntoView({ behavior: 'smooth' });
	}

	onMount(handleWaypointNavigation);
</script>

<svelte:head>
	<title>Cal Poly CSAI</title>
	<meta
		name="description"
		content="CSAI is a Cal Poly SLO club that uses artificial intelligence to solve impactful engineering problems."
	/>
</svelte:head>

<article>
	<Hero />
	<WhoWeAre />
	<WhatWeDo />
	<Meetings />
	<Projects />
	<GetInvolved />
</article>
