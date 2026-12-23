<script>
  import { WifiOff, Flame, RotateCw, Lightbulb, ArrowRight, BookOpen } from "lucide-svelte";
  import { PLAY_STORE_LINK } from "$lib/links.js";

  const decks = [
    {
      id: "gce_al_cs",
      tab: "GCE A-Level CS",
      lang: "EN",
      examTag: "GCE A-Level",
      topic: "Data Representation",
      question: "How do you represent -13 in 8-bit two's complement?",
      answer:
        "Write +13 in binary (00001101), invert every bit (11110010), then add 1 → 11110011. Check: -128 + 64 + 32 + 16 + 2 + 1 = -13.",
      examTip:
        "Always show both the one's complement step and the +1 step to earn method marks.",
    },
    {
      id: "gce_ol_maths",
      tab: "GCE O-Level Maths",
      lang: "EN",
      examTag: "GCE O-Level",
      topic: "Algebra",
      question:
        "State the quadratic formula and how the discriminant tells you the number of real roots.",
      answer:
        "x = (-b ± √(b² - 4ac)) / 2a. Let Δ = b² - 4ac: if Δ > 0, two distinct real roots; if Δ = 0, one repeated real root; if Δ < 0, no real roots.",
      examTip:
        "Watch negative values of b: if b = -5, then -b = +5 and b² = (-5)² = +25.",
    },
    {
      id: "bac_cd_maths",
      tab: "BAC C & D Maths",
      lang: "FR",
      examTag: "Baccalauréat C & D",
      topic: "Continuité",
      question:
        "Quelles sont les 3 hypothèses du corollaire du Théorème des Valeurs Intermédiaires (TVI) ?",
      answer:
        "1. f est continue sur [a, b]. 2. f est strictement monotone sur [a, b]. 3. k est compris entre f(a) et f(b). Conclusion : f(x) = k admet une unique solution α ∈ [a, b].",
      examTip:
        "Oublier « strictement monotone » enlève le point d'unicité.",
    },
  ];

  let activeDeckIndex = $state(0);
  let flipped = $state(false);

  const activeCard = $derived(decks[activeDeckIndex]);

  /** @param {number} index */
  function selectDeck(index) {
    activeDeckIndex = index;
    flipped = false;
  }

  function toggleFlip() {
    flipped = !flipped;
  }
</script>

