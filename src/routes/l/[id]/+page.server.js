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
	if (!isUuid(params.id)) {
		error(404, 'Listing not found');
	}

	const platform = detectPlatform(request.headers.get('user-agent'));
	const client = getSupabase();
	if (!client) {
		console.error('Listing preview: SUPABASE_URL / SUPABASE_ANON_KEY not configured');
		return {
			id: params.id,
			listing: null,
			sellerShelfId: null,
			moreFromSellerCount: 0,
			platform
		};
	}

	// Select seller_id strictly server-side only to check whether to link /s/[sellerId].
	// Never return seller identity or contact fields to the page.
	const { data, error: dbError } = await client
		.from('listings')
		.select(`${PUBLIC_LISTING_SELECT},seller_id`)
		.eq('id', params.id)
		.maybeSingle();

	if (dbError) {
		console.error('Listing preview query failed:', dbError.message);
		return {
			id: params.id,
			listing: null,
			sellerShelfId: null,
			moreFromSellerCount: 0,
			platform
		};
	}

	setHeaders({ 'cache-control': 'public, max-age=300' });

	if (!data) {
		return {
			id: params.id,
			listing: null,
			sellerShelfId: null,
			moreFromSellerCount: 0,
			platform
		};
	}

	let moreFromSellerCount = 0;
	let sellerShelfId = null;
	if (typeof data.seller_id === 'string' && isUuid(data.seller_id)) {
		const { count, error: countError } = await client
			.from('listings')
			.select('id', { count: 'exact', head: true })
			.eq('seller_id', data.seller_id)
			.eq('status', 'available')
			.gt('expires_at', new Date().toISOString())
			.neq('id', params.id);

		if (!countError && (count ?? 0) > 0) {
			moreFromSellerCount = count ?? 0;
			sellerShelfId = data.seller_id;
		}
	}

	return {
		id: params.id,
		listing: normalizeListing(data),
		sellerShelfId,
		moreFromSellerCount,
		platform
	};
}
