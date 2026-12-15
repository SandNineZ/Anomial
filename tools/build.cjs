const fs = require('node:fs'), path = require('node:path'), crypto = require('node:crypto');
const { spawnSync } = require('node:child_process');
const root = path.resolve(__dirname, '..'), app = path.join(root, 'runtime/resources/app');
const hash = value => crypto.createHash('sha256').update(value).digest('hex').toUpperCase();
function resolve(relative) {
  const absolute = path.resolve(root, relative);
  if (!absolute.startsWith(root + path.sep)) throw Error('Path outside workspace: ' + relative);
  return absolute;
}
function parse(parser, text, filename) {
  try { parser.parse(text, { sourceType: 'unambiguous' }); }
  catch (error) { throw Error(filename + ': ' + error.message); }
}
function ensureStopped() {
  if (process.platform !== 'win32') return;
  const executable = path.join(root, 'runtime/Animoia.exe').replaceAll("'", "''");
  const command = "$ErrorActionPreference='Stop'; $taskProcess=@(Get-CimInstance Win32_Process -Filter \"Name='Animoia.exe'\" | Where-Object { $_.ExecutablePath -eq '" + executable + "' -or -not $_.ExecutablePath }); if($taskProcess.Count){Write-Output 'Close the editable Animoia before building.';exit 2}";
  const result = spawnSync('powershell.exe', ['-NoProfile', '-NonInteractive', '-Command', command], { encoding: 'utf8', windowsHide: true });
  if (result.status !== 0) throw Error(result.stdout.trim() || result.stderr.trim() || 'Could not check Animoia processes.');
}
async function main() {
  const checkOnly = process.argv.includes('--check');
  const pack = process.argv.includes('--pack');
  const manifestBytes = fs.readFileSync(resolve('provenance/recovery-manifest.json'));
  const manifest = JSON.parse(manifestBytes);
  const sources = new Map();
  const signature = crypto.createHash('sha256').update(hash(fs.readFileSync(__filename))).update(hash(manifestBytes));
  function readSource(relative) {
    const bytes = fs.readFileSync(resolve(relative));
    sources.set(relative, bytes);
    signature.update(hash(bytes));
  }
  for (const row of manifest.direct) readSource(row.source);
  for (const bundle of manifest.bundles) {
    readSource(bundle.template);
    for (const factory of bundle.factories) readSource(factory.source);
  }
  const inputHash = signature.digest('hex');
  const reportPath = resolve('provenance/last-build.json');
  if (process.argv.includes('--if-needed') && !checkOnly && !pack) {
    let previous;
    try { previous = JSON.parse(fs.readFileSync(reportPath, 'utf8')); } catch {}
    if (previous?.inputHash === inputHash && Array.isArray(previous.files)) {
      const outputs = [...manifest.direct, ...manifest.bundles];
      if (outputs.length === previous.files.length && outputs.every(({ destination }, index) => {
        const recorded = previous.files[index];
        const output = resolve('runtime/resources/app/' + destination);
        return recorded?.path === destination && fs.existsSync(output) && hash(fs.readFileSync(output)) === recorded.sha256;
      })) {
        console.log('Build verified and up to date.');
        return;
      }
    }
  }
  if (!checkOnly) ensureStopped();
  const parser = require(path.join(app, 'node_modules/@babel/parser'));
  const planned = new Map(), changedModules = [], changedFiles = [];
  for (const row of manifest.direct) {
    const bytes = sources.get(row.source);
    if (row.destination.endsWith('.js')) parse(parser, bytes.toString('utf8'), row.source);
    if (row.destination.endsWith('.json')) JSON.parse(bytes.toString('utf8'));
    planned.set(row.destination, bytes);
  }
  for (const bundle of manifest.bundles) {
    const originalBytes = sources.get(bundle.template);
    if (hash(originalBytes) !== bundle.templateSha256) throw Error('Baseline bundle template modified: ' + bundle.template);
    const original = originalBytes.toString('utf8');
    const edits = [];
    for (const factory of bundle.factories) {
      const bytes = sources.get(factory.source);
      if (hash(bytes) === factory.sourceBaselineSha256) continue;
      const text = bytes.toString('utf8');
      let node;
      try { node = parser.parseExpression(text); } catch (error) { throw Error(factory.source + ': ' + error.message); }
      if (!['ArrowFunctionExpression', 'FunctionExpression'].includes(node.type)) throw Error('Expected module factory expression: ' + factory.source);
      edits.push({ ...factory, text: '(' + text.trim() + '\n)' }); changedModules.push(factory.source);
    }
    let result = original;
    for (const edit of edits.sort((a, b) => b.start - a.start)) result = result.slice(0, edit.start) + edit.text + result.slice(edit.end);
    parse(parser, result, bundle.destination); planned.set(bundle.destination, Buffer.from(result));
  }
  const packageBytes = planned.get('package.json'), pkg = JSON.parse(packageBytes);
  if (!pkg.main || path.isAbsolute(pkg.main) || pkg.main.includes('..')) throw Error('Unsafe application main entry');
  if (!planned.has(pkg.main) && !fs.existsSync(resolve('runtime/resources/app/' + pkg.main))) throw Error('Application main entry missing');
  if (checkOnly) {
    const report = { checkedAt: new Date().toISOString(), sourcesValid: true, buildInputs: planned.size, changedModules, runtimeModified: false, applicationExecuted: false, testsRun: false };
    fs.writeFileSync(resolve('provenance/prepared-build.json'), JSON.stringify(report, null, 2) + '\n');
    console.log(JSON.stringify(report, null, 2));
    return;
  }
  // Validate every source first, then publish files. A failed write restores preimages.
  for (const [relative, bytes] of planned) {
    const destination = resolve('runtime/resources/app/' + relative);
    let prior;
    try { prior = fs.readFileSync(destination); } catch (error) { if (error.code !== 'ENOENT') throw error; }
    if (!prior || !bytes.equals(prior)) changedFiles.push({ relative, destination, bytes, prior });
  }
  ensureStopped();
  const committed = [];
  try {
    for (const row of changedFiles) {
      const temporary = row.destination + '.mod-build.tmp';
      fs.writeFileSync(temporary, row.bytes);
      try { fs.renameSync(temporary, row.destination); } catch (error) { fs.rmSync(temporary, { force: true }); throw error; }
      committed.push(row);
    }
  } catch (error) {
    for (const row of committed.reverse()) {
      if (row.prior) fs.writeFileSync(row.destination, row.prior);
      else fs.unlinkSync(row.destination);
    }
    throw error;
  }
  const report = {
    builtAt: new Date().toISOString(), baseArchiveSha256: manifest.archiveSha256, inputHash,
    changedModules, changedFiles: changedFiles.map(r => r.relative),
    untouchedModuleBytesPreserved: true, applicationExecuted: false, runtimeTestsRun: false,
    files: [...planned].map(([name, bytes]) => ({ path: name, bytes: bytes.length, sha256: hash(bytes) }))
  };
  if (pack) {
    const asar = require('./vendor/node_modules/@electron/asar/lib/asar.js');
    const dist = resolve('dist'); fs.mkdirSync(dist, { recursive: true });
    const temporary = path.join(dist, 'app.asar.stage.tmp'), destination = path.join(dist, 'app.asar');
    await asar.createPackage(app, temporary);
    const entries = asar.listPackage(temporary).filter(p => !asar.statFile(temporary, p.slice(1)).files);
    let verified = 0;
    for (const entry of entries) {
      const relative = entry.slice(1), packed = asar.extractFile(temporary, relative);
      if (hash(packed) !== hash(fs.readFileSync(path.join(app, relative)))) throw Error('Packaged content mismatch: ' + relative);
      verified++;
    }
    fs.renameSync(temporary, destination);
    report.packaged = { path: destination, sha256: hash(fs.readFileSync(destination)), verifiedFiles: verified };
  }
  fs.writeFileSync(reportPath, JSON.stringify(report, null, 2) + '\n');
  console.log(JSON.stringify({ changedModules: changedModules.length, changedFiles: report.changedFiles, buildInputs: planned.size, javascriptFilesChecked: [...planned.keys()].filter(p => p.endsWith('.js')).length, packaged: report.packaged ?? null, liveInstalledAppModified: false }, null, 2));
}
main().catch(error => { console.error(error.message); process.exitCode = 1; });
