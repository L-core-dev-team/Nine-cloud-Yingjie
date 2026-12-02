import test from "node:test";
import assert from "node:assert/strict";
import { createViewSession, mountCompanion } from "../client.mjs";
import { jsonResponse, rawView, saveA, saveB, scopeA, scopeB, snapshot } from "./fixtures.mjs";

test("late responses and later-issued lower revisions cannot overwrite a current view", () => {
  const session = createViewSession(), first = session.begin(saveA), second = session.begin(saveA);
  assert.equal(session.accept(second, snapshot(3)), true);
  assert.equal(session.accept(first, snapshot(2)), false);
  assert.equal(session.accept(session.begin(saveA), snapshot(2)), false);
  assert.equal(session.current.revision, 3);
  assert.equal(session.entry(2).capture, null);
});

test("slow responses still make progress when a newer request has not completed", () => {
  const session = createViewSession(), first = session.begin(saveA);
  session.begin(saveA); session.begin(saveA);
  assert.equal(session.accept(first, snapshot(1)), true);
  assert.equal(session.current.revision, 1);
});

test("same-revision prose arrival updates its own record without discarding its scene", () => {
  const session = createViewSession();
  session.accept(session.begin(saveA), snapshot(1, { text: null }));
  session.accept(session.begin(saveA), snapshot(1, { text: "迟到的原正文" }));
  assert.equal(session.entry(1).text, "迟到的原正文");
  assert.ok(session.entry(1).capture);
  session.accept(session.begin(saveA), snapshot(1, { text: null }));
  assert.equal(session.entry(1).text, "迟到的原正文");
});

test("conflicting text or receipt identity cannot rewrite an already captured narrative", () => {
  const session = createViewSession(); session.accept(session.begin(saveA), snapshot(1, { text: "保留的原正文" }));
  assert.throws(() => session.accept(session.begin(saveA), snapshot(1, { text: "另一份正文" })), /HISTORY_RECEIPT_CONFLICT/);
  const otherReceipt = snapshot(1, { text: "保留的原正文" }); otherReceipt.story.items[0].turnId = "another-turn-0001";
  assert.throws(() => session.accept(session.begin(saveA), otherReceipt), /HISTORY_RECEIPT_CONFLICT/);
  assert.equal(session.entry(1).text, "保留的原正文"); assert.equal(session.current.revision, 1);
});

test("explicit historical selection survives current advancement and retired facts remain historical", () => {
  const session = createViewSession(); session.accept(session.begin(saveA), snapshot(1)); session.select(1);
  const view = rawView(3); view.currentFacts = []; view.sceneSpec.anchors = []; view.sceneSpec.clearance = true;
  session.accept(session.begin(saveA), snapshot(3, { raw: view }));
  assert.equal(session.selected, 1); assert.equal(session.current.revision, 3);
  assert.equal(session.entry(1).capture.view.spec.anchors[0].factId, "clue_ferry_stuck");
  assert.deepEqual(session.entry(3).capture.view.spec.anchors, []);
  session.select(null); assert.equal(session.selected, null);
});

test("archive-only old prose never acquires a scene reconstructed from the current view", () => {
  const session = createViewSession(), next = snapshot(3);
  next.story.items.unshift({ revision: 1, turnId: "old-turn-0001", text: "历史正文", source: "deterministic" });
  session.accept(session.begin(saveA), next); session.select(1);
  assert.equal(session.entry(1).text, "历史正文"); assert.equal(session.entry(1).capture, null);
});

test("switching saves at the same revision clears history, selection and outstanding responses", () => {
  const session = createViewSession(); session.accept(session.begin(saveA), snapshot(1)); session.select(1);
  const delayed = session.begin(saveA), next = session.begin(saveB);
  session.accept(next, snapshot(1, { saveId: saveB, scope: scopeB }));
  assert.equal(session.selected, null); assert.deepEqual(session.history(), [1]);
  assert.equal(session.accept(delayed, snapshot(9)), false);
  assert.equal(session.current.saveId, saveB);
});

test("new authenticated scope can begin at a lower revision; a retired scope cannot return", () => {
  const session = createViewSession(); session.accept(session.begin(saveA), snapshot(3)); session.select(3);
  session.accept(session.begin(saveA), snapshot(1, { scope: scopeB }));
  assert.equal(session.current.revision, 1); assert.equal(session.selected, null);
  assert.equal(session.accept(session.begin(saveA), snapshot(4, { scope: scopeA })), false);
});

test("a fresh read failure hides all views; an older failure cannot erase a newer successful read", () => {
  const session = createViewSession(), first = session.begin(saveA), second = session.begin(saveA);
  session.accept(second, snapshot(3)); assert.equal(session.fail(first), false);
  assert.equal(session.current.revision, 3);
  assert.equal(session.fail(session.begin(saveA)), true);
  assert.equal(session.current, null); assert.deepEqual(session.history(), []);
});

test("a read failure invalidates every request already in flight, including later-issued tickets", () => {
  const session = createViewSession(); session.accept(session.begin(saveA), snapshot(1));
  const failed = session.begin(saveA), alsoInFlight = session.begin(saveA);
  session.fail(failed);
  assert.equal(session.accept(alsoInFlight, snapshot(9)), false);
  assert.equal(session.current, null);
  assert.equal(session.accept(session.begin(saveA), snapshot(2)), true);
});

test("an older same-revision reply can fill prose without replacing the newer scene presentation", () => {
  const session = createViewSession(), earlier = session.begin(saveA), later = session.begin(saveA);
  const view = rawView(3); view.currentFacts = []; view.sceneSpec.anchors = []; view.sceneSpec.clearance = true;
  session.accept(later, snapshot(3, { raw: view, text: null }));
  session.accept(earlier, snapshot(3, { text: "迟到正文" }));
  assert.equal(session.entry(3).text, "迟到正文");
  assert.deepEqual(session.current.view.spec.anchors, []);
  assert.equal(session.current.view.spec.clearance, true);
});

