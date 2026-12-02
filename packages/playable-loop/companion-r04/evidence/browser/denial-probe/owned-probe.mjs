#!/usr/bin/env node
/** One owned process tree, so isolated executors share the same loopback network.
 * Reuses the main repository's disposable-PG/IPC-verified host; never accepts a DB URL. */
import assert from 'node:assert/strict';
import { spawn, execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { once } from 'node:events';
import { createWriteStream } from 'node:fs';
import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import { dirname, isAbsolute, join, resolve } from 'node:path';
import { setTimeout as delay } from 'node:timers/promises';
import { loadUpstream } from '/workspace/scratch/914b19e157a8/Nine-cloud-Yingjie-r04/packages/playable-loop/companion-r03/adapter.mjs';

assert.ok([5, 6].includes(process.argv.length), 'Pass pinned main checkout, verified visual build and new output directory, optionally --serve');
assert.ok(process.argv[5] === undefined || process.argv[5] === '--serve');
const serve = process.argv[5] === '--serve';
assert.equal(process.env.NODE_ENV, 'test');
assert.ok(isAbsolute(process.env.JIUXIAO_TEST_PG_BIN ?? ''), 'Owned PostgreSQL binaries required');
const root = resolve(process.argv[2]), build = resolve(process.argv[3]), out = resolve(process.argv[4]);
const here = '/workspace/scratch/914b19e157a8/Nine-cloud-Yingjie-r04/packages/playable-loop/companion-r04';
const upstream = await loadUpstream(root);
await mkdir(dirname(out), { recursive: true }); await mkdir(out);
const env = Object.fromEntries(Object.entries(process.env).filter(([key]) =>
  /^(PATH|PATHEXT|SYSTEMROOT|WINDIR|COMSPEC|TEMP|TMP|TMPDIR|HOME|USERPROFILE|APPDATA|LOCALAPPDATA|LD_LIBRARY_PATH|FONTCONFIG_PATH)$/i.test(key)));
const runtimeEnv = { ...env, NODE_ENV: 'test' };
const children = [], streams = [];
const report = { startedAt: new Date().toISOString(), status: 'RUNNING',
  upstreamCheckout: upstream.execution, mode: serve ? 'serve' : 'browser', externalModel: 'NOT_RUN', generatedImage: 'NOT_RUN' };
const sha = bytes => createHash('sha256').update(bytes).digest('hex');
async function builtArtifacts() {
  const paths = [];
  async function visit(path) {
    for (const entry of await readdir(join(root, path), { withFileTypes: true })) {
      const next = path + '/' + entry.name;
      if (entry.isDirectory()) await visit(next);
      else if (entry.isFile()) paths.push(next);
    }
  }
  for (const path of ['apps/api/dist', 'apps/web/dist', ...['contracts', 'content', 'domain', 'scene', 'world', 'db'].map(name => 'packages/' + name + '/dist')]) await visit(path);
  const files = await Promise.all(paths.sort().map(async path => ({ path, sha256: sha(await readFile(join(root, path))) })));
  return { sha256: sha(JSON.stringify(files)), files };
}
report.builtArtifacts = await builtArtifacts();
const buildManifest = await readFile(join(build, 'build.json'));
report.visualBuildManifest = { sha256: sha(buildManifest), value: JSON.parse(buildManifest) };
const runSource = await readFile('/workspace/scratch/914b19e157a8/r04-denial-probe.mjs');
report.browserScriptSha256 = sha(runSource);
function start(args, name, extra = {}, cwd = root) {
  const log = createWriteStream(join(out, name + '.log')); streams.push(log);
  const child = spawn(process.execPath, args, { cwd, env: { ...runtimeEnv, ...extra }, stdio: ['ignore', 'pipe', 'pipe'] });
  child.stdout.pipe(log, { end: false }); child.stderr.pipe(log, { end: false });
  children.push(child); return child;
}
function announced(child, marker) {
  return new Promise((yes, no) => {
    let output = '';
    const timer = setTimeout(() => finish(Error('Owned host readiness timed out')), 45_000);
    const data = bytes => { output = (output + bytes.toString()).slice(-8192); if (output.includes(marker)) finish(); };
    const ended = () => finish(Error('Owned host exited before announcing readiness'));
    function finish(error) { clearTimeout(timer); child.stdout.off('data', data); child.off('exit', ended); error ? no(error) : yes(); }
    child.stdout.on('data', data); child.once('exit', ended); child.once('error', no);
  });
}
let interrupted = false;
const interrupt = () => { interrupted = true; for (const child of children) if (child.exitCode === null) child.kill('SIGINT'); };
process.once('SIGINT', interrupt); process.once('SIGTERM', interrupt);
try {
  const main = start(['scripts/dev/transcendence-r02.mjs', '--serve', join(out, 'main-host')], 'main-host-run',
    { JIUXIAO_TEST_PG_BIN: process.env.JIUXIAO_TEST_PG_BIN });
  await announced(main, 'Isolated R02 candidate: http://127.0.0.1:15175/');
  assert.equal((await fetch('http://127.0.0.1:18745/ready')).status, 200);
  const companion = start([join(here, 'host.mjs'), root, build], 'companion-host', {}, here);
  await announced(companion, '"event":"visual-companion-listening"');
  const health = await (await fetch('http://127.0.0.1:15276/health')).json();
  assert.equal(health.mode, 'authoritative-visual-r04'); report.companionHealth = health;
  if (serve) {
    console.log('Owned R04 visual candidate: http://127.0.0.1:15276/ ; actions: http://127.0.0.1:15175/');
    await Promise.race([
      new Promise(done => { process.once('SIGINT', done); process.once('SIGTERM', done); }),
      once(main, 'exit').then(() => { if (!interrupted) throw Error('Owned main host exited during serve'); }),
      once(companion, 'exit').then(() => { if (!interrupted) throw Error('Owned visual host exited during serve'); }),
    ]);
  } else {
    const browser = start(['/workspace/scratch/914b19e157a8/r04-denial-probe.mjs', root, join(out, 'browser')], 'browser', {
      PLAYWRIGHT_BROWSER_EXECUTABLE: process.env.PLAYWRIGHT_BROWSER_EXECUTABLE,
      PLAYWRIGHT_CHROMIUM_ARGS: process.env.PLAYWRIGHT_CHROMIUM_ARGS,
    }, here);
    const timeout = setTimeout(() => browser.kill('SIGTERM'), 360_000);
    const [code, signal] = await once(browser, 'exit'); clearTimeout(timeout);
    report.browserExit = { code, signal };
    assert.equal(code, 0, 'Browser journey failed; retain the complete browser result');
    assert.equal(interrupted, false);
  }
  assert.equal((await builtArtifacts()).sha256, report.builtArtifacts.sha256, 'Built files changed during the journey');
  assert.equal(sha(await readFile(join(build, 'build.json'))), report.visualBuildManifest.sha256, 'Visual build manifest changed');
  const finalSource = await loadUpstream(root); assert.deepEqual(finalSource.execution, upstream.execution);
  report.status = 'PASS';
} catch (error) {
  report.status = 'FAIL'; report.error = String(error); process.exitCode = 1;
} finally {
  // Stop only the children created above. Main owns and removes its PG cluster.
  for (const child of [...children].reverse()) {
    if (child.exitCode !== null || child.signalCode !== null) continue;
    child.kill('SIGINT'); await Promise.race([once(child, 'exit'), delay(10_000)]);
    if (child.exitCode === null && child.signalCode === null) { child.kill('SIGKILL'); await once(child, 'exit'); }
  }
  await Promise.all(streams.map(stream => new Promise(done => stream.end(done))));
  try {
    report.mainHost = JSON.parse(await readFile(join(out, 'main-host/host-result.json'), 'utf8'));
    assert.equal(report.mainHost.status, 'PASS'); report.ownedMainCleanupCompleted = true;
  } catch (error) { report.ownedMainCleanupCompleted = false; report.cleanupError = String(error); report.status = 'FAIL'; process.exitCode = 1; }
  report.upstreamHeadAfter = execFileSync('git', ['rev-parse', 'HEAD'], { cwd: root, encoding: 'utf8' }).trim();
  report.completedAt = new Date().toISOString();
  await writeFile(join(out, 'owned-result.json'), JSON.stringify(report, null, 2) + '\n');
  console.log(JSON.stringify({ status: report.status, browserExit: report.browserExit,
    ownedMainCleanupCompleted: report.ownedMainCleanupCompleted, upstream: report.upstreamCheckout }));
}
