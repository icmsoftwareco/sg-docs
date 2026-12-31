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
		...(dir === 'rent' ? [{ label: 'Guides for owners', items: [{ autogenerate: { directory: `${dir}/guides` } }] }] : []),
		{ slug: `${dir}/faq` },
		{ slug: `${dir}/release-notes` },
	],
});

export default defineConfig({
	site: 'https://docs.saravcloud.com',
	integrations: [
		starlight({
			title: 'Help Centre',
			logo: { light: './src/assets/brand/saravcloud-light.png', dark: './src/assets/brand/saravcloud-dark.png', alt: 'SaravCloud' },
			favicon: '/logos/saravcloud-rent-icon.png',
			customCss: ['./src/styles/brand.css'],
			components: { Footer: './src/components/Footer.astro' },
			routeMiddleware: './src/routeData.ts',
			description: 'Guides, quick answers and release notes for SaravCloud Rent, SaravCloud Space, SaravCloud Tasks, SaravCloud Pay, SaravCloud SiteOps, SaravCloud Drive, SaravCloud Mail and SaravCloud Sign by Saravanaa Group.',
			head: [
				{ tag: 'meta', attrs: { property: 'og:image', content: 'https://docs.saravcloud.com/og.png' } },
				{ tag: 'meta', attrs: { property: 'og:image:width', content: '1200' } },
				{ tag: 'meta', attrs: { property: 'og:image:height', content: '630' } },
				{ tag: 'meta', attrs: { name: 'twitter:card', content: 'summary_large_image' } },
				{ tag: 'meta', attrs: { name: 'twitter:image', content: 'https://docs.saravcloud.com/og.png' } },
				{ tag: 'meta', attrs: { name: 'theme-color', content: '#0c0b0b' } },
				{
					tag: 'script',
					attrs: { type: 'application/ld+json' },
					content: JSON.stringify({
						'@context': 'https://schema.org',
						'@graph': [
							{
								'@type': 'Organization',
								'@id': 'https://saravcloud.com/#org',
								name: 'SaravCloud',
								url: 'https://saravcloud.com/',
								logo: 'https://saravcloud.com/assets/saravcloud-mark-lg.png',
							},
							{
								'@type': 'WebSite',
								name: 'SaravCloud Help Centre',
								url: 'https://docs.saravcloud.com/',
								publisher: { '@id': 'https://saravcloud.com/#org' },
								inLanguage: ['en', 'ta'],
							},
							...[
								['SaravCloud Rent', 'https://saravcloud.com/rent/', 'Rental management for apartments and shops'],
								['SaravCloud Space', 'https://saravcloud.com/space/', 'Bookings for wedding halls and event venues'],
								['SaravCloud Tasks', 'https://saravcloud.com/tasks/', 'Free task app for field teams'],
								['SaravCloud Pay', 'https://saravcloud.com/pay/', 'Payments for businesses'],
								['SaravCloud SiteOps', 'https://saravcloud.com/siteops/', 'Field photos, notes and caller enquiries from site'],
								['SaravCloud Drive', 'https://saravcloud.com/drive/', 'Business file storage'],
								['SaravCloud Mail', 'https://saravcloud.com/mail/', 'Email greetings and marketing'],
								['SaravCloud Sign', 'https://docs.saravcloud.com/sign/', 'E-signatures: send a PDF to sign on any phone'],
							].map(([name, url, description]) => ({
								'@type': 'SoftwareApplication',
								name,
								url,
								description,
								applicationCategory: 'BusinessApplication',
								operatingSystem: 'Web, Android, iOS',
								publisher: { '@id': 'https://saravanaagroup.com/#org' },
							})),
						],
					}),
				},
			],
			defaultLocale: 'root',
			locales: {
				root: { label: 'English', lang: 'en' },
				ta: { label: 'தமிழ்', lang: 'ta' },
			},
			lastUpdated: true,
			sidebar: [
				product('SaravCloud Rent', 'rent'),
				product('SaravCloud Space', 'space'),
				product('SaravCloud Tasks', 'tasks'),
				product('SaravCloud Pay', 'pay'),
				product('SaravCloud SiteOps', 'siteops'),
				product('SaravCloud Drive', 'drive'),
				product('SaravCloud Mail', 'mail'),
				product('SaravCloud Sign', 'sign'),
				{
					label: 'SaravCloud Gate',
					collapsed: true,
					items: [
						{ slug: 'gate' },
						{ label: 'Getting started', items: [{ autogenerate: { directory: 'gate/getting-started' } }] },
						{ label: 'How-to guides', items: [{ autogenerate: { directory: 'gate/how-to' } }] },
					],
				},
				{ label: "What's new", slug: 'releases' },
				{ label: 'Security and trust', slug: 'security' },
			],
		}),
	],
});
