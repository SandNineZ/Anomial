// Refresh navigation metadata only. Never changes baseline hashes or executable code.
const fs = require('node:fs'), path = require('node:path');
const root = path.resolve(__dirname, '..');
const parser = require(path.join(root, 'runtime/resources/app/node_modules/@babel/parser'));
const file = path.join(root, 'provenance/recovery-manifest.json');
const manifest = JSON.parse(fs.readFileSync(file));
function walk(node, fn) {
  if (!node || typeof node !== 'object') return;
  fn(node);
  for (const value of Object.values(node)) if (Array.isArray(value)) value.forEach(v => walk(v, fn));
  else if (value && typeof value === 'object') walk(value, fn);
}
for (const row of manifest.modules) {
  const expression = parser.parseExpression(fs.readFileSync(path.join(root, row.source), 'utf8'));
  const context = expression.params[0]?.name, names = new Set(), imports = new Set(), groups = [], declarations = [];
  walk(expression.body, node => {
    if (['FunctionDeclaration', 'ClassDeclaration'].includes(node.type) && node.id) declarations.push({ name: node.id.name, kind: node.type, line: node.loc.start.line });
    if (node.type !== 'CallExpression' || node.callee.type !== 'MemberExpression' || node.callee.object.name !== context) return;
    const method = node.callee.property.name, argument = node.arguments[0];
    if (['i', 'A', 'r'].includes(method) && ['StringLiteral', 'NumericLiteral'].includes(argument?.type)) imports.add(argument.value);
    if (method !== 's' || argument?.type !== 'ArrayExpression') return;
    const exports = [];
    for (let index = 0; index < argument.elements.length;) {
      const entry = argument.elements[index];
      if (entry?.type === 'StringLiteral') { names.add(entry.value); exports.push(entry.value); }
      index += argument.elements[index + 1]?.type === 'NumericLiteral' ? 3 : 2;
    }
    const idNode = node.arguments[1], id = ['StringLiteral', 'NumericLiteral'].includes(idNode?.type) ? idNode.value : row.ids[0];
    groups.push({ id, names: exports });
  });
  Object.assign(row, { exports: [...names], exportGroups: groups, importCandidates: [...imports], declarations });
}
manifest.indexedAt = new Date().toISOString();
fs.writeFileSync(file, JSON.stringify(manifest, null, 2) + '\n');
const modules = manifest.modules;
fs.writeFileSync(path.join(root, 'docs/MODULES.md'), '# Recovered modules\n\nFactory IDs and export names from literal Turbopack registration. Imports are candidates. See recovery manifest for alias/export groups and symbol lines.\n\n| IDs | Exports (first 8) | Editable source |\n|---|---|---|\n' + modules.map(m => '| ' + m.ids.join(', ') + ' | ' + m.exports.slice(0, 8).join(', ').replaceAll('|', '\\|') + ' | [' + path.basename(m.source) + '](../' + m.source + ') |').join('\n') + '\n');
const find = name => modules.find(m => m.exports.includes(name));
const link = row => row ? '[' + path.basename(row.source) + '](../' + row.source + ')' : 'Unresolved';
const editor = find('Editor'), model = find('useEditor');
const features = [
  ['Painel principal, timeline e propriedades', find('Editor')],
  ['Estado do projeto, undo, efeitos e avaliação', model],
  ['Composição GPU e renderização', find('Renderer')],
  ['Leitura e decodificação de vídeo', find('VideoSourceManager')],
  ['Reprodução e mixagem de áudio', find('AudioMixer')],
  ['Exportação', find('ExportDialog')],
  ['Janela Rigid Bodies / Bake', find('RigidBodyWindow')],
  ['Puppet mesh / cache geométrico', find('buildPuppetMesh')],
  ['EXR / leitura paralela', find('decodeExrOffThread')]
];
const symbols = [
  ['Snapping da timeline', 'modTimelineSnap'], ['Configurações visuais', 'ModWorkspaceSettings'],
  ['Configurações de timeline', 'ModWorkflowSettings'], ['Perfil de playback', 'ModPlaybackSettings'],
  ['Controle adaptativo', 'ModPlaybackController'], ['Cache GPU de frames', 'ru'],
  ['Campos / botão de keyframe', 'df'], ['Keyframes nas faixas', 'cq'], ['Graph editor', 'uI'],
  ['Agulha', 'uR'], ['Timeline', 'uD'], ['Motor de preview / relógio', 'mH']
];
let text = '# Mapa de funcionalidades\n\nNomes de exports observados; rótulos funcionais baseados no código e no histórico do MOD. Variáveis minificadas preservadas. As linhas abaixo pertencem aos módulos recuperados.\n\n| Área | Fonte |\n|---|---|\n' + features.map(([label, row]) => '| ' + label + ' | ' + link(row) + ' |').join('\n');
text += '\n\n## Pontos de entrada do Editor\n\n' + symbols.map(([label, name]) => { const symbol = editor?.declarations.find(d => d.name === name); return '- ' + label + ': `' + name + '`' + (symbol ? ', linha ' + symbol.line : '') + '.'; }).join('\n');
text += '\n\n## Tracks / copiar / colar / overwrite\n\n' + (model?.declarations.filter(d => /mod.*(Track|Clipboard|Overwrite)|modTimelinePreviewEnd|modTimelinePlaybackRange/.test(d.name)).map(d => '- `' + d.name + '`, linha ' + d.line + '.').join('\n') ?? 'Consultar o módulo de estado.');
text += '\n\n## Processo Electron\n\n- `src/electron/main.js`: janela, protocolo local, arquivos e IPC.\n- `src/electron/preload.js`: API exposta ao renderer.\n- `src/electron/config.js`: configuração nativa.\n- `src/out/`: HTML, CSS, imagens e bootstraps preservados.\n\n## Dependências e análise\n\n- `provenance/sbom/`: SBOM e comparação de versões.\n- `provenance/rea-fuses.json`: executável admite app fora do ASAR; nenhum fuse alterado.\n- `provenance/rea-entrypoints-summary.json`: análise estática focada, com limites e referências de Evidence.\n- `provenance/rea-partial-summary.json`: resultado preservado da análise ampla interrompida.\n- `provenance/recovery-manifest.json`: factories, aliases, export groups, imports candidatos, ranges e hashes.\n\nEsta recuperação não demonstra funcionamento dos efeitos nem substitui observação de runtime.\n';
fs.writeFileSync(path.join(root, 'docs/FEATURE-MAP.md'), text);
console.log(JSON.stringify({ factories: modules.length, uniqueRegistrationIds: new Set(modules.flatMap(m => m.ids)).size, modelIdentified: !!model, missingFeatures: features.filter(f => !f[1]).map(f => f[0]) }, null, 2));
