<script>
	import { Search, SlidersHorizontal, ArrowLeft, ArrowRight } from 'lucide-svelte';
	import BookCard from '$lib/components/BookCard.svelte';
	import { CATEGORIES, groupClassLevels, SITE_URL } from '$lib/catalog.js';
	import { PLAY_STORE_LINK } from '$lib/links.js';

	let { data } = $props();

	const groupedClasses = $derived(groupClassLevels(data.lookups.classLevels));
	const totalPages = $derived(Math.max(1, Math.ceil(data.total / data.pageSize)));
	const hasFilters = $derived(
		Boolean(
			data.filters.q ||
				data.filters.system ||
				data.filters.classId ||
				data.filters.subjectId ||
				data.filters.schoolId ||
				data.filters.category ||
				data.filters.freeOnly ||
				data.filters.swapOnly ||
				data.filters.bundleOnly ||
				data.filters.sort !== 'newest'
		)
	);

	/**
	 * @param {number} targetPage
	 * @returns {string}
	 */
	function pageHref(targetPage) {
		const params = new URLSearchParams();
		if (data.filters.q) params.set('q', data.filters.q);
		if (data.filters.system) params.set('system', data.filters.system);
		if (data.filters.classId) params.set('class', data.filters.classId);
		if (data.filters.subjectId) params.set('subject', data.filters.subjectId);
		if (data.filters.schoolId) params.set('school', data.filters.schoolId);
		if (data.filters.category) params.set('category', data.filters.category);
		if (data.filters.freeOnly) params.set('free', '1');
		if (data.filters.swapOnly) params.set('swap', '1');
		if (data.filters.bundleOnly) params.set('bundle', '1');
		if (data.filters.sort && data.filters.sort !== 'newest') params.set('sort', data.filters.sort);
		if (targetPage > 1) params.set('page', String(targetPage));
		const qs = params.toString();
		return qs ? `/books?${qs}` : '/books';
	}
</script>

<svelte:head>
	<title>Browse Used Textbooks in Cameroon | BookBridge</title>
	<meta
		name="description"
		content="Search used GCE, Francophone (6e–Terminale), and university textbooks, past questions, and study gear across Cameroon on BookBridge."
	/>
	<link rel="canonical" href={`${SITE_URL}/books`} />
	<meta property="og:title" content="Browse Used Textbooks in Cameroon | BookBridge" />
	<meta
		property="og:description"
		content="Search affordable used textbooks by class, subject, and school across Cameroon."
	/>
	<meta property="og:url" content={`${SITE_URL}/books`} />
</svelte:head>

