import test from "node:test";
import assert from "node:assert/strict";
import { selectVisual } from "../policy.mjs";
import { createVisualController } from "../visual-controller.mjs";
import { deferred, element, snapshot, selected, settle } from "./fixtures.mjs";

test("the current rockslide observation authorizes its exact flock overlay, but clear and unknown do not", () => {
  const blocked = selectVisual(selected());
  assert.deepEqual(blocked.layers, [{ src: "/tianguang/loc_wangqitai/detail.flock.webp", kind: "flock",
    alt: "石上停着灰羽鸦", brightness: 1 }]);
  const clear = selectVisual(selected(snapshot(7, { clear: true })));
  assert.equal(clear.eligible, true); assert.deepEqual(clear.layers, []);
  const unknown = selectVisual(selected(snapshot(1, { observed: false })));
  assert.equal(unknown.eligible, false);
  assert.deepEqual(selectVisual({ ...selected(), mode: "history" }).layers, blocked.layers);
});

test("the scene remains hidden until both real renderer and separately decoded layer are ready", async () => {
  const container = element(), image = element("img"), decode = deferred(), states = [];
  image.decode = () => decode.promise;
  const controller = createVisualController({ container, createCanvas: () => element("canvas"), createLayer: () => image,
    mountRenderer: async (_canvas, _frame, options) => { options.onTier("T1"); return { dispose() {} }; },
    onState: s => states.push(s) });
  const work = controller.present({ ...selectVisual(selected()), layers: [{ src: "synthetic-deferred-layer" }] });
  await settle(); assert.equal(container.style.visibility, "hidden"); assert.equal(container.children.length, 1);
  decode.resolve(); await work;
  assert.equal(container.style.visibility, "visible"); assert.equal(container.children[1], image);
  assert.equal(states.at(-1).status, "displayed");
});

test("late flock decode cannot publish into a different scope using the identical plate", async () => {
  const container = element(), decodes = [], images = [], engines = [], states = [];
  const controller = createVisualController({ container, createCanvas: () => element("canvas"),
    createLayer() { const image = element("img"), d = deferred(); image.decode = () => d.promise;
      images.push(image); decodes.push(d); return image; },
    mountRenderer: async (_canvas, _frame, options) => { options.onTier("T1");
      const engine = { disposed: 0, dispose() { this.disposed++; } }; engines.push(engine); return engine; },
    onState: s => states.push(s),
  });
  const overlay = [{ src: "synthetic-deferred-layer" }];
  const a = selectVisual(selected()), b = selectVisual(selected(snapshot(2, { scope: "b".repeat(64) })));
  const old = controller.present({ ...a, layers: overlay }); await settle();
  const next = controller.present({ ...b, layers: overlay }); await settle();
  decodes[1].resolve(); await next;
  assert.equal(container.children[1], images[1]); assert.equal(engines[0].disposed, 1);
  decodes[0].resolve(); await old;
  assert.equal(container.children[1], images[1]); assert.equal(container.children.includes(images[0]), false);
  assert.equal(states.at(-1).token, b.token);
});
