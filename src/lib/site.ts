/** Brand and SEO settings — change these to rename the site or move it to another domain. */
export const SITE = {
  /** Site name in page titles, credits and metadata — all lowercase, like the domain. */
  name: "models.codelove.in",
  /** Short name in the header logo and on the installed app's home-screen icon. */
  shortName: "3D Models",
  /** Publisher name shown in credits, Open Graph and structured data. */
  brand: "models.codelove.in",
  /** Who made the site and its games. */
  author: "Gowtham",
  /** Portfolio URL for structured data and author attribution. */
  authorUrl: "https://gowtham.codelove.in",
  /** Contact address: shown on /contact/ and named in the privacy policy and the terms. */
  email: "support@codelove.in",
  /** Production origin, no trailing slash. Override with NEXT_PUBLIC_SITE_URL. */
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://models.codelove.in").replace(/\/$/, ""),
  tagline: "Free 3D models",
  description:
    "Download thousands of free .GLB & glTF 3D models with no login and no credits. Preview rigged characters, animals, cars, buildings, furniture, food, trees and space in 3D and download instantly for Blender, Unity, Unreal and Three.js.",
  keywords: [
    "CodeLove 3D models",
    "codelove models",
    "free 3D models",
    "free 3D models download",
    "free 3D models for Blender",
    "free 3D models for Unity",
    "game ready 3D models",
    "3D models for commercial use",
    "free GLB download",
    "Sketchfab alternative",
    "free 3D characters",
    "rigged 3D characters",
    "rigged 3D models",
    "free GLB models",
    "free 3D models GLB",
    "free glb 3d models",
    "glb animations free",
    "glb characters free",
    "free glb characters",
    "free gltf models",
    "gltf models free",
    "open source glb models",
    "glTF models",
    "3D avatars",
    "game characters",
    "VR avatars",
    "three.js models",
    "3D people",
    "3D animals",
    "character animations",
    "MIT license 3D models",
    "CC0 3D models",
    "free car 3D models",
    "car glb file free download",
    "free building 3D models",
    "building glb",
    "free furniture 3D models",
    "free tree 3D models",
    "tree glb model",
    "soldier.glb",
    "gaming 3d models",
    "james webb space telescope 3d model free download",
    "submillimeter wave astronomy satellite",
    "low poly 3D models",
    "free 3D assets",
    "free game assets",
    "3D models for Godot",
    "models.codelove.in",
  ],
  locale: "en_US",
  themeColor: "#07070b",
};

/** The games built from this library: a CodeLove site of their own, so links to them leave this site. */
export const GAMES_SITE = { name: "games.codelove.in", url: "https://games.codelove.in" };

/** Absolute URL of a page on the games site, e.g. gamesUrl("/skate-rush/"). */
export const gamesUrl = (path = "/") => `${GAMES_SITE.url}${path}`;

/**
 * CodeLove, the network this site is part of: its main site and its other tools, linked from the footer and from
 * /about/. These are all the CodeLove sites there are — don't link any other codelove.in subdomain.
 */
export const CODELOVE = {
  name: "CodeLove",
  url: "https://codelove.in",
  tools: [
    { name: "HDRI Studio", url: "https://hdri.codelove.in" },
    { name: "PBR Textures", url: "https://pbr-textures.codelove.in" },
    { name: "VectorIcons", url: "https://icons.codelove.in" },
    { name: "Gowtham Portfolio", url: "https://gowtham.codelove.in" },
    { name: "Free 3D Games", url: GAMES_SITE.url },
    { name: "Insta Downloader", url: "https://downloader.codelove.in" },
    { name: "Link in Bio", url: "https://linkinbio.codelove.in" },
    { name: "Video to GIF", url: "https://videotogif.codelove.in" },
    { name: "Video to Images", url: "https://videotoimages.codelove.in" },
    { name: "Video Cut", url: "https://videocut.codelove.in" },
    { name: "Free AI Video Maker", url: "https://videomaker.codelove.in" },
    { name: "Free YouTube Automation", url: "https://utubeflow.codelove.in" },
    { name: "Free Java Games", url: "https://javaplay.codelove.in" },
    { name: "VOLTARC Arcade", url: "https://voltarc.codelove.in" },
    { name: "Satisfying Video Maker", url: "https://satisfying-video-maker.codelove.in" },
    { name: "Toolkit – Free Online Tools", url: "https://toolkit.codelove.in" },
    { name: "Webly – Website Tools", url: "https://webly.codelove.in" },
    { name: "Minisites – Small Website", url: "https://minisites.codelove.in" },
    { name: "Noise Remover", url: "https://noiseremover.codelove.in" },
    { name: "Audio to Text", url: "https://audiototext.codelove.in" },
    { name: "Audio Translator", url: "https://audiotranslator.codelove.in" },
  ],
};

/** Guides on the main CodeLove site about using the files from this one: in the footer and on every model page. */
export const CODELOVE_GUIDES = {
  glb: { name: "What is a GLB file?", url: `${CODELOVE.url}/learn/guide/what-is-a-glb-file` },
  freeModels: { name: "How to use free 3D models", url: `${CODELOVE.url}/learn/guide/how-to-use-free-3d-models` },
};

/** Credit line on every game: in the game itself, on its page and in its metadata. */
export const GAME_CREDIT = `Created by ${SITE.author} · Published by ${SITE.brand}`;

/** Absolute URL on the production origin (for canonical links, Open Graph, sitemap, JSON-LD). */
export function absoluteUrl(path = "/"): string {
  return new URL(path, `${SITE.url}/`).toString();
}
