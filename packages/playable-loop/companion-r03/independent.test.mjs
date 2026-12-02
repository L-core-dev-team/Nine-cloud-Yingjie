import test from "node:test";
import assert from "node:assert/strict";
import { request } from "node:http";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { candidate, createReader } from "./adapter.mjs";
import { createViewSession } from "./client.mjs";
import { createCompanionServer } from "./host.mjs";

// Independent COMPONENT adversaries. The injected transport carries synthetic
// authenticated-public-contract fixtures, never a playable-world claim. The
// actual main readView, actual adapter, client and local HTTP server execute.
// This bypasses no production host pin: createReader is explicitly injected;
// the command-line loadUpstream/manifest gate is not exercised by these tests.
if (!process.env.R03_UPSTREAM_CHECKOUT) throw Error("Set R03_UPSTREAM_CHECKOUT to the source checkout under review");
const { readView } = await import(pathToFileURL(resolve(process.env.R03_UPSTREAM_CHECKOUT,
  "apps/web/src/tianguang/director.ts")).href);
const saveA = "game-" + "7".repeat(64), saveB = "game-" + "8".repeat(64);
const cookieA = "jx_session=independent-fixture-account-a";
const cookieB = "jx_session=independent-fixture-account-b";
const execution = { head: "a".repeat(40), tree: "b".repeat(40), sourceDigest: "sha256:" + "c".repeat(64) };
const scopeFor = saveId => ({ saveId, ruleVersion: candidate.ruleVersion, canonVersion: candidate.canonVersion,
  canonArtifactHash: candidate.canonArtifactHash });
const json = body => new Response(JSON.stringify(body), { headers: { "Content-Type": "application/json" } });
const deferred = () => {
  let resolve;
  const promise = new Promise(r => { resolve = r; });
  return { promise, resolve };
};

function publicView(revision, { saveId = saveA, cleared = false } = {}) {
  const identity = scopeFor(saveId);
  const knownFacts = [{ id: "clue_ferry_stuck", label: "曾观察到渡船受阻" }];
  const visibleObjects = [{ id: "obj_ferry", label: "渡船" }];
  return { ...identity, schemaVersion: 1, revision, branchId: "root", gameMinute: revision,
    place: { id: "loc_luhuadu", label: "芦花渡" }, knownFacts, currentFacts: cleared ? [] : knownFacts,
    presentNpcs: [], visibleObjects, factExcerpts: {}, sceneSpec: {
      schemaVersion: 0, clearance: cleared,
      stand: { ...identity, branchId: "root", placeId: "loc_luhuadu", sublocationId: null, revision, gameMinute: revision },
      time: { clock: "辰初" }, light: {}, fallback: { altText: "渡口公开视图" }, visibleObjects,
      cameraFamilies: [{ id: "wide" }], anchors: cleared ? [] : [{ kind: "fact", id: "fact:clue_ferry_stuck",
        factId: "clue_ferry_stuck", objectId: "obj_ferry", label: "曾观察到渡船受阻" }],
    } };
}
function item(revision, text = "原正文 R" + revision, saveId = saveA) {
  return { receipt: { saveId, branchId: "root", rulesVersion: candidate.ruleVersion,
    resultingRevision: revision, idempotencyKey: "independent-turn-" + revision,
    decision: { status: "accepted" } }, text, source: "deterministic" };
}
const archive = (...items) => ({ items, nextBefore: null });
function makeReader(fetchImpl) {
  return createReader({ readView, execution, fetchImpl, sessionKey: Buffer.alloc(32, 17) });
}
async function snapshot(revision, { saveId = saveA, cookie = cookieA, cleared = false,
  items = [item(revision, undefined, saveId)] } = {}) {
  return makeReader(async url => json(url.endsWith("/view")
    ? publicView(revision, { saveId, cleared }) : archive(...items)))(saveId, cookie);
}

