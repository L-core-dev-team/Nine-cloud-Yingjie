#!/usr/bin/env node
/**
 * Run only after the owner has built and started the pinned, isolated main API/UI
 * and companion. This script starts no host or database and never edits a save.
 * NODE_ENV=test node browser-journey.mjs /path/to/Nine-cloud-r03 /new/output/directory
 * Chromium configuration follows main tests/e2e/transcendence-r02.mjs:
 * PLAYWRIGHT_BROWSER_EXECUTABLE and optional PLAYWRIGHT_CHROMIUM_ARGS (JSON array).
 */
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { createRequire } from "node:module";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { candidate, loadUpstream } from "./adapter.mjs";

assert.equal(process.argv.length, 4, "EXPECTED_MAIN_ROOT_AND_NEW_OUTPUT_DIRECTORY");
const mainRoot = resolve(process.argv[2]), out = resolve(process.argv[3]);
const upstream = await loadUpstream(mainRoot);
const { chromium } = createRequire(join(mainRoot, "package.json"))("playwright");
await mkdir(dirname(out), { recursive: true });
await mkdir(out); // Never overwrite a previous red or green run.
const origin = "http://127.0.0.1:15175", companionOrigin = "http://127.0.0.1:15275";
const args = JSON.parse(process.env.PLAYWRIGHT_CHROMIUM_ARGS ?? "[]");
assert.ok(Array.isArray(args) && args.every(value => typeof value === "string"), "INVALID_CHROMIUM_ARGUMENTS");
const sha = value => createHash("sha256").update(value).digest("hex");
const checks = [], turns = [], screenshots = [], pageErrors = [], releasePending = [];
let phase = "launch", browser, context, mainPage, companionPage, game;
const report = { status: "RUNNING", startedAt: new Date().toISOString(), candidate: candidate.status,
  upstreamCheckout: upstream.execution, externalModel: "NOT_RUN", generatedImage: "NOT_RUN",
  providerBoundary: "The owned upstream harness must disable providers; this runner checks deterministic narration on every action.",
  levels: ["real main UI actions + authenticated HTTP + owner-provisioned PostgreSQL",
    "real companion browser consuming the same save", "one delayed, byte-identical real HTTP response"],
  checks, turns, screenshots, pageErrors };
report.companionSourceDigests = Object.fromEntries(await Promise.all([
  "adapter.mjs", "client.mjs", "host.mjs", "candidate.json", "browser-journey.mjs",
].map(async name => [name, sha(await readFile(new URL(name, import.meta.url)))])));

function requireCheck(ok, code) { if (!ok) throw new Error(code); }
function check(name, ok, detail = {}, level = "real UI + authenticated HTTP + PostgreSQL") {
  checks.push({ name, status: ok ? "PASS" : "FAIL", level, ...detail });
  requireCheck(ok, "JOURNEY_CHECK_FAILED"); console.log("PASS " + name);
}
function deferred() {
  let resolve, reject;
  const promise = new Promise((yes, no) => { resolve = yes; reject = no; });
  void promise.catch(() => {});
  return { promise, resolve, reject };
}
async function within(promise, code, timeout = 20_000) {
  let timer;
  try { return await Promise.race([promise, new Promise((_, reject) => { timer = setTimeout(() => reject(Error(code)), timeout); })]); }
  finally { clearTimeout(timer); }
}
async function get(path) {
  const response = await context.request.get(origin + path);
  requireCheck(response.ok(), "UPSTREAM_HTTP_READ_FAILED"); return response.json();
}
const observation = receipt => receipt.decision.events.find(event => event.type === "observe.result")?.payload.observation?.condition ?? null;
const projection = view => ({ saveId: view.saveId, revision: view.revision, placeId: view.place.id,
  currentFacts: view.currentFacts.map(fact => fact.id), knownFacts: view.knownFacts.map(fact => fact.id),
  anchors: view.sceneSpec.anchors.filter(anchor => anchor.kind === "fact").map(anchor => anchor.factId),
  clearance: view.sceneSpec.clearance, observation: view.currentObservation?.condition ?? null });

