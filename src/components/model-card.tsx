import type { CSSProperties } from "react";
import { asset } from "@/lib/asset";
import type { CardModel, Category } from "@/lib/catalog";

/** Glow colour behind each category's thumbnail (hex with alpha; used as --g by .mc-glow in globals.css). */
const GLOW: Record<Category, string> = {
  "God of War": "#dc26264d",
  Hair: "#fbbf2440",
  Skeletons: "#22d3ee33",
  Ghosts: "#7dd3fc40",
  Bikes: "#34d39933",
  Gaming: "#a855f740",
  Characters: "#8b5cf633",
  Animals: "#34d39926",
  Vehicles: "#38bdf826",
  Buildings: "#fcd34d26",
  Furniture: "#fdba7426",
  Food: "#fb718526",
  Nature: "#a3e63526",
  Trees: "#4ade8026",
  Space: "#818cf833",
  Weapons: "#f8717126",
  Props: "#e879f926",
};

function fileSize(bytes: number) {
  return bytes < 1024 * 1024 ? `${Math.max(1, Math.round(bytes / 1024))} KB` : `${(bytes / 1024 / 1024).toFixed(1)} MB`;
}

// Model pages are plain links: on GitHub Pages they live in their own repo without the router's .txt payloads
// (6,800 pages × 5 files would not fit under the 1 GB limit), so the browser loads the HTML page directly.
// The card is on almost every page (up to dozens of times), so it uses the short .mc-* classes from globals.css.
export function ModelCard({ model, priority = false }: { model: CardModel; priority?: boolean }) {
  return (
    <a href={asset(`/models/${model.slug}/`)} className="mc">
      <div className="mc-art">
        <div className="mc-glow" style={{ "--g": GLOW[model.category] } as CSSProperties} />
        <div className="mc-sh" />
        {model.thumb && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={asset(model.thumb.src)}
            alt={model.title}
            width={model.thumb.width}
            height={model.thumb.height}
            loading={priority ? "eager" : "lazy"}
            decoding="async"
            className="mc-img"
          />
        )}
        <span className="mc-go">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M7 17 17 7M7 7h10v10" />
          </svg>
        </span>
      </div>
      <div className="mc-b">
        <h2 className="mc-t">{model.title}</h2>
        <p className="mc-s">{model.subtitle}</p>
        <div className="mc-m">
          <span>{new Intl.NumberFormat("en-US").format(model.triangles)} tris</span>
          <b>GLB · {fileSize(model.glbBytes)}</b>
        </div>
      </div>
    </a>
  );
}
