import test from "node:test";
import assert from "node:assert/strict";
import { request } from "node:http";
import { createCompanionServer } from "../host.mjs";
import { ReadFailure } from "../adapter.mjs";
import { saveA } from "./fixtures.mjs";

async function serve(t, reader) {
  const server = createCompanionServer(reader);
  await new Promise(resolve => server.listen(0, "127.0.0.1", resolve));
  t.after(() => new Promise(resolve => { server.closeIdleConnections(); server.close(resolve); }));
  return server.address().port;
}
function read(port, path, { method = "GET", headers = {} } = {}) {
  return new Promise((resolve, reject) => {
    const req = request({ hostname: "127.0.0.1", port, path, method, headers }, res => {
      let body = ""; res.setEncoding("utf8"); res.on("data", chunk => { body += chunk; });
      res.on("end", () => resolve({ status: res.statusCode, body, headers: res.headers }));
    }); req.once("error", reject); req.end();
  });
}

test("loopback host serves the candidate page and allows only its fixed read locator", async t => {
  const calls = [], port = await serve(t, async (...args) => { calls.push(args); return { public: true }; });
  assert.equal((await read(port, "/?saveId=" + saveA)).status, 200);
  assert.equal((await read(port, "/health")).status, 200);
  assert.equal((await read(port, "/api/companion/" + saveA)).status, 200);
  assert.equal(calls.length, 1); assert.equal(calls[0][0], saveA);
  for (const path of ["/act", "/api/companion/https://example.invalid", "/api/companion/" + saveA + "?url=http://example.invalid",
    "/api/companion/" + saveA + "/../view", "/../../private.json"])
    assert.equal((await read(port, path)).status, 404);
  assert.equal((await read(port, "/api/companion/" + saveA, { method: "POST" })).status, 405);
  assert.equal(calls.length, 1);
});

test("rejects foreign Host/Origin and cross-site reads before invoking upstream code", async t => {
  let calls = 0;
  const port = await serve(t, async () => { calls++; return {}; });
  for (const headers of [{ Host: "example.invalid" }, { Origin: "http://example.invalid" },
    { Origin: "http://127.0.0.1:15175" }, { "Sec-Fetch-Site": "cross-site" }])
    assert.equal((await read(port, "/api/companion/" + saveA, { headers })).status, 403);
  assert.equal(calls, 0);
});

test("denied and unexpected upstream errors expose no upstream bodies or headers", async t => {
  const inertMarker = ["local", "synthetic", "error", "detail"].join("-");
  const port = await serve(t, async () => { throw Error(inertMarker); });
  const result = await read(port, "/api/companion/" + saveA);
  assert.equal(result.status, 502); assert.ok(!result.body.includes(inertMarker));
  assert.equal(result.headers["cache-control"], "no-store");
  const deniedPort = await serve(t, async () => { throw new ReadFailure(401, "AUTH_REQUIRED"); });
  assert.equal((await read(deniedPort, "/api/companion/" + saveA)).status, 401);
});
