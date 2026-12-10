/**
 * Bilingual page and CV content. Source of truth for the copy is
 * .planning/03-inhalte.md; keep both in sync.
 *
 * Never name clients here: describe projects by industry and scope only.
 */
import type { Lang } from '../i18n/ui';

export type Localized = Record<Lang, string>;

export interface Project {
	title: Localized;
	period: Localized;
	team: Localized;
	situation: Localized;
	role: Localized;
	result: Localized;
	tech: string[];
}

export interface MoreProject {
	title: Localized;
	period: string;
	summary: Localized;
}

export interface Station {
	period: Localized;
	title: Localized;
	org: Localized;
	/** Short CV-only details; anonymous project summaries go here. */
	details?: Localized[];
}

export const keyFacts: Localized[] = [
	{ de: '15+ Jahre in der IT', en: '15+ years in IT' },
	{ de: 'AWS Certified Solutions Architect', en: 'AWS Certified Solutions Architect' },
	{ de: 'M.Sc. Angewandte Informatik', en: 'M.Sc. Applied Computer Science' },
	{ de: 'Lehre an der HTW Berlin', en: 'Teaching at HTW Berlin' },
];

export const about: Record<Lang, string[]> = {
	de: [
		'Ich bin seit 2010 in der IT: angefangen mit der Ausbildung zum Fachinformatiker, danach mehrere Jahre Anwendungsentwicklung und Betrieb von Java-EE-Anwendungen bei der Deutschen Rentenversicherung. Parallel zu Bachelor und Master in Angewandter Informatik an der HTW Berlin (Schwerpunkt Big Data) habe ich als Werkstudent bei adesso Java-Backends entwickelt.',
		'Heute arbeite ich als Software & DevOps Engineer in Kundenprojekten an der Schnittstelle von Entwicklung und Betrieb: Ich entwickle Microservices mit Java und Spring Boot, plane Infrastruktur auf AWS und automatisiere Deployment und Betrieb mit Terraform, Ansible und CI/CD-Pipelines. Mir ist wichtig, dass Systeme nicht nur laufen, sondern sich zuverlässig ausrollen, überwachen und aktualisieren lassen.',
		'Nebenbei betreue ich an der HTW Berlin Übungen zu Betriebssystemen.',
	],
	en: [
		"I have worked in IT since 2010: I started with an apprenticeship in application development, then spent several years building and running Java EE applications at Germany's federal pension insurance. Alongside my bachelor's and master's degrees in Applied Computer Science at HTW Berlin (focus: big data), I built Java backends as a working student at adesso.",
		"Today I work as a software & DevOps engineer on client projects where development meets operations: I build microservices with Java and Spring Boot, design infrastructure on AWS, and automate deployment and operations with Terraform, Ansible and CI/CD pipelines. I care about systems that don't just run, but can be rolled out, monitored and updated reliably.",
		'I also teach operating systems tutorials at HTW Berlin.',
	],
};

/** Short profile paragraph for the CV. */
export const cvProfile: Localized = {
	de: 'Software- und DevOps-Engineer mit über 15 Jahren IT-Erfahrung. Ich arbeite in Kundenprojekten an der Schnittstelle von Entwicklung und Betrieb: Ich entwickle Microservices mit Java und Spring Boot, plane Infrastruktur auf AWS und automatisiere Deployment und Betrieb mit Terraform, Ansible und CI/CD-Pipelines. Mir ist wichtig, dass Systeme nicht nur laufen, sondern sich zuverlässig ausrollen, überwachen und aktualisieren lassen.',
	en: "Software and DevOps engineer with more than 15 years in IT. I work on client projects where development meets operations: I build microservices with Java and Spring Boot, design infrastructure on AWS, and automate deployment and operations with Terraform, Ansible and CI/CD pipelines. I care about systems that don't just run, but can be rolled out, monitored and updated reliably.",
};

export const focusAreas: { title: Localized; text: Localized }[] = [
	{
		title: { de: 'Backend', en: 'Backend' },
		text: {
			de: 'Microservices und APIs mit Java, Spring Boot, Vert.x und Kotlin.',
			en: 'Microservices and APIs with Java, Spring Boot, Vert.x and Kotlin.',
		},
	},
	{
		title: { de: 'Cloud & Plattform', en: 'Cloud & platform' },
		text: {
			de: 'AWS (ECS, Lambda, CloudFront, API Gateway), Kubernetes und Docker.',
			en: 'AWS (ECS, Lambda, CloudFront, API Gateway), Kubernetes and Docker.',
		},
	},
	{
		title: { de: 'Automatisierung', en: 'Automation' },
		text: {
			de: 'Infrastructure as Code und Pipelines mit Terraform, Ansible, GitLab CI/CD und GitHub Actions.',
			en: 'Infrastructure as code and pipelines with Terraform, Ansible, GitLab CI/CD and GitHub Actions.',
		},
	},
];

