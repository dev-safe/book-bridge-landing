<script>
  import {
    Github,
    Linkedin,
    Youtube,
    Instagram,
    Facebook,
    Trophy,
    Smartphone,
    GraduationCap,
    Globe,
    ExternalLink,
  } from "lucide-svelte";
  import founderImg from "$lib/assets/Founder.jpg";
  import {
    DEVSAFE_SITE_LINK,
    LINKEDIN_PROFILE_LINK,
    YOUTUBE_CHANNEL_LINK,
    INSTAGRAM_PROFILE_LINK,
    FACEBOOK_PAGE_LINK,
  } from "$lib/links.js";
</script>

<section id="founder" class="founder-section">
  <div class="container">
    <div class="section-header">
      <span class="section-eyebrow">The Builder Behind BookBridge</span>
      <h2 class="section-heading">Built by a student, for students.</h2>
      <p class="section-subcopy centered">
        Solving a textbook access problem lived firsthand across Cameroon's Anglophone and university systems.
      </p>
    </div>

    <div class="founder-card">
      <div class="founder-photo-col">
        <div class="photo-frame">
          <img src={founderImg} alt="Verla Berinyuy Ndey (Mr. DCT), founder of BookBridge and DevSafe" loading="lazy" decoding="async" />
          <div class="handle-badge">Mr. DCT</div>
        </div>
      </div>

      <div class="founder-bio-col">
        <div class="founder-heading">
          <h3>Verla Berinyuy Ndey</h3>
          <p class="role">
            Founder &amp; CEO of
            <a
              href={DEVSAFE_SITE_LINK}
              target="_blank"
              rel="noopener noreferrer"
              class="devsafe-link"
            >DevSafe</a>
            · Creator of BookBridge &amp; DCT Lab
          </p>
        </div>

        <div class="recognition-row">
          <span class="rec-chip orange">
            <Trophy size={14} />
            <span>3rd Place · ICT for Africa Tech Challenge 2026</span>
          </span>
          <span class="rec-chip emerald">
            <Smartphone size={14} />
            <span>v1.9 Live on Google Play</span>
          </span>
          <span class="rec-chip blue">
            <GraduationCap size={14} />
            <span>ICT University Yaoundé</span>
          </span>
        </div>

        <blockquote>
          "Bridging the textbook gap — one student, one class pack, and one exam streak at a time."
        </blockquote>

        <div class="bio-copy">
          <p>
            After passing my GCE O-Level and A-Level exams, I was left with stacks of good textbooks and pamphlets — and no trusted way to pass them to younger students who needed them. Every school year in Cameroon, families stretch budgets for new books while identical copies collect dust on a shelf two streets away.
          </p>
          <p>
            Through
            <a
              href={DEVSAFE_SITE_LINK}
              target="_blank"
              rel="noopener noreferrer"
              class="devsafe-link"
            ><strong>DevSafe</strong></a>,
            I built BookBridge to fix what was missing: <strong>trust, local proximity, zero-barrier swaps and donations, and offline exam revision</strong>. Alongside my <strong>DCT Lab</strong> YouTube channel teaching GCE A-Level Computer Science and cybersecurity, BookBridge v1.9 is now live on Google Play and on the web.
          </p>
        </div>

        <div class="social-row">
          <span class="connect-label">Connect:</span>
          <div class="social-links">
            <a
              href={DEVSAFE_SITE_LINK}
              target="_blank"
              rel="noopener noreferrer"
              class="devsafe-pill"
              aria-label="Visit DevSafe website"
              title="devsafe.cm"
            >
              <Globe size={16} />
              <span>devsafe.cm</span>
              <ExternalLink size={13} />
            </a>
            <a href={LINKEDIN_PROFILE_LINK} target="_blank" rel="noopener noreferrer" class="social-btn" aria-label="LinkedIn" title="LinkedIn">
              <Linkedin size={18} />
            </a>
            <a href="https://github.com/DCT-Berinyuy" target="_blank" rel="noopener noreferrer" class="social-btn" aria-label="GitHub" title="GitHub">
              <Github size={18} />
            </a>
            <a href={YOUTUBE_CHANNEL_LINK} target="_blank" rel="noopener noreferrer" class="social-btn" aria-label="YouTube" title="DCT Lab on YouTube">
              <Youtube size={18} />
            </a>
            <a href={INSTAGRAM_PROFILE_LINK} target="_blank" rel="noopener noreferrer" class="social-btn" aria-label="Instagram" title="Instagram">
              <Instagram size={18} />
            </a>
            <a href={FACEBOOK_PAGE_LINK} target="_blank" rel="noopener noreferrer" class="social-btn" aria-label="Facebook" title="Facebook">
              <Facebook size={18} />
            </a>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

