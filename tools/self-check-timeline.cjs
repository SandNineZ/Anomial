// Extracted source checks with DOM/store adapters; no Electron or latency benchmark.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),parser=require(path.join(root,'runtime/resources/app/node_modules/@babel/parser'));
const editor=fs.readFileSync(path.join(root,'src/modules/2mb3uhak2l-1d/module-76535--Editor.js'),'utf8'),model=fs.readFileSync(path.join(root,'src/modules/373tl56ksg-q9/module-62749_64453_78502--beginHistoryGesture-decomposeSpaceMatr.js'),'utf8');
const et=parser.parseExpression(editor),mt=parser.parseExpression(model);
function find(node,test){if(!node||typeof node!=='object')return null;if(test(node))return node;for(const value of Object.values(node)){if(Array.isArray(value)){for(const child of value){const found=find(child,test);if(found)return found;}}else{const found=find(value,test);if(found)return found;}}return null;}
function fn(tree,source,name){const node=tree.body.body.find(node=>node.type==='FunctionDeclaration'&&node.id.name===name);assert.ok(node,name);return source.slice(node.start,node.end);}
function method(name){const node=find(mt,node=>node.type==='ObjectProperty'&&node.key.name===name&&node.value.type==='ArrowFunctionExpression');assert.ok(node,name);return model.slice(node.value.start,node.value.end);}
const store=new Map(),prefContext=vm.createContext({localStorage:{getItem:key=>store.get(key),setItem:(key,value)=>store.set(key,value)},window:{dispatchEvent(){}},Event:class{}});
const pref=find(mt,node=>node.type==='AssignmentExpression'&&node.operator==='??='&&node.left.property?.name==='AnimoiaMod');
const prefs=vm.runInContext(model.slice(pref.right.start,pref.right.end),prefContext);prefContext.AnimoiaMod=prefs;
assert.equal(prefs.get('stillDuration'),4);prefs.set('stillDuration',.2);assert.equal(prefs.get('stillDuration'),.2);assert.equal(JSON.parse([...store.values()][0]).stillDuration,.2);
let serial=0;
const durationContext=vm.createContext({globalThis:{AnimoiaMod:prefs},at:prefix=>prefix+'-'+(++serial)});
vm.runInContext(['ar','aa','ai','as','al','modStillClipDuration','ap'].map(name=>fn(mt,model,name)).join('\n'),durationContext);
const durationCall=(name,...args)=>{durationContext.args=args;return vm.runInContext(name+'(...args)',durationContext);};
for(const fps of [24,30,60])for(const seconds of [.2,1,4]){prefs.set('stillDuration',seconds);const comp={width:1920,height:1080,duration:20,fps},image=durationCall('ap','image',comp,{});assert.equal(image.outPoint,Math.max(1,Math.round(seconds*fps))/fps);assert.equal(durationCall('ap','video',comp,{assetDuration:7.5}).outPoint,7.5);assert.equal(durationCall('ap','audio',comp,{assetDuration:9}).outPoint,9);}
prefs.set('stillDuration',.2);
const clip=(id,type,track,start=0,end=2)=>({id,name:id,props:{type},modTrackId:track,inPoint:start,outPoint:end,locked:false,transform:{position:{value:{x:0,y:0},keyframes:[{time:0,value:{x:0,y:0}}]}},effects:[],labelColor:id==='video'?'#abc':'#def'});
const base={project:{activeCompId:'comp',assets:[{id:'image',name:'Still',type:'image',duration:0},{id:'movie',name:'Movie',type:'video',duration:2.21}],compositions:[{id:'comp',width:1920,height:1080,fps:30,duration:20,timelineTracks:[{id:'v',name:'Video 1',modAutoName:true},{id:'a',name:'Audio 1',modAutoName:true},{id:'empty',name:'Track 1',modAutoName:true}],layers:[clip('video','video','v'),clip('audio','audio','a')]}]},expandedLayerIds:[],selectedLayerIds:['video','audio'],isPlaying:true,modTimelineEditMode:'overwrite'};
let state=structuredClone(base),commits=0;const history=[];
const active=project=>project.compositions.find(comp=>comp.id===project.activeCompId);
const modelContext=vm.createContext({structuredClone,t:()=>state,cY:active,cK:(comp,id)=>comp.layers.find(clip=>clip.id===id),tc:clip=>!!clip.locked,at:prefix=>prefix+'-'+(++serial),modOverwriteClips(){},modCommitTimeline(_get,_set,operation){const previous=structuredClone(state),draft=structuredClone(state);operation(draft,active(draft.project));modelContext.state=draft;vm.runInContext('modRefreshTrackNames(state.project);modOrderTrackClips(cY(state.project));',modelContext);history.push(previous);state=draft;commits++;}});
modelContext.e=()=>{};
vm.runInContext(['dh','dy','ts','modTimelineMoveContext','modTrackOf','modTimelineFrame','modClipboardTracks','modPlanTimelineMove','modLinkedMoveRequests','modTrackNumber','modNextProjectTrackName','modEnsureTracks','modRefreshTrackNames','modOrderTrackClips'].map(name=>fn(mt,model,name)).join('\n')+'\nconst move='+method('moveLayersInTime')+';',modelContext);
const modelCall=(name,...args)=>{modelContext.args=args;return vm.runInContext(name+'(...args)',modelContext);};
assert.equal(modelCall('move',[{id:'audio',targetIn:3,targetTrackId:'v'}]),false);assert.equal(commits,0);
assert.equal(modelCall('move',[{id:'video',targetIn:3,targetTrackId:'__mod_new_track__'},{id:'audio',targetIn:6,targetTrackId:'__mod_new_track__'}],{newTrack:true}),false);assert.equal(commits,0);assert.equal(active(state.project).timelineTracks.length,3);
const original=JSON.stringify(state);active(state.project).layers[1].locked=true;assert.equal(modelCall('move',[{id:'audio',targetIn:3,targetTrackId:'__mod_new_track__'}],{newTrack:true}),false);active(state.project).layers[1].locked=false;assert.equal(JSON.stringify(state),original);
for(const item of active(state.project).layers)item.modLinkGroup='av';
assert.equal(modelCall('move',[{id:'audio',targetIn:3,targetTrackId:'__mod_new_track__'}],{newTrack:true}),true);assert.equal(commits,1);
const newTrack=active(state.project).timelineTracks.at(-1),movedAudio=active(state.project).layers.find(clip=>clip.id==='audio'),movedVideo=active(state.project).layers.find(clip=>clip.id==='video');
assert.match(newTrack.name,/^Audio [1-9][0-9]*$/);assert.equal(movedAudio.modTrackId,newTrack.id);assert.equal(movedVideo.modTrackId,'v');assert.equal(movedAudio.inPoint,3);assert.equal(movedVideo.inPoint,3);assert.equal(movedVideo.transform.position.keyframes[0].time,3);assert.equal(movedVideo.labelColor,'#abc');assert.equal(movedAudio.labelColor,'#def');assert.equal(state.isPlaying,true);assert.equal(state.modTimelineClipboardTarget.id,newTrack.id);assert.equal(history[0].project.compositions[0].timelineTracks.length,3);
state=structuredClone(base);
let rowReads=0,previewWrites=[],frameId=0;const frames=new Map(),nodeListeners=new Map(),windowListeners=new Map();
const rows=[{id:'v',top:124,bottom:152},{id:'a',top:152,bottom:180},{id:'empty',top:180,bottom:208}].map(row=>({dataset:{modTrack:row.id},getBoundingClientRect(){rowReads++;return{top:row.top,bottom:row.bottom};},querySelector:()=>({getBoundingClientRect:()=>({height:28})})}));
const node={clientWidth:1000,clientHeight:500,scrollLeft:0,scrollTop:0,getBoundingClientRect:()=>({left:0,top:100,right:1000,bottom:600}),querySelectorAll:()=>rows,addEventListener:(name,callback)=>nodeListeners.set(name,callback),removeEventListener:name=>nodeListeners.delete(name)};
const layout={labelWidth:200,pxPerSec:60,trackPad:10},jsx=(type,props)=>({type,props});let cleanup;
const editorContext=vm.createContext({globalThis:{AnimoiaMod:prefs},n:{getActiveComp:active,useEditor:{getState:()=>state}},ci:{RULER_SIZE_PX:24,clientXToTime:(x,left,label,scroll,scale,pad)=>(x-left-label+scroll-pad)/scale},eC:{snapToFrame:(time,fps)=>Math.round(time*fps)/fps},requestAnimationFrame:callback=>{frames.set(++frameId,callback);return frameId;},cancelAnimationFrame:id=>frames.delete(id),document:{getElementById:()=>node},window:{addEventListener:(name,callback)=>windowListeners.set(name,callback),removeEventListener:name=>windowListeners.delete(name)},a:{useEffect:effect=>{cleanup=effect();}},iW:()=>[{kind:'asset',id:'image'}],iY:()=>true,iK:'media',iX:[],modTimelineDropPreview:value=>previewWrites.push(value)});
vm.runInContext(['modTrackContentKind','modTrackAccepts','modMediaDropTarget','modMediaPreviewEntries','modMediaDropGhosts','ModMediaDropPreview','modPreviewClipMove','modSyncPlaybackInput'].map(name=>fn(et,editor,name)).join('\n'),editorContext);
const editorCall=(name,...args)=>{editorContext.args=args;return vm.runInContext(name+'(...args)',editorContext);};
const cache={},target=editorCall('modMediaDropTarget',state,node,330,130,layout,cache);assert.equal(target.track.id,'v');assert.equal(target.time,2);
for(let i=0;i<100;i++)editorCall('modMediaDropTarget',state,node,330+i,130,layout,cache);assert.equal(rowReads,3);
assert.equal(editorCall('modMediaDropTarget',state,node,190,130,layout),null);assert.equal(editorCall('modMediaDropTarget',state,node,330,110,layout),null);
const entries=editorCall('modMediaPreviewEntries',state.project,[{kind:'asset',id:'image'},{kind:'asset',id:'movie'}],[]),ghosts=editorCall('modMediaDropGhosts',target,entries,layout);assert.equal(ghosts.length,2);assert.equal(ghosts[0].left,330);assert.equal(ghosts[0].width,12);assert.equal(ghosts[1].left,342);assert.equal(ghosts[1].width,Math.round(2.21*30)/30*60);assert.equal(ghosts[0].color,'#000');assert.equal(ghosts[0].external,true);
assert.equal(editorCall('modMediaDropGhosts',target,[{type:'audio',duration:2}],layout).length,0);
const emptyTarget=editorCall('modMediaDropTarget',state,node,330,195,layout);assert.equal(emptyTarget.track.id,'empty');
const blankTarget=editorCall('modMediaDropTarget',state,node,330,300,layout);assert.equal(blankTarget.newTrack,true);assert.equal(blankTarget.top,108);
const mixedGhosts=editorCall('modMediaDropGhosts',blankTarget,[{id:'v',type:'video',duration:2},{id:'a',type:'audio',duration:2}],layout);assert.equal(mixedGhosts[1].top-mixedGhosts[0].top,28);
const comp=active(state.project),dragCache={node,origin:0,indices:[0,1],rows:[{top:24,bottom:52,row:{},group:{track:comp.timelineTracks[0]},kind:'empty'},{top:52,bottom:80,row:{},group:{track:comp.timelineTracks[1]},kind:'empty'}],clips:new Map(comp.layers.map(clip=>[clip.id,clip]))};
let shown;
editorContext.modShowTimelinePlan=(_drag,plans)=>shown=plans;
const drag={clientY:300},group=comp.layers.map(({id,inPoint,outPoint})=>({id,inPoint,outPoint}));editorCall('modPreviewClipMove',drag,group,3,60,200,10,dragCache);assert.equal(drag.newTrack,true);assert.equal(drag.pending.find(row=>row.id==='audio').targetTrackId,'__mod_new_track__');assert.equal(drag.pending.find(row=>row.id==='video').targetTrackId,'v');assert.equal(shown.length,2);
const flush=()=>{const scheduled=[...frames];frames.clear();for(const [,callback]of scheduled)callback();};
editorCall('ModMediaDropPreview',{...layout,disabled:false});const over=nodeListeners.get('dragover'),event={clientX:330,clientY:130,dataTransfer:{files:[],items:[],dropEffect:''},preventDefault(){},stopPropagation(){}};
for(let i=0;i<100;i++)over(event);assert.equal(frames.size,1);assert.equal(previewWrites.length,0);flush();assert.equal(previewWrites.length,1);
for(let i=0;i<100;i++)over(event);flush();assert.equal(previewWrites.length,1);
over({...event,clientX:400});windowListeners.get('animoia:media-drag-end')();assert.equal(frames.size,0);assert.equal(previewWrites.at(-1),null);cleanup();assert.equal(nodeListeners.size,0);assert.equal(windowListeners.size,0);
let syncs=0,pauses=0;const mixer={lagMuted:true,paceFlipTimes:[1,2],sync(){syncs++;},pauseAll(){pauses++;}},previous={...base,isPlaying:false},playing={...previous,isPlaying:true};
editorCall('modSyncPlaybackInput',mixer,playing,previous);assert.equal(syncs,1);
for(let i=0;i<100;i++)editorCall('modSyncPlaybackInput',mixer,{...playing,currentTime:i/30},playing);assert.equal(syncs,1);
editorCall('modSyncPlaybackInput',mixer,{...playing,modTimelineNavigation:{}},playing);assert.equal(syncs,2);assert.equal(pauses,1);editorCall('modSyncPlaybackInput',mixer,previous,playing);assert.equal(pauses,2);
// Actual React components with inert hooks; inspect selection/visibility wiring.
editorContext.r={jsx,jsxs:jsx};editorContext.a={useEffect(){},useLayoutEffect(){},useMemo:callback=>callback(),useCallback:callback=>callback,useRef:value=>({current:value})};
editorContext.useModPreferences=()=>{};editorContext.n.useEditor=selector=>selector(state);editorContext.n.useEditor.getState=()=>state;
editorContext.i3={PanelTabs:'tabs'};editorContext.dq=[{id:'project'},{id:'properties'},{id:'masking'}];editorContext.ModMaskLibraryMemo='library';editorContext.l8='project';editorContext.dY='properties';editorContext.ModMaskingPanel='masking';editorContext.ModMaskEditorMemo='dialog';
editorContext.modTrackMenuItems=()=>[];editorContext.ModEmptyTrackHeader='header';editorContext.ModRecordingOverlay='recording';
vm.runInContext(fn(et,editor,'dG')+'\n'+fn(et,editor,'ModTimelineTrack'),editorContext);
state.selectedLayerIds=['audio'];state.modPropertiesTab='masking';state.setPropertiesTab=()=>{};let tree=editorCall('dG');assert.equal(tree.props.children[0].props.tabs.length,2);assert.equal(tree.props.children[0].props.value,'properties');assert.equal(tree.props.children[1].props.children.type,'properties');
state.selectedLayerIds=['video'];assert.equal(editorCall('dG').props.children[0].props.tabs.length,3);
let focus=null;state.focusTimelineTrack=id=>{focus=id;};state.selectLayers=ids=>{state.selectedLayerIds=ids;};state.modTimelineClipboardTarget={compId:'comp',id:'empty'};tree=editorCall('ModTimelineTrack',{track:{id:'empty',name:'Track 1'},segments:[],labelWidth:200});assert.equal(tree.props['aria-selected'],true);tree.props.onPointerDownCapture();assert.equal(focus,'empty');tree.props.onKeyDown({target:node,currentTarget:node,key:'Enter',preventDefault(){}});assert.equal(state.selectedLayerIds.length,0);
assert.ok(fn(et,editor,'uD').includes('let c = modPropertiesBusy()'));assert.ok(fn(et,editor,'c8').includes("label:'Clip color'"));assert.ok(fn(et,editor,'c8').includes('setLayerLabelColor(e.id,item.color)'));
state=structuredClone(base);const messages=[];
const actions={addTimelineTrack(){const comp=active(state.project),id='import-track-'+(++serial);comp.timelineTracks.push({id,name:'Track '+serial,modAutoName:true});return id;},addLayer(type,options){const comp=active(state.project),fresh=JSON.parse(JSON.stringify(durationCall('ap',type,comp,options)));fresh.modTrackId=fresh.id;comp.layers.push(fresh);comp.timelineTracks.push({id:fresh.id,name:fresh.name,modAutoName:true});return fresh.id;},moveLayersInTime:(...args)=>modelCall('move',...args),selectLayers:ids=>{state.selectedLayerIds=ids;},addAsset:asset=>state.project.assets.push(asset),removeLayers:ids=>{active(state.project).layers=active(state.project).layers.filter(clip=>!ids.includes(clip.id));}};
editorContext.n.useEditor.getState=()=>({...state,...actions});editorContext.n.withHistoryGesture=operation=>operation();editorContext.n.wouldCreateCycle=()=>false;editorContext.tf={useBackgroundTasks:{getState:()=>({tasks:[]})}};editorContext.n1=message=>messages.push(message);editorContext.s={setSelectScope(){}};node.focus=()=>{};
editorContext.iW=()=>[{kind:'asset',id:'image'},{kind:'asset',id:'movie'}];vm.runInContext(fn(et,editor,'modDropProjectMedia'),editorContext);
const dropEvent={...event,clientY:300};assert.equal(editorCall('modDropProjectMedia',dropEvent,{...layout,clear(){}}),true);assert.equal(messages.length,0);
const imported=active(state.project).layers.filter(clip=>!['video','audio'].includes(clip.id)).sort((a,b)=>a.inPoint-b.inPoint);assert.equal(imported.length,2);assert.equal(imported[0].inPoint,2);assert.equal(imported[0].outPoint,2.2);assert.equal(imported[1].inPoint,2.2);assert.equal(imported[1].outPoint,4.4);assert.equal(imported[0].modTrackId,imported[1].modTrackId);assert.equal(active(state.project).timelineTracks.length,4);assert.equal(state.isPlaying,true);
state=structuredClone(base);active(state.project).timelineTracks[0].locked=true;const lockedSnapshot=JSON.stringify(state);assert.equal(editorCall('modDropProjectMedia',{...dropEvent,clientY:130},{...layout,clear(){}}),true);assert.equal(JSON.stringify(state),lockedSnapshot);assert.equal(messages.length,1);
// Creation tools use the playhead; imported media still uses the explicit drop placement.
prefs.set('stillDuration',4);
const creationState={...structuredClone(base),currentTime:16.17,selectedLayerIds:[]};
Object.assign(durationContext,{t:()=>creationState,e:operation=>operation(creationState),cY:active,dF(){},ts:()=>false,uf:value=>value,ud:{},uw:value=>({...value}),uA:{base:{},chars:{}},uL(){},cJ:name=>name,eK:()=>false,cV:()=>0,modExtendToClips(){},dD(){}});
vm.runInContext(['dh','dy'].map(name=>fn(mt,model,name)).join('\n')+'\nconst addLayer='+method('addLayer')+';',durationContext);
for(const type of ['text','shape','solid','image','video']){
  const id=durationCall('addLayer',type,{}),created=active(creationState.project).layers.find(clip=>clip.id===id);
  if(['text','shape','solid'].includes(type)){assert.equal(created.inPoint,Math.round(16.17*30)/30);assert.equal(created.outPoint-created.inPoint,4);}
  else assert.equal(created.inPoint,0);
}
creationState.selectedLayerIds=[];
const nullId=durationCall('addLayer','shape',{nullLayer:true});assert.equal(active(creationState.project).layers.find(clip=>clip.id===nullId).inPoint,0);
// Even a zero cache budget cannot evict the foreground rendering surface.
const cacheNode=et.body.body.find(node=>node.type==='ClassDeclaration'&&node.id.name==='ru');
const deleted=new Set();let handle=0;
const gl=new Proxy({FRAMEBUFFER_COMPLETE:1,createTexture:()=>++handle,createFramebuffer:()=>++handle,checkFramebufferStatus:()=>1,isContextLost:()=>false,deleteTexture:id=>deleted.add(id),deleteFramebuffer:id=>deleted.add(id)},{get:(target,key)=>target[key]??(()=>{})});
const gpuContext=vm.createContext({gl,setTimeout:()=>1,clearTimeout(){},globalThis:{AnimoiaPlayback:{cacheBudget:()=>0,lowMemory:()=>true}},ro:{frameCacheBudgetBytes:()=>0}});
gpuContext.cache=vm.runInContext(editor.slice(cacheNode.start,cacheNode.end)+';new ru(gl);',gpuContext);
const surface=gpuContext.cache.alloc(1920,1080);gpuContext.cache.enforceBudget();assert.equal(deleted.has(surface.texture),false);assert.equal(gpuContext.cache.activeBytes,1920*1080*4);
gpuContext.cache.release(surface,true);assert.equal(deleted.has(surface.texture),true);assert.equal(gpuContext.cache.activeBytes,0);
gl.checkFramebufferStatus=()=>0;assert.throws(()=>gpuContext.cache.alloc(1920,1080),/incomplete/);assert.equal(gpuContext.cache.activeBytes,0);
assert.ok(editor.includes('if (l.frameMissingSources)'));assert.ok(editor.includes('preserveDrawingBuffer: true'));
// Real cache methods with deterministic WebGL adapters: no GPU waits or pixel copies before the fence signals.
let gpuLimit=192,ramLimit=192,clock=0,lost=false,ready=false,copies=0,uploads=0,buffersCreated=0,copyCost=0,failBuffer=false;
let texture=null,readFbo=null,drawFbo=null,packBuffer=null;
const framebuffers=new Map(),buffers=new Map(),liveTextures=new Set(),glSyncs=new Set(),deletedBuffers=new Set();
const fakeGl={};
for(const name of ['FRAMEBUFFER','READ_FRAMEBUFFER','FRAMEBUFFER_COMPLETE','PIXEL_PACK_BUFFER','PIXEL_PACK_BUFFER_BINDING','READ_FRAMEBUFFER_BINDING','BUFFER_SIZE','TIMEOUT_EXPIRED','ALREADY_SIGNALED','CONDITION_SATISFIED','WAIT_FAILED'])fakeGl[name]=name;
Object.assign(fakeGl,{
  createTexture(){const value={};liveTextures.add(value);return value;},deleteTexture(value){liveTextures.delete(value);},
  createFramebuffer(){const value={};framebuffers.set(value,null);return value;},deleteFramebuffer(value){framebuffers.delete(value);},
  bindTexture(_target,value){texture=value;},texParameteri(){},texImage2D(_target,_level,_format,width,height){texture.pixels=new Uint8Array(width*height*4);},
  texSubImage2D(...args){uploads++;texture.pixels.set(args.at(-1));},
  bindFramebuffer(target,value){if(target===this.READ_FRAMEBUFFER)readFbo=value;else{readFbo=value;drawFbo=value;}},
  framebufferTexture2D(_target,_attachment,_type,value){framebuffers.set(drawFbo,value);},checkFramebufferStatus(){return this.FRAMEBUFFER_COMPLETE;},isContextLost:()=>lost,
  createBuffer(){if(failBuffer)return null;const value={};buffersCreated++;buffers.set(value,null);return value;},deleteBuffer(value){deletedBuffers.add(value);buffers.delete(value);},
  bindBuffer(_target,value){packBuffer=value;},bufferData(_target,size){buffers.set(packBuffer,new Uint8Array(size));},getBufferParameter(){return buffers.get(packBuffer).length;},
  getParameter(name){if(name===this.PIXEL_PACK_BUFFER_BINDING)return packBuffer;if(name===this.READ_FRAMEBUFFER_BINDING)return readFbo;return null;},
  readPixels(_x,_y,_width,_height,_format,_type,offset){assert.equal(offset,0);buffers.get(packBuffer).set(framebuffers.get(readFbo).pixels);},
  fenceSync(){const value={};glSyncs.add(value);return value;},deleteSync(value){glSyncs.delete(value);},flush(){},
  clientWaitSync(_sync,flags,timeout){assert.equal(flags,0);assert.equal(timeout,0);return ready?this.CONDITION_SATISFIED:this.TIMEOUT_EXPIRED;},
  getBufferSubData(_target,_offset,destination){assert.equal(ready,true);copies++;destination.set(buffers.get(packBuffer));clock+=copyCost;}
});
const hybridCore={cacheBudget:()=>gpuLimit,ramCacheBudget:()=>ramLimit,lowMemory:()=>ramLimit===0};
const hybridContext=vm.createContext({gl:fakeGl,performance:{now:()=>clock},setTimeout:()=>1,clearTimeout(){},globalThis:{AnimoiaPlayback:hybridCore},ro:{frameCacheBudgetBytes:()=>gpuLimit}});
const newCache=()=>vm.runInContext(editor.slice(cacheNode.start,cacheNode.end)+';new ru(gl);',vm.createContext({...hybridContext}));
const hybrid=newCache();
const fill=(cache,frame)=>{const value=cache.alloc(4,4);value.texture.pixels.set(Uint8Array.from({length:64},(_,index)=>(frame*31+index)%256));cache.put('comp',frame,value,4,4);return value;};
fill(hybrid,0);fill(hybrid,1);fill(hybrid,2);
const originalRead={};readFbo=originalRead;fill(hybrid,3);assert.equal(readFbo,null);assert.ok(hybrid.readback);assert.equal(hybrid.readback.frame,0);assert.equal(copies,0);assert.equal(hybrid.get('comp',0,4,4),null);
hybrid.pollRam();assert.equal(copies,0);assert.equal(hybrid.ramBytes,0);ready=true;hybrid.pollRam();assert.equal(copies,1);assert.equal(hybrid.ramBytes,64);assert.equal(hybrid.readback,null);
const restored=hybrid.get('comp',0,4,4);assert.ok(restored);assert.deepEqual([...restored.pixels],Array.from({length:64},(_,index)=>index));
assert.equal(hybrid.get('comp',0,4,4),restored);assert.equal(uploads,1);assert.equal(hybrid.get('comp',0,8,8),null);assert.equal(hybrid.has('comp',0,8,8),false);
// RAM LRU remains bounded, invalidates on edits/range changes, and survives a GPU-only reset.
const saveRam=(cache,frame,size=4)=>{cache.removeRam('comp:'+frame);const bytes=size*size*4;cache.trimRam(bytes);cache.ramEntries.set('comp:'+frame,{pixels:new Uint8Array(bytes),bytes,width:size,height:size,compId:'comp',frame});cache.ramBytes+=bytes;};
saveRam(hybrid,10);saveRam(hybrid,11);saveRam(hybrid,12);assert.equal(hybrid.ramBytes,192);assert.equal(hybrid.has('comp',0),false);
hybrid.clearGpu();assert.equal(hybrid.ramBytes,192);assert.ok(hybrid.get('comp',10,4,4));
hybrid.invalidateFrames('comp',10,10);assert.equal(hybrid.has('comp',10),false);assert.equal(hybrid.has('comp',11),true);
hybrid.setAllowedRange('comp',12,12);assert.equal(hybrid.has('comp',11),false);assert.equal(hybrid.has('comp',12),true);
hybrid.resetForNewDocument();assert.equal(hybrid.ramBytes,0);assert.equal(hybrid.allowed.size,0);
// A transfer buffer is reused; expensive copies back off; low RAM cancels the pending work.
gpuLimit=1024;const reuse=newCache();const spillValue=fill(reuse,20);assert.equal(reuse.spill(spillValue),true);assert.equal(reuse.spill(spillValue),false);
ready=true;reuse.pollRam();assert.ok(reuse.readbackPool);const beforeBuffers=buffersCreated,spillValue2=fill(reuse,21);assert.equal(reuse.spill(spillValue2),true);assert.equal(buffersCreated,beforeBuffers);
copyCost=3;reuse.pollRam();assert.ok(reuse.spillPausedUntil>clock);const spillValue3=fill(reuse,22);assert.equal(reuse.spill(spillValue3),false);clock+=2100;copyCost=0;assert.equal(reuse.spill(spillValue3),true);
ramLimit=0;reuse.enforceBudget();assert.equal(reuse.readback,null);assert.equal(reuse.readbackPool,null);assert.equal(reuse.ramBytes,0);assert.equal(reuse.ramUpload,null);
ramLimit=192;clock+=2100;const failed=newCache(),failedValue=fill(failed,30);failBuffer=true;assert.equal(failed.spill(failedValue),false);failBuffer=false;
assert.equal(failed.spill(failedValue),true);lost=true;failed.pollRam();assert.equal(failed.readback,null);assert.equal(failed.ramBytes,0);lost=false;
ready=false;assert.equal(failed.spill(failedValue),true);failed.invalidateComp('comp');assert.equal(failed.readback,null);ready=true;failed.pollRam();assert.equal(failed.ramBytes,0);
ramLimit=64;const recycling=newCache(),oldFrame=fill(recycling,40);assert.equal(recycling.spill(oldFrame),true);recycling.pollRam();const oldPixels=recycling.ramEntries.get('comp:40').pixels;
const newFrame=fill(recycling,41);assert.equal(recycling.spill(newFrame),true);recycling.pollRam();assert.equal(recycling.ramBytes,64);assert.equal(recycling.ramEntries.get('comp:41').pixels,oldPixels);
hybrid.destroy();reuse.destroy();failed.destroy();recycling.destroy();assert.equal(glSyncs.size,0);assert.equal(buffers.size,0);assert.equal(liveTextures.size,0);
const texturePoolNode=find(mt,node=>node.type==='ClassExpression'&&node.body.body.some(method=>method.key.name==='acquire'));
const texturePoolContext=vm.createContext({gl:fakeGl});
const texturePool=vm.runInContext(fn(mt,model,'i9')+'\nnew ('+model.slice(texturePoolNode.start,texturePoolNode.end)+')(gl);',texturePoolContext);
texturePool.setSize(4,4);const checkStatus=fakeGl.checkFramebufferStatus;fakeGl.checkFramebufferStatus=()=>0;
assert.throws(()=>texturePool.acquire(),error=>error.code==='ANIMOIA_GPU_ALLOCATION');assert.equal(liveTextures.size,0);assert.equal(framebuffers.size,0);fakeGl.checkFramebufferStatus=checkStatus;
texturePool.acquire();texturePool.destroy();assert.equal(liveTextures.size,0);assert.equal(framebuffers.size,0);
// GPU allocation failures lower preview resolution even when quality adaptation is disabled.
const controllerNode=et.body.body.find(node=>node.type==='ClassDeclaration'&&node.id.name==='ModPlaybackController');
const controllerContext=vm.createContext({performance:{now:()=>clock},globalThis:{AnimoiaPlayback:{get:()=>({adaptive:false,restoreQuality:true}),profile:()=>({maxScale:1,minScale:.125}),lowMemory:()=>false}}});
const controller=vm.runInContext(editor.slice(controllerNode.start,controllerNode.end)+';new ModPlaybackController();',controllerContext);
controller.reduceForMemory(1);assert.equal(controller.resolution(1,true),.5);assert.equal(controller.resolution(1,false),.5);clock+=30001;assert.equal(controller.resolution(1,false),1);
const budgetMethod=find(mt,node=>node.type==='ObjectMethod'&&node.key.name==='ramCacheBudget');
const budgetContext=vm.createContext({core:{lowMemory:()=>false},prefs:{cacheMB:384},ram:8,MiB:1048576,memory:{freeBytes:2*1073741824}});
const ramBudget=vm.runInContext('({'+model.slice(budgetMethod.start,budgetMethod.end)+'}).ramCacheBudget',budgetContext);assert.equal(ramBudget(),256*1048576);budgetContext.memory.freeBytes=512*1048576;assert.equal(ramBudget(),64*1048576);budgetContext.core.lowMemory=()=>true;assert.equal(ramBudget(),0);
// Track context ignores the current clip selection and leaves clip/property context handlers intact.
state=structuredClone(base);state.selectedLayerIds=['audio'];state.focusTimelineTrack=id=>{focus=id;};
editorContext.n.useEditor.getState=()=>state;editorContext.ModTimelineClipMemo='clip';editorContext.o={isLayerLockedIn:clip=>!!clip.locked};editorContext.on={Layers:'layers'};editorContext.aE='rename';editorContext.ab='lock';editorContext.a$={Trash2:'delete'};
let openedMenu=null,removedTrack=null,stopped=0;editorContext.r4={openContextMenu:(_event,items)=>{openedMenu=items;}};state.removeTimelineTrack=id=>{removedTrack=id;};
vm.runInContext(fn(et,editor,'modTrackMenuItems'),editorContext);
const trackProps={track:active(state.project).timelineTracks[0],segments:active(state.project).layers.filter(clip=>clip.modTrackId==='v'),replaceIds:new Set()};
tree=editorCall('ModTimelineTrack',trackProps);
const trackEvent=area=>({target:{closest:selector=>selector==='[data-layer-main]'?{}:area==='header'?null:{}},preventDefault(){},stopPropagation(){stopped++;}});
tree.props.onContextMenuCapture(trackEvent('header'));assert.equal(focus,'v');assert.equal(stopped,1);assert.deepEqual(state.selectedLayerIds,['audio']);assert.equal(openedMenu.some(item=>item.label==='Delete'),false);
openedMenu.find(item=>item.label==='Delete Track').onSelect();assert.equal(removedTrack,'v');openedMenu=null;
tree.props.onContextMenuCapture(trackEvent('clip'));assert.equal(openedMenu,null);tree.props.onContextMenuCapture(trackEvent('property'));assert.equal(openedMenu,null);
trackProps.track.locked=true;assert.equal(editorCall('modTrackMenuItems',trackProps.track).find(item=>item.label==='Delete Track').disabled,true);
assert.equal(fn(et,editor,'c8').includes('...modTrackMenuItems'),false);
// Execute the real track action and shared transaction/removal/selection cleanup.
let deletionState={...structuredClone(base),openCompIds:['comp'],currentTime:0,selectedEffectIds:['vfx','afx'],selectedPropertyRows:[{layerId:'video'}],selectedKeyframes:[{layerId:'video',path:'transform.position',kfId:'vk'},{layerId:'audio',path:'transform.position',kfId:'ak'}],modTimelineClipboardTarget:{compId:'comp',id:'v'},docVersion:0};
const deletionComp=active(deletionState.project);deletionComp.layers[0].modLinkGroup='pair';deletionComp.layers[1].modLinkGroup='pair';deletionComp.layers[0].effects=[{id:'vfx'}];deletionComp.layers[1].effects=[{id:'afx',params:{source:{layerId:'video'}}}];deletionComp.layers[0].transform.position.keyframes[0].id='vk';deletionComp.layers[1].transform.position.keyframes[0].id='ak';
const deletionContext=vm.createContext({structuredClone,t:()=>deletionState,e:operation=>{const draft=structuredClone(deletionState);operation(draft);deletionState=draft;},cY:active,cK:(comp,id)=>comp.layers.find(clip=>clip.id===id),c5:clip=>clip.transform.position,tc:clip=>!!clip.locked,dr(_comp,clip){clip.parentId=null;},modExtendToClips(){},dD:draft=>draft.docVersion++,dx:[],dv:[],dS:false,modFieldFrames:[],modFieldPendingHead:0,modFieldSerial:0,dF:project=>deletionContext.dx.push(structuredClone(project))});
vm.runInContext(['modTrackOf','modClipboardTracks','modEnsureTracks','modOrderTrackClips','modRemoveClipSet','modCleanTimelineAudio','dj','modCommitTimeline'].map(name=>fn(mt,model,name)).join('\n')+'\nconst removeTrack='+method('removeTimelineTrack')+';',deletionContext);
const removeTrack=id=>{deletionContext.id=id;return vm.runInContext('removeTrack(id)',deletionContext);};
const deletionBefore=structuredClone(deletionState.project);assert.equal(removeTrack('v'),true);assert.equal(deletionContext.dx.length,1);assert.equal(active(deletionState.project).timelineTracks.some(track=>track.id==='v'),false);assert.deepEqual(active(deletionState.project).layers.map(clip=>clip.id),['audio']);assert.equal(deletionState.project.assets.length,2);assert.deepEqual(deletionState.selectedLayerIds,['audio']);assert.equal(deletionState.modTimelineClipboardTarget,null);assert.equal(deletionState.selectedPropertyRows.length,0);assert.equal(deletionState.selectedKeyframes.length,1);assert.deepEqual(deletionState.selectedEffectIds,['afx']);assert.equal(active(deletionState.project).layers[0].effects[0].params.source.layerId,null);assert.equal(active(deletionState.project).layers[0].modLinkGroup,undefined);
assert.deepEqual(deletionContext.dx[0],deletionBefore);const beforeReject=JSON.stringify(deletionState);assert.equal(removeTrack('missing'),false);assert.equal(JSON.stringify(deletionState),beforeReject);assert.equal(deletionContext.dx.length,1);
active(deletionState.project).timelineTracks.find(track=>track.id==='a').locked=true;assert.equal(removeTrack('a'),false);assert.equal(deletionContext.dx.length,1);active(deletionState.project).timelineTracks.find(track=>track.id==='a').locked=false;active(deletionState.project).layers[0].locked=true;assert.equal(removeTrack('a'),false);active(deletionState.project).layers[0].locked=false;
assert.equal(removeTrack('empty'),true);assert.equal(removeTrack('a'),true);assert.equal(active(deletionState.project).timelineTracks.length,0);assert.equal(active(deletionState.project).layers.length,0);
// Preview trim equals the uncached commit planner; stable source/neighbour limits are read once per project.
const trimProject={activeCompId:'trim',assets:[],compositions:[{id:'trim',fps:30,width:1920,height:1080,duration:500,timelineTracks:[],layers:Array.from({length:2000},(_,index)=>({...clip('trim-'+index,'video','track-'+index%20,Math.floor(index/20)*4,Math.floor(index/20)*4+2),modLinkGroup:index<8?'link-'+Math.floor(index/2):undefined}))}]};
let trimState={project:trimProject,currentTime:0},sourceReads=0,neighbourReads=0,linearFinds=0;
const trimContext=vm.createContext({cY:active,cK:(comp,id)=>{linearFinds++;return comp.layers.find(clip=>clip.id===id);},tc:clip=>!!clip.locked,p2:clip=>{sourceReads++;return{start:Math.max(0,clip.inPoint-1),end:clip.outPoint+1.4};}});
const trimFunctions=['modTrackOf','modTimelineFrame','modLinkedTrimRequests','modTrimPreviewContext','modPlanTimelineTrim','modTrimLimit'].map(name=>fn(mt,model,name)).join('\n');
vm.runInContext('const modTrimPreviewContexts=new WeakMap();\n'+trimFunctions+'\nconst originalLimit=modTrimLimit;modTrimLimit=(comp,...args)=>{count(comp.layers.length);return originalLimit(comp,...args)};',Object.assign(trimContext,{count:amount=>{neighbourReads+=amount;}}));
const trimRun=(cached,edge,target)=>{trimContext.state=trimState;trimContext.requests=Array.from({length:8},(_,index)=>({id:'trim-'+index,target}));trimContext.edge=edge;return vm.runInContext('context='+(cached?'modTrimPreviewContext(state)':'undefined')+';linked=modLinkedTrimRequests(state,requests,edge,context);modPlanTimelineTrim(state,linked,edge,context)',trimContext);};
const expected=[];sourceReads=neighbourReads=linearFinds=0;
for(let index=0;index<120;index++)expected.push(JSON.stringify(trimRun(false,index%2?'in':'out',index/30-1)));
const uncachedWork={sourceReads,neighbourReads,linearFinds};sourceReads=neighbourReads=linearFinds=0;
for(let index=0;index<120;index++)assert.equal(JSON.stringify(trimRun(true,index%2?'in':'out',index/30-1)),expected[index]);
const cachedWork={sourceReads,neighbourReads,linearFinds};assert.equal(cachedWork.sourceReads,8);assert.equal(cachedWork.neighbourReads,1600);assert.equal(cachedWork.linearFinds,0);assert.equal(uncachedWork.sourceReads,960);assert.equal(uncachedWork.neighbourReads,1920000);
trimState={...trimState,currentTime:12};trimRun(true,'out',3);assert.equal(sourceReads,8);
trimState=structuredClone(trimState);active(trimState.project).layers[0].locked=true;assert.equal(JSON.stringify(trimRun(true,'out',3)),JSON.stringify(trimRun(false,'out',3)));
trimState=structuredClone(trimState);active(trimState.project).fps=60;assert.equal(JSON.stringify(trimRun(true,'in',1.21)),JSON.stringify(trimRun(false,'in',1.21)));
// One animation-frame owner combines pointer movement and actual edge scrolling.
function checkEdgePan(coalescePointer){
  let time=0,rectReads=0,panCalls=0,latestX=null;const callbacks=new Map(),listeners=new Map();let handle=0;
  const viewport={left:0,top:0},surface={isConnected:true,clientWidth:1000,clientHeight:400,scrollLeft:100,scrollTop:0,getBoundingClientRect(){rectReads++;return viewport;}};
  const panContext=vm.createContext({performance:{now:()=>time},ci:{RULER_SIZE_PX:24},requestAnimationFrame:callback=>{callbacks.set(++handle,callback);return handle;},cancelAnimationFrame:id=>callbacks.delete(id),window:{addEventListener:(type,callback)=>listeners.set(type,callback),removeEventListener:type=>listeners.delete(type)},surface,onPan:(x,_y,rect)=>{panCalls++;latestX=x;assert.equal(rect,viewport);}});
  vm.runInContext(fn(et,editor,'modStartClipEdgePan')+';owner=modStartClipEdgePan(surface,onPan,{insetLeft:200,pointerId:1,coalescePointer:'+coalescePointer+'});',panContext);
  const tick=()=>{time+=16;const pending=[...callbacks.values()];callbacks.clear();for(const callback of pending)callback(time);};
  for(let index=0;index<100;index++)panContext.owner.update(400+index,100);
  assert.equal(callbacks.size,1);tick();assert.equal(panCalls,coalescePointer?1:0);assert.equal(rectReads,1);if(coalescePointer)assert.equal(latestX,499);
  tick();assert.equal(panCalls,coalescePointer?1:0);panContext.owner.update(1100,100);
  const before=panCalls;for(let index=0;index<20;index++)tick();assert.ok(surface.scrollLeft>100);assert.ok(panCalls-before<=20);
  listeners.get('pointerup')({pointerId:1});assert.equal(callbacks.size,0);assert.equal(listeners.size,0);
}
checkEdgePan(true);checkEdgePan(false);
// Multi-selection preview batches the DOM lookup; moving existing ghosts does not search again.
let barQueries=0,labelCopies=0;const ghostListeners=new Map(),makeNode=()=>({style:{},dataset:{},children:[],appendChild(child){this.children.push(child);},replaceChildren(){this.children=[];},remove(){},querySelector(){return null;}}),planeNode=makeNode();
const bars=Array.from({length:2000},(_,index)=>({dataset:{layerId:'ghost-'+index},querySelector:()=>({cloneNode(){labelCopies++;return makeNode();}})}));
const ghostSurface={scrollLeft:0,scrollTop:0,clientWidth:1000,clientHeight:400,addEventListener(){},removeEventListener(){},querySelectorAll(){barQueries++;return bars;}};
const ghostContext=vm.createContext({a:{useRef:()=>({current:planeNode}),useLayoutEffect:effect=>effect()},r:{jsx},l_:{onEnvelopeReady:()=>()=>{}},ci:{RULER_SIZE_PX:24},document:{getElementById:()=>ghostSurface,createElement:()=>makeNode()},window:{addEventListener:(type,callback)=>ghostListeners.set(type,callback),removeEventListener(){}},ResizeObserver:class{observe(){}disconnect(){}}});
vm.runInContext(fn(et,editor,'modClipTimelinePreview')+'\n'+fn(et,editor,'ModTimelineDropPreview')+';ModTimelineDropPreview();',ghostContext);
const previewRows=Array.from({length:8},(_,index)=>({bar:bars[index],id:'ghost-'+index,name:'Clip',left:220+index*10,top:20,width:100,height:24,labelWidth:200,color:'#fff'})),paintGhosts=ghostListeners.get('animoia:timeline-drop-preview');
paintGhosts({detail:previewRows});assert.equal(barQueries,0);assert.equal(labelCopies,8);paintGhosts({detail:previewRows.map(row=>({...row,left:row.left+1}))});assert.equal(barQueries,0);paintGhosts({detail:null});paintGhosts({detail:previewRows.map(row=>({...row,bar:null,external:true}))});assert.equal(barQueries,0);
// Release validation keeps native locks, interval tolerances, linked deltas and Insert restrictions.
const moveFunctions=['ts','tp','tu','tc','modTrackOf','modTimelineFrame','modClipboardTracks','modTimelineMoveContext','modPlanTimelineMove','modLinkedMoveRequests','modInsertionRanges','modCanInsert','modLinkedDeltasValid'];
const moveApi=Function('cY',moveFunctions.map(name=>fn(mt,model,name)).join('\n')+';return {context:modTimelineMoveContext,plan:modPlanTimelineMove,link:modLinkedMoveRequests,locked:tc};')(active);
const releaseState=structuredClone(base),releaseComp=active(releaseState.project),request=id=>({id,targetIn:3});
assert.ok(moveApi.plan(releaseState,[request('video')]));
for(const mode of ['overwrite','insert']){
  releaseState.modTimelineEditMode=mode;
  releaseComp.layers.push(clip('blocker','image','v',3,5));releaseComp.layers.at(-1).locked=true;
  assert.equal(moveApi.plan(releaseState,[request('video')]),null);releaseComp.layers.pop();
  releaseComp.timelineTracks[0].locked=true;assert.equal(moveApi.plan(releaseState,[request('video')]),null);releaseComp.timelineTracks[0].locked=false;
}
releaseComp.layers[1].solo=true;
let releaseContext=moveApi.context(releaseComp);for(const item of releaseComp.layers)assert.equal(releaseContext.locked.has(item.id),moveApi.locked(item,releaseComp));
assert.equal(moveApi.plan(releaseState,[request('video')]),null);releaseComp.layers[1].solo=false;
for(const item of releaseComp.layers)item.modLinkGroup='release-link';
assert.equal(moveApi.link(releaseState,[request('video'),{id:'audio',targetIn:4}]),null);
assert.equal(moveApi.link(releaseState,[request('video')]).length,2);
releaseComp.layers.push(clip('linked-follower','image','v',4,6),clip('outside-link','audio','a',4,6));
releaseComp.layers.at(-2).modLinkGroup=releaseComp.layers.at(-1).modLinkGroup='followers';
assert.equal(moveApi.plan(releaseState,[request('video')]),null);
releaseState.modTimelineEditMode='overwrite';assert.ok(moveApi.plan(releaseState,[request('video')]));
releaseComp.layers=Array.from({length:1000},(_,index)=>clip('release-'+index,'image','v',index*3,index*3+1));
const releaseRequests=releaseComp.layers.map(item=>({id:item.id,targetIn:item.inPoint+.5}));
assert.equal(moveApi.plan(releaseState,releaseRequests).edits.length,1000);
assert.equal(moveApi.plan(releaseState,[releaseRequests[0],releaseRequests[0]]),null);
assert.equal(moveApi.plan(releaseState,[releaseRequests[0],{id:'release-1',targetIn:.5}]),null);
releaseComp.fps=1e10;releaseComp.layers=[clip('tiny-a','image','v',0,1e-10),clip('tiny-b','image','v',0,1e-10)];
assert.ok(moveApi.plan(releaseState,[{id:'tiny-a',targetIn:0},{id:'tiny-b',targetIn:0}]));
// Multiple cuts must retain split order, source offsets, fades and surviving references.
function makeOverwriteApi(source,tree){
  const names=['cK','dc','du','p0','p1','modClipPlaybackRate','modAdvanceClipSource','modTrackOf','modCloneClip','modSplitAudioEdges','modSetClipStart','modRemoveClipSet','modOverwriteClips'];
  return Function('let serial=0;function at(prefix){return prefix+"-"+(++serial)}\n'+names.map(name=>fn(tree,source,name)).join('\n')+';return modOverwriteClips;')();
}
const overwriteComp={layers:[clip('victim','video','v',0,20),clip('untouched','image','other',0,20)],timelineTracks:[]};
Object.assign(overwriteComp.layers[0],{modAudioFades:{in:.5,out:1.5},modAudioCrossfade:{rightId:'untouched',duration:1},modLinkGroup:'split-group'});
overwriteComp.layers[0].props.video={startTime:5,modPlayback:{rate:2}};
const cuts=[[8,10],[2,4],[14,16]].map(([start,end],index)=>clip('cut-'+index,'image','v',start,end));
overwriteComp.layers.push(...cuts);
const overwriteBefore=structuredClone(overwriteComp);
makeOverwriteApi(model,mt)({project:{}},overwriteComp,cuts);
const remains=overwriteComp.layers.filter(item=>item.modTrackId==='v'&&!item.id.startsWith('cut-'));
assert.deepEqual(remains.map(item=>[item.inPoint,item.outPoint,item.props.video.startTime]),[[0,2,5],[4,8,13],[10,14,25],[16,20,37]]);
assert.equal(remains[0].modAudioFades.in,.5);assert.equal(remains.at(-1).modAudioFades.out,1.5);assert.equal(remains.at(-1).modAudioCrossfade.rightId,'untouched');
assert.equal(overwriteComp.layers.find(item=>item.id==='untouched').outPoint,20);
const {produce}=require(path.join(root,'runtime/resources/app/node_modules/immer'));
const overwriteDraft=produce({project:{},comp:overwriteBefore},draft=>makeOverwriteApi(model,mt)(draft,draft.comp,draft.comp.layers.filter(item=>item.id.startsWith('cut-'))));
assert.deepEqual(overwriteDraft.comp,overwriteComp);assert.equal(overwriteBefore.layers[0].outPoint,20);
// Magnetic snapping keeps its 14 px radius, target/tie order and live transport targets.
const snapState={currentTime:3.2,project:{activeCompId:'snap',compositions:[{id:'snap',duration:120,fps:30}]}},roundFrame=(time,fps)=>Math.round(time*fps)/fps;
const snapApi=Function('n','eC',fn(et,editor,'modSnapTimelineDrag')+';return modSnapTimelineDrag;')({useEditor:{getState:()=>snapState},getActiveComp:active},{snapToFrame:roundFrame});
function snapReference(drag,group,raw,scale,fps,values){
  const anchor=drag.mode==='trim-out'?drag.outPoint:drag.inPoint;
  let visual=raw,time=null,distance=14/Math.max(.001,scale),best=null;
  if(drag.mode!=='move'&&Math.abs(raw)>=distance)drag.snapDeparted=true;
  const departing=drag.mode!=='move'&&!drag.snapDeparted;
  if(!drag.shift)for(const edge of drag.mode==='move'?group.flatMap(clip=>[clip.inPoint,clip.outPoint]):group.map(clip=>drag.mode==='trim-in'?clip.inPoint:clip.outPoint)){
    const consider=target=>{if(departing&&target===roundFrame(edge,fps))return;const error=Math.abs(target-(edge+raw));if(error<distance){distance=error;best={edge,target}}};
    // The binary search checks the upper neighbour first on an equal-distance tie.
    for(let index=values.length-1;index>=0;index--)consider(values[index]);
    consider(roundFrame(snapState.currentTime,fps));consider(roundFrame(active(snapState.project).duration,fps));
  }
  if(best){visual=best.target-best.edge;time=best.target}
  return {delta:roundFrame(anchor+visual,fps)-anchor,visualDelta:time===null?raw:roundFrame(anchor+visual,fps)-anchor,time};
}
let snapSeed=983;const snapRandom=limit=>{snapSeed=(Math.imul(snapSeed,1664525)+1013904223)>>>0;return snapSeed%limit};
for(let trial=0;trial<3000;trial++){
  const fps=[24,25,30,60,120][snapRandom(5)],mode=['move','trim-in','trim-out'][snapRandom(3)],members=Array.from({length:1+snapRandom(8)},(_,index)=>({inPoint:(index%3)*2,outPoint:(index%3)*2+1})),
    drag={mode,inPoint:members[0].inPoint,outPoint:members[0].outPoint,shift:trial%11===0},referenceDrag={...drag},cache={sorted:[...new Set(Array.from({length:32},()=>roundFrame(snapRandom(1800)/fps,fps)))].sort((a,b)=>a-b)},scale=[.1,10,60,300,2000][snapRandom(5)];
  for(let update=0;update<4;update++){
    snapState.currentTime=snapRandom(600)/fps;const raw=(snapRandom(1200)-600)/fps;
    assert.deepEqual(snapApi(drag,members,raw,scale,fps,cache),snapReference(referenceDrag,members,raw,scale,fps,cache.sorted),JSON.stringify({trial,update,drag,members,raw,scale,fps,cursor:snapState.currentTime,targets:cache.sorted}));
  }
}
// Initial trim alignment is not a dead zone, including time zero and live targets.
for(const mode of ['trim-in','trim-out']){
  const member={inPoint:0,outPoint:6},edge=mode==='trim-in'?0:6,drag={mode,...member};
  snapState.currentTime=edge;active(snapState.project).duration=edge;
  const call=raw=>snapApi(drag,[member],raw,60,30,{sorted:[0,6]});
  assert.equal(call(.1).time,null);assert.ok(Math.abs(call(.1).delta-.1)<1e-9);
  call(.3);assert.equal(drag.snapDeparted,true);assert.equal(call(.1).time,edge);
  const shifted={mode,...member,shift:true};snapApi(shifted,[member],.3,60,30,{sorted:[edge]});shifted.shift=false;
  assert.equal(snapApi(shifted,[member],.1,60,30,{sorted:[edge]}).time,edge);
}
snapState.currentTime=80;active(snapState.project).duration=120;
const adjacent={mode:'trim-out',inPoint:0,outPoint:6};
assert.equal(snapApi(adjacent,[adjacent],-.01,60,30,{sorted:[6,6.1]}).time,6.1);
// Trim reads only the affected track's geometry; moving still resolves every destination.
let snapRowReads=0,snapMainReads=0;
const snapComp={id:'cache',fps:30,layers:Array.from({length:2000},(_,index)=>clip('cache-'+index,'image','lane-'+index%500,Math.floor(index/500)*3,Math.floor(index/500)*3+1)),timelineTracks:Array.from({length:500},(_,index)=>({id:'lane-'+index}))},snapCacheState={project:{activeCompId:'cache',compositions:[snapComp]},expandedLayerIds:[],revealFilters:{}},
  snapRows=snapComp.timelineTracks.map((track,index)=>({dataset:{modTrack:track.id},getBoundingClientRect(){snapRowReads++;return{top:24+index*28,bottom:52+index*28}},querySelector:()=>({getBoundingClientRect(){snapMainReads++;return{height:28}}})})),
  snapBars=snapComp.layers.map(item=>({dataset:{layerId:item.id},style:{backgroundColor:'#abc'},setAttribute(){}})),snapNode={firstElementChild:{getBoundingClientRect:()=>({top:0})},querySelector:selector=>selector.startsWith('[data-mod-track')?snapRows.find(row=>selector.includes('"'+row.dataset.modTrack+'"')):snapBars.find(bar=>selector.includes('"'+bar.dataset.layerId+'"')),querySelectorAll:selector=>selector==='[data-mod-track]'?snapRows:snapBars};
