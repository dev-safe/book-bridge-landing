<script>
  import { Github, MessageCircle, Linkedin, Youtube, Instagram, Facebook, Globe } from "lucide-svelte";
  import logo from "$lib/assets/logo.png";
  import {
    DEVSAFE_SITE_LINK,
    GITHUB_ORG_LINK,
    WHATSAPP_COMMUNITY_LINK,
    LINKEDIN_PROFILE_LINK,
    YOUTUBE_CHANNEL_LINK,
    INSTAGRAM_PROFILE_LINK,
    FACEBOOK_PAGE_LINK,
  } from "$lib/links.js";
</script>

<footer>
  <div class="container footer-content">
    <div class="footer-brand">
      <a href="/" class="logo">
        <img src={logo} alt="BookBridge logo" class="bookbridge-logo" />
        <span>BookBridge</span>
      </a>
      <p>
        Cameroon's student textbook marketplace &amp; offline GCE/BAC flashcard companion. Buy, sell, swap, or donate textbooks near your campus.
      </p>
      <div class="social-icons">
        <a
          href={WHATSAPP_COMMUNITY_LINK}
          target="_blank"
          rel="noopener noreferrer"
          title="WhatsApp Community"
          class="social-link"
        >
          <MessageCircle size={17} />
          <span>WhatsApp</span>
        </a>
        <a
          href={LINKEDIN_PROFILE_LINK}
          target="_blank"
          rel="noopener noreferrer"
          title="LinkedIn"
          class="social-link"
        >
          <Linkedin size={17} />
          <span>LinkedIn</span>
        </a>
        <a
          href={YOUTUBE_CHANNEL_LINK}
          target="_blank"
          rel="noopener noreferrer"
          title="YouTube"
          class="social-link"
        >
          <Youtube size={17} />
          <span>YouTube</span>
        </a>
        <a
          href={INSTAGRAM_PROFILE_LINK}
          target="_blank"
          rel="noopener noreferrer"
          title="Instagram"
          class="social-link"
        >
          <Instagram size={17} />
          <span>Instagram</span>
        </a>
        <a
          href={FACEBOOK_PAGE_LINK}
          target="_blank"
          rel="noopener noreferrer"
          title="Facebook"
          class="social-link"
        >
          <Facebook size={17} />
          <span>Facebook</span>
        </a>
        <a
          href={GITHUB_ORG_LINK}
          target="_blank"
          rel="noopener noreferrer"
          title="GitHub"
          class="social-link"
        >
          <Github size={17} />
          <span>GitHub</span>
        </a>
      </div>
    </div>

    <div class="footer-links-group">
      <div class="link-column">
        <h3>Platform</h3>
        <a href="/books">Browse Books</a>
        <a href="/wanted">Wanted Books</a>
        <a href="/#flashcards">Offline Flashcards</a>
        <a href="/#features">Features</a>
        <a href="/#app">Download</a>
      </div>
      <div class="link-column">
        <h3>Company</h3>
        <a href={DEVSAFE_SITE_LINK} target="_blank" rel="noopener noreferrer" class="devsafe-footer-link">
          <Globe size={14} />
          <span>DevSafe (devsafe.cm)</span>
        </a>
        <a href="/#how-it-works">How It Works</a>
        <a href="/#founder">About Founder</a>
        <a href={WHATSAPP_COMMUNITY_LINK} target="_blank" rel="noopener noreferrer">Community</a>
      </div>
      <div class="link-column">
        <h3>Legal</h3>
        <a href="/privacy">Privacy Policy</a>
        <a href="/terms">Terms of Service</a>
        <a href="/delete-account">Delete Account</a>
      </div>
    </div>
  </div>

  <div class="container footer-bottom">
    <p>
      &copy; {new Date().getFullYear()} BookBridge — A
      <a
        href={DEVSAFE_SITE_LINK}
        target="_blank"
        rel="noopener noreferrer"
        class="devsafe-credit"
      >DevSafe</a>
      Product &middot; Built in Cameroon for Cameroonian Students.
    </p>
  </div>
</footer>

<style>
  footer {
    background-color: var(--bg-secondary);
    border-top: 1px solid var(--border-color);
    padding: 4.5rem 0 2.5rem;
    transition: background-color 0.25s ease, border-color 0.25s ease;
  }

  .footer-content {
    display: grid;
    grid-template-columns: 1.5fr 2fr;
    gap: 3.5rem;
    margin-bottom: 3rem;
  }

  .logo {
    display: inline-flex;
    align-items: center;
    gap: 0.7rem;
    font-size: 1.35rem;
    font-weight: 800;
    color: var(--scholar-blue);
    font-family: var(--font-header);
    letter-spacing: -0.03em;
    margin-bottom: 1.15rem;
  }

  .bookbridge-logo {
    height: 34px;
    width: 34px;
    object-fit: cover;
    border-radius: 9px;
  }

  .footer-brand p {
    color: var(--text-secondary);
    font-size: 0.94rem;
    line-height: 1.62;
    margin-bottom: 1.5rem;
    max-width: 380px;
  }

  .social-icons {
    display: flex;
    flex-wrap: wrap;
    gap: 0.55rem;
  }

  .social-link {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    padding: 0.45rem 0.85rem;
    border-radius: 10px;
    background: var(--bg-tertiary);
    color: var(--text-primary);
    border: 1px solid var(--border-color);
    font-size: 0.82rem;
    font-weight: 500;
  }

  .social-link:hover {
    color: var(--scholar-blue);
    background: var(--scholar-blue-light);
    border-color: var(--scholar-blue);
    transform: translateY(-1px);
  }

  .footer-links-group {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 2rem;
  }

  .link-column h3 {
    font-size: 0.95rem;
    font-weight: 700;
    color: var(--text-primary);
    margin-bottom: 1.15rem;
  }

  .link-column a {
    display: block;
    color: var(--text-secondary);
    margin-bottom: 0.72rem;
    font-size: 0.92rem;
  }

  .link-column a:hover {
    color: var(--scholar-blue);
    transform: translateX(2px);
  }

  .devsafe-footer-link {
    display: inline-flex !important;
    align-items: center;
    gap: 0.4rem;
    font-weight: 600;
    color: var(--scholar-blue) !important;
  }

  .devsafe-credit {
    color: var(--scholar-blue);
    font-weight: 600;
    text-decoration: underline;
    text-decoration-color: rgba(26, 77, 140, 0.35);
    text-underline-offset: 3px;
  }

  .devsafe-credit:hover {
    text-decoration-color: var(--scholar-blue);
  }

  :global([data-theme="dark"]) .devsafe-credit {
    text-decoration-color: rgba(96, 165, 250, 0.45);
  }

  .footer-bottom {
    border-top: 1px solid var(--border-color);
    padding-top: 1.75rem;
    text-align: center;
    color: var(--text-muted);
    font-size: 0.86rem;
  }

  @media (max-width: 900px) {
    .footer-content {
      grid-template-columns: 1fr;
      gap: 2.5rem;
    }
  }

  @media (max-width: 560px) {
    .footer-links-group {
      grid-template-columns: repeat(2, 1fr);
    }
  }
</style>
