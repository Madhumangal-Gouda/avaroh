import { existsSync, readFileSync, writeFileSync, mkdirSync, cpSync, rmSync } from "fs";
import { join, dirname } from "path";
import { execSync } from "child_process";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
export const PUBLISH_DIR = __dirname;
export const ROOT = join(PUBLISH_DIR, "..");
export const VERSION_FILE = join(PUBLISH_DIR, "version.json");
export const GRADLE_FILE = join(ROOT, "android", "app", "build.gradle");
export const PACKAGE_FILE = join(ROOT, "package.json");

const capacitor = JSON.parse(readFileSync(join(ROOT, "capacitor.config.json"), "utf8"));
export const APP_NAME = capacitor.appName;
export const APP_SLUG = APP_NAME;
export const APK_OUT_DIR = join(PUBLISH_DIR, "builds", "apk");

export const JAVA_HOME =
  process.env.JAVA_HOME || "C:\\Program Files\\Microsoft\\jdk-21.0.11.10-hotspot";

export function run(cmd, opts = {}) {
  console.log("\n>", cmd, "\n");
  execSync(cmd, {
    stdio: "inherit",
    shell: true,
    cwd: opts.cwd || ROOT,
    env: { ...process.env, ...opts.env },
  });
}

export function readVersion() {
  return JSON.parse(readFileSync(VERSION_FILE, "utf8"));
}

export function bumpPatch(versionName) {
  const parts = versionName.split(".").map((n) => parseInt(n, 10) || 0);
  while (parts.length < 3) parts.push(0);
  parts[2] += 1;
  return parts.join(".");
}

export function syncVersion(version) {
  writeFileSync(VERSION_FILE, JSON.stringify(version, null, 2) + "\n", "utf8");

  let gradle = readFileSync(GRADLE_FILE, "utf8");
  gradle = gradle.replace(/versionCode\s+\d+/, `versionCode ${version.versionCode}`);
  gradle = gradle.replace(/versionName\s+"[^"]+"/, `versionName "${version.versionName}"`);
  writeFileSync(GRADLE_FILE, gradle, "utf8");

  const pkg = JSON.parse(readFileSync(PACKAGE_FILE, "utf8"));
  pkg.version = version.versionName;
  writeFileSync(PACKAGE_FILE, JSON.stringify(pkg, null, 2) + "\n", "utf8");

  console.log(`Version: ${version.versionName} (code ${version.versionCode})`);
}

export function bumpVersion() {
  const current = readVersion();
  const next = {
    versionName: bumpPatch(current.versionName),
    versionCode: current.versionCode + 1,
  };
  syncVersion(next);
  return next;
}

export function ensureDir(dir) {
  mkdirSync(dir, { recursive: true });
}

export function stopDevServers() {
  if (process.platform !== "win32") return;

  try {
    execSync(
      'powershell -NoProfile -Command "Get-NetTCPConnection -LocalPort 3000,3001 -ErrorAction SilentlyContinue | ForEach-Object { Stop-Process -Id $_.OwningProcess -Force -ErrorAction SilentlyContinue }"',
      { stdio: "ignore", shell: true, cwd: ROOT }
    );
    execSync("powershell -NoProfile -Command \"Start-Sleep -Seconds 2\"", {
      stdio: "ignore",
      shell: true,
      cwd: ROOT,
    });
  } catch {
    // No dev server running.
  }
}

export function cleanNextCache() {
  const nextDir = join(ROOT, ".next");
  if (!existsSync(nextDir)) return;

  try {
    rmSync(nextDir, { recursive: true, force: true });
    console.log("Cleared .next cache");
  } catch (err) {
    console.error("Could not clear .next — another process is using it.");
    console.error("Stop npm run dev (and any other Next.js windows), then retry.");
    console.error(err.message);
    process.exit(1);
  }
}

export function prepareBuildEnvironment() {
  console.log("Preparing build environment...");
  stopDevServers();
  cleanNextCache();
}

export function copyDir(src, dest) {
  if (existsSync(dest)) rmSync(dest, { recursive: true, force: true });
  mkdirSync(dirname(dest), { recursive: true });
  cpSync(src, dest, { recursive: true });
}
