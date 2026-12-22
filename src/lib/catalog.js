import { PLAY_STORE_LINK } from '$lib/links.js';

export const SITE_URL = 'https://bookbridge.devsafe.cm';

/** @type {Record<string, string>} */
export const CONDITION_LABELS = {
	new: 'New',
	like_new: 'Like new',
	good: 'Good',
	excellent: 'Good',
	fair: 'Fair',
	poor: 'Poor'
};

/** @type {Record<string, string>} */
export const SYSTEM_LABELS = {
	gce: 'Anglophone (GCE)',
	francophone: 'Francophone',
	university: 'University / Université'
};

/** @type {string[]} */
export const CATEGORIES = [
	'Textbooks',
	'Past Questions',
	'Study Gear',
	'GCE',
	'Science',
	'Mathematics',
	'Engineering',
	'Medicine',
	'Technology',
	'Business',
	'Language',
	'History',
	'Arts',
	'Fiction'
];

/** @type {string[]} */
const SYSTEM_ORDER = ['gce', 'francophone', 'university'];

/**
 * @typedef {Object} ClassLevel
 * @property {string} id
 * @property {string} system
 * @property {string} code
 * @property {string} label
 * @property {number} sort_order
 */

/**
 * @typedef {Object} Subject
 * @property {string} id
 * @property {string} code
 * @property {string} name
 * @property {number} sort_order
 */

/**
 * @typedef {Object} School
 * @property {string} id
 * @property {string} name
 * @property {string | null} town
 */

/**
 * @typedef {Object} PublicListing
 * @property {string} id
 * @property {string} title
 * @property {string} author
 * @property {number} priceFcfa
 * @property {string} condition
 * @property {string} imageUrl
 * @property {string[]} imageUrls
 * @property {string} status
 * @property {boolean} openToSwap
 * @property {boolean} isBundle
 * @property {string[]} bundleItems
 * @property {string} category
 * @property {string} description
 * @property {string} createdAt
 * @property {string | null} schoolId
 * @property {string} schoolName
 * @property {string} schoolTown
 * @property {string | null} classLevelId
 * @property {string} classLevelLabel
 * @property {string} classLevelSystem
 * @property {string | null} subjectId
 * @property {string} subjectName
 */

/**
 * @param {string | null | undefined} condition
 * @returns {string}
 */
export function formatCondition(condition) {
	if (!condition) return 'Used';
	return CONDITION_LABELS[condition] ?? condition.replaceAll('_', ' ');
}

/**
 * @param {number | null | undefined} priceFcfa
 * @returns {string}
 */
export function formatPriceFcfa(priceFcfa) {
	const value = typeof priceFcfa === 'number' && Number.isFinite(priceFcfa) ? priceFcfa : 0;
	if (value === 0) return 'Free';
	return `${new Intl.NumberFormat('fr-FR').format(value)} FCFA`;
}

/**
 * Group class levels by educational system in a consistent order.
 * @param {ClassLevel[]} levels
 * @returns {Array<{ system: string, label: string, levels: ClassLevel[] }>}
 */
export function groupClassLevels(levels) {
	/** @type {Map<string, ClassLevel[]>} */
	const buckets = new Map();
	for (const level of levels) {
		const key = level.system || 'other';
		const group = buckets.get(key) ?? [];
		group.push(level);
		buckets.set(key, group);
	}

	const keys = Array.from(buckets.keys()).sort((a, b) => {
		const ia = SYSTEM_ORDER.indexOf(a);
		const ib = SYSTEM_ORDER.indexOf(b);
		if (ia !== -1 && ib !== -1) return ia - ib;
		if (ia !== -1) return -1;
		if (ib !== -1) return 1;
		return a.localeCompare(b);
	});

	return keys.map((system) => ({
		system,
		label: SYSTEM_LABELS[system] ?? system,
		levels: (buckets.get(system) ?? []).slice().sort((a, b) => a.sort_order - b.sort_order)
	}));
}

/**
 * @param {string} path - Path starting with "/" (e.g. "/l/abc" or "/books")
 * @returns {string}
 */
export function buildAppIntentUrl(path) {
	const cleanPath = path.startsWith('/') ? path : `/${path}`;
	return `intent://bookbridge.devsafe.cm${cleanPath}#Intent;scheme=https;package=cm.devsafe.bookbridge;S.browser_fallback_url=${encodeURIComponent(PLAY_STORE_LINK)};end`;
}

/**
 * @param {string} id
 * @returns {string}
 */
export function buildListingIntentUrl(id) {
	return buildAppIntentUrl(`/l/${id}`);
}

/**
 * Safely serialize JSON-LD for embedding inside a <script> tag.
 * @param {unknown} obj
 * @returns {string}
 */
export function escapeJsonLd(obj) {
	return JSON.stringify(obj).replace(/</g, '\\u003c');
}
