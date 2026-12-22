<script>
	import { BookOpen } from 'lucide-svelte';
	import { formatCondition, formatPriceFcfa } from '$lib/catalog.js';

	/** @type {{ listing: import('$lib/catalog.js').PublicListing }} */
	let { listing } = $props();

	const priceLabel = $derived(formatPriceFcfa(listing.priceFcfa));
	const conditionLabel = $derived(formatCondition(listing.condition));
	const isFree = $derived(listing.priceFcfa === 0);
	const isSpecialCategory = $derived(
		listing.category === 'Past Questions' || listing.category === 'Study Gear'
	);
</script>

<a class="book-card" href={`/l/${listing.id}`}>
	<div class="thumb">
		{#if listing.imageUrl}
			<img
				src={listing.imageUrl}
				alt={`Cover of ${listing.title}`}
				loading="lazy"
				decoding="async"
			/>
		{:else}
			<div class="thumb-placeholder" aria-hidden="true">
				<BookOpen size={36} />
			</div>
		{/if}
		<span class="badge condition">{conditionLabel}</span>
	</div>

	<div class="body">
		<h3 class="title">{listing.title}</h3>
		{#if listing.author}
			<p class="author">{listing.author}</p>
		{/if}
		<p class="price" class:free={isFree}>{priceLabel}</p>

		{#if listing.classLevelLabel || listing.schoolName || listing.openToSwap || listing.isBundle || isSpecialCategory}
			<div class="tags">
				{#if listing.isBundle}
					<span class="tag bundle-tag">
						{listing.bundleItems.length > 0
							? `Pack · ${listing.bundleItems.length} books`
							: 'Class Pack'}
					</span>
				{/if}
				{#if isSpecialCategory}
					<span class="tag category-tag">{listing.category}</span>
				{/if}
				{#if listing.openToSwap}
					<span class="tag swap-tag">Open to swap</span>
				{/if}
				{#if listing.classLevelLabel}
					<span class="tag class-tag">{listing.classLevelLabel}</span>
				{/if}
				{#if listing.schoolName}
					<span class="tag school-tag">{listing.schoolName}</span>
				{/if}
			</div>
		{/if}
	</div>
</a>

<style>
	.book-card {
		display: flex;
		flex-direction: column;
		background: var(--bg-card);
		border: 1px solid var(--border-color);
		border-radius: 0.9rem;
		overflow: hidden;
		box-shadow: var(--shadow-sm);
		transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;
		color: inherit;
		text-decoration: none;
	}

	.book-card:hover {
		transform: translateY(-3px);
		box-shadow: var(--shadow-md);
		border-color: var(--scholar-blue);
	}

	.thumb {
		position: relative;
		aspect-ratio: 4 / 3;
		background: var(--bg-tertiary);
		overflow: hidden;
	}

	.thumb img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		display: block;
	}

	.thumb-placeholder {
		width: 100%;
		height: 100%;
		display: flex;
		align-items: center;
		justify-content: center;
		color: var(--text-muted);
	}

	.badge.condition {
		position: absolute;
		top: 0.6rem;
		left: 0.6rem;
		background: rgba(15, 23, 42, 0.78);
		color: #f8fafc;
		font-size: 0.72rem;
		font-weight: 600;
		padding: 0.2rem 0.55rem;
		border-radius: 999px;
	}

	.body {
		display: flex;
		flex-direction: column;
		gap: 0.3rem;
		padding: 0.9rem 1rem 1rem;
		flex: 1;
	}

	.title {
		font-size: 0.98rem;
		line-height: 1.3;
		color: var(--text-primary);
		margin: 0;
		display: -webkit-box;
		-webkit-line-clamp: 2;
		line-clamp: 2;
		-webkit-box-orient: vertical;
		overflow: hidden;
	}

	.author {
		font-size: 0.85rem;
		color: var(--text-secondary);
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
		margin: 0;
	}

	.price {
		font-size: 1.05rem;
		font-weight: 700;
		color: var(--scholar-blue);
		margin: 0.25rem 0 0;
	}

	.price.free {
		color: var(--emerald-green);
	}

	.tags {
		display: flex;
		flex-wrap: wrap;
		gap: 0.35rem;
		margin-top: auto;
		padding-top: 0.45rem;
	}

	.tag {
		font-size: 0.72rem;
		font-weight: 500;
		padding: 0.18rem 0.5rem;
		border-radius: 0.4rem;
		max-width: 100%;
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
	}

	.class-tag {
		background: var(--scholar-blue-light);
		color: var(--scholar-blue);
	}

	.school-tag {
		background: var(--bg-tertiary);
		color: var(--text-secondary);
	}

	.swap-tag {
		background: rgba(13, 148, 136, 0.14);
		color: #0f766e;
	}

	:global([data-theme='dark']) .swap-tag {
		background: rgba(45, 212, 191, 0.16);
		color: #5eead4;
	}

	.category-tag {
		background: rgba(234, 88, 12, 0.14);
		color: #c2410c;
	}

	:global([data-theme='dark']) .category-tag {
		background: rgba(251, 146, 60, 0.18);
		color: #fdba74;
	}

	.bundle-tag {
		background: rgba(67, 56, 202, 0.14);
		color: #3730a3;
	}

	:global([data-theme='dark']) .bundle-tag {
		background: rgba(129, 140, 248, 0.2);
		color: #c7d2fe;
	}
</style>
