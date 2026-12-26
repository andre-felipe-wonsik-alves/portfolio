<script lang="ts">
	import { onMount } from 'svelte';
	import { calculateAge } from '../../utils/age';

	interface Props {
		birthYear: number;
		birthMonth?: number;
		birthDay?: number;
		initialAge: number;
	}

	let { birthYear, birthMonth, birthDay, initialAge }: Props = $props();

	let clientAge = $state<number | null>(null);
	const displayAge = $derived(clientAge ?? initialAge);

	onMount(() => {
		clientAge = calculateAge(birthYear, new Date(), birthMonth, birthDay);
	});
</script>

<span class="tabular-nums">{displayAge}</span>