<section class="catalog-page container">
	<header class="catalog-header">
		<div>
			<h1>Browse Books</h1>
			<p class="subtitle">
				Used textbooks from students across Cameroon. Filter by class, subject, or school.
			</p>
		</div>
		<a class="wanted-link" href="/wanted">See wanted books →</a>
	</header>

	<form class="filters" method="GET" action="/books">
		<div class="search-row">
			<div class="search-field">
				<Search size={18} />
				<input
					type="search"
					name="q"
					value={data.filters.q}
					placeholder="Search by title or author..."
					aria-label="Search books"
				/>
			</div>
			<button type="submit" class="btn-primary submit-btn">Search</button>
		</div>

		<div class="select-grid">
			<label>
				<span>System</span>
				<select name="system" value={data.filters.system}>
					<option value="">All systems</option>
					<option value="gce">Anglophone (GCE)</option>
					<option value="francophone">Francophone</option>
					<option value="university">University / Université</option>
				</select>
			</label>

			<label>
				<span>Class</span>
				<select name="class" value={data.filters.classId}>
					<option value="">All classes</option>
					{#each groupedClasses as group (group.system)}
						<optgroup label={group.label}>
							{#each group.levels as lvl (lvl.id)}
								<option value={lvl.id}>{lvl.label}</option>
							{/each}
						</optgroup>
					{/each}
				</select>
			</label>

			<label>
				<span>Subject</span>
				<select name="subject" value={data.filters.subjectId}>
					<option value="">All subjects</option>
					{#each data.lookups.subjects as subject (subject.id)}
						<option value={subject.id}>{subject.name}</option>
					{/each}
				</select>
			</label>

			<label>
				<span>School</span>
				<select name="school" value={data.filters.schoolId}>
					<option value="">All schools</option>
					{#each data.lookups.schools as school (school.id)}
						<option value={school.id}>
							{school.town ? `${school.name} (${school.town})` : school.name}
						</option>
					{/each}
				</select>
			</label>

			<label>
				<span>Category</span>
				<select name="category" value={data.filters.category}>
					<option value="">All categories</option>
					{#each CATEGORIES as cat (cat)}
						<option value={cat}>{cat}</option>
					{/each}
				</select>
			</label>

			<label>
				<span>Sort</span>
				<select name="sort" value={data.filters.sort}>
					<option value="newest">Newest first</option>
					<option value="price_asc">Price: low to high</option>
					<option value="price_desc">Price: high to low</option>
				</select>
			</label>
		</div>

		<div class="toggle-row">
			<label class="toggle-pill">
				<input type="checkbox" name="free" value="1" checked={data.filters.freeOnly} />
				<span>Free / Donate only</span>
			</label>
			<label class="toggle-pill">
				<input type="checkbox" name="swap" value="1" checked={data.filters.swapOnly} />
				<span>Open to swap</span>
			</label>
			<label class="toggle-pill">
				<input type="checkbox" name="bundle" value="1" checked={data.filters.bundleOnly} />
				<span>Class Packs only</span>
			</label>
		</div>

		<div class="filter-footer">
			<span class="result-count">
				<SlidersHorizontal size={15} />
				{data.total} {data.total === 1 ? 'book' : 'books'} available
			</span>
			<div class="filter-actions">
				{#if hasFilters}
					<a class="reset-link" href="/books">Clear filters</a>
				{/if}
				<button type="submit" class="apply-btn">Apply filters</button>
			</div>
		</div>
	</form>

	{#if data.unavailable}
		<div class="empty-state">
			<h2>Catalog temporarily unavailable</h2>
			<p>Please try again in a moment, or browse directly inside the BookBridge Android app.</p>
			<a class="btn-primary" href={PLAY_STORE_LINK} target="_blank" rel="noopener noreferrer">
				Get BookBridge on Google Play
			</a>
		</div>
	{:else if data.listings.length === 0}
		<div class="empty-state">
			<h2>No matching books right now</h2>
			<p>
				Try clearing a filter, or check the wanted board to see what other students are asking for.
			</p>
			<div class="empty-actions">
				<a class="btn-secondary" href="/books">Clear filters</a>
				<a class="btn-primary" href="/wanted">Check Wanted Board</a>
			</div>
		</div>
	{:else}
		<div class="grid">
			{#each data.listings as listing (listing.id)}
				<BookCard {listing} />
			{/each}
		</div>

		{#if totalPages > 1}
			<nav class="pagination" aria-label="Pagination">
				{#if data.page > 1}
					<a class="page-btn" href={pageHref(data.page - 1)}>
						<ArrowLeft size={16} /> Previous
					</a>
				{:else}
					<span class="page-btn disabled"><ArrowLeft size={16} /> Previous</span>
				{/if}

				<span class="page-info">Page {data.page} of {totalPages}</span>

				{#if data.page < totalPages}
					<a class="page-btn" href={pageHref(data.page + 1)}>
						Next <ArrowRight size={16} />
					</a>
				{:else}
					<span class="page-btn disabled">Next <ArrowRight size={16} /></span>
				{/if}
			</nav>
		{/if}
	{/if}
</section>

<style>
	.catalog-page {
		padding-top: 7rem;
		padding-bottom: 4rem;
	}

	.catalog-header {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		align-items: flex-end;
		gap: 1rem;
		margin-bottom: 1.5rem;
	}

	.catalog-header h1 {
		font-size: clamp(1.75rem, 3vw, 2.3rem);
		margin: 0;
	}

	.subtitle {
		color: var(--text-secondary);
		margin: 0.35rem 0 0;
	}

	.wanted-link {
		color: var(--scholar-blue);
		font-weight: 600;
		font-size: 0.95rem;
	}

	.wanted-link:hover {
		text-decoration: underline;
	}

	.filters {
		background: var(--bg-card);
		border: 1px solid var(--border-color);
		border-radius: 1rem;
		padding: 1.25rem;
		box-shadow: var(--shadow-sm);
		margin-bottom: 2rem;
	}

	.search-row {
		display: flex;
		gap: 0.75rem;
		margin-bottom: 1rem;
	}

	.search-field {
		flex: 1;
		display: flex;
		align-items: center;
		gap: 0.6rem;
		background: var(--bg-primary);
		border: 1px solid var(--border-color);
		border-radius: 0.65rem;
		padding: 0 0.9rem;
		color: var(--text-muted);
	}

	.search-field:focus-within {
		border-color: var(--scholar-blue);
	}

	.search-field input {
		flex: 1;
		border: none;
		background: transparent;
		color: var(--text-primary);
		font: inherit;
		padding: 0.75rem 0;
		outline: none;
	}

	.submit-btn {
		padding: 0.75rem 1.4rem;
		white-space: nowrap;
	}

	.select-grid {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(170px, 1fr));
		gap: 0.75rem;
	}

	.select-grid label {
		display: flex;
		flex-direction: column;
		gap: 0.3rem;
		font-size: 0.8rem;
		font-weight: 600;
		color: var(--text-secondary);
	}

	.select-grid select {
		width: 100%;
		padding: 0.6rem 0.7rem;
		border-radius: 0.55rem;
		border: 1px solid var(--border-color);
		background: var(--bg-primary);
		color: var(--text-primary);
		font: inherit;
		font-size: 0.9rem;
	}

	.toggle-row {
		display: flex;
		flex-wrap: wrap;
		gap: 0.65rem;
		margin-top: 0.9rem;
	}

	.toggle-pill {
		display: inline-flex;
		align-items: center;
		gap: 0.45rem;
		padding: 0.4rem 0.75rem;
		border-radius: 999px;
		border: 1px solid var(--border-color);
		background: var(--bg-primary);
		font-size: 0.85rem;
		font-weight: 500;
		color: var(--text-primary);
		cursor: pointer;
	}

	.toggle-pill input {
		accent-color: var(--scholar-blue);
	}

	.filter-footer {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		align-items: center;
		gap: 0.75rem;
		margin-top: 1rem;
		padding-top: 0.85rem;
		border-top: 1px solid var(--border-subtle);
	}

	.result-count {
		display: inline-flex;
		align-items: center;
		gap: 0.4rem;
		font-size: 0.9rem;
		color: var(--text-secondary);
		font-weight: 500;
	}

	.filter-actions {
		display: flex;
		align-items: center;
		gap: 1rem;
	}

	.reset-link {
		font-size: 0.88rem;
		color: var(--text-muted);
	}

	.reset-link:hover {
		color: var(--scholar-blue);
	}

	.apply-btn {
		background: var(--scholar-blue-light);
		color: var(--scholar-blue);
		font-weight: 600;
		font-size: 0.88rem;
		padding: 0.45rem 0.9rem;
		border-radius: 0.55rem;
	}

	.apply-btn:hover {
		background: var(--scholar-blue);
		color: #fff;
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
		max-width: 480px;
		margin: 0 auto 1.5rem;
	}

	.empty-actions {
		display: flex;
		flex-wrap: wrap;
		justify-content: center;
		gap: 0.75rem;
	}

	.pagination {
		display: flex;
		justify-content: center;
		align-items: center;
		gap: 1rem;
		margin-top: 2.5rem;
	}

	.page-btn {
		display: inline-flex;
		align-items: center;
		gap: 0.35rem;
		padding: 0.6rem 1rem;
		border-radius: 0.6rem;
		border: 1px solid var(--border-color);
		background: var(--bg-card);
		color: var(--text-primary);
		font-weight: 600;
		font-size: 0.9rem;
	}

	.page-btn:hover:not(.disabled) {
		border-color: var(--scholar-blue);
		color: var(--scholar-blue);
	}

	.page-btn.disabled {
		opacity: 0.45;
		cursor: default;
	}

	.page-info {
		color: var(--text-secondary);
		font-size: 0.9rem;
	}

	@media (max-width: 600px) {
		.catalog-page {
			padding-left: 1rem;
			padding-right: 1rem;
		}

		.search-row {
			flex-direction: column;
		}

		.grid {
			grid-template-columns: repeat(2, minmax(0, 1fr));
			gap: 0.75rem;
		}
	}
</style>
