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
		'meta.title': 'Max Menzel – Software & DevOps Engineer in Berlin (Java, AWS)',
		'meta.description':
			'Software & DevOps Engineer in Berlin, remote oder hybrid: 15+ Jahre IT-Erfahrung mit Java-Backends, Spring Boot, AWS, Kubernetes und Infrastructure as Code.',
		'hero.tagline': 'Vom Code bis zum Cluster: Java-Entwicklung, AWS und Infrastructure as Code.',
		'hero.photoAlt': 'Porträt von Max Menzel',
		'hero.stack': 'Kernstack',
		'hero.location': 'Berlin · remote oder hybrid',
		'cta.contact': 'Kontakt',
		'cta.cv': 'Lebenslauf (PDF)',
		'link.github': 'GitHub-Profil',
		'link.xing': 'XING-Profil',
		'link.credly': 'Zertifikate auf Credly',
		'nav.language': 'Sprache wählen',
		'nav.main': 'Hauptnavigation',
		'nav.about': 'Über mich',
		'nav.focus': 'Schwerpunkte',
		'nav.projects': 'Projekte',
		'nav.experience': 'Werdegang',
		'nav.contact': 'Kontakt',
		'nav.home': 'Zur Startseite',
		'facts.heading': 'Auf einen Blick',
		'about.heading': 'Über mich',
		'focus.heading': 'Schwerpunkte',
		'projects.heading': 'Ausgewählte Projekte',
		'projects.situation': 'Ausgangslage',
		'projects.role': 'Rolle',
		'projects.result': 'Ergebnis',
		'projects.tech': 'Technologien',
		'projects.more': 'Weitere Projekte',
		'experience.heading': 'Werdegang',
		'experience.work': 'Beruf',
		'experience.education': 'Studium',
		'experience.teaching': 'Lehre',
		'certs.heading': 'Zertifikate',
		'certs.credly': 'Alle Badges auf Credly',
		'contact.heading': 'Kontakt',
		'contact.text': 'Sie haben eine passende Position oder ein spannendes Projekt? Schreiben Sie mir gern.',
		'contact.email': 'E-Mail schreiben',
		'footer.earlier': 'Früher: Android-Apps und Kotlin-Bibliotheken (2015–2018), zu finden auf',
		'footer.interests': 'Abseits der Tastatur: Klettern, Bouldern, Schwimmen und Tauchen.',
		'footer.imprint': 'Impressum',
		'footer.privacy': 'Datenschutz',
		'cv.title': 'Lebenslauf Max Menzel – Software & DevOps Engineer',
		'cv.description': 'Lebenslauf von Max Menzel, Software & DevOps Engineer.',
		'cv.profile': 'Profil',
		'cv.skills': 'Kenntnisse',
		'cv.experience': 'Berufserfahrung',
		'cv.education': 'Studium',
		'cv.teaching': 'Lehre',
		'cv.certs': 'Zertifikate',
		'cv.languages': 'Sprachen',
		'cv.interests': 'Interessen',
	},
	en: {
		'meta.title': 'Max Menzel – Software & DevOps Engineer (Java, AWS, Kubernetes)',
		'meta.description':
			'Software & DevOps engineer in Berlin, remote or hybrid: 15+ years in IT with Java backends, Spring Boot, AWS, Kubernetes and infrastructure as code.',
		'hero.tagline': 'From code to cluster: Java development, AWS and infrastructure as code.',
		'hero.photoAlt': 'Portrait of Max Menzel',
		'hero.stack': 'Core stack',
		'hero.location': 'Berlin · remote or hybrid',
		'cta.contact': 'Contact',
		'cta.cv': 'CV (PDF)',
		'link.github': 'GitHub profile',
		'link.xing': 'XING profile',
		'link.credly': 'Certifications on Credly',
		'nav.language': 'Choose language',
		'nav.main': 'Main navigation',
		'nav.about': 'About',
		'nav.focus': 'Focus',
		'nav.projects': 'Projects',
		'nav.experience': 'Experience',
		'nav.contact': 'Contact',
		'nav.home': 'Back to home page',
		'facts.heading': 'At a glance',
		'about.heading': 'About me',
		'focus.heading': 'Focus areas',
		'projects.heading': 'Selected projects',
		'projects.situation': 'Challenge',
		'projects.role': 'Role',
		'projects.result': 'Result',
		'projects.tech': 'Technologies',
		'projects.more': 'More projects',
		'experience.heading': 'Experience',
		'experience.work': 'Work',
		'experience.education': 'Education',
		'experience.teaching': 'Teaching',
		'certs.heading': 'Certifications',
		'certs.credly': 'All badges on Credly',
		'contact.heading': 'Contact',
		'contact.text': "Have a role or project that might be a good fit? I'd be glad to hear from you.",
		'contact.email': 'Send an email',
		'footer.earlier': 'Earlier: Android apps and Kotlin libraries (2015–2018), available on',
		'footer.interests': 'Away from the keyboard: climbing, bouldering, swimming and diving.',
		'footer.imprint': 'Legal notice (German)',
		'footer.privacy': 'Privacy policy (German)',
		'cv.title': 'CV Max Menzel – Software & DevOps Engineer',
		'cv.description': 'CV of Max Menzel, software & DevOps engineer.',
		'cv.profile': 'Profile',
		'cv.skills': 'Skills',
		'cv.experience': 'Work experience',
		'cv.education': 'Education',
		'cv.teaching': 'Teaching',
		'cv.certs': 'Certifications',
		'cv.languages': 'Languages',
		'cv.interests': 'Interests',
	},
} as const satisfies Record<Lang, Record<string, string>>;

export type UiKey = keyof (typeof ui)[typeof defaultLang];

export function useTranslations(lang: Lang) {
	return (key: UiKey): string => ui[lang][key];
}

export function toLang(locale: string | undefined): Lang {
	return locale === 'en' ? 'en' : defaultLang;
}
