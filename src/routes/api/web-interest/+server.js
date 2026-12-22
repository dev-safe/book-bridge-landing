import { json } from '@sveltejs/kit';
import { detectPlatform, getSupabase } from '$lib/server/supabase.js';

const ALLOWED_EVENTS = new Set(['contact_seller', 'sell_wanted', 'ios_waitlist']);

/** @type {import('./$types').RequestHandler} */
export async function POST({ request }) {
	/** @type {unknown} */
	let body;
	try {
		body = await request.json();
	} catch {
		return json({ ok: false, error: 'Invalid JSON' }, { status: 400 });
	}

	const event =
		body && typeof body === 'object' && 'event' in body && typeof body.event === 'string'
			? body.event
			: '';

	if (!ALLOWED_EVENTS.has(event)) {
		return json({ ok: false, error: 'Invalid event' }, { status: 400 });
	}

	const client = getSupabase();
	if (!client) {
		return json({ ok: false, unavailable: true });
	}

	const platform = detectPlatform(request.headers.get('user-agent'));
	const { error } = await client.rpc('record_web_interest', {
		p_event: event,
		p_platform: platform
	});

	if (error) {
		console.error('record_web_interest failed:', error.message);
		return json({ ok: false, unavailable: true });
	}

	return json({ ok: true });
}
