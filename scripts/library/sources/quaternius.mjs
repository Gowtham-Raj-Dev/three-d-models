import { execFile } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { promisify } from "node:util";
import { unzipSync } from "fflate";
import { CACHE, CC0_TEXT, download, exists, fetchText, getIO, log, ROOT, titleize } from "../common.mjs";

const run = promisify(execFile);

/*
 * Quaternius (quaternius.com): low-poly characters, animals, guns, vehicles, buildings and nature, all CC0.
 * Downloaded from the author's own uploads on OpenGameArt (opengameart.org/users/quaternius). Each page is checked
 * for the CC0 licence before its zip is used; packs posted under CC BY-SA are not in this list.
 */
export const SOURCE = {
  key: "quaternius",
  name: "Quaternius",
  /** Site source key (src/lib/catalog.ts SOURCES). */
  license: "cc0",
  textureSize: 1024,
  maxBytes: 3_000_000,
};

/** OpenGameArt page → [collection key, collection name, site category]. Newer "ultimate" packs replace older duplicates. */
export const PACKS = {
  "animated-characters-pack": ["q-animated-characters", "Animated Characters", "Characters"],
  "lowpoly-rpg-characters": ["q-rpg-characters", "RPG Characters", "Characters"],
  "lowpoly-posed-humans": ["q-posed-people", "Posed People", "Characters"],
  "animated-human-low-poly": ["q-animated-human", "Animated Human", "Characters"],
  "lowpoly-animated-knight": ["q-knight", "Animated Knight", "Characters"],
  "lowpoly-animated-monsters": ["q-monsters", "Animated Monsters", "Characters"],
  "textured-cute-monster-pack": ["q-cute-monsters", "Cute Monsters", "Characters"],
  "animated-lowpoly-robot": ["q-robot", "Animated Robot", "Characters"],
  "animated-mech-pack": ["q-mechs", "Animated Mechs", "Characters"],
  "5-low-poly-animals": ["q-animals", "Low Poly Animals", "Animals"],
  "animated-animales-low-poly": ["q-animals-2", "Animated Animals", "Animals"],
  "lowpoly-animated-farm-animal-pack": ["q-farm-animals", "Farm Animals", "Animals"],
  "animated-fish": ["q-fish", "Animated Fish", "Animals"],
  "low-poly-guns-pack": ["q-guns", "Ultimate Gun Pack", "Weapons"],
  "low-poly-animated-guns": ["q-fps-guns", "Animated FPS Guns", "Weapons"],
  "lowpoly-medieval-weapons": ["q-medieval-weapons", "Medieval Weapons", "Weapons"],
  "lowpoly-cars": ["q-cars", "Low Poly Cars", "Vehicles"],
  "lowpoly-public-transport": ["q-public-transport", "Public Transport", "Vehicles"],
  "lowpoly-ship-pack": ["q-ships", "Ships", "Vehicles"],
  "lowpoly-spaceships-pack": ["q-spaceships", "Ultimate Spaceships", "Space"],
  "low-poly-food-pack": ["q-food", "Ultimate Food Pack", "Food"],
  "lowpoly-house-interior-pack": ["q-house-interior", "House Interior", "Furniture"],
  "furniture-low-poly": ["q-furniture", "Low Poly Furniture", "Furniture"],
  "low-poly-furniture-1": ["q-furniture-2", "Low Poly Furniture Vol. 2", "Furniture"],
  "low-poly-nature-pack-1": ["q-nature", "Ultimate Nature Pack", "Nature"],
  "stylized-nature-megakit": ["q-stylized-nature", "Stylized Nature Megakit", "Nature"],
  "lowpoly-textured-trees": ["q-stylized-trees", "Stylized Trees", "Trees"],
  "lowpoly-crops-pack": ["q-crops", "Crops", "Nature"],
  "fantasy-low-poly-trees-and-bushes": ["q-fantasy-trees", "Fantasy Trees & Bushes", "Trees"],
  "lowpoly-nature-pack": ["q-nature-3", "Nature Pack Vol. 3", "Nature"],
  "low-poly-desert-assets": ["q-desert", "Desert Pack", "Nature"],
  "lowpoly-buildings-pack": ["q-buildings", "Textured Buildings", "Buildings"],
  "lowpoly-medieval-village-pack": ["q-medieval-village", "Medieval Village", "Buildings"],
  "medieval-village-megakit": ["q-medieval-megakit", "Medieval Village Megakit", "Buildings"],
  "lowpoly-modular-street-pack": ["q-street", "Modular Street", "Buildings"],
  "lowpoly-buildings": ["q-buildings-2", "Low Poly Buildings", "Buildings"],
  "lowpoly-modular-dungeon-pack": ["q-dungeon", "Modular Dungeon", "Props"],
  "lowpoly-modular-sci-fi-environments": ["q-scifi", "Modular Sci-Fi", "Space"],
  "modular-sci-fi-megakit": ["q-scifi-megakit", "Modular Sci-Fi Megakit", "Space"],
  "sci-fi-essentials-kit": ["q-scifi-essentials", "Sci-Fi Essentials", "Props"],
  "lowpoly-steampunk-turrets": ["q-turrets", "Steampunk Turrets", "Weapons"],
  "low-poly-space-assets": ["q-space", "Space Pack", "Space"],
  "fantasy-props-megakit": ["q-fantasy-props", "Fantasy Props Megakit", "Props"],
  "low-poly-rpg-pack": ["q-rpg-items", "RPG Items", "Props"],
  "lowpoly-survival-pack": ["q-survival", "Survival Pack", "Props"],
  "low-poly-pirate-pack": ["q-pirate", "Pirate Pack", "Props"],
};

