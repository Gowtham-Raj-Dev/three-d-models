import path from "node:path";
import { CACHE, CC0_TEXT, download, exists, fetchRetry, log, pool } from "../common.mjs";

/*
 * Poly Haven (polyhaven.com): realistic scanned / modelled props, furniture and nature, all CC0. Every asset is the
 * original work of Poly Haven staff or of artists who donated or sold it to Poly Haven (polyhaven.com/license).
 * Downloaded through the public API (api.polyhaven.com) as the 1k glTF, then optimized like every other source.
 */
export const SOURCE = {
  key: "polyhaven",
  name: "Poly Haven",
  /** Site source key (src/lib/catalog.ts SOURCES). */
  license: "cc0",
  // Photo-real PBR textures: 1k keeps them sharp in the viewer; the size cap below drops the rare heavy scene.
  textureSize: 1024,
  maxTriangles: 120_000,
  maxBytes: 2_500_000,
};

const API = "https://api.polyhaven.com";

/** Poly Haven category → site category, first match wins (an asset has several categories). */
const CATEGORY_MAP = [
  ["Weapons", ["weapons", "firearms"]],
  ["Vehicles", ["ships", "vehicles"]],
  ["Animals", ["creature", "animals"]],
  ["Trees", ["trees"]],
  ["Food", ["food", "dishes"]],
  ["Furniture", ["furniture", "seating", "table", "shelves", "bed", "office"]],
  ["Buildings", ["buildings", "structures"]],
  ["Nature", ["nature", "plants", "rocks", "ground cover", "flowers", "grass", "potted plants", "succulent"]],
];
/** Site category → collection (one collection per kind keeps the collection pages readable). */
const COLLECTION = {
  Weapons: ["polyhaven-props", "Poly Haven Props"],
  Vehicles: ["polyhaven-props", "Poly Haven Props"],
  Animals: ["polyhaven-nature", "Poly Haven Nature"],
  Trees: ["polyhaven-nature", "Poly Haven Nature"],
  Nature: ["polyhaven-nature", "Poly Haven Nature"],
  Food: ["polyhaven-kitchen", "Poly Haven Kitchen & Food"],
  Furniture: ["polyhaven-furniture", "Poly Haven Furniture"],
  Buildings: ["polyhaven-buildings", "Poly Haven Buildings"],
  Props: ["polyhaven-props", "Poly Haven Props"],
};

function mapCategory(categories) {
  const set = new Set(categories.map((c) => c.toLowerCase()));
  for (const [category, keys] of CATEGORY_MAP) if (keys.some((k) => set.has(k))) return category;
  return "Props";
}

const getJson = async (url) => {
  const res = await fetchRetry(url);
  if (!res.ok) throw new Error(`${url}: ${res.status}`);
  return res.json();
};

export async function collect({ only } = {}) {
  const assets = await getJson(`${API}/assets?type=models`);
  const ids = Object.keys(assets).filter((id) => !only || only.has(id)).sort();
  log(`Poly Haven: ${ids.length} models`);
  const dir = path.join(CACHE, "polyhaven");
  const items = [];
  let done = 0;
  await pool(ids, 6, async (id) => {
    const a = assets[id];
    const files = await getJson(`${API}/files/${id}`);
    const gltf = files.gltf?.["1k"]?.gltf;
    if (!gltf?.url) return;
    const base = path.join(dir, id);
    const main = path.join(base, path.basename(new URL(gltf.url).pathname));
    await download(gltf.url, main);
    // The .gltf points at its .bin and textures by relative path: keep the same layout next to it.
    for (const [rel, f] of Object.entries(gltf.include ?? {})) await download(f.url, path.join(base, rel));
    const category = mapCategory(a.categories ?? []);
    const [collectionKey, collection] = COLLECTION[category];
    items.push({
      id: `polyhaven-${id}`,
      title: a.name || id,
      input: main,
      collection,
      collectionKey,
      category,
      authors: Object.keys(a.authors ?? {}),
    });
    if (++done % 50 === 0) log(`  downloaded ${done}/${ids.length}`);
  });
  return items.filter((i) => exists(i.input)).sort((x, y) => x.id.localeCompare(y.id));
}

export function licenseStamp(item) {
  const by = item?.authors?.length ? ` By ${item.authors.join(", ")} via Poly Haven (polyhaven.com).` : " Via Poly Haven (polyhaven.com).";
  return {
    copyright: `CC0 1.0 (public domain).${by}`,
    license: "CC0-1.0",
    licenseText: CC0_TEXT,
  };
}
