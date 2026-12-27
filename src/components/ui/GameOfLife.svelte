<script lang="ts">
	import { onMount } from 'svelte';
	import {
		createGrid,
		injectRandomPattern,
		seedInitialGrid,
		stepGrid,
		type GridState,
	} from '../../utils/gameOfLife';

	interface Props {
		cellSize?: number;
		cellGap?: number;
		tickMs?: number;
	}

	let { cellSize = 14, cellGap = 2, tickMs = 200 }: Props = $props();

	let canvasEl: HTMLCanvasElement | undefined = $state();

	onMount(() => {
		const canvas = canvasEl;
		if (!canvas) return;

		const ctx = canvas.getContext('2d');
		if (!ctx) return;

		let grid: GridState = createGrid(0, 0);
		let width = 0;
		let height = 0;
		let cellColor = 'rgba(18, 19, 17, 0.11)';
		let intervalId: number | null = null;
		let isVisible = true;
		let isDocumentVisible = !document.hidden;
		let stagnantTicks = 0;
		let injectCooldown = 0;
		let lastChanged = -1;

		const reducedMotionQuery = window.matchMedia(
			'(prefers-reduced-motion: reduce)'
		);

		function readThemeColor() {
			const value = getComputedStyle(document.documentElement)
				.getPropertyValue('--color-ca-cell')
				.trim();
			if (value) {
				cellColor = value;
			}
		}

		function draw() {
			if (!ctx || !canvas) return;
			ctx.clearRect(0, 0, width, height);
			ctx.fillStyle = cellColor;

			const { cols, rows, current } = grid;
			const drawSize = Math.max(1, cellSize - cellGap);

			for (let y = 0; y < rows; y++) {
				const rowOffset = y * cols;
				const py = y * cellSize;
				for (let x = 0; x < cols; x++) {
					if (current[rowOffset + x] === 1) {
						ctx.fillRect(x * cellSize, py, drawSize, drawSize);
					}
				}
			}
		}

		function resize() {
			if (!canvas || !ctx) return;
			const rect = canvas.getBoundingClientRect();
			const nextWidth = Math.floor(rect.width);
			const nextHeight = Math.floor(rect.height);

			if (nextWidth === 0 || nextHeight === 0) return;
			if (nextWidth === width && nextHeight === height) return;

			const prevCols = grid.cols;
			const prevRows = grid.rows;
			const prevCurrent = grid.current;

			width = nextWidth;
			height = nextHeight;

			const dpr = Math.min(window.devicePixelRatio || 1, 2);
			canvas.width = Math.floor(width * dpr);
			canvas.height = Math.floor(height * dpr);
			ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

			const cols = Math.max(1, Math.floor(width / cellSize));
			const rows = Math.max(1, Math.floor(height / cellSize));

			grid = createGrid(cols, rows);

			if (prevCols > 0 && prevRows > 0) {
				// Preserva as células existentes que cabem na nova dimensão
				const copyCols = Math.min(prevCols, cols);
				const copyRows = Math.min(prevRows, rows);
				for (let y = 0; y < copyRows; y++) {
					for (let x = 0; x < copyCols; x++) {
						grid.current[y * cols + x] = prevCurrent[y * prevCols + x];
					}
				}
			} else {
				seedInitialGrid(grid);
			}

			draw();
		}

		function tick() {
			const { alive, changed } = stepGrid(grid);
			const totalCells = grid.cols * grid.rows;
			const minAlive = Math.max(18, Math.floor(totalCells * 0.025));

			if (injectCooldown > 0) {
				injectCooldown -= 1;
			}

			if (changed === 0 || (changed === lastChanged && changed <= 12)) {
				stagnantTicks += 1;
			} else {
				stagnantTicks = 0;
			}
			lastChanged = changed;

			// Reinjeta padrões discretos se o ambiente estiver quase vazio ou estagnado
			const shouldInject =
				injectCooldown === 0 && (alive < minAlive || stagnantTicks >= 10);

			if (shouldInject) {
				injectRandomPattern(grid);
				if (alive < minAlive * 0.5) {
					injectRandomPattern(grid);
				}
				stagnantTicks = 0;
				injectCooldown = 14;
			}

			draw();
		}

		function stopLoop() {
			if (intervalId !== null) {
				window.clearInterval(intervalId);
				intervalId = null;
			}
		}

		function syncLoop() {
			if (isVisible && isDocumentVisible && !reducedMotionQuery.matches) {
				if (intervalId === null) {
					intervalId = window.setInterval(tick, tickMs);
				}
			} else {
				stopLoop();
			}
		}

		readThemeColor();
		resize();

		const resizeObserver = new ResizeObserver(() => resize());
		resizeObserver.observe(canvas);

		const intersectionObserver = new IntersectionObserver(
			(entries) => {
				isVisible = entries[0]?.isIntersecting ?? true;
				syncLoop();
			},
			{ threshold: 0 }
		);
		intersectionObserver.observe(canvas);

		const themeObserver = new MutationObserver(() => {
			readThemeColor();
			draw();
		});
		themeObserver.observe(document.documentElement, {
			attributes: true,
			attributeFilter: ['data-theme'],
		});

		const handleVisibilityChange = () => {
			isDocumentVisible = !document.hidden;
			syncLoop();
		};
		document.addEventListener('visibilitychange', handleVisibilityChange);

		const handleMotionChange = () => syncLoop();
		reducedMotionQuery.addEventListener('change', handleMotionChange);

		syncLoop();

		return () => {
			stopLoop();
			resizeObserver.disconnect();
			intersectionObserver.disconnect();
			themeObserver.disconnect();
			document.removeEventListener('visibilitychange', handleVisibilityChange);
			reducedMotionQuery.removeEventListener('change', handleMotionChange);
		};
	});
</script>

<canvas bind:this={canvasEl} class="ca-canvas" aria-hidden="true"></canvas>

<style>
	.ca-canvas {
		position: absolute;
		inset: 0;
		z-index: 0;
		display: block;
		width: 100%;
		height: 100%;
		pointer-events: none;
	}
</style>