export const projects: Project[] = [
	{
		title: {
			de: 'Betrieb und Patchmanagement für eine Sozialkasse',
			en: 'Operations and patch management for a social insurance fund',
		},
		period: { de: 'seit 2026', en: 'since 2026' },
		team: { de: 'Team von 4', en: 'team of 4' },
		situation: {
			de: 'Rund 50 Linux- und Unix-Server sowie Kubernetes- und Bare-Metal-Cluster sollen sicher, aktuell und nachvollziehbar betrieben werden.',
			en: 'Around 50 Linux and Unix servers plus Kubernetes and bare-metal clusters need to be run securely, kept up to date and stay auditable.',
		},
		role: { de: 'DevOps Engineer im Betriebsteam', en: 'DevOps engineer in the operations team' },
		result: {
			de: 'Patchen automatisiert mit Ansible: Pipelines in GitLab CI/CD laufen zeitgesteuert über Schedules und Cron statt manuell. Dazu Infrastruktur mit Terraform, Monitoring und Change-Management.',
			en: 'Patching automated with Ansible: GitLab CI/CD pipelines run on schedules and cron instead of by hand. Plus infrastructure with Terraform, monitoring and change management.',
		},
		tech: ['Ansible', 'Terraform', 'Kubernetes', 'Linux', 'VMware vSphere', 'GitLab CI/CD'],
	},
	{
		title: { de: 'Nachrichtenplattform für ein Medienhaus', en: 'News platform for a publishing house' },
		period: { de: '2023–2025', en: '2023–2025' },
		team: { de: 'Team von 8', en: 'team of 8' },
		situation: {
			de: 'Die Content-Plattform für Online-Nachrichten sollte technisch komplett neu aufgebaut werden.',
			en: 'The content platform for online news needed a complete technical rebuild.',
		},
		role: {
			de: 'Entwicklung der Microservices, AWS-Architektur, Deployment und Betrieb',
			en: 'Microservice development, AWS architecture, deployment and operations',
		},
		result: {
			de: '6 Microservices auf AWS, automatisierte Releases alle zwei Wochen, 8 angebundene Drittsysteme, u. a. CMS, automatische Textanalyse, Verwertungsgesellschaft, Paywall und Web-Analytics.',
			en: '6 microservices on AWS, automated releases every two weeks, 8 integrated third-party systems, including the CMS, automated text analysis, a copyright collecting society, paywall and web analytics.',
		},
		tech: ['Java', 'Vert.x', 'Node.js', 'AWS ECS', 'AWS Lambda', 'CloudFront', 'OpenSearch', 'Bitbucket Pipelines'],
	},
	{
		title: { de: 'Digitales Register im Gesundheitswesen', en: 'Digital register in healthcare' },
		period: { de: '2021', en: '2021' },
		team: { de: 'Team von 5', en: 'team of 5' },
		situation: {
			de: 'Ein bundesweites digitales Register mit sensiblen Gesundheitsdaten und hohen Sicherheitsanforderungen sollte neu entstehen.',
			en: 'A new nationwide digital register for sensitive health data, with strict security requirements.',
		},
		role: {
			de: 'Entwicklung der Services und Mitarbeit an Container-Plattform und Deployment',
			en: 'Service development and work on the container platform and deployment',
		},
		result: {
			de: 'Microservices mit Spring Boot und Kotlin auf Kubernetes, Daten in PostgreSQL.',
			en: 'Microservices with Spring Boot and Kotlin on Kubernetes, data in PostgreSQL.',
		},
		tech: ['Kotlin', 'Java', 'Spring Boot', 'PostgreSQL', 'Docker', 'Kubernetes'],
	},
	{
		title: {
			de: 'Plattform für eine internationale Technologiemesse',
			en: 'Platform for an international technology trade fair',
		},
		period: { de: '2018–2021', en: '2018–2021' },
		team: { de: 'Team von 5–8', en: 'team of 5–8' },
		situation: {
			de: 'Der Online-Auftritt einer großen Technologiemesse sollte neu aufgebaut und für weitere Messen wiederverwendbar werden.',
			en: 'The website of a major technology trade fair needed a relaunch that other fairs could reuse.',
		},
		role: {
			de: 'Backend-Entwicklung, Mitarbeit an Infrastruktur und Deployment',
			en: 'Backend development, work on infrastructure and deployment',
		},
		result: {
			de: 'Microservice-Plattform mit CMS-Anbindung; weitere Messeseiten migriert, Umzug von Bare Metal auf virtualisierte Server. In der Pandemie erweitert um ein Portal für digitale und hybride Messen mit Livestreams und 1:1-Videocalls.',
			en: 'Microservice platform connected to the CMS; further trade fair sites migrated, and the platform moved from bare metal to virtual servers. During the pandemic, extended with a portal for digital and hybrid fairs with live streams and 1:1 video calls.',
		},
		tech: ['Java', 'Spring Boot', 'Spring Cloud', 'Consul', 'Zuul', 'Redis', 'AWS', 'FirstSpirit', 'Ansible', 'Vagrant', 'Nginx', 'Jenkins'],
	},
];