test("I1 earlier-issued request may read a newer authority revision after the later request completes", async () => {
  const viewA = deferred(), enteredA = deferred();
  let views = 0;
  const read = makeReader(async url => {
    if (url.endsWith("/view")) {
      if (++views === 1) { enteredA.resolve(); return viewA.promise; }
      return json(publicView(4));
    }
    return json(archive(item(Number(new URL(url).searchParams.get("before")))));
  });
  const session = createViewSession(), ticketA = session.begin(saveA);
  const pendingA = read(saveA, cookieA); await enteredA.promise;
  const middleFailure = session.begin(saveA);
  const ticketB = session.begin(saveA), responseB = await read(saveA, cookieA);
  assert.equal(responseB.revision, 4);
  assert.equal(session.accept(ticketB, responseB), true);
  // A's DB-read-equivalent point occurs after B, despite its older issue ticket.
  viewA.resolve(json(publicView(5)));
  const responseA = await pendingA;
  assert.equal(responseA.scope, responseB.scope);
  assert.equal(responseA.revision, 5);
  assert.equal(session.accept(ticketA, responseA), true,
    "same authenticated scope must compare authority revisions rather than discard a newer snapshot solely by issue order");
  assert.equal(session.current.revision, 5);
  assert.equal(session.fail(middleFailure), false,
    "accepting a newer revision on an older ticket cannot lower the request failure watermark");
  assert.equal(session.current.revision, 5);
});

test("I2 earlier-issued same-revision response can enrich null prose after publication without a new turn", async () => {
  const storyA = deferred(), enteredStoryA = deferred();
  let stories = 0;
  const read = makeReader(async url => {
    if (url.endsWith("/view")) return json(publicView(4));
    if (++stories === 1) { enteredStoryA.resolve(); return storyA.promise; }
    return json(archive(item(4, null)));
  });
  const session = createViewSession(), ticketA = session.begin(saveA);
  const pendingA = read(saveA, cookieA); await enteredStoryA.promise;
  const ticketB = session.begin(saveA), responseB = await read(saveA, cookieA);
  session.accept(ticketB, responseB);
  assert.equal(session.entry(4).text, null);
  storyA.resolve(json(archive(item(4, "本回合迟到但已保存的原正文"))));
  const responseA = await pendingA;
  assert.equal(responseA.revision, responseB.revision);
  assert.equal(responseA.scope, responseB.scope);
  assert.equal(session.accept(ticketA, responseA), true,
    "immutable null-to-text publication is new information even when the request was issued earlier");
  assert.equal(session.entry(4).text, "本回合迟到但已保存的原正文");
  assert.equal(session.current.revision, 4);
  assert.ok(session.entry(4).capture);
});

test("I3 relaxing issue-order for one scope must not revive an invalidated session or another save", async () => {
  const a1 = await snapshot(1), a9 = await snapshot(9), b1 = await snapshot(1, { cookie: cookieB });
  const session = createViewSession(); session.accept(session.begin(saveA), a1);
  const beforeDenied = session.begin(saveA);
  const denied = session.begin(saveA), laterIssuedBeforeDenialArrives = session.begin(saveA);
  assert.equal(session.fail(denied), true);
  assert.equal(session.accept(beforeDenied, a9), false, "a successful old request cannot undo a later authentication/read failure");
  assert.equal(session.accept(laterIssuedBeforeDenialArrives, a9), false,
    "an observed failure invalidates all in-flight reads from that session generation");
  assert.equal(session.current, null);
  session.accept(session.begin(saveA), a1);
  const beforeAccountChange = session.begin(saveA);
  session.accept(session.begin(saveA), b1);
  assert.equal(session.accept(beforeAccountChange, a9), false, "old authenticated scope cannot return at a higher revision");
  assert.equal(session.accept(session.begin(saveA), a9), false, "retired scope remains invalid even on a later issue ticket");
  const oldSaveTicket = session.begin(saveA);
  session.accept(session.begin(saveB), await snapshot(1, { saveId: saveB, cookie: cookieB }));
  assert.equal(session.accept(oldSaveTicket, b1), false);
  assert.equal(session.current.saveId, saveB);
  assert.equal(session.current.revision, 1);
});

