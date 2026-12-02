import test from "node:test";
import assert from "node:assert/strict";
import { candidate, checkLocalSettings, createReader, isSaveId, sessionCookie } from "../adapter.mjs";
import { execution, jsonResponse, rawStory, rawView, readView, saveA, saveB } from "./fixtures.mjs";

const inertCookie = "jx_session=" + ["inert", "local", "test", "session"].join("-");
function readerWith(view = rawView(), story = rawStory()) {
  const calls = [];
  const reader = createReader({ readView, execution, fetchImpl: async (url, options) => {
    calls.push({ url, options }); return jsonResponse(url.includes("/view") ? view : story);
  } });
  return { reader, calls };
}

test("accepts actual authority save IDs and confines forwarding to two read-only endpoints", async () => {
  assert.equal(isSaveId(saveA), true);
  for (const invalid of ["00000000-0000-4000-8000-000000000000", saveA + "/view", "https://example.invalid", "game-" + "A".repeat(64)])
    assert.equal(isSaveId(invalid), false);
  const { reader, calls } = readerWith();
  const result = await reader(saveA, "other=value; " + inertCookie);
  assert.equal(result.view.currentFacts[0].id, "clue_ferry_stuck");
  assert.deepEqual(calls.map(call => call.url), [candidate.upstreamOrigin + "/api/games/" + saveA + "/view",
    candidate.upstreamOrigin + "/api/games/" + saveA + "/story?before=1"]);
  for (const { options } of calls) {
    assert.equal(options.method, "GET"); assert.equal(options.redirect, "error");
    assert.deepEqual(options.headers, { Cookie: inertCookie, Accept: "application/json" });
  }
  assert.ok(!JSON.stringify(result).includes(inertCookie));
});

test("rejects non-loopback settings and does not accept a second endpoint configuration", () => {
  checkLocalSettings();
  for (const patch of [{ upstreamOrigin: "https://example.invalid" }, { upstreamOrigin: "http://localhost:18745" },
    { upstreamOrigin: "http://127.0.0.1:80" }, { port: 8080 }])
    assert.throws(() => checkLocalSettings({ ...candidate, ...patch }), /CANDIDATE_ENDPOINT_MISMATCH/);
});

test("rejects missing or duplicate sessions before any upstream request", async () => {
  const { reader, calls } = readerWith();
  for (const cookie of [undefined, "other=value", inertCookie + "; " + inertCookie, "jx_session=bad\r\nheader"])
    await assert.rejects(reader(saveA, cookie), error => error.status === 401);
  assert.equal(calls.length, 0); assert.equal(sessionCookie(inertCookie), inertCookie);
});

test("same place and revision from another save or scope cannot pass the upstream reader", async () => {
  const edits = [v => { v.saveId = saveB; }, v => { v.sceneSpec.stand.saveId = saveB; },
    v => { v.ruleVersion = "other"; }, v => { v.sceneSpec.stand.canonArtifactHash = "sha256:" + "0".repeat(64); },
    v => { v.branchId = "other"; }, v => { v.sceneSpec.stand.revision++; }];
  for (const edit of edits) {
    const view = rawView(); edit(view); const { reader, calls } = readerWith(view);
    await assert.rejects(reader(saveA, inertCookie), /UPSTREAM_VIEW_MISMATCH/);
    assert.equal(calls.length, 1);
  }
});

test("preserves historical facts while displaying only current authorized anchors", async () => {
  const view = rawView(3); view.currentFacts = []; view.sceneSpec.anchors = []; view.sceneSpec.clearance = true;
  const result = await readerWith(view, rawStory(3)).reader(saveA, inertCookie);
  assert.equal(result.view.facts[0].id, "clue_ferry_stuck");
  assert.deepEqual(result.view.currentFacts, []); assert.deepEqual(result.view.spec.anchors, []);
  view.sceneSpec.anchors = rawView().sceneSpec.anchors;
  await assert.rejects(readerWith(view, rawStory(3)).reader(saveA, inertCookie), /UPSTREAM_VIEW_MISMATCH/);
});

test("rejects old, future, cross-save or ambiguous archive bindings without publishing a partial view", async () => {
  const edits = [s => { s.items[0].receipt.saveId = saveB; }, s => { s.items[0].receipt.resultingRevision = 2; },
    s => { s.items[0].receipt.rulesVersion = "legacy"; }, s => { s.items[0].receipt.branchId = "other"; },
    s => { s.items.push(structuredClone(s.items[0])); }];
  for (const edit of edits) {
    const story = rawStory(); edit(story);
    await assert.rejects(readerWith(rawView(), story).reader(saveA, inertCookie), /UPSTREAM_STORY_MISMATCH/);
  }
});

test("authorization failure after a successful view prevents all delivery", async () => {
  const reader = createReader({ readView, execution, fetchImpl: async url =>
    url.includes("/view") ? jsonResponse(rawView()) : jsonResponse({}, 401) });
  await assert.rejects(reader(saveA, inertCookie), error => error.status === 401);
});

test("scope is stable for the same session and changes across authenticated sessions", async () => {
  const { reader } = readerWith();
  const first = await reader(saveA, inertCookie), second = await reader(saveA, inertCookie);
  const changed = await reader(saveA, inertCookie + "-changed");
  assert.equal(first.scope, second.scope); assert.notEqual(first.scope, changed.scope);
});
