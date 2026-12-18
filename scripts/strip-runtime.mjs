// Post-build step: remove the Next.js/React client runtime from the static export.
//
// Every component on this site is a Server Component, so after `next build`
// the HTML is already complete. The runtime scripts and the inline RSC
// "flight" payload (self.__next_f.push(...)) exist only to hydrate React,
// which has nothing to do here. Removing them cuts ~170 KB of JS and ~85 KB
// of inline payload from the page and is what gets mobile Lighthouse
// performance above 95. Kept: JSON-LD and the inline spotlight script.
//
// If a real client component is ever added, delete this step from the
// "build" script in package.json, or hydration will not happen.
import { readdir, readFile, rm, writeFile } from "node:fs/promises";
import { join } from "node:path";

const OUT = "out";

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = await Promise.all(
    entries.map((e) => (e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)])),
  );
  return files.flat();
}

const files = await walk(OUT);
let saved = 0;

for (const file of files) {
  // RSC payloads for client-side navigation: unused without the runtime.
  if (file.endsWith(".txt") && !file.endsWith("robots.txt")) {
    await rm(file);
    continue;
  }
  if (!file.endsWith(".html")) continue;

  const before = await readFile(file, "utf8");
  const after = before
    // External runtime chunks
    .replace(/<script\b[^>]*\bsrc="\/_next\/[^"]*"[^>]*><\/script>/g, "")
    // Preloads for runtime chunks
    .replace(/<link\b[^>]*\bas="script"[^>]*\/?>/g, "")
    // Inline bootstrap + flight data
    .replace(/<script\b[^>]*>(?:(?!<\/script>)[\s\S])*?(?:__next_f|TURBOPACK|\$RC|\$RS)(?:(?!<\/script>)[\s\S])*<\/script>/g, "");

  if (/<script\b[^>]*\bsrc="[^"]*\/_next\/[^"]+\.js/.test(after)) {
    throw new Error(`strip-runtime: a runtime script survived in ${file}`);
  }
  saved += before.length - after.length;
  await writeFile(file, after);
}

// The JS chunks are no longer referenced by any page. Where they end up
// depends on the platform (Vercel's build moves them), so look everywhere
// under _next instead of assuming static/chunks exists.
for (const file of files) {
  if (file.includes(`${join(OUT, "_next")}/`) && file.endsWith(".js")) await rm(file);
}

console.log(`strip-runtime: removed ${(saved / 1024).toFixed(1)} KB of inline runtime from HTML`);
