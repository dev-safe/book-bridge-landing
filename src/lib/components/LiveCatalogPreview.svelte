<script>
  import { ArrowRight, Sparkles } from "lucide-svelte";
  import BookCard from "$lib/components/BookCard.svelte";

  /** @type {{ listings?: import('$lib/catalog.js').PublicListing[], availableCount?: number }} */
  let { listings = [], availableCount = 0 } = $props();

  const shortcuts = [
    { label: "Anglophone (GCE)", href: "/books?system=gce" },
    { label: "Francophone (6e–Tle)", href: "/books?system=francophone" },
    { label: "University", href: "/books?system=university" },
    { label: "Past Questions", href: "/books?category=Past+Questions" },
    { label: "Class Packs", href: "/books?bundle=1" },
    { label: "Free Books", href: "/books?free=1" },
    { label: "Wanted Board", href: "/wanted" },
  ];
</script>

<section class="catalog-preview" aria-labelledby="catalog-preview-heading">
  <div class="container">
    <div class="preview-header">
      <div>
        <span class="section-eyebrow">
          <Sparkles size={13} />
          <span>Live Web Catalog</span>
        </span>
        <h2 id="catalog-preview-heading" class="section-heading">Fresh on BookBridge</h2>
        <p class="section-subcopy">
          {#if availableCount > 0}
            {availableCount} verified {availableCount === 1 ? "listing" : "listings"} available right now — browse straight from your browser, no install needed.
          {:else}
            Explore textbooks, Class Packs, and past papers straight from your browser — no install needed.
          {/if}
        </p>
      </div>

      <div class="header-actions">
        <a href="/wanted" class="btn-secondary">Wanted Board</a>
        <a href="/books" class="btn-primary">
          <span>Browse all books</span>
          <ArrowRight size={16} />
        </a>
      </div>
    </div>

    {#if listings.length > 0}
      <div class="listings-grid">
        {#each listings as listing (listing.id)}
          <BookCard {listing} />
        {/each}
      </div>
    {/if}

    <div class="shortcuts-strip" class:standalone={listings.length === 0}>
      <span class="shortcuts-label">Jump straight to:</span>
      <div class="shortcuts-list">
        {#each shortcuts as item}
          <a href={item.href} class="shortcut-pill">
            <span>{item.label}</span>
            <ArrowRight size={13} />
          </a>
        {/each}
      </div>
    </div>
  </div>
</section>

<style>
  .catalog-preview {
    padding: 3.5rem 0 4.5rem;
  }

  .preview-header {
    display: flex;
    flex-wrap: wrap;
    align-items: flex-end;
    justify-content: space-between;
    gap: 1.5rem;
    margin-bottom: 2.25rem;
  }

  .header-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 0.7rem;
  }

  .listings-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 1.15rem;
    margin-bottom: 1.5rem;
  }

  .shortcuts-strip {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.75rem 1rem;
    padding: 1rem 1.25rem;
    border-radius: 16px;
    background: var(--bg-secondary);
    border: 1px solid var(--border-color);
  }

  .shortcuts-strip.standalone {
    padding: 1.65rem;
    flex-direction: column;
    align-items: flex-start;
  }

  .shortcuts-label {
    font-size: 0.82rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    color: var(--text-muted);
    white-space: nowrap;
  }

  .shortcuts-list {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
  }

  .shortcut-pill {
    display: inline-flex;
    align-items: center;
    gap: 0.35rem;
    padding: 0.42rem 0.85rem;
    border-radius: 999px;
    font-size: 0.84rem;
    font-weight: 600;
    color: var(--text-primary);
    background: var(--bg-tertiary);
    border: 1px solid var(--border-subtle);
  }

  .shortcut-pill:hover {
    color: var(--scholar-blue);
    background: var(--scholar-blue-light);
    border-color: rgba(26, 77, 140, 0.25);
  }

  @media (max-width: 1024px) {
    .listings-grid {
      grid-template-columns: repeat(2, 1fr);
    }
  }

  @media (max-width: 520px) {
    .listings-grid {
      grid-template-columns: 1fr;
    }

    .header-actions {
      width: 100%;
    }

    .header-actions a {
      flex: 1;
    }
  }
</style>
