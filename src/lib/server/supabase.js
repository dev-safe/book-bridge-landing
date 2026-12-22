import { createClient } from '@supabase/supabase-js';
import { env } from '$env/dynamic/private';

export const UUID_RE =
	/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

// Public catalog columns only: never select profiles, public_profiles, or seller contact fields.
export const PUBLIC_LISTING_SELECT =
	'id,title,author,price_fcfa,condition,image_url,image_urls,status,open_to_swap,is_bundle,bundle_items,category,description,created_at,class_level_id,subject_id,school_id,school:schools!school_id(id,name,town),class_level:class_levels!class_level_id(id,system,code,label),subject:subjects!subject_id(id,code,name)';

/** @type {import('@supabase/supabase-js').SupabaseClient | undefined} */
let supabase;

/**
 * Shared server-only anon Supabase client.
 * @returns {import('@supabase/supabase-js').SupabaseClient | null}
 */
export function getSupabase() {
	const url = env.SUPABASE_URL;
	const key = env.SUPABASE_ANON_KEY;
	if (!supabase && url && key) {
		supabase = createClient(url, key, {
			auth: { persistSession: false, autoRefreshToken: false }
		});
	}
	return supabase ?? null;
}

/**
 * @param {string | null | undefined} value
 * @returns {boolean}
 */
export function isUuid(value) {
	return typeof value === 'string' && UUID_RE.test(value);
}

/**
 * @template T
 * @param {T | T[] | null | undefined} value
 * @returns {T | null}
 */
function firstRel(value) {
	if (!value) return null;
	return Array.isArray(value) ? (value[0] ?? null) : value;
}

/**
 * Normalize a Supabase listings row into a public DTO.
 * @param {any} row
 * @returns {import('$lib/catalog.js').PublicListing}
 */
export function normalizeListing(row) {
	const rawImages = Array.isArray(row?.image_urls)
		? row.image_urls.filter((/** @type {unknown} */ u) => typeof u === 'string' && u.length > 0)
		: [];
	const fallbackImage = typeof row?.image_url === 'string' ? row.image_url : '';
	const imageUrls = rawImages.length > 0 ? rawImages : fallbackImage ? [fallbackImage] : [];

	const school = firstRel(row?.school);
	const classLevel = firstRel(row?.class_level);
	const subject = firstRel(row?.subject);

	return {
		id: String(row?.id ?? ''),
		title: String(row?.title ?? ''),
		author: String(row?.author ?? ''),
		priceFcfa: typeof row?.price_fcfa === 'number' ? row.price_fcfa : 0,
		condition: String(row?.condition ?? ''),
		imageUrl: imageUrls[0] ?? '',
		imageUrls,
		status: String(row?.status ?? 'available'),
		openToSwap: Boolean(row?.open_to_swap),
		isBundle: Boolean(row?.is_bundle),
		bundleItems: Array.isArray(row?.bundle_items)
			? row.bundle_items
					.filter((/** @type {unknown} */ s) => typeof s === 'string' && s.trim().length > 0)
					.map((/** @type {string} */ s) => s.trim())
			: [],
		category: typeof row?.category === 'string' ? row.category : '',
		description: typeof row?.description === 'string' ? row.description : '',
		createdAt: typeof row?.created_at === 'string' ? row.created_at : '',
		schoolId: school?.id ?? row?.school_id ?? null,
		schoolName: school?.name ?? '',
		schoolTown: school?.town ?? '',
		classLevelId: classLevel?.id ?? row?.class_level_id ?? null,
		classLevelLabel: classLevel?.label ?? '',
		classLevelSystem: classLevel?.system ?? '',
		subjectId: subject?.id ?? row?.subject_id ?? null,
		subjectName: subject?.name ?? ''
	};
}

/**
 * Load public academic lookup tables in parallel.
 * @param {import('@supabase/supabase-js').SupabaseClient} client
 * @returns {Promise<{ classLevels: import('$lib/catalog.js').ClassLevel[], subjects: import('$lib/catalog.js').Subject[], schools: import('$lib/catalog.js').School[] }>}
 */
export async function fetchCatalogLookups(client) {
	const [classRes, subjectRes, schoolRes] = await Promise.all([
		client
			.from('class_levels')
			.select('id,system,code,label,sort_order')
			.order('sort_order', { ascending: true }),
		client
			.from('subjects')
			.select('id,code,name,sort_order')
			.order('sort_order', { ascending: true }),
		client.from('schools').select('id,name,town').order('name', { ascending: true })
	]);

	if (classRes.error) console.error('Catalog lookup class_levels failed:', classRes.error.message);
	if (subjectRes.error) console.error('Catalog lookup subjects failed:', subjectRes.error.message);
	if (schoolRes.error) console.error('Catalog lookup schools failed:', schoolRes.error.message);

	return {
		classLevels: /** @type {import('$lib/catalog.js').ClassLevel[]} */ (classRes.data ?? []),
		subjects: /** @type {import('$lib/catalog.js').Subject[]} */ (subjectRes.data ?? []),
		schools: /** @type {import('$lib/catalog.js').School[]} */ (schoolRes.data ?? [])
	};
}

/**
 * Sanitize user search input before using it in a PostgREST .or() ilike filter.
 * @param {string | null | undefined} raw
 * @returns {string}
 */
export function sanitizeSearchTerm(raw) {
	if (!raw) return '';
	return raw
		.replace(/[,()]/g, ' ')
		.replace(/\s+/g, ' ')
		.replace(/[%_\\]/g, '\\$&')
		.trim()
		.slice(0, 80);
}

/**
 * Derive coarse platform bucket from User-Agent without storing the raw header.
 * @param {string | null | undefined} userAgent
 * @returns {'ios' | 'android' | 'desktop' | 'other'}
 */
export function detectPlatform(userAgent) {
	const ua = (userAgent ?? '').toLowerCase();
	if (!ua) return 'other';
	if (/iphone|ipad|ipod/.test(ua)) return 'ios';
	if (/android/.test(ua)) return 'android';
	if (/windows|macintosh|linux|cros|x11/.test(ua)) return 'desktop';
	return 'other';
}
