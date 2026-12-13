import Link from "next/link";
import { GlbUpload, type SampleModel } from "@/components/editor/glb-upload";
import { JsonLd } from "@/components/json-ld";
import { Eyebrow } from "@/components/ui";
import { getModelById, type ModelEntry } from "@/lib/catalog";
import { pageMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Free Online GLB Viewer & 3D Model Editor — No Login, Private",
  description:
    "Open any .glb or .gltf file in your browser: inspect triangles, materials and animations, recolor parts in 3D, and export your edited GLB instantly without uploading.",
  path: "/viewer/",
  keywords: ["free glb viewer", "online gltf viewer", "glb editor online", "recolor glb model", "inspect glb file", "three.js glb viewer"],
});

const SAMPLES = ["nature-kit-tree_default", "car-kit-police", "character-pack-adventures-Knight"];

const VIEWER_FAQS = [
  {
    q: "Are my .glb files uploaded to a server?",
    a: "No. Your 3D files stay 100% local in your browser using WebGL and Three.js.",
  },
  {
    q: "Can I edit or recolor a GLB model and download it again?",
    a: "Yes. Click any mesh part in the viewer to recolor materials, preview animations, and export a new .glb file with one click.",
  },
  {
    q: "Which compressed GLB formats are supported?",
    a: "Standard glTF 2.0 binary (.glb) as well as Draco, meshopt (EXT_meshopt_compression), and KTX2 textures.",
  },
];

export default function ViewerPage() {
  const samples: SampleModel[] = SAMPLES.map(getModelById)
    .filter((m): m is ModelEntry => !!m)
    .map((m) => ({ glb: m.glb, title: m.title, filename: m.id, thumb: m.thumb?.src ?? null }));

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name: "CodeLove Free Online GLB Viewer & Editor",
      url: absoluteUrl("/viewer/"),
      applicationCategory: "DesignApplication",
      operatingSystem: "Any (Web Browser)",
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: VIEWER_FAQS.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 sm:pt-12">
      <JsonLd data={jsonLd} />
      <header className="mb-8 max-w-3xl space-y-3">
        <Eyebrow>GLB viewer &amp; editor</Eyebrow>
        <h1 className="text-3xl font-semibold tracking-tight sm:text-5xl">Free Online GLB Viewer &amp; Editor</h1>
        <p className="text-base leading-relaxed text-muted sm:text-lg">
          Drop any .glb file to preview it in real-time 3D, play skeletal animations, inspect mesh/material stats, recolor parts, and export an updated .glb. Nothing is uploaded. Want free assets? Browse our{" "}
          <Link href="/models/" className="text-fg underline underline-offset-4">
            free .GLB 3D model library
          </Link>
          .
        </p>
      </header>
      <GlbUpload samples={samples} />
      <section className="mt-14 grid gap-6 md:grid-cols-3">
        {VIEWER_FAQS.map((f) => (
          <div key={f.q} className="rounded-2xl border border-line bg-surface/60 p-5">
            <h2 className="text-sm font-semibold">{f.q}</h2>
            <p className="mt-2 text-xs leading-relaxed text-muted">{f.a}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