function documentStub() {
  const element = () => ({ textContent: "", value: "", hidden: false, dataset: {}, children: [], attributes: {},
    append(child) { this.children.push(child); }, replaceChildren(...items) { this.children = items; },
    setAttribute(name, value) { this.attributes[name] = value; } });
  const nodes = new Map();
  return { getElementById(id) { if (!nodes.has(id)) nodes.set(id, element()); return nodes.get(id); },
    createElement: element };
}

test("the actual DOM consumer applies the order guard, preserves explicit history and clears denied content", async () => {
  const document = documentStub(), pending = [];
  const app = mountCompanion(document, { location: { search: "?saveId=" + saveA }, interval: () => 0,
    fetchImpl: () => new Promise(resolve => pending.push(resolve)) });
  const second = app.refresh(); pending[1](jsonResponse(snapshot(3))); await second;
  pending[0](jsonResponse(snapshot(1))); await new Promise(setImmediate);
  assert.equal(document.getElementById("companion").dataset.revision, "3");
  assert.equal(document.getElementById("history").children.length, 1);
  document.getElementById("history").children[0].onclick();
  const third = app.refresh(); pending[2](jsonResponse(snapshot(4))); await third;
  assert.equal(document.getElementById("companion").dataset.selection, "3");
  assert.equal(document.getElementById("where").textContent, "历史快照 · R3");
  const denied = app.refresh(); pending[3](jsonResponse({}, 401)); await denied;
  assert.equal(document.getElementById("companion").dataset.revision, undefined);
  assert.equal(document.getElementById("text").textContent, "");
  assert.equal(document.getElementById("anchors").children.length, 0);
  assert.equal(document.getElementById("scene").hidden, true);
});

function browserAddress(saveId) {
  const location = { search: "?saveId=" + saveId }, replacements = [];
  const history = { replaceState(_state, _title, path) {
    replacements.push(path); location.search = new URL(path, "http://127.0.0.1:15275").search;
  } };
  return { location, history, replacements };
}

test("a successful connection updates the reload URL and an old response cannot restore the old save", async () => {
  const document = documentStub(), pending = [], address = browserAddress(saveA);
  const app = mountCompanion(document, { ...address, interval: () => 0,
    fetchImpl: () => new Promise(resolve => pending.push(resolve)) });
  pending[0](jsonResponse(snapshot(1))); await new Promise(setImmediate);
  const oldRead = app.refresh();
  document.getElementById("save-id").value = saveB; document.getElementById("connect").onclick();
  assert.equal(address.location.search, "?saveId=" + saveA, "the address waits for successful authorization");
  pending[2](jsonResponse(snapshot(1, { saveId: saveB, scope: scopeB }))); await new Promise(setImmediate);
  assert.equal(address.location.search, "?saveId=" + saveB);
  assert.deepEqual(address.replacements, ["/?saveId=" + saveB]);
  pending[1](jsonResponse(snapshot(9))); await oldRead;
  assert.equal(address.location.search, "?saveId=" + saveB);
  const reloadRequests = [];
  mountCompanion(documentStub(), { ...address, interval: () => 0, fetchImpl: async path => {
    reloadRequests.push(path); return jsonResponse(snapshot(1, { saveId: saveB, scope: scopeB }));
  } });
  await new Promise(setImmediate);
  assert.deepEqual(reloadRequests, ["/api/companion/" + saveB]);
});

test("invalid input and denied connections do not replace the last successful save URL", async () => {
  const document = documentStub(), pending = [], address = browserAddress(saveA);
  mountCompanion(document, { ...address, interval: () => 0,
    fetchImpl: () => new Promise(resolve => pending.push(resolve)) });
  pending[0](jsonResponse(snapshot(1))); await new Promise(setImmediate);
  document.getElementById("save-id").value = "not-an-authority-save";
  document.getElementById("connect").onclick(); await new Promise(setImmediate);
  assert.equal(pending.length, 1); assert.equal(address.location.search, "?saveId=" + saveA);
  document.getElementById("save-id").value = saveB; document.getElementById("connect").onclick();
  pending[1](jsonResponse({}, 401)); await new Promise(setImmediate);
  assert.equal(address.location.search, "?saveId=" + saveA); assert.deepEqual(address.replacements, []);
  assert.equal(document.getElementById("companion").dataset.saveId, undefined);
});

test("historical clearance wording names the snapshot time while current wording stays current", async () => {
  const document = documentStub(), pending = [];
  const app = mountCompanion(document, { location: { search: "?saveId=" + saveA }, interval: () => 0,
    fetchImpl: () => new Promise(resolve => pending.push(resolve)) });
  pending[0](jsonResponse(snapshot(1))); await new Promise(setImmediate);
  assert.equal(document.getElementById("clearance").textContent, "当前投影尚无清障确认");
  document.getElementById("history").children[0].onclick();
  assert.equal(document.getElementById("clearance").textContent, "快照时点的公开记录尚无清障确认");
  const view = rawView(3); view.currentFacts = []; view.sceneSpec.anchors = []; view.sceneSpec.clearance = true;
  const next = app.refresh(); pending[1](jsonResponse(snapshot(3, { raw: view }))); await next;
  assert.equal(document.getElementById("clearance").textContent, "快照时点的公开记录尚无清障确认");
  document.getElementById("current").onclick();
  assert.equal(document.getElementById("clearance").textContent, "公开记录已确认清障");
  document.getElementById("history").children.find(node => node.dataset.revision === "3").onclick();
  assert.equal(document.getElementById("clearance").textContent, "快照时点的公开记录已确认清障");
});
