// The R05 regression cases are carried forward against the R06 entry;
// these are compatibility tests, not new independent acceptance evidence.
import test from 'node:test';
import assert from 'node:assert/strict';
import { projectVisual, REVIEWED_VISUAL_IDENTITY } from '../index.mjs';

// Public wire component fixtures. PG/HTTP and real browser rendering are
// independent host integration evidence, not claimed by this test file.
function experience({ revision = 2, cleared = false, known = true, current = known && !cleared } = {}) {
  const identity = { saveId: 'game-' + 'a'.repeat(64), branchId: 'root', ...REVIEWED_VISUAL_IDENTITY };
  const clue = { id: 'clue_rockslide', label: '落石堵槽' };
  const view = { schemaVersion: 1, ...identity, revision, gameMinute: 300 + revision * 15,
    place: { id: 'loc_wangqitai', label: '望气台' }, sublocationId: null,
    obstacleCleared: cleared, quest: cleared ? [{ id: 'quest_first_clearance', status: 'completed' }] : [],
    knownFacts: known ? [clue] : [], currentFacts: current ? [clue] : [],
    visibleObjects: [{ id: 'obstacle_rockslide', label: '落石' }] };
  view.sceneSpec = { schemaVersion: 0, clearance: cleared,
    stand: { ...identity, revision, placeId: view.place.id, gameMinute: view.gameMinute, sublocationId: null },
    visibleObjects: structuredClone(view.visibleObjects),
    anchors: current ? [{ id: 'fact:clue_rockslide', kind: 'fact', factId: 'clue_rockslide', objectId: 'obstacle_rockslide', label: '落石堵槽' }] : [],
    cameraFamilies: [{ id: 'detail' }], light: { sun: { altitudeDeg: 20, azimuthDeg: 100 } } };
  return { schemaVersion: 1, identity, revision, view, story: { items: [], nextBefore: null }, actions: [] };
}

test('current blocked observation includes reviewed flock; public clearance retires old coordinates and describes incomplete bird rendering', () => {
  const before = projectVisual(experience()), after = projectVisual(experience({ revision: 5, cleared: true }));
  assert.equal(before.eligible, true); assert.equal(before.frame.cleared, false);
  assert.equal(before.plate, '/tianguang/loc_wangqitai/detail');
  assert.equal(before.layers[0].src, '/tianguang/loc_wangqitai/detail.flock.webp');
  assert.equal(after.eligible, true); assert.equal(after.frame.cleared, true); assert.deepEqual(after.layers, []);
  assert.equal(after.plate, '/tianguang/loc_wangqitai-cleared/detail');
  assert(after.caption.includes('清障后的鸟群位置尚未呈现'));
  assert.notEqual(before.token, after.token);
});

test('unknown and remembered-only states do not acquire current blocked pictures; authorized negative knowledge still works', () => {
  assert.equal(projectVisual(experience({ known: false })).eligible, false);
  assert.equal(projectVisual(experience({ known: true, current: false })).eligible, false);
  assert.equal(projectVisual(experience({ known: false, cleared: true })).eligible, true);
  const noAnchor = experience(); noAnchor.view.sceneSpec.anchors = [];
  assert.equal(projectVisual(noAnchor).eligible, false);
  const noObject = experience(); noObject.view.visibleObjects = [];
  assert.equal(projectVisual(noObject).eligible, false);
});

test('save/rule/Canon/artifact/root/revision/place/time must bind across outer view and SceneSpec', () => {
  for (const field of ['saveId', 'branchId', 'ruleVersion', 'canonVersion', 'canonArtifactHash']) {
    for (const target of ['view', 'stand']) {
      const input = experience(); (target === 'view' ? input.view : input.view.sceneSpec.stand)[field] = 'different';
      assert.equal(projectVisual(input).eligible, false, field + '/' + target);
    }
  }
  for (const field of ['revision', 'gameMinute', 'placeId', 'sublocationId']) {
    const input = experience(); input.view.sceneSpec.stand[field] = 'different';
    assert.equal(projectVisual(input).eligible, false, field);
  }
  const input = experience(); assert.equal(projectVisual(input, { ...input.identity, saveId: 'game-' + 'b'.repeat(64) }).eligible, false);
});

