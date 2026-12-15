const fs=require('fs'),path=require('path');
const root=path.resolve(__dirname,'../..'),parser=require(root+'/runtime/resources/app/node_modules/@babel/parser');
const file=root+'/src/modules/373tl56ksg-q9/module-62749_64453_78502--beginHistoryGesture-decomposeSpaceMatr.js';
let source=fs.readFileSync(file,'utf8');
function replace(a,b){if(source.split(a).length!==2)throw Error('Ambiguous/missing '+a.slice(0,100));source=source.replace(a,b)}
const helpers=String.raw`
  // Timeline edits use frame units at their boundaries; source time stays in seconds.
  function modLinkedIds(comp, ids) {
    const wanted=new Set(ids),groups=new Set(comp.layers.filter(clip=>wanted.has(clip.id)&&clip.modLinkGroup).map(clip=>clip.modLinkGroup));
    for(const clip of comp.layers)if(groups.has(clip.modLinkGroup))wanted.add(clip.id);
    return [...wanted];
  }
  function modLinkedMoveRequests(state, requests) {
    if(!Array.isArray(requests))return requests;
    const comp=cY(state.project),result=requests.map(row=>({...row})),ids=new Set(result.map(row=>row.id));
    for(const request of requests){const clip=cK(comp,request.id);if(!clip?.modLinkGroup)continue;
      const delta=request.targetIn-clip.inPoint;
      for(const mate of comp.layers)if(mate.modLinkGroup===clip.modLinkGroup&&!ids.has(mate.id)){
        result.push({id:mate.id,targetIn:mate.inPoint+delta});ids.add(mate.id);
      }
    }return result;
  }
  function modInsertionRanges(rows) {
    const lanes=new Map();for(const row of rows){const current=lanes.get(row.track);
      if(current){current.start=Math.min(current.start,row.start);current.end=Math.max(current.end,row.end)}
      else lanes.set(row.track,{start:row.start,end:row.end});
    }return lanes;
  }
  function modCanInsert(comp, ranges, excluded=new Set()) {
    for(const [track,range] of ranges)for(const clip of comp.layers)
      if(!excluded.has(clip.id)&&modTrackOf(clip)===track&&clip.outPoint>range.start+1e-8&&tc(clip,comp))return false;
    return true;
  }
  function modInsertSpace(state,comp,ranges,excluded=new Set()) {
    for(const [track,range] of ranges){const delta=range.end-range.start;if(delta<=1e-8)continue;
      for(const clip of [...comp.layers]){
        if(excluded.has(clip.id)||modTrackOf(clip)!==track||clip.outPoint<=range.start+1e-8)continue;
        if(clip.inPoint<range.start-1e-8){
          const tail=modCloneClip(state,clip);delete tail.modLinkGroup;
          modSetClipStart(tail,range.start);clip.outPoint=range.start;
          if(clip.modAudioCrossfade){tail.modAudioCrossfade=clip.modAudioCrossfade;delete clip.modAudioCrossfade}
          dy(tail,delta);comp.layers.splice(comp.layers.indexOf(clip)+1,0,tail);
        }else dy(clip,delta);
      }
    }
  }
  function modCleanTimelineAudio(comp) {
    const groups=new Map();
    for(const clip of comp.layers){
      if(clip.modLinkGroup){if(!groups.has(clip.modLinkGroup))groups.set(clip.modLinkGroup,[]);groups.get(clip.modLinkGroup).push(clip)}
      if(clip.modAudioFades){const span=clip.outPoint-clip.inPoint,fade=clip.modAudioFades;
        fade.in=Math.min(span,Math.max(0,Number(fade.in)||0));fade.out=Math.min(span-fade.in,Math.max(0,Number(fade.out)||0));
      }
      const transition=clip.modAudioCrossfade;if(!transition)continue;
      const right=cK(comp,transition.rightId);
      if(!right||right.id===clip.id||modTrackOf(right)!==modTrackOf(clip)||Math.abs(right.inPoint-clip.outPoint)>1e-7||!Number.isFinite(transition.duration)||transition.duration<=0||!modCrossfadeDuration(comp,clip,right,transition.duration))delete clip.modAudioCrossfade;
      else transition.duration=modCrossfadeDuration(comp,clip,right,transition.duration);
    }
    for(const group of groups.values())if(group.length<2)for(const clip of group)delete clip.modLinkGroup;
  }
  function modCrossfadeDuration(comp,left,right,requested,project) {
    // A centered dissolve needs real source handles on both sides of the cut.
    if(!left||!right||!['audio','video'].includes(left.props.type)||!['audio','video'].includes(right.props.type))return 0;
    if(left.props[left.props.type].timeRemap||right.props[right.props.type].timeRemap)return 0;
    const assets=(project??dJ.getState().project).assets;
    const leftAsset=assets.find(asset=>asset.id===left.props[left.props.type].assetId),rightAsset=assets.find(asset=>asset.id===right.props[right.props.type].assetId);
    if(!leftAsset||!rightAsset||leftAsset.hasAudio===false||rightAsset.hasAudio===false||!Number.isFinite(leftAsset.duration))return 0;
    const after=leftAsset.duration-p0(left)-(left.outPoint-left.inPoint),before=p0(right);
    const half=Math.min(requested/2,after,before,(left.outPoint-left.inPoint)/2,(right.outPoint-right.inPoint)/2);
    return Math.max(0,Math.floor((half*2+1e-8)*comp.fps)/comp.fps);
  }
  function modRippleDeletePlan(state,ids) {
    const comp=cY(state.project),selected=new Set(modLinkedIds(comp,ids));
    if(!selected.size||[...selected].some(id=>{const clip=cK(comp,id);return !clip||tc(clip,comp)}))return null;
    const lanes=new Map();for(const clip of comp.layers)if(selected.has(clip.id)){
      const lane=modTrackOf(clip);if(!lanes.has(lane))lanes.set(lane,[]);lanes.get(lane).push([clip.inPoint,clip.outPoint]);
    }
    for(const [lane,intervals] of lanes){intervals.sort((a,b)=>a[0]-b[0]);const merged=[];
      for(const interval of intervals){const last=merged.at(-1);if(last&&interval[0]<=last[1]+1e-8)last[1]=Math.max(last[1],interval[1]);else merged.push([...interval])}
      lanes.set(lane,merged);
    }
    const moves=[];for(const clip of comp.layers){if(selected.has(clip.id))continue;const intervals=lanes.get(modTrackOf(clip));if(!intervals)continue;
      const delta=intervals.reduce((total,[start,end])=>total+Math.max(0,Math.min(clip.inPoint,end)-start),0);
      if(delta>1e-8){if(tc(clip,comp))return null;moves.push({id:clip.id,delta:-delta})}
    }return {selected,moves};
  }
  function modRippleTrimPlan(state,ids,edge,time) {
    const comp=cY(state.project),frame=modTimelineFrame(time,comp.fps);if(frame===null||frame<0||!['in','out'].includes(edge))return null;
    const targets=modLinkedIds(comp,ids).map(id=>cK(comp,id));
    if(!targets.length||targets.some(clip=>!clip||tc(clip,comp)))return null;
    if(new Set(targets.map(modTrackOf)).size!==targets.length)return null;
    const plans=[];
    for(const clip of targets){
      const target=frame/comp.fps,source=p2(clip,state.project),minimum=1/comp.fps;
      if(edge==='in'&&(target<clip.inPoint-1e-8||target>clip.outPoint-minimum+1e-8))return null;
      if(edge==='out'&&(target<clip.inPoint+minimum-1e-8||source&&target>source.end+1e-8))return null;
      const delta=edge==='out'?target-clip.outPoint:clip.inPoint-target;
      const followers=comp.layers.filter(other=>other.id!==clip.id&&modTrackOf(other)===modTrackOf(clip)&&other.inPoint>=clip.outPoint-1e-8);
      if(followers.some(other=>tc(other,comp)))return null;
      plans.push({id:clip.id,target,delta,followers:followers.map(other=>other.id)});
    }return plans;
  }
`;
replace('  function modEnsureTracks(comp) {',helpers+'\n  function modEnsureTracks(comp) {');
replace('        dj(state);\n        dD(state);','        modCleanTimelineAudio(comp);\n        dj(state);\n        dD(state);');
replace('if (!sources.length || !Number.isFinite(fps) || fps <= 0) return null;', 'if (!sources.length || !Number.isFinite(fps) || fps <= 0 || !Number.isFinite(state.currentTime)) return null;');
replace(' || present.some(clip => tc(clip, comp))','');
replace('    return {\n      mapping,\n      create,','    const ranges = modInsertionRanges(sources.map(clip => ({track:mapping.get(modTrackOf(clip)),start:clip.inPoint+target-first,end:clip.outPoint+target-first})));\n    if(state.modTimelineEditMode===\'insert\' ? !modCanInsert(comp,ranges) : sources.some(clip=>comp.layers.some(victim=>modTrackOf(victim)===mapping.get(modTrackOf(clip))&&tc(victim,comp)&&victim.inPoint<clip.outPoint+target-first-1e-8&&victim.outPoint>clip.inPoint+target-first+1e-8)))return null;\n    return {\n      mapping,\n      create,');
replace('    comp.layers.push(...copies);\n    modOverwriteClips(state, comp, copies);','    if(state.modTimelineEditMode===\'insert\')modInsertSpace(state,comp,modInsertionRanges(copies.map(clip=>({track:modTrackOf(clip),start:clip.inPoint,end:clip.outPoint}))));\n    comp.layers.push(...copies);\n    if(state.modTimelineEditMode!==\'insert\')modOverwriteClips(state, comp, copies);\n    modCleanTimelineAudio(comp);');
replace('      clip.locked = false;','      clip.locked = false;\n      delete clip.modTrackLockOriginal;');
replace('    const remapLayer = id => layerMap.get(id) ?? (liveIds.has(id) ? id : null);','    const linkGroups=new Map();for(const clip of copies)if(clip.modLinkGroup){if(!linkGroups.has(clip.modLinkGroup))linkGroups.set(clip.modLinkGroup,at(\'link\'));clip.modLinkGroup=linkGroups.get(clip.modLinkGroup)}\n    for(const clip of copies)if(clip.modAudioCrossfade){if(layerMap.has(clip.modAudioCrossfade.rightId))clip.modAudioCrossfade.rightId=layerMap.get(clip.modAudioCrossfade.rightId);else delete clip.modAudioCrossfade}\n    const remapLayer = id => layerMap.get(id) ?? (liveIds.has(id) ? id : null);');
replace("if (tc(victim, comp) && edit.start < victim.outPoint - 1e-8 && edit.end > victim.inPoint + 1e-8) return null;","if (tc(victim, comp) && (state.modTimelineEditMode === 'insert' ? victim.outPoint > edit.start + 1e-8 : edit.start < victim.outPoint - 1e-8 && edit.end > victim.inPoint + 1e-8)) return null;");
replace('const plan=modPlanTimelineMove(t(),requests);', 'requests=modLinkedMoveRequests(t(),requests);const plan=modPlanTimelineMove(t(),requests);');
replace('    modOverwriteClips(state,comp,dominant);',"    if(state.modTimelineEditMode==='insert')modInsertSpace(state,comp,modInsertionRanges(plan.edits),new Set(dominant.map(clip=>clip.id)));else modOverwriteClips(state,comp,dominant);");
replace('const state=t(), comp=cY(state.project), ids=new Set(r);','const state=t(), comp=cY(state.project), ids=new Set(modLinkedIds(comp,r));');
replace('const frame=atFrame/current.fps,tracks=new Set(ids.map', 'ids=modLinkedIds(current,ids);const frame=atFrame/current.fps,tracks=new Set(ids.map');
replace('    const selected=[];\n    for(const id of targets){','    const selected=[],groups=new Map();\n    for(const id of targets){');
replace('      left.outPoint=frame;comp.layers.splice(index+1,0,right);selected.push(right.id);',"      if(left.modLinkGroup){if(!groups.has(left.modLinkGroup))groups.set(left.modLinkGroup,at('link'));right.modLinkGroup=groups.get(left.modLinkGroup)}\n      if(left.modAudioCrossfade){right.modAudioCrossfade=left.modAudioCrossfade;delete left.modAudioCrossfade}\n      left.outPoint=frame;comp.layers.splice(index+1,0,right);selected.push(right.id);");
// State actions share native history, serialization and frame validation.
const actions=String.raw`
      modTimelineEditMode: 'overwrite',
      setTimelineEditMode: mode => {if(['overwrite','insert'].includes(mode))e(state=>{state.modTimelineEditMode=mode})},
      linkedTimelineIds: ids => modLinkedIds(cY(t().project),ids),
      rippleDeleteLayers: ids => {
        const plan=modRippleDeletePlan(t(),ids);if(!plan)return false;
        modCommitTimeline(t,e,(state,comp)=>{modRemoveClipSet(state,comp,plan.selected);for(const move of plan.moves)dy(cK(comp,move.id),move.delta)});return true;
      },
      rippleTrimLayers: (ids,edge,time) => {
        const plans=modRippleTrimPlan(t(),ids,edge,time);if(!plans)return false;if(!plans.some(plan=>Math.abs(plan.delta)>1e-8))return true;
        modCommitTimeline(t,e,(state,comp)=>{for(const plan of plans){const clip=cK(comp,plan.id);
          if(edge==='out')clip.outPoint=plan.target;
          else {const original=clip.inPoint;modSetClipStart(clip,plan.target);dy(clip,original-plan.target)}
          for(const id of plan.followers)dy(cK(comp,id),plan.delta);
        }});return true;
      },
      linkTimelineClips: ids => {
        const state=t(),comp=cY(state.project),clips=modLinkedIds(comp,ids).map(id=>cK(comp,id));
        if(clips.length<2||clips.some(clip=>!clip||tc(clip,comp)))return false;
        const group=at('link');modCommitTimeline(t,e,(state,comp)=>{for(const clip of clips)cK(comp,clip.id).modLinkGroup=group});return true;
      },
      unlinkTimelineClips: ids => {
        const comp=cY(t().project),selected=modLinkedIds(comp,ids);if(!selected.some(id=>cK(comp,id)?.modLinkGroup)||selected.some(id=>tc(cK(comp,id),comp)))return false;
        modCommitTimeline(t,e,(state,comp)=>{for(const id of selected)delete cK(comp,id).modLinkGroup});return true;
      },
      setClipAudioFade: (id,edge,value) => {
        const comp=cY(t().project),clip=cK(comp,id),frame=modTimelineFrame(value,comp.fps);
        if(!clip||tc(clip,comp)||!['audio','video','precomp'].includes(clip.props.type)||!['in','out'].includes(edge)||frame===null)return false;
        const other=edge==='in'?'out':'in',duration=clip.outPoint-clip.inPoint;
        const next=Math.max(0,Math.min(duration-(clip.modAudioFades?.[other]??0),frame/comp.fps));
        if(Math.abs((clip.modAudioFades?.[edge]??0)-next)<1e-8)return true;
        modCommitTimeline(t,e,(state,comp)=>{const clip=cK(comp,id);clip.modAudioFades??={in:0,out:0};clip.modAudioFades[edge]=next});return true;
      },
      crossfadeTimelineClips: (ids,duration=.4) => {
        const state=t(),comp=cY(state.project),selected=new Set(ids),pairs=[];
        if(!Number.isFinite(duration)||duration<=0)return false;
        for(const left of comp.layers){if(!selected.has(left.id))continue;
          const right=comp.layers.find(clip=>clip.id!==left.id&&selected.has(clip.id)&&modTrackOf(clip)===modTrackOf(left)&&Math.abs(clip.inPoint-left.outPoint)<1e-7);
          if(!right)continue;const amount=modCrossfadeDuration(comp,left,right,duration,state.project);
          if(tc(left,comp)||tc(right,comp)||amount<1/comp.fps)return false;pairs.push({left:left.id,right:right.id,duration:amount});
        }
        if(!pairs.length)return false;
        modCommitTimeline(t,e,(state,comp)=>{for(const pair of pairs){const left=cK(comp,pair.left),right=cK(comp,pair.right);left.modAudioCrossfade={rightId:right.id,duration:pair.duration};if(left.modAudioFades)left.modAudioFades.out=0;if(right.modAudioFades)right.modAudioFades.in=0}});return true;
      },
      clearTimelineAudioFades: ids => {
        const comp=cY(t().project),selected=new Set(ids);if(comp.layers.some(clip=>selected.has(clip.id)&&tc(clip,comp)))return false;
        if(!comp.layers.some(clip=>selected.has(clip.id)&&(clip.modAudioFades||clip.modAudioCrossfade)))return false;
        modCommitTimeline(t,e,(state,comp)=>{for(const clip of comp.layers)if(selected.has(clip.id)){delete clip.modAudioFades;delete clip.modAudioCrossfade}});return true;
      },
`;
replace('      docVersion: 0,','      docVersion: 0,\n'+actions);
// Property row groups can be headers rather than addressable animatable properties.
replace('liveIds.has(ref.layerId) && c5(cK(r, ref.layerId), ref.path)', 'liveIds.has(ref.layerId)');
parser.parseExpression(source);fs.writeFileSync(file,source);console.log('Timeline ripple, insert, link and fade actions integrated.');
