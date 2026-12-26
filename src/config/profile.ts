export interface ProfileConfig {
	fullName: string;
	monogram: string;
	birthYear: number;
	/** Opcional: descomente e defina (1–12) para cálculo exato de aniversário */
	birthMonth?: number;
	/** Opcional: descomente e defina (1–31) para cálculo exato de aniversário */
	birthDay?: number;
}

export interface ProjectItem {
	id: string;
	index: string;
	year: string;
	stack: string[];
	repoUrl: string;
	liveUrl?: string;
	/**
	 * Opcional: URL externa de imagem (ex.: S3 bucket) a ser carregada no futuro.
	 * Enquanto não estiver definida, o card renderiza layout puramente tipográfico.
	 */
	imageUrl?: string;
}

export interface SocialLinkItem {
	id: string;
	index: string;
	label: string;
	handle: string;
	url: string;
	external: boolean;
}

export const PROFILE: ProfileConfig = {
	fullName: 'André F. Wonsik Alves',
	monogram: '',
	birthYear: 2005,
	birthMonth: 7,
	birthDay: 20,
};

export const PROJECTS: ProjectItem[] = [
	{
		id: 'alpha',
		index: '01',
		year: '2026',
		stack: ['TypeScript', 'Astro', 'Svelte'],
		repoUrl: 'https://github.com/example/projeto-alpha',
		liveUrl: 'https://example.com/alpha',
	},
	{
		id: 'beta',
		index: '02',
		year: '2026',
		stack: ['Go', 'PostgreSQL', 'Docker'],
		repoUrl: 'https://github.com/example/projeto-beta',
	},
	{
		id: 'gamma',
		index: '03',
		year: '2025',
		stack: ['Rust', 'WebAssembly', 'CLI'],
		repoUrl: 'https://github.com/example/projeto-gamma',
		liveUrl: 'https://example.com/gamma',
	},
	{
		id: 'delta',
		index: '04',
		year: '2025',
		stack: ['Node.js', 'SQLite', 'REST'],
		repoUrl: 'https://github.com/example/projeto-delta',
	},
];

export const SOCIAL_LINKS: SocialLinkItem[] = [
	{
		id: 'github',
		index: '01',
		label: 'GitHub',
		handle: '@andre-example',
		url: 'https://github.com/example',
		external: true,
	},
	{
		id: 'linkedin',
		index: '02',
		label: 'LinkedIn',
		handle: 'in/andre-example',
		url: 'https://linkedin.com/in/example',
		external: true,
	},
	{
		id: 'email',
		index: '03',
		label: 'Email',
		handle: 'contato@example.com',
		url: 'mailto:contato@example.com',
		external: false,
	},
	{
		id: 'x',
		index: '04',
		label: 'X / Twitter',
		handle: '@andre_example',
		url: 'https://x.com/example',
		external: true,
	},
	{
		id: 'notes',
		index: '05',
		label: 'Notes / Blog',
		handle: 'notes.example.com',
		url: 'https://example.com/notes',
		external: true,
	},
];
