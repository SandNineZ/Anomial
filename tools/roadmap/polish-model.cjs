const fs=require('fs'),path=require('path');
const root=path.resolve(__dirname,'../..'),parser=require(root+'/runtime/resources/app/node_modules/@babel/parser');
const file=root+'/src/modules/373tl56ksg-q9/module-62749_64453_78502--beginHistoryGesture-decomposeSpaceMatr.js';let source=fs.readFileSync(file,'utf8');
function replace(a,b){if(source.split(a).length!==2)throw Error('Ambiguous/missing '+a.slice(0,100));source=source.replace(a,b)}
replace('  function modCloneClip(state, clip) {','  function modCloneClip(state, clip, allIds) {');
replace('    du(dc(state.project), pairs);\n    return clone;','    du(dc(state.project), pairs);\n    if(allIds)for(const [oldId,newId] of ids)allIds.set(oldId,newId);\n    return clone;');
replace('const previousUndo = dx.slice(), previousRedo = dv.slice(), previousGesture = dS;', 'const previousUndo = dx.slice(), previousRedo = dv.slice(), previousGesture = dS, previousFields=modFieldFrames.slice(), previousPending=modFieldPendingHead, previousSerial=modFieldSerial;');
replace('dx = previousUndo; dv = previousRedo; dS = previousGesture;', 'dx = previousUndo; dv = previousRedo; dS = previousGesture;modFieldFrames=previousFields;modFieldPendingHead=previousPending;modFieldSerial=previousSerial;');
replace('  function modCleanTimelineAudio(comp) {', '  function modCleanTimelineAudio(comp,project) {');
source=source.replaceAll('modCrossfadeDuration(comp,clip,right,transition.duration)', 'modCrossfadeDuration(comp,clip,right,transition.duration,project)');
source=source.replaceAll('modCleanTimelineAudio(comp);','modCleanTimelineAudio(comp,state.project);');
replace('      for (const track of comp.timelineTracks ?? []) delete track.kind;', '      modEnsureTracks(comp);\n      modCleanTimelineAudio(comp,e.project);\n      for (const track of comp.timelineTracks ?? []) delete track.kind;');
replace('      if (clip.parentId && removed.has(clip.parentId)) dr(comp, clip, state.currentTime);',`      if (clip.parentId && removed.has(clip.parentId)) dr(comp, clip, state.currentTime);
      const cleanRefs=value=>{if(!value||typeof value!=='object')return;if(typeof value.layerId==='string'&&removed.has(value.layerId))value.layerId=null;for(const child of Object.values(value))if(child&&typeof child==='object')cleanRefs(child)};
      cleanRefs(clip.effects);cleanRefs(clip.transform);cleanRefs(clip.props);`);
// A linked edit is rejected instead of moving mates by inconsistent amounts.
replace('    }return result;\n  }\n  function modInsertionRanges',`    }
    const deltas=new Map();for(const request of result){const clip=cK(comp,request.id);if(!clip?.modLinkGroup)continue;const delta=request.targetIn-clip.inPoint;if(deltas.has(clip.modLinkGroup)&&Math.abs(deltas.get(clip.modLinkGroup)-delta)>1e-7)return null;deltas.set(clip.modLinkGroup,delta)}
    return result;
  }
  function modLinkedTrimRequests(state,requests,edge){
    if(!Array.isArray(requests))return null;const comp=cY(state.project),result=requests.map(row=>({...row})),seen=new Set(result.map(row=>row.id)),deltas=new Map();
    for(const request of requests){const clip=cK(comp,request.id);if(!clip?.modLinkGroup)continue;const delta=request.target-(edge==='in'?clip.inPoint:clip.outPoint);
      if(deltas.has(clip.modLinkGroup)&&Math.abs(deltas.get(clip.modLinkGroup)-delta)>1e-7)return null;deltas.set(clip.modLinkGroup,delta);
      for(const mate of comp.layers)if(mate.modLinkGroup===clip.modLinkGroup&&!seen.has(mate.id)){result.push({id:mate.id,target:(edge==='in'?mate.inPoint:mate.outPoint)+delta});seen.add(mate.id)}
    }return result;
  }
  function modLinkedDeltasValid(comp,moves,removed=new Set()){
    const amounts=new Map(moves.map(move=>[move.id,move.delta]));
    const groups=new Map();for(const clip of comp.layers)if(clip.modLinkGroup&&!removed.has(clip.id)){const amount=amounts.get(clip.id)??0;
      if(groups.has(clip.modLinkGroup)&&Math.abs(groups.get(clip.modLinkGroup)-amount)>1e-7)return false;groups.set(clip.modLinkGroup,amount);
    }return true;
  }
  function modInsertionRanges`);