<style>
  .founder-section {
    padding: 5.5rem 0;
    background: var(--bg-primary);
  }

  .section-header {
    text-align: center;
    max-width: 640px;
    margin: 0 auto 3rem;
  }

  .centered {
    margin: 0 auto;
  }

  .founder-card {
    display: grid;
    grid-template-columns: 0.9fr 1.6fr;
    gap: 3.25rem;
    align-items: center;
    max-width: 1080px;
    margin: 0 auto;
    padding: 3rem;
    border-radius: 28px;
    background: var(--bg-card);
    border: 1px solid var(--border-color);
    box-shadow: var(--shadow-lg);
  }

  .founder-photo-col {
    display: flex;
    justify-content: center;
  }

  .photo-frame {
    position: relative;
    width: 100%;
    max-width: 300px;
    aspect-ratio: 4 / 5;
    border-radius: 22px;
    overflow: hidden;
    border: 1px solid var(--border-color);
    box-shadow: var(--shadow-md);
  }

  .photo-frame img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }

  .handle-badge {
    position: absolute;
    bottom: 14px;
    right: 14px;
    padding: 0.38rem 0.9rem;
    border-radius: 999px;
    font-size: 0.8rem;
    font-weight: 700;
    color: #ffffff;
    background: rgba(15, 23, 42, 0.82);
    backdrop-filter: blur(8px);
    -webkit-backdrop-filter: blur(8px);
    border: 1px solid rgba(255, 255, 255, 0.18);
  }

  .founder-heading h3 {
    font-size: clamp(1.6rem, 2.5vw, 2.05rem);
    font-weight: 800;
    color: var(--text-primary);
    margin-bottom: 0.3rem;
  }

  .role {
    font-size: 0.94rem;
    font-weight: 600;
    color: var(--scholar-blue);
    margin-bottom: 1.1rem;
  }

  .devsafe-link {
    color: var(--scholar-blue);
    text-decoration: underline;
    text-decoration-color: rgba(26, 77, 140, 0.35);
    text-underline-offset: 3px;
  }

  .devsafe-link:hover {
    text-decoration-color: var(--scholar-blue);
  }

  :global([data-theme="dark"]) .devsafe-link {
    text-decoration-color: rgba(96, 165, 250, 0.45);
  }

  .devsafe-pill {
    display: inline-flex;
    align-items: center;
    gap: 0.42rem;
    height: 40px;
    padding: 0 0.9rem;
    border-radius: 10px;
    font-size: 0.85rem;
    font-weight: 600;
    background: var(--scholar-blue-light);
    color: var(--scholar-blue);
    border: 1px solid rgba(26, 77, 140, 0.22);
  }

  .devsafe-pill:hover {
    background: var(--btn-primary-bg);
    color: var(--btn-primary-text);
    border-color: var(--btn-primary-bg);
    transform: translateY(-2px);
  }

  .recognition-row {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
    margin-bottom: 1.5rem;
  }

  .rec-chip {
    display: inline-flex;
    align-items: center;
    gap: 0.38rem;
    padding: 0.32rem 0.72rem;
    border-radius: 999px;
    font-size: 0.78rem;
    font-weight: 600;
  }

  .rec-chip.orange {
    background: var(--bridge-orange-light);
    color: var(--bridge-orange);
  }

  .rec-chip.emerald {
    background: var(--emerald-light);
    color: var(--emerald-green);
  }

  .rec-chip.blue {
    background: var(--scholar-blue-light);
    color: var(--scholar-blue);
  }

  blockquote {
    font-size: 1.08rem;
    font-weight: 600;
    font-style: italic;
    color: var(--text-primary);
    line-height: 1.55;
    padding-left: 1.15rem;
    border-left: 3px solid var(--emerald-green);
    margin-bottom: 1.35rem;
  }

  .bio-copy p {
    font-size: 0.96rem;
    line-height: 1.68;
    color: var(--text-secondary);
    margin-bottom: 0.9rem;
  }

  .bio-copy p:last-child {
    margin-bottom: 0;
  }

  .social-row {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.85rem;
    margin-top: 1.65rem;
    padding-top: 1.25rem;
    border-top: 1px solid var(--border-color);
  }

  .connect-label {
    font-size: 0.84rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    color: var(--text-muted);
  }

  .social-links {
    display: flex;
    flex-wrap: wrap;
    gap: 0.55rem;
  }

  .social-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 40px;
    height: 40px;
    border-radius: 10px;
    background: var(--bg-tertiary);
    color: var(--text-primary);
    border: 1px solid var(--border-color);
  }

  .social-btn:hover {
    background: var(--scholar-blue-light);
    color: var(--scholar-blue);
    border-color: var(--scholar-blue);
    transform: translateY(-2px);
  }

  @media (max-width: 900px) {
    .founder-card {
      grid-template-columns: 1fr;
      gap: 2.25rem;
      padding: 2rem 1.5rem;
    }

    .founder-heading,
    .social-row {
      text-align: center;
      justify-content: center;
    }

    .recognition-row {
      justify-content: center;
    }
  }
</style>
