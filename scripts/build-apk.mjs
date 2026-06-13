/**
 * @deprecated Use publish Script/build-apk.mjs instead.
 */
import { spawnSync } from "child_process";
import { join } from "path";
import { fileURLToPath } from "url";

const script = join(fileURLToPath(new URL(".", import.meta.url)), "..", "publish Script", "build-apk.mjs");
const result = spawnSync(process.execPath, [script, ...process.argv.slice(2)], {
  stdio: "inherit",
  shell: false,
});
process.exit(result.status ?? 1);
