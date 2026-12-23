<script>
  import { ArrowRight, CheckCircle2, Globe } from "lucide-svelte";
  import heroHome from "$lib/assets/hero-home.jpg";
  import screenBundle from "$lib/assets/screen-bundle.jpg";
  import googlePlayBadge from "$lib/assets/google-play-badge.png";
  import { PLAY_STORE_LINK } from "$lib/links.js";
</script>

<section id="app" class="app-showcase">
  <div class="container">
    <div class="showcase-card">
      <div class="showcase-bg" aria-hidden="true"></div>

      <div class="showcase-copy">
        <span class="showcase-eyebrow">Android &amp; Web Catalog</span>
        <h2>Take BookBridge to campus today.</h2>
        <p>
          Free to browse, free to list, and free to revise offline. Built to stay fast even on older Android phones and low-bandwidth connections across Cameroon.
        </p>

        <ul class="benefits">
          <li><CheckCircle2 size={16} /><span>Lightweight &amp; bilingual (English &amp; Français)</span></li>
          <li><CheckCircle2 size={16} /><span>Offline GCE &amp; BAC flashcards with daily streaks</span></li>
          <li><CheckCircle2 size={16} /><span>Full live catalog works right in Safari &amp; Chrome</span></li>
        </ul>

        <div class="cta-group">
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

          <a href="/books" class="web-cta">
            <Globe size={17} />
            <span>Browse Books on Web</span>
            <ArrowRight size={16} />
          </a>
        </div>

        <p class="ios-note">
          iOS native app coming soon — iPhone &amp; desktop users can browse the full catalog on web today.
        </p>
      </div>

      <div class="showcase-phones" aria-hidden="true">
        <div class="tilt-phone left">
          <div class="phone-status-mask compact">
            <span>9:41</span>
            <span class="status-battery"></span>
          </div>
          <img src={screenBundle} alt="" loading="lazy" decoding="async" />
        </div>
        <div class="tilt-phone right">
          <div class="phone-status-mask compact">
            <span>9:41</span>
            <span class="status-battery"></span>
          </div>
          <img src={heroHome} alt="" loading="lazy" decoding="async" />
        </div>
      </div>
    </div>
  </div>
</section>

<style>
  .app-showcase {
    padding: 2rem 0 6rem;
  }

  .showcase-card {
    position: relative;
    display: grid;
    grid-template-columns: 1.25fr 0.9fr;
    gap: 2.5rem;
    align-items: center;
    padding: 3.5rem 3.5rem 0;
    border-radius: 30px;
    background: linear-gradient(135deg, #102a56 0%, #1a4d8c 55%, #0f766e 100%);
    color: #ffffff;
    overflow: hidden;
    box-shadow: 0 28px 64px rgba(15, 42, 86, 0.25);
  }

  .showcase-bg {
    position: absolute;
    inset: 0;
    background:
      radial-gradient(circle at 85% 20%, rgba(52, 211, 153, 0.24), transparent 45%),
      radial-gradient(circle at 12% 88%, rgba(96, 165, 250, 0.22), transparent 40%);
    pointer-events: none;
  }

  .showcase-copy {
    position: relative;
    z-index: 2;
    padding-bottom: 3.5rem;
  }

  .showcase-eyebrow {
    display: inline-block;
    font-size: 0.76rem;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    padding: 0.34rem 0.85rem;
    border-radius: 999px;
    background: rgba(255, 255, 255, 0.14);
    border: 1px solid rgba(255, 255, 255, 0.22);
    color: #e0f2fe;
    margin-bottom: 1.15rem;
  }

  .showcase-copy h2 {
    font-size: clamp(2rem, 3.2vw, 2.7rem);
    font-weight: 800;
    color: #ffffff;
    margin-bottom: 0.9rem;
    letter-spacing: -0.03em;
  }

  .showcase-copy > p {
    font-size: 1.03rem;
    line-height: 1.65;
    color: rgba(241, 245, 249, 0.88);
    max-width: 520px;
    margin-bottom: 1.4rem;
  }

  .benefits {
    list-style: none;
    display: flex;
    flex-direction: column;
    gap: 0.55rem;
    margin-bottom: 2rem;
  }

  .benefits li {
    display: flex;
    align-items: center;
    gap: 0.55rem;
    font-size: 0.94rem;
    color: #f8fafc;
    font-weight: 500;
  }

  .benefits li :global(svg) {
    color: #6ee7b7;
    flex-shrink: 0;
  }

  .cta-group {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.9rem;
    margin-bottom: 1rem;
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
    filter: drop-shadow(0 10px 24px rgba(0, 0, 0, 0.28));
  }

  .web-cta {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.78rem 1.3rem;
    border-radius: 10px;
    font-size: 0.94rem;
    font-weight: 600;
    background: rgba(255, 255, 255, 0.14);
    color: #ffffff;
    border: 1px solid rgba(255, 255, 255, 0.28);
    backdrop-filter: blur(8px);
    -webkit-backdrop-filter: blur(8px);
  }

  .web-cta:hover {
    background: rgba(255, 255, 255, 0.24);
    transform: translateY(-2px);
  }

  .ios-note {
    font-size: 0.82rem;
    color: rgba(226, 232, 240, 0.76);
    margin: 0;
  }

  .showcase-phones {
    position: relative;
    z-index: 2;
    display: flex;
    justify-content: center;
    align-items: flex-end;
    min-height: 360px;
  }

  .tilt-phone {
    position: relative;
    width: 196px;
    border-radius: 26px 26px 0 0;
    overflow: hidden;
    border: 6px solid #0b1220;
    border-bottom: none;
    box-shadow: 0 -10px 30px rgba(0, 0, 0, 0.3);
    background: #1a4d8c;
    aspect-ratio: 460 / 740;
  }

  .tilt-phone img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: top;
    display: block;
  }

  .tilt-phone.left {
    transform: translateX(18px) rotate(-6deg) translateY(20px);
    z-index: 1;
  }

  .tilt-phone.right {
    transform: translateX(-16px) rotate(4deg) translateY(6px);
    z-index: 2;
  }

  .phone-status-mask.compact {
    height: 5.8%;
    font-size: 0.5rem;
    padding: 0 9%;
  }

  @media (max-width: 980px) {
    .showcase-card {
      grid-template-columns: 1fr;
      padding: 2.75rem 2rem 0;
      text-align: center;
    }

    .showcase-copy {
      padding-bottom: 1.5rem;
    }

    .showcase-copy > p {
      margin-left: auto;
      margin-right: auto;
    }

    .benefits li,
    .cta-group {
      justify-content: center;
    }

    .showcase-phones {
      min-height: 280px;
    }

    .tilt-phone {
      width: 160px;
    }
  }

  @media (max-width: 480px) {
    .showcase-card {
      padding: 2.25rem 1.25rem 0;
      border-radius: 22px;
    }

    .tilt-phone {
      width: 138px;
    }
  }
</style>
