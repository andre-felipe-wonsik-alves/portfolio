import { en } from './locales/en';
import { ptBR } from './locales/pt-BR';
import type { Dictionary, Locale } from './types';

export type { Dictionary, Locale, ProjectCopy } from './types';

export const DEFAULT_LOCALE: Locale = 'pt-BR';
export const LOCALES: readonly Locale[] = ['pt-BR', 'en'] as const;

export const LOCALE_META: Record<
	Locale,
	{ shortLabel: string; nativeName: string; href: string }
> = {
	'pt-BR': {
		shortLabel: 'PT',
		nativeName: 'Português (Brasil)',
		href: '/',
	},
	en: {
		shortLabel: 'EN',
		nativeName: 'English',
		href: '/en/',
	},
};

const DICTIONARIES: Record<Locale, Dictionary> = {
	'pt-BR': ptBR,
	en,
};

export function getDictionary(locale: Locale): Dictionary {
	return DICTIONARIES[locale] ?? DICTIONARIES[DEFAULT_LOCALE];
}