export const moreProjects: MoreProject[] = [
	{
		title: {
			de: 'Self-Service-Bausteine für eine Cloud-Plattform',
			en: 'Self-service building blocks for a cloud platform',
		},
		period: '2025–2026',
		summary: {
			de: 'Terraform-Module, Deployment aus GitHub nach AWS per OIDC',
			en: 'Terraform modules, deployment from GitHub to AWS via OIDC',
		},
	},
	{
		title: { de: 'Digitalauftritt einer Finanzzeitung', en: 'Website of a financial newspaper' },
		period: '2022',
		summary: {
			de: 'Java-Microservices auf AWS, WordPress, GitLab CI',
			en: 'Java microservices on AWS, WordPress, GitLab CI',
		},
	},
];

const drv: Localized = { de: 'Deutsche Rentenversicherung Bund', en: 'German Federal Pension Insurance' };

export const experience: Station[] = [
	{
		period: { de: 'seit 11/2025', en: 'since 11/2025' },
		title: { de: 'DevOps Engineer', en: 'DevOps Engineer' },
		org: { de: 'just.nerds GmbH', en: 'just.nerds GmbH' },
		details: [
			{
				de: 'Betrieb und Patchmanagement für eine Sozialkasse: ~50 Server, Ansible, Terraform, Kubernetes, GitLab CI/CD',
				en: 'Operations and patch management for a social insurance fund: ~50 servers, Ansible, Terraform, Kubernetes, GitLab CI/CD',
			},
			{
				de: 'Self-Service-Bausteine für eine Cloud-Plattform: Terraform-Module, GitHub → AWS per OIDC',
				en: 'Self-service building blocks for a cloud platform: Terraform modules, GitHub → AWS via OIDC',
			},
		],
	},
	{
		period: { de: '01/2022 – 10/2025', en: '01/2022 – 10/2025' },
		title: { de: 'Software Engineer', en: 'Software Engineer' },
		org: { de: 'unitb consulting GmbH', en: 'unitb consulting GmbH' },
		details: [
			{
				de: 'Nachrichtenplattform für ein Medienhaus: 6 Microservices auf AWS (Java, Vert.x, Node.js), Releases alle zwei Wochen, 8 Drittsysteme',
				en: 'News platform for a publishing house: 6 microservices on AWS (Java, Vert.x, Node.js), releases every two weeks, 8 third-party systems',
			},
			{
				de: 'Digitalauftritt einer Finanzzeitung: Java-Microservices auf AWS, WordPress, GitLab CI',
				en: 'Website of a financial newspaper: Java microservices on AWS, WordPress, GitLab CI',
			},
		],
	},
	{
		period: { de: '04/2020 – 12/2021', en: '04/2020 – 12/2021' },
		title: { de: 'Software Engineer', en: 'Software Engineer' },
		org: { de: 'adesso SE', en: 'adesso SE' },
		details: [
			{
				de: 'Digitales Register im Gesundheitswesen: Spring Boot und Kotlin auf Kubernetes, PostgreSQL',
				en: 'Digital register in healthcare: Spring Boot and Kotlin on Kubernetes, PostgreSQL',
			},
			{
				de: 'Portal für digitale und hybride Messen mit Livestreams und 1:1-Videocalls',
				en: 'Portal for digital and hybrid trade fairs with live streams and 1:1 video calls',
			},
		],
	},
	{
		period: { de: '11/2016 – 03/2020', en: '11/2016 – 03/2020' },
		title: { de: 'Werkstudent Softwareentwicklung', en: 'Working student, software development' },
		org: { de: 'adesso SE', en: 'adesso SE' },
		details: [
			{
				de: 'Relaunch der Plattform einer internationalen Technologiemesse: Spring Boot/Cloud-Microservices, CMS-Anbindung, Ansible, Jenkins',
				en: 'Relaunch of the platform for an international technology trade fair: Spring Boot/Cloud microservices, CMS integration, Ansible, Jenkins',
			},
		],
	},
	{
		period: { de: '04/2014 – 10/2016', en: '04/2014 – 10/2016' },
		title: { de: 'Java-Kompetenzzentrum (JBoss EAP, Java EE)', en: 'Java competence centre (JBoss EAP, Java EE)' },
		org: drv,
	},
	{
		period: { de: '02/2013 – 03/2014', en: '02/2013 – 03/2014' },
		title: { de: 'Statistik und Datenbanken (Oracle APEX)', en: 'Statistics and databases (Oracle APEX)' },
		org: drv,
	},
	{
		period: { de: '09/2010 – 02/2013', en: '09/2010 – 02/2013' },
		title: {
			de: 'Ausbildung Fachinformatiker Anwendungsentwicklung (verkürzt)',
			en: 'Apprenticeship as IT specialist for application development (shortened)',
		},
		org: drv,
	},
];

