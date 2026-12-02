import test from 'node:test';
import assert from 'node:assert/strict';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { readFileSync } from 'node:fs';

// Final narrowed-scope COMPONENT adversaries, written by a nonimplementer.
// Original wide-scope eight PASS and the asset-scope red/green are retained
// separately; these updated fixtures are not the same frozen test bytes.
// Independent COMPONENT adversaries, written by a nonimplementer. The real
// pinned upstream sceneSpec/readView, actual R03 session/adapter, and actual R04
// policy/controller run. The public wire fixtures and asynchronous GPU/DOM
// boundary are synthetic. This is NOT a native PG or browser execution claim.
const yj = process.env.R04_YINGJIE_CHECKOUT;
const main = process.env.R04_UPSTREAM_CHECKOUT;
if (!yj || !main) throw Error('Set R04_YINGJIE_CHECKOUT and R04_UPSTREAM_CHECKOUT');
const load = (root, path) => import(pathToFileURL(resolve(root, path)).href);
const { selectVisual, validatePublicView } = await load(yj, 'packages/playable-loop/companion-r04/policy.mjs');
const { createVisualController } = await load(yj, 'packages/playable-loop/companion-r04/visual-controller.mjs');
const { createViewSession } = await load(yj, 'packages/playable-loop/companion-r03/client.mjs');
const { createReader } = await load(yj, 'packages/playable-loop/companion-r03/adapter.mjs');
const { sceneSpec } = await load(main, 'packages/scene/src/index.ts');
const { readView } = await load(main, 'apps/web/src/tianguang/director.ts');
const candidate = JSON.parse(readFileSync(resolve(yj, 'packages/playable-loop/companion-r04/candidate.json')));
const saveA = 'game-' + 'a'.repeat(64), saveB = 'game-' + 'b'.repeat(64);
const scopeA = 'a'.repeat(64), scopeB = 'b'.repeat(64);
const identity = saveId => ({ saveId, branchId: 'root', ruleVersion: candidate.ruleVersion,
  canonVersion: candidate.canonVersion, canonArtifactHash: candidate.canonArtifactHash,
  upstreamTree: candidate.upstreamTree });
const execution = { head: candidate.upstreamReferenceCommit, tree: candidate.upstreamTree,
  sourceDigest: candidate.upstreamSourceDigest };

function publicView(revision, { saveId = saveA, place = 'loc_wangqitai', sub = null,
  cleared = false, known = true, current = known && !cleared, minute = 300 + revision * 15 } = {}) {
  const loc = place === 'loc_luhuadu';
  const clue = { id: loc ? 'clue_ferry_stuck' : 'clue_rockslide', label: loc ? '曾见渡船受阻' : '曾见落石阻路' };
  const visibleObjects = [{ id: loc ? 'obj_ferry' : 'obstacle_rockslide', label: loc ? '渡船' : '渡槽落石' }];
  const view = { ...identity(saveId), schemaVersion: 1, revision, gameMinute: minute,
    place: { id: place, label: loc ? '芦花渡' : '望气台' }, sublocationId: sub,
    obstacleCleared: cleared, quest: cleared ? [{ id: 'quest_first_clearance', status: 'completed', rewardClaimed: false }] : [],
    knownFacts: known ? [clue] : [], currentFacts: current ? [clue] : [], visibleObjects,
    presentNpcs: [], factExcerpts: {}, currentObservation: null };
  view.sceneSpec = sceneSpec(view, 'independent-r04-public-fixture');
  return view;
}
function snapshot(revision = 1, options = {}) {
  const raw = publicView(revision, options), id = identity(options.saveId ?? saveA);
  const view = readView(raw, revision, 'root', raw.place.id, id);
  assert.ok(view, 'Fixture must pass the actual upstream public View validator');
  return { scope: options.scope ?? scopeA, saveId: id.saveId, revision, identity: id, view,
    capturedAt: '2026-12-02T00:00:00.000Z', execution, candidate: candidate.status,
    story: { items: revision ? [{ revision, turnId: 'independent-r04-turn-' + revision,
      text: options.text === undefined ? '原始正文 R' + revision : options.text, source: 'deterministic' }] : [], nextBefore: null } };
}
function selection(live, captured = live, mode = 'current', camera = 'detail') {
  return selectVisual({ current: live, capture: { view: captured.view, capturedAt: captured.capturedAt },
    revision: captured.revision, mode, camera });
}
const deferred = () => { let resolve, reject; const promise = new Promise((a, b) => { resolve = a; reject = b; }); return { promise, resolve, reject }; };

