<script lang="ts">
	import { onMount } from 'svelte';

	interface Props {
		labelToDark: string;
		labelToLight: string;
		lightText: string;
		darkText: string;
	}

	const STORAGE_KEY = 'portfolio-theme';

	let { labelToDark, labelToLight, lightText, darkText }: Props = $props();

	let theme = $state<'light' | 'dark'>('light');
	const isDark = $derived(theme === 'dark');
	const ariaLabel = $derived(isDark ? labelToLight : labelToDark);
	const displayText = $derived(isDark ? darkText : lightText);

	function applyTheme(next: 'light' | 'dark') {
		theme = next;
		document.documentElement.dataset.theme = next;
	}

	function toggleTheme() {
		const next = theme === 'dark' ? 'light' : 'dark';
		applyTheme(next);
		try {
			localStorage.setItem(STORAGE_KEY, next);
		} catch {
			// Ignora erro caso armazenamento local esteja indisponível
		}
	}

	onMount(() => {
		const current =
			document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
		theme = current;

		const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
		const handleSystemChange = (event: MediaQueryListEvent) => {
			try {
				if (localStorage.getItem(STORAGE_KEY)) return;
			} catch {
				// Continua sincronizando com preferência do sistema
			}
			applyTheme(event.matches ? 'dark' : 'light');
		};

		mediaQuery.addEventListener('change', handleSystemChange);
		return () => mediaQuery.removeEventListener('change', handleSystemChange);
	});
</script>

<button
	type="button"
	class="theme-toggle"
	onclick={toggleTheme}
	aria-label={ariaLabel}
	aria-pressed={isDark}
	title={ariaLabel}
>
	<span
		class={['theme-indicator', isDark && 'theme-indicator--dark']}
		aria-hidden="true"
	></span>
	<span class="theme-label">{displayText}</span>
</button>

<style>
	.theme-toggle {
		display: inline-flex;
		align-items: center;
		gap: var(--space-2);
		min-height: 44px;
		padding: 0 var(--space-3);
		background-color: var(--color-bg-elevated);
		color: var(--color-ink);
		border: var(--border-thin) solid var(--color-border);
		border-radius: var(--radius);
		font-family: var(--font-mono);
		font-size: var(--text-xs);
		font-weight: 600;
		letter-spacing: 0.05em;
		text-transform: uppercase;
		cursor: pointer;
		white-space: nowrap;
		transition:
			background-color var(--transition-snap),
			color var(--transition-snap),
			border-color var(--transition-snap);
	}

	.theme-toggle:hover {
		background-color: var(--color-ink);
		color: var(--color-bg);
	}

	.theme-toggle:active {
		background-color: var(--color-accent-surface);
		color: var(--color-accent-ink);
	}

	.theme-indicator {
		width: 0.65rem;
		height: 0.65rem;
		border: var(--border-thin) solid currentColor;
		background-color: transparent;
		flex-shrink: 0;
	}

	.theme-indicator--dark {
		background-color: var(--color-accent-surface);
		border-color: currentColor;
	}

	@media (max-width: 479px) {
		.theme-label {
			display: none;
		}

		.theme-toggle {
			min-width: 44px;
			justify-content: center;
			padding: 0;
		}
	}
</style>
