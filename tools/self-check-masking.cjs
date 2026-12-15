const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),parser=require(path.join(root,'runtime/resources/app/node_modules/@babel/parser'));
const editor=fs.readFileSync(path.join(root,'src/modules/2mb3uhak2l-1d/module-76535--Editor.js'),'utf8'),model=fs.readFileSync(path.join(root,'src/modules/373tl56ksg-q9/module-62749_64453_78502--beginHistoryGesture-decomposeSpaceMatr.js'),'utf8');
const et=parser.parseExpression(editor),mt=parser.parseExpression(model);
function fn(tree,source,name){const node=tree.body.body.find(node=>node.type==='FunctionDeclaration'&&node.id.name===name);assert.ok(node,name);return source.slice(node.start,node.end);}
function find(node,test){if(!node||typeof node!=='object')return null;if(test(node))return node;for(const value of Object.values(node)){if(Array.isArray(value)){for(const child of value){const result=find(child,test);if(result)return result;}}else{const result=find(value,test);if(result)return result;}}return null;}
function method(name){const node=find(mt,node=>node.type==='ObjectProperty'&&node.key?.name===name&&node.value?.type==='ArrowFunctionExpression');assert.ok(node,name);return model.slice(node.value.start,node.value.end);}
const context=vm.createContext({structuredClone,console});
const names=['modMaskMagicWand','modMaskShape','modMaskContours','modMaskCanClose','modMaskMap','modMaskD','modMaskPaintDrag','modMaskNormalize','modMaskDenormalize','modMaskSplit','modMaskRefineSelection','modMaskObjectSelect','modMaskSegmentationWorker','modResumeMaskContour'];
vm.runInContext(names.map(name=>fn(et,editor,name)).join('\n')+'\n'+fn(mt,model,'modIsMaskPresetPath'),context);
vm.runInContext(['tw','t_','nP','nM','nA','sB','modClosedMaskPath','modMaskTransformMatrix','modMaskLinePath','cB','cD','u3','modEnsureMaskTransforms'].map(name=>fn(mt,model,name)).join('\n')+'\nconst h={contours:tw,withContours:t_};',context);
const call=(name,...args)=>{context.args=args;return vm.runInContext(name+'(...args)',context);};
for(const kind of ['rectangle','ellipse','line','doubleLine','heart','star','polygon']){
  const shape=call('modMaskShape',kind);assert.ok(call('modIsMaskPresetPath',shape));assert.match(call('modMaskD',shape),/^M.+Z$/);assert.ok(shape.vertices.every(v=>[v.p.x,v.p.y,v.in.x,v.in.y,v.out.x,v.out.y].every(Number.isFinite)));
}
assert.equal(call('modMaskShape','heart').vertices.length,8);
for(const kind of ['heart','star','polygon','doubleLine'])for(const size of [{width:1920,height:1080},{width:640,height:1600}]){
  const square=call('modMaskShape',kind),fitted=call('modMaskShape',kind,size),side=Math.min(size.width,size.height);
  fitted.vertices.forEach((v,i)=>{for(const axis of ['x','y']){const dimension=axis==='x'?size.width:size.height;assert.ok(Math.abs((v.p[axis]-.5)*dimension-(square.vertices[i].p[axis]-.5)*side)<1e-10);for(const handle of ['in','out'])assert.ok(Math.abs(v[handle][axis]*dimension-square.vertices[i][handle][axis]*side)<1e-10);}});
}
const singleLine=call('modMaskShape','line'),doubleLine=call('modMaskShape','doubleLine');
assert.equal(Math.min(...singleLine.vertices.map(v=>v.p.x)),.5);assert.equal(Math.max(...singleLine.vertices.map(v=>v.p.x)),1);assert.equal(Math.min(...doubleLine.vertices.map(v=>v.p.x)),.05);assert.equal(Math.max(...doubleLine.vertices.map(v=>v.p.x)),.95);
for(const line of [singleLine,doubleLine]){assert.equal(Math.min(...line.vertices.map(v=>v.p.y)),0);assert.equal(Math.max(...line.vertices.map(v=>v.p.y)),1);}
const complex=call('modMaskShape','ellipse');complex.subpaths=[call('modMaskShape','rectangle')];
const bounds={x:-500,y:100,width:1920,height:1080};
const restored=call('modMaskNormalize',call('modMaskDenormalize',complex,bounds),bounds);
const normalized=JSON.parse(JSON.stringify(restored)),original=JSON.parse(JSON.stringify(complex));
for(let c=0;c<2;c++)for(let i=0;i<4;i++)for(const key of ['p','in','out'])for(const axis of ['x','y'])assert.ok(Math.abs([normalized,...normalized.subpaths][c].vertices[i][key][axis]-[original,...original.subpaths][c].vertices[i][key][axis])<1e-12);
assert.equal((call('modMaskD',complex).match(/Z/g)||[]).length,2);
const scaled=call('modMaskD',complex,1000),mapped=call('modMaskD',call('modMaskMap',complex,p=>({x:p.x*1000,y:p.y*1000}),p=>({x:p.x*1000,y:p.y*1000})));
const coordinates=d=>d.match(/-?\d+(?:\.\d+)?(?:e[+-]?\d+)?/gi).map(Number),beforeScale=coordinates(mapped),afterScale=coordinates(scaled);
assert.equal(scaled.replace(/[^MCZ]/g,''),mapped.replace(/[^MCZ]/g,''));assert.equal(beforeScale.length,afterScale.length);beforeScale.forEach((value,i)=>assert.ok(Math.abs(value-afterScale[i])<1e-10));
assert.equal(call('modIsMaskPresetPath',{closed:true,vertices:[]}),false);
assert.equal(call('modIsMaskPresetPath',{...complex,subpaths:{}}),false);
const openTriangle=call('modMaskShape','rectangle');openTriangle.vertices.pop();openTriangle.closed=false;assert.equal(call('modClosedMaskPath',openTriangle),null);
const mixed=call('modMaskShape','rectangle');mixed.subpaths=[openTriangle];assert.equal(call('modClosedMaskPath',mixed).subpaths,undefined);assert.equal(mixed.subpaths.length,1);
const maskedSquare=call('modMaskShape','rectangle'),transformed=call('modMaskTransformMatrix',maskedSquare,{x:10,y:20},90);
const mappedCorner={x:transformed[0]*.05+transformed[2]*.05+transformed[4],y:transformed[1]*.05+transformed[3]*.05+transformed[5]};assert.ok(Math.abs(mappedCorner.x-10.95)<1e-10);assert.ok(Math.abs(mappedCorner.y-20.05)<1e-10);
const scaleMatrix=call('modMaskTransformMatrix',maskedSquare,{x:10,y:20},90,undefined,{x:200,y:50});
const projectPoint=(m,x,y)=>({x:m[0]*x+m[2]*y+m[4],y:m[1]*x+m[3]*y+m[5]});
let corner=projectPoint(scaleMatrix,.05,.05);assert.ok(Math.abs(corner.x-10.725)<1e-10);assert.ok(Math.abs(corner.y-19.6)<1e-10);
corner=projectPoint(scaleMatrix,.5,.5);assert.ok(Math.abs(corner.x-10.5)<1e-10);assert.ok(Math.abs(corner.y-20.5)<1e-10);
const parentMatrix=[2,0,0,3,40,50],composed=call('modMaskTransformMatrix',maskedSquare,{x:10,y:20},90,parentMatrix,{x:200,y:50});corner=projectPoint(composed,.05,.05);assert.ok(Math.abs(corner.x-(10.725*2+40))<1e-10);assert.ok(Math.abs(corner.y-(19.6*3+50))<1e-10);
for(const value of [0,-100,100,250])assert.ok(call('modMaskTransformMatrix',maskedSquare,null,0,undefined,{x:value,y:value}).every(Number.isFinite));
const lens={closed:true,vertices:[{p:{x:0,y:.5},in:{x:0,y:.3},out:{x:0,y:-.3}},{p:{x:1,y:.5},in:{x:0,y:-.3},out:{x:0,y:.3}}]};assert.ok(call('modIsMaskPresetPath',lens));
const corrupt=structuredClone(original);corrupt.vertices[0].p.x=Infinity;assert.equal(call('modIsMaskPresetPath',corrupt),false);
const ellipse=call('modMaskShape','ellipse'),split=call('modMaskSplit',ellipse,0,0,.5);
const same=(a,b)=>assert.equal(JSON.stringify(a),JSON.stringify(b));
const resumed=call('modResumeMaskContour',ellipse,1);assert.equal(resumed.closed,false);same(resumed.vertices.at(-1),ellipse.vertices[1]);assert.equal(ellipse.closed,true);
const open=structuredClone(ellipse);open.closed=false;
const reversed=call('modResumeMaskContour',open,0);same(reversed.vertices.at(-1).p,open.vertices[0].p);same(reversed.vertices.at(-1).in,open.vertices[0].out);
const branched=call('modResumeMaskContour',open,1);assert.equal(branched.vertices.length,3);assert.equal(branched.subpaths[0].vertices.length,2);same(branched.subpaths[0].vertices.at(-1).p,open.vertices[1].p);assert.equal(open.vertices.length,4);
assert.equal(ellipse.vertices.length,4);assert.equal(split.vertices.length,5);
function cubic(a,b,t){const s=1-t;return{x:s*s*s*a.p.x+3*s*s*t*(a.p.x+a.out.x)+3*s*t*t*(b.p.x+b.in.x)+t*t*t*b.p.x,y:s*s*s*a.p.y+3*s*s*t*(a.p.y+a.out.y)+3*s*t*t*(b.p.y+b.in.y)+t*t*t*b.p.y};}
for(let i=0;i<=100;i++){const t=i/100,before=cubic(ellipse.vertices[0],ellipse.vertices[1],t),after=t<=.5?cubic(split.vertices[0],split.vertices[1],t*2):cubic(split.vertices[1],split.vertices[2],(t-.5)*2);assert.ok(Math.hypot(before.x-after.x,before.y-after.y)<1e-12);}
function image(transparent=false){const width=64,height=64,data=new Uint8ClampedArray(width*height*4);for(let y=0;y<height;y++)for(let x=0;x<width;x++){const inside=x>=16&&x<48&&y>=16&&y<48,index=(y*width+x)*4;data.set(transparent?[0,0,0,inside?255:0]:inside?[220,30,30,255]:[250,250,250,255],index);}return{data,width,height,tolerance:24,seeds:[]};}
function segment(frame){let answer;context.self={postMessage:value=>{answer=value;}};vm.runInContext('modMaskSegmentationWorker()',context);context.self.onmessage({data:frame});assert.equal(answer.error,undefined);return answer.paths;}
function inside(points,p){let hit=false;for(let i=0,j=points.length-1;i<points.length;j=i++){const a=points[i],b=points[j];if((a.y>p.y)!==(b.y>p.y)&&p.x<(b.x-a.x)*(p.y-a.y)/(b.y-a.y)+a.x)hit=!hit;}return hit;}
for(const lineMode of [1,2])for(const rotation of [0,45,90,179]){
  const path=call('modMaskDenormalize',lineMode===1?singleLine:doubleLine,{x:0,y:0,width:100,height:100}),mask={path,lineMode,rotation,position:{x:10,y:20},scale:{x:100,y:100}},parent=[1,0,0,1,1000,1000],matrix=call('modMaskTransformMatrix',path,mask.position,rotation,parent,mask.scale,lineMode),polygon=call('modMaskLinePath',mask,parent,2000,2000).vertices.map(v=>v.p);
  assert.ok(inside(polygon,{x:60,y:900}));assert.ok(!inside(polygon,{x:-5,y:900}));if(lineMode===2)assert.ok(!inside(polygon,{x:105,y:900}));
  assert.ok(polygon.length<=6);for(const point of polygon)assert.ok(Object.values(projectPoint(matrix,point.x,point.y)).every(Number.isFinite));
}
for(const transparent of [false,true]){const paths=segment(image(transparent));assert.ok(paths.length);assert.ok(paths.some(contour=>inside(contour.points,{x:.5,y:.5})));assert.ok(!paths.some(contour=>inside(contour.points,{x:.05,y:.05})));}
const removed=image();removed.seeds=[{x:.5,y:.5,mode:'remove'}];assert.equal(segment(removed).length,0);
context.self={postMessage:answer=>{assert.match(answer.error,/Invalid segmentation frame/);}};vm.runInContext('modMaskSegmentationWorker()',context);context.self.onmessage({data:{data:new Uint8Array(4),width:1024,height:1024,tolerance:0,seeds:[]}});
let serial=0,histories=0;
const state={project:{activeCompId:'comp',assets:[],compositions:[{id:'comp',duration:10,fps:30,layers:[{id:'clip',props:{type:'video'},effects:[]}]}]},selectedLayerIds:['clip'],selectedEffectIds:[],scaleUnlinkedIds:[]};
Object.assign(context,{state,at:prefix=>prefix+'-'+(++serial),ar:value=>({value,keyframes:[]}),af:structuredClone,t:()=>state,e:recipe=>recipe(state),dF:()=>{histories++;},dD:()=>{},pT:name=>name.slice(0,20),cY:project=>project.compositions[0],cK:(comp,id)=>comp.layers.find(clip=>clip.id===id),tc:()=>false});
vm.runInContext(['an','ao','c5'].map(name=>fn(mt,model,name)).join('\n')+'\nconst savePreset='+method('saveMaskPreset')+',removePreset='+method('removeMaskPreset')+',animatedMask='+method('addAnimatedMaskEffect')+';',context);
const presetId=call('savePreset','Complex mask',complex);assert.ok(presetId);assert.equal(state.project.modMaskPresets.length,1);
assert.equal(call('savePreset','Edited mask',ellipse,presetId),presetId);assert.equal(state.project.modMaskPresets.length,1);assert.equal(state.project.modMaskPresets[0].name,'Edited mask');
const count=histories;assert.equal(call('savePreset','Invalid',{closed:true,vertices:[]}),null);assert.equal(histories,count);
assert.equal(JSON.parse(JSON.stringify(state.project)).modMaskPresets[0].path.vertices.length,4);
assert.equal(call('removePreset',presetId),true);assert.equal(state.project.modMaskPresets.length,0);
const before=histories,id=call('animatedMask','comp','clip',[{id:'k0',time:0,value:ellipse},{id:'k1',time:1,value:split}],'Detected subject');
assert.ok(id);assert.equal(histories,before+1);
const clip=state.project.compositions[0].layers[0];assert.equal(clip.effects[0].name,'Detected subject');assert.equal(clip.effects[0].params.path.keyframes.length,2);assert.equal(clip.effects[0].params.path.keyframes[0].easing,'hold');
assert.equal(call('c5',clip,'effects.'+id+'.path'),clip.effects[0].params.path);
assert.equal(call('c5',clip,'effects.'+id+'.feather').value,0);
const schema=find(mt,node=>node.type==='ObjectExpression'&&node.properties?.some(prop=>prop.key?.name==='id'&&prop.value?.value==='mask')&&node.properties.some(prop=>prop.key?.name==='params'&&prop.value?.type==='ArrayExpression'));
assert.ok(schema);const params=schema.properties.find(prop=>prop.key.name==='params').value.elements;
const nativeMaskDefinition=vm.runInNewContext('('+model.slice(schema.start,schema.end)+')');
const binaryLayer={id:'binary',props:{type:'image'},effects:[{id:'binary-mask',effectId:'mask',params:{inverted:{value:31,keyframes:[]}}}]},binaryState={project:{compositions:[{layers:[binaryLayer]}]},currentTime:1,selectedKeyframes:[]};
const binaryContext=vm.createContext({Math,JSON,structuredClone,Number,sf:new Map([['mask',nativeMaskDefinition]]),cN:{},cU:{},cz:{},cj:{},oo:param=>param.min,e1:value=>typeof value?.x==='number',e2:value=>typeof value?.r==='number',cY:project=>project.compositions[0],cK:(comp,id)=>comp.layers.find(layer=>layer.id===id),t:()=>binaryState,e:recipe=>recipe(binaryState),dF(){},dD(){},tc:()=>false,modLivePropertyTime:(_state,time)=>time,uh:()=>null,db:true,at:prefix=>prefix+'-'+(++serial),tJ:(prop,time)=>prop.keyframes.filter(key=>key.time<=time).at(-1)?.value??prop.value,globalThis:{AnimoiaMod:{animated:prop=>!!(prop.animationEnabled||prop.keyframes.length),get:()=>false}}});
binaryContext.dq=()=>false;
vm.runInContext(['cB','cD','u3','cO','cX','c5','c6','cW','modEnsureMaskTransforms'].map(name=>fn(mt,model,name)).join('\n')+'\n'+['setPropertyValue','toggleStopwatch','addOrUpdateKeyframe','setKeyframeValues','setKeyframeEasing'].map(name=>'const '+name+'='+method(name)+';').join('\n'),binaryContext);
binaryContext.layer=binaryLayer;binaryContext.project=binaryState.project;
const binaryCall=(name,...args)=>{binaryContext.args=args;return vm.runInContext(name+'(...args)',binaryContext);},binaryPath='effects.binary-mask.inverted';
const binaryLimits=binaryCall('cX',binaryLayer,binaryPath);assert.equal(binaryLimits.min,0);assert.equal(binaryLimits.max,1);assert.equal(binaryLimits.integer,true);assert.equal(binaryLimits.discrete,true);
const binaryProperty=binaryLayer.effects[0].params.inverted;
binaryProperty.keyframes=[{id:'old-low',time:0,value:-1,easing:'bezier',inHandle:{x:.2,y:.7},customEase:true},{id:'old-high',time:1,value:31,easing:'linear'}];
binaryContext.ar=value=>({value,keyframes:[]});binaryCall('modEnsureMaskTransforms',binaryState.project);
assert.equal(binaryProperty.value,1);assert.deepEqual(binaryProperty.keyframes.map(key=>key.value),[0,1]);assert.ok(binaryProperty.keyframes.every(key=>key.easing==='hold'&&!key.inHandle&&!key.customEase));assert.deepEqual(binaryProperty.keyframes.map(key=>key.id),['old-low','old-high']);
for(const value of [-Infinity,-31,-.1,0,.49,.5,.9,1,31,Infinity,NaN]){binaryCall('setPropertyValue','binary',binaryPath,value,1);assert.ok([0,1].includes(binaryProperty.keyframes[1].value));}
binaryState.selectedKeyframes=binaryProperty.keyframes.map(key=>({layerId:'binary',path:binaryPath,kfId:key.id}));binaryCall('setPropertyValue','binary',binaryPath,-3,1,{interactive:true});assert.ok(binaryProperty.keyframes.every(key=>[0,1].includes(key.value)&&key.easing==='hold'));
binaryCall('setKeyframeValues',binaryProperty.keyframes.map(key=>({layerId:'binary',path:binaryPath,kfId:key.id,value:31})));assert.ok(binaryProperty.keyframes.every(key=>key.value===1&&key.easing==='hold'));
binaryCall('addOrUpdateKeyframe','binary',binaryPath,1,-1);assert.equal(binaryProperty.keyframes[1].value,0);
binaryCall('setKeyframeEasing','binary',binaryPath,['old-high'],'bezier');assert.equal(binaryProperty.keyframes[1].easing,'hold');
binaryCall('toggleStopwatch','binary',binaryPath,1);assert.equal(binaryProperty.keyframes.length,0);assert.equal(binaryProperty.value,0);
binaryCall('setPropertyValue','binary',binaryPath,31);assert.equal(binaryProperty.value,1);binaryCall('toggleStopwatch','binary',binaryPath,1);assert.equal(binaryProperty.keyframes[0].value,1);assert.equal(binaryProperty.keyframes[0].easing,'hold');
binaryContext.p={constrainPropertyNumber:(value,limits)=>binaryCall('cB',value,limits)};vm.runInContext(fn(et,editor,'modPropertyDisplayValue'),binaryContext);assert.equal(binaryCall('modPropertyDisplayValue',31,binaryLimits),1);assert.equal(binaryCall('modPropertyDisplayValue',-1,binaryLimits),0);assert.equal(binaryCall('modPropertyDisplayValue',.35,{}),.35);
const classifyExport=find(mt,node=>node.type==='ArrayExpression'&&node.elements.some(node=>node?.value==='classifyKeyframe')),classifyNode=classifyExport.elements[classifyExport.elements.findIndex(node=>node?.value==='classifyKeyframe')+2],iconContext=vm.createContext({r:{jsx:(type,props)=>({type,props})}});
const nativeHandles=['pC','pS','pP'].map(name=>{const node=mt.body.body.filter(node=>node.type==='VariableDeclaration').flatMap(node=>node.declarations).find(node=>node.id.name===name);return 'const '+name+'='+model.slice(node.init.start,node.init.end)+';';}).join('\n'),icons=find(et,node=>node.type==='VariableDeclarator'&&node.id.name==='cH');
vm.runInContext(nativeHandles+'\nconst classify='+model.slice(classifyNode.start,classifyNode.end)+';\nconst cH='+editor.slice(icons.init.start,icons.init.end)+';\n'+fn(et,editor,'cU'),iconContext);
for(const [preset,key] of [['hold',{easing:'hold'}],['linear',{easing:'linear'}],['easy-ease',{easing:'bezier',inHandle:{x:.67,y:1},outHandle:{x:.33,y:0}}],['ease-in',{easing:'bezier',inHandle:{x:.67,y:1},outHandle:{x:1/3,y:1/3}}],['ease-out',{easing:'bezier',inHandle:{x:2/3,y:2/3},outHandle:{x:.33,y:0}}]]){iconContext.key=key;const actual=vm.runInContext('cU({preset:classify(key)}).props.children',iconContext);assert.equal(actual.type,preset==='hold'?'rect':'path');iconContext.preset=preset;assert.equal(actual,vm.runInContext('cH[preset]',iconContext));}
vm.runInContext(fn(et,editor,'modMaskFields'),iconContext);iconContext.mask=binaryLayer.effects[0];
const invertField=vm.runInContext('modMaskFields(mask).find(([key])=>key==="inverted")[2]',iconContext);assert.equal(invertField.checkbox,undefined);assert.equal(invertField.min,0);assert.equal(invertField.max,1);assert.equal(invertField.integer,true);
const rowNode=et.body.body.find(node=>node.type==='FunctionDeclaration'&&node.id.name==='cq'),invertNode=find(rowNode,node=>node.type==='VariableDeclarator'&&node.id.name==='modInvert'),glyphNode=find(rowNode,node=>node.type==='ObjectProperty'&&node.key.name==='preset'&&node.value.type==='ConditionalExpression'&&node.value.test.name==='modInvert');
iconContext.A=binaryLayer;iconContext.t=binaryPath;iconContext.i='hold';
assert.equal(vm.runInContext(editor.slice(invertNode.init.start,invertNode.init.end),iconContext),true);iconContext.modInvert=true;
iconContext.preset=vm.runInContext(editor.slice(glyphNode.value.start,glyphNode.value.end),iconContext);assert.equal(vm.runInContext('cU({preset}).props.children',iconContext).type,'path');assert.equal(iconContext.preset,'linear');
iconContext.t='effects.binary-mask.opacity';assert.equal(vm.runInContext(editor.slice(invertNode.init.start,invertNode.init.end),iconContext),false);iconContext.modInvert=false;assert.equal(vm.runInContext(editor.slice(glyphNode.value.start,glyphNode.value.end),iconContext),'hold');
const exactContext=vm.createContext({e1:value=>typeof value?.x==='number',e2:value=>typeof value?.r==='number'});vm.runInContext(['tW','t$','tJ'].map(name=>fn(mt,model,name)).join('\n'),exactContext);
for(const fps of [24,30,60,29.97]){exactContext.property={value:0,keyframes:[{time:0,value:0,easing:'hold'},{time:7/fps,value:1,easing:'hold'},{time:10/fps,value:0,easing:'hold'}]};for(const [time,expected] of [[7/fps-1e-8,0],[7/fps,1],[8/fps,1],[10/fps-1e-8,1],[10/fps,0]]){exactContext.time=time;assert.equal(vm.runInContext('tJ(property,time)',exactContext),expected);}}
console.log('Mask Invert: numeric 0/1 field, diamond lane glyph and exact-frame Hold transitions at 24/30/60/29.97 fps: OK.');
console.log('Mask Invert: binary schema, old-project repair, typed/scrub/multi-key/graph writes, discrete Hold and native keyframe glyph classification: OK.');
for(const name of ['feather','opacity','expansion'])assert.ok(params.some(param=>param.properties.some(prop=>prop.key.name==='id'&&prop.value.value===name)&&param.properties.some(prop=>prop.key.name==='type'&&prop.value.value==='number')));
for(const [name,type] of [['position','vec2'],['scale','vec2'],['rotation','number']])assert.ok(params.some(param=>param.properties.some(prop=>prop.key.name==='id'&&prop.value.value===name)&&param.properties.some(prop=>prop.key.name==='type'&&prop.value.value===type)));
assert.equal(call('c5',clip,'effects.'+id+'.position').value.x,0);assert.equal(call('c5',clip,'effects.'+id+'.rotation').value,0);
const legacy={compositions:[{layers:[{effects:[{effectId:'mask',params:{path:{value:ellipse,keyframes:[]}}}]}]}]};call('modEnsureMaskTransforms',legacy);assert.equal(legacy.compositions[0].layers[0].effects[0].params.rotation.value,0);
assert.equal(call('c5',clip,'effects.'+id+'.scale').value.x,100);assert.equal(legacy.compositions[0].layers[0].effects[0].params.scale.value.y,100);
const scaleProperty=legacy.compositions[0].layers[0].effects[0].params.scale;scaleProperty.keyframes.push({id:'scale-key',time:1,value:{x:200,y:50}});call('modEnsureMaskTransforms',legacy);assert.equal(legacy.compositions[0].layers[0].effects[0].params.scale,scaleProperty);assert.equal(scaleProperty.keyframes[0].value.y,50);
const locks=find(mt,node=>node.type==='VariableDeclarator'&&node.id.name==='dW');vm.runInContext('const dW='+model.slice(locks.init.start,locks.init.end)+';\n'+['dY','dH','dq'].map(name=>fn(mt,model,name)).join('\n')+'\nconst toggleLink='+method('toggleScaleLink')+';',context);
const scalePath='effects.'+id+'.scale';assert.equal(call('dq',state,'clip',scalePath),true);call('toggleLink','clip',scalePath);assert.equal(call('dq',state,'clip',scalePath),false);assert.equal(call('dq',state,'clip','transform.scale'),true);call('toggleLink','clip',scalePath);assert.equal(call('dq',state,'clip',scalePath),true);
Object.assign(context,{tJ:property=>property.value});Object.assign(state,{activeTool:'select',maskEditPrevTool:null,currentTime:0});vm.runInContext('const enterMask='+method('enterMaskEditMode')+';',context);
const maskPath='effects.'+id+'.path',originalPath=clip.effects[0].params.path.value;clip.effects[0].params.path.value=open;call('enterMask','clip',maskPath);assert.equal(state.penDrawing,true);assert.equal(state.penTarget.path,maskPath);assert.equal(state.selectedLayerIds[0],'clip');assert.equal(clip.effects.length,1);
clip.effects[0].params.path.value=originalPath;call('enterMask','clip',maskPath);assert.equal(state.penDrawing,false);clip.effects[0].locked=true;state.activeTool='select';call('enterMask','clip',maskPath);assert.equal(state.activeTool,'select');delete clip.effects[0].locked;
vm.runInContext('h.flatVertexCount=path=>tw(path).reduce((sum,c)=>sum+c.vertices.length,0);\nconst mutateTopology='+method('mutatePathTopology')+';\n'+fn(et,editor,'modResumeMaskPoint'),context);
Object.assign(state,{mutatePathTopology:(...args)=>call('mutateTopology',...args),enterMaskEditMode:(...args)=>call('enterMask',...args),setPenDrawing:value=>{state.penDrawing=value;},setPropertyValue(){assert.fail('Neutral mask should not need a pivot correction');}});
Object.assign(context,{n:{useEditor:{getState:()=>state},maskTransformMatrix:(...args)=>call('modMaskTransformMatrix',...args),withHistoryGesture:recipe=>recipe()},ov:{evalPropertyMod:property=>property.value}});
call('modResumeMaskPoint',{layer:clip,path:maskPath,value:originalPath},3);assert.equal(state.penDrawing,true);assert.equal(clip.effects.length,1);assert.equal(clip.effects[0].params.path.value.closed,false);assert.equal(clip.effects[0].params.path.keyframes[1].value.vertices.length,5);assert.equal(clip.effects[0].params.path.keyframes[1].value.closed,false);
const topologyHistory=histories;call('modResumeMaskPoint',{layer:clip,path:maskPath,value:clip.effects[0].params.path.value},3);assert.equal(histories,topologyHistory);
assert.equal(call('dY','effects.other.scale',{effects:[{id:'other',effectId:'noise'}]}),false);assert.equal(call('dq',{scaleUnlinkedIds:[]},'clip',scalePath,clip),true);assert.equal(call('dq',state,'clip'),false);
const overlayRefs=[],overlayFrames=new Map(),overlayWrites=[],overlayHistory={opens:0,closes:0};let overlayFrameId=0;
const lineLayer={id:'line-clip',effects:[{id:'line-fx',params:{position:{value:{x:0,y:0}},rotation:{value:0},scale:{value:{x:100,y:100}}}}]},lineTarget={layer:lineLayer,path:'effects.line-fx.path',value:call('modMaskDenormalize',doubleLine,{x:0,y:0,width:100,height:100}),matrix:[1,0,0,1,0,0],lineMode:2};
const overlayState={currentTime:0,setPropertyValue:(...args)=>overlayWrites.push(args)},overlayContext=vm.createContext({console,a:{useRef:value=>{const ref={current:value};overlayRefs.push(ref);return ref;},useEffect(){}},a3:{useHistoryGesture:()=>({open(){overlayHistory.opens++;},close(){overlayHistory.closes++;}})},n:{useEditor:{getState:()=>overlayState},isRatioLinked:()=>true},ov:{evalPropertyMod:property=>property.value},th:{applyMat:(m,p)=>projectPoint(m,p.x,p.y),getLayerMatrix:()=>[1,0,0,1,0,0],invertMat:()=>[1,0,0,1,0,0]},r:{jsx:(type,props)=>({type,props}),jsxs:(type,props)=>({type,props})},requestAnimationFrame:fn=>{overlayFrames.set(++overlayFrameId,fn);return overlayFrameId;},cancelAnimationFrame:id=>overlayFrames.delete(id)});
vm.runInContext(fn(et,editor,'ModMaskLineOverlay'),overlayContext);overlayContext.input={target:lineTarget,comp:{width:2000,height:2000},scale:1};const overlayTree=vm.runInContext('ModMaskLineOverlay(input)',overlayContext);
overlayRefs[0].current={getScreenCTM:()=>({inverse:()=>({a:.5,b:0,c:0,d:.5,e:-10,f:-20})}),setPointerCapture(){},hasPointerCapture:()=>false};
const pointer=(x,y)=>({button:0,pointerId:1,clientX:x,clientY:y,preventDefault(){},stopPropagation(){}}),flushOverlay=()=>{assert.equal(overlayFrames.size,1);const [id,fn]=overlayFrames.entries().next().value;overlayFrames.delete(id);fn();};
overlayTree.props.children[3].props.onPointerDown(pointer(120,140));for(let i=0;i<1000;i++)overlayTree.props.onPointerMove(pointer(160,200));assert.equal(overlayWrites.length,0);flushOverlay();assert.equal(overlayWrites.at(-1)[2].x,20);assert.equal(overlayWrites.at(-1)[2].y,30);overlayTree.props.onPointerUp(pointer(160,200));
overlayTree.props.children[4].props.onPointerDown(pointer(192,140));overlayTree.props.onPointerMove(pointer(120,212));flushOverlay();assert.ok(Math.abs(overlayWrites.at(-1)[2]-90)<1e-9);overlayTree.props.onPointerUp(pointer(120,212));
overlayTree.props.children[5].props.onPointerDown(pointer(210,140));overlayTree.props.onPointerMove(pointer(300,140));flushOverlay();assert.equal(overlayWrites.at(-1)[2].x,200);assert.equal(overlayWrites.at(-1)[2].y,100);overlayTree.props.onPointerUp(pointer(300,140));assert.equal(overlayHistory.opens,3);assert.equal(overlayHistory.closes,3);
const savedPosition=legacy.compositions[0].layers[0].effects[0].params.position;savedPosition.keyframes.push({id:'position-key',time:1,value:{x:5,y:8}});call('modEnsureMaskTransforms',legacy);assert.equal(legacy.compositions[0].layers[0].effects[0].params.position,savedPosition);assert.equal(savedPosition.keyframes.length,1);
overlayTree.props.children[4].props.onPointerDown(pointer(192,140));for(const degrees of [170,179,181,190]){const angle=degrees*Math.PI/180;overlayTree.props.onPointerMove(pointer(120+72*Math.cos(angle),140+72*Math.sin(angle)));flushOverlay();}assert.ok(Math.abs(overlayWrites.at(-1)[2]-190)<1e-9);overlayTree.props.onPointerUp(pointer(48,140));
const nativePen=find(et,node=>node.type==='FunctionDeclaration'&&node.id.name==='mt'),nativeDown=find(nativePen,node=>node.type==='VariableDeclarator'&&node.id.name==='ed');assert.ok(nativeDown);
const penTarget={layer:{id:'clip'},path:maskPath,value:structuredClone(ellipse)},penState={penDrawing:false},penActions=[];
const penContext=vm.createContext({structuredClone,s:{setSelectScope(){}},u:{clear(){}},_:event=>({x:event.clientX,y:event.clientY}),n:{useEditor:{getState:()=>penState}},H:[penTarget],X:penTarget,e:1,modClosedMaskEdge:()=>null,Q:()=>-1,ee:()=>null,p4:path=>({closed:path.closed}),p7:()=>penTarget,es:p=>p,V:p=>p,p5:structuredClone,h:{contours:path=>[path,...(path.subpaths??[])],flatVertexCount:path=>[path,...(path.subpaths??[])].reduce((sum,contour)=>sum+contour.vertices.length,0)},ei:action=>penActions.push(action),q:(_target,path)=>{penTarget.value=path;},W(){},L(){},A(){},P:{},p9:{},F:{open(){assert.fail('Selected mask created a new gesture/mask');}},el(){assert.fail('Selected mask fell through to new-mask creation');}});
penState.setPenDrawing=value=>{penState.penDrawing=value;};vm.runInContext('const down='+editor.slice(nativeDown.init.start,nativeDown.init.end)+';',penContext);penContext.event=pointer(120,140);penContext.event.detail=2;vm.runInContext('down(event)',penContext);assert.equal(penActions.length,0);
penTarget.value.closed=false;penContext.event.detail=1;vm.runInContext('down(event)',penContext);assert.equal(penState.penDrawing,true);assert.equal(penTarget.value.vertices.length,5);assert.equal(penTarget.value.closed,false);assert.equal(penActions.at(-1).kind,'newVertex');
vm.runInContext('const removeClipMasks='+method('removeClipMasks')+';',context);
const savedEffects=clip.effects;
clip.effects=[{id:'on',effectId:'mask',enabled:true},{id:'off',effectId:'mask',enabled:false},{id:'locked',effectId:'mask',locked:true},{id:'blur',effectId:'blur'}];
const beforeRemoval=histories;
Object.assign(context.t(),{selectedEffectIds:['on','blur'],selectedKeyframes:[],selectedPropertyRows:[]});
call('removeClipMasks','clip');assert.equal(histories,beforeRemoval+1);
assert.deepEqual(Array.from(clip.effects,e=>e.id),['locked','blur']);
call('removeClipMasks','clip');assert.equal(histories,beforeRemoval+1);
clip.effects=savedEffects;
// Exercise the actual gesture callbacks: event bursts must not clone or commit per move.
const maskEditor=find(et,node=>node.type==='FunctionDeclaration'&&node.id.name==='ModMaskEditor');
function callback(name){const declaration=maskEditor.body.body.flatMap(node=>node.type==='VariableDeclaration'?node.declarations:[]).find(node=>node.id.name===name);assert.ok(declaration,name);return editor.slice(declaration.init.start,declaration.init.end);}
let clones=0,commits=0,matrixReads=0,rafId=0,paintWrites=0,captured=null;
const pendingFrames=new Map(),node=(tagName,kind)=>({tagName,attrs:{},getAttribute:()=>kind,setAttribute(key,value){this.attrs[key]=String(value);paintWrites++;}});
const group={isConnected:true,children:[node('path','in'),node('circle','in'),node('path','out'),node('circle','out'),node('circle',null)]},outline=node('path',null);
const originalDraft=structuredClone(original),gesture={current:{current:originalDraft},history:{current:{undo:[],redo:[]}},drag:{current:null},painted:{current:null},contourIndex:{current:0},marksRef:{current:[]},stroke:{current:null},hover:{current:{}},pan:{current:null},view:{current:{zoom:1,x:0,y:0,width:1000,height:1000,baseWidth:1000,baseHeight:1000}},zoomLabel:{current:{textContent:''}},guide:{current:node('path',null)},strokeNode:{current:node('path',null)},brushCursor:{current:node('ellipse',null)}};
let analyses=0,markCommits=0;
const gestureContext=vm.createContext({...gesture,scrollX:{current:null},scrollY:{current:null},drawing:false,busy:false,image:{width:64,height:64},seedMode:'keep',brushTool:'brush',brushSize:16,request:{smart:false},draft:originalDraft,outline:{current:outline},svg:{current:{querySelector:()=>group,getScreenCTM(){matrixReads++;return{inverse:()=>({a:1,b:0,c:0,d:1,e:0,f:0})};},setPointerCapture:id=>{captured=id;},hasPointerCapture:id=>captured===id,releasePointerCapture:()=>{captured=null;}}},structuredClone:value=>{clones++;return structuredClone(value);},setSelection:()=>{},setDrawing:value=>{gestureContext.drawing=value;},setMessage:()=>{},setSeeds:()=>{markCommits++;},analyze:()=>{analyses++;},setDraft:value=>{commits++;gestureContext.draft=value;},requestAnimationFrame:fn=>{pendingFrames.set(++rafId,fn);return rafId;},cancelAnimationFrame:id=>pendingFrames.delete(id)});
const viewport=node('svg',null);viewport.style={setProperty(){}};viewport.getScreenCTM=()=>({inverse:()=>({a:gesture.view.current.width/1000,b:0,c:0,d:gesture.view.current.height/1000,e:gesture.view.current.x,f:gesture.view.current.y})});viewport.hasPointerCapture=()=>false;gestureContext.viewport={current:viewport};
vm.runInContext(['modMaskContours','modMaskCanClose','modMaskD','modMaskPaintDrag'].map(name=>fn(et,editor,name)).join('\n')+'\n'+['snapshot','remember','edit','point','syncScroll','paintView','fitView','zoomView','editorWheel','movePan','endPan','move','closeContour','addContour','startHandle','placeBrush','previewPointer','paintStroke','startStroke','endStroke','pointerMove','endDrag','syncPreview'].map(name=>'const '+name+'='+callback(name)+';').join('\n'),gestureContext);
const invoke=(name,...args)=>{gestureContext.args=args;return vm.runInContext(name+'(...args)',gestureContext);};
const down={button:0,pointerId:1,currentTarget:{parentNode:group},preventDefault(){},stopPropagation(){}};
const flush=()=>{assert.equal(pendingFrames.size,1);const [id,fn]=pendingFrames.entries().next().value;pendingFrames.delete(id);fn();};
invoke('startHandle',down,1,0,'p');assert.equal(clones,2);assert.equal(matrixReads,1);
const working=gesture.current.current;
for(let i=0;i<2000;i++)invoke('pointerMove',{pointerId:1,clientX:100+i/10,clientY:350,altKey:false});
assert.equal(matrixReads,1);assert.equal(commits,0);assert.equal(pendingFrames.size,1);assert.equal(paintWrites,0);flush();
assert.equal(gesture.current.current,working);assert.equal(working.subpaths[0].vertices[0].p.x,.2999);assert.equal(originalDraft.subpaths[0].vertices[0].p.x,original.subpaths[0].vertices[0].p.x);
for(let frame=0;frame<120;frame++){for(let i=0;i<10;i++)invoke('pointerMove',{pointerId:1,clientX:frame+i,clientY:400,altKey:false});flush();}
assert.equal(clones,2);assert.equal(commits,0);assert.equal(matrixReads,1);assert.equal(gesture.history.current.undo.length,1);
invoke('pointerMove',{pointerId:2,clientX:900,clientY:900});assert.equal(pendingFrames.size,0);
gesture.drag.current.matrix=null;invoke('pointerMove',{pointerId:1,clientX:450,clientY:550});
invoke('endDrag',{pointerId:2});assert.ok(gesture.drag.current);invoke('endDrag',{pointerId:1});
assert.equal(matrixReads,2);assert.equal(commits,1);assert.equal(captured,null);assert.equal(pendingFrames.size,0);assert.equal(gesture.drag.current,null);
assert.equal(group.children[4].attrs.cx,'450');assert.equal(group.children[4].attrs.cy,'550');assert.equal(outline.attrs.d,call('modMaskD',working,1000));
// A batched release + Undo must restore the DOM even when React sees unchanged props.
gestureContext.draft=originalDraft;invoke('syncPreview');assert.equal(group.children[4].attrs.cx,String(originalDraft.subpaths[0].vertices[0].p.x*1000));assert.equal(outline.attrs.d,call('modMaskD',originalDraft,1000));assert.equal(gesture.painted.current,null);
gestureContext.draft=working;
invoke('startHandle',down,0,0,'out');const opposite=structuredClone(gesture.current.current.vertices[0].in);
invoke('pointerMove',{pointerId:1,clientX:600,clientY:300,altKey:true});flush();assert.deepEqual(gesture.current.current.vertices[0].in,opposite);
invoke('pointerMove',{pointerId:1,clientX:650,clientY:350,altKey:false});invoke('endDrag');
const vertex=gesture.current.current.vertices[0];assert.equal(vertex.in.x,-vertex.out.x);assert.equal(vertex.in.y,-vertex.out.y);assert.equal(commits,2);assert.equal(clones,4);
const penHandler=find(maskEditor,node=>node.type==='ObjectProperty'&&node.key.name==='onPointerDown'&&node.value.type==='ArrowFunctionExpression'&&editor.slice(node.value.start,node.value.end).includes('startStroke(event,p)')).value;
vm.runInContext('const penDown='+editor.slice(penHandler.start,penHandler.end)+';',gestureContext);
gesture.current.current={closed:false,vertices:[],fillRule:'evenodd'};gestureContext.draft=gesture.current.current;gestureContext.drawing=true;gesture.history.current={undo:[],redo:[]};gesture.contourIndex.current=0;
const penEvent=(x,y)=>({...down,clientX:x,clientY:y,target:{closest:()=>null}});
invoke('penDown',penEvent(100,100));invoke('pointerMove',{pointerId:1,clientX:200,clientY:150,altKey:false});flush();invoke('endDrag');
assert.equal(gesture.current.current.vertices[0].p.x,.1);assert.equal(gesture.current.current.vertices[0].out.x,.1);assert.equal(gesture.current.current.vertices[0].in.x,-.1);assert.equal(gestureContext.drawing,true);
invoke('penDown',penEvent(700,100));invoke('endDrag');invoke('penDown',penEvent(700,800));invoke('endDrag');
assert.equal(gesture.current.current.closed,false);assert.equal(gesture.current.current.vertices.length,3);assert.equal(gesture.current.current.vertices[1].out.x,0);
invoke('startHandle',down,0,0,'p');assert.equal(gesture.current.current.closed,true);assert.equal(gestureContext.drawing,false);assert.equal(gesture.drag.current,null);assert.ok(call('modIsMaskPresetPath',gesture.current.current));assert.equal(gesture.history.current.undo.length,4);assert.equal(gesture.history.current.undo.at(-1).path.closed,false);
const markHistory=gesture.history.current.undo.length,commitsBeforeStroke=commits;
invoke('startStroke',down,{x:.2,y:.5});for(let i=0;i<1000;i++)invoke('pointerMove',{pointerId:1,clientX:200+i*.5,clientY:500});
assert.equal(analyses,0);assert.equal(markCommits,0);assert.equal(pendingFrames.size,1);flush();assert.equal(commits,commitsBeforeStroke);assert.ok(gesture.strokeNode.current.attrs.d.includes('L'));
invoke('endStroke',{pointerId:1});assert.equal(analyses,1);assert.equal(markCommits,1);assert.equal(gesture.history.current.undo.length,markHistory+1);assert.equal(gesture.marksRef.current[0].points.length,2);assert.equal(captured,null);assert.equal(gesture.strokeNode.current.attrs.d,'');
invoke('startStroke',down,{x:.4,y:.6});invoke('endStroke',undefined,true);assert.equal(analyses,1);assert.equal(gesture.marksRef.current.length,1);
assert.equal(gesture.history.current.undo.at(-1).seeds.length,0);
gestureContext.surface=gestureContext.image={width:128,height:64};invoke('placeBrush',{x:.5,y:.5},'remove');assert.equal(gesture.brushCursor.current.attrs.rx,'62.5');assert.equal(gesture.brushCursor.current.attrs.ry,'125');assert.equal(gesture.brushCursor.current.attrs.stroke,'#ff5d67');
const keyHandler=find(maskEditor,node=>node.type==='VariableDeclarator'&&node.id.name==='key'&&node.init?.type==='ArrowFunctionExpression').init;
gestureContext.worker={current:{modCancel:()=>{gestureContext.worker.current=null;}}};gestureContext.ticket={current:0};gestureContext.setBusy=()=>{};gestureContext.request={smart:true};
vm.runInContext('const keyDown='+editor.slice(keyHandler.start,keyHandler.end)+';',gestureContext);
const keyEvent=key=>({key,ctrlKey:true,metaKey:false,shiftKey:false,target:{matches:()=>false},preventDefault(){},stopPropagation(){}});
const previousAnalyses=analyses;invoke('keyDown',keyEvent('z'));assert.equal(gesture.marksRef.current.length,0);assert.equal(gesture.history.current.redo.at(-1).pending,true);invoke('keyDown',keyEvent('y'));assert.equal(gesture.marksRef.current.length,1);assert.equal(analyses,previousAnalyses+1);
invoke('zoomView',2,{clientX:250,clientY:600});assert.equal(gesture.view.current.x,125);assert.equal(gesture.view.current.y,300);assert.equal(gesture.view.current.width,500);assert.equal(gesture.zoomLabel.current.textContent,'200%');
invoke('zoomView',.5,{clientX:250,clientY:600});assert.equal(gesture.view.current.x,0);assert.equal(gesture.view.current.y,0);assert.equal(gesture.view.current.width,1000);
invoke('zoomView',100);assert.equal(gesture.view.current.zoom,16);invoke('zoomView',.0001);assert.equal(gesture.view.current.zoom,.25);invoke('fitView');assert.equal(gesture.view.current.width,2000);
const wheel={deltaY:10,deltaMode:0,clientX:500,clientY:500,preventDefault(){this.prevented=true;}};
invoke('editorWheel',wheel);assert.equal(wheel.prevented,undefined);assert.equal(pendingFrames.size,0);
const initialView={...gesture.view.current};invoke('editorWheel',{...wheel,shiftKey:true});flush();assert.equal(gesture.view.current.x,initialView.x);assert.equal(gesture.view.current.y,initialView.y+10);assert.equal(gesture.view.current.zoom,1);
invoke('editorWheel',{...wheel,altKey:true});invoke('editorWheel',{...wheel,altKey:true});flush();assert.equal(gesture.view.current.x,initialView.x+40);assert.equal(gesture.view.current.y,initialView.y+10);
invoke('editorWheel',{...wheel,ctrlKey:true,deltaY:-50});flush();assert.ok(gesture.view.current.zoom>1);invoke('fitView');
gesture.pan.current={pointerId:1,startX:100,startY:100,x:0,y:0,matrix:{a:2,b:0,c:0,d:1}};invoke('pointerMove',{pointerId:1,clientX:200,clientY:300});flush();invoke('endPan',{pointerId:1});assert.equal(gesture.view.current.x,-200);assert.equal(gesture.view.current.y,-200);assert.equal(gesture.pan.current,null);
const paintedFrame=image();paintedFrame.seeds=[{tool:'brush',mode:'keep',radius:.08,points:[{x:.3,y:.5},{x:.7,y:.5}]}];
const brushPaths=segment(paintedFrame);assert.ok(brushPaths.some(contour=>inside(contour.points,{x:.5,y:.5})));assert.ok(!brushPaths.some(contour=>inside(contour.points,{x:.5,y:.3})));
paintedFrame.seeds.push({tool:'brush',mode:'remove',radius:.15,points:[{x:.5,y:.3},{x:.5,y:.7}]});assert.ok(!segment(paintedFrame).some(contour=>inside(contour.points,{x:.5,y:.5})));
const quick=image();quick.seeds=[{tool:'region',mode:'keep',points:[{x:.3,y:.3},{x:.5,y:.5},{x:.7,y:.7}]}];assert.ok(segment(quick).some(contour=>inside(contour.points,{x:.5,y:.5})));
const gradient=image();for(let y=16;y<48;y++)for(let x=16;x<48;x++)gradient.data.set([220-(x-16)*6,30,30+(x-16)*6,255],(y*64+x)*4);
gradient.seeds=[{tool:'region',mode:'keep',points:[{x:.3,y:.5}]}];assert.ok(!segment(gradient).some(contour=>inside(contour.points,{x:.7,y:.5})));
gradient.method='object';gradient.seeds=[{tool:'object',mode:'keep',radius:.03,points:[{x:.3,y:.5}]}];
const object=segment(gradient);assert.ok(object.some(contour=>inside(contour.points,{x:.7,y:.5})));assert.ok(!object.some(contour=>inside(contour.points,{x:.05,y:.05})));
gradient.seeds.push({tool:'object',mode:'remove',radius:.04,points:[{x:.7,y:.5}]});assert.ok(!segment(gradient).some(contour=>inside(contour.points,{x:.7,y:.5})));
const alphaObject=image(true);alphaObject.method='object';assert.ok(segment(alphaObject).some(contour=>inside(contour.points,{x:.5,y:.5})));
const refinedImage=image(),rough=new Uint8Array(64*64),truth=new Uint8Array(64*64),fixedRefine=new Int8Array(64*64);
for(let y=0;y<64;y++)for(let x=0;x<64;x++){const i=y*64+x;truth[i]=x>=16&&x<48&&y>=16&&y<48?1:0;rough[i]=truth[i];if(y>=17&&y<47&&y%2){rough[y*64+15]=1;rough[y*64+16]=0;rough[y*64+47]=0;rough[y*64+48]=1;}}
fixedRefine[32*64+15]=1;fixedRefine[32*64+16]=-1;
const roughErrors=rough.reduce((sum,value,i)=>sum+(value!==truth[i]),0),clean=call('modMaskRefineSelection',refinedImage.data,64,64,rough,fixedRefine,24),cleanErrors=clean.reduce((sum,value,i)=>sum+(value!==truth[i]),0);
assert.ok(cleanErrors<roughErrors/2,`Boundary errors: ${roughErrors} -> ${cleanErrors}`);assert.equal(clean[32*64+15],1);assert.equal(clean[32*64+16],0);
const integration=vm.createContext({cp:[],cm:[],ch:{},c:{hasGeneratedGeometry:()=>false,isDedicatedAdjustment:()=>false,isVec2:value=>typeof value?.x==='number'&&typeof value?.y==='number',isRGBA:value=>typeof value?.r==='number'},rW:{EFFECTS_BY_ID:new Map()}});
const graphValues=['I','T','A'].map(name=>{const node=et.body.body.filter(node=>node.type==='VariableDeclaration').flatMap(node=>node.declarations).find(node=>node.id.name===name);assert.ok(node);return 'const '+name+'='+editor.slice(node.init.start,node.init.end)+';';}).join('\n');
vm.runInContext(graphValues+'\n'+['modMaskFields','cf','cx','R'].map(name=>fn(et,editor,name)).join('\n')+'\n'+fn(mt,model,'modVisitKeyframeProperties')+'\n'+fn(mt,model,'c2'),integration);
const integrationClip={id:'key-clip',props:{type:'image'},transform:{},effects:[{id:'key-mask',name:'Subject mask',effectId:'mask',enabled:true,params:Object.fromEntries([['path',call('modMaskShape','rectangle')],['position',{x:0,y:0}],['scale',{x:100,y:100}],['rotation',0],['inverted',0],['feather',0],['expansion',0],['opacity',100],['mode',0],['lineMode',0]].map(([key,value])=>[key,{value,keyframes:[{id:'key-'+key,time:2,value}]}]))}]};
integration.clip=integrationClip;
const groups=vm.runInContext('cx(clip,{producesAudio:false})',integration),maskRows=groups.find(group=>group.id==='key-mask').items;
assert.equal(groups.find(group=>group.id==='key-mask').label,'Subject mask');assert.deepEqual(Array.from(maskRows,row=>row.path.split('.').at(-1)),['path','position','scale','rotation','inverted','feather','expansion','opacity']);
for(const row of maskRows){integration.property=integrationClip.effects[0].params[row.path.split('.').at(-1)];const channels=vm.runInContext('R(property)',integration);if(row.path.endsWith('.path')){assert.equal(channels,null);continue;}assert.equal(channels.length,['position','scale'].includes(row.path.split('.').at(-1))?2:1);const original=integration.property.value,changed=channels[0].set(original,42);assert.equal(channels[0].get(changed),42);if(channels.length===2)assert.equal(changed.y,original.y);}
const timelineRefs=vm.runInContext('c2(clip)',integration);for(const row of maskRows)assert.ok(timelineRefs.some(ref=>ref.path===row.path));
integrationClip.effects[0].params.lineMode.value=1;assert.ok(!vm.runInContext('cx(clip,{})',integration).find(group=>group.id==='key-mask').items.some(row=>row.path.endsWith('.path')||row.path.endsWith('.scale')));
integrationClip.effects[0].params.lineMode.value=2;assert.equal(vm.runInContext('cx(clip,{})',integration).find(group=>group.id==='key-mask').items.find(row=>row.path.endsWith('.scale')).label,'Width');
console.log(`Mask property lanes/native graph channels and names: OK. Color/edge refinement boundary fixture: ${roughErrors} -> ${cleanErrors} wrong pixels; hard Keep/Remove preserved (synthetic fixture, not a photo benchmark).`);
const comp={id:'comp',width:2,height:2,layers:[{id:'clip'}]},pixels=new Uint8Array([255,0,0,255,0,255,0,255,0,0,64,128,255,255,255,0]);
const frameContext=vm.createContext({Uint8ClampedArray,Math,n:{useEditor:{getState:()=>({project:{},currentTime:0})},getActiveComp:()=>comp},modMaskBounds:()=>({x:-1,y:-1,width:2,height:2}),eW:{beginPreviewCacheSuspension:()=>()=>{}},e_:async(_id,_time,_comp,options)=>{assert.equal(options.rgba,true);assert.deepEqual(JSON.parse(JSON.stringify(options.localBounds)),{x:-1,y:-1,width:2,height:2});return{rgba:pixels,width:2,height:2,scale:1};}});
vm.runInContext(fn(et,editor,'modMaskReadFrame')+'\nmodMaskReadFrame("clip")',frameContext).then(frame=>{assert.deepEqual([...frame.data],[255,0,0,255,0,255,0,255,0,0,128,128,0,0,0,0]);console.log('Smart frame orientation/straight alpha, open pen click-drag/close/history, coalesced brush/cancel, Quick select and Keep/Remove: OK.');});
const property=value=>({value,keyframes:[]}),captureLayer={id:'clip',type:'video',props:{type:'video',video:{assetId:'asset',tracking:{stabilize:{enabled:true},trackers:[]}}},parentId:'parent',matteLayerId:'matte',visible:true,solo:true,motionBlur:true,blendMode:'multiply',transform:{position:property({x:-9000,y:7000}),scale:property({x:-250,y:50}),rotation:property(67),anchor:property({x:10,y:20}),opacity:property(25)},effects:[{effectId:'mask',id:'mask'},{effectId:'color',id:'color'}]},captureComp={id:'source',width:1920,height:1080,duration:30,fps:30,layers:[captureLayer,{id:'parent',solo:true,visible:true}]};
captureLayer.transform.scale.keyframes=[{time:2,value:{x:300,y:75}}];
const beforeCapture=JSON.stringify(captureComp),captureBounds={x:-768,y:-1376,width:1536,height:2752};
const captureState={project:{compositions:[captureComp],assets:[]},currentTime:2};
let suspended=0;
const captureContext=vm.createContext({Math,performance:globalThis.performance,Uint8Array,Float32Array,n:{useEditor:{getState:()=>captureState},getActiveComp:()=>captureComp},eY:{defaultTransform:position=>({position:property(position),anchor:property({x:0,y:0}),scale:property({x:100,y:100}),rotation:property(0),opacity:property(100)})},modMaskBounds:()=>captureBounds,th:{getLayerContentSize:()=>({x:1536,y:2752}),getLayerContentCenter:()=>({x:0,y:0})},m:false,a:false,E:0,N:0,C:0,pL:{createSourceTexture:()=>({})},e:{bindTexture(){},texImage2D(){},createFramebuffer:()=>({}),bindFramebuffer(){},framebufferTexture2D(){},readPixels(_x,_y,width,height,_format,_type,data){for(let i=0;i<data.length;i+=4)data.set([12,34,56,255],i);},deleteFramebuffer(){},deleteTexture(){}},l:{async render(local,_assets,time,target){assert.equal(time,2);assert.equal(local.width,1536);assert.equal(local.height,2752);assert.ok(target.width<=512&&target.height<=512);assert.equal(target.height,512);const clip=local.layers[0];assert.equal(clip.parentId,null);assert.equal(clip.matteLayerId,null);assert.deepEqual(JSON.parse(JSON.stringify(clip.transform.position.value)),{x:768,y:1376});assert.equal(clip.transform.scale.keyframes.length,0);assert.equal(clip.transform.rotation.value,0);assert.equal(clip.transform.opacity.value,100);assert.equal(clip.props.video.tracking.stabilize.enabled,false);assert.deepEqual(clip.effects.map(effect=>effect.id),['color']);assert.equal(local.layers[1].visible,false);assert.equal(local.layers[1].solo,false);}},eW:{beginPreviewCacheSuspension:()=>{suspended++;return()=>suspended--;}}});
let captureNode;
(function visit(node){if(!node||typeof node!=='object')return;if(node.type==='ArrowFunctionExpression'&&node.params[3]?.left?.name==='modMaskOptions')captureNode=node;for(const value of Object.values(node))if(Array.isArray(value))value.forEach(visit);else if(value&&typeof value==='object')visit(value);})(et);
assert.ok(captureNode);
vm.runInContext(fn(et,editor,'modMaskBounds')+'\n'+fn(et,editor,'modMaskCaptureComp')+'\ne_=('+editor.slice(captureNode.start,captureNode.end)+');\n'+fn(et,editor,'modMaskReadFrame')+'\nmodMaskReadFrame("clip",2)',captureContext).then(frame=>{assert.equal(frame.height,512);assert.deepEqual(JSON.parse(JSON.stringify(frame.bounds)),captureBounds);assert.deepEqual([...frame.data.slice(0,4)],[12,34,56,255]);assert.deepEqual([...frame.data.slice(-4)],[12,34,56,255]);assert.equal(JSON.stringify(captureComp),beforeCapture);assert.equal(suspended,0);console.log('Full-source mask capture: offscreen/rotated/mirrored/animated/parented footage, full portrait bounds, bounded readback, immutable project and cache cleanup: OK.');}).catch(error=>{console.error(error);process.exitCode=1;});
const dense={closed:true,vertices:Array.from({length:4096},(_,i)=>({p:{x:.5+.45*Math.cos(i/4096*Math.PI*2),y:.5+.45*Math.sin(i/4096*Math.PI*2)},in:{x:0,y:0},out:{x:0,y:0}}))};
gestureContext.benchmark={path:dense,vertex:dense.vertices[0],group,outline};
const {performance}=require('node:perf_hooks'),samples=[];
for(let i=0;i<130;i++){gestureContext.benchmark.vertex.p.x=.8+i/10000;const start=performance.now();vm.runInContext('modMaskPaintDrag(benchmark)',gestureContext);if(i>=10)samples.push(performance.now()-start);}
samples.sort((a,b)=>a-b);
console.log(`Mask drag: 3,200 move events, 2 clones/gesture, 0 React commits during drag, 1 on release; subcontours, Alt handles, pointer capture and resize invalidation: OK. 4,096-point SVG serialization + mocked DOM writes p50=${samples[60].toFixed(2)} ms p95=${samples[114].toFixed(2)} ms (not browser paint/FPS).`);
console.log('Mask geometry/contours, exact Bezier split, opaque/alpha segmentation, remove marks, bounded frames, preset validation/update/storage, native animated masks and scalar graph schema: OK. No Electron UI/GPU/export run.');
