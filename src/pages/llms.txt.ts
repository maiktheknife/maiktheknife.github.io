/**
 * /llms.txt (https://llmstxt.org): a short factual summary for AI assistants,
 * generated from the same data as the page so it cannot drift.
 * Facts and links only, no instructions to the reader.
 */
import type { APIRoute } from 'astro';
import { SITE } from '../config';
import { certifications, focusAreas, keyFacts, moreProjects, projects } from '../data/profile';

const linkLabels: Record<keyof typeof SITE.links, string> = {
	github: 'GitHub',
	xing: 'XING',
	credly: 'Credly (certification badges)',
};

export const GET: APIRoute = () => {
	const home = `${SITE.url}/`;
	const lines = [
		`# ${SITE.name}`,
		'',
		`> ${SITE.name} is a ${SITE.role} based in Berlin, Germany, working remote or hybrid. ` +
			'He builds Java/Spring Boot microservices, designs AWS infrastructure and automates ' +
			'deployment and operations with Terraform, Ansible, Kubernetes and CI/CD.',
		'',
		`Key facts: ${keyFacts.map((f) => f.en).join('; ')}.`,
		'',
		'## Profile',
		'',
		`- [Portfolio (English)](${home}en/): about, focus areas, projects, experience, certifications`,
		`- [Portfolio (German)](${home}): same content in German`,
		SITE.cv.en && `- [CV (PDF, English)](${new URL(SITE.cv.en, SITE.url).href})`,
		SITE.cv.de && `- [Lebenslauf (PDF, German)](${new URL(SITE.cv.de, SITE.url).href})`,
		'',
		'## Focus areas',
		'',
		...focusAreas.map((a) => `- ${a.title.en}: ${a.text.en}`),
		'',
		'## Selected projects (clients anonymised)',
		'',
		...projects.map((p) => `- ${p.title.en} (${p.period.en}, ${p.team.en}): ${p.result.en}`),
		...moreProjects.map((p) => `- ${p.title.en} (${p.period}): ${p.summary.en}`),
		'',
		'## Certifications',
		'',
		...certifications.map((c) => `- ${c}`),
		'',
		'## Contact and profiles',
		'',
		SITE.email && `- Email: ${SITE.email}`,
		...Object.entries(SITE.links)
			.filter(([, url]) => url)
			.map(([key, url]) => `- ${linkLabels[key as keyof typeof SITE.links]}: ${url}`),
		'',
	];

	return new Response(lines.join('\n'), {
		headers: { 'Content-Type': 'text/plain; charset=utf-8' },
	});
};
