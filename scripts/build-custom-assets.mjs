import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import sharp from "sharp";
import { ROOT, optimizeToGlb, download, exists, log } from "./library/common.mjs";
import { renderThumbnails } from "./library/thumbs.mjs";

const exec = promisify(execFile);
const FBX2GLTF = path.join(
  ROOT,
  "node_modules",
  "fbx2gltf",
  "bin",
  os.type(),
  os.type() === "Windows_NT" ? "FBX2glTF.exe" : "FBX2glTF",
);

const CACHE_DIR = path.join(ROOT, ".cache", "custom-downloads");
fs.mkdirSync(CACHE_DIR, { recursive: true });

async function buildFbxModel({ name, title, category, collection, collectionKey, fbxUrl, texUrl, texName }) {
  log(`Building FBX model: ${title}...`);
  const modelDir = path.join(CACHE_DIR, name);
  fs.mkdirSync(modelDir, { recursive: true });

  const fbxPath = path.join(modelDir, `${name}.fbx`);
  const texPath = path.join(modelDir, texName);
  await download(fbxUrl, fbxPath);
  await download(texUrl, texPath);

  // Convert FBX to GLB using FBX2glTF.exe
  const glbBase = path.join(modelDir, `${name}-raw`);
  const rawGlb = `${glbBase}.glb`;
  if (!exists(rawGlb)) {
    await exec(FBX2GLTF, ["--binary", "-i", fbxPath, "-o", glbBase]);
  }

  const outGlb = path.join(ROOT, "public", "library", collectionKey, `${name}.glb`);
  const stats = await optimizeToGlb(rawGlb, outGlb, {
    textureSize: 1024,
    license: { copyright: "Three.js examples asset. MIT License.", license: "MIT", licenseText: "MIT License" },
  });

  return {
    id: `${collectionKey}-${name}`,
    title,
    collection,
    collectionKey,
    category,
    source: "mit",
    glb: `/library/${collectionKey}/${name}.glb`,
    stats,
  };
}

async function buildDirectGlb({ name, title, category, collection, collectionKey, source, glbUrl }) {
  log(`Downloading & optimizing GLB: ${title}...`);
  const modelDir = path.join(CACHE_DIR, name);
  fs.mkdirSync(modelDir, { recursive: true });

  const rawGlb = path.join(modelDir, `${name}-raw.glb`);
  await download(glbUrl, rawGlb);

  const outGlb = path.join(ROOT, "public", "library", collectionKey, `${name}.glb`);
  const stats = await optimizeToGlb(rawGlb, outGlb, {
    textureSize: 1024,
    license: { copyright: "Open asset. Free for personal & commercial use.", license: "cc0", licenseText: "CC0 / Free license." },
  });

  return {
    id: `${collectionKey}-${name}`,
    title,
    collection,
    collectionKey,
    category,
    source,
    glb: `/library/${collectionKey}/${name}.glb`,
    stats,
  };
}

async function buildFolderGltf({ name, title, category, collection, collectionKey, baseUrl, gltfName, binName, textures }) {
  log(`Building folder glTF: ${title}...`);
  const modelDir = path.join(CACHE_DIR, name);
  fs.mkdirSync(path.join(modelDir, "textures"), { recursive: true });

  const gltfPath = path.join(modelDir, gltfName);
  const binPath = path.join(modelDir, binName);
  await download(`${baseUrl}/${gltfName}`, gltfPath);
  await download(`${baseUrl}/${binName}`, binPath);

  for (const t of textures) {
    await download(`${baseUrl}/textures/${t}`, path.join(modelDir, "textures", t));
  }

  const outGlb = path.join(ROOT, "public", "library", collectionKey, `${name}.glb`);
  const stats = await optimizeToGlb(gltfPath, outGlb, {
    textureSize: 1024,
    license: { copyright: "Open 3D asset.", license: "cc0", licenseText: "CC0 1.0 Universal" },
  });

  return {
    id: `${collectionKey}-${name}`,
    title,
    collection,
    collectionKey,
    category,
    source: "cc0",
    glb: `/library/${collectionKey}/${name}.glb`,
    stats,
  };
}

