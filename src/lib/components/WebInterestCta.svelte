<script>
	import { Check, Smartphone } from 'lucide-svelte';
	import { PLAY_STORE_LINK } from '$lib/links.js';

	/**
	 * @type {{
	 *   event: 'contact_seller' | 'sell_wanted' | 'ios_waitlist',
	 *   intentUrl: string,
	 *   primaryLabel?: string,
	 *   platform?: 'ios' | 'android' | 'desktop' | 'other',
	 *   compact?: boolean
	 * }}
	 */
	let {
		event,
		intentUrl,
		primaryLabel = 'Open in BookBridge',
		platform = 'other',
		compact = false
	} = $props();

	let status = $state(/** @type {'idle' | 'sending' | 'sent' | 'error'} */ ('idle'));

	const isNonAndroid = $derived(platform === 'ios' || platform === 'desktop');

	async function recordInterest() {
		if (status === 'sending' || status === 'sent') return;
		status = 'sending';
		try {
			const res = await fetch('/api/web-interest', {
				method: 'POST',
				headers: { 'content-type': 'application/json' },
				body: JSON.stringify({ event })
			});
			status = res.ok ? 'sent' : 'error';
		} catch {
			status = 'error';
		}
	}
</script>

<div class="cta-wrap" class:compact>
	<div class="actions">
		<a class="btn primary" href={intentUrl}>{primaryLabel}</a>
		<a class="btn secondary" href={PLAY_STORE_LINK} target="_blank" rel="noopener noreferrer">
			Get it on Google Play
		</a>
	</div>

	<div class="interest" class:highlighted={isNonAndroid}>
		{#if status === 'sent'}
			<p class="interest-done">
				<Check size={16} /> Thanks! We counted your vote for web / iOS access (no account or cookies stored).
			</p>
		{:else}
			<button
				type="button"
				class="interest-btn"
				onclick={recordInterest}
				disabled={status === 'sending'}
			>
				<Smartphone size={16} />
				{#if status === 'sending'}
					Recording interest...
				{:else if platform === 'ios'}
					On iPhone? Tap to request iOS / Web access
				{:else}
					On iPhone or PC? Let us know you want web / iOS access
				{/if}
			</button>
			{#if status === 'error'}
				<p class="interest-error">Could not record right now. Please try again later.</p>
			{/if}
		{/if}
	</div>
</div>

<style>
	.cta-wrap {
		margin-top: 1.5rem;
	}

	.cta-wrap.compact {
		margin-top: 1rem;
	}

	.actions {
		display: flex;
		flex-wrap: wrap;
		gap: 0.75rem;
	}

	.btn {
		flex: 1 1 200px;
		text-align: center;
		padding: 0.85rem 1.25rem;
		border-radius: 0.75rem;
		font-weight: 600;
		text-decoration: none;
		transition: all 0.2s ease;
	}

	.btn.primary {
		background: var(--scholar-blue);
		color: #fff;
	}

	.btn.primary:hover {
		background: var(--scholar-blue-hover);
		transform: translateY(-1px);
	}

	.btn.secondary {
		border: 1px solid var(--scholar-blue);
		color: var(--scholar-blue);
		background: transparent;
	}

	.btn.secondary:hover {
		background: var(--scholar-blue-light);
	}

	.interest {
		margin-top: 0.9rem;
		text-align: center;
	}

	.interest.highlighted {
		padding: 0.75rem 1rem;
		border-radius: 0.75rem;
		border: 1px dashed var(--scholar-blue);
		background: var(--scholar-blue-light);
	}

	.interest-btn {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		gap: 0.45rem;
		background: transparent;
		color: var(--scholar-blue);
		font-size: 0.88rem;
		font-weight: 600;
		padding: 0.35rem 0.6rem;
		border-radius: 0.5rem;
	}

	.interest-btn:hover:not(:disabled) {
		text-decoration: underline;
	}

	.interest-btn:disabled {
		opacity: 0.7;
		cursor: wait;
	}

	.interest-done {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		gap: 0.4rem;
		color: var(--emerald-green);
		font-size: 0.88rem;
		font-weight: 600;
		margin: 0;
	}

	.interest-error {
		color: #b45309;
		font-size: 0.82rem;
		margin: 0.35rem 0 0;
	}
</style>
