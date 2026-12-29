import type { Dictionary } from '../types';

export const en: Dictionary = {
	meta: {
		title: 'André - Portfolio',
		description: 'My personal portfolio.',
	},
	a11y: {
		skipToContent: 'Skip to main content',
		mainNav: 'Main navigation',
		mobileMenuOpen: 'Open navigation menu',
		mobileMenuClose: 'Close navigation menu',
		themeToggleToLight: 'Switch to light theme',
		themeToggleToDark: 'Switch to dark theme',
		themeLightLabel: 'Light',
		themeDarkLabel: 'Dark',
		languageSwitcher: 'Language selection',
		externalLinkSuffix: '(opens in a new tab)',
	},
	nav: {
		about: 'About me',
		projects: 'Projects',
		links: 'Links',
	},
	hero: {
		role: 'Computer Science Student',
		summary:
			'Just a guy who likes computing and most topics around it.',
		ctaProjects: 'See projects',
		ctaLinks: 'Open links',
		metaRoleLabel: 'Role',
		metaAgeLabel: 'Age',
		metaAgeUnit: 'years old',
		metaBornLabel: 'Born',
		metaStatusLabel: 'Status',
		metaStatusValue: 'Undergrad',
	},
	about: {
		title: 'About me',
		lead: 'Education',
		paragraphs: [
			'Graduated from technical high school at Universidade Tecnológica Federal do Paraná (UTFPR) with a diploma as an IT Technician.',
			'Currently studying Computer Science at Universidade Tecnológica Federal do Paraná (UTFPR).',
		],
		factsTitle: 'Quick facts',
		facts: {
			nameLabel: 'Name',
			ageLabel: 'Age',
			bornLabel: 'Born',
			locationLabel: 'Location',
			locationValue: 'Campo Mourão, BR',
			focusLabel: 'Focus',
			focusValue: 'Backend / Infrastructure',
		},
		experience: {
			title: 'Work / Projects / Internships',
			columns: {
				company: 'Company',
				location: 'Location',
				year: 'Year',
				duration: 'Period',
			},
			items: [
				{
					company: 'UTFPR',
					location: 'Campo Mourão, PR',
					year: '2022',
					duration: 'Jan — Dec',
				},
				{
					company: 'UTFPR',
					location: 'Campo Mourão, PR',
					year: '2023',
					duration: 'Jan — Dec',
				},
				{
					company: 'ATLA Ensino',
					location: 'Campo Mourão, PR',
					year: '2024',
					duration: 'Jun — Dec',
				},
				{
					company: 'ATLA Ensino',
					location: 'Campo Mourão, PR',
					year: '2025',
					duration: 'Jan — Dec',
				},
				{
					company: 'Beontag',
					location: 'Campo Mourão, PR',
					year: '2026',
					duration: 'Jan — Present',
				},
			],
		},
	},
	projects: {
		title: 'Projects',
		subtitle: 'Some personal projects I enjoyed building.',
		repoLabel: 'Repository',
		liveLabel: 'View',
		items: {
			alpha: {
				title: 'Homelab',
				summary:
					'I bought a used computer and turned it into a home server to host some apps (including this website).',
				role: 'DevOps',
				imageAlt: 'Homelab project preview',
			},
			beta: {
				title: '3D Cellular Automata',
				summary:
					'Built for a college class (METEP). After reading some papers, I implemented a cellular automaton that evolves in a simple way based on its environment.',
				role: 'Research',
				imageAlt: '3D Cellular Automata preview',
			},
			gamma: {
				title: 'Artificial Neural Data Generation',
				summary:
					'Built for a college class (TESC). After some research, I found the paper "A neuronal population model based on cellular automata to simulate the electrical waves of the brain" and decided to build something similar, focused on brain waves of people with epilepsy.',
				role: 'Research',
				imageAlt: 'Artificial Neural Data Generation preview',
			},
			delta: {
				title: 'Countdown Chaos',
				summary:
					'Our entry for GMTK26 (the biggest Game Jam in the world).',
				role: 'Game',
				imageAlt: 'Countdown Chaos preview',
			},
			teta: {
				title: 'Chronos Club',
				summary:
					'The first game I made and published with my friends.',
				role: 'Game',
				imageAlt: 'Chronos Club preview',
			},
		},
	},
	links: {
		title: 'Links',
		subtitle: 'Other places where you can find my stuff.',
		openLabel: 'Open',
		descriptions: {
			github: 'All my projects.',
			itch: 'Some games I made with friends.',
			notes: 'My digital garden with all my study notes from the past few years.',
		},
	},
	footer: {
		backToTop: 'Top',
	},
};