const cacheApi=Function('n','document','globalThis','eC','CSS','modTimelineIndex',fn(et,editor,'modTimelineGroups')+'\n'+fn(et,editor,'modGetTimelineDragCache')+';return modGetTimelineDragCache;')({getActiveComp:active,useEditor:{getState:()=>snapCacheState}},{getElementById:()=>snapNode},{AnimoiaMod:{get:()=>28}},{snapToFrame:roundFrame},{escape:id=>id},items=>new Map(items.map(item=>[item.id,item])));
const snapMember=[{id:'cache-0',inPoint:0,outPoint:1}],trimDrag={mode:'trim-out'};
const firstSnapCache=cacheApi(trimDrag,snapMember,'cache-0');assert.equal(snapRowReads,1);assert.equal(snapMainReads,1);
assert.equal(cacheApi(trimDrag,snapMember,'cache-0'),firstSnapCache);assert.equal(snapRowReads,1);
snapComp.fps=60;assert.notEqual(cacheApi(trimDrag,snapMember,'cache-0'),firstSnapCache);assert.equal(snapRowReads,2);
snapRowReads=snapMainReads=0;cacheApi({mode:'move'},snapMember,'cache-0');assert.equal(snapRowReads,500);assert.equal(snapMainReads,500);
// Holding a snap reuses the trim plan before allocating another request list.
let trimMaps=0,trimPlans=0,trimShows=0;
const heldGroup=new Proxy(snapMember,{get(target,key){if(key==='map')return callback=>{trimMaps++;return target.map(callback)};return Reflect.get(target,key)}}),heldCache={},heldDrag={mode:'trim-out'};
const heldTrim=Function('n','modShowTimelinePlan',fn(et,editor,'modPreviewClipTrim')+';return modPreviewClipTrim;')({useEditor:{getState:()=>({previewTrimLayers:()=>{trimPlans++;return[]}})}},()=>{trimShows++});
for(let update=0;update<600;update++)heldTrim(heldDrag,heldGroup,2,60,200,10,heldCache);
assert.equal(trimMaps,1);assert.equal(trimPlans,1);assert.equal(trimShows,1);heldDrag.trimSignature=undefined;heldTrim(heldDrag,heldGroup,2,60,200,10,heldCache);assert.equal(trimPlans,2);
// The snap guide updates its transform directly, with no React state writes.
const snapGuideNode={style:{},dataset:{}},guideListeners=new Map();let guideCleanup;
const guideApi=Function('a','r','window','globalThis',fn(et,editor,'ModTimelineSnapGuide')+';return ModTimelineSnapGuide;')({useRef:()=>({current:snapGuideNode}),useLayoutEffect:effect=>{guideCleanup=effect()}},{jsx},{addEventListener:(name,callback)=>guideListeners.set(name,callback),removeEventListener:name=>guideListeners.delete(name)},{__animoiaTimelineSnap:null});
guideApi({pxPerSec:60,labelWidth:200,trackPad:10});const snapChanged=guideListeners.get('animoia:timeline-snap');
for(let time=0;time<120;time++)snapChanged({detail:time/30});assert.equal(snapGuideNode.style.transform,'translate3d(448px,0,0)');assert.equal(snapGuideNode.style.display,'block');
snapChanged({detail:null});assert.equal(snapGuideNode.style.display,'none');assert.equal(snapGuideNode.dataset.timelineSnapGuide,undefined);guideCleanup();assert.equal(guideListeners.size,0);
// Imported files become real clips in one transaction, with native overwrite/insert guards.
let mediaState=structuredClone(base),mediaCommits=0;
active(mediaState.project).layers=[];active(mediaState.project).timelineTracks=[];mediaState.project.assets=[];
const mediaContext=vm.createContext({Set,Map,Math,Number,e(){},at:prefix=>prefix+'-'+(++serial),t:()=>mediaState,cY:active,ts:()=>false,tc:moveApi.locked,
  ap:(...args)=>structuredClone(durationCall('ap',...args)),cJ:(name,names)=>names.includes(name)?name+' copy':name,
  modOverwriteClips:makeOverwriteApi(model,mt),modCommitTimeline(_get,_set,operation){const draft=structuredClone(mediaState),result=operation(draft,active(draft.project));mediaState=draft;mediaCommits++;return result;}});