test('all three public clearance witnesses must agree; duplicated/contradictory current facts fail closed', () => {
  for (const modify of [input => { input.view.quest = []; }, input => { input.view.obstacleCleared = false; },
    input => { input.view.sceneSpec.clearance = false; }, input => { input.view.quest.push({ id: 'quest_first_clearance', status: 'active' }); }]) {
    const input = experience({ cleared: true }); modify(input);
    assert.equal(projectVisual(input).eligible, false);
  }
  assert.equal(projectVisual(experience({ cleared: true, current: true })).eligible, false);
  const duplicate = experience(); duplicate.view.currentFacts.push({ ...duplicate.view.currentFacts[0] });
  assert.equal(projectVisual(duplicate).eligible, false);
});

test('scope remains one reviewed place/detail and unchanged rule semantics; invalid solar positions never render', () => {
  const ferry = experience(); ferry.view.place.id = 'loc_luhuadu'; ferry.view.sceneSpec.stand.placeId = 'loc_luhuadu';
  assert.equal(projectVisual(ferry).reason, 'UNSUPPORTED_PLACE');
  const wideOnly = experience(); wideOnly.view.sceneSpec.cameraFamilies = [{ id: 'wide' }];
  assert.equal(projectVisual(wideOnly).eligible, false);
  const alternate = experience();
  for (const value of [alternate.identity, alternate.view, alternate.view.sceneSpec.stand]) value.ruleVersion = 'new-unaudited-rule';
  assert.equal(projectVisual(alternate).reason, 'UNREVIEWED_RULE_IDENTITY');
  for (const sun of [{ altitudeDeg: NaN, azimuthDeg: 0 }, { altitudeDeg: 91, azimuthDeg: 0 },
    { altitudeDeg: 10, azimuthDeg: 360 }, { altitudeDeg: 10, azimuthDeg: -1 }]) {
    const input = experience(); input.view.sceneSpec.light.sun = sun;
    assert.equal(projectVisual(input).eligible, false);
  }
});

test('same-revision late prose and unused private-shaped fields do not churn a picture or leak through token', () => {
  const a = experience(), b = experience();
  b.story.items = [{ text: '后来落盘的原文', receipt: { privatePlaceholder: 'not-read' } }];
  b.privateState = { secret: 'do-not-export' }; b.view.sceneSpec.light.sun.privateSeed = 'do-not-export';
  const first = projectVisual(a), second = projectVisual(b);
  assert.deepEqual(first, second);
  assert(!JSON.stringify(second).includes('do-not-export'));
  assert(Buffer.byteLength(JSON.stringify(second)) < 8192);
});

test('projection is immutable and input stays untouched; a former capture carries its own revision without becoming a new view', () => {
  const input = experience(), before = structuredClone(input), output = projectVisual(input);
  assert.deepEqual(input, before); assert(Object.isFrozen(output.frame.sun)); assert(!Object.isFrozen(input));
  const later = projectVisual(experience({ revision: 5, cleared: true }));
  assert.equal(output.sourceRevision, 2); assert.equal(later.sourceRevision, 5);
  const relabeled = experience({ revision: 5 }); relabeled.view.sceneSpec.stand.revision = 2;
  assert.equal(projectVisual(relabeled).eligible, false);
});

test('invalid top-level values return an ineligible plan without inventing scope', () => {
  for (const input of [null, undefined, [], {}, { schemaVersion: 1, revision: -1 }, { schemaVersion: 1, revision: 0, identity: null }]) {
    const result = projectVisual(input);
    assert.equal(result.eligible, false); assert.equal(result.identity, null);
    assert.equal(result.token, undefined);
  }
});
