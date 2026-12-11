import { spawnSync } from "node:child_process";
import { readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";

const directory = new URL("./unit/", import.meta.url);
const tests = readdirSync(directory)
  .filter((file) => file.endsWith(".test.ts"))
  .sort()
  .map((file) => fileURLToPath(new URL(file, directory)));

if (tests.length === 0) throw new Error("No unit tests found");

const result = spawnSync(process.execPath, ["--import", "tsx", "--test", ...tests], {
  stdio: "inherit",
});
if (result.error) throw result.error;
process.exitCode = result.status ?? 1;