vm.runInContext(['modTrackOf','modClipboardTracks','modInsertionRanges','modLinkedDeltasValid','modCanInsert','modInsertSpace','modTrackReorderPlan','cV','dh','dy'].map(name=>fn(mt,model,name)).join('\n')+'\nconst importMedia='+method('insertMediaLayers')+';this.importMedia=importMedia;',mediaContext);
const mediaAssets=[{id:'new-audio',name:'Take',type:'audio',duration:2.21,objectUrl:'blob:audio'},{id:'new-image',name:'Still',type:'image',width:100,height:200,objectUrl:'blob:image'}],mediaTarget={projectId:mediaState.project.id,compId:'comp',time:2};
const mediaIds=mediaContext.importMedia(mediaAssets,mediaTarget);assert.equal(mediaIds.length,2);assert.equal(mediaCommits,1);assert.equal(active(mediaState.project).timelineTracks.length,2);assert.equal(mediaState.project.assets.length,2);
const newAudio=active(mediaState.project).layers.find(clip=>clip.props.type==='audio');assert.equal(newAudio.inPoint,2);assert.ok(Math.abs(newAudio.outPoint-4.2)<1e-8);assert.equal(mediaState.isPlaying,true);
const audioTrack=newAudio.modTrackId,mediaSnapshot=JSON.stringify(mediaState);
assert.equal(mediaContext.importMedia([mediaAssets[1]],{...mediaTarget,trackId:audioTrack}),false);assert.equal(JSON.stringify(mediaState),mediaSnapshot);
active(mediaState.project).timelineTracks[0].locked=true;const lockedMedia=JSON.stringify(mediaState);
assert.equal(mediaContext.importMedia([mediaAssets[0]],{...mediaTarget,trackId:audioTrack}),false);assert.equal(JSON.stringify(mediaState),lockedMedia);active(mediaState.project).timelineTracks[0].locked=false;
assert.equal(mediaContext.importMedia(mediaAssets,{...mediaTarget,projectId:'stale'}),false);assert.equal(mediaContext.importMedia([{...mediaAssets[0],duration:NaN}],mediaTarget),false);
mediaState.modTimelineEditMode='insert';const beforeInsert=mediaCommits;
assert.ok(mediaContext.importMedia([mediaAssets[0]],{...mediaTarget,time:0,trackId:audioTrack}));assert.equal(mediaCommits,beforeInsert+1);assert.equal(mediaState.project.assets.length,2);assert.ok(Math.abs(active(mediaState.project).layers.find(clip=>clip.id===newAudio.id).inPoint-4.2)<1e-8);
mediaState.modTimelineEditMode='overwrite';assert.ok(mediaContext.importMedia([mediaAssets[0]],{...mediaTarget,time:0,trackId:audioTrack}));assert.equal(mediaState.project.assets.length,2);
mediaContext.modCommitTimeline=(_get,_set,operation)=>{let result;mediaState=produce(mediaState,draft=>{result=operation(draft,active(draft.project))});return result;};
const committedIds=mediaContext.importMedia([mediaAssets[0]],{...mediaTarget,time:10,trackId:audioTrack});assert.equal(committedIds.length,1);assert.equal(typeof committedIds[0],'string');
const headerIds=mediaContext.importMedia([{...mediaAssets[1],id:'header-1'},{...mediaAssets[1],id:'header-2'}],{...mediaTarget,time:0,separateTracks:true,index:0});
assert.equal(headerIds.length,2);assert.deepEqual([...active(mediaState.project).timelineTracks.slice(0,2)].map(track=>track.id),[...headerIds].map(id=>active(mediaState.project).layers.find(clip=>clip.id===id).modTrackId));
// Guide feedback follows the constrained plan, and unsnapped motion skips the edge scan.
const clipBody=et.body.body.find(node=>node.type==='FunctionDeclaration'&&node.id.name==='c8'),clipUpdate=find(clipBody,node=>node.type==='VariableDeclarator'&&node.id.name==='eR').init.arguments[0];
for(const name of ['e$','ez']){
  const callback=find(clipBody,node=>node.type==='VariableDeclarator'&&node.id.name===name).init.arguments[0];
  assert.ok(!editor.slice(callback.start,callback.end).includes('document.body.style.cursor'),'Clip gestures must not invalidate inherited cursor styles across the app');
}
const clipSnapDrag={mode:'trim-out',inPoint:0,outPoint:2,group:[],startX:0,startScrollLeft:0},clipSnapRef={current:clipSnapDrag};let clipSnapResult={delta:1,visualDelta:1,time:3},clipSnapShown,clipSnapEnd=3;
const clipSnapUpdate=Function('D','e','zoomRef','j','s','l','modGetTimelineDragCache','modSnapTimelineDrag','modPreviewClipMove','modPreviewClipTrim','modTimelineSnap','return ('+editor.slice(clipUpdate.start,clipUpdate.end)+');')(
  clipSnapRef,{id:'edge'},{current:60},30,200,10,()=>({node:{scrollLeft:0}}),()=>clipSnapResult,
  drag=>{drag.pending=[{targetIn:1}]},drag=>{drag.pendingTrim=[{inPoint:0,outPoint:clipSnapEnd}];drag.trimEdge='out'},time=>{clipSnapShown=time});
clipSnapUpdate(10);assert.equal(clipSnapShown,3);clipSnapEnd=2.5;clipSnapUpdate(10);assert.equal(clipSnapShown,null);
clipSnapDrag.mode='move';clipSnapUpdate(10);assert.equal(clipSnapShown,3);clipSnapResult={...clipSnapResult,time:2};clipSnapUpdate(10);assert.equal(clipSnapShown,null);
clipSnapResult={...clipSnapResult,time:null};clipSnapDrag.mode='trim-out';Object.defineProperty(clipSnapDrag,'pendingTrim',{configurable:true,get(){throw Error('Unsnapped motion scanned plan edges')},set(){}});clipSnapUpdate(10);assert.equal(clipSnapShown,null);
console.log(JSON.stringify({checks:'passed',trimPreviewWork:{clips:2000,updates:120,uncached:uncachedWork,cached:cachedWork},snap:{oracleComparisons:12000,trimGeometryReads:{tracks:500,affected:1},heldTrimRequestLists:{updates:600,lists:1},guide:'direct transform; no React state; constrained edge feedback'},drag:'one RAF for pointer and edge pan; batched ghost lookup; indexed release validation and commit',limits:'No Electron/GPU/FPS benchmark.'}));
