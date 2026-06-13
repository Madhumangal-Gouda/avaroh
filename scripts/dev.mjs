import { spawn } from "child_process";
import { rmSync, existsSync } from "fs";
import { join } from "path";

process.env.NEXT_TELEMETRY_DISABLED = "1";

const clean = process.argv.includes("--clean");

if (clean) {
  const nextDir = join(process.cwd(), ".next");
  if (existsSync(nextDir)) {
    try {
      rmSync(nextDir, { recursive: true, force: true });
      console.log("Cleared .next cache");
    } catch {
      console.warn("Warning: .next folder locked. Stop other 'npm run dev' windows, then retry.");
      process.exit(1);
    }
  }
}

const child = spawn("npx", ["next", "dev"], {
  stdio: "inherit",
  shell: true,
  env: process.env,
});

child.on("exit", (code) => process.exit(code ?? 0));