/** Titles that would name a real product (trademarks) get a generic name instead. */
const TITLES = { "q-fps-guns-P90": "Compact SMG" };

const MODEL = /\.(glb|gltf|fbx)$/i;
const RANK = { glb: 0, gltf: 1, fbx: 2 };

/** Downloads the page's zip(s) once; returns their paths, or [] when the page is not CC0. */
async function packZips(page, dir) {
  const marker = path.join(dir, `${page}.cc0`);
  const found = fs.existsSync(dir) ? fs.readdirSync(dir).filter((f) => f.startsWith(`${page}__`) && f.endsWith(".zip")) : [];
  if (exists(marker) && found.length) return found.map((f) => path.join(dir, f));
  const html = await fetchText(`https://opengameart.org/content/${page}`);
  if (!/creativecommons\.org\/publicdomain\/zero/.test(html) || /creativecommons\.org\/licenses\/by-sa/.test(html)) {
    log(`  (skip ${page}: not CC0 only)`);
    return [];
  }
  const urls = [...new Set([...html.matchAll(/href="(https:\/\/opengameart\.org\/sites\/default\/files\/[^"]+\.zip)"/g)].map((m) => m[1]))];
  const out = [];
  for (const url of urls) {
    const dest = path.join(dir, `${page}__${decodeURIComponent(url.split("/").pop()).replace(/[^\w.-]+/g, "_")}`);
    await download(url, dest);
    out.push(dest);
  }
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(marker, "");
  return out;
}

/**
 * FBX → GLB with FBX2glTF, written outside the extracted pack. FBX2glTF only finds textures next to the FBX, so the
 * pack's images are copied there first. It also turns the FBX specular into metallic 0.4, which renders these flat
 * colour models almost black without an environment map: Quaternius models are not metal, so metallic is set to 0.
 */
async function fbxToGlb(fbx, outDir, id, images) {
  const out = path.join(outDir, id);
  if (exists(`${out}.glb`)) return `${out}.glb`;
  fs.mkdirSync(outDir, { recursive: true });
  for (const [name, file] of images) {
    const dest = path.join(path.dirname(fbx), path.basename(file));
    if (!exists(dest) && name) fs.copyFileSync(file, dest);
  }
  const bin = path.join(ROOT, "node_modules", "fbx2gltf", "bin", os.type(), os.type() === "Windows_NT" ? "FBX2glTF.exe" : "FBX2glTF");
  // Keep UVs even though the FBX links no texture: some packs ship one PNG per material, named after it.
  await run(bin, ["--binary", "-k", "position", "-k", "normal", "-k", "uv0", "-k", "color", "-i", fbx, "-o", out]);
  const io = await getIO();
  const doc = await io.read(`${out}.glb`);
  const hasUv = doc.getRoot().listMeshes().some((mesh) => mesh.listPrimitives().some((p) => p.getAttribute("TEXCOORD_0")));
  const textures = new Map();
  for (const m of doc.getRoot().listMaterials()) {
    m.setMetallicFactor(0);
    // PNGs are named after the material; loose props (e.g. a staff) use
    // "DefaultMaterial" instead, so also try "<file>_Texture.png".
    const base = id.toLowerCase();
    const png = hasUv && !m.getBaseColorTexture()
      ? [m.getName().toLowerCase(), `${base}_texture`, base].map((n) => images.get(`${n}.png`)).find(Boolean)
      : null;
    if (!png) continue;
    if (!textures.has(png)) textures.set(png, doc.createTexture(path.basename(png)).setImage(fs.readFileSync(png)).setMimeType("image/png"));
    m.setBaseColorTexture(textures.get(png)).setBaseColorFactor([1, 1, 1, 1]);
  }
  await io.write(`${out}.glb`, doc);
  return `${out}.glb`;
}

export async function collect({ only } = {}) {
  const dir = path.join(CACHE, "quaternius");
  const pages = Object.keys(PACKS).filter((p) => !only || only.has(p) || only.has(PACKS[p][0]));
  log(`Quaternius: ${pages.length} packs`);
  const items = [];

  for (const page of pages) {
    const [collectionKey, collection, category] = PACKS[page];
    const zips = await packZips(page, dir);
    if (!zips.length) continue;
    const extracted = path.join(dir, page);
    if (!exists(extracted)) {
      for (const zip of zips) {
        // Keep models plus anything they may reference (textures, .bin); skip source files (.blend, .obj, .mtl…).
        const files = unzipSync(fs.readFileSync(zip), { filter: (f) => !f.name.endsWith("/") && /\.(glb|gltf|bin|fbx|png|jpe?g|tga|webp)$/i.test(f.name) && !/__MACOSX/.test(f.name) });
        for (const [name, data] of Object.entries(files)) {
          const dest = path.join(extracted, name);
          fs.mkdirSync(path.dirname(dest), { recursive: true });
          fs.writeFileSync(dest, data);
        }
      }
    }
    if (!exists(extracted)) continue;

    // One model per base name: the best format wins (GLB > glTF > FBX).
    const best = new Map();
    for (const e of fs.readdirSync(extracted, { recursive: true, withFileTypes: true })) {
      if (!e.isFile() || !MODEL.test(e.name)) continue;
      const file = path.join(e.parentPath, e.name);
      const ext = e.name.split(".").pop().toLowerCase();
      const key = e.name.replace(MODEL, "").toLowerCase().replace(/[\s_-]+/g, "");
      const prev = best.get(key);
      if (!prev || RANK[ext] < RANK[prev.ext]) best.set(key, { file, ext, name: e.name.replace(MODEL, "") });
    }
    // Megakits keep their textures in a separate Textures/ folder while the .gltf expects them next to itself:
    // copy any missing image the .gltf names from wherever it is in the pack.
    const images = new Map();
    for (const e of fs.readdirSync(extracted, { recursive: true, withFileTypes: true })) {
      if (e.isFile() && /\.(png|jpe?g|webp|tga)$/i.test(e.name) && !images.has(e.name.toLowerCase())) images.set(e.name.toLowerCase(), path.join(e.parentPath, e.name));
    }
    for (const { file, ext } of best.values()) {
      if (ext !== "gltf") continue;
      let json;
      try {
        json = JSON.parse(fs.readFileSync(file, "utf8"));
      } catch {
        continue;
      }
      for (const img of json.images ?? []) {
        if (!img.uri || img.uri.startsWith("data:")) continue;
        const want = path.join(path.dirname(file), decodeURIComponent(img.uri));
        const have = images.get(path.basename(want).toLowerCase());
        if (!exists(want) && have) {
          fs.mkdirSync(path.dirname(want), { recursive: true });
          fs.copyFileSync(have, want);
        }
      }
    }

    let n = 0;
    for (const { file, ext, name } of [...best.values()].sort((a, b) => a.name.localeCompare(b.name))) {
      let input = file;
      if (ext === "fbx") {
        try {
          input = await fbxToGlb(file, path.join(dir, "_converted", page), name.replace(/[^\w.-]+/g, "_"), images);
        } catch (err) {
          log(`  (skip ${page}/${name}: FBX conversion failed: ${String(err.message).slice(0, 80)})`);
          continue;
        }
      }
      items.push({
        id: `${collectionKey}-${name}`,
        title: TITLES[`${collectionKey}-${name}`] ?? titleize(name),
        input,
        collection,
        collectionKey,
        category,
      });
      n++;
    }
    log(`  ${page}: ${n} models`);
  }
  return items;
}

export function licenseStamp() {
  return {
    copyright: "CC0 1.0 (public domain). By Quaternius (quaternius.com).",
    license: "CC0-1.0",
    licenseText: CC0_TEXT,
  };
}
