/** Owns one selected view, including the lifetime of its real upstream renderer.
 * A detached late renderer cannot publish into a new save, history selection,
 * or authorization epoch even when the underlying plate path is identical.
 */
export function createVisualController({ mountRenderer, createCanvas, createLayer, container, onState = () => {} }) {
  let serial = 0, active = null, ended = false;
  const publish = state => onState(state);
  function stop(reason = "NO_SELECTION") {
    serial++;
    const prior = active; active = null;
    if (prior) { prior.controller.abort(); prior.engine?.dispose(); }
    container.style.visibility = "hidden";
    container.replaceChildren();
    publish({ status: "text", reason, tier: "T0", token: null, plate: null });
  }
  function present(selection) {
    if (ended) return Promise.resolve();
    if (!selection?.eligible) { stop(selection?.reason); return Promise.resolve(); }
    if (active?.token === selection.token) return active.done;
    stop("LOADING");
    const id = serial, controller = new AbortController(), canvas = createCanvas();
    // Hidden visibility retains layout dimensions needed by the upstream GPU.
    container.append(canvas);
    const own = { token: selection.token, controller, engine: null, tier: "T0", ready: false, done: null };
    active = own;
    const current = () => !ended && active === own && serial === id && !controller.signal.aborted;
    const show = () => {
      if (!current()) return;
      const visible = own.ready && ["T1", "T2"].includes(own.tier);
      container.style.visibility = visible ? "visible" : "hidden";
      publish({ status: visible ? "displayed" : "text", reason: visible ? selection.reason : "RENDERER_UNAVAILABLE",
        tier: own.tier, token: selection.token, plate: selection.plate, mode: selection.mode, revision: selection.revision });
    };
    publish({ status: "loading", reason: "LOADING", tier: "T0", token: selection.token,
      plate: selection.plate, mode: selection.mode, revision: selection.revision });
    own.done = (async () => {
      const layers = [];
      try {
        const engine = await mountRenderer(canvas, selection.frame, {
          signal: controller.signal, prefer: "webgl2", onTier: tier => { own.tier = tier; if (own.ready) show(); },
        });
        if (!current()) { engine.dispose(); return; }
        own.engine = engine;
        for (const layer of selection.layers ?? []) {
          const image = createLayer(layer);
          await image.decode();
          if (!current()) return;
          layers.push(image);
        }
        if (!current()) return;
        container.append(...layers); own.ready = true; show();
      } catch {
        if (!current()) return;
        stop("RENDERER_UNAVAILABLE");
      }
    })();
    return own.done;
  }
  return { present, clear: stop, dispose() { if (!ended) { stop("DISPOSED"); ended = true; } } };
}
