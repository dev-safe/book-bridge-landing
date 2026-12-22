<script>
	import { Users } from 'lucide-svelte';
	import WebInterestCta from '$lib/components/WebInterestCta.svelte';
	import { buildAppIntentUrl, groupClassLevels, SITE_URL } from '$lib/catalog.js';

	let { data } = $props();

	const groupedClasses = $derived(groupClassLevels(data.lookups.classLevels));
	const sellIntentUrl = buildAppIntentUrl('/sell');
</script>

<svelte:head>
	<title>Wanted Textbooks in Cameroon | BookBridge</title>
	<meta
		name="description"
		content="See which GCE, Francophone, and university textbooks Cameroonian students are actively looking for right now on BookBridge."
	/>
	<link rel="canonical" href={`${SITE_URL}/wanted`} />
	<meta property="og:title" content="Wanted Textbooks in Cameroon | BookBridge" />
	<meta
		property="og:description"
		content="Students are asking for these textbooks. List your copy on BookBridge and notify waiting buyers instantly."
	/>
	<meta property="og:url" content={`${SITE_URL}/wanted`} />
</svelte:head>

<section class="wanted-page container">
	<header class="wanted-header">
		<div>
			<h1>Students Are Looking For</h1>
			<p class="subtitle">
				Anonymous list of textbooks students have requested. Have one at home? List it in BookBridge
				and we'll notify them automatically.
			</p>
		</div>
		<a class="browse-link" href="/books">← Browse available books</a>
	</header>

	<form class="filter-bar" method="GET" action="/wanted">
		<label>
			<span>Filter by class</span>
			<select name="class" value={data.classId}>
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
		<div class="filter-btns">
			<button type="submit" class="btn-primary">Filter</button>
			{#if data.classId}
				<a class="clear-link" href="/wanted">Clear</a>
			{/if}
		</div>
	</form>

	{#if data.unavailable}
		<div class="empty-state">
			<h2>Wanted board is updating</h2>
			<p>
				Check back shortly, or open the BookBridge Android app to see live student book requests.
			</p>
		</div>
	{:else if data.items.length === 0}
		<div class="empty-state">
			<h2>No open requests for this filter</h2>
			<p>Students can request any book inside BookBridge when they don't find it in search.</p>
			<a class="btn-secondary" href="/books">Browse available books</a>
		</div>
	{:else}
		<div class="wanted-grid">
			{#each data.items as item (`${item.title}-${item.classLevelId ?? ''}-${item.subjectId ?? ''}`)}
				<article class="wanted-card">
					<div class="card-top">
						<h2>{item.title}</h2>
						<span class="count-pill">
							<Users size={14} />
							{item.requestCount} {item.requestCount === 1 ? 'student' : 'students'}
						</span>
					</div>

					{#if item.classLevelLabel || item.subjectName}
						<div class="tags">
							{#if item.classLevelLabel}
								<span class="tag class-tag">{item.classLevelLabel}</span>
							{/if}
							{#if item.subjectName}
								<span class="tag subject-tag">{item.subjectName}</span>
							{/if}
						</div>
					{/if}

					<a class="have-link" href={sellIntentUrl}>I have this book → Open in BookBridge</a>
				</article>
			{/each}
		</div>
	{/if}

	<div class="bottom-cta">
		<h3>Have used textbooks gathering dust?</h3>
		<p>List them in under a minute on BookBridge and reach students who already asked for them.</p>
		<WebInterestCta
			event="sell_wanted"
			intentUrl={sellIntentUrl}
			primaryLabel="Sell in BookBridge"
			platform={data.platform}
			compact
		/>
	</div>
</section>

<style>
	.wanted-page {
		padding-top: 7rem;
		padding-bottom: 4rem;
		max-width: 960px;
	}

	.wanted-header {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		align-items: flex-end;
		gap: 1rem;
		margin-bottom: 1.5rem;
	}

	.wanted-header h1 {
		font-size: clamp(1.75rem, 3vw, 2.2rem);
		margin: 0;
	}

	.subtitle {
		color: var(--text-secondary);
		max-width: 600px;
		margin: 0.35rem 0 0;
	}

	.browse-link {
		color: var(--scholar-blue);
		font-weight: 600;
		font-size: 0.95rem;
	}

	.browse-link:hover {
		text-decoration: underline;
	}

	.filter-bar {
		display: flex;
		flex-wrap: wrap;
		align-items: flex-end;
		gap: 0.75rem;
		background: var(--bg-card);
		border: 1px solid var(--border-color);
		border-radius: 0.9rem;
		padding: 1rem 1.25rem;
		box-shadow: var(--shadow-sm);
		margin-bottom: 1.75rem;
	}

	.filter-bar label {
		flex: 1 1 240px;
		display: flex;
		flex-direction: column;
		gap: 0.3rem;
		font-size: 0.82rem;
		font-weight: 600;
		color: var(--text-secondary);
	}

	.filter-bar select {
		padding: 0.65rem 0.75rem;
		border-radius: 0.55rem;
		border: 1px solid var(--border-color);
		background: var(--bg-primary);
		color: var(--text-primary);
		font: inherit;
	}

	.filter-btns {
		display: flex;
		align-items: center;
		gap: 0.85rem;
	}

	.filter-btns .btn-primary {
		padding: 0.68rem 1.3rem;
	}

	.clear-link {
		color: var(--text-muted);
		font-size: 0.9rem;
	}

	.clear-link:hover {
		color: var(--scholar-blue);
	}

	.wanted-grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
		gap: 1rem;
	}

	.wanted-card {
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
		background: var(--bg-card);
		border: 1px solid var(--border-color);
		border-radius: 0.9rem;
		padding: 1.15rem 1.25rem;
		box-shadow: var(--shadow-sm);
	}

	.card-top {
		display: flex;
		justify-content: space-between;
		align-items: flex-start;
		gap: 0.75rem;
	}

	.wanted-card h2 {
		font-size: 1.05rem;
		color: var(--text-primary);
		margin: 0;
		line-height: 1.35;
	}

	.count-pill {
		display: inline-flex;
		align-items: center;
		gap: 0.3rem;
		flex-shrink: 0;
		font-size: 0.76rem;
		font-weight: 700;
		color: var(--emerald-green);
		background: rgba(46, 204, 113, 0.12);
		padding: 0.22rem 0.55rem;
		border-radius: 999px;
	}

	.tags {
		display: flex;
		flex-wrap: wrap;
		gap: 0.4rem;
	}

	.tag {
		font-size: 0.76rem;
		font-weight: 500;
		padding: 0.2rem 0.55rem;
		border-radius: 0.4rem;
	}

	.class-tag {
		background: var(--scholar-blue-light);
		color: var(--scholar-blue);
	}

	.subject-tag {
		background: var(--bg-tertiary);
		color: var(--text-secondary);
	}

	.have-link {
		margin-top: auto;
		font-size: 0.88rem;
		font-weight: 600;
		color: var(--scholar-blue);
	}

	.have-link:hover {
		text-decoration: underline;
	}

	.empty-state,
	.bottom-cta {
		background: var(--bg-card);
		border: 1px solid var(--border-color);
		border-radius: 1rem;
		padding: 2rem 1.5rem;
		text-align: center;
	}

	.empty-state h2,
	.bottom-cta h3 {
		color: var(--text-primary);
		margin: 0 0 0.5rem;
	}

	.empty-state p,
	.bottom-cta p {
		color: var(--text-secondary);
		max-width: 520px;
		margin: 0 auto 1rem;
	}

	.bottom-cta {
		margin-top: 2.25rem;
	}
</style>
