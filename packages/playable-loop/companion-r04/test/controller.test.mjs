import test from "node:test";
import assert from "node:assert/strict";
import { createVisualController } from "../visual-controller.mjs";
import { selectVisual } from "../policy.mjs";
import { deferred, element, snapshot, selected, settle } from "./fixtures.mjs";

function rig() {
  const container = element(), mounts = [], states = [];
  const controller = createVisualController({ container, createCanvas: () => element("canvas"),
    createLayer: () => element("img"), onState: s => states.push(s),
    mountRenderer(canvas, frame, options) { const done = deferred(); const mounted = { canvas, frame, options, done, disposed: 0 };
      mounted.engine = { update: async () => {}, dispose() { mounted.disposed++; } };
      mounts.push(mounted); return done.promise; },
  });
  const finish = n => { mounts[n].options.onTier("T1"); mounts[n].done.resolve(mounts[n].engine); };
  return { container, mounts, states, controller, finish };
}

test("late mount cannot reappear after a same-plate cross-scope switch", async () => {
  const r = rig(), one = selectVisual(selected()), two = selectVisual(selected(snapshot(2, { scope: "b".repeat(64) })));
  const old = r.controller.present(one), current = r.controller.present(two);
  assert.equal(r.mounts[0].options.signal.aborted, true);
  r.finish(1); await current;
  assert.equal(r.container.style.visibility, "visible"); assert.equal(r.container.children[0], r.mounts[1].canvas);
  r.finish(0); await old;
  assert.equal(r.mounts[0].disposed, 1); assert.equal(r.container.children[0], r.mounts[1].canvas);
  assert.equal(r.states.at(-1).token, two.token);
});

test("same-revision prose completion does not restart or replace an unchanged image", async () => {
  const r = rig(), first = selectVisual(selected(snapshot(2, { text: null }))), next = selectVisual(selected(snapshot(2, { text: "原正文" })));
  assert.equal(first.token, next.token);
  const work = r.controller.present(first); r.finish(0); await work;
  await r.controller.present(next); assert.equal(r.mounts.length, 1); assert.equal(r.mounts[0].disposed, 0);
});

test("switching current/history clears old pixels and a late current cannot replace selected history", async () => {
  const r = rig(), current = r.controller.present(selectVisual(selected(snapshot(7, { clear: true }))));
  const history = r.controller.present(selectVisual({ ...selected(snapshot(2)), mode: "history" }));
  assert.equal(r.container.style.visibility, "hidden");
  r.finish(1); await history; r.finish(0); await current;
  assert.equal(r.states.at(-1).mode, "history"); assert.equal(r.states.at(-1).revision, 2);
});

test("authorization failure and disposed window invalidate all pending render work", async () => {
  for (const action of [r => r.clear("READ_DENIED"), r => r.dispose()]) {
    const r = rig(), work = r.controller.present(selectVisual(selected())); action(r.controller);
    r.finish(0); await work;
    assert.equal(r.container.style.visibility, "hidden"); assert.deepEqual(r.container.children, []);
    assert.equal(r.mounts[0].disposed, 1);
  }
});

test("real renderer tier downgrade hides the already displayed surface", async () => {
  const r = rig(), work = r.controller.present(selectVisual(selected())); r.finish(0); await work;
  assert.equal(r.container.style.visibility, "visible"); r.mounts[0].options.onTier("T0");
  assert.equal(r.container.style.visibility, "hidden"); assert.equal(r.states.at(-1).status, "text");
});

test("renderer failure leaves no visible stale surface or rejected promise", async () => {
  const r = rig(), work = r.controller.present(selectVisual(selected())); r.mounts[0].done.reject(Error("GPU failure"));
  await work; await settle(); assert.equal(r.states.at(-1).reason, "RENDERER_UNAVAILABLE");
  assert.equal(r.container.style.visibility, "hidden"); assert.deepEqual(r.container.children, []);
});
