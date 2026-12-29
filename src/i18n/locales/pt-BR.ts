import type { Dictionary } from '../types';

export const ptBR: Dictionary = {
	meta: {
		title: 'André - Portfólio',
		description:
			'Meu portfólio pessoal.',
	},
	a11y: {
		skipToContent: 'Pular para o conteúdo principal',
		mainNav: 'Navegação principal',
		mobileMenuOpen: 'Abrir menu de navegação',
		mobileMenuClose: 'Fechar menu de navegação',
		themeToggleToLight: 'Ativar tema claro',
		themeToggleToDark: 'Ativar tema escuro',
		themeLightLabel: 'Claro',
		themeDarkLabel: 'Escuro',
		languageSwitcher: 'Seleção de idioma',
		externalLinkSuffix: '(abre em nova aba)',
	},
	nav: {
		about: 'Sobre mim',
		projects: 'Projetos',
		links: 'Links',
	},
	hero: {
		role: 'Estudante de Ciências da Computação',
		summary:
			'Um cara que gosta de computação e da maioria dos temas análogos a ela.',
		ctaProjects: 'Ver projetos',
		ctaLinks: 'Acessar links',
		metaRoleLabel: 'Atuação',
		metaAgeLabel: 'Idade',
		metaAgeUnit: 'anos',
		metaBornLabel: 'Nascimento',
		metaStatusLabel: 'Status',
		metaStatusValue: 'Graduando',
	},
	about: {
		title: 'Sobre mim',
		lead: 'Graduações',
		paragraphs: [
			'Graduado no Ensino médio Técnico Integrado na Universidade Tecnológica Federal do Paraná, garantindo-me o diploma de Técnico em Informática.',
			'Atualmente, graduando em Ciências da Computação, na Universidade Tecnológica Federal do Paraná.',
		],
		factsTitle: 'Ficha técnica',
		facts: {
			nameLabel: 'Nome',
			ageLabel: 'Idade',
			bornLabel: 'Nascimento',
			locationLabel: 'Local',
			locationValue: 'Campo Mourão, BR',
			focusLabel: 'Foco',
			focusValue: 'Backend / Infraestrutura',
		},
		experience: {
			title: 'Trabalhos / Projetos / Estágios',
			columns: {
				company: 'Empresa',
				location: 'Local',
				year: 'Ano',
				duration: 'Intervalo de tempo',
			},
			items: [
				{
					company: 'UTFPR',
					location: 'Campo Mourão, PR',
					year: '2022',
					duration: 'Jan — Dez',
				},
				{
					company: 'UTFPR',
					location: 'Campo Mourão, PR',
					year: '2023',
					duration: 'Jan — Dez',
				},
				{
					company: 'ATLA Ensino',
					location: 'Campo Mourão, PR',
					year: '2024',
					duration: 'Jun — Dez',
				},
				{
					company: 'ATLA Ensino',
					location: 'Campo Mourão, PR',
					year: '2025',
					duration: 'Jan — Dez',
				},
				{
					company: 'Beontag',
					location: 'Campo Mourão, PR',
					year: '2026',
					duration: 'Jan — Atual',
				},
			],
		},
	},
	projects: {
		title: 'Projetos',
		subtitle:
			'Alguns projetos pessoais que gostei de fazer.',
		repoLabel: 'Repositório',
		liveLabel: 'Demo',
		items: {
			alpha: {
				title: 'Homelab',
				summary:
					'Comprei um computador usado e o transformei em um servidor caseiro para hospedar algumas aplicações (incluindo esse site).',
				role: 'Dev Ops',
				imageAlt: 'Prévia do Projeto Alpha',
			},
			beta: {
				title: '3D Cellular Automata',
				summary:
					'Desenvolvido para a disciplina de METEP da faculdade, após uma série de leituras de artigos, implementei um autômato celular que evolui de maneira simples de acordo com o ambiente.',
				role: 'Pesquisa',
				imageAlt: 'Prévia do Projeto Beta',
			},
			gamma: {
				title: 'Geração de dados neurais artificiais',
				summary:
					'Desenvolvido para a disciplina de TESC da faculdade. Após uma pesquisa, encontrei o artigo "A neuronal population model based on cellular automata to simulate the electrical waves of the brain" e decidi implementar algo parecido, mas para lidar com ondas cerebrais de pessoas com epilepsia.',
				role: 'Pesquisa',
				imageAlt: 'Prévia do Projeto Gamma',
			},
			delta: {
				title: 'Countdown Chaos',
				summary:
					'Nossa submissão para a GMTK26 (maior Game Jam do mundo)',
				role: 'Jogo',
				imageAlt: 'Prévia do Projeto Delta',
			},
			teta: {
				title: 'Chronos Club',
				summary:
					'Primeiro jogo que desenvolvi e publiquei com meus amigos.',
				role: 'Jogo',
				imageAlt: 'Prévia do Projeto Delta',
			},
		},
	},
	links: {
		title: 'Links',
		subtitle:
			'Outros lugares que você pode encontrar coisas minhas.',
		openLabel: 'Abrir',
		descriptions: {
			github: 'Todos os meus projetos.',
			itch: 'Alguns jogos que desenvolvi com amigos.',
			notes: 'Meu jardim digital com todos meus estudos dos últimos anos.',
		},
	},
	footer: {
		backToTop: 'Topo'
	},
};
