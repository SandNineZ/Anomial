const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),parser=require(path.join(root,'runtime/resources/app/node_modules/@babel/parser'));
const model=fs.readFileSync(path.join(root,'src/modules/373tl56ksg-q9/module-62749_64453_78502--beginHistoryGesture-decomposeSpaceMatr.js'),'utf8'),imports=fs.readFileSync(path.join(root,'src/modules/0fbmk5ib9ynm1/module-50810_92743_54549--del-get.js'),'utf8');
function extract(source,name){const node=parser.parseExpression(source).body.body.find(node=>node.type==='FunctionDeclaration'&&node.id.name===name);assert.ok(node,name);return source.slice(node.start,node.end)}
(async()=>{
  let clock=0,yields=0;
  // The function uses globalThis.scheduler; isolate it instead of altering Node globals.
  const context=vm.createContext({Float32Array,performance:{now:()=>++clock},scheduler:{yield:async()=>{yields++}},setTimeout});
  vm.runInContext(extract(model,'modPrepareAudioAnalysis')+';this.prepare=modPrepareAudioAnalysis;',context);
  for(const count of [1,2,6])for(const length of [0,1,45,300000]){
    const channels=Array.from({length:count},(_,channel)=>Float32Array.from({length},(_,index)=>Math.sin(index*.041+channel)*.35)),before=channels.map(channel=>channel.slice()),buffer={numberOfChannels:count,length,sampleRate:44100,getChannelData:index=>channels[index]};
    const result=await context.prepare(buffer),mono=new Float32Array(length);
    for(const channel of channels)for(let index=0;index<length;index++)mono[index]+=channel[index]/count;
    assert.deepEqual(result.pcm,mono);if(count===1)assert.equal(result.pcm,channels[0]);
    const bin=44,peaks=new Float32Array(Math.max(1,Math.ceil(length/bin)));let maximum=0;
    for(let index=0;index<peaks.length;index++){let peak=0;for(let sample=index*bin;sample<Math.min(length,(index+1)*bin);sample++)peak=Math.max(peak,Math.abs(mono[sample]));peaks[index]=peak;maximum=Math.max(maximum,peak)}
    if(maximum>1e-6)for(let index=0;index<peaks.length;index++)peaks[index]/=maximum;
    assert.deepEqual(result.peaks,peaks);assert.deepEqual(channels,before);
  }
  assert.ok(yields>0,'Long analysis must yield');
  let active=0,maxActive=0,decodes=0;const notifications=[],re=new Map(),rr=new Map(),t3=new Set([id=>notifications.push(id)]);
  const queue='let modAudioAnalysisTail=Promise.resolve();';
  const load=Function('re','rr','t3','tQ','rt',queue+extract(model,'ra')+';return ra;')(re,rr,t3,(_label,work)=>work(),async()=>{decodes++;active++;maxActive=Math.max(maxActive,active);await new Promise(resolve=>setImmediate(resolve));active--;return{pcm:new Float32Array([1]),peaks:new Float32Array([1]),sampleRate:44100}});
  const first=load('one','one.wav');assert.equal(load('one','one.wav'),first);const discarded=load('discarded','lost.wav');re.delete('discarded');
  await Promise.all([first,discarded,load('two','two.wav')]);assert.equal(maxActive,1);assert.equal(decodes,2);assert.deepEqual(notifications,['one','two']);assert.ok(!re.has('discarded'));assert.equal(rr.size,2);
  await load('one','one.wav');assert.equal(decodes,2);
  await Promise.all(Array.from({length:8},(_,index)=>load('batch-'+index,'file.wav')));assert.equal(maxActive,1);assert.equal(decodes,10);
  const fail=Function('re','rr','t3','tQ','rt',queue+extract(model,'ra')+';return ra;')(new Map(),new Map(),new Set(),(_label,work)=>work(),async()=>{throw Error('decode failed')});await fail('bad','bad.wav');
  const urls=new Map();let written=false,created=0;
  const store=Function('q','URL','O',extract(imports,'modStoreImportedBlob')+';return modStoreImportedBlob;')(async()=>{written=true},{createObjectURL:blob=>{assert.ok(written);created++;return'blob:'+blob}},urls);
  assert.equal(await store('asset','original'),'blob:original');assert.equal(urls.get('asset'),'blob:original');assert.equal(created,1);
  const reject=Function('q','URL','O',extract(imports,'modStoreImportedBlob')+';return modStoreImportedBlob;')(async()=>{throw Error('disk full')},{createObjectURL:()=>{throw Error('URL created before durable write')}},urls);
  await assert.rejects(reject('failed','media'),/disk full/);assert.ok(!urls.has('failed'));
  const matte=Function('modMatteLayerIndexes',extract(model,'c0')+';return c0;')(new WeakMap());
  let maps=0;const frozen=new Proxy(Object.freeze([{id:'a',matteLayerId:'b'},{id:'b',matteLayerId:null}]),{get(target,key){if(key==='map')return callback=>{maps++;return target.map(callback)};return Reflect.get(target,key)}});
  for(let index=0;index<1000;index++){assert.equal(matte({layers:frozen},'b','a'),true);assert.equal(matte({layers:frozen},'a','b'),false)}assert.equal(maps,1);
  const mutable=[];assert.equal(matte({layers:mutable},'a','b'),false);mutable.push({id:'b',matteLayerId:'a'});assert.equal(matte({layers:mutable},'a','b'),true);
  console.log(JSON.stringify({checks:'passed',analysis:'bit-identical PCM/peaks; mono storage reused; input preserved; cooperative yields',queue:'single decoder; duplicate requests shared; released work discarded; decode errors contained',storage:'URL created only after durable write; no readback',matte:'immutable index reused; mutable graph refreshed'}));
})().catch(error=>{console.error(error);process.exitCode=1});
