<!-- need to fix modal scroll and centering it on page -->
<script context="module">
	import { db } from '../../../../src/lib/utils/firebase.js';
	import { doc, getDoc } from 'firebase/firestore';

	// load products from firebase collection
	export async function load({ params }) {
		const productId = params.id;
		const productRef = doc(db, 'merchandise', productId);
		const productDoc = await getDoc(productRef);

		if (!productDoc.exists()) {
			return {
				status: 404,
				error: new Error('product not found')
			};
		}

		const productData = productDoc.data();

		return {
			props: {
				product: {
					id: productId,
					...productData,
					hasSizingGuide: Boolean(productData.sizeGuide && productData.sizeGuide.length >= 2)
				}
			}
		};
	}
</script>

<script>
	// @ts-ignore
	import { addToCart } from '$lib/merch/stores/cartStore';
	import { toggleDrawer } from '$lib/merch/stores/cartDrawerStore';
	import { ArrowLeftIcon, LogInIcon } from 'svelte-feather-icons';
	import CartDrawer from '$lib/merch/cart/CartDrawer.svelte';
	import SizingGuideModal from '$lib/merch/product/SizingGuideModal.svelte';

	export let product;

	let modal;
	let selectedSize = null;

	const handleAddToCart = () => {
		if (selectedSize) {
			console.log(`size selected!${selectedSize}`);
			const productToAdd = {
				id: product.id,
				name: product.productName,
				images: product.imgURLS,
				price: product.price,
				size: selectedSize,
				quantity: 1
			};
			addToCart(productToAdd);
			console.log(`Added ${productToAdd.name} to cart`);
			selectedSize = null; // reset after added
			buttonGlows = false;
		} else {
			alert('Please select a size');
		}
	};

	// add to cart button
	let buttonGlows = false;
	const triggerGlow = () => {
		if (selectedSize) {
			buttonGlows = true;
		}
	};

	// navigate to page before
	const handleBack = () => {
		window.history.back();
	};

	//product image carousel

	let currentImageIndex = 0;
	const nextImage = () => {
		currentImageIndex = (currentImageIndex + 1) % product.imgURLS.length;
	};

	const prevImage = () => {
		currentImageIndex = (currentImageIndex - 1 + product.imgURLS.length) % product.imgURLS.length;
	};

	const selectImage = (index) => {
		currentImageIndex = index;
	};
	let selectedTab = 0; // Index 0 for inches, 1 for cm
</script>

<!--individual product page: size, prod description, price, etc-->

<div class="mt-20 flex items-center justify-between pl-[50px]">
	<button
		class="mt-10 border-0 bg-transparent text-black hover:rounded-full hover:bg-[rgba(107,110,167,0.1)]"
		on:click={handleBack}
	>
		<ArrowLeftIcon />
	</button>
</div>
<CartDrawer />
<div
	class="mx-auto grid min-h-[90vh] max-w-[1200px] grid-cols-2 gap-[140px] rounded-[10px] px-24 pb-24 font-inter max-[1024px]:flex max-[1024px]:min-h-screen max-[1024px]:flex-col max-[1024px]:items-center max-[1024px]:px-[50px] min-[768px]:max-[1024px]:gap-5 max-[767px]:gap-[0.5px]"
