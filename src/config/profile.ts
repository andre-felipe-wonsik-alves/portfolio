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
	repoUrl?: string;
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
		year: '2025',
		stack: ['Docker', 'Firewall', 'Cloudflare', 'DNS'],
		repoUrl: 'https://github.com/example/projeto-alpha',
	},
	{
		id: 'beta',
		index: '02',
		year: '2025',
		stack: ['Godot'],
		repoUrl: 'https://github.com/andre-felipe-wonsik-alves/3d-cellular-automata',
	},
	{
		id: 'gamma',
		index: '03',
		year: '2026',
		stack: ['Python', 'Jupyter'],
		repoUrl: 'https://github.com/andre-felipe-wonsik-alves/neural-ca',
	},
	{
		id: 'delta',
		index: '04',
		year: '2026',
		stack: ['Godot'],
		liveUrl: 'https://enerzilius.itch.io/countdown-chaos'
	},
		{
		id: 'teta',
		index: '05',
		year: '2025',
		stack: ['Godot'],
		liveUrl: 'https://enerzilius.itch.io/chronos-club'
	},

];

export const SOCIAL_LINKS: SocialLinkItem[] = [
	{
		id: 'github',
		index: '>',
		label: 'GitHub',
		handle: '@andre-felipe-wonsik-alves',
		url: 'https://github.com/andre-felipe-wonsik-alves',
		external: true,
	},
	{
		id: 'itch',
		index: '>',
		label: 'Itch.io',
		handle: '@andrefwalves',
		url: 'https://andrefwalves.itch.io/',
		external: true,
	},
	{
		id: 'notes',
		index: '>',
		label: 'Zettelkasten',
		handle: 'zettelkasten.andrewonsik.com',
		url: 'https://zettelkasten.andrewonsik.com.br',
		external: true,
	},
];
