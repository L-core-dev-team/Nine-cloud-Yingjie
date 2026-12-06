/** R06 candidate: a read-only public visual plan, never world authority. */
export const YINGJIE_RUNTIME_VERSION = 'yingjie-public-visual-r06-v1';
// R06 preserves the R04/R05 observation/clearance semantics and assets. The new
// rule adds direct ferry conversation witnesses, not new visual facts or art.
export const REVIEWED_VISUAL_IDENTITY = Object.freeze({
  ruleVersion: 'prologue-v1.2-transcendence-r02-candidate',
  canonVersion: 'prologue-canon-v1.1-candidate',
  canonArtifactHash: 'sha256:04ace8867f5c52e70529a6c0f9a6eaaf647e8ab33dbcc095bd7c83e1f0b88395',
});
export const R06_VISUAL_IDENTITY = Object.freeze({
  ...REVIEWED_VISUAL_IDENTITY,
  ruleVersion: 'prologue-v1.3-transcendence-r06-candidate',
});
const reviewedIdentities = [REVIEWED_VISUAL_IDENTITY, R06_VISUAL_IDENTITY];
const identityKeys = ['saveId', 'branchId', 'ruleVersion', 'canonVersion', 'canonArtifactHash'];
const blockedFacts = new Set(['clue_ferry_stuck', 'clue_rockslide']);
const object = value => value !== null && typeof value === 'object' && !Array.isArray(value);
const string = (value, max = 200) => typeof value === 'string' && value.length > 0 && value.length <= max;
const integer = value => Number.isSafeInteger(value) && value >= 0;
const same = (a, b) => object(b) && identityKeys.every(key => a[key] === b[key]);
const finite = value => typeof value === 'number' && Number.isFinite(value);
function freeze(value) {
  for (const child of Object.values(value)) if (object(child) || Array.isArray(child)) freeze(child);
  return Object.freeze(value);
}
function ids(items) {
  if (!Array.isArray(items) || items.length > 256 || items.some(item => !object(item) || !string(item.id))) return null;
  const result = new Set(items.map(item => item.id));
  return result.size === items.length ? result : null;
}

/**
 * Same captured /experience identity+revision, current-view semantics only.
 * This token is NOT authentication or an auth-session epoch. The consumer must
 * reject late responses, invalidate work on auth changes, and label any saved
 * historical capture explicitly. Archive text alone cannot construct a view.
 */
