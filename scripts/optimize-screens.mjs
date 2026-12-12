// Turns raw screenshots in context/<project>/*.png into AVIF + WebP at two
// widths under public/projects/. The raw captures stay out of git.
// Usage: node scripts/optimize-screens.mjs
import { readdir, mkdir, stat } from "node:fs/promises";
import { join, parse } from "node:path";
import sharp from "sharp";

const SRC = "context";
const OUT = "public/projects";
const WIDTHS = [800, 1280];
const PROJECTS = ["careconnect", "yummyyou"];

await mkdir(OUT, { recursive: true });

for (const project of PROJECTS) {
  const dir = join(SRC, project);
  for (const file of (await readdir(dir)).filter((f) => f.endsWith(".png"))) {
    const name = `${project}-${parse(file).name}`;
    for (const width of WIDTHS) {
      const base = sharp(join(dir, file)).resize({ width, withoutEnlargement: true });
      const avif = join(OUT, `${name}-${width}.avif`);
      const webp = join(OUT, `${name}-${width}.webp`);
      await base.clone().avif({ quality: 55, effort: 6 }).toFile(avif);
      await base.clone().webp({ quality: 78 }).toFile(webp);
      const [a, w] = await Promise.all([stat(avif), stat(webp)]);
      console.log(`${name}-${width}: avif ${(a.size / 1024).toFixed(0)} KB, webp ${(w.size / 1024).toFixed(0)} KB`);
    }
  }
}
