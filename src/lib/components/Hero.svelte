<script>
  import { Search, ArrowRight, Trophy, WifiOff, Package, ExternalLink } from "lucide-svelte";
  import heroHome from "$lib/assets/hero-home.jpg";
  import heroFlashcard from "$lib/assets/hero-flashcard.jpg";
  import googlePlayBadge from "$lib/assets/google-play-badge.png";
  import { DEVSAFE_SITE_LINK, PLAY_STORE_LINK } from "$lib/links.js";

  /** @type {{ availableCount?: number }} */
  let { availableCount = 0 } = $props();

  const quickFilters = [
    { label: "Free / Donate", href: "/books?free=1", tone: "emerald" },
    { label: "Class Packs", href: "/books?bundle=1", tone: "indigo" },
    { label: "Open to Swap", href: "/books?swap=1", tone: "teal" },
    { label: "Past Questions", href: "/books?category=Past+Questions", tone: "orange" },
    { label: "Study Gear", href: "/books?category=Study+Gear", tone: "blue" },
  ];
</script>

<section class="hero">
  <div class="hero-backdrop" aria-hidden="true"></div>

  <div class="container hero-grid">
    <div class="hero-copy">
      <div class="badge-row">
        <span class="award-badge">
          <Trophy size={14} />
          <span>3rd Place · ICT for Africa Tech Challenge 2026</span>
        </span>
        <span class="live-pill">
          <span class="live-dot" aria-hidden="true"></span>
          <span>v1.9 Live</span>
        </span>
      </div>

      <h1>
        Buy, sell &amp; swap used textbooks <span class="accent">across Cameroon.</span>
      </h1>

      <p class="hero-subtitle">
        Save up to 70% on GCE, Francophone &amp; University textbooks — plus revise daily with
        100% offline GCE &amp; BAC flashcards.
      </p>
      <p class="hero-fr">
        Achète, vends et échange tes manuels scolaires à Yaoundé, Douala, Buea, Bamenda &amp; Dschang.
      </p>

      <form class="hero-search" action="/books" method="GET" role="search">
        <Search size={19} class="search-icon" aria-hidden="true" />
        <input
          type="search"
          name="q"
          placeholder="Search title, author, GCE, Terminale..."
          aria-label="Search textbooks on BookBridge"
        />
        <button type="submit" class="search-submit">
          <span>Search</span>
          <ArrowRight size={16} />
        </button>
      </form>

      <div class="quick-filters" aria-label="Quick catalog filters">
        {#each quickFilters as filter}
          <a href={filter.href} class="quick-chip tone-{filter.tone}">
            {filter.label}
          </a>
        {/each}
      </div>

      <div class="hero-actions">
        <a
          href={PLAY_STORE_LINK}
          target="_blank"
          rel="noopener noreferrer"
          class="play-link"
          aria-label="Get BookBridge on Google Play"
        >
          <img
            src={googlePlayBadge}
            alt="Get it on Google Play"
            class="play-badge"
            width="168"
            height="50"
          />
        </a>
        <a href="/books" class="btn-secondary catalog-cta">
          <span>Browse Live Catalog</span>
          {#if availableCount > 0}
            <span class="count-pill">{availableCount} live</span>
          {/if}
          <ArrowRight size={16} />
        </a>
      </div>

      <p class="devsafe-byline">
        A flagship product by
        <a
          href={DEVSAFE_SITE_LINK}
          target="_blank"
          rel="noopener noreferrer"
          class="devsafe-inline"
        >
          <span>DevSafe</span>
          <ExternalLink size={12} />
        </a>
        · Yaoundé, Cameroon
      </p>
    </div>

    <div class="hero-visual" aria-label="BookBridge mobile app preview">
      <div class="visual-glow" aria-hidden="true"></div>

      <div class="phone-frame main-phone">
        <div class="phone-screen">
          <div class="phone-status-mask" aria-hidden="true">
            <span>9:41</span>
            <span class="phone-status-icons">
              <span class="status-signal"></span>
              <span class="status-battery"></span>
            </span>
          </div>
          <img
            src={heroHome}
            alt="BookBridge home feed showing Class Packs, nearby distance filters, free and affordable textbooks in FCFA"
            loading="eager"
            decoding="async"
          />
        </div>
      </div>

      <div class="floating-card flashcard-peek">
        <div class="peek-screen">
          <div class="phone-status-mask compact" aria-hidden="true">
            <span>9:41</span>
            <span class="status-battery"></span>
          </div>
          <img
            src={heroFlashcard}
            alt="Offline GCE A-Level Computer Science flashcard with answer and examiner tip"
            loading="eager"
            decoding="async"
          />
        </div>
        <div class="peek-caption">
          <WifiOff size={13} />
          <span>Offline GCE &amp; BAC · 0 MB</span>
        </div>
      </div>

      <div class="floating-pill bundle-pill">
        <span class="pill-icon"><Package size={15} /></span>
        <div>
          <strong>Pack · 3 books</strong>
          <span>Free &amp; open to swap</span>
        </div>
      </div>
    </div>
  </div>
</section>

<style>
  .hero {
    position: relative;
    padding: 7.5rem 0 4.5rem;
    overflow: hidden;
  }

  .hero-backdrop {
    position: absolute;
    inset: 0;
    background:
      radial-gradient(circle at 14% 20%, rgba(26, 77, 140, 0.09), transparent 42%),
      radial-gradient(circle at 86% 18%, rgba(5, 150, 105, 0.08), transparent 38%),
      radial-gradient(circle at 74% 85%, rgba(67, 56, 202, 0.06), transparent 40%),
      linear-gradient(rgba(15, 23, 42, 0.025) 1px, transparent 1px),
      linear-gradient(90deg, rgba(15, 23, 42, 0.025) 1px, transparent 1px);
    background-size: auto, auto, auto, 44px 44px, 44px 44px;
    mask-image: linear-gradient(to bottom, black 70%, transparent 100%);
    -webkit-mask-image: linear-gradient(to bottom, black 70%, transparent 100%);
    pointer-events: none;
  }

  :global([data-theme="dark"]) .hero-backdrop {
    background:
      radial-gradient(circle at 14% 20%, rgba(59, 130, 246, 0.16), transparent 44%),
      radial-gradient(circle at 86% 18%, rgba(16, 185, 129, 0.12), transparent 38%),
      radial-gradient(circle at 74% 85%, rgba(99, 102, 241, 0.12), transparent 40%),
      linear-gradient(rgba(255, 255, 255, 0.025) 1px, transparent 1px),
      linear-gradient(90deg, rgba(255, 255, 255, 0.025) 1px, transparent 1px);
    background-size: auto, auto, auto, 44px 44px, 44px 44px;
  }

  .hero-grid {
    position: relative;
    display: grid;
    grid-template-columns: 1.18fr 0.92fr;
    gap: 3.5rem;
    align-items: center;
  }

  .badge-row {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.6rem;
    margin-bottom: 1.35rem;
  }

  .award-badge {
    display: inline-flex;
    align-items: center;
    gap: 0.45rem;
    padding: 0.38rem 0.85rem;
    border-radius: 999px;
    font-size: 0.8rem;
    font-weight: 600;
    color: var(--bridge-orange);
    background: var(--bridge-orange-light);
    border: 1px solid rgba(234, 88, 12, 0.22);
  }

  .live-pill {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    padding: 0.38rem 0.78rem;
    border-radius: 999px;
    font-size: 0.78rem;
    font-weight: 600;
    color: var(--emerald-green);
    background: var(--emerald-light);
    border: 1px solid rgba(5, 150, 105, 0.22);
  }

  .live-dot {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: var(--emerald-green);
    box-shadow: 0 0 0 3px rgba(5, 150, 105, 0.22);
  }

  h1 {
    font-size: clamp(2.35rem, 4.4vw, 3.85rem);
    font-weight: 800;
    letter-spacing: -0.035em;
    line-height: 1.07;
    color: var(--text-primary);
    margin-bottom: 1.15rem;
  }

  .accent {
    color: var(--scholar-blue);
  }

  .hero-subtitle {
    font-size: clamp(1.03rem, 1.35vw, 1.18rem);
    line-height: 1.62;
    color: var(--text-secondary);
    max-width: 570px;
    margin-bottom: 0.5rem;
  }

  .hero-fr {
    font-size: 0.9rem;
    font-style: italic;
    color: var(--text-muted);
    max-width: 540px;
    margin-bottom: 1.75rem;
  }

  .hero-search {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    background: var(--bg-card);
    border: 1px solid var(--border-color);
    border-radius: 14px;
    padding: 0.42rem 0.42rem 0.42rem 1rem;
    box-shadow: var(--shadow-md);
    max-width: 560px;
    margin-bottom: 0.95rem;
    transition: border-color 0.2s ease, box-shadow 0.2s ease;
  }

  .hero-search:focus-within {
    border-color: var(--scholar-blue);
    box-shadow: 0 0 0 4px var(--scholar-blue-light), var(--shadow-md);
  }

  .hero-search :global(.search-icon) {
    color: var(--text-muted);
    flex-shrink: 0;
  }

  .hero-search input {
    flex: 1;
    min-width: 0;
    border: none;
    background: transparent;
    color: var(--text-primary);
    font-family: inherit;
    font-size: 0.96rem;
    padding: 0.55rem 0.25rem;
    outline: none;
  }

  .hero-search input::placeholder {
    color: var(--text-muted);
  }

  .search-submit {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    background: var(--btn-primary-bg);
    color: var(--btn-primary-text);
    padding: 0.7rem 1.2rem;
    border-radius: 10px;
    font-size: 0.9rem;
    font-weight: 600;
    flex-shrink: 0;
  }

  .search-submit:hover {
    background: var(--btn-primary-hover);
  }

  .quick-filters {
    display: flex;
    flex-wrap: wrap;
    gap: 0.45rem;
    margin-bottom: 1.9rem;
    max-width: 580px;
  }

  .quick-chip {
    display: inline-flex;
    align-items: center;
    padding: 0.34rem 0.78rem;
    border-radius: 999px;
    font-size: 0.8rem;
    font-weight: 600;
    border: 1px solid transparent;
  }

  .quick-chip:hover {
    transform: translateY(-1px);
  }

  .tone-emerald {
    background: var(--emerald-light);
    color: var(--emerald-green);
    border-color: rgba(5, 150, 105, 0.2);
  }

  .tone-indigo {
    background: var(--indigo-light);
    color: var(--indigo-accent);
    border-color: rgba(67, 56, 202, 0.2);
  }

  .tone-teal {
    background: var(--teal-light);
    color: var(--teal-accent);
    border-color: rgba(13, 148, 136, 0.2);
  }

  .tone-orange {
    background: var(--bridge-orange-light);
    color: var(--bridge-orange);
    border-color: rgba(234, 88, 12, 0.2);
  }

  .tone-blue {
    background: var(--scholar-blue-light);
    color: var(--scholar-blue);
    border-color: rgba(26, 77, 140, 0.2);
  }

  .hero-actions {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.9rem;
  }

  .play-link {
    display: inline-flex;
    align-items: center;
    line-height: 0;
  }

  .play-link:hover {
    transform: translateY(-2px);
  }

  .play-badge {
    height: 68px;
    width: auto;
    margin: -10px -13px;
    display: block;
    filter: drop-shadow(0 6px 14px rgba(15, 23, 42, 0.16));
  }

  .catalog-cta {
    padding: 0.72rem 1.25rem;
    border-radius: 10px;
  }

  .count-pill {
    font-size: 0.74rem;
    font-weight: 700;
    padding: 0.14rem 0.5rem;
    border-radius: 999px;
    background: var(--emerald-light);
    color: var(--emerald-green);
  }

  .devsafe-byline {
    margin-top: 1.1rem;
    font-size: 0.85rem;
    color: var(--text-muted);
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.3rem;
  }

  .devsafe-inline {
    display: inline-flex;
    align-items: center;
    gap: 0.25rem;
    font-weight: 600;
    color: var(--scholar-blue);
    text-decoration: underline;
    text-decoration-color: rgba(26, 77, 140, 0.35);
    text-underline-offset: 3px;
  }

  .devsafe-inline:hover {
    text-decoration-color: var(--scholar-blue);
  }

  :global([data-theme="dark"]) .devsafe-inline {
    text-decoration-color: rgba(96, 165, 250, 0.45);
  }

  /* Visual phone showcase */
  .hero-visual {
    position: relative;
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 1rem 0 1.5rem;
  }

  .visual-glow {
    position: absolute;
    width: 360px;
    height: 360px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(26, 77, 140, 0.2), rgba(5, 150, 105, 0.1) 55%, transparent 72%);
    filter: blur(28px);
    z-index: 0;
  }

  .phone-frame {
    position: relative;
    z-index: 2;
    width: min(278px, 76vw);
    margin-right: 52px;
    padding: 9px;
    border-radius: 36px;
    background: linear-gradient(155deg, #1e293b, #0b1220);
    box-shadow:
      0 32px 64px rgba(15, 23, 42, 0.24),
      0 0 0 1px rgba(255, 255, 255, 0.14) inset;
  }

  .phone-screen {
    position: relative;
    border-radius: 28px;
    overflow: hidden;
    background: #1a4d8c;
    aspect-ratio: 460 / 1024;
  }

  .phone-screen img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }

  .floating-card.flashcard-peek {
    position: absolute;
    right: -12px;
    bottom: 24px;
    z-index: 3;
    width: 150px;
    padding: 6px;
    border-radius: 20px;
    background: var(--bg-card);
    border: 1px solid var(--border-color);
    box-shadow: var(--shadow-lg);
    transform: rotate(3.5deg);
    transition: transform 0.3s ease;
  }

  .floating-card.flashcard-peek:hover {
    transform: rotate(0deg) translateY(-4px);
  }

  .peek-screen {
    position: relative;
    border-radius: 14px;
    overflow: hidden;
    aspect-ratio: 460 / 760;
    background: #1a4d8c;
  }

  .peek-screen img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: top;
    display: block;
  }

  .phone-status-mask.compact {
    height: 5.8%;
    font-size: 0.5rem;
    padding: 0 8%;
  }

  .peek-caption {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.3rem;
    padding: 0.45rem 0.2rem 0.22rem;
    font-size: 0.66rem;
    font-weight: 700;
    color: var(--scholar-blue);
    white-space: nowrap;
  }

  .floating-pill.bundle-pill {
    position: absolute;
    left: -18px;
    top: -4px;
    z-index: 3;
    display: flex;
    align-items: center;
    gap: 0.65rem;
    padding: 0.65rem 0.92rem;
    border-radius: 14px;
    background: var(--bg-card);
    border: 1px solid var(--border-color);
    box-shadow: var(--shadow-md);
  }

  .pill-icon {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 32px;
    height: 32px;
    border-radius: 10px;
    background: var(--indigo-light);
    color: var(--indigo-accent);
    flex-shrink: 0;
  }

  .bundle-pill strong {
    display: block;
    font-size: 0.82rem;
    color: var(--text-primary);
    line-height: 1.2;
  }

  .bundle-pill span {
    font-size: 0.72rem;
    color: var(--text-muted);
  }

  @media (max-width: 1024px) {
    .hero-grid {
      grid-template-columns: 1fr;
      gap: 3rem;
      text-align: center;
    }

    .badge-row,
    .quick-filters,
    .hero-actions,
    .devsafe-byline {
      justify-content: center;
    }

    .hero-subtitle,
    .hero-fr,
    .hero-search,
    .quick-filters {
      margin-left: auto;
      margin-right: auto;
    }

    .phone-frame {
      margin-right: 0;
    }

    .floating-card.flashcard-peek {
      right: 10%;
    }

    .floating-pill.bundle-pill {
      left: 10%;
      top: 0;
    }
  }

  @media (max-width: 640px) {
    .hero {
      padding: 5.75rem 0 3.25rem;
    }

    .hero-search {
      padding: 0.35rem 0.35rem 0.35rem 0.8rem;
    }

    .search-submit span {
      display: none;
    }

    .search-submit {
      padding: 0.68rem 0.82rem;
    }

    .floating-card.flashcard-peek,
    .floating-pill.bundle-pill {
      display: none;
    }

    .phone-frame {
      width: 248px;
      border-radius: 32px;
    }

    .phone-screen {
      border-radius: 24px;
    }
  }
</style>
