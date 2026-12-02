import { createHash, createHmac, randomBytes } from "node:crypto";
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

export const candidate = JSON.parse(readFileSync(new URL("./candidate.json", import.meta.url)));
export const isSaveId = value => typeof value === "string" && /^game-[0-9a-f]{64}$/.test(value);
const object = value => value !== null && typeof value === "object" && !Array.isArray(value);
const sha = value => createHash("sha256").update(value).digest("hex");
export class ReadFailure extends Error {
  constructor(status, code) { super(code); this.status = status; }
}
const requireValue = (ok, code = "UPSTREAM_VIEW_MISMATCH") => {
  if (!ok) throw new ReadFailure(409, code);
};
export function checkLocalSettings(settings = candidate) {
  requireValue(settings.upstreamOrigin === "http://127.0.0.1:18745" &&
    settings.upstreamUiOrigin === "http://127.0.0.1:15175" && settings.port === 15275,
    "CANDIDATE_ENDPOINT_MISMATCH");
}

/** Read local tracked source identity, without starting the upstream application. */
export function inspectUpstream(directory) {
  const root = resolve(directory);
  const git = (...args) => execFileSync("git", ["-C", root, ...args], { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] }).trim();
  const head = git("rev-parse", "HEAD"), tree = git("rev-parse", "HEAD^{tree}");
  // A commit tree cannot attest to edited files. Untracked test outputs do not alter tracked source.
  requireValue(!git("status", "--porcelain", "--untracked-files=no"), "UPSTREAM_CHECKOUT_DIRTY");
  const sources = candidate.upstreamSources.map(path => [path, sha(readFileSync(resolve(root, path)))]);
  return { head, tree, sourceDigest: "sha256:" + sha(JSON.stringify(sources)) };
}

export async function loadUpstream(directory) {
  checkLocalSettings();
  requireValue(process.env.NODE_ENV === "test", "TEST_HOST_REQUIRED");
  requireValue(candidate.status === "UNAPPROVED_INTEGRATION_CANDIDATE" &&
    /^[0-9a-f]{40}$/.test(candidate.upstreamTree) && /^[0-9a-f]{40}$/.test(candidate.upstreamReferenceCommit) &&
    /^sha256:[0-9a-f]{64}$/.test(candidate.upstreamSourceDigest), "UPSTREAM_PIN_PENDING");
  const execution = inspectUpstream(directory);
  requireValue(execution.tree === candidate.upstreamTree && execution.sourceDigest === candidate.upstreamSourceDigest,
    "UPSTREAM_SOURCE_MISMATCH");
  // This module has type-only imports. Only readView is called, never sceneEnabled/import.meta.env.
  const { readView } = await import(pathToFileURL(resolve(directory, "apps/web/src/tianguang/director.ts")).href);
  requireValue(typeof readView === "function", "UPSTREAM_READER_MISSING");
  return { readView, execution };
}

export function sessionCookie(header) {
  if (typeof header !== "string" || header.length > 8192) throw new ReadFailure(401, "AUTH_REQUIRED");
  const values = header.split(";").map(part => part.trim()).filter(part => part.startsWith("jx_session="));
  if (values.length !== 1 || !/^jx_session=[A-Za-z0-9._~+/=-]{8,1024}$/.test(values[0]))
    throw new ReadFailure(401, "AUTH_REQUIRED");
  return values[0];
}

function readStory(body, saveId, revision, rules) {
  requireValue(object(body) && Array.isArray(body.items) && body.items.length <= 100, "UPSTREAM_STORY_MISMATCH");
  const revisions = new Set();
  const items = body.items.map(item => {
    const receipt = item?.receipt, r = receipt?.resultingRevision;
    requireValue(object(receipt) && receipt.saveId === saveId && receipt.branchId === "root" &&
      receipt.rulesVersion === rules && receipt.decision?.status === "accepted" &&
      Number.isSafeInteger(r) && r > 0 && r <= revision && !revisions.has(r) &&
      typeof receipt.idempotencyKey === "string" && /^[\w-]{8,200}$/.test(receipt.idempotencyKey) &&
      (item.text === null || typeof item.text === "string"), "UPSTREAM_STORY_MISMATCH");
    revisions.add(r);
    return { revision: r, turnId: receipt.idempotencyKey, text: item.text, source: item.source };
  });
  requireValue(body.nextBefore === null || (Number.isSafeInteger(body.nextBefore) && body.nextBefore >= 0 && body.nextBefore < revision),
    "UPSTREAM_STORY_MISMATCH");
  return { items, nextBefore: body.nextBefore };
}

/** Presentation adapter only: all facts and scene bindings come from authenticated /view. */
export function createReader({ readView, execution, fetchImpl = fetch, sessionKey = randomBytes(32),
  validatePublicView = () => {} }) {
  checkLocalSettings();
  const readJson = async (path, cookie) => {
    const response = await fetchImpl(candidate.upstreamOrigin + path, {
      method: "GET", headers: { Cookie: cookie, Accept: "application/json" },
      redirect: "error", signal: AbortSignal.timeout(5000),
    });
    if (!response.ok) throw new ReadFailure([401, 403, 404].includes(response.status) ? response.status : 502, "UPSTREAM_READ_DENIED");
    // The upstream archive already limits responses to below 1 MB. Bound a malformed reply too.
    const reader = response.body.getReader(), chunks = []; let size = 0;
    try {
      for (;;) {
        const { done, value } = await reader.read(); if (done) break;
        size += value.length;
        if (size > 1_048_576) throw new ReadFailure(502, "UPSTREAM_REPLY_TOO_LARGE");
        chunks.push(value);
      }
    } finally { await reader.cancel().catch(() => {}); }
    return JSON.parse(Buffer.concat(chunks).toString("utf8"));
  };
  return async (saveId, rawCookie) => {
    if (!isSaveId(saveId)) throw new ReadFailure(400, "INVALID_SAVE_ID");
    const cookie = sessionCookie(rawCookie);
    const body = await readJson("/api/games/" + saveId + "/view", cookie);
    const expected = { saveId, ruleVersion: candidate.ruleVersion, canonVersion: candidate.canonVersion,
      canonArtifactHash: candidate.canonArtifactHash };
    requireValue(object(body) && body.schemaVersion === 1 && Number.isSafeInteger(body.revision) && body.revision >= 0 &&
      object(body.place) && typeof body.place.id === "string");
    validatePublicView(body);
    const view = readView(body, body.revision, "root", body.place.id, expected);
    requireValue(view !== null);
    const story = readStory(await readJson("/api/games/" + saveId + "/story?before=" + body.revision, cookie),
      saveId, body.revision, candidate.ruleVersion);
    const identity = { ...expected, branchId: "root", upstreamTree: execution.tree };
    // An opaque, per-host scope separates sessions without exposing or retaining their cookies.
    const scope = createHmac("sha256", sessionKey).update(JSON.stringify([cookie, identity])).digest("hex");
    return { scope, saveId, revision: body.revision, identity, view, story, capturedAt: new Date().toISOString(),
      candidate: candidate.status, execution, sceneEligible: false, send: false };
  };
}
