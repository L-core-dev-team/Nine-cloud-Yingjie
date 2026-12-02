import { createServer } from "node:http";
import { readFileSync, realpathSync } from "node:fs";
import { extname, resolve, sep } from "node:path";
import { pathToFileURL } from "node:url";
import candidate from "./candidate.json" with { type: "json" };
import { createReader, ReadFailure } from "../companion-r03/adapter.mjs";
import { hash, inspectVisualUpstream } from "./build.mjs";
import { validatePublicView } from "./policy.mjs";

const types = { ".webp": "image/webp", ".png": "image/png", ".mjs": "text/javascript", ".json": "application/json" };
const scripts = {
  "/": ["./page.html", "text/html"],
  "/style.css": ["../style.css", "text/css"],
  "/visual.css": ["./page.css", "text/css"],
  "/companion-r04/client.mjs": ["./client.mjs", "text/javascript"],
  "/companion-r04/policy.mjs": ["./policy.mjs", "text/javascript"],
  "/companion-r04/visual-controller.mjs": ["./visual-controller.mjs", "text/javascript"],
  "/companion-r04/candidate.json": ["./candidate.json", "application/json"],
  "/companion-r03/client.mjs": ["../companion-r03/client.mjs", "text/javascript"],
};
const platePath = /^loc_wangqitai(?:-cleared)?\/detail(?:\.webp|\.normal\.png|\.albedo\.webp|\.depth\.png|\.mask\.png|\.light-(?:0300|0350|0570|0840|1010|1055|1170)\.webp)$/;

/** Load exact, hashed public candidate assets; no private files or caller paths. */
export function visualFiles(upstreamRoot, buildDirectory) {
  const mediaRoot = realpathSync(resolve(upstreamRoot, "art/tianguang/runtime"));
  const manifestBytes = readFileSync(resolve(upstreamRoot, "art/tianguang/manifest.json"));
  if (hash(manifestBytes) !== candidate.mediaManifestSha256) throw Error("MEDIA_MANIFEST_MISMATCH");
  const files = new Map();
  const readBound = (directory, file) => {
    const path = realpathSync(resolve(directory, file.path));
    if (!path.startsWith(directory + sep)) throw Error("ASSET_PATH_MISMATCH");
    const bytes = readFileSync(path);
    if (bytes.length !== file.bytes || hash(bytes) !== file.sha256) throw Error("ASSET_DIGEST_MISMATCH");
    return bytes;
  };
  for (const file of JSON.parse(manifestBytes).files) {
    if (!platePath.test(file.path) && file.path !== "loc_wangqitai/detail.flock.webp") continue;
    const key = "/tianguang/" + file.path;
    if (files.has(key)) throw Error("DUPLICATE_ASSET");
    files.set(key, { bytes: readBound(mediaRoot, file), type: types[extname(file.path)] });
  }
  if (files.size !== 25) throw Error("VISUAL_ASSET_SET_INCOMPLETE");
  const buildRoot = realpathSync(buildDirectory), metadata = JSON.parse(readFileSync(resolve(buildRoot, "build.json")));
  if (metadata.version !== 1 || metadata.candidate !== candidate.id || metadata.upstream?.tree !== candidate.upstreamTree ||
    metadata.upstream?.sourceDigest !== candidate.upstreamSourceDigest ||
    metadata.upstream?.mediaManifestSha256 !== candidate.mediaManifestSha256 || !Array.isArray(metadata.files))
    throw Error("BUILD_SOURCE_MISMATCH");
  for (const file of metadata.files) {
    if (!/^[A-Za-z0-9_-]+\.mjs$/.test(file.path) || files.has("/render/" + file.path)) throw Error("BUILD_PATH_MISMATCH");
    files.set("/render/" + file.path, { bytes: readBound(buildRoot, file), type: "text/javascript" });
  }
  if (!files.has("/render/renderer.mjs")) throw Error("RENDERER_BUILD_MISSING");
  return { files, metadata, mediaFiles: 25 };
}

export function createVisualServer(readSnapshot, assets, execution) {
  const server = createServer(async (req, res) => {
    const reply = (status, value, type = "application/json") => {
      res.writeHead(status, { "Content-Type": type + (type.startsWith("image/") ? "" : "; charset=utf-8"),
        "Cache-Control": "no-store", "Referrer-Policy": "no-referrer", "X-Content-Type-Options": "nosniff",
        "Content-Security-Policy": "default-src 'self'; object-src 'none'; frame-ancestors 'none'; base-uri 'none'; form-action 'self'" });
      res.end(Buffer.isBuffer(value) || typeof value === "string" ? value : JSON.stringify(value));
    };
    try {
      const host = "127.0.0.1:" + server.address().port;
      if (req.headers.host !== host || (req.headers.origin !== undefined && req.headers.origin !== "http://" + host) ||
        req.headers["sec-fetch-site"] === "cross-site") throw new ReadFailure(403, "LOCAL_ORIGIN_REQUIRED");
      if (req.method !== "GET") throw new ReadFailure(405, "READ_ONLY");
      if (req.url === "/health") return reply(200, { status: candidate.status, mode: "authoritative-visual-r04", candidate: candidate.id, execution,
        build: { files: assets.metadata?.files, mediaFiles: assets.mediaFiles } });
      const route = /^\/\?saveId=game-[a-f0-9]{64}$/.test(req.url) ? "/" : req.url;
      if (Object.hasOwn(scripts, route)) { const [path, type] = scripts[route];
        return reply(200, readFileSync(new URL(path, import.meta.url)), type); }
      if (assets.files.has(route)) { const { bytes, type } = assets.files.get(route); return reply(200, bytes, type); }
      const match = /^\/api\/companion\/(game-[a-f0-9]{64})$/.exec(req.url);
      if (!match) throw new ReadFailure(404, "NOT_FOUND");
      const snapshot = await readSnapshot(match[1], req.headers.cookie);
      return reply(200, { ...snapshot, visualCandidate: candidate.id, visualExecution: execution });
    } catch (error) { reply(error instanceof ReadFailure ? error.status : 502, {
      error: error instanceof ReadFailure ? error.message : "UPSTREAM_UNAVAILABLE",
    }); }
  });
  return server;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  if (process.argv.length !== 4) throw Error("Usage: NODE_ENV=test node host.mjs <pinned-main> <renderer-build>");
  const upstream = await inspectVisualUpstream(process.argv[2]);
  const assets = visualFiles(upstream.root, process.argv[3]);
  const server = createVisualServer(createReader({ ...upstream, validatePublicView }), assets, upstream.visualExecution);
  await new Promise((ok, fail) => { server.once("error", fail); server.listen(candidate.port, "127.0.0.1", ok); });
  console.log(JSON.stringify({ event: "visual-companion-listening", port: candidate.port, ...upstream.visualExecution }));
  const close = () => { server.closeIdleConnections(); server.close(() => process.exit(0)); };
  process.once("SIGINT", close); process.once("SIGTERM", close);
}
