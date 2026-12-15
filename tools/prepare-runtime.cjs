const fs = require('node:fs');
const path = require('node:path');
const asar = require('./vendor/node_modules/@electron/asar/lib/asar.js');

const root = path.resolve(__dirname, '..');
const runtime = path.join(root, 'runtime');
const expectedVersion = require('../src/package.json').version;
const {runtime: runtimeFiles} = require('../provenance/baseline-manifest.json');

function prepare() {
  const baseArgument = process.argv[2];
  if (!baseArgument) throw Error('Uso: node tools/prepare-runtime.cjs "<pasta do Animoia 1.1.0>"');
  if (fs.existsSync(runtime)) {
    if (!fs.existsSync(path.join(runtime, 'Animoia.exe')) ||
        !fs.existsSync(path.join(runtime, 'resources/app/node_modules/@babel/parser/package.json'))) {
      throw Error('A pasta runtime já existe, mas está incompleta. Use uma extração nova do ZIP.');
    }
    console.log('Runtime já preparado. Abra Abrir-MOD.cmd.');
    return;
  }

  const base = path.resolve(baseArgument);
  const resources = path.join(base, 'resources');
  const archive = path.join(resources, 'app.asar');
  const unpackedApp = path.join(resources, 'app');
  const packed = fs.existsSync(archive);
  if (!fs.existsSync(path.join(base, 'Animoia.exe'))) throw Error('Animoia.exe ausente na pasta base.');
  const manifest = packed
    ? asar.extractFile(archive, 'package.json')
    : fs.readFileSync(path.join(unpackedApp, 'package.json'));
  const {name, version} = JSON.parse(manifest.toString('utf8'));
  if (name !== 'animoia' || version !== expectedVersion) {
    throw Error(`Use a versão ${expectedVersion} do Animoia como base.`);
  }

  const stage = fs.mkdtempSync(path.join(root, '.runtime-stage-'));
  try {
    for (const {path: relative} of runtimeFiles) {
      const source = path.join(base, relative);
      if (!fs.existsSync(source)) {
        if (relative.startsWith('resources/')) continue;
        throw Error(`Arquivo da instalação ausente: ${relative}`);
      }
      const destination = path.join(stage, relative);
      fs.mkdirSync(path.dirname(destination), {recursive: true});
      fs.copyFileSync(source, destination);
    }
    const app = path.join(stage, 'resources/app');
    if (packed) asar.extractAll(archive, app);
    else fs.cpSync(unpackedApp, app, {recursive: true});
    if (!fs.existsSync(path.join(app, 'node_modules/@babel/parser/package.json')) ||
        !fs.existsSync(path.join(app, 'electron/main.js'))) {
      throw Error('A instalação base não contém o editor e as dependências esperadas.');
    }
    fs.renameSync(stage, runtime);
  } finally {
    if (path.dirname(stage) === root && path.basename(stage).startsWith('.runtime-stage-')) {
      fs.rmSync(stage, {recursive: true, force: true});
    }
  }
  console.log('Runtime preparado. Abra Abrir-MOD.cmd para compilar e executar.');
}

try {
  prepare();
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
