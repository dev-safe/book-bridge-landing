<script>
	import { ChevronRight, Layers } from 'lucide-svelte';
	import WebInterestCta from '$lib/components/WebInterestCta.svelte';
	import {
		buildListingIntentUrl,
		escapeJsonLd,
		formatCondition,
		formatPriceFcfa,
		SITE_URL
	} from '$lib/catalog.js';

	let { data } = $props();

	const listing = $derived(data.listing);
	let activeImageIndex = $state(0);

	$effect(() => {
		// Reset selected image when navigating between listings.
		data.id;
		activeImageIndex = 0;
	});

	const shareUrl = $derived(`${SITE_URL}/l/${data.id}`);
	const intentUrl = $derived(buildListingIntentUrl(data.id));
	const priceLabel = $derived(listing ? formatPriceFcfa(listing.priceFcfa) : '');
	const conditionLabel = $derived(listing ? formatCondition(listing.condition) : '');
	const isAvailable = $derived(listing?.status === 'available');
	const activeImage = $derived(
		listing && listing.imageUrls.length > 0
			? (listing.imageUrls[activeImageIndex] ?? listing.imageUrl)
			: ''
	);

	const pageTitle = $derived(
		listing ? `${listing.title} — ${priceLabel} | BookBridge` : 'BookBridge'
	);
	const description = $derived(
		listing
			? [
					listing.author && `by ${listing.author}`,
					listing.classLevelLabel,
					conditionLabel,
					listing.schoolName
				]
					.filter(Boolean)
					.join(' · ') + ' — buy safely on BookBridge.'
			: 'Buy and sell used textbooks safely with students across Cameroon.'
	);

	const jsonLd = $derived(
		listing
			? escapeJsonLd({
					'@context': 'https://schema.org',
					'@type': ['Book', 'Product'],
					name: listing.title,
					...(listing.author ? { author: { '@type': 'Person', name: listing.author } } : {}),
					...(listing.imageUrls.length > 0 ? { image: listing.imageUrls } : {}),
					...(listing.description ? { description: listing.description } : {}),
					url: shareUrl,
					offers: {
						'@type': 'Offer',
						price: listing.priceFcfa,
						priceCurrency: 'XAF',
						availability: isAvailable
							? 'https://schema.org/InStock'
							: 'https://schema.org/OutOfStock',
						itemCondition:
							listing.condition === 'new'
								? 'https://schema.org/NewCondition'
								: 'https://schema.org/UsedCondition',
						url: shareUrl
					}
				})
			: ''
	);
</script>

