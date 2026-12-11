<script lang="ts">
	import TextField from '$lib/components/TextField.svelte';
	import { json_encode } from '../../../modules/utils';
	import { fly } from 'svelte/transition';
	// import {env} from '$env/dynamic/private'
	export let formType: 'member' | 'partner' | 'speaker';
	const apikey = import.meta.env.VITE_ML_KEY;
	let sendCount = 0;
	function onSubmit(e: Event) {
		// Send off form data
		const formData = new FormData(e.target as HTMLFormElement);
		const body = json_encode(formData);
		sendCount++;
		fetch('https://connect.mailerlite.com/api/subscribers', {
			method: 'POST',
			// mode: 'no-cors',
			headers: {
				Authorization: apikey,
				'Content-Type': 'application/json',
				Accept: 'application/json'
			},
			body
		}).catch(console.error);
	}
</script>

{#key sendCount}
	<form
		on:submit|preventDefault={onSubmit}
		class={`${formType} grid h-auto w-full grid-cols-2 grid-rows-[repeat(4,auto)] gap-x-5 gap-y-[15px] rounded-lg bg-white p-[30px] text-left text-text-dark [grid-template-areas:'title_title'_'name_reason'_'email_reason'_'lastname_reason'_'submit_submit'] max-[735px]:grid-cols-1 max-[735px]:grid-rows-[repeat(5,auto)] max-[735px]:[grid-template-areas:'title'_'name'_'email'_'reason'_'submit'] ${
			formType === 'speaker'
				? "grid-rows-[repeat(5,auto)] [grid-template-areas:'title_title'_'name_reason'_'email_reason'_'topic_reason'_'submit_submit'] max-[735px]:grid-rows-[repeat(6,auto)] max-[735px]:[grid-template-areas:'title'_'name'_'email'_'topic'_'reason'_'submit']"
				: ''
		} ${
			formType === 'member'
				? "grid-rows-[repeat(5,auto)] [grid-template-areas:'title_title'_'name_reason'_'lastname_reason'_'email_reason'_'topic_reason'_'submit_submit'] max-[735px]:grid-rows-[repeat(6,auto)] max-[735px]:[grid-template-areas:'title'_'name'_'lastname'_'email'_'topic'_'reason'_'submit']"
				: ''
		}`}
		name={`${formType}-onboarding`}
		method="post"
		in:fly={{ y: 15, duration: 700, delay: 400 }}
		out:fly={{ y: 15, duration: 300 }}
	>
		<!-- Hidden values used in API Call, no Longer relevant -->
		<!-- <input type="hidden" name="u" value="12870b8567f2fb8368e29d083" />
		<input type="hidden" name="id" value="ad52c8dd36" /> -->
		{#if formType == 'member'}
			<div style="grid-area: title">
				<h3>Tell Us About Yourself</h3>
			</div>
			<div style="grid-area: name">
				<TextField name="Name" autocomplete="given-name" label="First Name" required />
			</div>
			<div style="grid-area: lastname">
				<TextField name="Last name" autocomplete="given-name" label="Last Name" required />
			</div>
			<div style="grid-area: email">
				<TextField name="email" label="Email" autocomplete="email" type="email" required />
			</div>

			<div class="flex h-full w-full flex-col [grid-area:reason]">
				<span class="mb-[5px]" style="margin-left:5px">Area of Interest</span>
				<textarea class="block h-full w-full resize-none" name="reason" />
			</div>
			<div style="grid-area: submit">
				<input class="mx-auto" type="submit" value="Say Hi 👋" />
			</div>
		{:else if formType == 'partner'}
			<div style="grid-area: title">
				<h3>We're Interested in Collaborating</h3>
			</div>
			<div style="grid-area: name">
				<TextField name="name" label="Organization Name" autocomplete="organization" required />
			</div>
			<div style="grid-area: email">
				<TextField name="email" label="Email" type="email" autocomplete="email" required />
			</div>

			<div class="flex h-full w-full flex-col [grid-area:reason]">
				<span class="mb-[5px]" style="margin-left:5px">Message</span>
				<textarea class="block h-full w-full resize-none" name="reason" required />
			</div>
			<div style="grid-area: submit">
				<input class="mx-auto" type="submit" value="Propose Project 🧠" />
			</div>
		{:else}
			<div style="grid-area: title">
				<h3>Share Your Knowledge</h3>
			</div>
			<div style="grid-area: name">
				<TextField name="name" autocomplete="given-name" label="Name" required />
			</div>
			<div style="grid-area: email">
				<TextField name="email" autocomplete="email" label="Email" type="email" required />
			</div>

			<div style="grid-area: topic">
				<TextField name="topic" label="Topic" type="text" required />
			</div>

			<div class="flex h-full w-full flex-col [grid-area:reason]">
				<span class="mb-[5px]" style="margin-left:5px">Description</span>
				<textarea class="block h-full w-full resize-none" name="description" required />
			</div>
			<div style="grid-area: submit">
				<input class="mx-auto" type="submit" value="Pitch Workshop 🔨" />
			</div>
		{/if}
	</form>
{/key}
