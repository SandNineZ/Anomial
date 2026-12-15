// Requested verification of Ctrl+Y and the shared history path.
// Real shortcut factory, editor handler and native history methods, with inert
// browser/store adapters. Does not launch Electron or execute every edit command.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),parser=require(path.join(root,'runtime/resources/app/node_modules/@babel/parser'));
const read=relative=>fs.readFileSync(path.join(root,relative),'utf8');
const shortcutSource=read('src/modules/2g4d3tj25w7nv/module-55836_30488--isMac-MAX_SHORTCUTS_PER_ACTION.js');
const editorSource=read('src/modules/2mb3uhak2l-1d/module-76535--Editor.js');
const modelSource=read('src/modules/373tl56ksg-q9/module-62749_64453_78502--beginHistoryGesture-decomposeSpaceMatr.js');
const editorTree=parser.parseExpression(editorSource),modelTree=parser.parseExpression(modelSource),checks=[];
const normalize=value=>JSON.parse(JSON.stringify(value));
function check(name,run){try{run();checks.push({name,passed:true})}catch(error){checks.push({name,passed:false,message:error.message})}}
function shortcuts(bindings={},migrated=false){
  const exports={},items=new Map([
    ['animoia-shortcuts-v3',JSON.stringify(bindings)],['animoia:timeline-shortcuts-v4','1'],['animoia:frame-arrows-v1','1'],
    ...(migrated?[['animoia:redo-shortcuts-v1','1']]:[])
  ]);
  const localStorage={getItem:key=>items.get(key)??null,setItem:(key,value)=>items.set(key,String(value)),removeItem:key=>items.delete(key)};
  vm.runInNewContext('('+shortcutSource+')',{localStorage,animoia:{platform:'win32'}})({i:id=>{assert.equal(id,35356);return{}},s:list=>{for(let i=0;i<list.length;i+=3)exports[list[i]]=list[i+2]}});
  return{api:exports,items};
}
const event=(code,extra={})=>({code,key:code.startsWith('Key')?code.slice(3).toLowerCase():code,ctrlKey:true,metaKey:false,altKey:false,shiftKey:false,defaultPrevented:false,preventDefault(){this.defaultPrevented=true},target:{closest:()=>null},...extra});
check('Ctrl+Y matches the default Redo action',()=>assert(shortcuts().api.matchesShortcut(event('KeyY'),'edit.redo')));
check('Ctrl+Shift+Z remains an alternate Redo binding',()=>assert(shortcuts().api.matchesShortcut(event('KeyZ',{shiftKey:true}),'edit.redo')));
check('Ctrl+Z remains Undo',()=>assert(shortcuts().api.matchesShortcut(event('KeyZ'),'edit.undo')));
check('Plain Y still selects the anchor tool, without triggering Redo',()=>{const{api}=shortcuts();const key=event('KeyY',{ctrlKey:false});assert(api.matchesShortcut(key,'tools.anchor'));assert(!api.matchesShortcut(key,'edit.redo'))});
check('Ctrl+Alt+Y does not accidentally match Redo',()=>assert(!shortcuts().api.matchesShortcut(event('KeyY',{altKey:true}),'edit.redo')));
check('Old saved Shift+Z binding receives Ctrl+Y',()=>{const{api}=shortcuts({'edit.redo':['Mod+Shift+KeyZ']});assert.deepEqual(normalize(api.getShortcuts('edit.redo')),['Mod+KeyY','Mod+Shift+KeyZ'])});
check('Existing custom redo binding survives migration',()=>{const{api}=shortcuts({'edit.redo':['F4']});assert.deepEqual(normalize(api.getShortcuts('edit.redo')),['Mod+KeyY','F4','Mod+Shift+KeyZ'])});
check('A conflicting old Ctrl+Y assignment is released, preserving alternatives',()=>{const{api}=shortcuts({'file.save':['Mod+KeyY','F6']});assert.deepEqual(normalize(api.getShortcuts('file.save')),['F6']);assert(!api.findShortcutConflict('edit.redo','Mod+KeyY'))});
check('Single conflicting assignment restores that command default',()=>assert.deepEqual(normalize(shortcuts({'file.save':['Mod+KeyY']}).api.getShortcuts('file.save')),['Mod+KeyS']));
check('Later user customization is not overwritten on every launch',()=>assert.deepEqual(normalize(shortcuts({'edit.redo':['F4']},true).api.getShortcuts('edit.redo')),['F4']));
check('Resetting Redo restores both shortcuts and Ctrl+Y menu label',()=>{const{api}=shortcuts({'edit.redo':['F4']},true);api.resetShortcut('edit.redo');assert.equal(api.shortcutLabel('edit.redo'),'Ctrl+Y');assert(api.matchesShortcut(event('KeyZ',{shiftKey:true}),'edit.redo'))});
const handler=editorTree.body.body.find(node=>node.type==='FunctionDeclaration'&&node.id.name==='modRunHistoryShortcut');
assert(handler);
function handlerFixture(){
  const calls=[],state={isPlaying:true,redo:()=>calls.push('redo'),undo:()=>calls.push('undo')};
  const handle=vm.runInNewContext('('+editorSource.slice(handler.start,handler.end)+')',{rs:shortcuts().api,n:{useEditor:{getState:()=>state}},requestAnimationFrame:fn=>fn(),document:{querySelector:()=>null}});
  return{handle,calls};
}
check('Project Redo is dispatched during playback',()=>{const{handle,calls}=handlerFixture(),key=event('KeyY');assert(handle(key));assert(key.defaultPrevented);assert.deepEqual(calls,['redo'])});
check('Project Undo is dispatched during playback',()=>{const{handle,calls}=handlerFixture();assert(handle(event('KeyZ')));assert.deepEqual(calls,['undo'])});
check('Draft input text keeps its native browser history',()=>{const{handle,calls}=handlerFixture(),key=event('KeyY',{target:{closest:()=>({matches:()=>false})}});assert(!handle(key));assert(!key.defaultPrevented);assert.deepEqual(calls,[])});
check('Canvas text uses project history',()=>{const{handle,calls}=handlerFixture();assert(handle(event('KeyY',{target:{closest:()=>({matches:()=>true})}})));assert.deepEqual(calls,['redo'])});
check('Composition/IME and already handled keys are ignored',()=>{const{handle,calls}=handlerFixture();assert(!handle(event('KeyY',{isComposing:true})));assert(!handle(event('KeyY',{defaultPrevented:true})));assert.deepEqual(calls,[])});
check('Main editor and expanded EQ are wired to the shared handler (static)',()=>{assert(editorSource.includes('if (modRunHistoryShortcut(e)) return;'));const eq=editorTree.body.body.find(node=>node.type==='FunctionDeclaration'&&node.id.name==='ModAudioEqDialog');assert(editorSource.slice(eq.start,eq.end).includes('if(modRunHistoryShortcut(event))return;'))});
function findNode(node,predicate){if(!node||typeof node!=='object')return null;if(predicate(node))return node;for(const value of Object.values(node)){if(Array.isArray(value)){for(const child of value){const result=findNode(child,predicate);if(result)return result}}else if(value&&typeof value==='object'){const result=findNode(value,predicate);if(result)return result}}return null}
const functionSource=name=>{const node=modelTree.body.body.find(node=>node.type==='FunctionDeclaration'&&node.id.name===name);assert(node,name);return modelSource.slice(node.start,node.end)};
const methodSource=name=>{const node=findNode(modelTree,node=>node.type==='ObjectProperty'&&node.key?.name===name&&node.value?.type==='ArrowFunctionExpression');assert(node,name);return modelSource.slice(node.value.start,node.value.end)};
function historyFixture(){
  const state={project:{activeCompId:'c',assets:[],compositions:[{id:'c',duration:10,timelineTracks:[{id:'track',name:'Audio 1'}],layers:[{id:'clip',modTrackId:'track',inPoint:0,outPoint:10,transform:{position:{value:{x:0,y:0},keyframes:[]}},props:{type:'audio',audio:{startTime:0,playbackSpeed:{value:100,keyframes:[]},modPlayback:{mode:'stretch',quality:'high'}}},effects:[]}]}]},workAreas:{c:{start:0,end:10}},modPropertyCursors:{field:{serial:1}},modPropertyHistoryHead:2};
  const scope={state,modRememberPropertyFrame(){},modCaptureHistoryContext:()=>null,modRestoreHistoryContext(){},dj(){},dX(){},d_(){},dD(){}};
  const code=`let dx=[],dv=[],db=false,dS=false,dP=0,dE=null;const t=()=>state,e=recipe=>recipe(state),dJ={getState:t};${['dR','dF','dM','dA','dw','modEnsureMaskTransforms'].map(functionSource).join('\n')}const undo=${methodSource('undo')},redo=${methodSource('redo')};({state,undo,redo,edit:mutate=>{dF(state.project);mutate(state)},gesture:dw})`;
  return vm.runInNewContext(code,scope);
}
check('Native history restores custom and standard document data, work areas and field cursors',()=>{
  const h=historyFixture(),before=normalize(h.state);
  h.edit(state=>{const comp=state.project.compositions[0],clip=comp.layers[0];clip.transform.position.value.x=45;clip.props.audio.playbackSpeed={value:150,animationEnabled:true,keyframes:[{id:'k',time:2,value:200,easing:'bezier'}]};clip.props.audio.modPlayback.sourceSpan=10;clip.modAudioFades={in:.4,out:.8};clip.effects.push({id:'eq',effectId:'audio-parametric-eq',params:{gain:{value:3,keyframes:[]}}});clip.outPoint=6;comp.duration=6;comp.timelineTracks[0].name='Music';state.workAreas.c.end=6;state.modPropertyCursors.field.serial=3;state.modPropertyHistoryHead=4});
  const after=normalize(h.state);h.undo();assert.deepEqual(normalize(h.state),before);h.redo();assert.deepEqual(normalize(h.state),after);
});
check('Grouped gesture is one undo/redo step',()=>{const h=historyFixture();h.gesture(()=>{h.edit(state=>state.project.compositions[0].duration=8);h.edit(state=>state.project.compositions[0].duration=6)});h.undo();assert.equal(h.state.project.compositions[0].duration,10);h.redo();assert.equal(h.state.project.compositions[0].duration,6)});
check('New edit after Undo clears the previous redo branch',()=>{const h=historyFixture();h.edit(state=>state.project.compositions[0].duration=6);h.undo();h.edit(state=>state.project.compositions[0].duration=8);h.redo();assert.equal(h.state.project.compositions[0].duration,8)});
check('Redo with an empty stack is harmless',()=>{const h=historyFixture(),before=normalize(h.state);h.redo();assert.deepEqual(normalize(h.state),before)});
console.log(JSON.stringify({passed:checks.filter(check=>check.passed).length,total:checks.length,scope:'Isolated real shortcut/history functions; not Electron end-to-end or all editing commands',checks},null,2));
if(checks.some(check=>!check.passed))process.exitCode=1;
