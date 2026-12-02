import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { candidate } from "../adapter.mjs";

if (!process.env.R03_UPSTREAM_CHECKOUT) throw Error("Set R03_UPSTREAM_CHECKOUT to the isolated upstream checkout");
// Contract fixtures use the actual upstream reader, not a second validator.
export const { readView } = await import(pathToFileURL(resolve(process.env.R03_UPSTREAM_CHECKOUT,
  "apps/web/src/tianguang/director.ts")).href);
export const saveA = "game-" + "a".repeat(64), saveB = "game-" + "b".repeat(64);
export const execution = { head: "1".repeat(40), tree: "2".repeat(40), sourceDigest: "sha256:" + "3".repeat(64) };
export const scopeA = "a".repeat(64), scopeB = "b".repeat(64);
export const expected = saveId => ({ saveId, ruleVersion: candidate.ruleVersion, canonVersion: candidate.canonVersion,
  canonArtifactHash: candidate.canonArtifactHash });
export function rawView(revision = 1, saveId = saveA) {
  const identity = expected(saveId), facts = [{ id: "clue_ferry_stuck", label: "此前淤船线索" }];
  const visibleObjects = [{ id: "obj_ferry", label: "渡船" }];
  return { ...identity, schemaVersion: 1, revision, branchId: "root", gameMinute: revision,
    place: { id: "loc_luhuadu", label: "芦花渡" }, knownFacts: facts, currentFacts: facts,
    presentNpcs: [], visibleObjects, factExcerpts: {}, sceneSpec: { schemaVersion: 0, clearance: false,
      stand: { ...identity, placeId: "loc_luhuadu", sublocationId: null, branchId: "root", revision, gameMinute: revision },
      time: { clock: "辰初" }, light: {}, fallback: { altText: "芦花渡" },
      visibleObjects, cameraFamilies: [{ id: "wide" }],
      anchors: [{ id: "fact:clue_ferry_stuck", kind: "fact", factId: "clue_ferry_stuck", objectId: "obj_ferry", label: "此前淤船线索" }] } };
}
export function rawStory(revision = 1, saveId = saveA, text = "原正文") {
  return { items: revision ? [{ receipt: { saveId, branchId: "root", rulesVersion: candidate.ruleVersion,
    resultingRevision: revision, idempotencyKey: "turn-" + String(revision).padStart(8, "0"), decision: { status: "accepted" } },
    text, source: "deterministic" }] : [], nextBefore: null };
}
export function snapshot(revision = 1, { saveId = saveA, scope = scopeA, text = "原正文", raw = rawView(revision, saveId) } = {}) {
  const story = rawStory(revision, saveId, text);
  return { saveId, scope, revision, identity: { ...expected(saveId), branchId: "root", upstreamTree: execution.tree },
    view: readView(raw, revision, "root", raw.place.id, expected(saveId)),
    story: { items: story.items.map(item => ({ revision, turnId: item.receipt.idempotencyKey, text: item.text, source: item.source })), nextBefore: null },
    capturedAt: "2026-12-01T00:00:00.000Z", execution, candidate: candidate.status };
}
export const jsonResponse = (body, status = 200) => new Response(JSON.stringify(body), {
  status, headers: { "Content-Type": "application/json" },
});
