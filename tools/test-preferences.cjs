// Focused component tests requested with the recovery proof.
// Runs the actual preferences component with inert JSX/hook adapters, not Electron.
const fs = require('node:fs'), path = require('node:path'), vm = require('node:vm'), assert = require('node:assert/strict');
const root = path.resolve(__dirname, '..');
const parser = require(path.join(root, 'runtime/resources/app/node_modules/@babel/parser'));
const relative = 'src/modules/2mb3uhak2l-1d/module-76535--Editor.js';
const source = fs.readFileSync(path.join(root, relative), 'utf8'), factory = parser.parseExpression(source);
const component = factory.body.body.find(n => n.type === 'FunctionDeclaration' && n.id.name === 'ry');
const registry = factory.body.body.filter(n => n.type === 'VariableDeclaration').flatMap(n => n.declarations).find(n => n.id.name === 'rx');
assert(component && registry);
const registrySource = source.slice(registry.init.start, registry.init.end);
const componentSource = source.slice(component.start, component.end);
const sections = ['appearance', 'shortcuts', 'performance'], labels = ['Appearance', 'Keyboard Shortcuts', 'Performance'];
const checks = [];
function check(name, condition) { assert(condition, name); checks.push(name); }
function mount(tab) {
  let hook = 0;
  const changes = [], listeners = new Map();
  const jsx = (type, props) => ({ type, props });
  const context = {
    r: { jsx, jsxs: jsx },
    a: { useState: () => { const index = hook++; return [index === 0 ? true : tab, value => changes.push({ index, value })]; }, useEffect: effect => effect() },
    ef: { useModalShortcutGuard() {} },
    window: { addEventListener: (name, listener) => listeners.set(name, listener), removeEventListener() {} },
    rf: 'animoia:open-preferences',
    rg() {}, rb() {}, rS() {}, rj() {}, tJ() {}, tG() {}, tV() {}, e$: { X() {} }
  };
  context.rx = vm.runInNewContext('(' + registrySource + ')', {});
  const tree = vm.runInNewContext('(' + componentSource + ')()', context, { timeout: 1000 });
  const nodes = [];
  function collect(value) {
    if (Array.isArray(value)) { value.forEach(collect); return; }
    if (!value || typeof value !== 'object') return;
    if (value.props) { nodes.push(value); collect(value.props.children); }
  }
  collect(tree);
  return { context, tree, nodes, changes, listeners };
}
check('Registry contains only Appearance, Keyboard Shortcuts and Performance', JSON.stringify(Object.keys(vm.runInNewContext('(' + registrySource + ')', {}))) === JSON.stringify(sections));
check('Plugin settings components deleted', !factory.body.body.some(n => n.type === 'FunctionDeclaration' && ['rE', 'rN', 'rC', 'rM'].includes(n.id.name)));
check('No plugin label or renderer reference in preferences component', !/Plug-ins|\bplugins\b|\brE\b/.test(componentSource));
for (const [index, tab] of sections.entries()) {
  const rendered = mount(tab);
  const buttons = rendered.nodes.filter(n => n.type === rendered.context.rg);
  check(tab + ': exactly three navigation buttons', buttons.length === 3);
  check(tab + ': labels preserved', JSON.stringify(buttons.map(b => b.props.label)) === JSON.stringify(labels));
  check(tab + ': correct content component', rendered.nodes.some(n => n.type === rendered.context[['rb', 'rS', 'rj'][index]]));
  buttons.forEach((button, target) => {
    button.props.onClick();
    check(tab + ': navigation to ' + sections[target], rendered.changes.at(-1)?.index === 1 && rendered.changes.at(-1)?.value === sections[target]);
  });
}
const rendered = mount('appearance'), open = rendered.listeners.get('animoia:open-preferences');
for (const invalid of ['plugins', 'constructor', 'toString', 'unknown', null]) {
  rendered.changes.length = 0; open({ detail: { tab: invalid } });
  check('Invalid external tab rejected: ' + invalid, !rendered.changes.some(c => c.index === 1));
  check('Preferences still opens for invalid request: ' + invalid, rendered.changes.some(c => c.index === 0 && c.value === true));
}
rendered.changes.length = 0; open({ detail: { tab: 'performance' } });
check('Valid external tab still accepted', rendered.changes.some(c => c.index === 1 && c.value === 'performance'));
const report = { testedAt: new Date().toISOString(), source: relative, testsPassed: checks.length, checks, method: 'Actual preferences function executed with inert JSX and hook adapters', fullElectronUiTest: false };
fs.writeFileSync(path.join(root, 'provenance/preferences-component-tests.json'), JSON.stringify(report, null, 2) + '\n');
console.log(JSON.stringify({ testsPassed: checks.length, fullElectronUiTest: false }, null, 2));
