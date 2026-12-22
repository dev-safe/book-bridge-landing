import { error } from '@sveltejs/kit';
import {
	detectPlatform,
	getSupabase,
	isUuid,
	normalizeListing,
	PUBLIC_LISTING_SELECT
} from '$lib/server/supabase.js';

/** @type {import('./$types').PageServerLoad} */
export async function load({ params, request, setHeaders }) {
	if (!isUuid(params.sellerId)) {
		error(404, 'Shelf not found');
	}

	const platform = detectPlatform(request.headers.get('user-agent'));
	const client = getSupabase();
	if (!client) {
		console.error('Seller shelf: SUPABASE_URL / SUPABASE_ANON_KEY not configured');
		return {
			sellerId: params.sellerId,
			listings: /** @type {import('$lib/catalog.js').PublicListing[]} */ ([]),
			schoolName: '',
			platform,
			unavailable: true
		};
	}

	// Never query profiles or public_profiles: shelf contains only public book data.
	const { data, error: dbError } = await client
		.from('listings')
		.select(PUBLIC_LISTING_SELECT)
		.eq('seller_id', params.sellerId)
		.eq('status', 'available')
		.gt('expires_at', new Date().toISOString())
		.order('created_at', { ascending: false })
		.limit(50);

	if (dbError) {
		console.error('Seller shelf query failed:', dbError.message);
		return {
			sellerId: params.sellerId,
			listings: /** @type {import('$lib/catalog.js').PublicListing[]} */ ([]),
			schoolName: '',
			platform,
			unavailable: true
		};
	}

	const listings = (data ?? []).map(normalizeListing);
	const schoolCounts = new Map();
	for (const item of listings) {
		if (item.schoolName) {
			schoolCounts.set(item.schoolName, (schoolCounts.get(item.schoolName) ?? 0) + 1);
		}
	}
	let schoolName = '';
	let bestCount = 0;
	for (const [name, count] of schoolCounts.entries()) {
		if (count > bestCount) {
			schoolName = name;
			bestCount = count;
		}
	}

	setHeaders({ 'cache-control': 'public, max-age=120' });

	return {
		sellerId: params.sellerId,
		listings,
		schoolName,
		platform,
		unavailable: false
	};
}