export const education: Station[] = [
	{
		period: { de: '2017 – 2020', en: '2017 – 2020' },
		title: { de: 'M.Sc. Angewandte Informatik', en: 'M.Sc. Applied Computer Science' },
		org: { de: 'HTW Berlin, Schwerpunkt Big Data', en: 'HTW Berlin, focus: big data' },
	},
	{
		period: { de: '2014 – 2017', en: '2014 – 2017' },
		title: { de: 'B.Sc. Angewandte Informatik', en: 'B.Sc. Applied Computer Science' },
		org: {
			de: 'HTW Berlin, Schwerpunkte Mobile Anwendungen, Big Data',
			en: 'HTW Berlin, focus: mobile apps, big data',
		},
	},
];

export const teaching: Station = {
	period: { de: '2020 – 2022, seit 2023', en: '2020 – 2022, since 2023' },
	title: { de: 'Übungsleiter Betriebssysteme', en: 'Tutor for operating systems' },
	org: { de: 'HTW Berlin', en: 'HTW Berlin' },
};

export const certifications: string[] = [
	'AWS Certified Solutions Architect – Associate',
	'AWS Certified Cloud Practitioner',
];

/** Full skill list for the CV. */
export const skills: { label: Localized; items: string }[] = [
	{ label: { de: 'Sprachen', en: 'Languages' }, items: 'Java, Kotlin, Python, JavaScript, Bash' },
	{
		label: { de: 'Frameworks', en: 'Frameworks' },
		items: 'Spring Boot, Spring Cloud, Eclipse Vert.x, Node.js',
	},
	{
		label: { de: 'Cloud', en: 'Cloud' },
		items: 'AWS (ECS, ECR, Lambda, S3, CloudFront, API Gateway, DynamoDB, OpenSearch, ElastiCache, CloudWatch, WAF), Azure',
	},
	{
		label: { de: 'Infrastruktur', en: 'Infrastructure' },
		items: 'Terraform, Ansible, Docker, Kubernetes, VMware vSphere, Linux, Nginx, Tomcat',
	},
	{
		label: { de: 'CI/CD & Build', en: 'CI/CD & build' },
		items: 'GitLab CI/CD, GitHub Actions, Jenkins, Bitbucket Pipelines, Maven, Gradle',
	},
	{ label: { de: 'Datenbanken', en: 'Databases' }, items: 'PostgreSQL, Redis, Oracle' },
	{ label: { de: 'Methoden', en: 'Methods' }, items: 'Scrum, Infrastructure as Code, Release & Change Management' },
];

export const spokenLanguages: Localized[] = [
	{ de: 'Deutsch (Muttersprache)', en: 'German (native)' },
	{ de: 'Englisch (verhandlungssicher)', en: 'English (business fluent)' },
];

export const interests: Localized = {
	de: 'Klettern, Bouldern, Schwimmen, Tauchen',
	en: 'Climbing, bouldering, swimming, diving',
};