test("I4 current progress keeps captured history distinct from archive-only text and immutable original prose", async () => {
  const session = createViewSession();
  session.accept(session.begin(saveA), await snapshot(1)); session.select(1);
  const oldR2Ticket = session.begin(saveA), delayedR2 = await snapshot(2);
  const current = await snapshot(4, { cleared: true, items: [item(4), item(2, "只有档案正文的 R2"), item(1)] });
  session.accept(session.begin(saveA), current);
  assert.equal(session.selected, 1);
  assert.equal(session.entry(1).capture.view.spec.clearance, false);
  assert.equal(session.current.view.spec.clearance, true);
  assert.equal(session.entry(2).capture, null);
  assert.equal(session.accept(oldR2Ticket, delayedR2), false);
  assert.equal(session.entry(2).capture, null, "a late old current-view reply must not synthesize a historical capture");
  session.select(2);
  assert.equal(session.entry(2).text, "只有档案正文的 R2");
  assert.equal(session.selected, 2);
  const conflicting = await snapshot(4, { cleared: true, items: [item(4), item(2, "改写的 R2"), item(1)] });
  assert.throws(() => session.accept(session.begin(saveA), conflicting), /HISTORY_RECEIPT_CONFLICT/);
  assert.equal(session.entry(2).text, "只有档案正文的 R2");
  assert.equal(session.selected, 2);
});

function httpRead(port, path, headers = {}) {
  return new Promise((resolve, reject) => {
    const req = request({ hostname: "127.0.0.1", port, method: "GET", path, headers }, res => {
      let text = ""; res.setEncoding("utf8"); res.on("data", part => { text += part; });
      res.on("end", () => resolve({ status: res.statusCode, body: text, headers: res.headers }));
    });
    req.once("error", reject); req.end();
  });
}

test("I5 actual loopback proxy binds both reads to one captured cookie and rejects mixed public scopes before delivery", async t => {
  const upstreamCalls = [], heldView = deferred(), enteredView = deferred();
  let hold = true, mismatch = false;
  const read = makeReader(async (url, options) => {
    upstreamCalls.push({ url, cookie: options.headers.Cookie, method: options.method, redirect: options.redirect });
    if (url.endsWith("/view")) {
      if (hold) { hold = false; enteredView.resolve(); return heldView.promise; }
      const body = publicView(3); if (mismatch) body.sceneSpec.stand.saveId = saveB;
      return json(body);
    }
    return json(archive(item(3)));
  });
  const server = createCompanionServer(read);
  await new Promise(resolve => server.listen(0, "127.0.0.1", resolve));
  t.after(() => new Promise(resolve => { server.closeIdleConnections(); server.close(resolve); }));
  const port = server.address().port, path = "/api/companion/" + saveA;
  const pendingA = httpRead(port, path, { Cookie: "unrelated=ignore; " + cookieA });
  await enteredView.promise;
  const b = await httpRead(port, path, { Cookie: cookieB });
  assert.equal(b.status, 200);
  heldView.resolve(json(publicView(3)));
  const a = await pendingA;
  assert.equal(a.status, 200);
  assert.notEqual(JSON.parse(a.body).scope, JSON.parse(b.body).scope);
  assert.ok(!a.body.includes(cookieA) && !b.body.includes(cookieB));
  assert.deepEqual(upstreamCalls.map(c => c.cookie), [cookieA, cookieB, cookieB, cookieA]);
  assert.ok(upstreamCalls.every(c => c.method === "GET" && c.redirect === "error" &&
    c.url.startsWith(candidate.upstreamOrigin + "/api/games/" + saveA + "/")));
  const count = upstreamCalls.length;
  assert.equal((await httpRead(port, path + "?url=http://example.invalid", { Cookie: cookieA })).status, 404);
  assert.equal((await httpRead(port, path, { Cookie: cookieA, Host: "localhost:" + port })).status, 403);
  assert.equal((await httpRead(port, path, { Cookie: cookieA, Origin: candidate.upstreamUiOrigin })).status, 403);
  assert.equal((await httpRead(port, path, { Cookie: cookieA + "; " + cookieB })).status, 401);
  assert.equal(upstreamCalls.length, count, "invalid destinations, origins and ambiguous credentials cannot reach upstream");
  mismatch = true;
  const mixed = await httpRead(port, path, { Cookie: cookieA });
  assert.equal(mixed.status, 409); assert.match(mixed.body, /UPSTREAM_VIEW_MISMATCH/);
  assert.equal(upstreamCalls.length, count + 1, "a mixed inner scope is rejected before /story or any public-view delivery");
  assert.equal(mixed.headers["cache-control"], "no-store");
});
