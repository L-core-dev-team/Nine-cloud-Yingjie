import candidate from "./candidate.json" with { type: "json" };

const places = new Map([
  ["loc_luhuadu", { fact: "clue_ferry_stuck", object: "obj_ferry" }],
  ["loc_wangqitai", { fact: "clue_rockslide", object: "obstacle_rockslide" }],
]);
const blockedFacts = new Set(["clue_ferry_stuck", "clue_rockslide"]);
const nope = reason => ({ eligible: false, reason });
const identityKeys = ["saveId", "branchId", "ruleVersion", "canonVersion", "canonArtifactHash"];
const finite = n => typeof n === "number" && Number.isFinite(n);

/** Validate the public witness BEFORE readView discards the outer API fields.
 * This is scoped to the existing v1.2 candidate: its own completed clearance
 * quest is the public witness. It does not inspect private save state.
 */
export function validatePublicView(body) {
  const clearance = body?.sceneSpec?.clearance;
  if (typeof body?.obstacleCleared !== "boolean" || typeof clearance !== "boolean" || !Array.isArray(body.quest))
    throw Error("PUBLIC_CLEARANCE_UNKNOWN");
  const completed = body.quest.some(q => q?.id === "quest_first_clearance" && q.status === "completed");
  if (body.obstacleCleared !== completed ||
    (places.has(body.place?.id) && clearance !== body.obstacleCleared))
    throw Error("PUBLIC_CLEARANCE_MISMATCH");
}

/** A presentation decision over an already authorized, captured upstream View.
 * No prose parsing, inferred world changes, new facts, or replay takes place.
 */
export function selectVisual({ current, capture, revision, mode, camera = "wide" } = {}) {
  if (!current || !capture) return nope("NO_CAPTURE");
  if (!["current", "history"].includes(mode) || camera !== "wide" ||
    !Number.isSafeInteger(revision) || revision < 0 || revision > current.revision ||
    (mode === "current" && revision !== current.revision)) return nope("SELECTION_MISMATCH");
  const identity = current.identity, view = capture.view, spec = view?.spec, stand = spec?.stand;
  if (!identity || !stand || !/^[a-f0-9]{64}$/.test(current.scope) ||
    !/^game-[a-f0-9]{64}$/.test(current.saveId) || current.saveId !== identity.saveId ||
    identity.branchId !== "root" || identity.ruleVersion !== candidate.ruleVersion ||
    identity.canonVersion !== candidate.canonVersion || identity.canonArtifactHash !== candidate.canonArtifactHash ||
    identity.upstreamTree !== candidate.upstreamTree ||
    !identityKeys.every(key => identity[key] === stand[key]) || stand.revision !== revision)
    return nope("IDENTITY_MISMATCH");
  if (!places.has(stand.placeId)) return nope("UNSUPPORTED_PLACE");
  if (!Array.isArray(view.currentFacts) || !Array.isArray(spec.anchors) || !Array.isArray(spec.visibleObjects) ||
    !Array.isArray(spec.cameraFamilies) || !spec.cameraFamilies.some(c => c.id === camera) ||
    !Number.isSafeInteger(stand.gameMinute) || stand.gameMinute < 0 ||
    !finite(spec.light?.sun?.altitudeDeg) || Math.abs(spec.light.sun.altitudeDeg) > 90 ||
    !finite(spec.light?.sun?.azimuthDeg) || spec.light.sun.azimuthDeg < 0 || spec.light.sun.azimuthDeg >= 360)
    return nope("FRAME_UNAVAILABLE");
  if (typeof spec.clearance !== "boolean") return nope("CLEARANCE_UNKNOWN");
  const facts = new Set(view.currentFacts.map(f => f.id));
  const witness = places.get(stand.placeId);
  const observedBlocked = facts.has(witness.fact) && spec.visibleObjects.some(o => o.id === witness.object) &&
    spec.anchors.some(a => a.kind === "fact" && a.factId === witness.fact && a.objectId === witness.object);
  if (spec.clearance && [...blockedFacts].some(id => facts.has(id))) return nope("PUBLIC_FACT_CONFLICT");
  if (!spec.clearance && !observedBlocked) return nope("NO_CURRENT_BLOCKED_WITNESS");
  const frame = { placeId: stand.placeId, sublocationId: stand.sublocationId ?? null, camera,
    cleared: spec.clearance, gameMinute: stand.gameMinute, sun: structuredClone(spec.light.sun) };
  const plate = "/tianguang/" + stand.placeId + (frame.cleared ? "-cleared" : "") + "/wide";
  const layers = [];
  if (stand.placeId === "loc_luhuadu" && view.npcs?.some(n => n.id === "npc_cenjiu"))
    layers.push({ src: "/tianguang/loc_luhuadu/wide.cenjiu.webp", kind: "npc", alt: "岑九", 
      brightness: Math.max(.35, 1 + frame.sun.altitudeDeg / 100) });
  if (!frame.cleared && (view.npcs?.some(n => n.id === "npc_shuiyuya") || facts.has("clue_rockslide")))
    layers.push({ src: plate + ".flock.webp", kind: "flock", alt: "石上停着灰羽鸦", brightness: 1 });
  const token = JSON.stringify({ scope: current.scope, identity, revision, mode, frame, plate, layers,
    anchors: spec.anchors.filter(a => a.kind === "fact"), currentFacts: [...facts].sort() });
  return { eligible: true, reason: frame.cleared ? "PUBLIC_CLEARANCE" : "CURRENT_BLOCKED_OBSERVATION",
    token, frame, plate, layers, mode, revision };
}
