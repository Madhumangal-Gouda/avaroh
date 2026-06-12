import { rmSync, existsSync } from "fs";
import { join } from "path";

const nextDir = join(process.cwd(), ".next");

if (existsSync(nextDir)) {
  try {
    rmSync(nextDir, { recursive: true, force: true });
    console.log("Removed .next cache");
  } catch (err) {
    console.warn("Could not remove .next — close other dev servers and retry.");
    console.warn(err.message);
    process.exit(1);
  }
} else {
  console.log(".next already clean");
}
