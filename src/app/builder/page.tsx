import { SceneBuilder } from "@/components/builder/scene-builder";
import { JsonLd } from "@/components/json-ld";
import { pageMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Free 3D Scene Builder & GLB Editor Online — Export GLB (No Login)",
  description:
    "Compose animated 3D scenes in your browser from 8,500+ free models: place characters on roads, add street lamps, animate walking/running, orbit camera, and export one .glb file.",
  path: "/builder/",
  keywords: ["free 3d scene builder", "online glb editor", "animate glb character online", "export glb scene free", "three.js scene builder"],
});

export default function BuilderPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "CodeLove Free 3D Scene Builder",
    url: absoluteUrl("/builder/"),
    applicationCategory: "DesignApplication",
    operatingSystem: "Any (Web Browser)",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  };
  return (
    <>
      <JsonLd data={jsonLd} />
      <h1 className="sr-only">Free 3D Scene Builder &amp; GLB Exporter</h1>
      <SceneBuilder />
    </>
  );
}
