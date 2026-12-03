import { getAllProperties } from '#lib/data/properties.ts';
import { siteConfig } from '#lib/data/site-config.ts';
import type { RequestHandler } from './$types';

export const prerender = true;

export const GET: RequestHandler = () => {
	const baseUrl = siteConfig.siteUrl.replace(/\/$/, '');
	const staticRoutes = ['/', '/propiedades', '/contacto'];
	const propertyRoutes = getAllProperties().map((property) => `/propiedades/${property.slug}`);
	const urls = [...staticRoutes, ...propertyRoutes];

	const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
	.map(
		(path) => `  <url>
    <loc>${baseUrl}${path}</loc>
    <changefreq>${path === '/' ? 'weekly' : 'monthly'}</changefreq>
    <priority>${path === '/' ? '1.0' : path === '/propiedades' ? '0.9' : '0.8'}</priority>
  </url>`
	)
	.join('\n')}
</urlset>`;

	return new Response(xml, {
		headers: {
			'Content-Type': 'application/xml; charset=utf-8',
			'Cache-Control': 'max-age=0, s-maxage=3600'
		}
	});
};
