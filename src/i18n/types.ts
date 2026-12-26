export type Locale = 'pt-BR' | 'en';

export interface ProjectCopy {
	title: string;
	summary: string;
	role: string;
	imageAlt?: string;
}

export interface Dictionary {
	meta: {
		title: string;
		description: string;
	};
	a11y: {
		skipToContent: string;
		mainNav: string;
		mobileMenuOpen: string;
		mobileMenuClose: string;
		themeToggleToLight: string;
		themeToggleToDark: string;
		themeLightLabel: string;
		themeDarkLabel: string;
		languageSwitcher: string;
		externalLinkSuffix: string;
	};
	nav: {
		about: string;
		projects: string;
		links: string;
	};
	hero: {
		eyebrow: string;
		role: string;
		summary: string;
		ctaProjects: string;
		ctaLinks: string;
		metaRoleLabel: string;
		metaAgeLabel: string;
		metaAgeUnit: string;
		metaBornLabel: string;
		metaStatusLabel: string;
		metaStatusValue: string;
	};
	about: {
		index: string;
		title: string;
		lead: string;
		paragraphs: string[];
		factsTitle: string;
		facts: {
			nameLabel: string;
			ageLabel: string;
			bornLabel: string;
			locationLabel: string;
			locationValue: string;
			focusLabel: string;
			focusValue: string;
		};
	};
	projects: {
		index: string;
		title: string;
		subtitle: string;
		repoLabel: string;
		liveLabel: string;
		items: Record<string, ProjectCopy>;
	};
	links: {
		index: string;
		title: string;
		subtitle: string;
		openLabel: string;
		descriptions: Record<string, string>;
	};
	footer: {
		backToTop: string;
	};
}
