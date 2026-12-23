import { getSupabase, normalizeListing, PUBLIC_LISTING_SELECT } from '$lib/server/supabase.js';

/** @type {import('./$types').PageServerLoad} */
export async function load({ setHeaders }) {
	const client = getSupabase();
	if (!client) {
		return {
			featuredListings: /** @type {import('$lib/catalog.js').PublicListing[]} */ ([]),
			availableCount: 0,
			unavailable: true
		};
	}

	try {
		const { data, count, error } = await client
			.from('listings')
			.select(PUBLIC_LISTING_SELECT, { count: 'exact' })
			.eq('status', 'available')
			.gt('expires_at', new Date().toISOString())
			.order('created_at', { ascending: false })
			.range(0, 3);

		if (error) {
			console.error('Homepage featured listings query failed:', error.message);
			return {
				featuredListings: /** @type {import('$lib/catalog.js').PublicListing[]} */ ([]),
				availableCount: 0,
				unavailable: true
			};
		}

		setHeaders({ 'cache-control': 'public, max-age=120, stale-while-revalidate=300' });

		return {
			featuredListings: (data ?? []).map(normalizeListing),
			availableCount: count ?? 0,
			unavailable: false
		};
	} catch (err) {
		console.error(
			'Homepage featured listings fetch threw:',
			err instanceof Error ? err.message : String(err)
		);
		return {
			featuredListings: /** @type {import('$lib/catalog.js').PublicListing[]} */ ([]),
			availableCount: 0,
			unavailable: true
		};
	}
}
