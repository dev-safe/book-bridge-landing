<script>
  import {
    Layers,
    WifiOff,
    Repeat,
    Calculator,
    SlidersHorizontal,
    ShieldCheck,
    Check,
  } from "lucide-svelte";
  import screenBundle from "$lib/assets/screen-bundle.jpg";
</script>

<section id="features" class="features-section">
  <div class="container">
    <div class="section-header">
      <span class="section-eyebrow">Built for Cameroonian Students</span>
      <h2 class="section-heading">
        Everything you need for the school year — in one lightweight app.
      </h2>
      <p class="section-subcopy centered">
        Designed for real classrooms, real student budgets, and low-bandwidth phones from Yaoundé to Bamenda.
      </p>
    </div>

    <div class="bento-grid">
      <!-- Row 1: Wide feature + Compact feature -->
      <article class="bento-card span-2 tone-indigo bundle-card">
        <div class="card-body">
          <div class="icon-chip indigo">
            <Layers size={22} />
          </div>
          <h3>Class Packs (Multi-Book Bundles)</h3>
          <p>
            Graduating to the next class? List <strong>2 to 15 books</strong> from the same class in a single post. Buyers searching for any individual book inside your pack still find your bundle.
          </p>
          <ul class="check-list">
            <li><Check size={15} /><span>One photo set &amp; price for the whole term</span></li>
            <li><Check size={15} /><span>Every included title stays individually searchable</span></li>
            <li><Check size={15} /><span>Ideal for Form 5, Upper Sixth, 3e &amp; Terminale</span></li>
          </ul>
        </div>
        <div class="bundle-preview" aria-hidden="true">
          <div class="mini-phone">
            <div class="phone-status-mask compact">
              <span>9:41</span>
              <span class="status-battery"></span>
            </div>
            <img src={screenBundle} alt="" loading="lazy" decoding="async" />
          </div>
        </div>
      </article>

      <article class="bento-card tone-blue">
        <div class="icon-chip blue">
          <WifiOff size={22} />
        </div>
        <h3>Offline GCE &amp; BAC Flashcards</h3>
        <p>
          Revise 5 quick cards a day with <strong>0 MB mobile data</strong>. Powered by Leitner spaced repetition, examiner tips, and daily streaks.
        </p>
        <div class="mini-meta">
          <span class="meta-pill blue">GCE A/O-Level</span>
          <span class="meta-pill indigo">BAC C &amp; D</span>
        </div>
      </article>

      <!-- Row 2: Compact feature + Wide/equal grid -->
      <article class="bento-card tone-emerald">
        <div class="icon-chip emerald">
          <Repeat size={22} />
        </div>
        <h3>Free / Donate &amp; Open to Swap</h3>
        <p>
          Remove the cash barrier. Give away textbooks to help another student, or toggle <strong>Open to swap</strong> to trade directly with classmates.
        </p>
        <div class="mini-meta">
          <span class="meta-pill emerald">0 FCFA Donations</span>
          <span class="meta-pill teal">Direct Trades</span>
        </div>
      </article>

      <article class="bento-card tone-orange">
        <div class="icon-chip orange">
          <Calculator size={22} />
        </div>
        <h3>Past Questions &amp; Study Gear</h3>
        <p>
          Year-round campus utility beyond September: find GCE, BAC &amp; Concours past papers, scientific calculators, geometry sets, and lab coats.
        </p>
      </article>

      <article class="bento-card tone-teal">
        <div class="icon-chip teal">
          <SlidersHorizontal size={22} />
        </div>
        <h3>Smart Academic &amp; Distance Filters</h3>
        <p>
          Filter by Anglophone (GCE), Francophone (6e–Terminale), or University level, subject, school, and distance (within 1 km, 2 km, 5 km, or 10 km).
        </p>
      </article>

      <!-- Row 3: Full-width horizontal highlight -->
      <article class="bento-card span-3 tone-slate trust-card">
        <div class="trust-card-main">
          <div class="icon-chip slate">
            <ShieldCheck size={22} />
          </div>
          <div>
            <h3>Trust Scores, Wanted Board &amp; Safe Campus Meetups</h3>
            <p>
              Can't find a specific book? Post a request on the <strong>Wanted Board</strong> and get notified when someone lists a match. Check seller Trust Scores, chat in-app without exposing your phone number, and hand off at public campus spots.
            </p>
          </div>
        </div>
        <a href="/wanted" class="btn-secondary">Open Wanted Board</a>
      </article>
    </div>
  </div>
</section>