replace('    return true;\n  }\n  function modInsertSpace',`    const moves=[];for(const [track,range] of ranges)for(const clip of comp.layers)if(!excluded.has(clip.id)&&modTrackOf(clip)===track&&clip.outPoint>range.start+1e-8){
      // Splitting only one member would silently break A/V sync.
      if(clip.modLinkGroup&&clip.inPoint<range.start-1e-8)return false;
      moves.push({id:clip.id,delta:range.end-range.start});
    }
    return modLinkedDeltasValid(comp,moves,excluded);
  }
  function modInsertSpace`);
replace('    }return {selected,moves};', '    }if(!modLinkedDeltasValid(comp,moves,selected))return null;return {selected,moves};');
replace('    }return plans;\n  }\n\n  function modEnsureTracks', '    }const shifts=plans.flatMap(plan=>plan.followers.map(id=>({id,delta:plan.delta})));if(!modLinkedDeltasValid(comp,shifts,new Set(targets.map(clip=>clip.id))))return null;return plans;\n  }\n\n  function modEnsureTracks');
// Matched exactly against the compact transaction action from patch-actions.
replace("  if(!Array.isArray(requests)||new Set(requests.map(row=>row.id)).size!==requests.length)return false;", "  requests=modLinkedTrimRequests(t(),requests,edge);if(!Array.isArray(requests)||new Set(requests.map(row=>row.id)).size!==requests.length)return false;");
replace('    return { edits, known, changed:',"    if(state.modTimelineEditMode==='insert'&&!modCanInsert(comp,modInsertionRanges(edits),seen))return null;\n    return { edits, known, changed:");
replace('          i = t.filter(e => {\n            let t = cK(a, e);','          i = modLinkedIds(a,t).filter(e => {\n            let t = cK(a, e);');
replace('          selected = new Set(ids),\n          sources = comp.layers.filter', '          selected = new Set(modLinkedIds(comp,ids)),\n          sources = comp.layers.filter');
replace('          layers = comp.layers.filter(clip => ids.includes(clip.id));', '          selected = new Set(modLinkedIds(comp,ids)),\n          layers = comp.layers.filter(clip => selected.has(clip.id));');
replace('      removed = new Set();\n    for (const dominant', '      removed = new Set(), tailGroups=new Map();\n    for (const dominant');
replace('          const tail = modCloneClip(state, victim);\n          modSetClipStart(tail, end);',"          const tail = modCloneClip(state, victim);\n          if(tail.modLinkGroup){if(!tailGroups.has(tail.modLinkGroup))tailGroups.set(tail.modLinkGroup,at('link'));tail.modLinkGroup=tailGroups.get(tail.modLinkGroup)}\n          if(victim.modAudioCrossfade){tail.modAudioCrossfade=victim.modAudioCrossfade;delete victim.modAudioCrossfade}\n          modSetClipStart(tail, end);");
// Project boundaries must not share undo stacks or stale panel selection.
replace('      setProject: t => {\n        modClearPropertyHistory();','      setProject: t => {\n        dx=[];dv=[];dS=false;\n        modClearPropertyHistory();');
replace('e.modPropertyCursors = {}, e.modPropertyHistoryHead = 0, e.modTimelineViewport = null,', 'e.modPropertyCursors = {}, e.modPropertyHistoryHead = 0, e.selectedEffectIds=[],e.selectedPropertyRows=[],e.modTimelineClipboardTarget=null,e.modTimelineViewport = null,');
replace('      newProject: () => {\n        modClearPropertyHistory();','      newProject: () => {\n        dx=[];dv=[];dS=false;\n        modClearPropertyHistory();');
replace('          dF(t().project), e.modTimelineViewport = null,','          e.selectedEffectIds=[],e.selectedPropertyRows=[],e.modTimelineClipboardTarget=null,e.modTimelineViewport = null,');
// Bake clones retain every native/custom field and remap the full identity graph.
const cloneStart=source.indexOf('          let i = JSON.parse(JSON.stringify(t));',source.indexOf('      bakeRigidBodySimulation:'));
const cloneEnd=source.indexOf('          if (0 !== u)',cloneStart);
if(cloneStart<0||cloneEnd<0)throw Error('Bake clone missing');
source=source.slice(0,cloneStart)+String.raw`
          let i=JSON.parse(JSON.stringify(t)),n=new Map(),ids=new Map(),tracks=new Map(),links=new Map();
          i.id=at('comp');i.name=c$(t.name+' (Simulated)',e.project.compositions.map(comp=>comp.name));
          i.layers=t.layers.map(clip=>modCloneClip(e,clip,ids));
          for(let index=0;index<t.layers.length;index++)n.set(t.layers[index].id,i.layers[index].id);
          i.timelineTracks=modClipboardTracks(t).map(track=>{const id=at('track');tracks.set(track.id,id);return {...JSON.parse(JSON.stringify(track)),id}});
          for(const clip of i.layers){
            clip.modTrackId=tracks.get(modTrackOf(clip))??clip.id;
            for(const key of ['parentId','matteLayerId','parentTrackerId','parentTrackerId2'])if(clip[key])clip[key]=n.get(clip[key])??null;
            if(['connector','convexHull'].includes(clip.props.type))clip.props.shape.layerIds=clip.props.shape.layerIds.map(id=>n.get(id)).filter(Boolean);
            if(clip.modLinkGroup){if(!links.has(clip.modLinkGroup))links.set(clip.modLinkGroup,at('link'));clip.modLinkGroup=links.get(clip.modLinkGroup)}
            if(clip.modAudioCrossfade)clip.modAudioCrossfade.rightId=n.get(clip.modAudioCrossfade.rightId)??'';
            const remap=value=>{if(!value||typeof value!=='object')return;
              if(typeof value.layerId==='string')value.layerId=n.get(value.layerId)??value.layerId;
              if(typeof value.value==='string'&&n.has(value.value))value.value=n.get(value.value);
              if(typeof value.path==='string')value.path=value.path.split('.').map(token=>ids.get(token)??token).join('.');
              if(value.modifierId)value.modifierId=ids.get(value.modifierId)??value.modifierId;
              for(const child of Object.values(value))if(child&&typeof child==='object')remap(child);
            };remap(clip.effects);remap(clip.props);remap(clip.transform);
          }
`+source.slice(cloneEnd);
replace('          for (let t of (i.duration = c, i.layers)) {','          i.layers=i.layers.filter(clip=>clip.outPoint>0&&clip.inPoint<c);\n          for(const clip of i.layers)if(clip.parentId&&!i.layers.some(parent=>parent.id===clip.parentId))dr(i,clip,0);\n          for (let t of (i.duration = c, i.layers)) {');
// Reject empty/invalid bake input before consuming a history step.
replace('        if (!n) return;\n        let o = n.fps,',"        if (!n || !Array.isArray(a) || !a.some(entry=>n.layers.some(clip=>clip.id===entry.layerId)&&entry.poses?.some(pose=>Number.isFinite(pose.frame)&&Number.isFinite(pose.position?.x)&&Number.isFinite(pose.position?.y)&&Number.isFinite(pose.rotation)))) return;\n        a=a.map(entry=>({...entry,poses:(entry.poses??[]).filter(pose=>Number.isFinite(pose.frame)&&Number.isFinite(pose.position?.x)&&Number.isFinite(pose.position?.y)&&Number.isFinite(pose.rotation))}));\n        let o = n.fps,");
parser.parseExpression(source);fs.writeFileSync(file,source);console.log('Linked edit guards, history boundaries, clone identity and Bake crop repaired.');
