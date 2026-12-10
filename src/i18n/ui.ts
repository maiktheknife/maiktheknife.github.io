export const languages = {
	de: 'Deutsch',
	en: 'English',
} as const;

export type Lang = keyof typeof languages;

export const defaultLang: Lang = 'de';

export const ogLocales: Record<Lang, string> = {
	de: 'de_DE',
	en: 'en_US',
};

export const ui = {
	de: {
		'meta.title': 'Max Menzel – Software & DevOps Engineer (Java, AWS)',
		'meta.description':
			'Software- & DevOps-Engineer mit 15+ Jahren IT-Erfahrung: Java-Backends mit Spring Boot, AWS-Architektur, Kubernetes und Infrastructure as Code.',
		'hero.tagline': 'Vom Code bis zum Cluster: Java-Entwicklung, AWS und Infrastructure as Code.',
		'hero.photoAlt': 'Porträt von Max Menzel',
		'cta.contact': 'Kontakt',
		'cta.cv': 'Lebenslauf (PDF)',
		'link.github': 'GitHub-Profil',
		'link.xing': 'XING-Profil',
		'link.linkedin': 'LinkedIn-Profil',
		'link.credly': 'Zertifikate auf Credly',
		'nav.language': 'Sprache wählen',
	},
	en: {
		'meta.title': 'Max Menzel – Software & DevOps Engineer (Java, AWS)',
		'meta.description':
			'Software & DevOps engineer with 15+ years in IT: Java backends with Spring Boot, AWS architecture, Kubernetes and infrastructure as code.',
		'hero.tagline': 'From code to cluster: Java development, AWS and infrastructure as code.',
		'hero.photoAlt': 'Portrait of Max Menzel',
		'cta.contact': 'Contact',
		'cta.cv': 'Résumé (PDF)',
		'link.github': 'GitHub profile',
		'link.xing': 'XING profile',
		'link.linkedin': 'LinkedIn profile',
		'link.credly': 'Certifications on Credly',
		'nav.language': 'Choose language',
	},
} as const satisfies Record<Lang, Record<string, string>>;

export type UiKey = keyof (typeof ui)[typeof defaultLang];

export function useTranslations(lang: Lang) {
	return (key: UiKey): string => ui[lang][key];
}

export function toLang(locale: string | undefined): Lang {
	return locale === 'en' ? 'en' : defaultLang;
}
