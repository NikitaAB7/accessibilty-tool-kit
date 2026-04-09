import esbuild from "esbuild";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const workspaceRoot = path.resolve(__dirname, "..");
const entryPoint = path.join(workspaceRoot, "src", "iife.js");
const outFile = path.join(workspaceRoot, "dist", "accessibility.min.js");

const isWatch = process.argv.includes("--watch");

const buildOptions = {
  entryPoints: [entryPoint],
  outfile: outFile,
  bundle: true,
  minify: true,
  sourcemap: true,
  format: "iife",
  globalName: "AccessibilityKit",
  target: ["es2018"],
  legalComments: "none",
};

if (isWatch) {
  const ctx = await esbuild.context(buildOptions);
  await ctx.watch();
  // eslint-disable-next-line no-console
  console.log("Watching… built", path.relative(workspaceRoot, outFile));
} else {
  await esbuild.build(buildOptions);
  // eslint-disable-next-line no-console
  console.log("Built", path.relative(workspaceRoot, outFile));
}
