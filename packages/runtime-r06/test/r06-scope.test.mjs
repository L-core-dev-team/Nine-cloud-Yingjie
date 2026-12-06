import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { projectVisual, R06_VISUAL_IDENTITY, REVIEWED_VISUAL_IDENTITY } from '../index.mjs';
import { projectVisual as oldProjectVisual } from '../../runtime-r05/index.mjs';

function experience({ cleared = false, current = !cleared, revision = 2 } = {}) {
  const identity = { saveId: 'game-' + '6'.repeat(64), branchId: 'root', ...R06_VISUAL_IDENTITY };
  const clue = { id: 'clue_rockslide', label: '落石堵槽' }, object = { id: 'obstacle_rockslide', label: '落石' };
  const view = { schemaVersion: 1, ...identity, revision, gameMinute: 300 + revision,
    place: { id: 'loc_wangqitai' }, sublocationId: null, obstacleCleared: cleared,
    quest: cleared ? [{ id: 'quest_first_clearance', status: 'completed' }] : [],
    knownFacts: [clue], currentFacts: current ? [clue] : [], visibleObjects: [object] };
  view.sceneSpec = { schemaVersion: 0, clearance: cleared,
    stand: { ...identity, revision, placeId: 'loc_wangqitai', gameMinute: view.gameMinute, sublocationId: null },
    visibleObjects: [object], anchors: current ? [{ kind: 'fact', factId: 'clue_rockslide', objectId: 'obstacle_rockslide' }] : [],
    cameraFamilies: [{ id: 'detail' }], light: { sun: { altitudeDeg: 20, azimuthDeg: 100 } } };
  return { schemaVersion: 1, identity, revision, view, actions: [], story: { items: [], nextBefore: null } };
}
function rebind(input, values) { for (const row of [input.identity, input.view, input.view.sceneSpec.stand]) Object.assign(row, values); }

test('R05 rejects the R06 rule; R06 explicitly admits only unchanged blocked/cleared detail rendering', () => {
  for (const cleared of [false, true]) {
    const input = experience({ cleared }), before = structuredClone(input);
    assert.equal(oldProjectVisual(input).reason, 'UNREVIEWED_RULE_IDENTITY');
    const current = projectVisual(input); assert.equal(current.eligible, true);
    const oldInput = structuredClone(input); rebind(oldInput, REVIEWED_VISUAL_IDENTITY);
    const old = oldProjectVisual(oldInput);
    for (const key of ['frame', 'plate', 'layers', 'caption']) assert.deepEqual(current[key], old[key]);
    assert.notEqual(current.token, old.token); assert.deepEqual(input, before);
    assert(Buffer.byteLength(JSON.stringify(current)) < 8192);
  }
});

test('the new tuple preserves unknown, remembered-only and explicit-clearance distinctions', () => {
  const unknown = experience({ current: false }); unknown.view.knownFacts = [];
  assert.equal(projectVisual(unknown).eligible, false);
  assert.equal(projectVisual(experience({ current: false })).reason, 'NO_CURRENT_BLOCKED_WITNESS');
  const knownNegative = experience({ cleared: true }); knownNegative.view.knownFacts = [];
  assert.equal(projectVisual(knownNegative).eligible, true);
  const stale = experience({ cleared: true, current: true });
  assert.equal(projectVisual(stale).reason, 'PUBLIC_FACT_CONFLICT');
  const missing = experience({ cleared: true }); missing.view.quest = [];
  assert.equal(projectVisual(missing).reason, 'PUBLIC_CLEARANCE_MISMATCH');
});

test('rule, Canon and artifact are exact tuples, never a version prefix or transferable approval', () => {
  for (const values of [{ ruleVersion: 'prologue-v1.3-transcendence-r06-candidate-extra' },
    { ruleVersion: 'prologue-v1.3' }, { canonVersion: 'other' }, { canonArtifactHash: 'sha256:' + 'a'.repeat(64) }]) {
    const input = experience(); rebind(input, values);
    assert.equal(projectVisual(input).reason, 'UNREVIEWED_RULE_IDENTITY');
  }
  const mismatch = experience(); mismatch.view.sceneSpec.stand.ruleVersion = REVIEWED_VISUAL_IDENTITY.ruleVersion;
  assert.equal(projectVisual(mismatch).reason, 'IDENTITY_MISMATCH');
});

test('a ferry conversation cannot authorize a ferry picture, other place, wide camera or old time', () => {
  const ferry = experience(); ferry.view.place.id = 'loc_luhuadu'; ferry.view.sceneSpec.stand.placeId = 'loc_luhuadu';
  ferry.story.items = [{ receipt: { decision: { events: [{ type: 'talk.occurred', payload: { ferryWitness: {
    schemaVersion: 1, locationId: 'loc_luhuadu', ferryState: 'clear', observedAtMinute: 302, atRevision: 2,
  } } }] } } }];
  assert.equal(projectVisual(ferry).reason, 'UNSUPPORTED_PLACE');
  const wide = experience(); wide.view.sceneSpec.cameraFamilies = [{ id: 'wide' }];
  assert.equal(projectVisual(wide).reason, 'FRAME_UNAVAILABLE');
  for (const field of ['revision', 'gameMinute']) {
    const stale = experience(); stale.view.sceneSpec.stand[field]--;
    assert.equal(projectVisual(stale).reason, 'IDENTITY_MISMATCH');
  }
});

test('same-revision historical witness/prose changes do not substitute for the current scene or churn its token', () => {
  const input = experience(), original = projectVisual(input);
  input.story.items = [{ text: '旧渡船的记忆', receipt: { decision: { events: [{ type: 'talk.occurred', payload: {
    ferryWitness: { ferryState: 'aground', atRevision: 1 }, hiddenState: 'never-export-this',
  } }] } } }];
  input.privateState = { ferryState: 'clear', secret: 'never-export-this' };
  assert.deepEqual(projectVisual(input), original);
  assert(!JSON.stringify(original).includes('never-export-this'));
  assert.notEqual(projectVisual(experience({ revision: 3 })).token, original.token);
});

test('exact R06 entry bytes execute without dependency resolution', async () => {
  const source = await readFile(new URL('../index.mjs', import.meta.url));
  const loaded = await import('data:text/javascript;base64,' + source.toString('base64'));
  assert.deepEqual(loaded.projectVisual(experience()), projectVisual(experience()));
});
