<script>
  import { TrendingDown, GraduationCap, WifiOff, Globe } from "lucide-svelte";

  const pillars = [
    {
      icon: TrendingDown,
      title: "Save up to 70%",
      desc: "Student prices in FCFA, plus Free donations & direct swaps",
      tone: "emerald",
    },
    {
      icon: GraduationCap,
      title: "GCE · BAC · University",
      desc: "Anglophone, Francophone (6e–Terminale) & campus programs",
      tone: "blue",
    },
    {
      icon: WifiOff,
      title: "100% Offline Flashcards",
      desc: "Daily 5-card GCE & BAC revision using zero mobile data",
      tone: "indigo",
    },
    {
      icon: Globe,
      title: "Bilingual EN & FR",
      desc: "Built in Cameroon for safe campus meetups & Trust Scores",
      tone: "orange",
    },
  ];
</script>

<section class="trust-bar" aria-label="Why students choose BookBridge">
  <div class="container">
    <div class="pillars-grid">
      {#each pillars as pillar}
        {@const Icon = pillar.icon}
        <div class="pillar-card">
          <div class="pillar-icon tone-{pillar.tone}" aria-hidden="true">
            <Icon size={20} />
          </div>
          <div class="pillar-text">
            <h3>{pillar.title}</h3>
            <p>{pillar.desc}</p>
          </div>
        </div>
      {/each}
    </div>
  </div>
</section>

<style>
  .trust-bar {
    padding: 0 0 3rem;
    position: relative;
    z-index: 2;
  }

  .pillars-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 1rem;
    padding: 1.15rem;
    border-radius: 20px;
    background: var(--bg-card);
    border: 1px solid var(--border-color);
    box-shadow: var(--shadow-sm);
  }

  .pillar-card {
    display: flex;
    align-items: flex-start;
    gap: 0.85rem;
    padding: 0.65rem 0.75rem;
    border-radius: 14px;
  }

  .pillar-icon {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 40px;
    height: 40px;
    border-radius: 11px;
    flex-shrink: 0;
  }

  .tone-emerald {
    background: var(--emerald-light);
    color: var(--emerald-green);
  }

  .tone-blue {
    background: var(--scholar-blue-light);
    color: var(--scholar-blue);
  }

  .tone-indigo {
    background: var(--indigo-light);
    color: var(--indigo-accent);
  }

  .tone-orange {
    background: var(--bridge-orange-light);
    color: var(--bridge-orange);
  }

  .pillar-text h3 {
    font-size: 0.96rem;
    font-weight: 700;
    color: var(--text-primary);
    margin-bottom: 0.22rem;
    line-height: 1.25;
  }

  .pillar-text p {
    font-size: 0.83rem;
    line-height: 1.45;
    color: var(--text-secondary);
  }

  @media (max-width: 1024px) {
    .pillars-grid {
      grid-template-columns: repeat(2, 1fr);
    }
  }

  @media (max-width: 560px) {
    .pillars-grid {
      grid-template-columns: 1fr;
      padding: 0.85rem;
      gap: 0.45rem;
    }

    .pillar-card {
      padding: 0.55rem;
    }
  }
</style>
