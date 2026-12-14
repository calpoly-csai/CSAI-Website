<!-- final checkout form before submitting order-->
<script>
	import { cartItems, clearCart } from '$lib/merch/stores/cartStore';
	import CartItems from '$lib/merch/cart/CartItems.svelte';
	import OrderForm from '$lib/merch/cart/OrderForm.svelte';
	import { goto } from '$app/navigation';

	// firebase
	import { collection, addDoc } from 'firebase/firestore';
	import { db } from '$lib/utils/firebase';

	let userData = {};
	let cartData = [];
	let subtotal = 0;
	let isLoading = false;
	let orderForm; // ref to OrderForm component

	// subscribe to get current items in cart
	$: cartItems.subscribe((value) => {
		cartData = value;
		subtotal = cartData.reduce((acc, item) => acc + item.price * item.quantity, 0);
	});

	function goToSuccessfulCheckout() {
		goto('/merch-portal/form/success');
		clearCart();
	}

	function gotToFailedCheckout() {
		goto('/merch-portal/form/failure');
	}

	// function that executes when user clicks submit
	async function submitOrder() {
		userData = orderForm.getUserData();
		if (!userData || cartData.length === 0) {
			console.error('User data is incomplete!');
			return; // set error state to notify user (later)
		}

		isLoading = true;

		const productsForFirestore = cartData.map((item) => ({
			productName: item.name,
			productRef: `/merchandise/${item.id}`,
			price: item.price,
			quantity: item.quantity,
			size: item.size,
			total: item.price * item.quantity
		}));

		//order object
		const order = {
			...userData,
			orderDate: new Date(),
			products: productsForFirestore,
			totalAmount: subtotal
		};
		try {
			const docRef = await addDoc(collection(db, 'orders'), order);
			goToSuccessfulCheckout();
			console.log('order written w/ ID: ', docRef.id);
			// direct to sucessfully submitted order
		} catch (error) {
			gotToFailedCheckout();
			console.error('error adding order: ', error);
			// direct to error page
		} finally {
			isLoading = false;
		}
	}
</script>

<svelte:head>
	<title>CSAI Order Form</title>
	<meta name="theme-color" content="#2992e5" />
	<meta name="description" content="CSAI merch order successful." />
</svelte:head>

<div
	class="mt-[180px] ml-[50px] grid grid-cols-2 gap-10 p-[60px] max-[1200px]:my-[180px] max-[1200px]:mx-5 max-[1200px]:flex max-[1200px]:min-h-[90vh] max-[1200px]:flex-col max-[1200px]:items-center max-[1200px]:px-5 max-[1200px]:py-0"
>
	<OrderForm bind:this={orderForm} />
	<div>
		<div
			class="h-[500px] w-full max-w-[500px] overflow-y-auto border border-dashed border-[rgba(14,74,137,0.3)] p-[25px] [&::-webkit-scrollbar]:w-[10px] [&::-webkit-scrollbar-thumb]:rounded-[5px] [&::-webkit-scrollbar-thumb]:bg-[rgba(6,46,88,0.5)] [&::-webkit-scrollbar-thumb:hover]:bg-[rgba(6,23,41,0.8)]"
		>
			<CartItems />
		</div>
		<div class="max-w-[500px]">
			<span>PAYMENT</span>
			<div class="grid max-w-[500px] grid-cols-[10fr_1fr] gap-[5px] p-0">
				<span class="text-[12px] font-semibold text-[#1a1818]">Subtotal:</span>
				<span class="text-[13px] font-semibold text-[#203c89]">${subtotal.toFixed(2)}</span>
			</div>
		</div>
		<div class="w-full max-w-[500px]">
			<div class="flex items-center justify-between">
				<p class="text-[22px] font-black text-[#153e6a]">${subtotal.toFixed(2)}</p>
				<button
					on:click={submitOrder}
					class="flex h-9 w-[150px] flex-row items-center justify-center rounded-[7px] bg-[#1b2e5c] text-[13px] font-semibold text-white transition-all duration-[300ms] [transition-timing-function:cubic-bezier(0.15,0.83,0.66,1)] hover:bg-[#1044a5]"
					disabled={isLoading}
				>
					{#if isLoading}
						<span
							class="inline-block h-5 w-5 animate-spin rounded-full border-4 border-[rgba(255,255,255,0.3)] border-t-white mr-[5px]"
						/>
					{:else}
						Submit
					{/if}
				</button>
			</div>
		</div>
	</div>
</div>
