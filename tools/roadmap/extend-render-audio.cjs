const fs=require('fs'),path=require('path');
const root=path.resolve(__dirname,'../..'),parser=require(root+'/runtime/resources/app/node_modules/@babel/parser');
const audio=root+'/src/modules/2murlons8pp8y/module-28917--AudioMixer-BASS_HZ.js';let source=fs.readFileSync(audio,'utf8');
function replace(a,b){if(source.split(a).length!==2)throw Error('Ambiguous/missing '+a.slice(0,100));source=source.replace(a,b)}
replace('  function c(e, r, n, a, o, s, l, f, d) {',String.raw`
  function modAudioEnvelopes(comp,time) {
    const entries=new Map();
    for(const clip of comp.layers)entries.set(clip.id,{start:clip.inPoint,end:clip.outPoint,gain:1});
    for(const left of comp.layers){const fade=left.modAudioCrossfade;if(!fade||!Number.isFinite(fade.duration)||fade.duration<=0)continue;
      const right=comp.layers.find(clip=>clip.id===fade.rightId);if(!right||(right.modTrackId??right.id)!==(left.modTrackId??left.id)||Math.abs(right.inPoint-left.outPoint)>1e-7)continue;
      const half=fade.duration/2,start=left.outPoint-half,end=left.outPoint+half;
      const l=entries.get(left.id),r=entries.get(right.id);l.end=Math.max(l.end,end);r.start=Math.min(r.start,start);
      const progress=Math.max(0,Math.min(1,(time-start)/fade.duration));
      l.gain*=Math.cos(progress*Math.PI/2);r.gain*=Math.sin(progress*Math.PI/2);
    }
    for(const clip of comp.layers){const entry=entries.get(clip.id),fade=clip.modAudioFades;
      if(fade?.in>0)entry.gain*=Math.sin(Math.max(0,Math.min(1,(time-clip.inPoint)/fade.in))*Math.PI/2);
      if(fade?.out>0)entry.gain*=Math.sin(Math.max(0,Math.min(1,(clip.outPoint-time)/fade.out))*Math.PI/2);
      entry.db=20*Math.log10(Math.max(1e-6,entry.gain));
    }return entries;
  }
  function c(e, r, n, a, o, s, l, f, d) {`);
