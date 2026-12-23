import { writeFileSync, readFileSync } from "fs";
import { execSync } from "child_process";
import path from "path";

// const pkg = JSON.parse(readFileSync("package.json", "utf-8"));

// const buildInfo = {
//   version: pkg.version,
//   buildDate: new Date().toISOString(),
//   commitHash: execSync("git rev-parse HEAD").toString().trim(),
//   branch: execSync("git rev-parse --abbrev-ref HEAD").toString().trim(),
// };

// const outputPath = path.resolve(__dirname, "../src/build-info.ts");
// writeFileSync(outputPath, `export const buildInfo = ${JSON.stringify(buildInfo, null, 2)};\n`);

console.log("✅ Build info generated:");
//console.log(buildInfo);
