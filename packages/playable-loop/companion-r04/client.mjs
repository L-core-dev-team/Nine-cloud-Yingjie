import { createViewSession } from "../companion-r03/client.mjs";
import { selectVisual } from "./policy.mjs";
import { createVisualController } from "./visual-controller.mjs";

const validSave = value => /^game-[a-f0-9]{64}$/.test(value);

export function mountVisualCompanion(document, { fetchImpl = fetch, interval = setInterval,
  location = globalThis.location, history: browserHistory = globalThis.history,
  loadRenderer = () => import("/render/renderer.mjs") } = {}) {
  const el = id => document.getElementById(id), session = createViewSession();
  let saveId = new URLSearchParams(location.search).get("saveId") ?? "", enabled = true, rendererModule;
  const stage = el("visual-stage");
  const visual = createVisualController({ container: stage,
    createCanvas() { const canvas = document.createElement("canvas"); canvas.setAttribute("aria-hidden", "true"); return canvas; },
    createLayer(layer) { const img = document.createElement("img"); img.src = layer.src; img.alt = layer.alt;
      img.dataset.layer = layer.kind; img.style.filter = "brightness(" + layer.brightness + ")"; return img; },
    async mountRenderer(canvas, frame, options) {
      rendererModule ??= loadRenderer();
      const { mountTianguangRenderer } = await rendererModule;
      return mountTianguangRenderer(canvas, frame, options);
    },
    onState(state) {
      stage.dataset.status = state.status; stage.dataset.tier = state.tier;
      if (state.plate) stage.dataset.plate = state.plate; else delete stage.dataset.plate;
      if (state.revision !== undefined) stage.dataset.selectedRevision = String(state.revision);
      else delete stage.dataset.selectedRevision;
      stage.dataset.reason = state.reason;
      el("visual-note").textContent = state.status === "displayed"
        ? (state.mode === "history" ? "历史画面" : "当前画面") + " · 渡槽落石近景。" +
          (state.reason === "PUBLIC_CLEARANCE" ? "清障后的鸟群位置尚未呈现。" : "")
        : state.status === "loading" ? "画面正在载入，文字仍可阅读。"
          : state.reason === "DISABLED" ? "画面已关闭，文字与回看仍可使用。"
            : state.reason === "RENDERER_UNAVAILABLE" ? "画面暂不可用，文字仍可阅读。"
              : "此时点没有足够的可见依据，保留文字。";
    },
  });
  el("save-id").value = saveId;
  function render() {
    const current = session.current, root = el("visual-companion");
    el("history").replaceChildren(); el("anchors").replaceChildren();
    if (!current) {
      for (const key of ["scope", "saveId", "revision", "selection"]) delete root.dataset[key];
      el("where").textContent = "尚未取得当前存档视图"; el("title").textContent = "映界 · 此时所见";
      el("text").textContent = ""; el("current").hidden = true; el("clock").textContent = "";
      el("clearance").textContent = ""; el("diag").textContent = ""; visual.clear("NO_CAPTURE"); return;
    }
    const past = session.selected !== null, revision = session.selected ?? current.revision;
    const entry = session.entry(revision), view = entry.capture?.view;
    root.dataset.scope = current.scope; root.dataset.saveId = current.saveId;
    root.dataset.revision = String(current.revision); root.dataset.selection = past ? String(revision) : "current";
    el("where").textContent = (past ? "历史快照 · " : "当前读取 · ") + "R" + revision;
    el("title").textContent = view?.place ?? "回合 " + revision;
    el("text").textContent = entry.text ?? (revision ? "此回合正文尚未保存。" : "当前还没有行动正文。");
    el("clock").textContent = view?.spec.time.clock ?? "";
    el("clearance").textContent = view ? (past ? "快照时点：" : "当前公开记录：") +
      (view.spec.clearance === true ? "已确认清障" : "尚无清障确认") : "本窗口未捕获此回合的场景，只展示原正文。";
    if (view) for (const anchor of view.spec.anchors.filter(a => a.kind === "fact")) {
      const item = document.createElement("li"); item.textContent = anchor.label;
      item.dataset.factId = anchor.factId; item.dataset.objectId = anchor.objectId; el("anchors").append(item);
    }
    el("current").hidden = !past;
    for (const r of session.history()) {
      const button = document.createElement("button"); button.textContent = "R" + r;
      button.dataset.revision = String(r); button.setAttribute("aria-current", String(r === revision));
      button.onclick = () => { session.select(r); render(); }; el("history").append(button);
    }
    const selection = selectVisual({ current, capture: entry.capture, revision, mode: past ? "history" : "current" });
    if (enabled) void visual.present(selection); else visual.clear("DISABLED");
    el("diag").textContent = JSON.stringify({ candidate: current.visualCandidate, identity: current.identity,
      execution: current.visualExecution, currentRevision: current.revision, selectedRevision: revision,
      capturedAt: entry.capture?.capturedAt ?? null, presentation: { ...selection, token: undefined },
      imageGeneration: "NOT_RUN", nativeDispatch: false, legacySceneEligible: current.sceneEligible,
      nextBefore: current.story.nextBefore }, null, 2);
  }
  async function refresh() {
    const ticket = session.begin(saveId);
    try {
      if (!validSave(saveId)) throw Error("INVALID_SAVE_ID");
      const response = await fetchImpl("/api/companion/" + saveId, { credentials: "same-origin", cache: "no-store" });
      if (!response.ok) throw Error("READ_UNAVAILABLE");
      if (session.accept(ticket, await response.json())) {
        if (new URLSearchParams(location.search).get("saveId") !== session.current.saveId)
          browserHistory.replaceState(null, "", "/?saveId=" + session.current.saveId);
        el("msg").textContent = ""; render();
      }
    } catch {
      if (session.fail(ticket)) { render(); el("msg").textContent = validSave(saveId)
        ? "暂时无法核验此存档。请在九霄确认会话与存档后重试。" : "请输入九霄权威存档 ID（game- 开头）。"; }
    }
  }
  el("connect").onclick = () => { saveId = el("save-id").value.trim(); session.begin(saveId); render(); void refresh(); };
  el("refresh").onclick = () => { void refresh(); };
  el("current").onclick = () => { session.select(null); render(); };
  el("toggle").onclick = () => { enabled = !enabled; el("toggle").setAttribute("aria-pressed", String(enabled));
    el("toggle").textContent = enabled ? "关闭画面" : "开启画面"; render(); };
  render(); if (saveId) void refresh();
  const timer = interval(() => { if (validSave(saveId)) void refresh(); }, 2500);
  return { session, visual, refresh, render, timer };
}

if (typeof document !== "undefined" && document.getElementById("visual-companion")) mountVisualCompanion(document);
