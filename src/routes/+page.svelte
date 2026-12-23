<script>
  import Hero from "$lib/components/Hero.svelte";
  import TrustBar from "$lib/components/TrustBar.svelte";
  import LiveCatalogPreview from "$lib/components/LiveCatalogPreview.svelte";
  import Features from "$lib/components/Features.svelte";
  import FlashcardsSpotlight from "$lib/components/FlashcardsSpotlight.svelte";
  import HowItWorks from "$lib/components/HowItWorks.svelte";
  import Founder from "$lib/components/Founder.svelte";
  import AppShowcase from "$lib/components/AppShowcase.svelte";
  import { escapeJsonLd, SITE_URL } from "$lib/catalog.js";
  import { DEVSAFE_SITE_LINK, PLAY_STORE_LINK } from "$lib/links.js";

  /** @type {{ data: import('./$types').PageData }} */
  let { data } = $props();

  const pageTitle =
    "BookBridge — Buy, Sell & Swap Used Textbooks in Cameroon | Offline GCE & BAC Flashcards";
  const pageDescription =
    "Save up to 70% on school and university textbooks across Cameroon. Browse Class Packs, Free & Swap books, Past Questions, and revise with 100% offline GCE & BAC daily flashcards.";

  const appJsonLd = escapeJsonLd({
    "@context": "https://schema.org",
    "@type": "MobileApplication",
    name: "BookBridge",
    operatingSystem: "Android",
    applicationCategory: "EducationApplication",
    description: pageDescription,
    url: SITE_URL,
    downloadUrl: PLAY_STORE_LINK,
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "XAF",
    },
    creator: {
      "@type": "Organization",
      name: "DevSafe",
      url: DEVSAFE_SITE_LINK,
    },
    publisher: {
      "@type": "Organization",
      name: "DevSafe",
      url: DEVSAFE_SITE_LINK,
    },
  });
</script>

<svelte:head>
  <title>{pageTitle}</title>
  <meta name="description" content={pageDescription} />
  <link rel="canonical" href={SITE_URL} />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="BookBridge" />
  <meta property="og:locale" content="en_CM" />
  <meta property="og:url" content={SITE_URL} />
  <meta property="og:title" content={pageTitle} />
  <meta property="og:description" content={pageDescription} />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content={pageTitle} />
  <meta name="twitter:description" content={pageDescription} />
  {@html `<script type="application/ld+json">${appJsonLd}<\/script>`}
</svelte:head>

<div class="landing">
  <Hero availableCount={data.availableCount} />
  <TrustBar />
  <LiveCatalogPreview
    listings={data.featuredListings}
    availableCount={data.availableCount}
  />
  <Features />
  <FlashcardsSpotlight />
  <HowItWorks />
  <Founder />
  <AppShowcase />
</div>

<style>
  .landing {
    overflow-x: hidden;
  }
</style>