export function projectVisual(experience, expectedIdentity) {
  let identity = null, sourceRevision = null;
  const deny = reason => freeze({ schemaVersion: 1, providerVersion: YINGJIE_RUNTIME_VERSION,
    identity, sourceRevision, eligible: false, reason });
  if (!object(experience) || experience.schemaVersion !== 1 || !integer(experience.revision)) return deny('INVALID_EXPERIENCE');
  sourceRevision = experience.revision;
  const raw = experience.identity;
  if (!object(raw) || !string(raw.saveId, 69) || !/^game-[a-f0-9]{64}$/.test(raw.saveId) || raw.branchId !== 'root' ||
    !string(raw.ruleVersion) || !string(raw.canonVersion) ||
    !(raw.canonArtifactHash === null || (typeof raw.canonArtifactHash === 'string' && /^sha256:[a-f0-9]{64}$/i.test(raw.canonArtifactHash))))
    return deny('IDENTITY_MISMATCH');
  identity = Object.fromEntries(identityKeys.map(key => [key, raw[key]]));
  if (expectedIdentity !== undefined && !same(identity, expectedIdentity)) return deny('IDENTITY_MISMATCH');
  const view = experience.view, spec = view?.sceneSpec, stand = spec?.stand;
  if (!object(view) || view.schemaVersion !== 1 || !same(identity, view) || view.revision !== sourceRevision ||
    !object(spec) || spec.schemaVersion !== 0 || !object(stand) || !same(identity, stand) || stand.revision !== sourceRevision ||
    stand.placeId !== view.place?.id || stand.gameMinute !== view.gameMinute ||
    (stand.sublocationId ?? null) !== (view.sublocationId ?? null)) return deny('IDENTITY_MISMATCH');
  if (!reviewedIdentities.some(reviewed => Object.entries(reviewed).every(([key, value]) => identity[key] === value)))
    return deny('UNREVIEWED_RULE_IDENTITY');
  if (stand.placeId !== 'loc_wangqitai') return deny('UNSUPPORTED_PLACE');
  if (typeof view.obstacleCleared !== 'boolean' || typeof spec.clearance !== 'boolean' || !Array.isArray(view.quest) || view.quest.length > 128)
    return deny('PUBLIC_CLEARANCE_UNKNOWN');
  const clearanceQuest = view.quest.filter(quest => quest?.id === 'quest_first_clearance');
  if (clearanceQuest.length > 1) return deny('PUBLIC_CLEARANCE_MISMATCH');
  const cleared = clearanceQuest[0]?.status === 'completed';
  if (view.obstacleCleared !== cleared || spec.clearance !== cleared) return deny('PUBLIC_CLEARANCE_MISMATCH');
  const known = ids(view.knownFacts), current = ids(view.currentFacts), visible = ids(view.visibleObjects), pictureObjects = ids(spec.visibleObjects);
  if (!known || !current || !visible || !pictureObjects || [...current].some(id => !known.has(id)) ||
    !Array.isArray(spec.anchors) || spec.anchors.length > 256) return deny('PUBLIC_FACT_MISMATCH');
  const factAnchors = [];
  for (const anchor of spec.anchors) {
    if (!object(anchor) || !['ambient', 'fact'].includes(anchor.kind)) return deny('PUBLIC_FACT_MISMATCH');
    if (anchor.kind === 'fact') {
      if (!current.has(anchor.factId) || !visible.has(anchor.objectId) || !pictureObjects.has(anchor.objectId)) return deny('PUBLIC_FACT_MISMATCH');
      factAnchors.push(anchor);
    }
  }
  if (cleared && ([...blockedFacts].some(id => current.has(id)) || factAnchors.some(anchor => blockedFacts.has(anchor.factId))))
    return deny('PUBLIC_FACT_CONFLICT');
  const blocked = current.has('clue_rockslide') && visible.has('obstacle_rockslide') && pictureObjects.has('obstacle_rockslide') &&
    factAnchors.some(anchor => anchor.factId === 'clue_rockslide' && anchor.objectId === 'obstacle_rockslide');
  if (!cleared && !blocked) return deny('NO_CURRENT_BLOCKED_WITNESS');
  if (!Array.isArray(spec.cameraFamilies) || !spec.cameraFamilies.some(camera => camera?.id === 'detail') ||
    !integer(stand.gameMinute) || !(stand.sublocationId == null || string(stand.sublocationId)) ||
    !finite(spec.light?.sun?.altitudeDeg) || Math.abs(spec.light.sun.altitudeDeg) > 90 ||
    !finite(spec.light?.sun?.azimuthDeg) || spec.light.sun.azimuthDeg < 0 || spec.light.sun.azimuthDeg >= 360)
    return deny('FRAME_UNAVAILABLE');
  const frame = { placeId: 'loc_wangqitai', sublocationId: stand.sublocationId ?? null, camera: 'detail',
    cleared, gameMinute: stand.gameMinute, sun: { altitudeDeg: spec.light.sun.altitudeDeg, azimuthDeg: spec.light.sun.azimuthDeg } };
  const plate = '/tianguang/loc_wangqitai' + (cleared ? '-cleared' : '') + '/detail';
  const layers = cleared ? [] : [{ src: '/tianguang/loc_wangqitai/detail.flock.webp', kind: 'flock', alt: '石上停着灰羽鸦', brightness: 1 }];
  const caption = cleared ? '望气台 · 清障后的局部地形。清障后的鸟群位置尚未呈现。' : '望气台 · 当前观察所见的落石与灰羽鸦，局部近景。';
  const token = JSON.stringify({ providerVersion: YINGJIE_RUNTIME_VERSION, identity, sourceRevision,
    frame, plate, layers, witness: cleared ? 'quest_first_clearance:completed' : 'clue_rockslide:current' });
  return freeze({ schemaVersion: 1, providerVersion: YINGJIE_RUNTIME_VERSION, identity, sourceRevision,
    eligible: true, reason: cleared ? 'PUBLIC_CLEARANCE' : 'CURRENT_BLOCKED_OBSERVATION',
    token, frame, plate, layers, caption });
}