async function createGameThroughUi() {
  await mainPage.goto(origin + "/new?scene.tianguang=1");
  await mainPage.getByRole("button", { name: "下一步" }).click();
  await mainPage.getByRole("button", { name: "下一步" }).click();
  const creating = mainPage.waitForResponse(response => response.request().method() === "POST" &&
    new URL(response.url()).pathname === "/api/games");
  await mainPage.getByTestId("create-server-game").click();
  const response = await creating; requireCheck(response.ok(), "UI_CREATE_HTTP_FAILED");
  const created = await response.json();
  requireCheck(/^game-[0-9a-f]{64}$/.test(created.save?.saveId) && created.save.revision === 0 &&
    created.save.ruleVersion === candidate.ruleVersion && created.save.canonVersion === candidate.canonVersion &&
    created.save.canonArtifactHash === candidate.canonArtifactHash, "UI_CREATED_WRONG_SAVE_SCOPE");
  game = "/api/games/" + created.save.saveId;
  await mainPage.getByTestId("p2-action-input").waitFor();
  return created.save;
}
async function action(text) {
  const before = (await get(game)).save.revision;
  await mainPage.getByTestId("p2-action-input").fill(text);
  const received = mainPage.waitForResponse(response => response.request().method() === "POST" &&
    new URL(response.url()).pathname === game + "/turns");
  await mainPage.getByTestId("p2-submit-action").click();
  const response = await received; requireCheck(response.ok(), "UI_ACTION_HTTP_FAILED");
  const body = await response.json();
  requireCheck(body.receipt?.decision.status === "accepted" && body.receipt.resultingRevision === before + 1,
    "UI_ACTION_NOT_ACCEPTED_AT_NEXT_REVISION");
  requireCheck(body.narrative?.source === "deterministic" && typeof body.narrative.text === "string" && body.narrative.text.length > 0,
    "DETERMINISTIC_NARRATIVE_REQUIRED");
  await mainPage.waitForFunction(revision => document.querySelector('[data-testid="p2-revision"]')?.textContent === String(revision), before + 1);
  // Public evidence only. Request keys and all authentication material stay out of reports.
  turns.push({ saveId: body.receipt.saveId, revision: body.receipt.resultingRevision, action: text,
    observation: observation(body.receipt), eventTypes: body.receipt.decision.events.map(event => event.type),
    narrativeSource: body.narrative.source, narrativeSha256: sha(body.narrative.text), receiptSha256: sha(JSON.stringify(body.receipt)) });
  return body;
}
async function waitCompanion(saveId, revision) {
  await companionPage.waitForFunction(({ saveId, revision }) => {
    const root = document.getElementById("companion");
    return root?.dataset.saveId === saveId && root.dataset.revision === String(revision);
  }, { saveId, revision });
}
async function refreshCompanion(saveId, revision) {
  await companionPage.locator("#refresh").click(); await waitCompanion(saveId, revision);
}
async function companionState() {
  return companionPage.evaluate(() => {
    const el = id => document.getElementById(id), root = el("companion");
    return { saveId: root.dataset.saveId, revision: Number(root.dataset.revision), selection: root.dataset.selection,
      scope: root.dataset.scope, title: el("title").textContent, text: el("text").textContent,
      anchors: [...el("anchors").children].map(node => node.dataset.factId), sceneHidden: el("scene").hidden,
      history: [...el("history").children].map(node => Number(node.dataset.revision)),
      note: el("capture-note").textContent, diagnostic: JSON.parse(el("diag").textContent || "null") };
  });
}
async function capture(name, page = companionPage) {
  const file = name + ".png";
  await page.screenshot({ path: join(out, file), fullPage: true }); screenshots.push(file);
}