replace('    let p = (0, t.hasSolo)(n.layers);','    let p = (0, t.hasSolo)(n.layers);\n    const envelopes=modAudioEnvelopes(n,a);');
replace('      if (!1 === t.audio || p && !t.solo || a < t.inPoint || a >= t.outPoint) continue;','      const envelope=envelopes.get(t.id);\n      if (!1 === t.audio || p && !t.solo || a < envelope.start || a >= envelope.end) continue;');
for(const type of ['audio','video','precomp'])replace('volumeDb: f.volumeDb + u(n.'+type+'.volume, a, 0)','volumeDb: f.volumeDb + envelope.db + u(n.'+type+'.volume, a, 0)');
parser.parseExpression(source);fs.writeFileSync(audio,source);
const model=root+'/src/modules/373tl56ksg-q9/module-62749_64453_78502--beginHistoryGesture-decomposeSpaceMatr.js';source=fs.readFileSync(model,'utf8');
replace('      showStats: false','      showStats: false,\n      profileCosts: false');
replace("'restoreQuality', 'overlays', 'showStats']", "'restoreQuality', 'overlays', 'showStats', 'profileCosts']");
parser.parseExpression(source);fs.writeFileSync(model,source);
const renderer=root+'/src/modules/2murlons8pp8y/module-7128--Renderer.js';source=fs.readFileSync(renderer,'utf8');
let ast=parser.parseExpression(source),methods={};
function walk(node){if(!node||typeof node!=='object')return;if(node.type==='ClassMethod'&&['rasterize','runEffects','render'].includes(node.key?.name))methods[node.key.name]=node;for(const child of Object.values(node))if(Array.isArray(child))child.forEach(walk);else if(child&&typeof child==='object')walk(child)}walk(ast);
if(Object.keys(methods).length!==3)throw Error('Renderer methods missing');
const edits=[];
for(const name of ['rasterize','runEffects']){
  const method=methods[name],layer=name==='rasterize'?'n.layer':'r.layer';
  edits.push({at:method.body.start+1,text:'\n      const modCostToken=this.modCostFrame?this.modCostEnter('+layer+'):null;\n      try {\n'});
  edits.push({at:method.body.end-1,text:'\n      } finally {if(modCostToken)this.modCostLeave(modCostToken)}\n'});
}
const effectsLoop=methods.runEffects.body.body.find(node=>node.type==='ForStatement');if(!effectsLoop)throw Error('Effects loop missing');
edits.push({at:effectsLoop.body.start+1,text:'\n        const modEffectToken=this.modCostFrame?this.modCostEnter(r.layer,r.effects[d]):null;\n        try {\n'});
edits.push({at:effectsLoop.body.end-1,text:'\n        } finally {if(modEffectToken)this.modCostLeave(modEffectToken)}\n'});
const render=methods.render;
edits.push({at:render.body.start+1,text:`
      const modProfileEnabled=!!(this.videos.modPreview&&globalThis.AnimoiaPlayback?.get().profileCosts);
      if(!modProfileEnabled){this.modCostWindow=null;this.modCostFrame=null}
      else {this.modCostFrame={compId:e.id,layers:new Map(),effects:new Map(),stack:[]};if(this.modCostWindow?.compId!==e.id)this.modCostWindow=null}
      let modProfileSuccess=false;
      try {
`});
edits.push({at:render.body.end-1,text:`
      modProfileSuccess=true;
      } finally {if(modProfileSuccess&&this.modCostFrame)this.modCostPublish();this.modCostFrame=null}
`});
edits.push({at:methods.rasterize.start,text:String.raw`
    modCostEnter(layer,effect) {
      const token={layer,effect,start:performance.now(),child:0};this.modCostFrame.stack.push(token);return token;
    }
    modCostLeave(token) {
      const frame=this.modCostFrame;if(!frame)return;
      const elapsed=performance.now()-token.start,exclusive=Math.max(0,elapsed-token.child);
      frame.stack.pop();const parent=frame.stack.at(-1);if(parent)parent.child+=elapsed;
      const accumulate=(map,id,name)=>{const entry=map.get(id);if(entry)entry.ms+=exclusive;else map.set(id,{id,name,ms:exclusive})};
      accumulate(frame.layers,token.layer.id,token.layer.name);
      if(token.effect)accumulate(frame.effects,token.layer.id+':'+token.effect.instanceId,token.layer.name+' / '+(s.EFFECTS_BY_ID.get(token.effect.effectId)?.name??token.effect.effectId));
    }
    modCostPublish() {
      const frame=this.modCostFrame,now=performance.now();
      const window=this.modCostWindow??={compId:frame.compId,start:now,frames:0,layers:new Map(),effects:new Map()};
      window.frames++;
      for(const kind of ['layers','effects'])for(const [id,row] of frame[kind]){const current=window[kind].get(id);if(current)current.ms+=row.ms;else window[kind].set(id,{...row})}
      if(now-window.start<750&&window.frames<120)return;
      const rows=kind=>[...window[kind].values()].map(row=>({...row,ms:row.ms/window.frames})).sort((a,b)=>b.ms-a.ms);
      globalThis.AnimoiaPlayback?.update({costProfile:{compId:frame.compId,frames:window.frames,layers:rows('layers'),effects:rows('effects')}});
      this.modCostWindow=null;
    }
`});
for(const edit of edits.sort((a,b)=>b.at-a.at))source=source.slice(0,edit.at)+edit.text+source.slice(edit.at);
parser.parseExpression(source);fs.writeFileSync(renderer,source);console.log('Shared preview/export audio envelopes and opt-in preview cost profiler integrated.');
