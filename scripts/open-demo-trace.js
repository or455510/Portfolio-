const { spawnSync } = require("child_process");
const fs = require("fs");
const path = require("path");

function findTrace(directory) {
  if (!fs.existsSync(directory)) return null;
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const absolutePath = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      const nested = findTrace(absolutePath);
      if (nested) return nested;
    } else if (entry.name === "trace.zip") {
      return absolutePath;
    }
  }
  return null;
}

const tracePath = findTrace(path.resolve("artifacts/playwright-results"));
if (!tracePath) {
  console.error("No demo trace found. Run `npm run demo:record` first.");
  process.exit(1);
}

const executable = process.platform === "win32" ? "npx.cmd" : "npx";
const result = spawnSync(executable, ["playwright", "show-trace", tracePath], {
  stdio: "inherit",
});

process.exit(result.status ?? 0);
