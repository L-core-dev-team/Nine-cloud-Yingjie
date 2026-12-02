import test from 'node:test';
import assert from 'node:assert/strict';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';

// Independent COMPONENT counterexample informed by direct inspection of the
// pinned base WEBP. The image bytes are authentic. There is no browser in this
// test, and an image hash alone is NOT an assertion of semantic correctness.
const main = process.env.R04_UPSTREAM_CHECKOUT;
const policyDirectory = process.env.R04_POLICY_DIRECTORY;
if (!main || !policyDirectory) throw Error('Set R04_UPSTREAM_CHECKOUT and R04_POLICY_DIRECTORY');
const load = path => import(pathToFileURL(path).href);
const { selectVisual } = await load(resolve(policyDirectory, 'policy.mjs'));
const candidate = JSON.parse(readFileSync(resolve(policyDirectory, 'candidate.json')));
const { sceneSpec } = await load(resolve(main, 'packages/scene/src/index.ts'));
const { readView } = await load(resolve(main, 'apps/web/src/tianguang/director.ts'));

test('I9 a visible rock pile in the authentic ferry-wide plate is not authorized by ferry-only knowledge', () => {
  const saveId = 'game-' + 'a'.repeat(64), revision = 1;
  const identity = { saveId, branchId: 'root', ruleVersion: candidate.ruleVersion,
    canonVersion: candidate.canonVersion, canonArtifactHash: candidate.canonArtifactHash,
    upstreamTree: candidate.upstreamTree };
  const facts = [{ id: 'clue_ferry_stuck', label: '渡槽淤浅' }];
  const raw = { ...identity, schemaVersion: 1, revision, gameMinute: 315,
    place: { id: 'loc_luhuadu', label: '芦花渡' }, sublocationId: null,
    obstacleCleared: false, quest: [], knownFacts: facts, currentFacts: facts,
    visibleObjects: [{ id: 'obj_ferry', label: '渡船' }, { id: 'obj_ferry_gear', label: '渡船绳具' }],
    presentNpcs: [], factExcerpts: {} };
  raw.sceneSpec = sceneSpec(raw, 'independent-r04-asset-scope');
  const view = readView(raw, revision, 'root', 'loc_luhuadu', identity);
  assert.ok(view);
  assert.deepEqual(view.currentFacts.map(f => f.id), ['clue_ferry_stuck']);
  assert.ok(!view.spec.visibleObjects.some(o => o.id === 'obstacle_rockslide'));
  const authenticPlate = readFileSync(resolve(main, 'art/tianguang/runtime/loc_luhuadu/wide.webp'));
  assert.equal(createHash('sha256').update(authenticPlate).digest('hex'),
    'd21ccd0f794ad8dcb71fe7dc9bc2cb36c1c8c0bf546d2f7e3bbf901f916a3d93');
  const current = { scope: 'a'.repeat(64), saveId, revision, identity, view };
  const decision = selectVisual({ current, capture: { view, capturedAt: '2026-12-02T00:00:00.000Z' },
    revision, mode: 'current', camera: 'wide' });
  assert.equal(decision.eligible, false,
    'The wide image contains the obstacle rock pile which this view has not authorized; matching ferry knowledge does not certify all depicted objects');
});