>
	<div
		class="relative my-10 w-full max-w-[600px] max-[1024px]:mt-5 max-[767px]:h-auto max-[767px]:w-[90%] min-[768px]:max-[1024px]:w-3/5"
	>
		<img
			src={product.imgURLS[currentImageIndex]}
			alt={product.productName}
			class="block h-auto w-full"
		/>
		<div class="mt-[10px] flex justify-center">
			<button
				class="mx-5 w-[10px] border-0 bg-transparent px-1 pb-[2px] pl-px pr-1 pt-[5px] text-[20px] text-[rgb(156,199,219)]"
				on:click={prevImage}>❮</button
			>
			<div class="mt-[10px] text-center">
				{#each product.imgURLS as _, index}
					<span
						class="mx-1 inline-block h-[10px] w-[10px] cursor-pointer rounded-full bg-[#bbb]"
						class:bg-[#717171]={currentImageIndex === index}
						on:click={() => selectImage(index)}
					/>
				{/each}
			</div>
			<button
				class="mx-5 w-[10px] border-0 bg-transparent px-1 pb-[2px] pl-px pr-1 pt-[5px] text-[20px] text-[rgb(156,199,219)]"
				on:click={nextImage}>❯</button
			>
		</div>
	</div>
	<div
		class="mt-[27px] justify-center max-[1024px]:mt-[10px] max-[1024px]:flex max-[1024px]:flex-col min-[768px]:max-[1024px]:px-[90px] max-[767px]:px-5"
	>
		<h1
			class="mb-[3px] text-[50px] font-bold italic min-[768px]:max-[1024px]:text-[44px] max-[767px]:text-[30px]"
		>
			{product.productName}
		</h1>
		<p
			class="mt-4 mb-0 text-[15px] leading-[1.2] text-[#666] min-[768px]:max-[1024px]:text-[18px] max-[767px]:text-[16px]"
		>
			{product.productDescription}
		</p>
		<div
			class="mt-8 flex gap-4 min-[768px]:max-[1024px]:mt-5 min-[768px]:max-[1024px]:w-full max-[767px]:mt-6 max-[767px]:gap-2"
		>
			{#each product.sizes as size}
				<button
					class="box-border flex h-[47px] w-[47px] items-center justify-center rounded-full border-0 bg-[#ccc] p-0 text-[16px] font-bold text-[#333] hover:bg-[#bbb] min-[768px]:max-[1024px]:h-[60px] min-[768px]:max-[1024px]:w-[60px] min-[768px]:max-[1024px]:text-[20px] max-[767px]:h-10 max-[767px]:w-10 max-[767px]:text-[14px]"
					on:click={() => {
						selectedSize = size;
						triggerGlow();
					}}
					class:border-2={selectedSize === size}
					class:border-[rgb(47,113,156)]={selectedSize === size}
					class:bg-[rgb(96,156,206)]={selectedSize === size}>{size}</button
				>
			{/each}
		</div>
		{#if product.hasSizingGuide}
			<button
				class="bg-transparent pl-0 pt-5 text-left text-black underline hover:bg-transparent hover:pl-0 hover:pt-5 hover:text-[rgb(57,114,167)]"
				on:click={() => modal.show()}
			>
				SIZING GUIDE</button
			>
			<SizingGuideModal bind:this={modal}>
				{#if product.sizeGuide.length == 3}
					<img
						src={product.sizeGuide[2]}
						alt={product.productName}
						class="mx-auto block w-full max-w-[700px]"
					/>
				{/if}
				<span class="mb-5 flex justify-start">
					<button
						on:click={() => (selectedTab = 0)}
						class={`${
							selectedTab === 0 ? 'font-bold text-black underline' : 'text-gray-500 no-underline'
						} mx-[10px] cursor-pointer border-0 bg-transparent p-[10px]`}>INCHES</button
					>
					<button
						on:click={() => (selectedTab = 1)}
						class={`${
							selectedTab === 1 ? 'font-bold text-black underline' : 'text-gray-500 no-underline'
						} mx-[10px] cursor-pointer border-0 bg-transparent p-[10px]`}>CM</button
					>
				</span>
				<img
					src={product.sizeGuide[selectedTab]}
					alt={product.productName}
					class="mx-auto block w-full max-w-[700px]"
				/>
			</SizingGuideModal>
		{/if}
		<div
			class="mt-14 flex w-full max-w-[350px] items-center justify-center rounded-3xl bg-[#dfdfef] min-[768px]:max-[1024px]:my-[30px] min-[768px]:max-[1024px]:max-w-[500px] min-[768px]:max-[1024px]:justify-between min-[768px]:max-[1024px]:p-[10px] max-[767px]:my-9"
		>
			<span
				class="ml-6 mr-12 text-[20px] font-bold italic min-[768px]:max-[1024px]:ml-6 min-[768px]:max-[1024px]:mr-9 min-[768px]:max-[1024px]:text-[25px] max-[767px]:ml-5 max-[767px]:mr-2 max-[767px]:text-[15px]"
				>Price: ${product.price}</span
			>
			<button
				class={`ml-0 my-4 rounded-[15px] border-0 bg-[#a8ada8] px-6 py-3 text-[16px] ${
					buttonGlows
						? 'min-[768px]:animate-zoomIn max-[767px]:animate-zoomInMobile bg-[rgb(23,143,208)]'
						: ''
				} max-[767px]:m-[10px] max-[767px]:ml-[10px] max-[767px]:px-6 max-[767px]:py-3 max-[767px]:text-[12px] min-[768px]:max-[1024px]:m-4 min-[768px]:max-[1024px]:px-[30px] min-[768px]:max-[1024px]:py-5 min-[768px]:max-[1024px]:text-2xl`}
				disabled={!selectedSize}
				on:click={() => {
					handleAddToCart();
					toggleDrawer();
				}}>Add to cart</button
			>
		</div>
	</div>
</div>
