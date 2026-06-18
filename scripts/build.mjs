import { cp, mkdir, rm } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = dirname(fileURLToPath(import.meta.url));
const projectRoot = join(scriptDir, "..");
const srcDir = join(projectRoot, "src");
const distDir = join(projectRoot, "dist");
const webAwesomeDistCdnDir = join(projectRoot, "webawesome-zip", "dist-cdn");

await rm(distDir, { recursive: true, force: true });
await mkdir(distDir, { recursive: true });

await cp(join(srcDir, "index.html"), join(distDir, "index.html"));
await cp(join(srcDir, "app.css"), join(distDir, "app.css"));
await cp(join(srcDir, "app.js"), join(distDir, "app.js"));
await cp(webAwesomeDistCdnDir, join(distDir, "webawesome"), { recursive: true });

console.log("Build complete: dist/");
