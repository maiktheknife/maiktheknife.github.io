// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
	site: 'https://maiktheknife.github.io',
	i18n: {
		defaultLocale: 'de',
		locales: ['de', 'en'],
		routing: {
			prefixDefaultLocale: false,
		},
	},
	integrations: [
		sitemap({
			// CV pages are noindex print sources for the PDFs in public/files/.
			filter: (page) => !/\/cv\/$/.test(page),
			i18n: {
				defaultLocale: 'de',
				locales: { de: 'de-DE', en: 'en-US' },
			},
		}),
	],
});