export async function buildAllSpecialModels() {
  const models = [];

  // 2. Spartan Warrior (three.js example, MIT)
  try {
    models.push(
      await buildFbxModel({
        name: "spartan-warrior",
        title: "Spartan Champion Warrior",
        category: "Characters",
        collection: "Spartan Warriors",
        collectionKey: "warriors",
        fbxUrl: "https://raw.githubusercontent.com/mrdoob/three.js/dev/examples/models/fbx/warrior/Warrior.fbx",
        texUrl: "https://raw.githubusercontent.com/mrdoob/three.js/dev/examples/models/fbx/warrior/100820_kl_npc_d_512.png",
        texName: "100820_kl_npc_d_512.png",
      }),
    );
  } catch (err) {
    console.error("Failed building Spartan Warrior:", err);
  }

  // 3. Spartan Archer (three.js example, MIT)
  try {
    models.push(
      await buildFbxModel({
        name: "spartan-archer",
        title: "Spartan Bow Archer",
        category: "Characters",
        collection: "Spartan Warriors",
        collectionKey: "warriors",
        fbxUrl: "https://raw.githubusercontent.com/mrdoob/three.js/dev/examples/models/fbx/archer/ArcherRi01.fbx",
        texUrl: "https://raw.githubusercontent.com/mrdoob/three.js/dev/examples/models/fbx/archer/ArcherRi01.png",
        texName: "ArcherRi01.png",
      }),
    );
  } catch (err) {
    console.error("Failed building Spartan Archer:", err);
  }

  // 4. Bikes: Carbon Frame Racing Bike
  try {
    models.push(
      await buildDirectGlb({
        name: "carbon-racing-bike",
        title: "Carbon Road Racing Bike",
        category: "Bikes",
        collection: "Bikes & Motorcycles",
        collectionKey: "bikes",
        source: "cc0",
        glbUrl: "https://raw.githubusercontent.com/mrdoob/three.js/dev/examples/models/gltf/CarbonFrameBike.glb",
      }),
    );
  } catch (err) {
    console.error("Failed building Carbon Frame Bike:", err);
  }

  // 5. Bikes: Cyberpunk Motorbike
  try {
    models.push(
      await buildFolderGltf({
        name: "cyberpunk-motorbike",
        title: "Cyberpunk Neon Motorbike",
        category: "Bikes",
        collection: "Bikes & Motorcycles",
        collectionKey: "bikes",
        baseUrl: "https://raw.githubusercontent.com/iheathers/react-configurator-shoe/master/public/cyberpunk_bike",
        gltfName: "scene.gltf",
        binName: "scene.bin",
        textures: ["initialShadingGroup_baseColor.png", "lambert3SG_baseColor.png"],
      }),
    );
  } catch (err) {
    console.error("Failed building Cyberpunk Motorbike:", err);
  }

  // 6. Bikes: Chopper Cruiser Motorcycle
  try {
    models.push(
      await buildFolderGltf({
        name: "chopper-motorcycle",
        title: "V-Twin Chopper Motorcycle",
        category: "Bikes",
        collection: "Bikes & Motorcycles",
        collectionKey: "bikes",
        baseUrl: "https://raw.githubusercontent.com/iheathers/react-configurator-shoe/master/public/chopper",
        gltfName: "scene.gltf",
        binName: "scene.bin",
        textures: ["Default_baseColor.png", "Default_metallicRoughness.png", "Default_normal.png"],
      }),
    );
  } catch (err) {
    console.error("Failed building Chopper Motorcycle:", err);
  }

  // 7. Bikes: Low-Poly Urban Bicycle
  try {
    models.push(
      await buildFolderGltf({
        name: "urban-bicycle",
        title: "Urban Commuter Bicycle",
        category: "Bikes",
        collection: "Bikes & Motorcycles",
        collectionKey: "bikes",
        baseUrl: "https://raw.githubusercontent.com/iheathers/react-configurator-shoe/master/public/bike-poly",
        gltfName: "scene.gltf",
        binName: "scene.bin",
        textures: [
          "Material.001_baseColor.jpeg",
          "Material.003_baseColor.jpeg",
          "Material.004_baseColor.jpeg",
          "diskl_baseColor.jpeg",
          "hild.001_baseColor.png",
          "hild_baseColor.png",
        ],
      }),
    );
  } catch (err) {
    console.error("Failed building Urban Bicycle:", err);
  }

  // 8. Gaming: Rigged Combat Soldier
  try {
    models.push(
      await buildDirectGlb({
        name: "combat-soldier",
        title: "Cyber Combat Soldier",
        category: "Gaming",
        collection: "Gaming & Esports",
        collectionKey: "gaming",
        source: "cc0",
        glbUrl: "https://raw.githubusercontent.com/mrdoob/three.js/dev/examples/models/gltf/Soldier.glb",
      }),
    );
  } catch (err) {
    console.error("Failed building Combat Soldier:", err);
  }

  // 9. Gaming: Fantasy Dungeon Battle Arena
  try {
    models.push(
      await buildDirectGlb({
        name: "dungeon-war-arena",
        title: "Dungeon Battle Arena",
        category: "Gaming",
        collection: "Gaming & Esports",
        collectionKey: "gaming",
        source: "cc0",
        glbUrl: "https://raw.githubusercontent.com/mrdoob/three.js/dev/examples/models/gltf/dungeon_warkarma.glb",
      }),
    );
  } catch (err) {
    console.error("Failed building Dungeon Arena:", err);
  }

  // 10. Gaming: Collision World Stage
  try {
    models.push(
      await buildDirectGlb({
        name: "game-collision-stage",
        title: "Platformer Battle Stage",
        category: "Gaming",
        collection: "Gaming & Esports",
        collectionKey: "gaming",
        source: "cc0",
        glbUrl: "https://raw.githubusercontent.com/mrdoob/three.js/dev/examples/models/gltf/collision-world.glb",
      }),
    );
  } catch (err) {
    console.error("Failed building Collision Stage:", err);
  }

  log(`Successfully built ${models.length} special models. Now rendering thumbnails...`);

  // Render thumbnails for each
  const jobs = models.map((m) => {
    const webpPath = path.join(ROOT, "public", m.glb.replace(/\.glb$/, ".webp"));
    return {
      model: m,
      glb: path.join(ROOT, "public", m.glb),
      out: webpPath,
    };
  });

  await renderThumbnails(jobs);

  for (const job of jobs) {
    if (exists(job.out)) {
      const meta = await sharp(job.out).metadata();
      job.model.thumb = {
        src: job.model.glb.replace(/\.glb$/, ".webp"),
        width: meta.width || 480,
        height: meta.height || 600,
      };
    }
  }

  log("Thumbnails completed!");
  return models;
}

if (process.argv[1] && process.argv[1].endsWith("build-custom-assets.mjs")) {
  const result = await buildAllSpecialModels();
  console.log("Built:", result.map((r) => r.id));
}
