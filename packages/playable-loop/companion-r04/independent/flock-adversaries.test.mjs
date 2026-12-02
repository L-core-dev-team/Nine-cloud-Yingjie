import test from 'node:test';
import assert from 'node:assert/strict';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';

// Independent COMPONENT evidence. F1 executes actual policy against actual
// upstream sceneSpec/readView. F2 executes the actual presentation controller
// at a synthetic authorized-selection and controlled image.decode boundary;
// it does not claim browser/GPU execution. In particular, omission of the old
// blocked-coordinate flock after clearance DOES NOT establish bird absence.
const main = process.env.R04_UPSTREAM_CHECKOUT, directory = process.env.R04_POLICY_DIRECTORY;
if (!main || !directory) throw Error('Set R04_UPSTREAM_CHECKOUT and R04_POLICY_DIRECTORY');
const load = path => import(pathToFileURL(path).href);
const { selectVisual } = await load(resolve(directory, 'policy.mjs'));
const { createVisualController } = await load(resolve(directory, 'visual-controller.mjs'));
const candidate = JSON.parse(readFileSync(resolve(directory, 'candidate.json')));
const { sceneSpec } = await load(resolve(main, 'packages/scene/src/index.ts'));
const { readView } = await load(resolve(main, 'apps/web/src/tianguang/director.ts'));
const flock = '/tianguang/loc_wangqitai/detail.flock.webp';
const expectedLayer = { src: flock, kind: 'flock', alt: '石上停着灰羽鸦', brightness: 1 };

function snapshot(revision, { cleared = false, known = true, current = known && !cleared, scope = 'a'.repeat(64) } = {}) {
  const saveId = 'game-' + 'a'.repeat(64);
  const identity = { saveId, branchId: 'root', ruleVersion: candidate.ruleVersion,
    canonVersion: candidate.canonVersion, canonArtifactHash: candidate.canonArtifactHash, upstreamTree: candidate.upstreamTree };
  const clue = { id: 'clue_rockslide', label: '落石堵槽' };
  const raw = { ...identity, schemaVersion: 1, revision, gameMinute: 315 + revision * 15,
    place: { id: 'loc_wangqitai', label: '望气台' }, sublocationId: null,
    obstacleCleared: cleared, quest: cleared ? [{ id: 'quest_first_clearance', status: 'completed', rewardClaimed: false }] : [],
    knownFacts: known ? [clue] : [], currentFacts: current ? [clue] : [],
    visibleObjects: [{ id: 'obstacle_rockslide', label: '渡槽落石' }], presentNpcs: [], factExcerpts: {} };
  raw.sceneSpec = sceneSpec(raw, 'independent-r04-flock');
  const view = readView(raw, revision, 'root', 'loc_wangqitai', identity);
  assert.ok(view);
  return { scope, saveId, revision, identity, view, capturedAt: '2026-12-02T00:00:00.000Z' };
}
function select(now, old = now, mode = 'current') {
  return selectVisual({ current: now, capture: { view: old.view, capturedAt: old.capturedAt }, revision: old.revision,
    mode, camera: 'detail' });
}
const deferred = () => { let resolve; const promise = new Promise(r => { resolve = r; }); return { promise, resolve }; };
const tick = () => new Promise(resolve => setImmediate(resolve));

test('F1 the current public rockslide clue authorizes the existing blocked-coordinate flock; history retains it, unknown and cleared ground do not reuse it', () => {
  const bytes = readFileSync(resolve(main, 'art/tianguang/runtime/loc_wangqitai/detail.flock.webp'));
  assert.equal(createHash('sha256').update(bytes).digest('hex'),
    '25643b0f3df522e6a9f31379b366e355aa22ced0e256a875a2cc111d62ae83f1');
  const blocked = snapshot(2), cleared = snapshot(5, { cleared: true });
  const current = select(blocked);
  assert.equal(current.eligible, true);
  assert.deepEqual(current.layers.map(layer => layer.src), [flock],
    'clue_rockslide explicitly describes grey crows on the rocks; the reviewed blocked picture must include its existing flock layer');
  const past = select(cleared, blocked, 'history');
  assert.equal(past.eligible, true);
  assert.equal(past.mode, 'history');
  assert.deepEqual(past.layers.map(layer => layer.src), [flock]);
  const clearedGround = select(cleared);
  assert.equal(clearedGround.eligible, true, 'This candidate still admits a specifically labeled partial terrain view');
  assert.ok(!clearedGround.layers.some(layer => layer.src === flock),
    'Coordinates for the old blocked stones must not be pasted onto the changed ground; this does NOT claim no birds exist');
  assert.equal(select(snapshot(2, { known: false })).eligible, false);
  assert.equal(select(snapshot(5, { known: true, current: false })).eligible, false);
});

test('F2 a delayed flock decode cannot attach after auth-scope replacement or after selecting cleared ground', async () => {
  const children = [], mounts = [], layers = [], states = [];
  const container = { style: {}, children,
    replaceChildren(...items) { this.children = [...items]; }, append(...items) { this.children.push(...items); } };
  let canvasId = 0;
  const controller = createVisualController({ container, onState: state => states.push(structuredClone(state)),
    createCanvas: () => ({ kind: 'canvas', id: ++canvasId }),
    createLayer: spec => { const wait = deferred(); const image = { kind: 'image', spec, wait, decode: () => wait.promise }; layers.push(image); return image; },
    async mountRenderer(canvas, frame, options) { const row = { canvas, frame, options, disposed: 0 };
      mounts.push(row); options.onTier('T1'); return { async update() {}, dispose() { row.disposed++; } }; } });
  // The controller accepts a presentation plan. Supplying the expected layer
  // here isolates the asynchronous boundary even on the pre-fix policy; F1
  // separately catches that policy's missing layer. No source fact is altered.
  const withExpectedLayer = value => ({ ...value, layers: [expectedLayer],
    token: value.token + ':independent-expected-flock' });
  const old = snapshot(2), nextScope = snapshot(2, { scope: 'b'.repeat(64) });
  const oldPending = controller.present(withExpectedLayer(select(old))); await tick();
  assert.equal(layers.length, 1);
  assert.equal(container.style.visibility, 'hidden');
  controller.clear('AUTH_SCOPE_CHANGED');
  const nextPending = controller.present(withExpectedLayer(select(nextScope))); await tick();
  assert.equal(layers.length, 2);
  layers[1].wait.resolve(); await nextPending;
  assert.equal(container.style.visibility, 'visible');
  const nextChildren = [...container.children], nextToken = states.at(-1).token;
  layers[0].wait.resolve(); await oldPending;
  assert.deepEqual(container.children, nextChildren);
  assert.equal(states.at(-1).token, nextToken);
  assert.ok(!container.children.includes(layers[0]));
  assert.equal(mounts[0].options.signal.aborted, true);
  assert.equal(mounts[0].disposed, 1);

  const laterBlocked = snapshot(3, { scope: 'b'.repeat(64) });
  const delayed = controller.present(withExpectedLayer(select(laterBlocked))); await tick();
  assert.equal(layers.length, 3);
  const clearPlan = select(snapshot(5, { scope: 'b'.repeat(64), cleared: true }));
  await controller.present(clearPlan);
  const clearedChildren = [...container.children];
  assert.equal(clearedChildren.length, 1, 'The selected cleared terrain has only its canvas, no old-position flock');
  layers[2].wait.resolve(); await delayed;
  assert.deepEqual(container.children, clearedChildren);
  assert.equal(states.at(-1).token, clearPlan.token);
  assert.ok(!container.children.includes(layers[2]));
  controller.dispose();
});
