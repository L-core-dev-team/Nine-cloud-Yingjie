const validSave = value => typeof value === "string" && /^game-[0-9a-f]{64}$/.test(value);

/** A window's captured presentations; it does not infer or issue world facts. */
export function createViewSession() {
  let target = null, generation = 0, issued = 0, applied = 0, live = null, selected = null;
  let scope = null;
  const captures = new Map(), stories = new Map(), retiredScopes = new Set();
  const clear = () => { live = null; selected = null; scope = null; captures.clear(); stories.clear(); };
  const belongs = ticket => ticket.generation === generation && ticket.saveId === target;
  const fresh = ticket => belongs(ticket) && ticket.order >= applied;
  return {
    begin(saveId) {
      if (target !== saveId) { target = saveId; generation++; clear(); retiredScopes.clear(); }
      return { saveId, generation, order: ++issued };
    },
    accept(ticket, next) {
      if (!belongs(ticket)) return false;
      if (next?.saveId !== target || next.identity?.saveId !== target || !/^[0-9a-f]{64}$/.test(next.scope) ||
        !Number.isSafeInteger(next.revision) || next.revision < 0) throw Error("RESPONSE_SCOPE_MISMATCH");
      if (next.scope === scope && live && next.revision < live.revision) return false;
      if (next.scope !== scope && (!fresh(ticket) || retiredScopes.has(next.scope))) return false;
      if (next.scope === scope) for (const item of next.story.items) {
        const prior = stories.get(item.revision);
        if (prior && (prior.turnId !== item.turnId || (prior.text !== null && item.text !== null && prior.text !== item.text)))
          throw Error("HISTORY_RECEIPT_CONFLICT");
      }
      const lateSameRevision = next.scope === scope && live?.revision === next.revision && ticket.order < applied;
      applied = Math.max(applied, ticket.order);
      if (scope !== next.scope) { if (scope) retiredScopes.add(scope); clear(); scope = next.scope; }
      // Issue order does not order the server's read points. A higher authority
      // revision in this scope may advance even when its request was issued first.
      // At the same revision, an older request may only enrich immutable prose;
      // it cannot replace the newer scene presentation already displayed.
      if (!lateSameRevision) {
        live = structuredClone(next);
        captures.set(next.revision, { view: structuredClone(next.view), capturedAt: next.capturedAt });
      }
      // Keep only presentations actually received by this window. A late old /view
      // cannot backfill a revision after a newer current revision has been applied.
      let enriched = false;
      for (const item of next.story.items) {
        const prior = stories.get(item.revision);
        if (!prior || (prior.text === null && item.text !== null)) enriched = true;
        stories.set(item.revision, structuredClone(item.text === null && prior?.text ? { ...item, text: prior.text } : item));
      }
      live.story.items = [...stories.values()].sort((a, b) => a.revision - b.revision);
      return !lateSameRevision || enriched;
    },
    fail(ticket) {
      if (!fresh(ticket)) return false;
      applied = ticket.order; generation++; clear();
      return true;
    },
    select(revision) {
      if (revision !== null && !captures.has(revision) && !stories.has(revision)) return false;
      selected = revision; return true;
    },
    get current() { return live; },
    get selected() { return selected; },
    history() { return [...new Set([...captures.keys(), ...stories.keys()])].sort((a, b) => a - b); },
    entry(revision) { return { ...stories.get(revision), capture: captures.get(revision) ?? null }; },
  };
}