<section id="flashcards" class="flashcards-section">
  <div class="container spotlight-grid">
    <div class="spotlight-copy">
      <span class="section-eyebrow offline-eyebrow">
        <WifiOff size={13} />
        <span>Works 100% Offline · 0 MB Data</span>
      </span>

      <h2 class="section-heading">
        Revise 5 GCE &amp; BAC cards a day — even without internet.
      </h2>

      <p class="section-subcopy">
        Built straight into BookBridge v1.9 with Leitner spaced repetition, examiner tips, and daily study streaks. Try a real card from our bundled exam decks right here.
      </p>

      <div class="deck-stats">
        <div class="stat-pill">
          <BookOpen size={16} />
          <span><strong>36</strong> curated exam cards</span>
        </div>
        <div class="stat-pill">
          <Flame size={16} />
          <span><strong>Daily</strong> 5-card streaks</span>
        </div>
      </div>

      <div class="deck-tabs" role="tablist" aria-label="Choose a sample exam deck">
        {#each decks as deck, i (deck.id)}
          <button
            type="button"
            role="tab"
            class="deck-tab"
            class:active={activeDeckIndex === i}
            aria-selected={activeDeckIndex === i}
            onclick={() => selectDeck(i)}
          >
            <span>{deck.tab}</span>
            <span class="lang-tag">{deck.lang}</span>
          </button>
        {/each}
      </div>

      <div class="cta-row">
        <a
          href={PLAY_STORE_LINK}
          target="_blank"
          rel="noopener noreferrer"
          class="btn-primary"
        >
          <span>Practice Full Decks in the App</span>
          <ArrowRight size={16} />
        </a>
      </div>
    </div>

    <div class="card-stage">
      <div class="stage-glow" aria-hidden="true"></div>

      <button
        type="button"
        class="flip-card"
        class:is-answer={flipped}
        aria-pressed={flipped}
        aria-label={flipped ? "Show question" : "Reveal answer and examiner tip"}
        onclick={toggleFlip}
      >
        <div class="card-topline">
          <span class="topic-badge">{activeCard.examTag} · {activeCard.topic}</span>
          <span class="side-badge" class:answer={flipped}>
            {flipped ? "ANSWER" : "QUESTION"}
          </span>
        </div>

        <div class="card-center">
          {#if !flipped}
            <p class="card-question">{activeCard.question}</p>
          {:else}
            <p class="card-answer">{activeCard.answer}</p>
            <div class="exam-tip-box">
              <div class="tip-title">
                <Lightbulb size={15} />
                <span>{activeCard.lang === "FR" ? "Astuce d'examen" : "Examiner tip"}</span>
              </div>
              <p>{activeCard.examTip}</p>
            </div>
          {/if}
        </div>

        <div class="card-footer">
          <RotateCw size={15} />
          <span>
            {#if flipped}
              {activeCard.lang === "FR" ? "Appuie pour revoir la question" : "Tap card to see question again"}
            {:else}
              {activeCard.lang === "FR" ? "Appuie pour révéler la réponse" : "Tap card to reveal answer"}
            {/if}
          </span>
        </div>
      </button>
    </div>
  </div>
</section>

<style>
  .flashcards-section {
    padding: 5.5rem 0;
    background: var(--bg-primary);
  }

  .spotlight-grid {
    display: grid;
    grid-template-columns: 1.05fr 0.95fr;
    gap: 3.5rem;
    align-items: center;
  }

  .offline-eyebrow {
    color: var(--emerald-green);
    background: var(--emerald-light);
  }

  .deck-stats {
    display: flex;
    flex-wrap: wrap;
    gap: 0.75rem;
    margin: 1.4rem 0 1.5rem;
  }

  .stat-pill {
    display: inline-flex;
    align-items: center;
    gap: 0.48rem;
    padding: 0.5rem 0.9rem;
    border-radius: 12px;
    background: var(--bg-card);
    border: 1px solid var(--border-color);
    font-size: 0.88rem;
    color: var(--text-secondary);
  }

  .stat-pill :global(svg) {
    color: var(--bridge-orange);
  }

  .stat-pill strong {
    color: var(--text-primary);
  }

  .deck-tabs {
    display: flex;
    flex-wrap: wrap;
    gap: 0.55rem;
    margin-bottom: 1.85rem;
  }

  .deck-tab {
    display: inline-flex;
    align-items: center;
    gap: 0.45rem;
    padding: 0.55rem 0.95rem;
    border-radius: 11px;
    font-size: 0.86rem;
    font-weight: 600;
    background: var(--bg-card);
    color: var(--text-secondary);
    border: 1px solid var(--border-color);
  }

  .deck-tab:hover {
    border-color: var(--scholar-blue);
    color: var(--scholar-blue);
  }

  .deck-tab.active {
    background: var(--btn-primary-bg);
    color: var(--btn-primary-text);
    border-color: var(--btn-primary-bg);
    box-shadow: 0 6px 18px rgba(26, 77, 140, 0.22);
  }

  .lang-tag {
    font-size: 0.7rem;
    font-weight: 700;
    padding: 0.12rem 0.38rem;
    border-radius: 6px;
    background: rgba(15, 23, 42, 0.08);
    color: inherit;
  }

  .deck-tab.active .lang-tag {
    background: rgba(255, 255, 255, 0.22);
  }

  .cta-row {
    display: flex;
    flex-wrap: wrap;
    gap: 0.75rem;
  }

  /* Interactive Flip Card */
  .card-stage {
    position: relative;
    display: flex;
    justify-content: center;
  }

  .stage-glow {
    position: absolute;
    inset: 10% 6%;
    border-radius: 32px;
    background: radial-gradient(circle, rgba(26, 77, 140, 0.16), rgba(5, 150, 105, 0.12) 60%, transparent 78%);
    filter: blur(26px);
    z-index: 0;
  }

  .flip-card {
    position: relative;
    z-index: 1;
    width: 100%;
    max-width: 460px;
    min-height: 360px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    text-align: left;
    padding: 1.75rem;
    border-radius: 26px;
    background: var(--bg-card);
    border: 2px solid var(--border-color);
    box-shadow: var(--shadow-lg);
    color: var(--text-primary);
    transition: transform 0.22s ease, border-color 0.22s ease, box-shadow 0.22s ease;
  }

  .flip-card:hover {
    transform: translateY(-3px);
    border-color: var(--scholar-blue);
  }

  .flip-card.is-answer {
    border-color: var(--emerald-green);
    box-shadow: 0 24px 60px rgba(5, 150, 105, 0.14);
  }

  .card-topline {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.75rem;
  }

  .topic-badge {
    font-size: 0.78rem;
    font-weight: 600;
    color: var(--text-secondary);
    background: var(--bg-tertiary);
    padding: 0.3rem 0.68rem;
    border-radius: 999px;
  }

  .side-badge {
    font-size: 0.72rem;
    font-weight: 800;
    letter-spacing: 0.08em;
    color: var(--scholar-blue);
  }

  .side-badge.answer {
    color: var(--emerald-green);
  }

  .card-center {
    margin: 1.75rem 0;
    display: flex;
    flex-direction: column;
    gap: 1.15rem;
  }

  .card-question {
    font-family: var(--font-header);
    font-size: clamp(1.22rem, 2vw, 1.48rem);
    font-weight: 700;
    line-height: 1.35;
    color: var(--text-primary);
  }

  .card-answer {
    font-size: 1.03rem;
    font-weight: 600;
    line-height: 1.55;
    color: var(--text-primary);
  }

  .exam-tip-box {
    padding: 0.9rem 1rem;
    border-radius: 14px;
    background: rgba(234, 179, 8, 0.12);
    border: 1px solid rgba(202, 138, 4, 0.3);
  }

  :global([data-theme="dark"]) .exam-tip-box {
    background: rgba(250, 204, 21, 0.12);
    border-color: rgba(250, 204, 21, 0.3);
  }

  .tip-title {
    display: flex;
    align-items: center;
    gap: 0.4rem;
    font-size: 0.78rem;
    font-weight: 700;
    color: #b45309;
    margin-bottom: 0.3rem;
  }

  :global([data-theme="dark"]) .tip-title {
    color: #fcd34d;
  }

  .exam-tip-box p {
    font-size: 0.88rem;
    line-height: 1.48;
    color: var(--text-secondary);
  }

  .card-footer {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.45rem;
    font-size: 0.84rem;
    font-weight: 600;
    color: var(--text-muted);
    padding-top: 0.85rem;
    border-top: 1px dashed var(--border-color);
  }

  @media (max-width: 960px) {
    .spotlight-grid {
      grid-template-columns: 1fr;
      gap: 2.5rem;
    }

    .spotlight-copy {
      text-align: center;
    }

    .spotlight-copy :global(.section-subcopy) {
      margin-left: auto;
      margin-right: auto;
    }

    .deck-stats,
    .deck-tabs,
    .cta-row {
      justify-content: center;
    }
  }

  @media (max-width: 560px) {
    .flashcards-section {
      padding: 4rem 0;
    }

    .flip-card {
      padding: 1.35rem;
      min-height: 320px;
    }
  }
</style>
