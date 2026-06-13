/**
 * Static web export for hosting or local preview.
 * Usage: node "publish Script/build-web.mjs"
 */
import { existsSync } from "fs";
import { join } from "path";
import { run, ROOT, APP_NAME, APP_SLUG, readVersion, copyDir, prepareBuildEnvironment } from "./_lib.mjs";

console.log(`=== ${APP_NAME} web build ===\n`);

const version = readVersion();

prepareBuildEnvironment();

console.log("Building static site (Next.js export)...");
run("npm run build", { env: { NEXT_TELEMETRY_DISABLED: "1" } });

const outDir = join(ROOT, "out");
if (!existsSync(outDir)) {
  console.error('Build output folder "out" not found — check Next.js build above.');
  process.exit(1);
}

const latestOut = join(ROOT, `${APP_SLUG}-web`);
const versionedOut = join(ROOT, `${APP_SLUG}-web-v${version.versionName}`);

console.log("Copying build output...");
copyDir(outDir, latestOut);
copyDir(outDir, versionedOut);

console.log("\nWeb build ready:");
console.log("  Latest:   ", latestOut);
console.log("  Versioned:", versionedOut);
console.log(`  v${version.versionName}\n`);
console.log(`Serve locally: npx serve ${APP_SLUG}-web\n`);
