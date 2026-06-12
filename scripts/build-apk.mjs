/**
 * Full pipeline: web build → cap sync → release APK
 * Usage: node scripts/build-apk.mjs
 */
import { existsSync, writeFileSync } from "fs";
import { join } from "path";
import { execSync } from "child_process";

const ROOT = process.cwd();
const JAVA_HOME = process.env.JAVA_HOME || "C:\\Program Files\\Java\\jdk-17";
const KEYTOOL = join(JAVA_HOME, "bin", "keytool.exe");
const SDK_ROOT = join(ROOT, ".android-sdk");
const KEYSTORE = join(ROOT, "sangeet-guru-release.keystore");
const KEYSTORE_PROPS = join(ROOT, "android", "keystore.properties");
const SDKMANAGER = join(SDK_ROOT, "cmdline-tools", "latest", "bin", "sdkmanager.bat");

function run(cmd, opts = {}) {
  console.log("\n>", cmd, "\n");
  execSync(cmd, { stdio: "inherit", shell: true, cwd: opts.cwd || ROOT, ...opts });
}

function ensureSdk() {
  const localProps = join(ROOT, "android", "local.properties");
  if (!existsSync(SDKMANAGER)) {
    console.log("Android SDK not found — running setup (one-time, ~5–10 min)...");
    run("node scripts/setup-android-sdk.mjs");
  } else if (!existsSync(localProps)) {
    writeFileSync(localProps, `sdk.dir=${SDK_ROOT.replace(/\\/g, "\\\\")}\n`, "utf8");
  }
}

function ensureKeystore() {
  if (existsSync(KEYSTORE) && existsSync(KEYSTORE_PROPS)) return;

  const pass = "SangeetGuru2026";
  console.log("Creating release keystore (personal use)...");
  run(
    `"${KEYTOOL}" -genkey -v -keystore "${KEYSTORE}" -alias sangeetguru -keyalg RSA -keysize 2048 -validity 10000 -storepass ${pass} -keypass ${pass} -dname "CN=Sangeet Guru, OU=Personal, O=SangeetGuru, L=India, ST=India, C=IN"`
  );
  writeFileSync(
    KEYSTORE_PROPS,
    `storePassword=${pass}\nkeyPassword=${pass}\nkeyAlias=sangeetguru\nstoreFile=../sangeet-guru-release.keystore\n`,
    "utf8"
  );
}

ensureSdk();
ensureKeystore();

console.log("Building web app...");
run("npm run build");

console.log("Syncing Capacitor...");
run("npx cap sync android");

console.log("Building release APK...");
run(".\\gradlew.bat assembleRelease", {
  cwd: join(ROOT, "android"),
  env: { ...process.env, JAVA_HOME },
});

const apk = join(ROOT, "android", "app", "build", "outputs", "apk", "release", "app-release.apk");
const out = join(ROOT, "SangeetGuru-release.apk");

if (existsSync(apk)) {
  execSync(`copy /Y "${apk}" "${out}"`, { shell: true });
  console.log("\n✅ APK ready:", out);
  console.log("Copy to your phone and install (allow unknown sources).\n");
} else {
  console.error("APK not found — check Gradle output above.");
  process.exit(1);
}
