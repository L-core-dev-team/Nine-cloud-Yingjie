import test from "node:test";
import assert from "node:assert/strict";
import { once } from "node:events";
import { request } from "node:http";
import { createHash } from "node:crypto";
import { mkdtempSync, mkdirSync, cpSync, readFileSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { resolve } from "node:path";
import { createVisualServer, visualFiles } from "../host.mjs";
import candidate from "../candidate.json" with { type: "json" };
import { snapshot, saveA, execution } from "./fixtures.mjs";

const upstream = process.env.R03_UPSTREAM_CHECKOUT, build = process.env.R04_RENDERER_BUILD;
if (!build) throw Error("R04_RENDERER_BUILD must identify the actually built upstream renderer");
const sha = bytes => createHash("sha256").update(bytes).digest("hex");

test("actual local HTTP serves only 25 hashed reviewed assets and the checked renderer build", async t => {
  const assets = visualFiles(upstream, build); assert.equal(assets.mediaFiles, 25);
  const server = createVisualServer(async () => snapshot(), assets, execution);
  server.listen(0, "127.0.0.1"); await once(server, "listening");
  t.after(() => { server.closeAllConnections(); server.close(); });
  const origin = "http://127.0.0.1:" + server.address().port;
  const health = await (await fetch(origin + "/health")).json();
  assert.equal(health.mode, "authoritative-visual-r04"); assert.equal(health.build.mediaFiles, 25);
  for (const state of ["", "-cleared"]) {
    const path = "/tianguang/loc_wangqitai" + state + "/detail.webp";
    const reply = await fetch(origin + path); assert.equal(reply.status, 200);
    assert.equal(sha(Buffer.from(await reply.arrayBuffer())), sha(assets.files.get(path).bytes));
    assert.equal(reply.headers.get("content-type"), "image/webp");
  }
  for (const path of ["/tianguang/loc_wangqitai/wide.webp", "/tianguang/loc_luhuadu/detail.webp",
    "/tianguang/loc_wangqitai/wide.flock.webp", "/tianguang/loc_wangqitai/detail.webp?debug=1",
    "/render/build.json", "/art/tianguang/manifest.json", "/companion-r03/adapter.mjs"])
    assert.equal((await fetch(origin + path)).status, 404, path);
  const renderer = await fetch(origin + "/render/renderer.mjs"); assert.equal(renderer.status, 200);
  assert.equal(sha(Buffer.from(await renderer.arrayBuffer())), sha(assets.files.get("/render/renderer.mjs").bytes));
});

test("actual host rejects foreign origins, writes, and forwarding paths without invoking reader", async t => {
  let reads = 0;
  const assets = visualFiles(upstream, build), server = createVisualServer(async () => { reads++; return snapshot(); }, assets, execution);
  server.listen(0, "127.0.0.1"); await once(server, "listening");
  t.after(() => { server.closeAllConnections(); server.close(); });
  const origin = "http://127.0.0.1:" + server.address().port, route = origin + "/api/companion/" + saveA;
  assert.equal((await fetch(route, { method: "POST" })).status, 405);
  assert.equal((await fetch(route, { headers: { Origin: "https://elsewhere.invalid" } })).status, 403);
  // Fetch normalizes Host; node:http is needed to send this actual wire negative.
  const foreignHost = await new Promise((resolve, reject) => {
    const req = request(route, { headers: { Host: "elsewhere.invalid" } }, res => {
      res.resume(); res.once("end", () => resolve(res.statusCode));
    }); req.once("error", reject); req.end();
  });
  assert.equal(foreignHost, 403);
  assert.equal((await fetch(route + "?upstream=https://elsewhere.invalid")).status, 404);
  assert.equal(reads, 0);
  assert.equal((await fetch(route)).status, 200); assert.equal(reads, 1);
});

test("changed renderer bytes and wrong build source binding are rejected before HTTP startup", () => {
  const temporary = mkdtempSync(resolve(tmpdir(), "r04-build-boundary-"));
  try {
    cpSync(build, temporary, { recursive: true });
    const path = resolve(temporary, "renderer.mjs"), original = readFileSync(path);
    writeFileSync(path, Buffer.concat([original, Buffer.from("\n// mutation\n")]));
    assert.throws(() => visualFiles(upstream, temporary), /ASSET_DIGEST_MISMATCH/);
    writeFileSync(path, original);
    const metadata = JSON.parse(readFileSync(resolve(temporary, "build.json")));
    metadata.upstream.tree = "0".repeat(40); writeFileSync(resolve(temporary, "build.json"), JSON.stringify(metadata));
    assert.throws(() => visualFiles(upstream, temporary), /BUILD_SOURCE_MISMATCH/);
  } finally { rmSync(temporary, { recursive: true, force: true }); }
});

test("an actual changed selected image is rejected against the pinned upstream media manifest", () => {
  const temporary = mkdtempSync(resolve(tmpdir(), "r04-media-boundary-"));
  try {
    const root = resolve(temporary, "art/tianguang"); mkdirSync(root, { recursive: true });
    cpSync(resolve(upstream, "art/tianguang/manifest.json"), resolve(root, "manifest.json"));
    for (const state of ["loc_wangqitai", "loc_wangqitai-cleared"])
      cpSync(resolve(upstream, "art/tianguang/runtime", state), resolve(root, "runtime", state), { recursive: true });
    const target = resolve(root, "runtime/loc_wangqitai/detail.webp"), bytes = readFileSync(target);
    bytes[bytes.length - 1] ^= 1; writeFileSync(target, bytes);
    assert.throws(() => visualFiles(temporary, build), /ASSET_DIGEST_MISMATCH/);
  } finally { rmSync(temporary, { recursive: true, force: true }); }
});
