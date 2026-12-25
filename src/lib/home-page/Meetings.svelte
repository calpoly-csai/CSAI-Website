<script lang="ts">
	import scrollTrackable from '../../modules/scrollTrackable';
	import { mapRange, randomlySelect } from '../../modules/utils';
	import { spring } from 'svelte/motion';
	import { onMount } from 'svelte';
	let canvas: HTMLCanvasElement;
	let ctx: CanvasRenderingContext2D;
	let circles: Circle[] = [];
	let p = spring(0, { damping: 0.5, stiffness: 0.03 });

	$: {
		ctx?.clearRect(0, 0, canvas.width, canvas.height);
		for (let i = 0; i < circles.length; i++) {
			circles[i].update($p);
			circles[i].draw(ctx);
		}
	}

	type Point = [number, number];
	class Circle {
		startPos: Point;
		position: Point;
		destination: Point;
		radius: number;
		color: string;
		constructor(startPos: Point, destination: Point, radius: number, color: string) {
			this.startPos = startPos;
			this.position = startPos;
			this.destination = destination;
			this.radius = radius;
			this.color = color;
		}
		draw(ctx: CanvasRenderingContext2D) {
			ctx.beginPath();
			ctx.arc(this.position[0], this.position[1], this.radius, 0, 2 * Math.PI);
			ctx.fillStyle = this.color;
			ctx.fill();
		}

		update(p: number) {
			let x = this.startPos[0] * (1 - p) + this.destination[0] * p;
			let y = this.startPos[1] * (1 - p) + this.destination[1] * p;
			this.position = [x, y];
		}
	}

	function initVisualization() {
		ctx = canvas.getContext('2d');
		let circleCount = 40;
		let colors = ['#2447a1', '#2992e5'];
		let randomMap = (range: [number, number]) => mapRange(Math.random(), [0, 1], range);

		for (let i = 0; i < circleCount; i++) {
			let color = randomlySelect(colors);
			let radius = randomMap([5, 40]);
			let position: Point = [randomMap([0, 1000]), randomMap([0, 1000])];
			let dest: Point = [randomMap([390, 630]), randomMap([400, 600])];
			circles.push(new Circle(position, dest, radius, color));
		}
	}
	onMount(initVisualization);
</script>

<section
	class="relative min-h-screen w-full grid grid-cols-2 grid-rows-[1fr] items-center justify-center bg-background-light px-[50px] py-[100px] overflow-x-hidden max-[735px]:grid-cols-1 max-[735px]:grid-rows-[1fr_1fr] max-[735px]:px-[25px] max-[735px]:py-[75px] [@media(min-height:1400px)]:[min-height:auto]"
	use:scrollTrackable={(progress) => p.set(mapRange(progress, [0.1, 0.7], [0, 1], true))}
>
	<div class="w-[340px] justify-self-center">
		<h2 class="max-[735px]:text-left">Meetings</h2>
		<p class="font-bold">Sundays 1:00 PM - 3:00 PM PST</p>
		<p>
			Meetings are often held in Engineering IV 192-106 on the Cal Poly Campus. During these
			sessions, project teams intermingle to learn new technologies and touch base on large
			architectural decisions.
		</p>
		<a
			href="https://calendar.google.com/calendar/embed?src=csaicalpoly%40gmail.com&ctz=America%2FLos_Angeles"
			target="_blank"
			class="block w-[175px] font-[inherit] no-underline text-inherit m-0 p-0 rounded-none bg-transparent font-bold"
		>
			<button class="mt-[10px]"> See Calendar</button>
		</a>
	</div>
	<div
		class="relative h-[50vmin] w-[50vmin] max-[735px]:h-[80vmin] max-[735px]:w-[80vmin] max-[735px]:self-start max-[735px]:justify-self-center"
	>
		<img
			class="absolute left-1/2 top-[55%] w-1/2 -translate-x-1/2 -translate-y-1/2 opacity-10"
			src="/images/logo.svg"
			alt="CSAI logo"
		/>
		<canvas class="h-full w-full" bind:this={canvas} width="1000" height="1000" />
	</div>
</section>