function harness({ delayedMount = false, delayedLayer = false } = {}) {
  const mounts = [], layers = [], states = [];
  const container = { style: {}, children: [], replaceChildren(...items) { this.children = [...items]; },
    append(...items) { this.children.push(...items); } };
  let canvasId = 0;
  const controller = createVisualController({ container, onState: state => states.push(structuredClone(state)),
    createCanvas: () => ({ kind: 'canvas', id: ++canvasId }),
    createLayer: spec => { const wait = deferred(); const layer = { kind: 'image', spec, wait, decode: () => delayedLayer ? wait.promise : Promise.resolve() }; layers.push(layer); return layer; },
    mountRenderer: (canvas, frame, options) => {
      const wait = deferred(); const row = { canvas, frame: structuredClone(frame), options, wait, disposed: 0,
        engine: { async update() {}, dispose() { row.disposed++; } } };
      mounts.push(row);
      if (!delayedMount) { options.onTier('T1'); return Promise.resolve(row.engine); }
      return wait.promise;
    } });
  return { controller, container, mounts, layers, states };
}
const tick = () => new Promise(resolve => setImmediate(resolve));

test('V1 a genuine captured past stays drawable after clearance, but cannot be silently promoted to current', () => {
  const old = snapshot(1), now = snapshot(4, { cleared: true });
  const historic = selection(now, old, 'history');
  assert.equal(historic.eligible, true);
  assert.equal(historic.frame.cleared, false);
  assert.equal(historic.mode, 'history');
  assert.equal(historic.revision, 1);
  assert.equal(selection(now).eligible, true, 'Do not solve safety by rejecting the known-clear positive control');
  assert.equal(selection(now).frame.cleared, true);
  assert.equal(selection(now, old, 'current').eligible, false);
  assert.notEqual(historic.token, selection(now).token);
  assert.equal(selectVisual({ current: now, capture: null, revision: 2, mode: 'history' }).eligible, false,
    'Archive-only text must not acquire a picture reconstructed from current state');
});

test('V2 unknown, remembered-only and current blockage are different public states; positive and negative knowledge both remain usable', () => {
  for (const place of ['loc_wangqitai']) {
    assert.equal(selection(snapshot(0, { place, known: false })).eligible, false);
    assert.equal(selection(snapshot(4, { place, known: true, current: false })).eligible, false,
      'Historical knowledge alone cannot authorize a current blocked plate');
    assert.equal(selection(snapshot(1, { place })).eligible, true, 'Known current blockage is a positive control');
    assert.equal(selection(snapshot(4, { place, cleared: true, known: false })).eligible, true,
      'Public clearance may authorize its plate even without a prior blocked observation');
  }
  const ferryOnly = snapshot(2, { place: 'loc_luhuadu', sub: 'subloc_ferry_berm' });
  assert.equal(selection(ferryOnly).eligible, false);
  assert.equal(selection(ferryOnly, ferryOnly, 'current', 'wide').eligible, false,
    'The ferry plate contains an obstacle pile unsupported by ferry-only evidence');
  const supported = snapshot(2);
  assert.equal(selection(supported, supported, 'current', 'wide').eligible, false);
  assert.equal(selection(supported, supported, 'current', 'interaction').eligible, false);
});

test('V3 an authorized picture belongs to its exact save, rule, Canon, artifact, tree, revision and opaque session', () => {
  const base = snapshot(1);
  const changes = [ ['saveId', saveB], ['branchId', 'different-branch'], ['ruleVersion', 'other-rule'],
    ['canonVersion', 'other-canon'], ['canonArtifactHash', 'sha256:' + 'f'.repeat(64)], ['upstreamTree', 'f'.repeat(40)] ];
  for (const [key, value] of changes) {
    const bad = structuredClone(base); bad.identity[key] = value;
    assert.equal(selection(bad).eligible, false, 'identity mismatch: ' + key);
  }
  for (const key of ['saveId', 'branchId', 'ruleVersion', 'canonVersion', 'canonArtifactHash']) {
    const bad = structuredClone(base); bad.view.spec.stand[key] = 'mismatched-inner-' + key;
    assert.equal(selection(bad).eligible, false, 'captured stand mismatch: ' + key);
  }
  const laterScope = snapshot(1, { scope: scopeB });
  assert.equal(selection(laterScope).eligible, true);
  assert.notEqual(selection(base).token, selection(laterScope).token,
    'Identical plates at identical revisions in a different auth scope still need different presentation ownership');
});

test('V4 malformed clearance cannot exploit the upstream readView schema gap through the actual adapter', async () => {
  async function read(raw) {
    return createReader({ readView, execution, validatePublicView, sessionKey: Buffer.alloc(32, 23),
      fetchImpl: async url => new Response(JSON.stringify(url.endsWith('/view') ? raw : { items: [], nextBefore: null }),
        { headers: { 'Content-Type': 'application/json' } }) })(saveA, 'jx_session=r04-independent-public-fixture');
  }
  await read(publicView(4, { cleared: true }));
  await read(publicView(1));
  const missing = publicView(1); delete missing.sceneSpec.clearance;
  assert.ok(readView(missing, 1, 'root', 'loc_wangqitai', identity(saveA)), 'Demonstrate the actual legacy reader still accepts this shape');
  await assert.rejects(read(missing), /PUBLIC_CLEARANCE/);
  const wrong = publicView(4, { cleared: true }); wrong.obstacleCleared = false;
  assert.ok(readView(wrong, 4, 'root', 'loc_wangqitai', identity(saveA)));
  await assert.rejects(read(wrong), /PUBLIC_CLEARANCE/);
  const unconfirmed = publicView(4, { cleared: true }); unconfirmed.quest = [];
  await assert.rejects(read(unconfirmed), /PUBLIC_CLEARANCE/);
  const contradictory = snapshot(4, { cleared: true, current: true });
  assert.equal(selection(contradictory).eligible, false);
});

