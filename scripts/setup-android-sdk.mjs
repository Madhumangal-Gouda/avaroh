/**
 * Downloads Android SDK command-line tools and installs build packages.
 */
import { existsSync, mkdirSync, writeFileSync, rmSync, readdirSync, cpSync } from "fs";
import { join } from "path";
import { execSync, spawnSync } from "child_process";
import { createWriteStream } from "fs";
import { pipeline } from "stream/promises";

const ROOT = process.cwd();
const SDK_ROOT = join(ROOT, ".android-sdk");
const CMDLINE_URL =
  "https://dl.google.com/android/repository/commandlinetools-win-11076708_latest.zip";
const ZIP_PATH = join(ROOT, ".android-sdk-cmdline.zip");
const LOCAL_PROPS = join(ROOT, "android", "local.properties");

function run(cmd, opts = {}) {
  console.log(">", cmd);
  const r = execSync(cmd, { stdio: "inherit", shell: true, ...opts });
  return r;
}

async function download(url, dest) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Download failed: ${res.status}`);
  await pipeline(res.body, createWriteStream(dest));
  console.log("Downloaded:", dest);
}

function acceptLicenses(sdkmanager) {
  const input = Buffer.from(Array(50).fill("y").join("\n") + "\n");
  const r = spawnSync(`"${sdkmanager}"`, [`--sdk_root=${SDK_ROOT}`, "--licenses"], {
    input,
    stdio: ["pipe", "inherit", "inherit"],
    shell: true,
  });
  if (r.status !== 0) console.warn("License step exit code:", r.status);
}

async function main() {
  mkdirSync(SDK_ROOT, { recursive: true });

  const sdkmanager = join(SDK_ROOT, "cmdline-tools", "latest", "bin", "sdkmanager.bat");
  if (!existsSync(sdkmanager)) {
    if (existsSync(join(SDK_ROOT, "cmdline-tools"))) {
      rmSync(join(SDK_ROOT, "cmdline-tools"), { recursive: true, force: true });
    }
    console.log("Downloading Android command-line tools (~150MB)...");
    await download(CMDLINE_URL, ZIP_PATH);
    const tmp = join(SDK_ROOT, "_extract");
    if (existsSync(tmp)) rmSync(tmp, { recursive: true, force: true });
    mkdirSync(tmp, { recursive: true });
    run(
      `powershell -NoProfile -Command "Expand-Archive -LiteralPath '${ZIP_PATH}' -DestinationPath '${tmp}' -Force"`
    );
    const inner = join(tmp, "cmdline-tools");
    if (!existsSync(inner)) throw new Error("Unexpected zip layout — missing cmdline-tools folder");
    const dest = join(SDK_ROOT, "cmdline-tools", "latest");
    mkdirSync(join(SDK_ROOT, "cmdline-tools"), { recursive: true });
    cpSync(inner, dest, { recursive: true });
    rmSync(tmp, { recursive: true, force: true });
    rmSync(ZIP_PATH, { force: true });
    if (!existsSync(sdkmanager)) throw new Error("sdkmanager.bat not found after extract: " + sdkmanager);
  }

  writeFileSync(LOCAL_PROPS, `sdk.dir=${SDK_ROOT.replace(/\\/g, "\\\\")}\n`, "utf8");

  console.log("Accepting SDK licenses...");
  acceptLicenses(sdkmanager);

  console.log("Installing SDK packages (may take several minutes)...");
  run(`"${sdkmanager}" --sdk_root="${SDK_ROOT}" "platform-tools" "platforms;android-35" "build-tools;35.0.0"`);

  console.log("Android SDK ready:", SDK_ROOT);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
