import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, readdirSync, writeFileSync, realpathSync } from "node:fs";
import { createRequire } from "node:module";
import { basename, dirname, isAbsolute, resolve, relative, sep } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import candidate from "./candidate.json" with { type: "json" };
import { loadUpstream } from "../companion-r03/adapter.mjs";

export const hash = bytes => createHash("sha256").update(bytes).digest("hex");
export async function inspectVisualUpstream(directory) {
  const root = realpathSync(directory), upstream = await loadUpstream(root);
  const sources = candidate.upstreamSources.map(path => [path, hash(readFileSync(resolve(root, path)))]);
  const sourceDigest = "sha256:" + hash(JSON.stringify(sources));
  const mediaManifestSha256 = hash(readFileSync(resolve(root, "art/tianguang/manifest.json")));
  if (upstream.execution.tree !== candidate.upstreamTree || sourceDigest !== candidate.upstreamSourceDigest ||
    mediaManifestSha256 !== candidate.mediaManifestSha256) throw Error("VISUAL_SOURCE_MISMATCH");
  return { root, ...upstream, visualExecution: { ...upstream.execution, sourceDigest, mediaManifestSha256,
    candidate: candidate.id } };
}

function files(directory) {
  return readdirSync(directory, { recursive: true, withFileTypes: true }).filter(e => e.isFile())
    .map(e => relative(directory, resolve(e.parentPath, e.name))).sort();
}

export function resolveBuildOutput(upstreamRoot, destination) {
  // Resolve the real existing parent before creating the new directory. A name
  // beginning '..' is not a parent segment; a symlink is not an outside parent.
  const root = realpathSync(upstreamRoot), requested = resolve(destination);
  const output = resolve(realpathSync(dirname(requested)), basename(requested));
  const rel = relative(root, output);
  if (!(rel === ".." || rel.startsWith(".." + sep) || isAbsolute(rel)))
    throw Error("BUILD_OUTSIDE_UPSTREAM_REQUIRED");
  return output;
}

export async function buildRenderer(directory, destination) {
  const inspected = await inspectVisualUpstream(directory), output = resolveBuildOutput(inspected.root, destination);
  // mkdir is exclusive: an earlier build is never overwritten.
  mkdirSync(output);
  const require = createRequire(resolve(inspected.root, "apps/web/package.json"));
  const viteEntry = require.resolve("vite");
  const { build } = await import(pathToFileURL(viteEntry));
  await build({ configFile: false, root: dirname(fileURLToPath(import.meta.url)), publicDir: false,
    logLevel: "warn", resolve: { alias: { "@r04/upstream-renderer": resolve(inspected.root, "apps/web/src/tianguang/renderer.ts") } },
    build: { outDir: output, emptyOutDir: false, target: "es2022", minify: false,
      lib: { entry: fileURLToPath(new URL("./renderer-entry.mjs", import.meta.url)), formats: ["es"], fileName: "renderer" },
      rollupOptions: { output: { entryFileNames: "renderer.mjs", chunkFileNames: "[name]-[hash].mjs" } } },
  });
  const buildFiles = files(output).map(path => { const bytes = readFileSync(resolve(output, path));
    return { path, bytes: bytes.length, sha256: hash(bytes) }; });
  const result = { version: 1, candidate: candidate.id, upstream: inspected.visualExecution,
    tool: { viteEntry: relative(inspected.root, viteEntry), node: process.version,
      viteVersion: require("vite/package.json").version }, files: buildFiles };
  writeFileSync(resolve(output, "build.json"), JSON.stringify(result, null, 2) + "\n");
  return result;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  if (process.argv.length !== 4) throw Error("Usage: NODE_ENV=test node build.mjs <pinned-main> <new-output-directory>");
  console.log(JSON.stringify(await buildRenderer(process.argv[2], process.argv[3]), null, 2));
}
