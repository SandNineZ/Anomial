const fs=require('fs'),path=require('path');
const root=path.resolve(__dirname,'../..'),parser=require(root+'/runtime/resources/app/node_modules/@babel/parser');
let file=root+'/src/modules/373tl56ksg-q9/module-62749_64453_78502--beginHistoryGesture-decomposeSpaceMatr.js',source=fs.readFileSync(file,'utf8');
function replace(a,b){if(source.split(a).length!==2)throw Error('Ambiguous/missing '+a.slice(0,100));source=source.replace(a,b)}
replace("          i.layers=t.layers.map(clip=>modCloneClip(e,clip,ids));","          i.layers=t.layers.map(clip=>{const clone=modCloneClip(e,clip,ids);clone.modTrackId=modTrackOf(clip);return clone});");
replace('          i.layers=i.layers.filter(clip=>clip.outPoint>0&&clip.inPoint<c);\n          for(const clip of i.layers)if(clip.parentId&&!i.layers.some(parent=>parent.id===clip.parentId))dr(i,clip,0);',"          modRemoveClipSet({currentTime:0},i,new Set(i.layers.filter(clip=>clip.outPoint<=0||clip.inPoint>=c).map(clip=>clip.id)));");
replace('      set(patch) {\n        if (patch.profile',"      set(patch) {\n        if('profileCosts' in patch&&patch.profileCosts!==prefs.profileCosts)metrics.costProfile=null;\n        if (patch.profile");
replace("      renderer: '',\n      decoders: {},", "      renderer: '',\n      costProfile: null,\n      decoders: {},");
// Reorder lanes explicitly. Moving clips in time must never reorder their lanes.
replace('  function modOrderTrackClips(comp) {',String.raw`
  function modTrackReorderPlan(comp,clipIds,index) {
    if(!Number.isFinite(index))return null;
    const selected=new Set(clipIds),moving=new Set(comp.layers.filter(clip=>selected.has(clip.id)).map(modTrackOf));
    if(!moving.size)return null;
    const remaining=comp.layers.filter(clip=>!selected.has(clip.id));
    const anchor=remaining.slice(Math.max(0,Math.round(index))).find(clip=>!moving.has(modTrackOf(clip)));
    const lanes=modClipboardTracks(comp),kept=lanes.filter(track=>!moving.has(track.id)),chunk=lanes.filter(track=>moving.has(track.id));
    kept.splice(anchor?kept.findIndex(track=>track.id===modTrackOf(anchor)):kept.length,0,...chunk);
    if(kept.every((track,index)=>track.id===lanes[index]?.id))return null;
    return kept.map(track=>track.id);
  }
  function modOrderTrackClips(comp) {`);
