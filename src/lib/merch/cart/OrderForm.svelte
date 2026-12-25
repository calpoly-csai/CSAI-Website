<!-- order form (name, email, info abt payment) in final checkout page-->
<script>
	import { createEventDispatcher } from 'svelte';
	let first = '';
	let last = '';
	let email = '';
	let firstNameError = '';
	let lastNameError = '';
	let emailError = '';

	// flags to track focus state (when error needs to be displayed)
	let firstFocused = false;
	let lastFocused = false;
	let emailFocused = false;

	//event dispatcher for sending name + email to parent component
	const dispatch = createEventDispatcher();

	function validateEmail(email) {
		const calpolyEmailRegex = /^[a-zA-Z0-9]+@calpoly\.edu$/;
		return calpolyEmailRegex.test(email);
	}

	function validateField(fieldVal, type = '') {
		if (fieldVal.length === 0) {
			return 'This field is required.';
		}

		if (type === 'email' && !validateEmail(fieldVal)) {
			return 'Please enter a valid Cal Poly email.';
		}
		// no errors
		return '';
	}

	// reactive error messages
	$: firstNameError = firstFocused ? validateField(first) : '';
	$: lastNameError = lastFocused ? validateField(last) : '';
	$: emailError = emailFocused ? validateField(email, 'email') : '';

	// handle blur event to mark field as focused
	function handleBlur(field) {
		if (field === 'first') firstFocused = true;
		if (field === 'last') lastFocused = true;
		if (field === 'email') emailFocused = true;
	}

	export function getUserData() {
		// validating fields on submit
		const firstNameError = validateField(first);
		const lastNameError = validateField(last);
		const emailError = validateField(email, 'email');

		// returns info if validated, otherwise null
		if (!firstNameError && !lastNameError && !emailError) {
			return { first, last, email };
		} else {
			firstFocused = true;
			lastFocused = true;
			emailFocused = true;
			return null;
		}
	}
</script>

<div class="ml-5 flex-1 font-inter">
	<h3>ORDER INFORMATION</h3>
	<form>
		<div class="mb-[15px] w-full max-w-[500px]">
			<label class="mb-[5px] block text-[#042542]" for="firstName">First Name</label>
			<input
				class="mb-[10px] w-full rounded border border-[#ccc] p-2 focus:border-[rgb(6,61,119)] focus:outline-none"
				type="text"
				id="firstName"
				bind:value={first}
				on:blur={() => handleBlur('first')}
				required
			/>
			{#if firstNameError}
				<p class="text-[rgb(255,23,23)]">{firstNameError}</p>
			{/if}
		</div>
		<div class="mb-[15px] w-full max-w-[500px]">
			<label class="mb-[5px] block text-[#042542]" for="lastName">Last Name</label>
			<input
				class="mb-[10px] w-full rounded border border-[#ccc] p-2 focus:border-[rgb(6,61,119)] focus:outline-none"
				type="text"
				id="lastName"
				bind:value={last}
				on:blur={() => handleBlur('last')}
				required
			/>
			{#if lastNameError}
				<p class="text-[rgb(255,23,23)]">{lastNameError}</p>
			{/if}
		</div>
		<div class="mb-[15px] w-full max-w-[500px]">
			<label class="mb-[5px] block text-[#042542]" for="email">Cal Poly Email</label>
			<input
				class="mb-[10px] w-full rounded border border-[#ccc] p-2 focus:border-[rgb(6,61,119)] focus:outline-none"
				type="email"
				id="email"
				bind:value={email}
				on:blur={() => handleBlur('email')}
				required
			/>
			{#if emailError}
				<p class="text-[rgb(255,23,23)]">{emailError}</p>
			{/if}
		</div>
	</form>

	<div
		class="mt-[30px] w-full max-w-[500px] rounded-[10px] border-2 border-[rgba(6,61,119,0.8)] bg-[rgb(195,229,242)] p-5 shadow-[0_4px_20px_rgba(0,0,0,0.1)]"
	>
		<h5 class="text-[rgb(25,121,162)]">ORDER PICKUP INFO</h5>
		<p>
			Thank you for supporting CS+AI! To receive your order, talk to Leo Horwitz or Thomas Spieler
			at our next meeting to pay with cash or Venmo! We look forward to seeing you! (If you don't
			know our faces, feel free to check out our photos on the "Team" page)
		</p>
	</div>
</div>
