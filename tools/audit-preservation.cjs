// File-content audit only. Does not evaluate application code.
const fs = require('node:fs'), path = require('node:path'), crypto = require('node:crypto');
const asar = require('./vendor/node_modules/@electron/asar/lib/asar.js');
const root = path.resolve(__dirname, '..'), installed = path.join(root, '..', 'resources/app.asar');
const packed = path.join(root, 'dist/app.asar'), app = path.join(root, 'runtime/resources/app');
const baseline = JSON.parse(fs.readFileSync(path.join(root, 'provenance/baseline-manifest.json')));
const recovery = JSON.parse(fs.readFileSync(path.join(root, 'provenance/recovery-manifest.json')));
const after = process.argv.includes('--plugins-removed');
const hash = bytes => crypto.createHash('sha256').update(bytes).digest('hex').toUpperCase();
const archiveHash = file => hash(fs.readFileSync(file));
function archiveFiles(file) {
  const rows = [];
  function walk(tree, prefix = '') {
    for (const [name, row] of Object.entries(tree)) {
      const relative = prefix + name;
      if (row.files) walk(row.files, relative + '/');
      else if (row.link) throw Error('Unexpected archive link');
      else rows.push(relative);
    }
  }
  walk(asar.getRawHeader(file).header.files); return rows.sort();
}
function localFiles(directory, prefix = '') {
  const rows = [];
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    if (entry.isSymbolicLink()) throw Error('Unexpected local link');
    const relative = prefix + entry.name;
    if (entry.isDirectory()) rows.push(...localFiles(path.join(directory, entry.name), relative + '/'));
    else rows.push(relative);
  }
  return rows.sort();
}
const originalNames = archiveFiles(installed), builtNames = archiveFiles(packed), localNames = localFiles(app);
if (JSON.stringify(originalNames) !== JSON.stringify(builtNames) || JSON.stringify(originalNames) !== JSON.stringify(localNames)) throw Error('File inventory differs.');
if (archiveHash(installed) !== baseline.archiveSha256) throw Error('Installed baseline changed.');
const recorded = new Map(baseline.files.map(r => [r.path, r.sha256]));
const changed = [], errors = [];
for (const relative of originalNames) {
  const key = relative.replaceAll('/', '\\');
  const originalHash = hash(asar.extractFile(installed, key));
  const runtimeHash = hash(fs.readFileSync(path.join(app, relative)));
  const packedHash = hash(asar.extractFile(packed, key));
  if (originalHash !== recorded.get(relative)) errors.push(relative + ': recorded baseline mismatch');
  if (runtimeHash !== packedHash) errors.push(relative + ': runtime/package mismatch');
  if (runtimeHash !== originalHash) changed.push({ path: relative, originalSha256: originalHash, currentSha256: runtimeHash });
}
const changedFactories = recovery.modules.filter(row => hash(fs.readFileSync(path.join(root, row.source))) !== row.sourceBaselineSha256).map(row => row.source);
for (const row of baseline.runtime) {
  if (hash(fs.readFileSync(path.join(root, 'runtime', row.path))) !== row.sha256) errors.push(row.path + ': Electron/native support mismatch');
}
const expectedBundle = 'out/_next/static/chunks/2mb3uhak2l-1d.js';
const expectedFactory = 'src/modules/2mb3uhak2l-1d/module-76535--Editor.js';
if (after ? changed.length !== 1 || changed[0]?.path !== expectedBundle || changedFactories.length !== 1 || changedFactories[0] !== expectedFactory : changed.length !== 0 || changedFactories.length !== 0) errors.push('Unexpected change scope');
if (errors.length) throw Error(JSON.stringify(errors));
const report = {
  auditedAt: new Date().toISOString(), mode: after ? 'plugins-tab-removed' : 'unmodified-recovery',
  installedArchiveSha256: archiveHash(installed), rebuiltArchiveSha256: archiveHash(packed),
  exactFileInventory: true, filesChecked: originalNames.length, filesMissing: 0, filesExtra: 0,
  unchangedPackageFiles: originalNames.length - changed.length,
  changedPackageFiles: changed, changedFactories,
  unchangedFactories: recovery.modules.length - changedFactories.length,
  runtimeSupportFilesVerified: baseline.runtime.length,
  everyRuntimeFileMatchesRebuiltPackage: true, installedArchiveUnchanged: true,
  originalTypeScriptRecovered: false, originalSourceMapsPresent: false,
  limitations: ['Byte preservation proves inclusion of distributed files, not absence of old bugs.', 'Recovery cannot restore original names/types/comments absent from shipped package.', 'Modification capacity is established for editable JavaScript and existing build pipeline; future features require implementation and validation.']
};
const destination = path.join(root, 'provenance', after ? 'plugins-removal-preservation-audit.json' : 'recovery-preservation-audit.json');
fs.writeFileSync(destination, JSON.stringify(report, null, 2) + '\n');
console.log(JSON.stringify(report, null, 2));
