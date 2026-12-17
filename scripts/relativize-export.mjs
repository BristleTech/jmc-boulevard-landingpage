// Post-processes the static export in ./out so it can be hosted from any
// folder or URL (including hosts that reserve names starting with "_"):
//   - moves ./out/_next to ./out/assets
//   - rewrites "/_next/" references to relative "./assets/" paths
//   - removes the router prefetch/404 files a single-page site doesn't need
import { readdirSync, readFileSync, writeFileSync, statSync, renameSync, rmSync, existsSync } from "node:fs";
import { join, relative, dirname, sep } from "node:path";

const OUT = "out";
const ASSETS = "assets";

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}

if (existsSync(join(OUT, "_next"))) renameSync(join(OUT, "_next"), join(OUT, ASSETS));

for (const name of readdirSync(OUT)) {
  if (name.startsWith("_") || name === "404.html" || name.endsWith(".txt")) {
    rmSync(join(OUT, name), { recursive: true, force: true });
  }
}

let changed = 0;
for (const file of walk(OUT)) {
  if (!/\.(html|css|js)$/.test(file)) continue;
  const src = readFileSync(file, "utf8");
  let out;
  if (file.endsWith(".css")) {
    // url(/_next/static/media/x.woff2) -> path relative to this stylesheet
    const toRoot = relative(dirname(file), OUT).split(sep).join("/") || ".";
    out = src.replace(/url\(\/_next\//g, `url(${toRoot}/${ASSETS}/`);
  } else {
    // HTML and JS (webpack publicPath) resolve against the page
    out = src.replace(/(["'(\s])\/_next\//g, `$1./${ASSETS}/`);
  }
  if (out !== src) {
    writeFileSync(file, out);
    changed++;
  }
}
console.log(`Rewrote asset paths in ${changed} files.`);
