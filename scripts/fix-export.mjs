// On Windows, Next.js writes the export's prefetch files as nested folders
// (__next.blog/__PAGE__.txt) while the browser asks for dotted names
// (__next.blog.__PAGE__.txt). This renames them. On other systems it finds nothing to do.
import { readdirSync, renameSync, rmSync } from "node:fs";
import { join, relative, sep } from "node:path";

const list = (dir) => readdirSync(dir, { withFileTypes: true });
const files = (dir) => list(dir).flatMap((e) => (e.isDirectory() ? files(join(dir, e.name)) : [join(dir, e.name)]));

let count = 0;
function walk(dir) {
  for (const e of list(dir)) {
    if (!e.isDirectory()) continue;
    const path = join(dir, e.name);
    if (!e.name.startsWith("__next.")) { walk(path); continue; }
    for (const f of files(path)) {
      renameSync(f, join(dir, relative(dir, f).split(sep).join(".")));
      count++;
    }
    rmSync(path, { recursive: true });
  }
}
walk("out");
console.log(`Prefetch files renamed: ${count}`);