export function mountCompanion(document, { fetchImpl = fetch, interval = setInterval, location = globalThis.location,
  history: browserHistory = globalThis.history } = {}) {
  const el = id => document.getElementById(id), session = createViewSession();
  let saveId = new URLSearchParams(location.search).get("saveId") ?? "";
  el("save-id").value = saveId;
  function render() {
    const current = session.current, root = el("companion");
    el("history").replaceChildren(); el("anchors").replaceChildren();
    if (!current) {
      delete root.dataset.scope; delete root.dataset.revision; delete root.dataset.saveId; delete root.dataset.selection;
      el("where").textContent = "尚未取得当前存档视图";
      el("title").textContent = "映界伴随视窗"; el("text").textContent = "";
      el("scene").hidden = true; el("current").hidden = true; el("diag").textContent = "";
      el("clock").textContent = ""; el("clearance").textContent = "";
      el("capture-note").textContent = "本窗口仅保留实际读到的场景。";
      return;
    }
    const past = session.selected !== null, revision = session.selected ?? current.revision;
    const entry = session.entry(revision), view = entry.capture?.view;
    root.dataset.scope = current.scope; root.dataset.saveId = current.saveId;
    root.dataset.revision = String(current.revision); root.dataset.selection = past ? String(revision) : "current";
    el("where").textContent = (past ? "历史快照 · " : "当前读取 · ") + "R" + revision;
    el("title").textContent = view?.place ?? "回合 " + revision;
    el("text").textContent = entry.text ?? (revision ? "此回合正文尚未保存。" : "当前还没有行动正文。");
    el("scene").hidden = !view;
    el("capture-note").textContent = view
      ? (past ? "这是本窗口当时读到的场景，供回看。" : "场景来自九霄公开视图，行动在九霄继续。")
      : "本窗口未捕获此回合的场景；这里只展示原正文。";
    if (view) {
      el("clock").textContent = view.spec.time.clock;
      el("clearance").textContent = past
        ? (view.spec.clearance === true ? "快照时点的公开记录已确认清障" : "快照时点的公开记录尚无清障确认")
        : (view.spec.clearance === true ? "公开记录已确认清障" : "当前投影尚无清障确认");
      for (const anchor of view.spec.anchors.filter(anchor => anchor.kind === "fact")) {
        const item = document.createElement("li"); item.textContent = anchor.label;
        item.dataset.factId = anchor.factId; item.dataset.objectId = anchor.objectId; el("anchors").append(item);
      }
      el("empty-anchors").hidden = view.spec.anchors.some(anchor => anchor.kind === "fact");
    }
    el("current").hidden = !past;
    for (const r of session.history()) {
      const button = document.createElement("button"); button.textContent = "R" + r;
      button.dataset.revision = String(r); button.setAttribute("aria-current", String(r === revision));
      button.onclick = () => { session.select(r); render(); }; el("history").append(button);
    }
    el("diag").textContent = JSON.stringify({ status: current.candidate, identity: current.identity,
      execution: current.execution, currentRevision: current.revision, selectedRevision: revision,
      capturedAt: entry.capture?.capturedAt ?? null, knownFacts: view?.facts.map(f => f.id) ?? [],
      currentFacts: view?.currentFacts.map(f => f.id) ?? [], nextBefore: current.story.nextBefore,
      imageGeneration: "NOT_RUN", sceneEligible: false, send: false }, null, 2);
  }
  async function refresh() {
    const ticket = session.begin(saveId);
    try {
      if (!validSave(saveId)) throw Error("INVALID_SAVE_ID");
      const response = await fetchImpl("/api/companion/" + saveId, { credentials: "same-origin", cache: "no-store" });
      if (!response.ok) throw Error("READ_UNAVAILABLE");
      if (session.accept(ticket, await response.json())) {
        // Persist only the successfully authorized selection. Failed connections
        // and late responses from an old save cannot change the reload target.
        if (new URLSearchParams(location.search).get("saveId") !== session.current.saveId)
          browserHistory.replaceState(null, "", "/?saveId=" + session.current.saveId);
        el("msg").textContent = ""; render();
      }
    } catch {
      if (session.fail(ticket)) {
        render(); el("msg").textContent = validSave(saveId)
          ? "暂时无法核验此存档。请在九霄确认会话与存档后重试。"
          : "请输入九霄权威存档 ID（game- 开头）。";
      }
    }
  }
  el("connect").onclick = () => {
    saveId = el("save-id").value.trim(); session.begin(saveId); render(); void refresh();
  };
  el("refresh").onclick = () => { void refresh(); };
  el("current").onclick = () => { session.select(null); render(); };
  render(); if (saveId) void refresh();
  const timer = interval(() => { if (validSave(saveId)) void refresh(); }, 2500);
  return { session, refresh, timer };
}

if (typeof document !== "undefined" && document.getElementById("companion")) mountCompanion(document);
