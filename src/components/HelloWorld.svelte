<script lang="ts">
	interface Props {
		message?: string;
	}

	let { message = 'Hello World!' }: Props = $props();
</script>

<h1>{message}</h1>
