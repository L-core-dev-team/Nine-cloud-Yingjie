import test from "node:test";
import assert from "node:assert/strict";
import { createReader } from "../../companion-r03/adapter.mjs";
import { createViewSession } from "../../companion-r03/client.mjs";
import { selectVisual, validatePublicView } from "../policy.mjs";
import { raw, snapshot, selected, readView, execution, saveA } from "./fixtures.mjs";

test("unknown is neither blocked nor clear; public observations select only the reviewed close-up", () => {
  assert.equal(selectVisual(selected(snapshot(1, { observed: false }))).eligible, false);
  const missing = selected(); delete missing.capture.view.spec.clearance;
  assert.equal(selectVisual(missing).reason, "CLEARANCE_UNKNOWN");
  const blocked = selectVisual(selected());
  assert.equal(blocked.eligible, true); assert.equal(blocked.plate, "/tianguang/loc_wangqitai/detail");
  assert.deepEqual(blocked.layers.map(layer => layer.kind), ["flock"]);
  assert.equal(selectVisual(selected(snapshot(1, { place: "loc_luhuadu" }))).eligible, false);
  for (const camera of ["wide", "approach", "interaction"]) assert.equal(selectVisual({ ...selected(), camera }).eligible, false);
});

test("current visual evidence must bind the local visible object, not merely an old learned fact", () => {
  for (const field of ["currentFacts", "anchors", "visibleObjects"]) {
    const item = selected();
    if (field === "currentFacts") item.capture.view.currentFacts = [];
    else item.capture.view.spec[field] = [];
    assert.equal(selectVisual(item).eligible, false, field);
  }
  const crossed = selected(); crossed.capture.view.currentFacts[0].id = "clue_ferry_stuck";
  assert.equal(selectVisual(crossed).eligible, false);
});

test("public clearance selects the changed plate while contradictory current blocked evidence rejects", () => {
  const clear = selectVisual(selected(snapshot(7, { clear: true })));
  assert.equal(clear.eligible, true); assert.equal(clear.plate, "/tianguang/loc_wangqitai-cleared/detail");
  const conflicting = selected(); conflicting.capture.view.spec.clearance = true;
  assert.equal(selectVisual(conflicting).reason, "PUBLIC_FACT_CONFLICT");
});

test("real session history keeps its old eligible image and original prose after present clearance", () => {
  const session = createViewSession(); session.accept(session.begin(saveA), snapshot(2));
  session.accept(session.begin(saveA), snapshot(7, { clear: true })); session.select(2);
  const capture = session.entry(2).capture;
  const history = selectVisual({ current: session.current, capture, revision: 2, mode: "history" });
  assert.equal(history.eligible, true); assert.equal(history.frame.cleared, false);
  assert.equal(selectVisual({ current: session.current, capture, revision: 2, mode: "current" }).eligible, false);
  assert.equal(session.entry(2).text, "原正文");
  assert.equal(selectVisual({ current: session.current, capture: null, revision: 1, mode: "history" }).eligible, false);
});

test("save/rule/Canon/artifact/tree/revision/time mismatches fail before renderer invocation", () => {
  for (const key of ["saveId", "branchId", "ruleVersion", "canonVersion", "canonArtifactHash"]) {
    const value = selected(); value.capture.view.spec.stand[key] = "different";
    assert.equal(selectVisual(value).eligible, false, key);
  }
  const tree = selected(); tree.current.identity.upstreamTree = "0".repeat(40);
  assert.equal(selectVisual(tree).eligible, false);
  const revision = selected(); revision.capture.view.spec.stand.revision = 1;
  assert.equal(selectVisual(revision).eligible, false);
  for (const bad of [-1, NaN, 1.5]) { const time = selected(); time.capture.view.spec.stand.gameMinute = bad;
    assert.equal(selectVisual(time).eligible, false); }
  const sun = selected(); sun.capture.view.spec.light.sun = null;
  assert.equal(selectVisual(sun).eligible, false);
});

test("raw public clearance must agree with quest and scene before the actual reader discards it", async () => {
  const missing = raw(); delete missing.sceneSpec.clearance;
  const sceneWrong = raw(); sceneWrong.sceneSpec.clearance = true;
  const publicWrong = raw(); publicWrong.obstacleCleared = true;
  const questWrong = raw(7, { clear: true }); questWrong.quest = [];
  for (const body of [missing, sceneWrong, publicWrong, questWrong]) {
    assert.throws(() => validatePublicView(body), /PUBLIC_CLEARANCE/);
    let calls = 0;
    const reader = createReader({ readView, execution, validatePublicView, fetchImpl: async () => {
      calls++; return new Response(JSON.stringify(body));
    } });
    await assert.rejects(reader(saveA, "jx_session=synthetic-test-session"), /PUBLIC_CLEARANCE/);
    assert.equal(calls, 1, "invalid projection is rejected before history read");
  }
  validatePublicView(raw()); validatePublicView(raw(7, { clear: true }));
});
