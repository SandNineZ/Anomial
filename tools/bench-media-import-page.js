(async()=>{
  const sleep=ms=>new Promise(resolve=>setTimeout(resolve,ms)),frame=()=>new Promise(resolve=>requestAnimationFrame(resolve));
  const report=async value=>{await fetch('/__bench__/result',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(value)});globalThis.__benchResult=value;};
  try{
    const params=new URLSearchParams(location.search),wait=performance.now();
    while((!globalThis.__benchApp||!document.getElementById('timeline-tracks'))&&performance.now()-wait<20000)await sleep(50);
    const api=__benchApp,tracks=Math.max(1,Math.min(200,Number(params.get('tracks'))||100)),count=Math.max(1,Math.min(8,Number(params.get('count'))||1)),seconds=Math.max(1,Math.min(600,Number(params.get('seconds'))||180));
    api.store.getState().newProject();const assetUrl=location.origin+'/__bench__/tone.wav';
    api.store.getState().addAsset({id:'bench-base',name:'Existing tone',type:'audio',mimeType:'audio/wav',objectUrl:assetUrl,duration:24});
    const id=api.store.getState().addLayer('audio',{assetId:'bench-base',assetDuration:24,name:'Existing audio'});api.store.getState().trimLayers([{id,target:6}],'out');
    if(tracks>1){const project=structuredClone(api.store.getState().project),comp=api.active(project),source=comp.layers[0];comp.layers=Array.from({length:tracks},(_,index)=>({...structuredClone(source),id:index?'base-'+index:id,modTrackId:'base-track-'+index}));comp.timelineTracks=comp.layers.map(clip=>({id:clip.modTrackId,name:'Audio',locked:false}));api.store.getState().setProject(project)}
    const audioStart=performance.now();while(!__benchEditor.peaks('bench-base',assetUrl)&&performance.now()-audioStart<20000)await sleep(25);
    const kind=['image','video'].includes(params.get('kind'))?params.get('kind'):'audio',mode=params.get('mode')==='matte'?'matte':'parent';
    let blob;if(kind==='image'){const image=new OffscreenCanvas(64,64);image.getContext('2d').fillRect(0,0,64,64);blob=await image.convertToBlob({type:'image/png'})}else blob=await(await fetch(kind==='video'?'/__bench__/video.mp4':'/__bench__/tone.wav?seconds='+seconds)).blob();
    const emptyTrack=kind==='audio'?null:api.store.getState().addTimelineTrack();
    if(mode==='matte')document.querySelector('button[title^="Parent column"]')?.click();
    const transfer=new DataTransfer();for(let index=0;index<count;index++)transfer.items.add(new File([blob],'Imported media '+index+(kind==='image'?'.png':kind==='video'?'.mp4':'.wav'),{type:kind==='image'?'image/png':kind==='video'?'video/mp4':'audio/wav'}));
    await document.fonts.ready;await sleep(1200);
    const node=document.getElementById('timeline-tracks'),bar=node.querySelector('[data-layer-bar]'),rect=bar.getBoundingClientRect(),baselineAssets=api.store.getState().project.assets.length;
    const targetRect=emptyTrack?node.querySelector('[data-mod-track="'+emptyTrack+'"]').getBoundingClientRect():rect;
    const canvas=[...document.querySelectorAll('canvas')].find(node=>!node.hasAttribute('data-timeline-waveform')),gl=canvas?.getContext('webgl2'),extension=gl?.getExtension('WEBGL_debug_renderer_info');
    const longTasks=[],observer=new PerformanceObserver(list=>{for(const row of list.getEntries())longTasks.push({at:row.startTime,duration:row.duration})});observer.observe({type:'longtask'});
    const writes=[],detach=api.store.subscribe((next,previous)=>{if(next.docVersion!==previous.docVersion)writes.push({at:performance.now(),version:next.docVersion,clips:api.active(next.project).layers.length})});
    __benchSpans.length=0;__benchActive=true;const began=performance.now();performance.mark('bench-trim-start-import');
    const rows=[];let stopped=false,previous=await frame(),firstClip=null,readyAt=null,notificationReady=null;
    const sampling=(now)=>{rows.push({at:performance.now()-began,dt:now-previous});previous=now;if(!stopped)requestAnimationFrame(sampling)};requestAnimationFrame(sampling);
    node.dispatchEvent(new DragEvent('drop',{bubbles:true,cancelable:true,clientX:rect.left+480,clientY:targetRect.top+targetRect.height/2,dataTransfer:transfer}));
    const limit=performance.now()+45000;
    while(performance.now()<limit){
      const state=api.store.getState(),assets=state.project.assets.slice(baselineAssets),clips=api.active(state.project).layers.filter(clip=>!clip.id.startsWith('base-')&&clip.id!==id);
      if(clips.length>=count&&firstClip===null)firstClip=performance.now()-began;
      if(assets.length>=count){const audio=assets.filter(asset=>asset.type==='audio');for(const asset of audio)__benchEditor.peaks(asset.id,asset.objectUrl);const states=api.waveforms();if(audio.every(asset=>states.some(row=>row.id===asset.id&&row.state==='ready'))&&notificationReady===null)notificationReady=performance.now()-began;
        if(audio.every(asset=>states.some(row=>row.id===asset.id&&row.state==='ready'&&row.peaks>0))){readyAt=performance.now()-began;break}}
      await sleep(10);
    }
    if(firstClip===null||readyAt===null)throw Error('Native drop/import/real waveform did not complete');
    await sleep(750);stopped=true;__benchActive=false;observer.disconnect();detach();
    const stats=list=>({frames:list.length,fps:1000*list.length/list.reduce((sum,row)=>sum+row.dt,0),maxMs:Math.max(...list.map(row=>row.dt)),over25:list.filter(row=>row.dt>25).length,over50:list.filter(row=>row.dt>50).length});
    const spans=__benchSpans.map(row=>({...row,at:row.at-began})),functions={};for(const row of spans){const item=functions[row.name]??(functions[row.name]={calls:0,totalMs:0,maxMs:0});item.calls++;item.totalMs+=row.duration;item.maxMs=Math.max(item.maxMs,row.duration)}
    const imported=api.active(api.store.getState().project).layers.filter(clip=>!clip.id.startsWith('base-')&&clip.id!==id),metadata=api.store.getState().project.assets.slice(baselineAssets).map(({objectUrl,...asset})=>asset);
    if(imported.length!==count||imported.some(clip=>clip.props.type!==kind||!Number.isFinite(clip.outPoint)||clip.outPoint<=clip.inPoint))throw Error('Imported clip metadata/placement is invalid');
    if(params.get('undo')==='on'){api.store.getState().undo();if(api.active(api.store.getState().project).layers.length!==tracks||api.store.getState().project.assets.length!==baselineAssets)throw Error('One Undo did not restore the import boundary')}
    await report({kind:'run',variant:{label:params.get('label')??'import',tracks,count,seconds,kind,mode},environment:{gpu:extension?gl.getParameter(extension.UNMASKED_RENDERER_WEBGL):null,projectFps:api.active(api.store.getState().project).fps},import:{firstClipMs:firstClip,analysisReadyMs:notificationReady,peaksReadyMs:readyAt,docWrites:writes.map(row=>({...row,at:row.at-began})),metadata,undoVerified:params.get('undo')==='on'},whole:stats(rows),completion:stats(rows.filter(row=>row.at>=Math.max(0,readyAt-100)&&row.at<=readyAt+500)),functions,longTasks:longTasks.map(row=>({...row,at:row.at-began})),frames:rows,spans,runs:[]});
  }catch(error){await report({kind:'error',message:error.message,stack:error.stack})}
})();
