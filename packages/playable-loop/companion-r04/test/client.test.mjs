import test from "node:test";
import assert from "node:assert/strict";
import { mountVisualCompanion } from "../client.mjs";
import { deferred, documentStub, snapshot, saveA, settle } from "./fixtures.mjs";

function rig() {
  const document = documentStub(), pending = [], mounts = [], location = { search: "?saveId=" + saveA };
  const history = { replaceState(_state, _title, path) { location.search = new URL(path, "http://127.0.0.1:15276").search; } };
  const app = mountVisualCompanion(document, { location, history, interval: () => 0,
    fetchImpl() { const promise = deferred(); pending.push(promise); return promise.promise; },
    loadRenderer: async () => ({ mountTianguangRenderer: async (canvas, frame, options) => {
      const mount = { canvas, frame, options, disposed: 0 }; mounts.push(mount); options.onTier("T1");
      return { update: async () => {}, dispose() { mount.disposed++; } };
    } }),
  });
  const el = id => document.getElementById(id);
  const respond = async (n, s, status = 200) => { pending[n].resolve(new Response(JSON.stringify(s), { status })); await settle(); await settle(); };
  return { document, app, pending, mounts, location, el, respond };
}

test("actual R04 client makes unknown text-only, advances known image, preserves history and clears denial", async () => {
  const r = rig(); await r.respond(0, snapshot(1, { observed: false }));
  assert.equal(r.mounts.length, 0); assert.equal(r.el("visual-stage").dataset.status, "text");
  const known = r.app.refresh(); await r.respond(1, snapshot(2)); await known;
  assert.equal(r.el("visual-stage").dataset.status, "displayed"); assert.equal(r.mounts.length, 1);
  r.el("history").children.find(b => b.dataset.revision === "2").onclick(); await settle();
  const clear = r.app.refresh(); await r.respond(2, snapshot(7, { clear: true })); await clear;
  assert.equal(r.el("visual-companion").dataset.selection, "2");
  assert.equal(r.el("visual-stage").dataset.plate, "/tianguang/loc_wangqitai/detail");
  r.el("current").onclick(); await settle(); await settle();
  assert.equal(r.el("visual-stage").dataset.plate, "/tianguang/loc_wangqitai-cleared/detail");
  assert.match(r.el("visual-note").textContent, /清障后的鸟群位置尚未呈现/);
  const denied = r.app.refresh(); await r.respond(3, {}, 403); await denied;
  assert.equal(r.el("text").textContent, ""); assert.equal(r.el("visual-stage").dataset.status, "text");
  assert.equal(r.el("visual-stage").style.visibility, "hidden");
});

test("same-revision original prose completion leaves the current GPU instance and plate intact", async () => {
  const r = rig(); await r.respond(0, snapshot(2, { text: null }));
  const same = r.app.refresh(); await r.respond(1, snapshot(2, { text: "后来保存的原正文" })); await same;
  assert.equal(r.el("text").textContent, "后来保存的原正文"); assert.equal(r.mounts.length, 1);
  assert.equal(r.mounts[0].disposed, 0);
});

test("invalid selection hides immediately without changing last authorized reload target", async () => {
  const r = rig(); await r.respond(0, snapshot(2));
  r.el("save-id").value = "bad-id"; r.el("connect").onclick(); await settle();
  assert.equal(r.el("visual-stage").style.visibility, "hidden"); assert.equal(r.el("text").textContent, "");
  assert.equal(r.location.search, "?saveId=" + saveA); assert.equal(r.pending.length, 1);
});

test("visual off switch disposes the renderer while history and prose stay usable", async () => {
  const r = rig(); await r.respond(0, snapshot(2)); r.el("toggle").onclick();
  assert.equal(r.mounts[0].disposed, 1); assert.equal(r.el("visual-stage").dataset.reason, "DISABLED");
  assert.equal(r.el("text").textContent, "原正文");
  r.el("history").children[0].onclick(); assert.equal(r.el("visual-companion").dataset.selection, "2");
  r.el("toggle").onclick(); await settle(); await settle();
  assert.equal(r.el("visual-stage").dataset.status, "displayed"); assert.equal(r.mounts.length, 2);
});
