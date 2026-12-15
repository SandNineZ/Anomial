const fs=require('fs'),path=require('path');
const root=path.resolve(__dirname,'../..'),parser=require(root+'/runtime/resources/app/node_modules/@babel/parser');
const file=root+'/src/modules/373tl56ksg-q9/module-62749_64453_78502--beginHistoryGesture-decomposeSpaceMatr.js';
let source=fs.readFileSync(file,'utf8');
const replacements={
removeLayers:`r => {
  const state=t(), comp=cY(state.project), ids=new Set(r);
  if(!ids.size || [...ids].some(id=>{const clip=cK(comp,id);return !clip||tc(clip,comp)}))return false;
  modCommitTimeline(t,e,(state,comp)=>modRemoveClipSet(state,comp,ids));return true;
}`,
splitLayers:`(ids,time) => {
  const current=cY(t().project), atFrame=modTimelineFrame(time,current.fps);
  if(atFrame===null||atFrame<0)return false;
  const frame=atFrame/current.fps,tracks=new Set(ids.map(id=>cK(current,id)).filter(Boolean).map(modTrackOf));
  const targets=current.layers.filter(clip=>tracks.has(modTrackOf(clip))&&!tc(clip,current)&&frame>clip.inPoint+1e-8&&frame<clip.outPoint-1e-8).map(clip=>clip.id);
  if(!targets.length)return false;
  modCommitTimeline(t,e,(state,comp)=>{
    const selected=[];
    for(const id of targets){
      const index=comp.layers.findIndex(clip=>clip.id===id),left=comp.layers[index];
      const right=modCloneClip(state,left),offset=frame-left.inPoint;
      right.modTrackId=modTrackOf(left);right.inPoint=frame;
      if(['video','audio','precomp'].includes(right.props.type))p1(right,p0(right)+offset);
      left.outPoint=frame;comp.layers.splice(index+1,0,right);selected.push(right.id);
    }
    state.selectedLayerIds=selected;state.selectedKeyframes=[];state.selectedEffectIds=[];state.selectedPropertyRows=[];
  });return true;
}`,
moveLayersInTime:`requests => {
  const plan=modPlanTimelineMove(t(),requests);if(!plan)return false;if(!plan.changed)return true;
  modCommitTimeline(t,e,(state,comp)=>{
    const temporary=new Set(),dominant=[];
    for(const edit of plan.edits){
      const clip=cK(comp,edit.id),request=requests.find(row=>row.id===edit.id),old=modTrackOf(clip);
      if(request.fresh&&old!==edit.track&&old===clip.id)temporary.add(old);
      const delta=edit.start-clip.inPoint;if(Math.abs(delta)>1e-9)dy(clip,delta);
      clip.outPoint=edit.end;clip.modTrackId=edit.track;dominant.push(clip);
    }
    if(temporary.size)comp.timelineTracks=comp.timelineTracks.filter(track=>!temporary.has(track.id)||track.modAutoName===false||comp.layers.some(clip=>modTrackOf(clip)===track.id));
    modOverwriteClips(state,comp,dominant);
  });return true;
}`,
trimLayers:`(requests,edge) => {
  if(!Array.isArray(requests)||new Set(requests.map(row=>row.id)).size!==requests.length)return false;
  const plans=modPlanTimelineTrim(t(),requests,edge);if(plans.length!==requests.length)return false;
  const current=cY(t().project);
  if(!plans.some(plan=>Math.abs(plan.target-(edge==='in'?cK(current,plan.id).inPoint:cK(current,plan.id).outPoint))>1e-9))return true;
  modCommitTimeline(t,e,(state,comp)=>{
    for(const plan of plans){const clip=cK(comp,plan.id),source=p2(clip,state.project);
      if(edge==='in'){const delta=plan.target-clip.inPoint;clip.inPoint=plan.target;if(source)p1(clip,Math.max(0,p0(clip)+delta))}
      else clip.outPoint=plan.target;
    }
  });return true;
}`,
setTimelineTrackLocked:`(ids,locked) => {
  const state=t(),comp=cY(state.project),selected=new Set(Array.isArray(ids)?ids:[ids]);
  if(!modClipboardTracks(comp).some(track=>selected.has(track.id)&&!!track.locked!==!!locked))return false;
  modCommitTimeline(t,e,(state,comp)=>{
    for(const track of comp.timelineTracks)if(selected.has(track.id))track.locked=!!locked;
    for(const clip of comp.layers)if(selected.has(modTrackOf(clip))){
      if(locked){if(clip.modTrackLockOriginal===undefined)clip.modTrackLockOriginal=!!clip.locked;clip.locked=true}
      else{clip.locked=clip.modTrackLockOriginal??false;delete clip.modTrackLockOriginal}
    }
    dX(state);
  });return true;
}`
};
const edits=[];const counts=new Map;function walk(node){if(!node||typeof node!=='object')return;if(node.type==='ObjectProperty'&&replacements[node.key?.name]){const name=node.key.name;counts.set(name,(counts.get(name)??0)+1);edits.push({start:node.value.start,end:node.value.end,text:replacements[name]});return}for(const value of Object.values(node))if(Array.isArray(value))value.forEach(walk);else if(value&&typeof value==='object')walk(value)}walk(parser.parseExpression(source));
for(const name of Object.keys(replacements))if(counts.get(name)!==1)throw Error(name+': target count '+counts.get(name));
for(const edit of edits.sort((a,b)=>b.start-a.start))source=source.slice(0,edit.start)+edit.text+source.slice(edit.end);
parser.parseExpression(source);fs.writeFileSync(file,source);console.log({actionsUpdated:[...counts.keys()]});
