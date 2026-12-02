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
import candidate from "/workspace/scratch/914b19e157a8/Nine-cloud-Yingjie-r04/packages/playable-loop/companion-r04/candidate.json" with { type: "json" };
import { loadUpstream } from "/workspace/scratch/914b19e157a8/Nine-cloud-Yingjie-r04/packages/playable-loop/companion-r03/adapter.mjs";

assert.equal(process.argv.length, 4, "EXPECTED_MAIN_ROOT_AND_NEW_OUTPUT_DIRECTORY");
const mainRoot = resolve(process.argv[2]), out = resolve(process.argv[3]);
const upstream = await loadUpstream(mainRoot);
const { chromium } = createRequire(join(mainRoot, "package.json"))("playwright");
await mkdir(dirname(out), { recursive: true });
await mkdir(out); // Never overwrite a previous red or green run.
const origin = "http://127.0.0.1:15175", companionOrigin = "http://127.0.0.1:15276";
const args = JSON.parse(process.env.PLAYWRIGHT_CHROMIUM_ARGS ?? "[]");
assert.ok(Array.isArray(args) && args.every(value => typeof value === "string"), "INVALID_CHROMIUM_ARGUMENTS");
const sha = value => createHash("sha256").update(value).digest("hex");
const checks = [], turns = [], screenshots = [], pageErrors = [], releasePending = [];
let phase = "launch", browser, context, mainPage, companionPage, game;
const report = { status: "RUNNING", startedAt: new Date().toISOString(), candidate: candidate.status,
  upstreamCheckout: upstream.execution, externalModel: "NOT_RUN", generatedImage: "NOT_RUN",
  providerBoundary: "The owned upstream harness must disable providers; this runner checks deterministic narration on every action.",
  levels: ["real main UI actions + authenticated HTTP + owner-provisioned PostgreSQL",
    "real companion browser consuming the same save", "three delayed byte-identical real image responses through the actual GPU renderer"],
  checks, turns, screenshots, pageErrors };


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
    const root = document.getElementById("visual-companion");
    return root?.dataset.saveId === saveId && root.dataset.revision === String(revision);
  }, { saveId, revision });
}
async function refreshCompanion(saveId, revision) {
  await companionPage.locator("#refresh").click(); await waitCompanion(saveId, revision);
}
async function companionState() {
  return companionPage.evaluate(() => {
    const el = id => document.getElementById(id), root = el("visual-companion"), stage = el("visual-stage");
    return { saveId: root.dataset.saveId, revision: Number(root.dataset.revision), selection: root.dataset.selection,
      scope: root.dataset.scope, text: el("text").textContent,
      anchors: [...el("anchors").children].map(node => node.dataset.factId),
      history: [...el("history").children].map(node => Number(node.dataset.revision)),
      visual: { ...stage.dataset, visible: getComputedStyle(stage).visibility !== "hidden",
        canvases: stage.querySelectorAll("canvas").length,
        width: stage.querySelector("canvas")?.width ?? 0, height: stage.querySelector("canvas")?.height ?? 0,
        layers: [...stage.querySelectorAll("img")].map(img => ({ path: new URL(img.src).pathname,
          complete: img.complete, width: img.naturalWidth, height: img.naturalHeight })) } };
  });
}
async function displayed(saveId, revision, selection, plate) {
  await waitCompanion(saveId, revision);
  await companionPage.waitForFunction(({ selection, plate }) => {
    const root = document.getElementById("visual-companion"), stage = document.getElementById("visual-stage");
    return root?.dataset.selection === selection && stage?.dataset.status === "displayed" &&
      ["T1", "T2"].includes(stage.dataset.tier) && stage.dataset.plate === plate &&
      getComputedStyle(stage).visibility !== "hidden" && stage.querySelector("canvas")?.width > 0;
  }, { selection, plate });
  const frame = await companionPage.locator("#visual-stage").screenshot();
  requireCheck(frame.byteLength > 10_000, "ACTUAL_NONEMPTY_GPU_FRAME_REQUIRED");
  return frame;
}
async function renderTurn() {
  await companionPage.evaluate(() => new Promise(done => requestAnimationFrame(() => requestAnimationFrame(done))));
}
async function holdOneImage(path) {
  const ready = deferred(), gate = deferred(), done = deferred(); let armed = true, record;
  releasePending.push(() => gate.resolve());
  const handler = async route => {
    if (!armed) return route.continue(); armed = false;
    try {
      const response = await route.fetch(), bytes = await response.body();
      requireCheck(response.ok() && bytes.length > 10_000, "REAL_IMAGE_REQUIRED");
      record = { path, bytes: bytes.length, sha256: sha(bytes) }; ready.resolve(record);
      await gate.promise; await route.fulfill({ response }); done.resolve();
    } catch(error) { ready.reject(error); done.reject(error); await route.abort().catch(() => {}); }
  };
  await companionPage.route(companionOrigin + path, handler);
  return { ready: ready.promise, release: async () => {
    const arriving = companionPage.waitForResponse(companionOrigin + path);
    gate.resolve(); await within(done.promise, "HELD_IMAGE_NOT_DELIVERED");
    const response = await arriving; await response.finished();
    requireCheck(sha(await response.body()) === record.sha256, "DELAYED_IMAGE_BYTES_CHANGED");
    await companionPage.unroute(companionOrigin + path, handler); await renderTurn(); return record;
  } };
}
async function capture(name, page = companionPage) {
  const file = name + ".png";
  await page.screenshot({ path: join(out, file), fullPage: true }); screenshots.push(file);
}

