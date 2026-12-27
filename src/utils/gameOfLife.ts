export type CellCoord = readonly [dx: number, dy: number];

export interface GridState {
	cols: number;
	rows: number;
	current: Uint8Array;
	next: Uint8Array;
}

export interface StepResult {
	alive: number;
	changed: number;
}

/**
 * Padrões clássicos do Conway's Game of Life (coordenadas relativas).
 */
const GLIDER_SE: readonly CellCoord[] = [
	[1, 0],
	[2, 1],
	[0, 2],
	[1, 2],
	[2, 2],
];

const GLIDER_SW: readonly CellCoord[] = [
	[1, 0],
	[0, 1],
	[0, 2],
	[1, 2],
	[2, 2],
];

const GLIDER_NE: readonly CellCoord[] = [
	[0, 0],
	[1, 0],
	[2, 0],
	[2, 1],
	[1, 2],
];

const GLIDER_NW: readonly CellCoord[] = [
	[0, 0],
	[1, 0],
	[2, 0],
	[0, 1],
	[1, 2],
];

const R_PENTOMINO: readonly CellCoord[] = [
	[1, 0],
	[2, 0],
	[0, 1],
	[1, 1],
	[1, 2],
];

const ACORN: readonly CellCoord[] = [
	[1, 0],
	[3, 1],
	[0, 2],
	[1, 2],
	[4, 2],
	[5, 2],
	[6, 2],
];

const LWSS_E: readonly CellCoord[] = [
	[1, 0],
	[4, 0],
	[0, 1],
	[0, 2],
	[4, 2],
	[0, 3],
	[1, 3],
	[2, 3],
	[3, 3],
];

const BLINKER_H: readonly CellCoord[] = [
	[0, 0],
	[1, 0],
	[2, 0],
];

const TOAD: readonly CellCoord[] = [
	[1, 0],
	[2, 0],
	[3, 0],
	[0, 1],
	[1, 1],
	[2, 1],
];

export const REINJECT_PATTERNS: readonly (readonly CellCoord[])[] = [
	GLIDER_SE,
	GLIDER_SW,
	GLIDER_NE,
	GLIDER_NW,
	R_PENTOMINO,
	LWSS_E,
	TOAD,
];

const INITIAL_PATTERNS: readonly (readonly CellCoord[])[] = [
	R_PENTOMINO,
	ACORN,
	GLIDER_SE,
	GLIDER_SW,
	GLIDER_NE,
	GLIDER_NW,
	LWSS_E,
	BLINKER_H,
	TOAD,
];

export function createGrid(cols: number, rows: number): GridState {
	const size = Math.max(0, cols * rows);
	return {
		cols,
		rows,
		current: new Uint8Array(size),
		next: new Uint8Array(size),
	};
}

/**
 * Estampa um padrão respeitando bordas rígidas (células fora do limite são ignoradas).
 */
export function stampPattern(
	grid: GridState,
	pattern: readonly CellCoord[],
	originX: number,
	originY: number
): void {
	const { cols, rows, current } = grid;
	for (const [dx, dy] of pattern) {
		const x = originX + dx;
		const y = originY + dy;
		if (x >= 0 && x < cols && y >= 0 && y < rows) {
			current[y * cols + x] = 1;
		}
	}
}

/**
 * Calcula a faixa horizontal de spawn priorizando o lado direito da seção,
 * mantendo o tabuleiro inteiro livre para as células percorrerem.
 */
function getRightSpawnRange(cols: number, patternWidth: number): [number, number] {
	const safeMax = Math.max(2, cols - patternWidth - 2);
	if (cols < 24) {
		return [2, safeMax];
	}
	const rightStart = Math.min(safeMax, Math.floor(cols * 0.52));
	return [rightStart, safeMax];
}

/**
 * Popula a grade inicial concentrando a população no lado direito da seção,
 * mas deixando toda a área livre para os padrões viajarem.
 */
export function seedInitialGrid(grid: GridState): void {
	const { cols, rows, current } = grid;
	if (cols < 4 || rows < 4) return;

	current.fill(0);

	// Semeadura esparsa concentrada à direita (transição suave a partir do meio)
	const activeStart = cols < 24 ? 0 : Math.floor(cols * 0.45);
	const span = Math.max(1, cols - activeStart);

	for (let y = 0; y < rows; y++) {
		const rowOffset = y * cols;
		for (let x = activeStart; x < cols; x++) {
			const progress = (x - activeStart) / span; // 0 no início da zona → 1 na direita
			const density = 0.015 + progress * 0.085;
			if (Math.random() < density) {
				current[rowOffset + x] = 1;
			}
		}
	}

	// Adiciona padrões estruturados focados no lado direito
	const [minX, maxX] = getRightSpawnRange(cols, 7);
	const patternCount = Math.max(3, Math.floor((span * rows) / 900));
	for (let i = 0; i < patternCount; i++) {
		const pattern =
			INITIAL_PATTERNS[Math.floor(Math.random() * INITIAL_PATTERNS.length)];
		const x = minX + Math.floor(Math.random() * (maxX - minX + 1));
		const y = Math.floor(Math.random() * Math.max(1, rows - 5));
		stampPattern(grid, pattern, x, y);
	}
}

/**
 * Injeta um padrão discreto aleatório (glider, R-pentomino, etc.) priorizando
 * o lado direito da seção, sem impedir que ele viaje pelo restante da Hero.
 */
export function injectRandomPattern(grid: GridState): void {
	const { cols, rows } = grid;
	if (cols < 8 || rows < 6) return;

	const pattern =
		REINJECT_PATTERNS[Math.floor(Math.random() * REINJECT_PATTERNS.length)];

	const [minX, maxX] = getRightSpawnRange(cols, 6);
	const maxY = Math.max(2, rows - 6);
	const originX = minX + Math.floor(Math.random() * (maxX - minX + 1));
	const originY = 2 + Math.floor(Math.random() * (maxY - 2 + 1));

	stampPattern(grid, pattern, originX, originY);
}

/**
 * Avança uma geração do Conway's Game of Life com bordas rígidas
 * (vizinhos fora dos limites da grade são considerados mortos).
 */
export function stepGrid(grid: GridState): StepResult {
	const { cols, rows, current, next } = grid;
	let alive = 0;
	let changed = 0;

	for (let y = 0; y < rows; y++) {
		const yOffset = y * cols;
		const hasTop = y > 0;
		const hasBottom = y < rows - 1;

		for (let x = 0; x < cols; x++) {
			const hasLeft = x > 0;
			const hasRight = x < cols - 1;
			let neighbors = 0;

			if (hasTop) {
				const topOffset = yOffset - cols;
				if (hasLeft) neighbors += current[topOffset + x - 1];
				neighbors += current[topOffset + x];
				if (hasRight) neighbors += current[topOffset + x + 1];
			}

			if (hasLeft) neighbors += current[yOffset + x - 1];
			if (hasRight) neighbors += current[yOffset + x + 1];

			if (hasBottom) {
				const bottomOffset = yOffset + cols;
				if (hasLeft) neighbors += current[bottomOffset + x - 1];
				neighbors += current[bottomOffset + x];
				if (hasRight) neighbors += current[bottomOffset + x + 1];
			}

			const idx = yOffset + x;
			const isAlive = current[idx] === 1;
			const nextAlive =
				neighbors === 3 || (isAlive && neighbors === 2) ? 1 : 0;

			next[idx] = nextAlive;
			if (nextAlive === 1) alive += 1;
			if (nextAlive !== current[idx]) changed += 1;
		}
	}

	grid.current = next;
	grid.next = current;

	return { alive, changed };
}
