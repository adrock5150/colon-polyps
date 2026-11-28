// Makes the smaller copies of each article's hero image that phones and
// narrow screens load instead of the full 1600px file, and records them in
// src/lib/hero-image-variants.json. Run it from the project folder after
// adding or replacing a hero image:
//
//   node scripts/hero-phone-images.mjs
//
// For every heroImage in content/<hub>/<slug>.mdx it writes <name>-800.webp
// and <name>-1200.webp next to the image (only widths smaller than the image
// itself). An image whose copies were made from its current file is skipped,
// so a second run changes nothing. The build fails if an image's copies are
// missing or were made from an earlier version of it (`validateArticle` in
// src/lib/content.ts).
//
// It uses sharp, which comes with Next.js. It deletes nothing: copies of an
// image no article uses any more are listed at the end for you to remove.

import { createHash } from "node:crypto";
import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import matter from "gray-matter";
import sharp from "sharp";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const MANIFEST = join(ROOT, "src", "lib", "hero-image-variants.json");
const WIDTHS = [800, 1200];
const QUALITY = 75;
// The same rule `validateArticle` applies to `heroImage`. Any other path
// (a .jpg, capitals) would give its copies the original's own name, and
// writing them would overwrite the original.
const HERO_IMAGE_PATH = /^\/images\/[a-z0-9-]+\/[a-z0-9-]+\.webp$/;

const variantPath = (image, width) => image.replace(/\.webp$/, `-${width}.webp`);
const sha1 = (buffer) => createHash("sha1").update(buffer).digest("hex");

// Windows backup software can lock a file for a moment right after it is
// written; try again rather than fail.
async function write(file, data) {
  for (let attempt = 1; ; attempt++) {
    try {
      writeFileSync(file, data);
      return;
    } catch (err) {
      if (err.code !== "EBUSY" || attempt === 10) throw err;
      await new Promise((resolve) => setTimeout(resolve, 3000));
    }
  }
}

const images = new Set();
const contentDir = join(ROOT, "content");
for (const hub of readdirSync(contentDir, { withFileTypes: true }).filter((d) => d.isDirectory())) {
  for (const file of readdirSync(join(contentDir, hub.name)).filter((f) => f.endsWith(".mdx"))) {
    const { data } = matter(readFileSync(join(contentDir, hub.name, file), "utf8"));
    if (typeof data.heroImage === "string") images.add(data.heroImage);
  }
}

const old = existsSync(MANIFEST) ? JSON.parse(readFileSync(MANIFEST, "utf8")) : {};
const manifest = {};
let made = 0;

for (const image of [...images].sort()) {
  if (!HERO_IMAGE_PATH.test(image)) {
    console.error(`Skipped: ${image} is not a path such as "/images/<hub>/<name>.webp" (fix the article's heroImage first)`);
    process.exitCode = 1;
    continue;
  }
  const file = join(ROOT, "public", image);
  if (!existsSync(file)) {
    console.error(`Missing: public${image} (fix the article's heroImage first)`);
    process.exitCode = 1;
    continue;
  }
  const original = readFileSync(file);
  const hash = sha1(original);
  const { width } = await sharp(original).metadata();
  const widths = WIDTHS.filter((w) => w < width);
  const current =
    old[image]?.sha1 === hash &&
    widths.every((w) => existsSync(join(ROOT, "public", variantPath(image, w))));

  if (!current) {
    for (const w of widths) {
      const copy = await sharp(original).resize({ width: w }).webp({ quality: QUALITY, effort: 6 }).toBuffer();
      await write(join(ROOT, "public", variantPath(image, w)), copy);
      made++;
    }
    console.log(`${image}: ${widths.map((w) => `${w}px`).join(", ") || "already small, no copies"}`);
  }
  manifest[image] = { sha1: hash, width, variants: widths };
}

await write(MANIFEST, `${JSON.stringify(manifest, null, 2)}\n`);
console.log(`${images.size} hero images, ${made} copies made.`);

// Every file an article uses, its own images included: an image whose name
// ends in a number (screening-at-45.webp) looks like a copy to the test below.
const used = new Set([
  ...images,
  ...Object.entries(manifest).flatMap(([image, e]) => e.variants.map((w) => variantPath(image, w))),
]);
for (const hub of readdirSync(join(ROOT, "public", "images"), { withFileTypes: true }).filter((d) => d.isDirectory())) {
  for (const name of readdirSync(join(ROOT, "public", "images", hub.name))) {
    const image = `/images/${hub.name}/${name}`;
    if (/-\d+\.webp$/.test(name) && !used.has(image)) console.log(`No longer used, delete it: public${image}`);
  }
}
