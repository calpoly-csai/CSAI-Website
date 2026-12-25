<script lang="ts">
	export let type: 'text' | 'password' | 'email' = 'text';
	export let label: string;
	export let name: string = '';
	export let placeholder: string = '';
	export let autocomplete: HTMLInputElement['autocomplete'] = '';
	export let style: string = '';
	export let required = false;
</script>

<label class="block w-[var(--width,100%)]" {style}>
	<span class="mb-[5px] ml-[5px] block text-left text-text-dark">{label}</span>
	<input class="w-full min-w-[200px]" {type} {name} {placeholder} {required} {autocomplete} />
</label>
