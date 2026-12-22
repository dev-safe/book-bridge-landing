<script>
	import { Check, Share2 } from 'lucide-svelte';
	import BookCard from '$lib/components/BookCard.svelte';
	import WebInterestCta from '$lib/components/WebInterestCta.svelte';
	import { buildAppIntentUrl, SITE_URL } from '$lib/catalog.js';

	let { data } = $props();

	let copied = $state(false);
	const shelfUrl = $derived(`${SITE_URL}/s/${data.sellerId}`);
	const intentUrl = $derived(buildAppIntentUrl(`/s/${data.sellerId}`));

	async function copyLink() {
		try {
			await navigator.clipboard.writeText(shelfUrl);
			copied = true;
			setTimeout(() => (copied = false), 2000);
		} catch {
			copied = false;
		}
	}
</script>

<svelte:head>
	<title>Seller's Books on BookBridge</title>
	<meta name="robots" content="noindex, nofollow" />
	<meta
		name="description"
		content="Browse available used textbooks listed by this seller on BookBridge."
	/>
	<meta property="og:title" content="Seller's Books on BookBridge" />
	<meta
		property="og:description"
		content={`${data.listings.length} ${data.listings.length === 1 ? 'book' : 'books'} currently available on BookBridge.`}
	/>
	<meta property="og:url" content={shelfUrl} />
</svelte:head>

<section class="shelf-page container">
	<header class="shelf-header">
		<div>
			<h1>Seller's Books</h1>
			<p class="subtitle">
				{data.listings.length} {data.listings.length === 1 ? 'book' : 'books'} available right now
				{#if data.schoolName}
					· <span class="school-pill">{data.schoolName}</span>
				{/if}
			</p>
		</div>

		<div class="header-actions">
			<button type="button" class="copy-btn" onclick={copyLink}>
				{#if copied}
					<Check size={16} /> Link copied
				{:else}
					<Share2 size={16} /> Copy shelf link
				{/if}
			</button>
			<a class="browse-link" href="/books">All books →</a>
		</div>
	</header>

	{#if data.unavailable}
		<div class="empty-state">
			<h2>Shelf temporarily unavailable</h2>
			<p>Please try again in a moment, or open BookBridge on Android.</p>
		</div>
	{:else if data.listings.length === 0}
		<div class="empty-state">
			<h2>No available books on this shelf</h2>
			<p>All books from this seller may have been sold or expired.</p>
			<a class="btn-primary" href="/books">Browse all books</a>
		</div>
	{:else}
		<div class="grid">
			{#each data.listings as listing (listing.id)}
				<BookCard {listing} />
			{/each}
		</div>
	{/if}

	<div class="bottom-cta">
		<WebInterestCta event="contact_seller" {intentUrl} platform={data.platform} compact />
	</div>
</section>

<style>
	.shelf-page {
		padding-top: 7rem;
		padding-bottom: 4rem;
	}

	.shelf-header {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		align-items: flex-end;
		gap: 1rem;
		margin-bottom: 2rem;
	}

	.shelf-header h1 {
		font-size: clamp(1.75rem, 3vw, 2.2rem);
		margin: 0;
	}

	.subtitle {
		color: var(--text-secondary);
		margin: 0.35rem 0 0;
	}

	.school-pill {
		background: var(--scholar-blue-light);
		color: var(--scholar-blue);
		font-size: 0.85rem;
		font-weight: 600;
		padding: 0.15rem 0.55rem;
		border-radius: 999px;
	}

	.header-actions {
		display: flex;
		align-items: center;
		gap: 1rem;
	}

	.copy-btn {
		display: inline-flex;
		align-items: center;
		gap: 0.4rem;
		background: var(--bg-card);
		border: 1px solid var(--border-color);
		color: var(--text-primary);
		font-weight: 600;
		font-size: 0.88rem;
		padding: 0.55rem 0.9rem;
		border-radius: 0.6rem;
	}

	.copy-btn:hover {
		border-color: var(--scholar-blue);
		color: var(--scholar-blue);
	}

	.browse-link {
		color: var(--scholar-blue);
		font-weight: 600;
		font-size: 0.92rem;
	}

	.grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
		gap: 1.25rem;
	}

	.empty-state {
		background: var(--bg-card);
		border: 1px solid var(--border-color);
		border-radius: 1rem;
		padding: 3rem 1.5rem;
		text-align: center;
	}

	.empty-state h2 {
		color: var(--text-primary);
		margin-bottom: 0.5rem;
	}

	.empty-state p {
		color: var(--text-secondary);
		margin-bottom: 1.25rem;
	}

	.bottom-cta {
		max-width: 600px;
		margin: 2rem auto 0;
	}

	@media (max-width: 600px) {
		.shelf-page {
			padding-left: 1rem;
			padding-right: 1rem;
		}

		.grid {
			grid-template-columns: repeat(2, minmax(0, 1fr));
			gap: 0.75rem;
		}
	}
</style>
