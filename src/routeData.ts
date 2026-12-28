// Search-friendly page titles: "Your daily routine – SaravCloud Rent Help | Saravanaa Group" instead of "… | Help Centre".
import { defineRouteMiddleware } from '@astrojs/starlight/route-data';

const PRODUCTS: Record<string, string> = { rentcloud: 'SaravCloud Rent', spacecloud: 'SaravCloud Space', taskcloud: 'SaravCloud Tasks', paycloud: 'SaravCloud Pay', gate: 'SaravCloud Gate', siteops: 'SaravCloud SiteOps', drive: 'SaravCloud Drive', mail: 'SaravCloud Mail' };

export const onRequest = defineRouteMiddleware((context) => {
	const route = context.locals.starlightRoute;
	const parts = route.id.replace(/^ta\//, '').split('/');
	const product = PRODUCTS[parts[0]];
	const page = route.entry.data.title;
	let title: string;
	if (route.id === '' || route.id === 'ta') title = 'Saravanaa Group Help Centre: SaravCloud Rent, SaravCloud Space, SaravCloud Tasks, SaravCloud Pay';
	else if (product && parts.length === 1) title = `${product} Help: guides and answers | Saravanaa Group`;
	else if (product) title = `${page} – ${product} Help | Saravanaa Group`;
	else title = `${page} | Saravanaa Group Help Centre`;
	const t = route.head.find((h) => h.tag === 'title');
	if (t) t.content = title;
	// A Tamil page that is still the English text: send Google to the English page instead of listing a copy.
	if (route.isFallback) {
		const canon = route.head.find((h) => h.tag === 'link' && h.attrs?.rel === 'canonical');
		if (canon?.attrs?.href) canon.attrs.href = String(canon.attrs.href).replace('/ta/', '/');
		route.head.push({ tag: 'meta', attrs: { name: 'robots', content: 'noindex, follow' } });
	}
	for (const h of route.head) {
		const prop = h.attrs?.property ?? h.attrs?.name;
		if (prop === 'og:title' || prop === 'twitter:title') h.attrs!.content = title;
	}
});
