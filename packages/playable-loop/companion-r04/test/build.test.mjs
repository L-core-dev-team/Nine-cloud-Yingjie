import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, mkdirSync, symlinkSync, existsSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { resolve } from "node:path";
import { buildRenderer, inspectVisualUpstream, resolveBuildOutput } from "../build.mjs";

test("build output rejects actual in-tree dot-prefix and symlink-parent paths before any write", () => {
  const temporary = mkdtempSync(resolve(tmpdir(), "r04-build-path-"));
  try {
    const upstream = resolve(temporary, "source"); mkdirSync(upstream);
    const alias = resolve(temporary, "outside-alias"); symlinkSync(upstream, alias, "dir");
    for (const path of [upstream, resolve(upstream, "build"), resolve(upstream, "..render-output"),
      resolve(alias, "build"), resolve(alias, "..render-output")]) {
      assert.throws(() => resolveBuildOutput(upstream, path), /BUILD_OUTSIDE_UPSTREAM_REQUIRED/, path);
    }
    assert.equal(existsSync(resolve(upstream, "build")), false);
    assert.equal(existsSync(resolve(upstream, "..render-output")), false);
    assert.equal(resolveBuildOutput(upstream, resolve(temporary, "outside-build")), resolve(temporary, "outside-build"));
  } finally { rmSync(temporary, { recursive: true, force: true }); }
});

test("production configuration and existing output directory refuse a visual build", async () => {
  const before = process.env.NODE_ENV;
  try {
    process.env.NODE_ENV = "production";
    await assert.rejects(inspectVisualUpstream(process.env.R03_UPSTREAM_CHECKOUT), /TEST_HOST_REQUIRED/);
    process.env.NODE_ENV = "test";
    await assert.rejects(buildRenderer(process.env.R03_UPSTREAM_CHECKOUT, process.env.R04_RENDERER_BUILD), { code: "EEXIST" });
  } finally {
    if (before === undefined) delete process.env.NODE_ENV; else process.env.NODE_ENV = before;
  }
});
