<script lang="ts">
	interface NavItem {
		href: string;
		index: string;
		label: string;
	}

	interface Props {
		items: NavItem[];
		openLabel: string;
		closeLabel: string;
		navAriaLabel: string;
	}

	let { items, openLabel, closeLabel, navAriaLabel }: Props = $props();

	let isOpen = $state(false);
	let triggerEl: HTMLButtonElement | undefined = $state();

	function toggleMenu() {
		isOpen = !isOpen;
	}

	function closeMenu(returnFocus = false) {
		isOpen = false;
		if (returnFocus) {
			triggerEl?.focus();
		}
	}

	function handleKeydown(event: KeyboardEvent) {
		if (event.key === 'Escape' && isOpen) {
			closeMenu(true);
		}
	}
</script>

<svelte:window onkeydown={handleKeydown} />

<div class="mobile-nav">
	<button
		bind:this={triggerEl}
		type="button"
		class="menu-trigger"
		aria-expanded={isOpen}
		aria-controls="mobile-nav-panel"
		aria-label={isOpen ? closeLabel : openLabel}
		onclick={toggleMenu}
	>
		<span class={['menu-lines', isOpen && 'menu-lines--open']} aria-hidden="true">
			<span></span>
			<span></span>
		</span>
		<span class="menu-text">MENU</span>
	</button>

	{#if isOpen}
		<nav
			id="mobile-nav-panel"
			class="menu-panel"
			aria-label={navAriaLabel}
		>
			<ul>
				{#each items as item (item.href)}
					<li>
						<a
							href={item.href}
							class="menu-link"
							onclick={() => closeMenu(false)}
						>
							<span class="menu-index tabular-nums">{item.index}</span>
							<span class="menu-label">{item.label}</span>
							<span class="menu-arrow" aria-hidden="true">→</span>
						</a>
					</li>
				{/each}
			</ul>
		</nav>
	{/if}
</div>

<style>
	.mobile-nav {
		display: flex;
		align-items: center;
	}

	.menu-trigger {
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
		cursor: pointer;
		transition:
			background-color var(--transition-snap),
			color var(--transition-snap);
	}

	.menu-trigger:hover,
	.menu-trigger[aria-expanded='true'] {
		background-color: var(--color-accent-surface);
		color: var(--color-accent-ink);
	}

	.menu-lines {
		display: flex;
		flex-direction: column;
		justify-content: center;
		gap: 4px;
		width: 14px;
		height: 14px;
	}

	.menu-lines span {
		display: block;
		width: 100%;
		height: 2px;
		background-color: currentColor;
	}

	.menu-lines--open span:first-child {
		transform: translateY(3px) rotate(45deg);
	}

	.menu-lines--open span:last-child {
		transform: translateY(-3px) rotate(-45deg);
	}

	.menu-panel {
		position: absolute;
		top: 100%;
		left: 0;
		right: 0;
		z-index: 50;
		background-color: var(--color-bg-elevated);
		border-top: var(--border-thin) solid var(--color-border);
		border-bottom: var(--border-thick) solid var(--color-border);
	}

	.menu-link {
		display: grid;
		grid-template-columns: 2.5rem 1fr auto;
		align-items: center;
		gap: var(--space-3);
		min-height: 52px;
		padding: var(--space-3) var(--container-pad);
		border-bottom: var(--border-thin) solid var(--color-border-subtle);
		text-decoration: none;
		font-family: var(--font-mono);
		font-size: var(--text-sm);
		font-weight: 500;
		transition:
			background-color var(--transition-snap),
			color var(--transition-snap);
	}

	li:last-child .menu-link {
		border-bottom: none;
	}

	.menu-link:hover,
	.menu-link:focus-visible {
		background-color: var(--color-accent-surface);
		color: var(--color-accent-ink);
	}

	.menu-index {
		color: var(--color-accent-text);
		font-weight: 600;
	}

	.menu-link:hover .menu-index,
	.menu-link:focus-visible .menu-index {
		color: var(--color-accent-ink);
	}

	.menu-label {
		text-transform: uppercase;
		letter-spacing: 0.04em;
	}

	@media (min-width: 768px) {
		.mobile-nav {
			display: none;
		}
	}

	@media (max-width: 399px) {
		.menu-text {
			display: none;
		}

		.menu-trigger {
			min-width: 44px;
			justify-content: center;
			padding: 0;
		}
	}
</style>