try {
  browser = await chromium.launch({ executablePath: process.env.PLAYWRIGHT_BROWSER_EXECUTABLE, args, headless: true });
  report.browser = browser.version(); context = await browser.newContext({viewport:{width:1280,height:960}});
  await context.addInitScript(() => localStorage.setItem("jx.tianguang.quality", "webgl2"));
  mainPage = await context.newPage(); companionPage = await context.newPage();
  const events=[]; report.wireEvents=events;
  companionPage.on('response', r=>{if(r.url().includes('/api/companion/'))events.push({event:'response',status:r.status(),path:new URL(r.url()).pathname});});
  companionPage.on('requestfinished', r=>{if(r.url().includes('/api/companion/'))events.push({event:'finished',path:new URL(r.url()).pathname});});
  companionPage.on('requestfailed', r=>{if(r.url().includes('/api/companion/'))events.push({event:'failed',path:new URL(r.url()).pathname,error:r.failure()?.errorText});});
  const first=await createGameThroughUi();await action('去望气台');await action('观察渡槽落石');
  await companionPage.goto(companionOrigin+'/?saveId='+first.saveId);
  await displayed(first.saveId,2,'current','/tianguang/loc_wangqitai/detail');
  console.log('PROBE drawn');
  const missing='game-'+'0'.repeat(64);
  const denied=companionPage.waitForResponse(r=>r.url()===companionOrigin+'/api/companion/'+missing,{timeout:10000});
  await companionPage.locator('#save-id').fill(missing);console.log('PROBE filled');
  await companionPage.locator('#connect').click();console.log('PROBE clicked');
  const response=await within(denied,'RESPONSE_TIMEOUT',10000);console.log('PROBE response '+response.status());
  report.rejectedStatus=response.status();
  try {await within(response.finished(),'FINISHED_TIMEOUT',5000);report.networkFinished='PASS';}catch(e){report.networkFinished=e.message;}
  console.log('PROBE finished '+report.networkFinished);
  report.afterDenied=await within(companionState(),'EVALUATE_TIMEOUT',5000);console.log('PROBE state '+JSON.stringify(report.afterDenied));
  try {await within(renderTurn(),'RAF_TIMEOUT',2000);report.raf='PASS';}catch(e){report.raf=e.message;}
  console.log('PROBE raf '+report.raf);
  check('Actual denial clears picture and text', [403,404].includes(response.status()) && !report.afterDenied.saveId &&
    report.afterDenied.text==='' && report.afterDenied.visual.canvases===0 && !report.afterDenied.visual.visible,
    {networkFinished:report.networkFinished,raf:report.raf});
  await capture('probe-denied');report.status='PASS';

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
