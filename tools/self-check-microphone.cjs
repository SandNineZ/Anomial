const fs = require('node:fs'), fsp = require('node:fs/promises'), vm = require('node:vm'), assert = require('node:assert/strict'), path = require('node:path'), {EventEmitter} = require('node:events');
const root = path.resolve(__dirname, '..'), source = fs.readFileSync(path.join(root, 'src/modules/2mb3uhak2l-1d/module-76535--Editor.js'), 'utf8');
const native = fs.readFileSync(path.join(root, 'src/electron/main.js'), 'utf8');
const storage = native.slice(native.indexOf('// Microphone recording storage.'), native.indexOf('// End microphone recording storage.'));
const processor = source.match(/const code = `([\s\S]+?)`;/)[1];
const countdown = source.slice(source.indexOf('function modCountdownState('), source.indexOf('const modMicrophone ='));
const messages = [], handlers = new Map();
let Capture;
if (process.argv[2] === '--crash-writer') {
  const directory = path.resolve(process.argv[3]);
  assert.ok(directory.startsWith(root + path.sep));
  const context = vm.createContext({fs: fsp, path, Buffer, require, console, app: {getPath: () => directory}, ipcMain: {handle: (name, handler) => handlers.set(name, handler)}});
  vm.runInContext(storage, context);
  (async () => {
    const sender = new EventEmitter(); sender.id = 7;
    const event = {sender}, take = await handlers.get('microphone:begin')(event, {start: 0, fps: 30, projectId: 'project', compId: 'comp', trackId: 'track', sampleRate: 48000});
    await handlers.get('microphone:append')(event, {id: take.id, data: new Int16Array(4096).fill(1234)});
    process.send({id: take.id});
    setInterval(() => {}, 1000);
  })().catch(error => {console.error(error); process.exit(1);});
} else (async () => {
  const temporary = await fsp.mkdtemp(path.join(root, '.microphone-self-check-'));
  assert.ok(path.resolve(temporary).startsWith(root + path.sep));
  const context = vm.createContext({fs: fsp, path, Buffer, require, console, process: {platform: process.platform}, app: {getPath: () => temporary}, ipcMain: {handle: (name, handler) => handlers.set(name, handler)}, dialog: {showSaveDialog: async () => ({canceled: true})}, shell: {}, mainWindow: null,
    AudioWorkletProcessor: class {constructor() {this.port = {postMessage: value => messages.push(value)};}}, registerProcessor: (_, value) => {Capture = value;}});
  try {
    vm.runInContext(storage + '\n' + countdown + '\n' + processor, context);
    const capture = new Capture(), input = new Float32Array(2061);
    input[0] = -1; input[1] = 1; input[2] = .5;
    assert.equal(capture.process([[input]]), true);
    capture.port.onmessage({data: 'stop'});
    assert.equal(capture.process([[input]]), false); assert.equal(messages.at(-1).stopped, true);
    const chunks = messages.filter(message => message.data).map(message => message.data);
    assert.equal(chunks.length, 2); assert.equal(chunks[0][0], -32768); assert.equal(chunks[0][1], 32767); assert.equal(chunks[0][2], 16384);
    assert.equal(vm.runInContext('modCountdownState(3000, 3, 0).remaining', context), 3);
    assert.equal(vm.runInContext('modCountdownState(3000, 3, 1500).remaining', context), 2);
    assert.equal(vm.runInContext('modCountdownState(3000, 3, 3000).progress', context), 1);
    const sender = new EventEmitter(); sender.id = 1;
    const event = {sender}, metadata = {start: 2, fps: 30, projectId: 'project', compId: 'comp', trackId: 'track', sampleRate: 48000};
    const take = await handlers.get('microphone:begin')(event, metadata);
    for (const data of chunks) await handlers.get('microphone:append')(event, {id: take.id, data});
    // Simulate losing the process before Finish: the header still says zero samples.
    context.takeId = take.id;
    const active = vm.runInContext('microphoneTakes.get(takeId)', context);
    await active.queue; active.cleanup(); await active.handle.close();
    vm.runInContext('microphoneTakes.clear()', context);
    const wavPath = path.join(temporary, 'Recordings', take.id + '.wav');
    assert.equal((await fsp.readFile(wavPath)).readUInt32LE(40), 0);
    await fsp.appendFile(wavPath, Buffer.from([1]));
    const recovered = await handlers.get('microphone:list')();
    assert.equal(recovered.length, 1); assert.equal(recovered[0].samples, 2061); assert.equal(recovered[0].duration, 2061 / 48000);
    const bytes = await fsp.readFile(wavPath);
    assert.equal(bytes.length, 44 + 2061 * 2); assert.equal(bytes.readUInt32LE(4), bytes.length - 8); assert.equal(bytes.readUInt32LE(40), 2061 * 2); assert.equal(bytes.readInt16LE(44), -32768);
    await assert.rejects(() => handlers.get('microphone:finish')(event, '../outside'), /Invalid recording ID/);
    assert.equal(await handlers.get('microphone:save')(event, take.id), false);
    await handlers.get('microphone:inserted')(event, take.id);
    assert.equal((await handlers.get('microphone:list')()).length, 0);
    assert.equal(fs.existsSync(wavPath), false);
    assert.equal(fs.existsSync(path.join(temporary, 'Recordings', take.id + '.json')), false);
    // The project must contain usable media after the temporary WAV is deleted.
    const media = fs.readFileSync(path.join(root, 'src/modules/0fbmk5ib9ynm1/module-50810_92743_54549--del-get.js'), 'utf8');
    const parser = require(path.join(root, 'runtime/resources/app/node_modules/@babel/parser'));
    const needed = new Set(['eP', 'eF', 'eM', 'eL', 'eC', 'eX']);
    const functions = parser.parseExpression(media).body.body.filter(node => node.type === 'FunctionDeclaration' && needed.has(node.id.name));
    assert.equal(functions.length, needed.size);
    Object.assign(context, {Blob, CompressionStream, DecompressionStream, TransformStream, Response, btoa, atob, window: {animoia: {}}, ec: {APP_VERSION: 'self-check'}, S: () => null, et: async () => new Blob([bytes], {type: 'audio/wav'}), eT: value => value});
    vm.runInContext(functions.map(node => media.slice(node.start, node.end)).join('\n'), context);
    context.project = {assets: [{id: 'recorded', name: 'Recorded audio', type: 'audio', modMicrophoneRecording: true}]};
    const project = JSON.parse(await vm.runInContext('eX(project)', context));
    assert.ok(project.media.recorded); assert.equal(project.mediaPaths, undefined);
    context.embedded = project.media.recorded;
    const restored = await vm.runInContext('eL(embedded)', context);
    assert.deepEqual(Buffer.from(await restored.arrayBuffer()), bytes);
    let recordedBudget;
    context.eM = async (_blob, _name, budget) => {recordedBudget = budget; return {mime: 'audio/wav', data: ''};};
    context.et = async () => ({size: 64 * 1024 * 1024});
    context.project.assets[0].filePath = wavPath;
    await vm.runInContext('eX(project)', context);
    assert.ok(recordedBudget > 64 * 1024 * 1024 * 4 / 3);
    context.et = async () => null;
    await assert.rejects(() => vm.runInContext('eX(project)', context), /missing from the project media store/);
    const second = await handlers.get('microphone:begin')(event, metadata);
    assert.throws(() => handlers.get('microphone:append')({sender: {id: 99}}, {id: second.id, data: chunks[0]}), /Invalid recording chunk/);
    await handlers.get('microphone:append')(event, {id: second.id, data: chunks[0]});
    const finished = await handlers.get('microphone:finish')(event, second.id);
    assert.equal(finished.samples, 2048);
    context.dialog.showSaveDialog = async () => ({filePath: finished.filePath});
    await assert.rejects(() => handlers.get('microphone:save')(event, second.id), /Choose a different file/);
    const separateCopy = path.join(temporary, 'user-saved.wav');
    context.dialog.showSaveDialog = async () => ({filePath: separateCopy});
    assert.equal(await handlers.get('microphone:save')(event, second.id), true);
    await handlers.get('microphone:inserted')(event, second.id);
    assert.ok(fs.existsSync(separateCopy));
    assert.equal(fs.existsSync(finished.filePath), false);
    const cleanupId = require('node:crypto').randomUUID(), cleanupWav = path.join(temporary, 'Recordings', cleanupId + '.wav'), cleanupJournal = path.join(temporary, 'Recordings', cleanupId + '.json');
    await fsp.writeFile(cleanupWav, bytes);
    await fsp.writeFile(cleanupJournal, JSON.stringify({id: cleanupId, inserted: true, cleanup: true}));
    await handlers.get('microphone:list')();
    assert.equal(fs.existsSync(cleanupWav), false); assert.equal(fs.existsSync(cleanupJournal), false);
    assert.ok(fs.existsSync(separateCopy));
    const child = require('node:child_process').fork(__filename, ['--crash-writer', temporary], {stdio: ['ignore', 'ignore', 'pipe', 'ipc'], windowsHide: true});
    try {
      const message = await new Promise((resolve, reject) => {
        const timeout = setTimeout(() => reject(Error('Crash-writer check timed out.')), 10000);
        child.once('message', value => {clearTimeout(timeout); resolve(value);});
        child.once('error', error => {clearTimeout(timeout); reject(error);});
        child.once('exit', code => {clearTimeout(timeout); reject(Error('Crash writer exited early: ' + code));});
      });
      const exited = require('node:events').once(child, 'exit');
      child.kill('SIGKILL'); await exited;
      const recoveredCrash = (await handlers.get('microphone:list')()).find(take => take.id === message.id);
      assert.ok(recoveredCrash); assert.equal(recoveredCrash.samples, 4096);
      const preserved = await fsp.readFile(recoveredCrash.filePath);
      assert.equal(preserved.length, 44 + 4096 * 2);
      assert.equal(preserved.readUInt32LE(40), 4096 * 2);
      for (let offset = 44; offset < preserved.length; offset += 2) assert.equal(preserved.readInt16LE(offset), 1234);
    } finally {if (child.exitCode === null && child.signalCode === null) {const exited = require('node:events').once(child, 'exit'); child.kill('SIGKILL'); await exited;}}
    console.log('PCM/flush, countdown, crash recovery, completed-take cleanup, embedded project audio round-trip, large-recording embed routing, separate-copy retention and IPC validation: OK. No microphone accessed.');
  } finally {
    const takes = vm.runInContext('[...microphoneTakes.values()]', context);
    for (const take of takes) {take.cleanup(); await take.handle.close().catch(() => {});}
    await fsp.rm(temporary, {recursive: true, force: true});
  }
})().catch(error => {console.error(error); process.exitCode = 1;});
