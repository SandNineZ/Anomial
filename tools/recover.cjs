// Offline structural recovery. Never evaluates application factories.
const fs = require('node:fs'), path = require('node:path'), crypto = require('node:crypto');
const root = path.resolve(__dirname, '..'), app = path.join(root, 'runtime/resources/app');
const parser = require(path.join(app, 'node_modules/@babel/parser'));
const generate = require(path.join(app, 'node_modules/@babel/generator')).default;
const hash = value => crypto.createHash('sha256').update(value).digest('hex').toUpperCase();
const parse = text => parser.parse(text, { sourceType: 'unambiguous' });
const ignored = new Set(['start', 'end', 'loc', 'extra', 'leadingComments', 'innerComments', 'trailingComments', 'comments', 'tokens', 'errors']);
function semantic(value) {
  if (Array.isArray(value)) return value.map(semantic);
  if (!value || typeof value !== 'object') return value;
  // Babel may add braces around a lone nested if to guard dangling else.
  if (value.type === 'BlockStatement' && value.body.length === 1 && value.body[0].type === 'IfStatement' && !value.directives?.length) return semantic(value.body[0]);
  return Object.fromEntries(Object.keys(value).filter(k => !ignored.has(k)).sort().map(k => [k, semantic(value[k])]));
}
function walk(node, fn) {
  if (!node || typeof node !== 'object') return;
  if (fn(node) === false) return;
  for (const value of Object.values(node)) {
    if (Array.isArray(value)) value.forEach(v => walk(v, fn));
    else if (value && typeof value === 'object') walk(value, fn);
  }
}
function files(dir, prefix = '') {
  const result = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.isSymbolicLink()) throw Error('Unexpected source link');
    const relative = prefix + entry.name;
    if (entry.isDirectory()) result.push(...files(path.join(dir, entry.name), relative + '/'));
    else result.push(relative);
  }
  return result;
}
function write(relative, content) {
  const destination = path.resolve(root, relative);
  if (!destination.startsWith(root + path.sep)) throw Error('Unsafe source destination');
  fs.mkdirSync(path.dirname(destination), { recursive: true }); fs.writeFileSync(destination, content);
}
const sourceRoot = path.join(root, 'src');
if (fs.existsSync(sourceRoot)) {
  if (!process.argv.includes('--refine-format')) throw Error('Recovered source already exists; refusing overwrite.');
  const prior = JSON.parse(fs.readFileSync(path.join(root, 'provenance/recovery-manifest.json')));
  for (const row of [...prior.direct, ...prior.modules]) {
    if (hash(fs.readFileSync(path.join(root, row.source))) !== (row.sourceBaselineSha256 ?? row.sha256)) throw Error('Source edited; refusing recovery overwrite: ' + row.source);
  }
}
const moduleRows = [], bundles = [], direct = [], warnings = [];
for (const relative of ['package.json', ...files(path.join(app, 'electron')).map(p => 'electron/' + p)]) {
  const bytes = fs.readFileSync(path.join(app, relative));
  write('src/' + relative, bytes); direct.push({ source: 'src/' + relative, destination: relative, sha256: hash(bytes) });
}
for (const relative of files(path.join(app, 'out')).map(p => 'out/' + p)) {
  const bytes = fs.readFileSync(path.join(app, relative)), text = relative.endsWith('.js') ? bytes.toString('utf8') : null;
  const factories = [];
  if (text && relative.startsWith('out/_next/static/chunks/') && !path.basename(relative).startsWith('turbopack')) {
    const ast = parse(text);
    walk(ast, node => {
      if (node.type !== 'CallExpression' || node.callee.type !== 'MemberExpression' || node.callee.property.name !== 'push') return;
      if (!text.slice(node.callee.object.start, node.callee.object.end).includes('TURBOPACK')) return;
      const array = node.arguments[0]; if (array?.type !== 'ArrayExpression') return;
      let ids = [];
      for (const entry of array.elements.slice(1)) {
        if (entry && ['NumericLiteral', 'StringLiteral'].includes(entry.type)) ids.push(entry.value);
        else if (entry && ['ArrowFunctionExpression', 'FunctionExpression'].includes(entry.type) && ids.length) {
          factories.push({ ids, node: entry }); ids = [];
        } else ids = [];
      }
      return false;
    });
  }
  if (!factories.length) {
    write('src/' + relative, bytes); direct.push({ source: 'src/' + relative, destination: relative, sha256: hash(bytes) });
    continue;
  }
  const bundle = path.basename(relative, '.js');
  const template = 'provenance/bundles/' + path.basename(relative);
  write(template, bytes);
  const pieces = [];
  for (const { ids, node } of factories) {
    const exports = new Set(), imports = new Set(), declarations = [];
    const context = node.params[0]?.name;
    walk(node.body, child => {
      if (child.type === 'CallExpression' && child.callee.type === 'MemberExpression' && child.callee.object.name === context) {
        const name = child.callee.property.name, arg = child.arguments[0];
        if (['i', 'A', 'r'].includes(name) && ['NumericLiteral', 'StringLiteral'].includes(arg?.type)) imports.add(arg.value);
        if (name === 's' && arg?.type === 'ArrayExpression') for (let index = 0; index < arg.elements.length;) {
          const entry = arg.elements[index]; if (entry?.type === 'StringLiteral') exports.add(entry.value);
          index += arg.elements[index + 1]?.type === 'NumericLiteral' ? 3 : 2;
        }
      }
    });
    const label = [...exports].slice(0, 2).join('-').replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 38);
    const id = ids.slice(0, 3).map(String).join('_').replace(/[^a-zA-Z0-9_-]/g, '_');
    const source = 'src/modules/' + bundle + '/module-' + id + (label ? '--' + label : '') + '.js';
    let pretty = generate(node, { comments: true, compact: false, minified: false }, text).code;
    const originalAst = JSON.stringify(semantic(node));
    const parsed = parser.parseExpression(pretty);
    if (JSON.stringify(semantic(parsed)) !== originalAst) {
      warnings.push({ source, reason: 'Formatter AST differed; original factory syntax retained.' });
      pretty = text.slice(node.start, node.end);
    }
    const banner = '// Recovered factory; IDs ' + ids.join(', ') + '. Original names not inferred.\n// Bundle: ' + relative + '\n';
    const readable = banner + pretty + '\n';
    write(source, readable);
    const prettyAst = parser.parseExpression(readable);
    walk(prettyAst.body, child => {
      if (['FunctionDeclaration', 'ClassDeclaration'].includes(child.type) && child.id) declarations.push({ name: child.id.name, kind: child.type, line: child.loc.start.line });
    });
    const row = {
      bundle: relative, ids, source, exports: [...exports],
      importCandidates: [...imports], declarations,
      originalRange: { start: node.start, end: node.end, unit: 'UTF-16 code units', semantics: 'half-open' },
      originalByteRange: { start: Buffer.byteLength(text.slice(0, node.start)), end: Buffer.byteLength(text.slice(0, node.end)), semantics: 'half-open UTF-8' },
      originalSha256: hash(text.slice(node.start, node.end)), sourceBaselineSha256: hash(readable),
      astEquivalentAtRecovery: !warnings.some(w => w.source === source)
    };
    moduleRows.push(row); pieces.push({ source, start: node.start, end: node.end, sourceBaselineSha256: row.sourceBaselineSha256 });
  }
  bundles.push({ destination: relative, template, templateSha256: hash(bytes), factories: pieces });
}
const baseline = JSON.parse(fs.readFileSync(path.join(root, 'provenance/baseline-manifest.json')));
const manifest = {
  schema: 1, createdAt: new Date().toISOString(), archiveSha256: baseline.archiveSha256,
  method: 'AST factory boundaries; formatting only. Comparison ignores positions/comments/raw literal spelling and transparent lone-if blocks. Original unchanged factory bytes used by build.',
  originalProjectRecovered: false, sourceMapsPresentInOriginal: false, runtimeEquivalenceTested: false,
  limitations: ['Names and TypeScript/JSX originals unavailable.', 'Import candidates are literal syntax, not proven lexical resolution.', 'Factories remain intact to preserve closures and registration aliases.', 'Vendor code retained; no dependency upgrades.'],
  bundles, direct, modules: moduleRows, warnings
};
write('provenance/recovery-manifest.json', JSON.stringify(manifest, null, 2) + '\n');
write('docs/MODULES.md', '# Recovered modules\n\nFactory exports are observed registration strings. Imports are candidates. Bundled names remain original.\n\n| IDs | Exports | Editable source |\n|---|---|---|\n' + moduleRows.map(m => '| ' + m.ids.join(', ') + ' | ' + m.exports.slice(0, 8).join(', ').replaceAll('|', '\\|') + ' | [' + path.basename(m.source) + '](../' + m.source + ') |').join('\n') + '\n');
console.log(JSON.stringify({ bundles: bundles.length, factories: moduleRows.length, directFiles: direct.length, warnings: warnings.length, source: sourceRoot }, null, 2));