const replacements={
reorderLayer:`(id,index) => t().reorderLayers([id],index)`,
reorderLayers:`(ids,index) => {
  const comp=cY(t().project),order=modTrackReorderPlan(comp,ids,index);if(!order)return false;
  const moving=new Set(ids.map(id=>cK(comp,id)).filter(Boolean).map(modTrackOf));
  if(comp.layers.some(clip=>moving.has(modTrackOf(clip))&&tc(clip,comp)))return false;
  modCommitTimeline(t,e,(state,comp)=>{const tracks=new Map(comp.timelineTracks.map(track=>[track.id,track]));comp.timelineTracks=order.map(id=>tracks.get(id))});return true;
}`,
moveLayersInStack:`(ids,direction) => {
  const comp=cY(t().project),tracks=modClipboardTracks(comp),moving=new Set(ids.map(id=>cK(comp,id)).filter(Boolean).map(modTrackOf));
  if(!moving.size||comp.layers.some(clip=>moving.has(modTrackOf(clip))&&tc(clip,comp)))return false;
  const kept=tracks.filter(track=>!moving.has(track.id)),chunk=tracks.filter(track=>moving.has(track.id));
  const first=tracks.findIndex(track=>moving.has(track.id)),before=tracks.slice(0,first).filter(track=>!moving.has(track.id)).length;
  const index=Math.max(0,Math.min(kept.length,direction==='front'?0:direction==='back'?kept.length:direction==='forward'?before-1:before+1));
  kept.splice(index,0,...chunk);if(kept.every((track,index)=>track.id===tracks[index]?.id))return false;
  modCommitTimeline(t,e,(state,comp)=>{const byId=new Map(comp.timelineTracks.map(track=>[track.id,track]));comp.timelineTracks=kept.map(track=>byId.get(track.id))});return true;
}`,
reverseLayerOrder:`ids => {
  const comp=cY(t().project),moving=new Set(ids.map(id=>cK(comp,id)).filter(Boolean).map(modTrackOf)),tracks=modClipboardTracks(comp);
  const indices=tracks.flatMap((track,index)=>moving.has(track.id)?[index]:[]);
  if(indices.length<2||indices.some((index,k)=>k&&index!==indices[k-1]+1)||comp.layers.some(clip=>moving.has(modTrackOf(clip))&&tc(clip,comp)))return false;
  modCommitTimeline(t,e,(state,comp)=>{const start=indices[0],count=indices.length;comp.timelineTracks.splice(start,count,...comp.timelineTracks.slice(start,start+count).reverse())});return true;
}`
};
const edits=[],counts={};function walk(node){if(!node||typeof node!=='object')return;if(node.type==='ObjectProperty'&&replacements[node.key?.name]){const name=node.key.name;counts[name]=(counts[name]??0)+1;edits.push({start:node.value.start,end:node.value.end,text:replacements[name]});return}for(const child of Object.values(node))if(Array.isArray(child))child.forEach(walk);else if(child&&typeof child==='object')walk(child)}walk(parser.parseExpression(source));
for(const name of Object.keys(replacements))if(counts[name]!==1)throw Error('Action target '+name+': '+counts[name]);
for(const edit of edits.sort((a,b)=>b.start-a.start))source=source.slice(0,edit.start)+edit.text+source.slice(edit.end);
parser.parseExpression(source);fs.writeFileSync(file,source);
// Most projects have no envelopes: retain the original collector's fast path.
file=root+'/src/modules/2murlons8pp8y/module-28917--AudioMixer-BASS_HZ.js';source=fs.readFileSync(file,'utf8');
replace('    const entries=new Map();',"    if(!comp.layers.some(clip=>clip.modAudioFades||clip.modAudioCrossfade))return null;\n    const entries=new Map(),byId=new Map(comp.layers.map(clip=>[clip.id,clip]));");
replace('const right=comp.layers.find(clip=>clip.id===fade.rightId);', 'const right=byId.get(fade.rightId);');
replace('      const envelope=envelopes.get(t.id);', '      const envelope=envelopes?.get(t.id)??{start:t.inPoint,end:t.outPoint,db:0};');
for(const type of ['audio','video'])replace('          volumeDb: f.volumeDb + envelope.db + u(n.'+type+'.volume, a, 0),', '          volumeDb: f.volumeDb + envelope.db + u(n.'+type+'.volume, a, 0),\n          modFadeToSilence: !!(t.modAudioFades?.out || t.modAudioCrossfade),');
parser.parseExpression(source);fs.writeFileSync(file,source);
file=root+'/src/modules/0qkrqj1snogm5/module-71998--ExportDialog.js';source=fs.readFileSync(file,'utf8');
replace('            fxKey: t\n          };','            fxKey: t,\n            modFadeToSilence: I.modFadeToSilence===true\n          };');
replace('      Q.start(C, B), Q.stop(C + A.params.length * i);','      if(A.modFadeToSilence)t.gain.linearRampToValueAtTime(0,C+A.params.length*i);\n      Q.start(C, B), Q.stop(C + A.params.length * i);');
parser.parseExpression(source);fs.writeFileSync(file,source);console.log('Persistent lane reorder, Bake reference cleanup and offline fade endpoints repaired.');