<svelte:head>
	<title>{pageTitle}</title>
	<meta name="description" content={description} />
	<link rel="canonical" href={shareUrl} />
	<meta property="og:type" content="product" />
	<meta property="og:site_name" content="BookBridge" />
	<meta property="og:title" content={pageTitle} />
	<meta property="og:description" content={description} />
	<meta property="og:url" content={shareUrl} />
	{#if listing?.imageUrl}
		<meta property="og:image" content={listing.imageUrl} />
	{/if}
	<meta name="twitter:card" content={listing?.imageUrl ? 'summary_large_image' : 'summary'} />
	<meta name="twitter:title" content={pageTitle} />
	<meta name="twitter:description" content={description} />
	{#if listing?.imageUrl}
		<meta name="twitter:image" content={listing.imageUrl} />
	{/if}
	{#if jsonLd}
		{@html `<script type="application/ld+json">${jsonLd}<\/script>`}
	{/if}
</svelte:head>

<section class="listing-preview">
	<nav class="breadcrumb" aria-label="Breadcrumb">
		<a href="/books">Browse Books</a>
		{#if listing?.classLevelId && listing?.classLevelLabel}
			<ChevronRight size={14} />
			<a href={`/books?class=${listing.classLevelId}`}>{listing.classLevelLabel}</a>
		{/if}
	</nav>

	{#if listing}
		<article class="card">
			{#if activeImage}
				<img class="cover" src={activeImage} alt={`Cover of ${listing.title}`} />
				{#if listing.imageUrls.length > 1}
					<div class="thumbs">
						{#each listing.imageUrls as url, i (url)}
							<button
								type="button"
								class="thumb-btn"
								class:active={i === activeImageIndex}
								onclick={() => (activeImageIndex = i)}
								aria-label={`View photo ${i + 1}`}
							>
								<img src={url} alt="" loading="lazy" />
							</button>
						{/each}
					</div>
				{/if}
			{/if}

			<div class="details">
				<h1>{listing.title}</h1>
				{#if listing.author}
					<p class="author">by {listing.author}</p>
				{/if}
				<p class="price" class:free={listing.priceFcfa === 0}>{priceLabel}</p>
				{#if listing.isBundle || listing.openToSwap}
					<div class="badge-row">
						{#if listing.isBundle}
							<p class="bundle-badge">
								{listing.bundleItems.length > 0
									? `Class Pack · ${listing.bundleItems.length} books`
									: 'Class Pack'}
							</p>
						{/if}
						{#if listing.openToSwap}
							<p class="swap-badge">Open to swap / exchange</p>
						{/if}
					</div>
				{/if}

				<ul class="meta">
					<li>Condition: <strong>{conditionLabel}</strong></li>
					{#if listing.category && listing.category !== 'general' && listing.category !== 'Uncategorized'}
						<li>Category: <strong>{listing.category}</strong></li>
					{/if}
					{#if listing.classLevelLabel}
						<li>Class: <strong>{listing.classLevelLabel}</strong></li>
					{/if}
					{#if listing.subjectName}
						<li>Subject: <strong>{listing.subjectName}</strong></li>
					{/if}
					{#if listing.schoolName}
						<li>
							School: <strong>{listing.schoolName}</strong>{listing.schoolTown
								? ` (${listing.schoolTown})`
								: ''}
						</li>
					{/if}
				</ul>

				{#if listing.isBundle && listing.bundleItems.length > 0}
					<div class="bundle-box">
						<h2>Books included in this pack ({listing.bundleItems.length})</h2>
						<ul>
							{#each listing.bundleItems as item, idx (`${idx}-${item}`)}
								<li>{item}</li>
							{/each}
						</ul>
					</div>
				{/if}

				{#if listing.description}
					<p class="description">{listing.description}</p>
				{/if}

				{#if !isAvailable}
					<p class="status">This book is no longer available.</p>
				{/if}
			</div>
		</article>

		{#if data.sellerShelfId && data.moreFromSellerCount > 0}
			<a class="seller-shelf-link" href={`/s/${data.sellerShelfId}`}>
				<Layers size={16} />
				View {data.moreFromSellerCount} more {data.moreFromSellerCount === 1 ? 'book' : 'books'} from this seller →
			</a>
		{/if}
	{:else}
		<div class="card empty">
			<h1>Listing not found</h1>
			<p>This book may have been sold or removed. Browse more books on BookBridge.</p>
			<a class="browse-btn" href="/books">Browse available books</a>
		</div>
	{/if}

	<WebInterestCta event="contact_seller" {intentUrl} platform={data.platform} />
	<p class="hint">
		{#if listing?.priceFcfa === 0}
			Message the student inside the app to arrange picking up this free book.
		{:else}
			Contact the seller and arrange a safe campus meetup inside the app.
		{/if}
	</p>
</section>

<style>
	.listing-preview {
		max-width: 680px;
		margin: 0 auto;
		padding: 6.5rem 1.25rem 3.5rem;
	}

	.breadcrumb {
		display: flex;
		align-items: center;
		gap: 0.35rem;
		font-size: 0.88rem;
		color: var(--text-muted);
		margin-bottom: 1rem;
	}

	.breadcrumb a {
		color: var(--scholar-blue);
		font-weight: 500;
	}

	.breadcrumb a:hover {
		text-decoration: underline;
	}

	.card {
		background: var(--bg-card);
		border: 1px solid var(--border-color);
		border-radius: 1rem;
		box-shadow: var(--shadow-md);
		overflow: hidden;
	}

	.cover {
		display: block;
		width: 100%;
		max-height: 420px;
		object-fit: contain;
		background: var(--bg-tertiary);
	}

	.thumbs {
		display: flex;
		gap: 0.5rem;
		padding: 0.65rem 1rem;
		background: var(--bg-secondary);
		border-bottom: 1px solid var(--border-subtle);
		overflow-x: auto;
	}

	.thumb-btn {
		width: 56px;
		height: 56px;
		padding: 0;
		border-radius: 0.45rem;
		overflow: hidden;
		border: 2px solid transparent;
		flex-shrink: 0;
		background: var(--bg-tertiary);
	}

	.thumb-btn.active {
		border-color: var(--scholar-blue);
	}

	.thumb-btn img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		display: block;
	}

	.details,
	.empty {
		padding: 1.5rem;
	}

	h1 {
		margin: 0 0 0.35rem;
		font-size: 1.55rem;
		color: var(--text-primary);
		line-height: 1.25;
	}

	.author,
	.meta,
	.empty p {
		color: var(--text-secondary);
	}

	.price {
		font-size: 1.35rem;
		font-weight: 700;
		color: var(--scholar-blue);
		margin: 0.75rem 0;
	}

	.price.free {
		color: var(--emerald-green);
	}

	.badge-row {
		display: flex;
		flex-wrap: wrap;
		gap: 0.45rem;
		margin: 0 0 0.9rem;
	}

	.bundle-badge,
	.swap-badge {
		display: inline-block;
		margin: 0;
		padding: 0.25rem 0.7rem;
		border-radius: 999px;
		font-size: 0.82rem;
		font-weight: 600;
	}

	.bundle-badge {
		background: rgba(67, 56, 202, 0.14);
		color: #3730a3;
	}

	:global([data-theme='dark']) .bundle-badge {
		background: rgba(129, 140, 248, 0.2);
		color: #c7d2fe;
	}

	.swap-badge {
		background: rgba(13, 148, 136, 0.14);
		color: #0f766e;
	}

	:global([data-theme='dark']) .swap-badge {
		background: rgba(45, 212, 191, 0.16);
		color: #5eead4;
	}

	.bundle-box {
		margin-top: 1rem;
		padding: 1rem;
		border-radius: 0.75rem;
		background: rgba(67, 56, 202, 0.06);
		border: 1px solid rgba(67, 56, 202, 0.2);
	}

	:global([data-theme='dark']) .bundle-box {
		background: rgba(129, 140, 248, 0.1);
		border-color: rgba(129, 140, 248, 0.3);
	}

	.bundle-box h2 {
		margin: 0 0 0.55rem;
		font-size: 0.88rem;
		letter-spacing: 0.04em;
		text-transform: uppercase;
		color: #3730a3;
	}

	:global([data-theme='dark']) .bundle-box h2 {
		color: #c7d2fe;
	}

	.bundle-box ul {
		margin: 0;
		padding-left: 1.2rem;
		display: grid;
		gap: 0.3rem;
		color: var(--text-primary);
	}

	.meta {
		list-style: none;
		padding: 0;
		margin: 0;
		display: grid;
		gap: 0.3rem;
		font-size: 0.95rem;
	}

	.meta strong {
		color: var(--text-primary);
		font-weight: 600;
	}

	.description {
		margin-top: 1rem;
		padding-top: 1rem;
		border-top: 1px solid var(--border-subtle);
		color: var(--text-primary);
		white-space: pre-line;
		line-height: 1.55;
	}

	.status {
		margin-top: 1rem;
		color: #b45309;
		font-weight: 600;
	}

	.seller-shelf-link {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 0.5rem;
		margin-top: 1rem;
		padding: 0.75rem 1rem;
		border-radius: 0.75rem;
		border: 1px solid var(--border-color);
		background: var(--bg-card);
		color: var(--scholar-blue);
		font-weight: 600;
		font-size: 0.92rem;
	}

	.seller-shelf-link:hover {
		border-color: var(--scholar-blue);
		background: var(--scholar-blue-light);
	}

	.browse-btn {
		display: inline-block;
		margin-top: 1rem;
		color: var(--scholar-blue);
		font-weight: 600;
	}

	.hint {
		margin-top: 1rem;
		text-align: center;
		color: var(--text-muted);
		font-size: 0.9rem;
	}
</style>