try {
  browser = await chromium.launch({ executablePath: process.env.PLAYWRIGHT_BROWSER_EXECUTABLE, args, headless: true });
  report.browser = browser.version();
  context = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  await context.addInitScript(() => localStorage.setItem("jx.tianguang.quality", "webgl2"));
  mainPage = await context.newPage(); companionPage = await context.newPage();
  for (const [label, page] of [["main", mainPage], ["companion", companionPage]]) {
    page.setDefaultTimeout(20_000);
    page.on("pageerror", error => pageErrors.push({ page: label, name: error.name, messageSha256: sha(error.message) }));
  }
  phase = "first-save-through-main-ui";
  const first = await createGameThroughUi();
  const cookies = (await context.cookies([origin, companionOrigin])).filter(cookie => cookie.name === "jx_session");
  requireCheck(cookies.length === 1 && cookies[0].httpOnly && cookies[0].value.length > 0, "SHARED_HTTPONLY_SESSION_REQUIRED");
  report.sharedHttpOnlySessionEstablished = true; // No Cookie object or value is persisted.
  await companionPage.goto(companionOrigin + "/?saveId=" + first.saveId); await waitCompanion(first.saveId, 0);
  const initial = await companionState();
  requireCheck(initial.diagnostic.execution.tree === upstream.execution.tree &&
    initial.diagnostic.execution.sourceDigest === upstream.execution.sourceDigest, "COMPANION_CHECKOUT_IDENTITY_MISMATCH");

  phase = "first-observation-and-inclusive-story-boundary";
  const blocked = await action("观察渡船");
  requireCheck(observation(blocked.receipt) === "ferry_aground", "FIRST_OBSERVATION_MUST_REPORT_AGROUND");
  await refreshCompanion(first.saveId, 1);
  const observed = await companionState(), firstView = projection(await get(game + "/view"));
  const prefix = await get(game + "/story?before=1");
  check("First real observation reaches companion; before=1 includes R1", observed.text === blocked.narrative.text &&
    observed.anchors.includes("clue_ferry_stuck") && firstView.anchors.includes("clue_ferry_stuck") &&
    prefix.items.some(item => item.receipt.resultingRevision === 1 && item.text === blocked.narrative.text) &&
    prefix.items.every(item => item.receipt.resultingRevision <= 1), { firstView, returnedRevisions: prefix.items.map(item => item.receipt.resultingRevision) });
  await capture("01-first-observation");

  // Hold one real R1 response intact while later requests continue normally.
  // Neither the body nor the authoritative state is replaced with a fixture.
  const companionUrl = companionOrigin + "/api/companion/" + first.saveId;
  const heldReady = deferred(), heldGate = deferred(), heldDone = deferred(); let armed = true, held;
  releasePending.push(() => heldGate.resolve());
  const delayOne = async route => {
    if (!armed) return route.continue(); armed = false;
    try {
      const response = await route.fetch(), bytes = await response.body(), body = JSON.parse(bytes.toString("utf8"));
      requireCheck(response.ok() && body.saveId === first.saveId && body.revision === 1, "HELD_REPLY_MUST_BE_REAL_R1");
      held = { digest: sha(bytes), revision: body.revision }; heldReady.resolve();
      await heldGate.promise; await route.fulfill({ response }); heldDone.resolve();
    } catch (error) { heldReady.reject(error); heldDone.reject(error); await route.abort().catch(() => {}); }
  };
  await companionPage.route(companionUrl, delayOne);
  await companionPage.locator("#refresh").click(); await within(heldReady.promise, "HELD_REPLY_NOT_CAPTURED");
  phase = "legal-clearance-and-reobservation";
  await action("去渡口作业位"); await action("赶走灰羽鸦");
  const clear = await action("观察渡船");
  requireCheck(observation(clear.receipt) === "ferry_clear", "REOBSERVATION_MUST_REPORT_CLEAR");
  await refreshCompanion(first.saveId, 4);
  const cleared = await companionState(), clearView = projection(await get(game + "/view"));
  check("Legal clearance changes current prose and removes the obsolete companion anchor", cleared.text === clear.narrative.text &&
    !cleared.anchors.includes("clue_ferry_stuck") && clearView.clearance === true &&
    clearView.knownFacts.includes("clue_ferry_stuck") && !clearView.currentFacts.includes("clue_ferry_stuck") &&
    !clearView.anchors.includes("clue_ferry_stuck"), { clearView });
  await capture("02-cleared-current"); await capture("02-main-cleared", mainPage);

  phase = "delayed-real-http-response";
  const oldArriving = companionPage.waitForResponse(async response => {
    if (response.url() !== companionUrl) return false;
    try { return (await response.json()).revision === held.revision; } catch { return false; }
  });
  heldGate.resolve(); await within(heldDone.promise, "HELD_REPLY_NOT_DELIVERED");
  const delivered = await oldArriving; await delivered.finished();
  requireCheck(sha(await delivered.body()) === held.digest, "DELAYED_REPLY_BYTES_CHANGED");
  await companionPage.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
  const afterLate = await companionState();
  check("A delayed byte-identical R1 HTTP response cannot replace current R4", afterLate.saveId === first.saveId &&
    afterLate.revision === 4 && afterLate.selection === "current" && !afterLate.anchors.includes("clue_ferry_stuck"),
    { heldRevision: 1, appliedRevision: 4, responseBodySha256: held.digest, bodyUnmodified: true }, "browser transport delay over a genuine authenticated HTTP response");
  await companionPage.unroute(companionUrl, delayOne);

  phase = "captured-historical-observation";
  await companionPage.locator('#history button[data-revision="1"]').click();
  const oldSelected = await companionState(), oldArchive = await get(game + "/story?before=1");
  const archived = oldArchive.items.find(item => item.receipt.resultingRevision === 1);
  check("Captured historical R1 keeps its original observation while current is clear", oldSelected.revision === 4 &&
    oldSelected.selection === "1" && !oldSelected.sceneHidden && oldSelected.anchors.includes("clue_ferry_stuck") &&
    oldSelected.text === blocked.narrative.text && archived?.text === blocked.narrative.text &&
    sha(JSON.stringify(archived.receipt)) === sha(JSON.stringify(blocked.receipt)) &&
    oldArchive.items.every(item => item.receipt.resultingRevision <= 1), { currentRevision: 4, selectedRevision: 1,
      historicalReceiptUnchanged: true, beforeBoundaryInclusive: true });
  await capture("03-captured-history");

  phase = "cross-place-current-view";
  await companionPage.locator("#current").click(); await action("去望气台");
  await refreshCompanion(first.saveId, 5);
  const atRidge = await companionState(), ridgeView = projection(await get(game + "/view"));
  check("Cross-place movement reaches the same companion scope", ridgeView.placeId === "loc_wangqitai" &&
    atRidge.title === "望气台" && atRidge.scope === observed.scope && atRidge.selection === "current", { ridgeView });
  await capture("04-cross-place");

  phase = "reload-and-archive-without-a-captured-scene";
  await companionPage.reload(); await waitCompanion(first.saveId, 5);
  await companionPage.locator('#history button[data-revision="1"]').click();
  const archiveOnly = await companionState();
  check("Reload retains archive prose without inventing an uncaptured historical scene", archiveOnly.saveId === first.saveId &&
    archiveOnly.revision === 5 && archiveOnly.selection === "1" && archiveOnly.sceneHidden &&
    archiveOnly.anchors.length === 0 && archiveOnly.diagnostic.capturedAt === null && archiveOnly.text === blocked.narrative.text,
    { currentRevision: 5, selectedRevision: 1, captureLifetime: "new page lifecycle after reload" });
  await capture("05-archive-only-after-reload");

  phase = "second-save-through-main-ui-and-scope-switch";
  const second = await createGameThroughUi(); const secondObservation = await action("观察渡船");
  await companionPage.locator("#save-id").fill(second.saveId); await companionPage.locator("#connect").click();
  await waitCompanion(second.saveId, 1); const switched = await companionState();
  check("Switching to a second actual save resets selection and captures", second.saveId !== first.saveId &&
    switched.scope !== atRidge.scope && switched.selection === "current" && switched.revision === 1 &&
    switched.history.length === 1 && switched.history[0] === 1 && switched.text === secondObservation.narrative.text,
    { firstSave: first.saveId, secondSave: second.saveId, previousRevision: 5, newRevision: 1, scopeChanged: true });
  await capture("06-second-save");

  // Intentionally observes both effects before asserting. On the unfixed client
  // this supplies the genuine red evidence: old URL, then actual old-save reload.
  phase = "selected-save-url-and-reload";
  const savedUrlId = new URL(companionPage.url()).searchParams.get("saveId");
  await companionPage.reload();
  await companionPage.waitForFunction(() => !!document.getElementById("companion")?.dataset.saveId);
  const afterReload = await companionState();
  await capture("07-save-selection-after-reload");
  check("Connecting a second save updates its URL and reloads that same save", savedUrlId === second.saveId &&
    afterReload.saveId === second.saveId && afterReload.revision === 1 && afterReload.selection === "current",
    { expectedSave: second.saveId, urlSaveBeforeReload: savedUrlId, actualSaveAfterReload: afterReload.saveId,
      actualRevisionAfterReload: afterReload.revision });

  check("Both real browser pages completed without uncaught page errors", pageErrors.length === 0, {}, "browser runtime");
  report.status = "PASS";
} catch (error) {
  report.status = "FAIL"; process.exitCode = 1;
  // Preserve useful location and a message digest, never arbitrary exception text
  // that could include request headers, response bodies or credentials.
  report.failure = { phase, name: typeof error?.name === "string" ? error.name : "Error",
    code: /^[A-Z0-9_]{1,100}$/.test(error?.message ?? "") ? error.message : "BROWSER_OR_IO_FAILURE",
    messageSha256: sha(String(error?.message ?? "unknown")) };
  for (const [name, page] of [["failure-main", mainPage], ["failure-companion", companionPage]])
    if (page && !page.isClosed()) await capture(name, page).catch(() => {});
  console.error(JSON.stringify(report.failure));
} finally {
  for (const release of releasePending) release();
  await context?.close().catch(() => {}); await browser?.close().catch(() => {});
  report.completedAt = new Date().toISOString();
  await writeFile(join(out, "browser-result.json"), JSON.stringify(report, null, 2) + "\n");
  console.log(JSON.stringify({ status: report.status, checks: checks.length, turns: turns.length,
    screenshots: screenshots.length, phase, externalModel: report.externalModel, generatedImage: report.generatedImage }));
}
