import { createServer } from "node:http";
import { readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { candidate, createReader, inspectUpstream, loadUpstream, ReadFailure } from "./adapter.mjs";

const files = {
  "/": ["./page.html", "text/html"],
  "/client.mjs": ["./client.mjs", "text/javascript"],
  "/style.css": ["../style.css", "text/css"],
  "/companion.css": ["./page.css", "text/css"],
};

export function createCompanionServer(readSnapshot) {
  const server = createServer(async (req, res) => {
    const reply = (status, value, type = "application/json") => {
      res.writeHead(status, { "Content-Type": type + "; charset=utf-8", "Cache-Control": "no-store",
        "Referrer-Policy": "no-referrer", "X-Content-Type-Options": "nosniff",
        "Content-Security-Policy": "default-src 'self'; object-src 'none'; frame-ancestors 'none'; base-uri 'none'; form-action 'self'" });
      res.end(type === "application/json" ? JSON.stringify(value) : value);
    };
    try {
      const host = "127.0.0.1:" + server.address().port;
      if (req.headers.host !== host || (req.headers.origin !== undefined && req.headers.origin !== "http://" + host) ||
        req.headers["sec-fetch-site"] === "cross-site") throw new ReadFailure(403, "LOCAL_ORIGIN_REQUIRED");
      if (req.method !== "GET") throw new ReadFailure(405, "READ_ONLY");
      if (req.url === "/health") return reply(200, { status: candidate.status, mode: "read-only-companion-r03" });
      const staticPath = /^\/\?saveId=game-[0-9a-f]{64}$/.test(req.url) ? "/" : req.url;
      if (Object.hasOwn(files, staticPath)) {
        const [path, type] = files[staticPath];
        return reply(200, readFileSync(new URL(path, import.meta.url)), type);
      }
      // Query parameters and URLs are never accepted as forwarding destinations.
      const match = /^\/api\/companion\/(game-[0-9a-f]{64})$/.exec(req.url);
      if (!match) throw new ReadFailure(404, "NOT_FOUND");
      return reply(200, await readSnapshot(match[1], req.headers.cookie));
    } catch (error) {
      // Upstream errors, request headers and response bodies are never logged or echoed.
      reply(error instanceof ReadFailure ? error.status : 502, {
        error: error instanceof ReadFailure ? error.message : "UPSTREAM_UNAVAILABLE",
      });
    }
  });
  return server;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  if (process.argv[2] === "--inspect" && process.argv[3]) {
    console.log(JSON.stringify(inspectUpstream(process.argv[3]), null, 2));
  } else {
    if (process.argv.length !== 3) throw new Error("Usage: NODE_ENV=test node host.mjs /path/to/upstream-checkout");
    const upstream = await loadUpstream(process.argv[2]);
    const server = createCompanionServer(createReader(upstream));
    await new Promise((ok, fail) => { server.once("error", fail); server.listen(candidate.port, "127.0.0.1", ok); });
    console.log(JSON.stringify({ event: "companion-listening", port: server.address().port,
      status: candidate.status, ...upstream.execution }));
    const close = () => { server.closeIdleConnections(); server.close(() => process.exit(0)); };
    process.once("SIGINT", close); process.once("SIGTERM", close);
  }
}
