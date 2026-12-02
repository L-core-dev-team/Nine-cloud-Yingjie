"""Read-only evidence byte/identity audit; does not rerun gameplay or mutate source."""
import hashlib
import json
import re
import subprocess
from datetime import datetime, timezone
from pathlib import Path

W = Path('/workspace/scratch/914b19e157a8')
Y = W / 'Nine-cloud-Yingjie-r04'
U = W / 'Nine-cloud-r03-pinned'
C = Y / 'packages/playable-loop/companion-r04'
E = C / 'evidence'
OUT = W / 'r04-independent/final-evidence-audit.json'

def sha(data):
    return hashlib.sha256(data).hexdigest()

def read(path):
    return json.loads(path.read_text())

def git(cwd, *args):
    return subprocess.check_output(['git', *args], cwd=cwd).decode().strip()

audit = {
    'performedAtUtc': datetime.now(timezone.utc).isoformat(),
    'reviewer': '/root/r04_independent',
    'level': 'READ_ONLY_SOURCE_AND_RECORDED_EVIDENCE_AUDIT; NOT_A_BROWSER_RERUN',
    'claims': [],
    'mismatches': [],
}

def compare(label, actual, expected):
    ok = actual == expected
    if not ok:
        audit['mismatches'].append({'label': label, 'actual': actual, 'expected': expected})
    return ok

local = '9d58084815454cc27706c539de3cd4806657252e'
remote = '00ac87298502a94bc376739b57d86bd3df311e72'
tree = '626ecafa6f349e8ffe30e3a1aee8b17c80176c12'
audit['gitIdentity'] = {
    'local': local, 'remoteCode': remote,
    'localTree': git(Y, 'rev-parse', local + '^{tree}'),
    'remoteTree': git(Y, 'rev-parse', remote + '^{tree}'),
    'currentHead': git(Y, 'rev-parse', 'HEAD'),
    'upstreamHead': git(U, 'rev-parse', 'HEAD'),
    'upstreamTree': git(U, 'rev-parse', 'HEAD^{tree}'),
}
compare('localTree', audit['gitIdentity']['localTree'], tree)
compare('remoteTree', audit['gitIdentity']['remoteTree'], tree)
identity = read(E / 'execution-source-identity.json')
audit['sourceFiles'] = []
for entry in identity['sources']:
    current = (Y / entry['path']).read_bytes()
    fixed = subprocess.check_output(['git', 'show', local + ':' + entry['path']], cwd=Y)
    audit['sourceFiles'].append({
        'path': entry['path'], 'sha256': sha(current),
        'currentMatchesFixedGitBytes': compare(entry['path'] + ': git bytes', sha(current), sha(fixed)),
        'matchesRecordedDigest': compare(entry['path'] + ': recorded', sha(current), entry['sha256']),
    })
audit['crossReviewDifferences'] = [x['path'] for x in identity['crossReviewComparison'] if not x['equal']]
compare('cross-review difference count', len(audit['crossReviewDifferences']), 2)

runs = [
    ('r04-visual-owned-first', 'first-journey-assumption'),
    ('r04-visual-owned-second', 'second-hidden-button'),
    ('r04-visual-owned-final', 'third-unbounded-finished'),
    ('r04-denial-owned', 'denial-probe'),
    ('r04-visual-owned-green', 'final-green'),
    ('r04-serve-control', 'serve-control'),
]
audit['runs'] = []
for dirname, archived in runs:
    directory = W / dirname
    owner = read(directory / 'owned-result.json')
    raw_browser = directory / 'browser/browser-result.json'
    browser = read(raw_browser) if raw_browser.exists() else None
    pglog = (directory / 'main-host/postgres.log').read_text()
    initlog = (directory / 'main-host/initdb.log').read_text()
    match = re.search(r'creating directory (\S+)/data \.\.\.', initlog)
    cluster = match.group(1) if match else None
    record = {
        'originalDirectory': dirname, 'archivedDirectory': archived,
        'ownerStatus': owner['status'], 'browserStatus': browser['status'] if browser else 'NOT_RUN',
        'checks': len(browser['checks']) if browser else 0,
        'checksPass': sum(c['status'] == 'PASS' for c in browser['checks']) if browser else 0,
        'acceptedTurns': len(browser['turns']) if browser else 0,
        'browserScriptSha256': owner['browserScriptSha256'],
        'ownedMainCleanupCompleted': owner['ownedMainCleanupCompleted'],
        'mainHostStatus': owner['mainHost']['status'],
        'postgresShutdownMessage': 'database system is shut down' in pglog,
        'temporaryCluster': cluster,
        'temporaryClusterAbsentAtAudit': cluster is not None and not Path(cluster).exists(),
    }
    compare(dirname + ': archived owner', sha((E/'browser'/archived/'owned-result.json').read_bytes()), sha((directory/'owned-result.json').read_bytes()))
    if browser:
        compare(dirname + ': archived browser', sha((E/'browser'/archived/'browser-result.json').read_bytes()), sha(raw_browser.read_bytes()))
    audit['runs'].append(record)
    compare(dirname + ': cleanup metadata', record['ownedMainCleanupCompleted'], True)
    compare(dirname + ': PG shutdown', record['postgresShutdownMessage'], True)
    compare(dirname + ': cluster absent', record['temporaryClusterAbsentAtAudit'], True)

