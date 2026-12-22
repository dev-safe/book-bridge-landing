import { CATEGORIES } from '$lib/catalog.js';
import {
	fetchCatalogLookups,
	getSupabase,
	isUuid,
	normalizeListing,
	PUBLIC_LISTING_SELECT,
	sanitizeSearchTerm
} from '$lib/server/supabase.js';

const PAGE_SIZE = 24;
const ALLOWED_SYSTEMS = new Set(['gce', 'francophone', 'university']);
const ALLOWED_SORTS = new Set(['newest', 'price_asc', 'price_desc']);
const ALLOWED_CATEGORIES = new Set(CATEGORIES);

/** @type {import('./$types').PageServerLoad} */
export async function load({ url, setHeaders }) {
	const rawQ = url.searchParams.get('q') ?? '';
	const q = sanitizeSearchTerm(rawQ);
	const rawSystem = url.searchParams.get('system') ?? '';
	const system = ALLOWED_SYSTEMS.has(rawSystem) ? rawSystem : '';
	const rawClass = url.searchParams.get('class') ?? '';
	const classId = isUuid(rawClass) ? rawClass : '';
	const rawSubject = url.searchParams.get('subject') ?? '';
	const subjectId = isUuid(rawSubject) ? rawSubject : '';
	const rawSchool = url.searchParams.get('school') ?? '';
	const schoolId = isUuid(rawSchool) ? rawSchool : '';
	const rawCategory = url.searchParams.get('category') ?? '';
	const category = ALLOWED_CATEGORIES.has(rawCategory) ? rawCategory : '';
	const rawSort = url.searchParams.get('sort') ?? 'newest';
	const sort = ALLOWED_SORTS.has(rawSort) ? rawSort : 'newest';
	const freeOnly = url.searchParams.get('free') === '1';
	const swapOnly = url.searchParams.get('swap') === '1';
	const bundleOnly = url.searchParams.get('bundle') === '1';
	const rawPage = Number.parseInt(url.searchParams.get('page') ?? '1', 10);
	const page = Number.isFinite(rawPage) && rawPage > 0 ? Math.min(rawPage, 100) : 1;

	const client = getSupabase();
	if (!client) {
		console.error('Books catalog: SUPABASE_URL / SUPABASE_ANON_KEY not configured');
		return {
			listings: /** @type {import('$lib/catalog.js').PublicListing[]} */ ([]),
			total: 0,
			page,
			pageSize: PAGE_SIZE,
			lookups: {
				classLevels: /** @type {import('$lib/catalog.js').ClassLevel[]} */ ([]),
				subjects: /** @type {import('$lib/catalog.js').Subject[]} */ ([]),
				schools: /** @type {import('$lib/catalog.js').School[]} */ ([])
			},
			filters: {
				q: rawQ.trim(),
				system,
				classId,
				subjectId,
				schoolId,
				category,
				sort,
				freeOnly,
				swapOnly,
				bundleOnly
			},
			unavailable: true
		};
	}

	const lookups = await fetchCatalogLookups(client);

	let query = client
		.from('listings')
		.select(PUBLIC_LISTING_SELECT, { count: 'exact' })
		.eq('status', 'available')
		.gt('expires_at', new Date().toISOString());

	if (q) {
		query = query.or(`title.ilike.%${q}%,author.ilike.%${q}%`);
	}

	if (classId) {
		query = query.eq('class_level_id', classId);
	} else if (system) {
		const systemIds = lookups.classLevels
			.filter((lvl) => lvl.system === system)
			.map((lvl) => lvl.id);
		if (systemIds.length > 0) {
			query = query.in('class_level_id', systemIds);
		}
	}

	if (subjectId) {
		query = query.eq('subject_id', subjectId);
	}

	if (schoolId) {
		query = query.eq('school_id', schoolId);
	}

	if (category) {
		query = query.eq('category', category);
	}

	if (freeOnly) {
		query = query.eq('price_fcfa', 0);
	}

	if (swapOnly) {
		query = query.eq('open_to_swap', true);
	}

	if (bundleOnly) {
		query = query.eq('is_bundle', true);
	}

	if (sort === 'price_asc') {
		query = query.order('price_fcfa', { ascending: true }).order('created_at', { ascending: false });
	} else if (sort === 'price_desc') {
		query = query
			.order('price_fcfa', { ascending: false })
			.order('created_at', { ascending: false });
	} else {
		query = query.order('created_at', { ascending: false });
	}

	const from = (page - 1) * PAGE_SIZE;
	const to = from + PAGE_SIZE - 1;
	const { data, count, error } = await query.range(from, to);

	if (error) {
		console.error('Books catalog query failed:', error.message);
		return {
			listings: /** @type {import('$lib/catalog.js').PublicListing[]} */ ([]),
			total: 0,
			page,
			pageSize: PAGE_SIZE,
			lookups,
			filters: {
				q: rawQ.trim(),
				system,
				classId,
				subjectId,
				schoolId,
				category,
				sort,
				freeOnly,
				swapOnly,
				bundleOnly
			},
			unavailable: true
		};
	}

	setHeaders({ 'cache-control': 'public, max-age=120, stale-while-revalidate=300' });

	return {
		listings: (data ?? []).map(normalizeListing),
		total: count ?? 0,
		page,
		pageSize: PAGE_SIZE,
		lookups,
		filters: {
			q: rawQ.trim(),
			system,
			classId,
			subjectId,
			schoolId,
			category,
			sort,
			freeOnly,
			swapOnly,
			bundleOnly
		},
		unavailable: false
	};
}
