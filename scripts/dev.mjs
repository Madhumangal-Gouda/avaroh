import { spawn } from "child_process";
import { rmSync, existsSync } from "fs";
import { join } from "path";

process.env.NEXT_TELEMETRY_DISABLED = "1";

const nextDir = join(process.cwd(), ".next");

// Clear stale cache if trace file is locked from a crashed dev server
if (existsSync(nextDir)) {
  try {
    rmSync(nextDir, { recursive: true, force: true });
    console.log("Cleared .next cache before starting dev server");
  } catch {
    console.warn("Warning: .next folder locked. Stop other 'npm run dev' windows, then retry.");
  }
}

const child = spawn("npx", ["next", "dev"], {
  stdio: "inherit",
  shell: true,
  env: process.env,
});

child.on("exit", (code) => process.exit(code ?? 0));
