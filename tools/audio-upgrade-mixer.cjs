const fs=require('fs'),path=require('path');
const root=path.resolve(__dirname,'..'),parser=require(root+'/runtime/resources/app/node_modules/@babel/parser');
const file=root+'/src/modules/2murlons8pp8y/module-28917--AudioMixer-BASS_HZ.js';let source=fs.readFileSync(file,'utf8');
function replace(a,b){if(source.split(a).length!==2)throw Error('Target missing/ambiguous: '+a.slice(0,90));source=source.replace(a,b)}
const monitor=String.raw`
  const modAudioMonitor={
    requests:new Map(),entries:new Map(),sampleRate:48000,
    watch(id){this.requests.set(id,(this.requests.get(id)??0)+1);return()=>{const count=(this.requests.get(id)??1)-1;if(count>0)this.requests.set(id,count);else{this.requests.delete(id);for(const [key,entry] of this.entries)if(entry.id===id)this.release(key)}}},
    attach(key,id,node,context){
      if(!this.requests.has(id)){this.release(key);return}
      const current=this.entries.get(key);if(current?.node===node)return;this.release(key);
      const analyser=context.createAnalyser();analyser.fftSize=2048;analyser.smoothingTimeConstant=.75;analyser.minDecibels=-100;analyser.maxDecibels=0;node.connect(analyser);
      this.sampleRate=context.sampleRate;this.entries.set(key,{id,node,analyser,rate:context.sampleRate,data:new Float32Array(analyser.frequencyBinCount)});
    },
    release(key){const entry=this.entries.get(key);if(!entry)return;try{entry.node.disconnect(entry.analyser);entry.analyser.disconnect()}catch{}this.entries.delete(key)},
    read(id){for(const entry of this.entries.values())if(entry.id===id){entry.analyser.getFloatFrequencyData(entry.data);return {data:entry.data,sampleRate:entry.rate,fftSize:entry.analyser.fftSize}}return null},
    clear(){for(const key of [...this.entries.keys()])this.release(key)}
  };
`;
replace('  let l = null;', '  let l = null;\n'+monitor);
replace('    let i = (0, n.audioEffectsOf)(e);',`    let i = (0, n.audioEffectsOf)(e.effects);
    const props=e.props[e.props.type],settings=props?.modPlayback,rate=(0, iSourceSpeed)(e,t);
    if(settings?.mode==='stretch'&&!props.timeRemap&&Math.abs(rate-1)>1e-7){
      i=[{id:e.id+':stretch',effectId:'audio-pitch',enabled:true,modRequiredStretch:true,params:{semitones:{value:-12*Math.log2(Math.max(.25,Math.min(4,rate))),keyframes:[]},cents:{value:0,keyframes:[]},highQuality:{value:settings.quality==='economy'?0:1,keyframes:[]}}},...i];
    }`);
// h's local `i` is the effect array, so use a separate source-speed alias.
replace('  function h(e, t, r) {','  const iSourceSpeed=(layer,time)=>(0,i.remappedSourceSpeed)(layer,time)??1;\n  function h(e, t, r) {');
source=source.replaceAll('h(t.effects, a, f.audioStages)', 'h(t, a, f.audioStages)');
const entry='          key: `${o}${t.id}`,\n          url: e.objectUrl,';
if(source.split(entry).length!==3)throw Error('Audio/video instance layout changed');
source=source.replaceAll(entry,'          key: `${o}${t.id}`,\n          layerId:t.id,\n          url: e.objectUrl,');
replace('      let r = e.get(t);\n      if (r) {','      let r = e.get(t);\n      modAudioMonitor.release(t);\n      if (r) {');
replace('this.syncAudioFx(h, h.gain, t.audioStages), !0;', 'this.syncAudioFx(h, h.gain, t.audioStages), modAudioMonitor.attach(t.key,t.layerId,h.gain,this.ctx), !0;');
replace('this.syncAudioFx(l, l.gain, t.audioStages);','this.syncAudioFx(l, l.gain, t.audioStages);\n          modAudioMonitor.attach(t.key,t.layerId,l.gain,this.ctx);');
replace('      let h = Math.max(.1, 2.5 / Math.max(1, t.fps)),',`      const modNeedsStretch=f.some(instance=>instance.audioStages?.some(stage=>stage.effects.some(effect=>effect.modRequiredStretch)));
      if(modNeedsStretch){const context=this.ensureGraph();if(!context||!(0,a.audioWorkletsReady)(context)){this.pauseAll();return}}
      let h = Math.max(.1, 2.5 / Math.max(1, t.fps)),`);
replace('      for (let [e, t] of this.elements) d.has(e) || t.paused || t.pause();', '      for (let [e, t] of this.elements) if(!d.has(e)){t.paused||t.pause();modAudioMonitor.release(e)}');
replace('    pauseAll() {','    pauseAll() {\n      modAudioMonitor.clear();');
replace('e.s(["AudioMixer", 0, d,','e.s(["audioMonitor",0,modAudioMonitor,"AudioMixer", 0, d,');
parser.parseExpression(source);fs.writeFileSync(file,source);
// Export refuses silent fallback when requested stretch cannot be initialized.
const exportFile=root+'/src/modules/0qkrqj1snogm5/module-71998--ExportDialog.js';source=fs.readFileSync(exportFile,'utf8');
replace('    r.some(A => A.fxKey.length > 0) && (await (0, Iy.ensureAudioWorklets)(n));',`    const modHasStretch=r.some(segment=>segment.stages.some(stages=>stages?.some(stage=>stage.effects.some(effect=>effect.modRequiredStretch))));
    if(r.some(A=>A.fxKey.length>0)){const ready=await(0,Iy.ensureAudioWorklets)(n);if(modHasStretch&&!ready)throw Error('Granular time stretch could not initialize for export. Use Resample mode or restart the app.');}`);
parser.parseExpression(source);fs.writeFileSync(exportFile,source);console.log('Pitch-preserving granular stretch and opt-in per-clip input spectrum integrated with preview/export.');
