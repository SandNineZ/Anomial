(async()=>{
  const sleep=ms=>new Promise(resolve=>setTimeout(resolve,ms));
  const report=async result=>{const summary=result.kind==='run'?{...result,runs:result.runs.map(({frames,events,spans,...run})=>run)}:result;console.log('ANIMOIA_RUNTIME_BENCH '+JSON.stringify(summary));await fetch('/__bench__/result',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(result)});globalThis.__benchResult=summary;document.documentElement.dataset.benchFinished='true'};
  try{
    const start=performance.now();while((!globalThis.__benchApp||!document.getElementById('timeline-tracks'))&&performance.now()-start<20000)await sleep(100);
    const params=new URLSearchParams(location.search),api=globalThis.__benchApp;
    if(params.get('suite')==='probe'){
      await report({kind:'probe',ready:!!api,timeline:!!document.getElementById('timeline-tracks'),title:document.title,body:document.body.innerText.slice(0,1800),store:api?{project:api.store.getState().project,actions:Object.keys(api.store.getState()).filter(key=>typeof api.store.getState()[key]==='function')}:null,userAgent:navigator.userAgent,visibility:document.visibilityState});return;
    }
    if(!api||!document.getElementById('timeline-tracks'))throw Error('Renderer did not mount');
    globalThis.__benchSkipPreviewWaveforms=params.get('waves')==='off';
    const velocity=Math.max(20,Math.min(500,Number(params.get('speed'))||80));
    const edge=params.get('edge')==='in'?'in':'out';
    const commit=params.get('commit')==='on';
    const nextFrame=()=>new Promise(resolve=>requestAnimationFrame(resolve)),assetId='bench-audio',assetUrl=location.origin+'/__bench__/tone.wav';
    const initial=api.store.getState();initial.newProject();
    api.store.getState().addAsset({id:assetId,name:'Runtime benchmark tone.wav',type:'audio',mimeType:'audio/wav',objectUrl:assetUrl,duration:24,sampleRate:48000,channels:1});
    const id=api.store.getState().addLayer('audio',{assetId,assetDuration:24,name:'Runtime audio'});
    api.store.getState().trimLayers([{id,target:6}],'out');
    const tracks=Math.max(1,Math.min(200,Number(params.get('tracks'))||1));
    if(tracks>1){
      const project=JSON.parse(JSON.stringify(api.store.getState().project)),comp=api.active(project),source=comp.layers[0];
      comp.layers=Array.from({length:tracks},(_,index)=>({...structuredClone(source),id:index?'bench-clip-'+index:id,name:'Audio '+(index+1),modTrackId:'bench-track-'+index}));
      comp.timelineTracks=comp.layers.map((clip,index)=>({id:clip.modTrackId,name:'Audio '+(index+1),locked:false}));api.store.getState().setProject(project);
    }
    api.store.getState().selectLayers([id]);
    const audioStart=performance.now();
    while(!__benchEditor.peaks(assetId,assetUrl)&&performance.now()-audioStart<20000)await sleep(50);
    if(!api.waveforms().some(item=>item.id===assetId&&item.state==='ready'&&item.peaks>0))throw Error('Real waveform decode did not finish');
    await document.fonts.ready;await sleep(1800);
    const canvas=[...document.querySelectorAll('canvas')].find(node=>!node.hasAttribute('data-timeline-waveform'));
    const gl=canvas?.getContext('webgl2'),extension=gl?.getExtension('WEBGL_debug_renderer_info'),gpu=extension?gl.getParameter(extension.UNMASKED_RENDERER_WEBGL):null;
    const longTasks=[],longFrames=[];
    const observers=[];
    for(const [type,target]of [['longtask',longTasks],['long-animation-frame',longFrames]])if(PerformanceObserver.supportedEntryTypes.includes(type)){
      const observer=new PerformanceObserver(list=>{for(const row of list.getEntries())target.push({at:row.startTime,duration:row.duration,blockingDuration:row.blockingDuration??null})});observer.observe({type,buffered:false});observers.push(observer);
    }
    const summarize=rows=>{
      if(!rows.length)return{frames:0,fps:null};const sorted=rows.map(row=>row.dt).sort((a,b)=>a-b),sum=sorted.reduce((a,b)=>a+b,0),percentile=p=>sorted[Math.min(sorted.length-1,Math.floor(sorted.length*p))];
      let changes=0,previous=rows[0].width;for(const row of rows){if(row.width!==previous)changes++;previous=row.width}
      return{frames:rows.length,fps:1000*rows.length/sum,p50Ms:percentile(.5),p95Ms:percentile(.95),maxMs:sorted.at(-1),over25Ms:sorted.filter(value=>value>25).length,over50Ms:sorted.filter(value=>value>50).length,clipWidthChanges:changes};
    };
    const idle=[];let previous=await nextFrame(),idleStart=performance.now();
    while(performance.now()-idleStart<650){const now=await nextFrame();idle.push({dt:now-previous,width:0});previous=now}
    const results=[];
    for(let iteration=0;iteration<3;iteration++){
      if(params.get('cursor')==='prewarm'){document.body.style.cursor=edge==='in'?'w-resize':'e-resize';await sleep(150)}
      const bar=document.querySelector('[data-layer-bar][data-layer-id="'+id+'"]'),handle=bar?.querySelector('[class*="cursor-'+(edge==='in'?'w':'e')+'-resize"]');
      if(!handle)throw Error('Native trim handle not found');
      const rect=handle.getBoundingClientRect(),x=rect.left+rect.width/2,y=rect.top+rect.height/2,frames=[],widthBefore=parseFloat(bar.style.width),events=[];
      const pointer=(type,atX,shift)=>{
        const at=performance.now();handle.dispatchEvent(new PointerEvent(type,{bubbles:true,cancelable:true,clientX:atX,clientY:y,pointerId:73,pointerType:'mouse',isPrimary:true,button:0,buttons:['pointerup','pointercancel'].includes(type)?0:1,shiftKey:shift}));events.push({type,at,duration:performance.now()-at,x:atX});
      };
      __benchSpans.length=0;__benchActive=true;
      const began=performance.now();performance.mark('bench-trim-start-'+iteration);previous=await nextFrame();pointer('pointerdown',x,false);
      while(performance.now()-began<2600){
        const now=await nextFrame(),elapsed=performance.now()-began,delta=Math.min(190,elapsed*velocity/1000);
        pointer('pointermove',x+delta,params.get('snap')==='off');
        const ghost=document.querySelector('[data-timeline-drop-preview="'+id+'"]');
        frames.push({at:performance.now()-began,dt:now-previous,width:ghost?parseFloat(ghost.style.width):widthBefore,waveform:!!ghost?.querySelector('canvas')?.width,delta});previous=now;
      }
      pointer(commit?'pointerup':'pointercancel',x+190,false);__benchActive=false;
      const points=()=>{const clip=api.active(api.store.getState().project).layers.find(clip=>clip.id===id);return[clip.inPoint,clip.outPoint]},after=points();
      if(commit){if(edge==='in'?after[0]<=0:after[1]<=6)throw Error('Native trim commit failed');await sleep(250);api.store.getState().undo()}
      const restored=points();if(restored[0]!==0||restored[1]!==6)throw Error('Cancel/undo did not preserve the original clip');
      if(document.querySelector('[data-timeline-drop-preview]')||document.querySelector('[data-mod-clip-dragging]'))throw Error('Gesture preview leaked after release');
      const spans=__benchSpans.map(row=>({...row,at:row.at-began})),grouped={};
      for(const span of spans){const group=grouped[span.name]??(grouped[span.name]={calls:0,totalMs:0,maxMs:0,first500Ms:0});group.calls++;group.totalMs+=span.duration;group.maxMs=Math.max(group.maxMs,span.duration);if(span.at<500)group.first500Ms+=span.duration}
      const firstChange=frames.find(row=>Math.abs(row.width-widthBefore)>.1);
      const firstMove=events.find(event=>event.type==='pointermove');
      results.push({iteration,initialWidth:widthBefore,firstVisibleWidthChangeMs:firstChange?.at??null,firstMoveToVisibleChangeMs:firstChange&&firstMove?firstChange.at-(firstMove.at-began):null,release:{committed:commit,after,restored,previewCleared:true},waveformFrames:frames.filter(row=>row.waveform).length,whole:summarize(frames),first500:summarize(frames.filter(row=>row.at<=500)),steady:summarize(frames.filter(row=>row.at>=700&&row.at<2400)),functions:grouped,frames,events,spans});
      await sleep(650);
    }
    observers.forEach(observer=>observer.disconnect());
    await report({kind:'run',variant:{label:params.get('label')??'after',snap:params.get('snap')??'on',previewWaveforms:params.get('waves')??'on',tracks,edge,commit,velocityPxPerSec:velocity},environment:{userAgent:navigator.userAgent,gpu,visibility:document.visibilityState,dpr:devicePixelRatio,viewport:{width:innerWidth,height:innerHeight},waveforms:api.waveforms(),project:{clips:api.active(api.store.getState().project).layers.length,fps:api.active(api.store.getState().project).fps,assets:api.store.getState().project.assets.length}},idle:summarize(idle),runs:results,longTasks,longFrames});
  }catch(error){await report({kind:'error',message:error.message,stack:error.stack})}
})();
