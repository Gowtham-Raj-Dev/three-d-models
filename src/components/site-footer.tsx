import Link from "next/link";
import { HeartButton } from "@/components/heart-button";
import { Logo } from "@/components/site-header";
import { asset } from "@/lib/asset";
import { CODELOVE, CODELOVE_GUIDES, SITE } from "@/lib/site";

/*
 * The footer is on all ~7,000 pages, and every page carries it twice (HTML + the router payload), so it uses the
 * short .ft-* classes from globals.css instead of long Tailwind strings: the models repo has to stay under
 * GitHub Pages' 1 GB limit.
 */
const COLUMNS = [
  {
    title: "Characters",
    links: [
      { href: "/models/collection/rigged-adults/", label: "Rigged 3D characters" },
      { href: "/models/collection/rigged-animals/", label: "Rigged animals" },
      { href: "/models/category/characters/", label: "Free 3D characters" },
      { href: "/models/category/animals/", label: "Animals" },
      { href: "/models/category/skeletons/", label: "Skeletons" },
      { href: "/models/category/ghosts/", label: "Ghosts" },
      { href: "/models/category/hair/", label: "Hair" },
      { href: "/models/category/gaming/", label: "Gaming" },
      { href: "/models/category/god-of-war/", label: "God of War" },
    ],
  },
  {
    title: "Models",
    links: [
      { href: "/models/", label: "All models" },
      { href: "/#glb-3d-models", label: "Free .glb 3D models" },
      { href: "/models/category/vehicles/", label: "Free car 3D models" },
      { href: "/models/category/bikes/", label: "Bikes" },
      { href: "/models/category/buildings/", label: "Buildings" },
      { href: "/models/category/furniture/", label: "Furniture" },
      { href: "/models/category/food/", label: "Food" },
      { href: "/models/category/nature/", label: "Nature" },
      { href: "/models/category/trees/", label: "Trees" },
      { href: "/models/category/space/", label: "Space" },
      { href: "/models/category/weapons/", label: "Weapons" },
      { href: "/models/category/props/", label: "Props" },
    ],
  },
  {
    title: "Resources",
    links: [
      { href: "/packs/", label: "Download packs" },
      { href: "/animations/", label: "Animations" },
      { href: "/builder/", label: "Scene Builder" },
      { href: "/viewer/", label: "GLB viewer" },
      { href: "/tutorials/", label: "Scene Builder tutorials" },
      { href: "/developers/", label: "For developers & AI" },
      { href: "/license/", label: "Licensing" },
      { href: "/license/#attribution", label: "How to credit" },
      { href: "/#faq", label: "FAQ" },
    ],
  },
];

/** Who runs the site, how to reach them and the policies — in the footer of every page. */
const ABOUT = [
  { href: "/about/", label: "About" },
  { href: "/community/", label: "Community" },
  { href: "/contact/", label: "Contact" },
  { href: "/privacy/", label: "Privacy policy" },
  { href: "/terms/", label: "Terms of use" },
];

const BADGES = ["Free GLB downloads", "CC0 · MIT · public domain", "OK for commercial use"];

export function SiteFooter() {
  return (
    <footer className="ft">
      <div className="ft-top">
        <div className="ft-brand">
          <Logo />
          <p>{SITE.description}</p>
          <div className="ft-cta">
            <Link href="/models/" className="ft-btn ft-btn-p">
              Browse all models
            </Link>
            <Link href="/packs/" className="ft-btn">
              Download packs
            </Link>
          </div>
          <ul className="ft-badges">
            {BADGES.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        </div>
        {COLUMNS.map((col) => (
          <nav key={col.title} aria-label={col.title} className="ft-col">
            <h2 className="ft-h">{col.title}</h2>
            <ul>
              {col.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      {/* The main CodeLove site, its other tools and the guides: compact chips, so nothing leaves a gap. */}
      <div className="ft-net">
        <nav aria-label={`${CODELOVE.name} network`}>
          <h2 className="ft-h">{CODELOVE.name} network</h2>
          <ul className="ft-chips">
            {[{ name: CODELOVE.name, url: CODELOVE.url }, ...CODELOVE.tools].map((site) => (
              <li key={site.url}>
                <a href={site.url}>{site.name}</a>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Guides">
          <h2 className="ft-h">Guides</h2>
          <ul className="ft-chips">
            {Object.values(CODELOVE_GUIDES).map((guide) => (
              <li key={guide.url}>
                <a href={guide.url}>{guide.name}</a>
              </li>
            ))}
          </ul>
        </nav>
        {/* The parent brand. */}
        <div className="ft-parent">
          <a href={CODELOVE.url} aria-label={`${CODELOVE.name} — codelove.in`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={asset("/codelove/codelove-footer-on-dark.png")} alt={CODELOVE.name} width={704} height={144} loading="lazy" />
          </a>
          {/* What CodeLove is, in one line — same text on every CodeLove site. */}
          <p>CodeLove makes free web tools, apps and games for creators, students and developers — simple to use, no hidden fees.</p>
        </div>
      </div>

      <div className="ft-bot">
        <div className="ft-bot-in">
          <nav aria-label="About this site" className="ft-about">
            {ABOUT.map((l) => (
              <Link key={l.href} href={l.href}>
                {l.label}
              </Link>
            ))}
          </nav>
          <p className="ft-made">
            Built with <HeartButton /> by{" "}
            <a href="https://gowtham.codelove.in" target="_blank" rel="noopener noreferrer">
              Gowtham
            </a>
            <span aria-hidden="true">•</span>
            <a href="https://codelove.in" target="_blank" rel="noopener noreferrer">
              CodeLove
            </a>
          </p>
        </div>
        <div className="ft-legal">
          <p>
            © {new Date().getFullYear()} {SITE.brand} — site by {SITE.author}. Models are free under the MIT, CC0, public-domain and CC BY
            licenses — <Link href="/license/">licensing</Link>. Independent site — not affiliated with or endorsed by any model creator.
          </p>
        </div>
      </div>
    </footer>
  );
}
