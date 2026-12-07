import { absoluteUrl, CODELOVE, SITE } from "@/lib/site";

/** CodeLove's "@id" is on its own domain, so every CodeLove site's structured data names the same publisher. */
export const publisherId = `${CODELOVE.url}/#organization`;
export const personId = `${SITE.authorUrl}/#person`;

/**
 * Site-wide Person / WebSite / Organization data. Rendered on the home and about pages only (not in the layout):
 * every page carries its JSON-LD twice (HTML + router payload), and on ~8,700 model pages that alone was ~30 MB of
 * the models repo, which must stay under GitHub Pages' 1 GB limit. Other pages point at these "@id"s.
 */
export const siteJsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": personId,
    name: SITE.author,
    url: SITE.authorUrl,
    worksFor: { "@id": publisherId },
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE.brand,
    alternateName: [SITE.shortName, "CodeLove 3D Models", "CodeLove Models", "Free GLB Models", "Free 3D Models GLB"],
    url: absoluteUrl("/"),
    description: SITE.description,
    inLanguage: "en",
    creator: { "@id": personId },
    publisher: { "@id": publisherId },
    // The gallery reads ?q= from the URL (src/components/model-gallery.tsx), so this search link is real.
    potentialAction: {
      "@type": "SearchAction",
      target: { "@type": "EntryPoint", urlTemplate: `${absoluteUrl("/models/")}?q={search_term_string}` },
      "query-input": "required name=search_term_string",
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": publisherId,
    name: CODELOVE.name,
    url: CODELOVE.url,
    founder: { "@id": personId },
    sameAs: [CODELOVE.url, ...CODELOVE.tools.map((t) => t.url)],
  },
];
