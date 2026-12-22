import {
	fetchCatalogLookups,
	getSupabase,
	isUuid,
	detectPlatform
} from '$lib/server/supabase.js';

/**
 * @typedef {Object} WantedBookItem
 * @property {string} title
 * @property {string | null} classLevelId
 * @property {string} classLevelLabel
 * @property {string | null} subjectId
 * @property {string} subjectName
 * @property {number} requestCount
 * @property {string} lastRequestedAt
 */

/** @type {import('./$types').PageServerLoad} */
export async function load({ url, request, setHeaders }) {
	const rawClass = url.searchParams.get('class') ?? '';
	const classId = isUuid(rawClass) ? rawClass : '';
	const platform = detectPlatform(request.headers.get('user-agent'));

	const client = getSupabase();
	if (!client) {
		console.error('Wanted board: SUPABASE_URL / SUPABASE_ANON_KEY not configured');
		return {
			items: /** @type {WantedBookItem[]} */ ([]),
			lookups: {
				classLevels: /** @type {import('$lib/catalog.js').ClassLevel[]} */ ([]),
				subjects: /** @type {import('$lib/catalog.js').Subject[]} */ ([]),
				schools: /** @type {import('$lib/catalog.js').School[]} */ ([])
			},
			classId,
			platform,
			unavailable: true
		};
	}

	const [lookups, wantedRes] = await Promise.all([
		fetchCatalogLookups(client),
		client.rpc('public_wanted_books', {
			p_class_level_id: classId || null,
			p_limit: 50
		})
	]);

	if (wantedRes.error) {
		console.error('public_wanted_books RPC failed:', wantedRes.error.message);
		return {
			items: /** @type {WantedBookItem[]} */ ([]),
			lookups,
			classId,
			platform,
			unavailable: true
		};
	}

	const classMap = new Map(lookups.classLevels.map((c) => [c.id, c.label]));
	const subjectMap = new Map(lookups.subjects.map((s) => [s.id, s.name]));

	/** @type {WantedBookItem[]} */
	const items = (Array.isArray(wantedRes.data) ? wantedRes.data : []).map((row) => ({
		title: String(row?.title ?? ''),
		classLevelId: row?.class_level_id ?? null,
		classLevelLabel: row?.class_level_id ? (classMap.get(row.class_level_id) ?? '') : '',
		subjectId: row?.subject_id ?? null,
		subjectName: row?.subject_id ? (subjectMap.get(row.subject_id) ?? '') : '',
		requestCount: Number(row?.request_count ?? 1),
		lastRequestedAt: typeof row?.last_requested_at === 'string' ? row.last_requested_at : ''
	}));

	setHeaders({ 'cache-control': 'public, max-age=120, stale-while-revalidate=300' });

	return {
		items,
		lookups,
		classId,
		platform,
		unavailable: false
	};
}
