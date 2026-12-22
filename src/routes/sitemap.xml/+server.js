import { SITE_URL } from '$lib/catalog.js';
import { getSupabase } from '$lib/server/supabase.js';

/**
 * @param {string} str
 * @returns {string}
 */
function escapeXml(str) {
	return str
		.replace(/&/g, '&amp;')
		.replace(/</g, '&lt;')
		.replace(/>/g, '&gt;')
		.replace(/"/g, '&quot;')
		.replace(/'/g, '&apos;');
}

/** @type {import('./$types').RequestHandler} */
export async function GET() {
	/** @type {Array<{ loc: string, lastmod?: string, changefreq?: string, priority?: string }>} */
	const urls = [
		{ loc: `${SITE_URL}/`, changefreq: 'weekly', priority: '1.0' },
		{ loc: `${SITE_URL}/books`, changefreq: 'hourly', priority: '0.9' },
		{ loc: `${SITE_URL}/wanted`, changefreq: 'hourly', priority: '0.8' },
		{ loc: `${SITE_URL}/privacy`, changefreq: 'monthly', priority: '0.3' },
		{ loc: `${SITE_URL}/terms`, changefreq: 'monthly', priority: '0.3' },
		{ loc: `${SITE_URL}/delete-account`, changefreq: 'monthly', priority: '0.2' }
	];

	const client = getSupabase();
	if (client) {
		const { data, error } = await client
			.from('listings')
			.select('id,created_at')
			.eq('status', 'available')
			.gt('expires_at', new Date().toISOString())
			.order('created_at', { ascending: false })
			.limit(1000);

		if (error) {
			console.error('Sitemap listings query failed:', error.message);
		} else if (Array.isArray(data)) {
			for (const row of data) {
				if (!row?.id) continue;
				const lastmod =
					typeof row.created_at === 'string' ? row.created_at.slice(0, 10) : undefined;
				urls.push({
					loc: `${SITE_URL}/l/${row.id}`,
					lastmod,
					changefreq: 'daily',
					priority: '0.7'
				});
			}
		}
	}

	const body = [
		'<?xml version="1.0" encoding="UTF-8"?>',
		'<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
		...urls.map((u) => {
			const parts = [`<loc>${escapeXml(u.loc)}</loc>`];
			if (u.lastmod) parts.push(`<lastmod>${escapeXml(u.lastmod)}</lastmod>`);
			if (u.changefreq) parts.push(`<changefreq>${u.changefreq}</changefreq>`);
			if (u.priority) parts.push(`<priority>${u.priority}</priority>`);
			return `  <url>${parts.join('')}</url>`;
		}),
		'</urlset>'
	].join('\n');

	return new Response(body, {
		headers: {
			'content-type': 'application/xml; charset=utf-8',
			'cache-control': 'public, max-age=3600'
		}
	});
}