green_dir = W / 'r04-visual-owned-green'
green = read(green_dir / 'owned-result.json')
browser = read(green_dir / 'browser/browser-result.json')
compare('final browser script', sha((C/'browser-journey.mjs').read_bytes()), green['browserScriptSha256'])
compare('green checks', len(browser['checks']), 12)
compare('green turns', len(browser['turns']), 7)
compare('green screenshots', len(browser['screenshots']), 9)
for filename, digest in browser['companionSourceDigests'].items():
    compare('green source ' + filename, sha((C/filename).read_bytes()), digest)

artifact_checks = []
for entry in green['builtArtifacts']['files']:
    artifact_checks.append(compare('upstream build ' + entry['path'], sha((U/entry['path']).read_bytes()), entry['sha256']))
audit['upstreamBuildFilesVerified'] = len(artifact_checks)
audit['upstreamBuildFilesAllMatch'] = all(artifact_checks)
compact = json.dumps(green['builtArtifacts']['files'], ensure_ascii=False, separators=(',', ':')).encode()
compare('upstream build aggregate', sha(compact), green['builtArtifacts']['sha256'])
build = W/'r04-visual-build-final'
compare('visual build manifest', sha((build/'build.json').read_bytes()), green['visualBuildManifest']['sha256'])
audit['rendererBundleFilesVerified'] = []
for entry in green['visualBuildManifest']['value']['files']:
    audit['rendererBundleFilesVerified'].append({'path': entry['path'], 'match': compare('renderer '+entry['path'],sha((build/entry['path']).read_bytes()),entry['sha256'])})

index = read(E/'index.json')
audit['evidenceIndexSnapshotSha256'] = sha((E/'index.json').read_bytes())
audit['evidenceFilesChecked'] = len(index['files'])
for entry in index['files']:
    data = (E/entry['path']).read_bytes()
    compare('index bytes '+entry['path'], len(data), entry['bytes'])
    compare('index sha '+entry['path'], sha(data), entry['sha256'])

audit['finalScreenshots'] = []
for filename in browser['screenshots']:
    data = (green_dir/'browser'/filename).read_bytes()
    compare('archived screenshot '+filename, sha((E/'browser/final-green'/filename).read_bytes()),sha(data))
    audit['finalScreenshots'].append({'path':filename,'bytes':len(data),'sha256':sha(data)})

for name in ['REPORT.md','README.md','verification.json']:
    audit['claims'].append({'path':name, 'sha256':sha((C/name).read_bytes())})

verification=read(C/'verification.json')
compare('verification browser count', verification['browser']['pass'],len(browser['checks']))
compare('verification actions',verification['browser']['acceptedUiActions'],len(browser['turns']))
compare('verification head',verification['execution']['localExecutedCommit'],local)
components=(W/'r04-components-fixed-checkpoint.log').read_text()
compare('67 component summary',all(x in components for x in ['ℹ tests 67','ℹ pass 67','ℹ fail 0','ℹ skipped 0']),True)
compare('archived components exact bytes',sha((E/'root-components-fixed-checkpoint.log').read_bytes()),sha((W/'r04-components-fixed-checkpoint.log').read_bytes()))
audit['status']='PASS' if not audit['mismatches'] else 'FAIL'
OUT.write_text(json.dumps(audit,indent=2,ensure_ascii=False)+'\n')
print(json.dumps({'status':audit['status'],'mismatches':audit['mismatches'], 'sources':len(audit['sourceFiles']), 'upstreamBuildFiles':audit['upstreamBuildFilesVerified'], 'evidenceFiles':audit['evidenceFilesChecked'], 'runs':audit['runs']},indent=2,ensure_ascii=False))