test('V5 older-ticket same-revision prose enrichment preserves the already selected picture and renderer', async () => {
  const session = createViewSession(), h = harness();
  const ticketOld = session.begin(saveA), ticketNew = session.begin(saveA);
  session.accept(ticketNew, snapshot(4, { cleared: true, text: null }));
  const before = selectVisual({ current: session.current, capture: session.entry(4).capture, revision: 4, mode: 'current' });
  await h.controller.present(before);
  const late = snapshot(4, { cleared: true, text: '后来保存的本回合原正文' });
  late.view.place = '同一修订旧请求的展示标签';
  assert.equal(session.accept(ticketOld, late), true);
  assert.equal(session.entry(4).text, '后来保存的本回合原正文');
  const after = selectVisual({ current: session.current, capture: session.entry(4).capture, revision: 4, mode: 'current' });
  assert.equal(after.token, before.token);
  await h.controller.present(after);
  assert.equal(h.mounts.length, 1, 'Adding prose does not tear down or replace the current picture');
  assert.equal(h.container.style.visibility, 'visible');
  h.controller.dispose();
});

test('V6 a delayed old renderer cannot paint over a newer clearance or an explicitly selected historical capture', async () => {
  const h = harness({ delayedMount: true });
  const old = snapshot(1), now = snapshot(4, { cleared: true });
  const oldPending = h.controller.present(selection(old));
  const newPending = h.controller.present(selection(now));
  assert.equal(h.mounts[0].options.signal.aborted, true);
  h.mounts[1].options.onTier('T1'); h.mounts[1].wait.resolve(h.mounts[1].engine); await newPending;
  assert.equal(h.container.children[0], h.mounts[1].canvas);
  h.mounts[0].options.onTier('T2'); h.mounts[0].wait.resolve(h.mounts[0].engine); await oldPending;
  assert.equal(h.mounts[0].disposed, 1);
  assert.equal(h.container.children[0], h.mounts[1].canvas);
  assert.equal(h.states.at(-1).revision, 4);
  const historyPending = h.controller.present(selection(now, old, 'history'));
  assert.equal(h.container.style.visibility, 'hidden');
  h.mounts[2].options.onTier('T1'); h.mounts[2].wait.resolve(h.mounts[2].engine); await historyPending;
  assert.equal(h.states.at(-1).mode, 'history');
  assert.equal(h.states.at(-1).revision, 1);
  assert.equal(h.container.children[0], h.mounts[2].canvas);
  h.controller.dispose();
});

test('V7 late image loading cannot revive an invalidated auth scope even when the new scope uses the exact same plate', async () => {
  const h = harness({ delayedMount: true });
  const old = snapshot(1), newer = snapshot(1, { scope: scopeB });
  assert.equal(selection(old).plate, selection(newer).plate);
  assert.notEqual(selection(old).token, selection(newer).token);
  const oldPending = h.controller.present(selection(old));
  assert.equal(h.container.style.visibility, 'hidden');
  h.controller.clear('AUTH_SCOPE_CHANGED');
  assert.equal(h.container.children.length, 0);
  const newPending = h.controller.present(selection(newer));
  h.mounts[1].options.onTier('T1'); h.mounts[1].wait.resolve(h.mounts[1].engine); await newPending;
  const acceptedChildren = [...h.container.children], acceptedToken = h.states.at(-1).token;
  h.mounts[0].options.onTier('T2'); h.mounts[0].wait.resolve(h.mounts[0].engine); await oldPending;
  assert.deepEqual(h.container.children, acceptedChildren);
  assert.equal(h.states.at(-1).token, acceptedToken);
  assert.equal(h.mounts[0].disposed, 1);
  assert.equal(h.mounts[0].options.signal.aborted, true);
  h.controller.dispose();
});

test('V8 an unknown or failed new selection immediately removes the old current image while text remains independently available', async () => {
  const h = harness({ delayedMount: true });
  const known = snapshot(1), initial = h.controller.present(selection(known));
  h.mounts[0].options.onTier('T1'); h.mounts[0].wait.resolve(h.mounts[0].engine); await initial;
  assert.equal(h.container.style.visibility, 'visible');
  await h.controller.present(selection(snapshot(2, { current: false })));
  assert.equal(h.container.style.visibility, 'hidden');
  assert.equal(h.container.children.length, 0);
  const next = snapshot(4, { cleared: true }), pending = h.controller.present(selection(next));
  h.mounts[1].wait.reject(Error('synthetic plate decode failure')); await pending;
  assert.equal(h.container.style.visibility, 'hidden');
  assert.equal(h.container.children.length, 0);
  assert.equal(h.states.at(-1).status, 'text');
  assert.equal(next.story.items[0].text, '原始正文 R4', 'Renderer failure cannot mutate the source story');
  h.controller.dispose();
});
