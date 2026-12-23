<script>
  import {
    Search,
    MessageSquare,
    MapPin,
    Camera,
    Tag,
    CheckCircle2,
    BookOpen,
    WifiOff,
    Flame,
  } from "lucide-svelte";

  /** @type {'buy' | 'sell' | 'revise'} */
  let activeTab = $state("buy");

  const tabs = [
    { id: /** @type {const} */ ("buy"), label: "Buy or Claim" },
    { id: /** @type {const} */ ("sell"), label: "Sell a Book or Pack" },
    { id: /** @type {const} */ ("revise"), label: "Revise Offline" },
  ];

  const stepsByTab = {
    buy: [
      {
        num: "01",
        icon: Search,
        title: "Filter by Class, Subject, School & Distance",
        desc: "Browse Anglophone (GCE), Francophone (6e–Terminale), or University listings — or jump straight to Free and Open to Swap books near you.",
      },
      {
        num: "02",
        icon: MessageSquare,
        title: "Chat In-App & Check Trust Score",
        desc: "Message the student seller privately inside BookBridge without exposing your phone number. Review their Trust Score before meeting.",
      },
      {
        num: "03",
        icon: MapPin,
        title: "Meet Safely on Campus",
        desc: "Inspect the book in person at a public school or campus spot, pay directly in FCFA (or trade!), and save up to 70%.",
      },
    ],
    sell: [
      {
        num: "01",
        icon: Camera,
        title: "Snap Photos in Under 60 Seconds",
        desc: "Upload a single textbook, past question booklet, calculator, or bundle 2–15 books from one class into a single Class Pack.",
      },
      {
        num: "02",
        icon: Tag,
        title: "Set FCFA Price, Free, or Open to Swap",
        desc: "Tag your school, class level, subject, and honest condition. Every title inside a Class Pack stays searchable individually.",
      },
      {
        num: "03",
        icon: CheckCircle2,
        title: "Turn Last Year's Books into Cash",
        desc: "Get notified as soon as a student nearby messages you. Arrange a quick handoff on campus and help the next class save.",
      },
    ],
    revise: [
      {
        num: "01",
        icon: BookOpen,
        title: "Pick Your Exam Deck",
        desc: "Choose GCE A-Level Computer Science, GCE O-Level Mathematics, or Baccalauréat C & D Mathématiques in English or French.",
      },
      {
        num: "02",
        icon: WifiOff,
        title: "Flip 5 Cards a Day — Zero Data",
        desc: "All decks live on your phone so revision works on the bus or during outages. Spaced repetition brings back tricky cards automatically.",
      },
      {
        num: "03",
        icon: Flame,
        title: "Build Your Exam Streak",
        desc: "Review examiner tips for method marks, keep your daily streak alive, and jump straight to matching subject books when needed.",
      },
    ],
  };

  const currentSteps = $derived(stepsByTab[activeTab]);
</script>

<section id="how-it-works" class="how-it-works">
  <div class="container">
    <div class="section-header">
      <span class="section-eyebrow">Simple Student Flow</span>
      <h2 class="section-heading">How BookBridge Works</h2>
      <p class="section-subcopy centered">
        Whether you're hunting for next term's pack, clearing your shelf, or preparing for GCE &amp; BAC.
      </p>
    </div>

    <div class="tab-bar" role="tablist" aria-label="How BookBridge works">
      {#each tabs as tab (tab.id)}
        <button
          type="button"
          role="tab"
          class="tab-btn"
          class:active={activeTab === tab.id}
          aria-selected={activeTab === tab.id}
          onclick={() => (activeTab = tab.id)}
        >
          {tab.label}
        </button>
      {/each}
    </div>

    <div class="steps-grid">
      {#each currentSteps as step (step.num)}
        {@const Icon = step.icon}
        <div class="step-card">
          <div class="step-top">
            <div class="step-icon">
              <Icon size={22} />
            </div>
            <span class="step-num">{step.num}</span>
          </div>
          <h3>{step.title}</h3>
          <p>{step.desc}</p>
        </div>
      {/each}
    </div>
  </div>
</section>

<style>
  .how-it-works {
    padding: 5.5rem 0;
    background: var(--bg-secondary);
    border-top: 1px solid var(--border-subtle);
    border-bottom: 1px solid var(--border-subtle);
  }

  .section-header {
    text-align: center;
    max-width: 640px;
    margin: 0 auto 2.5rem;
  }

  .centered {
    margin: 0 auto;
  }

  .tab-bar {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 0.5rem;
    padding: 0.4rem;
    border-radius: 14px;
    background: var(--bg-tertiary);
    border: 1px solid var(--border-color);
    max-width: fit-content;
    margin: 0 auto 3rem;
  }

  .tab-btn {
    padding: 0.65rem 1.35rem;
    border-radius: 10px;
    font-size: 0.92rem;
    font-weight: 600;
    background: transparent;
    color: var(--text-secondary);
  }

  .tab-btn:hover {
    color: var(--text-primary);
  }

  .tab-btn.active {
    background: var(--bg-card);
    color: var(--scholar-blue);
    box-shadow: var(--shadow-sm);
  }

  .steps-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 1.5rem;
  }

  .step-card {
    padding: 2rem;
    border-radius: 22px;
    background: var(--bg-card);
    border: 1px solid var(--border-color);
    box-shadow: var(--shadow-sm);
    transition: transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease;
  }

  .step-card:hover {
    transform: translateY(-3px);
    border-color: var(--scholar-blue);
    box-shadow: var(--shadow-md);
  }

  .step-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 1.35rem;
  }

  .step-icon {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 48px;
    height: 48px;
    border-radius: 14px;
    background: var(--scholar-blue-light);
    color: var(--scholar-blue);
  }

  .step-num {
    font-family: var(--font-header);
    font-size: 1.75rem;
    font-weight: 800;
    color: var(--border-color);
    letter-spacing: -0.04em;
  }

  .step-card h3 {
    font-size: 1.15rem;
    font-weight: 700;
    color: var(--text-primary);
    margin-bottom: 0.65rem;
    line-height: 1.3;
  }

  .step-card p {
    font-size: 0.94rem;
    line-height: 1.62;
    color: var(--text-secondary);
  }

  @media (max-width: 900px) {
    .steps-grid {
      grid-template-columns: 1fr;
    }
  }

  @media (max-width: 560px) {
    .how-it-works {
      padding: 4rem 0;
    }

    .step-card {
      padding: 1.5rem;
    }
  }
</style>
