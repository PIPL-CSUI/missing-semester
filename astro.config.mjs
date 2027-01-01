// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
	site: 'https://missing.csui.me',
	trailingSlash: 'never',
	integrations: [
		starlight({
			title: 'Missing Semester',
			description: 'The supposedly missing semester of Your CS education.',
			locales: { root: { label: 'Bahasa Indonesia', lang: 'id-ID' } },
			social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/PIPL-CSUI/missing-semester' }],
			editLink: { baseUrl: 'https://github.com/PIPL-CSUI/missing-semester/edit/main/' },
			sidebar: [
				{ slug: 'index' },
				{ slug: 'gsgs' },
				{ slug: 'filesystem' },
				{ label: '3. Command Line', items: [{ autogenerate: { directory: 'command-line' } }] },
				{ slug: 'git' },
				{ slug: 'error' },
				{ slug: 'ssh' },
			],
		}),
	],
});
