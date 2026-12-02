import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import candidate from "../candidate.json" with { type: "json" };
import { readView, rawStory, saveA, scopeA, expected } from "../../companion-r03/test/fixtures.mjs";
const { sceneSpec } = await import(pathToFileURL(resolve(process.env.R03_UPSTREAM_CHECKOUT, "packages/scene/src/index.ts")));
export { readView, saveA, scopeA };
export const execution = { head: candidate.upstreamReferenceCommit, tree: candidate.upstreamTree,
  sourceDigest: candidate.upstreamSourceDigest };

/** Synthetic public protocol inputs, processed by the real pinned sceneSpec/readView. */
export function raw(revision = 2, { clear = false, observed = true, saveId = saveA, place = "loc_wangqitai" } = {}) {
  const identity = expected(saveId), placeRow = { id: place, label: place === "loc_wangqitai" ? "望气台" : "芦花渡" };
  const id = place === "loc_wangqitai" ? "clue_rockslide" : "clue_ferry_stuck";
  const object = place === "loc_wangqitai" ? "obstacle_rockslide" : "obj_ferry";
  const facts = observed ? [{ id, label: "此前观察" }] : [], currentFacts = clear ? [] : facts;
  const visibleObjects = [{ id: object, label: "可见目标" }];
  const view = { ...identity, revision, branchId: "root", gameMinute: 540 + revision, place: placeRow,
    knownFacts: facts, currentFacts, visibleObjects, obstacleCleared: clear, sublocationId: null };
  return { ...view, schemaVersion: 1, quest: clear ? [{ id: "quest_first_clearance", status: "completed", rewardClaimed: false }] : [],
    presentNpcs: [], factExcerpts: {}, sceneSpec: sceneSpec(view, "r04-component-fixture") };
}
export function snapshot(revision = 2, options = {}) {
  const body = raw(revision, options), saveId = body.saveId, story = rawStory(revision, saveId, options.text ?? "原正文");
  return { saveId, scope: options.scope ?? scopeA, revision,
    identity: { ...expected(saveId), branchId: "root", upstreamTree: candidate.upstreamTree },
    view: readView(body, revision, "root", body.place.id, expected(saveId)),
    story: { items: story.items.map(item => ({ revision, turnId: item.receipt.idempotencyKey,
      text: options.text === null ? null : item.text, source: item.source })), nextBefore: null },
    capturedAt: "2026-12-02T00:00:00.000Z", execution, candidate: candidate.status, visualCandidate: candidate.id };
}
export const selected = (s = snapshot(), mode = "current") => ({ current: s,
  capture: { view: s.view, capturedAt: s.capturedAt }, revision: s.revision, mode });
export const deferred = () => { let resolve, reject; const promise = new Promise((a, b) => { resolve = a; reject = b; });
  return { promise, resolve, reject }; };
export const settle = () => new Promise(setImmediate);
export function element(tag = "div") {
  return { tag, textContent: "", value: "", hidden: false, style: {}, dataset: {}, children: [], attributes: {},
    append(...children) { this.children.push(...children); }, replaceChildren(...children) { this.children = children; },
    setAttribute(name, value) { this.attributes[name] = value; }, async decode() {} };
}
export function documentStub() {
  const nodes = new Map();
  return { getElementById(id) { if (!nodes.has(id)) nodes.set(id, element()); return nodes.get(id); }, createElement: element };
}
