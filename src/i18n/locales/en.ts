import type { Dictionary } from '../types';

export const en: Dictionary = {
	meta: {
		title: 'André Felipe Wonsik Alves — Portfolio',
		description:
			'Minimalist brutalist personal portfolio of André Felipe Wonsik Alves. Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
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
		about: 'About',
		projects: 'Projects',
		links: 'Links',
	},
	hero: {
		eyebrow: '00 // PORTFOLIO',
		role: 'Lorem Ipsum Engineer',
		summary:
			'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.',
		ctaProjects: 'View projects',
		ctaLinks: 'Open links',
		metaRoleLabel: 'Role',
		metaAgeLabel: 'Age',
		metaAgeUnit: 'years old',
		metaBornLabel: 'Born',
		metaStatusLabel: 'Status',
		metaStatusValue: 'Lorem ipsum',
	},
	about: {
		index: '01',
		title: 'About',
		lead: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer nec odio. Praesent libero. Sed cursus ante dapibus diam.',
		paragraphs: [
			'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed nisi. Nulla quis sem at nibh elementum imperdiet. Duis sagittis ipsum. Praesent mauris. Fusce nec tellus sed augue semper porta. Mauris massa. Vestibulum lacinia arcu eget nulla.',
			'Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Curabitur sodales ligula in libero. Sed dignissim lacinia nunc. Curabitur tortor. Pellentesque nibh. Aenean quam.',
		],
		factsTitle: 'Specification sheet',
		facts: {
			nameLabel: 'Name',
			ageLabel: 'Age',
			bornLabel: 'Born',
			locationLabel: 'Base',
			locationValue: 'Lorem Ipsum, BR',
			focusLabel: 'Focus',
			focusValue: 'Lorem / Ipsum / Dolor',
		},
		experience: {
			title: 'Work / Projects / Internships',
			columns: {
				company: 'Company',
				location: 'Location',
				year: 'Year',
				duration: 'Time span',
			},
			items: [
				{
					company: 'Lorem Ipsum Tech',
					location: 'Curitiba, BR',
					year: '2026',
					duration: 'Jan — Present',
				},
				{
					company: 'Dolor Sit Labs',
					location: 'Remote',
					year: '2025',
					duration: 'Mar — Nov',
				},
				{
					company: 'Consectetur Studio',
					location: 'Lorem Ipsum, BR',
					year: '2024',
					duration: 'Jun — Dec',
				},
			],
		},
	},
	projects: {
		index: '02',
		title: 'Projects',
		subtitle:
			'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Selected sample experiments and applications.',
		repoLabel: 'Repository',
		liveLabel: 'Live',
		items: {
			alpha: {
				title: 'Project Alpha',
				summary:
					'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Proin viverra, ligula sit amet ultrices semper, ligula arcu tristique sapien, a accumsan nisi mauris ac eros.',
				role: 'Lorem / Ipsum',
				imageAlt: 'Project Alpha preview',
			},
			beta: {
				title: 'Project Beta',
				summary:
					'Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis.',
				role: 'Dolor / Sit Amet',
				imageAlt: 'Project Beta preview',
			},
			gamma: {
				title: 'Project Gamma',
				summary:
					'Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt.',
				role: 'Consectetur / Elit',
				imageAlt: 'Project Gamma preview',
			},
			delta: {
				title: 'Project Delta',
				summary:
					'Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis suscipit laboriosam, nisi ut aliquid ex ea commodi consequatur.',
				role: 'Tempor / Labore',
				imageAlt: 'Project Delta preview',
			},
		},
	},
	links: {
		index: '03',
		title: 'Links',
		subtitle:
			'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Channels and external references.',
		openLabel: 'Open',
		descriptions: {
			github: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
			linkedin: 'Sed do eiusmod tempor incididunt ut labore et dolore.',
			email: 'Ut enim ad minim veniam, quis nostrud exercitation.',
			x: 'Duis aute irure dolor in reprehenderit in voluptate.',
			notes: 'Excepteur sint occaecat cupidatat non proident.',
		},
	},
	footer: {
		backToTop: 'Top',
	},
};
