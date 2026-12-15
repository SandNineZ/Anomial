// Focused verification requested for diagonal and small numeric-field drags.
// Runs the real recovered component with inert React/DOM adapters; no user project.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),parser=require(path.join(root,'runtime/resources/app/node_modules/@babel/parser'));
let source=fs.readFileSync(path.join(root,'src/modules/2g4d3tj25w7nv/module-23370_41385--useArrowKeyOwnership-ScrubInput.js'),'utf8');
if(process.argv.includes('--runtime')){
  const bundle=fs.readFileSync(path.join(root,'runtime/resources/app/out/_next/static/chunks/2g4d3tj25w7nv.js'),'utf8');
  const elements=parser.parse(bundle).program.body[0].expression.arguments[0].elements;
  const start=elements.findIndex(node=>node.value===23370),factory=elements.slice(start+1).find(node=>node.type==='ArrowFunctionExpression');
  source=bundle.slice(factory.start,factory.end);
}
const jsx=(type,props)=>({type,props}),checks=[];
function mount(options={},lock=false){
  const values=[],exports={},document={pointerLockElement:null,exitPointerLock(){this.pointerLockElement=null}};
  const hooks={useState:value=>[typeof value==='function'?value():value,()=>{}],useRef:value=>({current:value}),useCallback:fn=>fn,useMemo:fn=>fn(),useEffect(){},useSyncExternalStore:(_subscribe,snapshot)=>snapshot()};
  const history={useHistoryGesture:()=>({open(){},close(){}}),useKeyRepeatHistoryGesture:()=>({open(){}})};
  const imports={88752:{jsx,jsxs:jsx},35356:hooks,70523:history,47163:{cn:(...parts)=>parts.filter(Boolean).join(' ')},84334:{}};
  const context={document,window:{addEventListener(){},removeEventListener(){}},HTMLElement:class{},localStorage:undefined};
  const factory=vm.runInNewContext('('+source+')',context,{timeout:1000});
  factory({i:id=>{assert(imports[id],'Unexpected import '+id);return imports[id]},s:list=>{for(let i=0;i<list.length;i+=3)exports[list[i]]=list[i+2]}});
  const tree=exports.ScrubInput({value:100,label:'Fixture',onChange:value=>values.push(value),...options});
  const target={requestPointerLock(){if(lock)document.pointerLockElement=target},setPointerCapture(){},releasePointerCapture(){},blur(){}};
  let x=100,y=100;
  const event=extra=>({button:0,pointerId:1,currentTarget:target,clientX:x,clientY:y,movementX:0,movementY:0,ctrlKey:false,metaKey:false,shiftKey:false,...extra});
  tree.props.onPointerDown(event());
  return {tree,values,move(dx,dy,extra={}){x+=dx;y+=dy;tree.props.onPointerMove(event({movementX:dx,movementY:dy,...extra}))},up(){tree.props.onPointerUp(event())}};
}
function check(name,fn){try{fn();checks.push({name,passed:true})}catch(error){checks.push({name,passed:false,message:error.message})}}
check('Fractional motion accumulates before integer rounding',()=>{const field=mount({value:0,integer:true,perPixel:.05});for(let i=0;i<20;i++)field.move(.3,-1);assert.equal(field.values.at(-1),1);field.up()});
check('Subpixel diagonal motion accumulates',()=>{const field=mount({value:0,perPixel:.01});for(let i=0;i<100;i++)field.move(.3,-.1);assert.equal(field.values.at(-1),.1);field.up()});
check('Diagonal direction matches vertical direction',()=>{const field=mount({perPixel:.25});field.move(30,-4);assert.equal(field.values.at(-1),101);field.move(-30,8);assert.equal(field.values.at(-1),99);field.up()});
check('Precision modifier retains fractional movement',()=>{const field=mount({value:0,perPixel:.01});for(let i=0;i<100;i++)field.move(.2,-1,{ctrlKey:true});assert.equal(field.values.at(-1),.1);field.up()});
check('Pointer lock uses relative motion',()=>{const field=mount({perPixel:1},true);field.move(20,-3,{clientY:100});assert.equal(field.values.at(-1),103);field.up()});
check('Without pointer lock absolute coordinates win',()=>{const field=mount({perPixel:1});field.move(10,-2,{movementY:70});assert.equal(field.values.at(-1),102);field.up()});
check('Bounds do not accumulate dead travel',()=>{const field=mount({value:9,min:0,max:10,perPixel:1});field.move(0,-20);assert.equal(field.values.at(-1),10);field.move(0,1);assert.equal(field.values.at(-1),9);field.up()});
check('Inverted field keeps its direction',()=>{const field=mount({perPixel:1,invertDrag:true});field.move(8,-3);assert.equal(field.values.at(-1),97);field.up()});
check('Unit is trimmed and separate from value',()=>{const field=mount({value:0,unit:' dB'});assert.equal(field.tree.props['data-scrub-field'],'');const unit=field.tree.props.children.find(node=>node?.props?.['data-scrub-unit']!==undefined);assert.equal(unit.props.children,'dB');field.up()});
console.log(JSON.stringify({target:process.argv.includes('--runtime')?'previous runtime':'edited source',passed:checks.filter(row=>row.passed).length,total:checks.length,checks},null,2));
if(checks.some(row=>!row.passed))process.exitCode=1;
