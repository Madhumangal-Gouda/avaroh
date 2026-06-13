/**
 * Release APK build with automatic version bump.
 * Usage: node "publish Script/build-apk.mjs"
 *        node "publish Script/build-apk.mjs" --no-bump   (rebuild same version)
 */
import { existsSync, writeFileSync } from "fs";
import { join } from "path";
import { execSync } from "child_process";
import {
  ROOT,
  JAVA_HOME,
  APP_NAME,
  APP_SLUG,
  APK_OUT_DIR,
  run,
  bumpVersion,
  readVersion,
  syncVersion,
  ensureDir,
  prepareBuildEnvironment,
} from "./_lib.mjs";

const noBump = process.argv.includes("--no-bump");
const SDK_ROOT = join(ROOT, ".android-sdk");
const KEYTOOL = join(JAVA_HOME, "bin", "keytool.exe");
const KEYSTORE = join(ROOT, "sangeet-guru-release.keystore");
const KEYSTORE_PROPS = join(ROOT, "android", "keystore.properties");
const SDKMANAGER = join(SDK_ROOT, "cmdline-tools", "latest", "bin", "sdkmanager.bat");

function ensureSdk() {
  const localProps = join(ROOT, "android", "local.properties");
  if (!existsSync(SDKMANAGER)) {
    console.log("Android SDK not found — running setup (one-time, ~5–10 min)...");
    run('node "scripts/setup-android-sdk.mjs"');
  } else if (!existsSync(localProps)) {
    writeFileSync(localProps, `sdk.dir=${SDK_ROOT.replace(/\\/g, "\\\\")}\n`, "utf8");
  }
}

function ensureKeystore() {
  if (existsSync(KEYSTORE) && existsSync(KEYSTORE_PROPS)) return;

  const pass = "SangeetGuru2026";
  console.log("Creating release keystore (personal use)...");
  run(
    `"${KEYTOOL}" -genkey -v -keystore "${KEYSTORE}" -alias sangeetguru -keyalg RSA -keysize 2048 -validity 10000 -storepass ${pass} -keypass ${pass} -dname "CN=${APP_NAME}, OU=Personal, O=${APP_SLUG}, L=India, ST=India, C=IN"`
  );
  writeFileSync(
    KEYSTORE_PROPS,
    `storePassword=${pass}\nkeyPassword=${pass}\nkeyAlias=sangeetguru\nstoreFile=../sangeet-guru-release.keystore\n`,
    "utf8"
  );
}

console.log(`=== ${APP_NAME} APK build ===\n`);

ensureSdk();
ensureKeystore();

prepareBuildEnvironment();

console.log("Building web app...");
run("npm run build", { env: { NEXT_TELEMETRY_DISABLED: "1" } });

const version = noBump ? readVersion() : bumpVersion();
if (noBump) syncVersion(version);

console.log("Syncing Capacitor...");
run("npx cap sync android");

console.log("Building release APK...");
run(".\\gradlew.bat assembleRelease", {
  cwd: join(ROOT, "android"),
  env: { JAVA_HOME },
});

const builtApk = join(
  ROOT,
  "android",
  "app",
  "build",
  "outputs",
  "apk",
  "release",
  "app-release.apk"
);
const latestOut = join(APK_OUT_DIR, `${APP_SLUG}-release.apk`);
const versionedOut = join(APK_OUT_DIR, `${APP_SLUG}-v${version.versionName}.apk`);

if (!existsSync(builtApk)) {
  console.error("APK not found — check Gradle output above.");
  process.exit(1);
}

ensureDir(APK_OUT_DIR);
execSync(`copy /Y "${builtApk}" "${latestOut}"`, { shell: true });
execSync(`copy /Y "${builtApk}" "${versionedOut}"`, { shell: true });

console.log("\nAPK ready:");
console.log("  Folder:   ", APK_OUT_DIR);
console.log("  Latest:   ", latestOut);
console.log("  Versioned:", versionedOut);
console.log(`  v${version.versionName} (code ${version.versionCode})\n`);
