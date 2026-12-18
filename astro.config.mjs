// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// One help site for every Saravanaa Group app. Public: never put runbooks, server details or internal notes here.
const product = (label, dir) => ({
	label,
	collapsed: true,
	items: [
		{ slug: `${dir}` },
		{ label: 'Getting started', items: [{ autogenerate: { directory: `${dir}/getting-started` } }] },
		{ label: 'How-to guides', items: [{ autogenerate: { directory: `${dir}/how-to` } }] },
		{ slug: `${dir}/faq` },
		{ slug: `${dir}/release-notes` },
	],
});

export default defineConfig({
	site: 'https://docs.saravanaagroup.com',
	integrations: [
		starlight({
			title: 'Help Centre',
			logo: { src: './src/assets/emblem.webp' },
			favicon: '/logos/rentcloud.svg',
			customCss: ['./src/styles/brand.css'],
			components: { Footer: './src/components/Footer.astro' },
			defaultLocale: 'root',
			locales: {
				root: { label: 'English', lang: 'en' },
				ta: { label: 'தமிழ்', lang: 'ta' },
			},
			lastUpdated: true,
			sidebar: [
				product('RentCloud', 'rentcloud'),
				product('SpaceCloud', 'spacecloud'),
				product('TaskCloud', 'taskcloud'),
				product('PayCloud', 'paycloud'),
				{ label: "What's new", slug: 'releases' },
				{ label: 'Security and trust', slug: 'security' },
			],
		}),
	],
});