<style>
  .features-section {
    padding: 5.5rem 0;
    background: var(--bg-secondary);
    border-top: 1px solid var(--border-subtle);
    border-bottom: 1px solid var(--border-subtle);
  }

  .section-header {
    text-align: center;
    max-width: 720px;
    margin: 0 auto 3.25rem;
  }

  .centered {
    margin: 0 auto;
  }

  .bento-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 1.25rem;
  }

  .bento-card {
    display: flex;
    flex-direction: column;
    gap: 0.9rem;
    padding: 1.75rem;
    border-radius: 22px;
    background: var(--bg-card);
    border: 1px solid var(--border-color);
    box-shadow: var(--shadow-sm);
    transition: transform 0.22s ease, box-shadow 0.22s ease, border-color 0.22s ease;
    overflow: hidden;
  }

  .bento-card:hover {
    transform: translateY(-3px);
    box-shadow: var(--shadow-md);
  }

  .span-2 {
    grid-column: span 2;
  }

  .span-3 {
    grid-column: span 3;
  }

  .bundle-card {
    flex-direction: row;
    align-items: center;
    gap: 2rem;
    padding-bottom: 0;
    background: linear-gradient(135deg, var(--bg-card) 58%, var(--indigo-light));
  }

  .bundle-card .card-body {
    display: flex;
    flex-direction: column;
    gap: 0.85rem;
    padding-bottom: 1.75rem;
    flex: 1.2;
  }

  .bundle-preview {
    flex: 0.85;
    display: flex;
    justify-content: center;
    align-self: flex-end;
    padding-top: 0.5rem;
  }

  .mini-phone {
    position: relative;
    width: 196px;
    border-radius: 24px 24px 0 0;
    overflow: hidden;
    border: 6px solid #0f172a;
    border-bottom: none;
    box-shadow: 0 -6px 24px rgba(15, 23, 42, 0.16);
    aspect-ratio: 460 / 610;
    background: #1a4d8c;
  }

  .mini-phone img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: top;
    display: block;
  }

  .phone-status-mask.compact {
    height: 7%;
    font-size: 0.52rem;
    padding: 0 9%;
  }

  .icon-chip {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 46px;
    height: 46px;
    border-radius: 13px;
    flex-shrink: 0;
  }

  .icon-chip.indigo {
    background: var(--indigo-light);
    color: var(--indigo-accent);
  }

  .icon-chip.blue {
    background: var(--scholar-blue-light);
    color: var(--scholar-blue);
  }

  .icon-chip.emerald {
    background: var(--emerald-light);
    color: var(--emerald-green);
  }

  .icon-chip.orange {
    background: var(--bridge-orange-light);
    color: var(--bridge-orange);
  }

  .icon-chip.teal {
    background: var(--teal-light);
    color: var(--teal-accent);
  }

  .icon-chip.slate {
    background: var(--bg-tertiary);
    color: var(--scholar-blue);
  }

  .bento-card h3 {
    font-size: 1.24rem;
    font-weight: 700;
    color: var(--text-primary);
    line-height: 1.25;
  }

  .bento-card p {
    font-size: 0.95rem;
    line-height: 1.6;
    color: var(--text-secondary);
  }

  .check-list {
    list-style: none;
    display: flex;
    flex-direction: column;
    gap: 0.42rem;
    margin-top: 0.35rem;
  }

  .check-list li {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    font-size: 0.88rem;
    font-weight: 500;
    color: var(--text-primary);
  }

  .check-list li :global(svg) {
    color: var(--indigo-accent);
    flex-shrink: 0;
  }

  .mini-meta {
    display: flex;
    flex-wrap: wrap;
    gap: 0.45rem;
    margin-top: auto;
    padding-top: 0.5rem;
  }

  .meta-pill {
    font-size: 0.75rem;
    font-weight: 600;
    padding: 0.28rem 0.65rem;
    border-radius: 999px;
  }

  .meta-pill.blue {
    background: var(--scholar-blue-light);
    color: var(--scholar-blue);
  }

  .meta-pill.indigo {
    background: var(--indigo-light);
    color: var(--indigo-accent);
  }

  .meta-pill.emerald {
    background: var(--emerald-light);
    color: var(--emerald-green);
  }

  .meta-pill.teal {
    background: var(--teal-light);
    color: var(--teal-accent);
  }

  .trust-card {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    gap: 2rem;
    background: linear-gradient(120deg, var(--bg-card), var(--scholar-blue-light));
  }

  .trust-card-main {
    display: flex;
    align-items: center;
    gap: 1.25rem;
    max-width: 780px;
  }

  .trust-card-main h3 {
    margin-bottom: 0.35rem;
  }

  .tone-indigo:hover {
    border-color: var(--indigo-accent);
  }
  .tone-blue:hover,
  .tone-slate:hover {
    border-color: var(--scholar-blue);
  }
  .tone-emerald:hover {
    border-color: var(--emerald-green);
  }
  .tone-orange:hover {
    border-color: var(--bridge-orange);
  }
  .tone-teal:hover {
    border-color: var(--teal-accent);
  }

  @media (max-width: 1024px) {
    .bento-grid {
      grid-template-columns: repeat(2, 1fr);
    }

    .span-2,
    .span-3 {
      grid-column: span 2;
    }

    .trust-card {
      flex-direction: column;
      align-items: flex-start;
    }
  }

  @media (max-width: 680px) {
    .features-section {
      padding: 4rem 0;
    }

    .bento-grid {
      grid-template-columns: 1fr;
    }

    .span-2,
    .span-3 {
      grid-column: span 1;
    }

    .bundle-card {
      flex-direction: column;
      align-items: stretch;
      gap: 0.75rem;
    }

    .bundle-card .card-body {
      padding-bottom: 0.5rem;
    }

    .trust-card-main {
      flex-direction: column;
      align-items: flex-start;
    }
  }
</style>
