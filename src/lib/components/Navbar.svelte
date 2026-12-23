<script>
  import { Menu, X, Github, Download, Sun, Moon } from "lucide-svelte";
  import logo from "$lib/assets/logo.png";
  import { PLAY_STORE_LINK, GITHUB_ORG_LINK } from "$lib/links";
  import { theme } from "$lib/theme.svelte.js";

  let { scrollY = 0 } = $props();
  let isMenuOpen = $state(false);

  function toggleMenu() {
    isMenuOpen = !isMenuOpen;
  }

  function closeMenu() {
    isMenuOpen = false;
  }
</script>

<nav class:scrolled={scrollY > 12}>
  <div class="container nav-content">
    <a href="/" class="logo" onclick={closeMenu}>
      <img src={logo} alt="BookBridge logo" class="bookbridge-logo" />
      <span>BookBridge</span>
    </a>

    <div class="desktop-links">
      <a href="/books">Browse Books</a>
      <a href="/wanted">Wanted</a>
      <a href="/#flashcards">Flashcards</a>
      <a href="/#features">Features</a>
      <a href="/#founder">Founder</a>

      <div class="nav-divider" aria-hidden="true"></div>

      <button
        type="button"
        class="icon-btn"
        onclick={() => theme.toggle()}
        aria-label="Toggle color theme"
        title={theme.current === "dark" ? "Switch to light mode" : "Switch to dark mode"}
      >
        {#if theme.current === "dark"}
          <Sun size={18} />
        {:else}
          <Moon size={18} />
        {/if}
      </button>

      <a
        href={GITHUB_ORG_LINK}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="BookBridge on GitHub"
        title="GitHub"
        class="icon-btn"
      >
        <Github size={18} />
      </a>

      <a
        href={PLAY_STORE_LINK}
        target="_blank"
        rel="noopener noreferrer"
        class="btn-primary nav-cta"
      >
        <Download size={16} />
        <span>Get the App</span>
      </a>
    </div>

    <div class="mobile-actions">
      <button
        type="button"
        class="icon-btn"
        onclick={() => theme.toggle()}
        aria-label="Toggle color theme"
      >
        {#if theme.current === "dark"}
          <Sun size={18} />
        {:else}
          <Moon size={18} />
        {/if}
      </button>

      <button
        type="button"
        class="icon-btn mobile-toggle"
        onclick={toggleMenu}
        aria-label={isMenuOpen ? "Close menu" : "Open menu"}
        aria-expanded={isMenuOpen}
      >
        {#if isMenuOpen}
          <X size={20} />
        {:else}
          <Menu size={20} />
        {/if}
      </button>
    </div>
  </div>

  {#if isMenuOpen}
    <div class="mobile-menu">
      <a href="/books" onclick={closeMenu}>Browse Books</a>
      <a href="/wanted" onclick={closeMenu}>Wanted Board</a>
      <a href="/#flashcards" onclick={closeMenu}>Offline Flashcards</a>
      <a href="/#features" onclick={closeMenu}>Features</a>
      <a href="/#how-it-works" onclick={closeMenu}>How It Works</a>
      <a href="/#founder" onclick={closeMenu}>Founder</a>

      <div class="mobile-menu-footer">
        <a
          href={PLAY_STORE_LINK}
          target="_blank"
          rel="noopener noreferrer"
          class="btn-primary mobile-cta"
          onclick={closeMenu}
        >
          <Download size={18} />
          <span>Get it on Google Play</span>
        </a>
        <a
          href={GITHUB_ORG_LINK}
          target="_blank"
          rel="noopener noreferrer"
          class="btn-secondary mobile-cta"
          onclick={closeMenu}
        >
          <Github size={18} />
          <span>GitHub</span>
        </a>
      </div>
    </div>
  {/if}
</nav>

<style>
  nav {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    z-index: 1000;
    padding: 0.95rem 0;
    transition: background-color 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease, padding 0.25s ease;
    background-color: transparent;
    border-bottom: 1px solid transparent;
  }

  nav.scrolled {
    background-color: var(--nav-bg-scrolled);
    backdrop-filter: blur(14px);
    -webkit-backdrop-filter: blur(14px);
    padding: 0.65rem 0;
    box-shadow: var(--shadow-sm);
    border-bottom-color: var(--border-subtle);
  }

  .nav-content {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 1rem;
  }

  .logo {
    display: inline-flex;
    align-items: center;
    gap: 0.65rem;
    font-size: 1.25rem;
    font-weight: 800;
    color: var(--scholar-blue);
    font-family: var(--font-header);
    letter-spacing: -0.03em;
    z-index: 1002;
  }

  .bookbridge-logo {
    height: 32px;
    width: 32px;
    object-fit: cover;
    border-radius: 9px;
    box-shadow: 0 2px 8px rgba(26, 77, 140, 0.18);
  }

  .desktop-links {
    display: flex;
    align-items: center;
    gap: 0.35rem;
  }

  .desktop-links > a:not(.btn-primary):not(.icon-btn) {
    font-weight: 500;
    font-size: 0.92rem;
    color: var(--text-secondary);
    padding: 0.45rem 0.78rem;
    border-radius: 999px;
  }

  .desktop-links > a:not(.btn-primary):not(.icon-btn):hover {
    color: var(--scholar-blue);
    background: var(--scholar-blue-light);
  }

  .nav-divider {
    width: 1px;
    height: 22px;
    background: var(--border-color);
    margin: 0 0.55rem;
  }

  .icon-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 38px;
    height: 38px;
    border-radius: 10px;
    background: var(--bg-card);
    color: var(--text-primary);
    border: 1px solid var(--border-color);
  }

  .icon-btn:hover {
    border-color: var(--scholar-blue);
    color: var(--scholar-blue);
    background: var(--scholar-blue-light);
  }

  .nav-cta {
    margin-left: 0.45rem;
    padding: 0.6rem 1.15rem;
    font-size: 0.9rem;
    border-radius: 10px;
    box-shadow: 0 4px 12px rgba(26, 77, 140, 0.18);
  }

  .mobile-actions {
    display: none;
    align-items: center;
    gap: 0.55rem;
    z-index: 1002;
  }

  .mobile-menu {
    position: fixed;
    inset: 0;
    background: var(--bg-secondary);
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 0.35rem;
    padding: 5.5rem 1.5rem 2.5rem;
    z-index: 1001;
    overflow-y: auto;
  }

  .mobile-menu > a {
    font-family: var(--font-header);
    font-size: 1.35rem;
    font-weight: 700;
    color: var(--text-primary);
    padding: 0.85rem 1rem;
    border-radius: 12px;
  }

  .mobile-menu > a:hover {
    background: var(--scholar-blue-light);
    color: var(--scholar-blue);
  }

  .mobile-menu-footer {
    margin-top: 1.5rem;
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
  }

  .mobile-cta {
    width: 100%;
    padding: 0.9rem 1.25rem;
  }

  @media (max-width: 900px) {
    .desktop-links {
      display: none;
    }
    .mobile-actions {
      display: flex;
    }
  }
</style>
