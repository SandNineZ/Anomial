const fs=require('fs'),path=require('path');
const root=path.resolve(__dirname,'..'),parser=require(root+'/runtime/resources/app/node_modules/@babel/parser');
const file=root+'/src/modules/2mb3uhak2l-1d/module-76535--Editor.js';let source=fs.readFileSync(file,'utf8');
function replace(a,b){if(source.split(a).length!==2)throw Error('Target missing/ambiguous: '+a.slice(0,90));source=source.replace(a,b)}
replace('    p = e.i(72073);','    p = e.i(72073);\n  const modAudioDSP=e.i(18426),modAudioIO=e.i(28917),modAudioDefs=e.i(39205);');
const helpers=String.raw`
  const modEqColors=['#ba8ee7','#ef8ba5','#e9ae78','#d4ce75','#8dcd8d','#7acbc7','#87b3eb'];
  const modEqTypeLabels=['Bell','Low shelf','High shelf','High pass','Low pass','Notch','Band pass'];
  function modAudioValues(effect){
    const definition=modAudioDefs.EFFECTS_BY_ID.get(effect?.effectId??'audio-parametric-eq'),time=n.useEditor.getState().currentTime;
    return Object.fromEntries((definition?.params??[]).map(param=>[param.id,effect?.params[param.id]?(0,ov.evalPropertyMod)(effect.params[param.id],time):param.default]));
  }
  function modAudioFx(layer,type){return layer.effects.find(effect=>effect.effectId===type)}
  function ModAudioFxHeader({layer,type,title,onExpand}){
    const effect=modAudioFx(layer,type),comp=(0,n.getActiveComp)(n.useEditor.getState().project),locked=(0,o.isLayerLockedIn)(layer,comp)||effect?.locked;
    return (0,r.jsxs)('div',{className:'flex items-center justify-between gap-2 py-1',children:[
      (0,r.jsx)('span',{className:'text-xs font-medium text-foreground',children:title}),
      (0,r.jsxs)('div',{className:'flex items-center gap-2',children:[onExpand&&(0,r.jsx)('button',{type:'button',className:'rounded border border-border px-2 py-0.5 text-[10px] text-muted-foreground hover:bg-accent hover:text-foreground',onClick:onExpand,children:'Expand',title:'Open a larger EQ editor'}),
        (0,r.jsx)('button',{type:'button',role:'switch','aria-checked':!!effect?.enabled,'aria-label':'Enable '+title,disabled:locked,onClick:()=>n.useEditor.getState().ensureAudioEffect(layer.id,type,!effect?.enabled),className:'shrink-0 rounded-full outline-none focus-visible:ring-1 focus-visible:ring-ring',children:(0,r.jsx)(t7.ToggleSwitch,{checked:!!effect?.enabled})})
      ]})
    ]});
  }
  function ModEqSpectrum({layerId,enabled,maxHz}){
    const path=(0,a.useRef)(null);
    (0,a.useEffect)(()=>{
      if(!enabled){path.current?.setAttribute('d','');return}
      const unwatch=modAudioIO.audioMonitor.watch(layerId);let frame=0,last=0;
      const draw=now=>{frame=requestAnimationFrame(draw);if(now-last<33||document.hidden)return;last=now;
        const reading=modAudioIO.audioMonitor.read(layerId);if(!reading){path.current?.setAttribute('d','');return}
        const points=[];for(let point=0;point<160;point++){const hz=20*Math.pow(maxHz/20,point/159),index=hz/reading.sampleRate*reading.fftSize,lower=Math.floor(index),frac=index-lower;
          const first=reading.data[Math.min(reading.data.length-1,Math.max(0,lower))],second=reading.data[Math.min(reading.data.length-1,Math.max(0,lower+1))];
          const db=Number.isFinite(first)&&Number.isFinite(second)?first+(second-first)*frac:-100;
          points.push((30+435*point/159).toFixed(2)+','+(16+176*Math.max(0,Math.min(1,-db/100))).toFixed(2));
        }path.current?.setAttribute('d','M30,192 L'+points.join(' L')+' L465,192 Z');
      };frame=requestAnimationFrame(draw);return()=>{cancelAnimationFrame(frame);unwatch()};
    },[layerId,enabled,maxHz]);
    return (0,r.jsx)('path',{ref:path,fill:'var(--primary)',fillOpacity:.13,stroke:'var(--primary)',strokeOpacity:.3,strokeWidth:.7,'aria-hidden':true});
  }
  function ModEqGraph({layer,effect,selected,onSelect,spectrum}){
    io();const svg=(0,a.useRef)(null),drag=(0,a.useRef)(null),wheel=(0,a.useRef)(null),live=(0,a.useRef)(null);
    const values=modAudioValues(effect),bands=modAudioDSP.parametricEqBands(values),enabled=!!effect?.enabled,comp=(0,n.getActiveComp)(n.useEditor.getState().project),locked=(0,o.isLayerLockedIn)(layer,comp)||effect?.locked;
    const signature=JSON.stringify(values),sampleRate=modAudioIO.audioMonitor.sampleRate;
    const response=(0,a.useMemo)(()=>enabled?modAudioDSP.parametricEqResponse(values,selected,sampleRate):{maxHz:Math.min(20000,sampleRate*.49),total:new Float32Array(240),band:new Float32Array(240)},[signature,selected,sampleRate,enabled]);
    const maxHz=response.maxHz,x=hz=>30+435*Math.log(Math.max(20,Math.min(maxHz,hz))/20)/Math.log(maxHz/20),y=db=>16+176*(24-Math.max(-24,Math.min(24,db)))/48;
    live.current={layer,effect,enabled,locked,bands,maxHz};
    const curve=array=>'M'+Array.from(array,(db,index)=>(30+435*index/(array.length-1)).toFixed(2)+','+y(db).toFixed(2)).join(' L');
    const update=(index,patch)=>{const current=live.current;if(!current.effect||!current.enabled||current.locked)return false;return n.useEditor.getState().setAudioEffectParams(current.layer.id,current.effect.id,Object.fromEntries(Object.entries(patch).map(([key,value])=>['b'+index+'_'+key,value])))};
    (0,a.useEffect)(()=>{
      const element=svg.current;if(!element)return;
      const scroll=event=>{const node=event.target.closest?.('[data-mod-eq-band]');if(!node||!live.current.enabled||live.current.locked)return;event.preventDefault();event.stopPropagation();
        const index=Number(node.dataset.modEqBand),band=live.current.bands[index];if(band.kind===1||band.kind===2)return;
        if(!wheel.current){(0,n.beginHistoryGesture)();wheel.current={timer:null}}
        clearTimeout(wheel.current.timer);update(index,{q:Math.max(.1,Math.min(18,band.q*Math.exp(-Math.sign(event.deltaY)*(event.shiftKey?.025:.1))))});
        wheel.current.timer=setTimeout(()=>{wheel.current=null;(0,n.endHistoryGesture)()},180);
      };element.addEventListener('wheel',scroll,{passive:false});return()=>{element.removeEventListener('wheel',scroll);if(wheel.current){clearTimeout(wheel.current.timer);wheel.current=null;(0,n.endHistoryGesture)()}drag.current?.finish(false)};
    },[]);
    const begin=(event,index)=>{
      onSelect(index);if(!enabled||locked||event.button!==0)return;event.preventDefault();event.stopPropagation();
      drag.current?.finish(false);const element=event.currentTarget,band=bands[index],pointer=event.pointerId,startX=event.clientX,startY=event.clientY;let raf=0,pending=null,closed=false,expectedVersion=n.useEditor.getState().docVersion;
      (0,n.beginHistoryGesture)();try{element.setPointerCapture(pointer)}catch{}
      const apply=()=>{raf=0;if(!pending||closed)return;const state=n.useEditor.getState();if(state.docVersion!==expectedVersion){finish(false);return}
        const rect=svg.current?.getBoundingClientRect();if(!rect?.width||!rect.height)return;
        const fine=pending.shiftKey?.15:1,dx=(pending.clientX-startX)*480/rect.width*fine,dy=(pending.clientY-startY)*220/rect.height*fine;
        const patch={freq:Math.max(20,Math.min(maxHz,band.frequency*Math.pow(maxHz/20,dx/435)))};
        if(band.kind<=2)patch.gain=Math.max(-24,Math.min(24,band.gain-dy*48/176));else patch.q=Math.max(.1,Math.min(18,band.q*Math.exp(-dy/80)));
        update(index,patch);expectedVersion=n.useEditor.getState().docVersion;
      };
      const move=event=>{if(event.pointerId!==pointer)return;pending={clientX:event.clientX,clientY:event.clientY,shiftKey:event.shiftKey};if(!raf)raf=requestAnimationFrame(apply)};
      const finish=commit=>{if(closed)return;if(commit&&pending)apply();if(closed)return;closed=true;if(raf)cancelAnimationFrame(raf);window.removeEventListener('pointermove',move);window.removeEventListener('pointerup',up);window.removeEventListener('pointercancel',cancel);window.removeEventListener('blur',cancel);drag.current=null;try{element.releasePointerCapture(pointer)}catch{}(0,n.endHistoryGesture)()};
      const up=event=>{if(event.pointerId===pointer){pending={clientX:event.clientX,clientY:event.clientY,shiftKey:event.shiftKey};finish(true)}},cancel=()=>finish(false);
      drag.current={finish};window.addEventListener('pointermove',move);window.addEventListener('pointerup',up);window.addEventListener('pointercancel',cancel);window.addEventListener('blur',cancel);
    };
    const reset=index=>(0,n.withHistoryGesture)(()=>update(index,{freq:[60,150,400,1000,2500,6000,12000][index],gain:0,q:.707}));
    const keys=(event,index)=>{if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(event.key)||!enabled||locked)return;event.preventDefault();event.stopPropagation();onSelect(index);const band=bands[index],fine=event.shiftKey;
      if(event.key==='ArrowLeft'||event.key==='ArrowRight')update(index,{freq:band.frequency*Math.pow(2,(event.key==='ArrowRight'?1:-1)/(fine?120:12))});
      else if(band.kind<=2)update(index,{gain:band.gain+(event.key==='ArrowUp'?1:-1)*(fine?.1:.5)});
      else update(index,{q:band.q*Math.exp((event.key==='ArrowUp'?1:-1)*(fine?.02:.1))});
    };
    return (0,r.jsxs)('svg',{ref:svg,viewBox:'0 0 480 220',className:'block w-full rounded-md border border-border bg-panel-deep',style:{touchAction:'none',minHeight:128},role:'group','aria-label':'Seven-band parametric equalizer. Drag frequency and gain; wheel adjusts Q; Shift for fine adjustment.',children:[
      (0,r.jsx)(ModEqSpectrum,{layerId:layer.id,enabled:spectrum,maxHz}),
      ...[-24,-12,0,12,24].map(db=>(0,r.jsxs)('g',{children:[(0,r.jsx)('line',{x1:30,x2:465,y1:y(db),y2:y(db),stroke:'var(--border)',strokeWidth:db===0?1.4:.6}),(0,r.jsx)('text',{x:25,y:y(db)+3,textAnchor:'end',fontSize:9,fill:'var(--muted-foreground)',children:db>0?'+'+db:String(db)})]},'db'+db)),
      ...[20,50,100,200,500,1000,2000,5000,10000,20000].filter(hz=>hz<=maxHz).map(hz=>(0,r.jsxs)('g',{children:[(0,r.jsx)('line',{x1:x(hz),x2:x(hz),y1:16,y2:192,stroke:'var(--border)',strokeWidth:.6}),(0,r.jsx)('text',{x:x(hz),y:207,textAnchor:'middle',fontSize:9,fill:'var(--muted-foreground)',children:hz>=1000?hz/1000+'k':String(hz)})]},'hz'+hz)),
      (0,r.jsx)('path',{d:curve(response.band),fill:'none',stroke:modEqColors[selected],strokeWidth:1,strokeOpacity:enabled?.7:.25,vectorEffect:'non-scaling-stroke'}),
      (0,r.jsx)('path',{d:curve(response.total),fill:'none',stroke:'var(--primary)',strokeWidth:1.8,vectorEffect:'non-scaling-stroke'}),
      ...bands.map(band=>(0,r.jsxs)('g',{'data-mod-eq-band':band.index,role:'slider',tabIndex:enabled&&!locked?0:-1,'aria-label':'EQ band '+(band.index+1)+', '+modEqTypeLabels[band.kind],'aria-valuetext':Math.round(band.frequency)+' Hz, '+band.gain.toFixed(1)+' dB, Q '+band.q.toFixed(2),style:{cursor:locked?'not-allowed':'move',opacity:enabled&&band.enabled?1:.35},onPointerDown:event=>begin(event,band.index),onDoubleClick:event=>{event.stopPropagation();reset(band.index)},onKeyDown:event=>keys(event,band.index),children:[
        (0,r.jsx)('circle',{cx:x(band.frequency),cy:y(band.kind<=2?band.gain:0),r:selected===band.index?10:8,fill:modEqColors[band.index],stroke:'#111',strokeWidth:2,vectorEffect:'non-scaling-stroke'}),
        (0,r.jsx)('text',{x:x(band.frequency),y:y(band.kind<=2?band.gain:0)+3.5,textAnchor:'middle',fontSize:10,fontWeight:600,fill:'#161616',style:{pointerEvents:'none'},children:band.index+1}),
        (0,r.jsx)('title',{children:'Band '+(band.index+1)+' · '+Math.round(band.frequency)+' Hz · '+band.gain.toFixed(1)+' dB · Q '+band.q.toFixed(2)+' — wheel: Q; double-click: reset'})
      ]},band.index)),
      !enabled&&(0,r.jsx)('text',{x:248,y:36,textAnchor:'middle',fontSize:11,fill:'var(--muted-foreground)',children:'EQ bypassed — enable above'})
    ]});
  }
  function ModParametricEQ({layer,expanded=false}){
    const [selected,setSelected]=(0,a.useState)(0),[spectrum,setSpectrum]=(0,a.useState)(false),[preset,setPreset]=(0,a.useState)('custom');
    const effect=modAudioFx(layer,'audio-parametric-eq'),values=modAudioValues(effect),band=modAudioDSP.parametricEqBands(values)[selected],base=effect?'effects.'+effect.id+'.b'+selected+'_':'',locked=(0,o.isLayerLockedIn)(layer,(0,n.getActiveComp)(n.useEditor.getState().project))||effect?.locked;
    const field=(key,label,extra={})=>effect&&(0,r.jsx)(df,{layer,path:base+key,label,disabled:locked||!effect.enabled,...extra},key);
    const applyPreset=name=>{if(name==='custom')return;setPreset(name);(0,n.withHistoryGesture)(()=>{const id=n.useEditor.getState().ensureAudioEffect(layer.id,'audio-parametric-eq',true);if(!id)return;const definition=modAudioDefs.EFFECTS_BY_ID.get('audio-parametric-eq'),params=Object.fromEntries(definition.params.map(param=>[param.id,param.default]));
      if(name==='lowcut'||name==='voice'){params.b0_type=3;params.b0_freq=name==='voice'?85:80;params.b0_slope=1}
      if(name==='voice'){params.b2_gain=-2;params.b2_freq=300;params.b4_gain=2;params.b4_freq=3000;params.b6_gain=1.5}
      if(name==='warm'){params.b0_gain=2;params.b6_gain=-1.5}
      if(name==='air'){params.b6_gain=3;params.b6_freq=10000}
      if(name==='telephone'){params.b0_type=3;params.b0_freq=300;params.b0_slope=1;params.b6_type=4;params.b6_freq=3400;params.b6_slope=1}
      n.useEditor.getState().setAudioEffectParams(layer.id,id,params);
    })};
    return (0,r.jsxs)('div',{className:'min-w-0',children:[
      (0,r.jsx)(ModAudioFxHeader,{layer,type:'audio-parametric-eq',title:'Parametric EQ · 7 bands',onExpand:expanded?null:()=>window.dispatchEvent(new CustomEvent('animoia:audio-eq-editor',{detail:layer.id}))}),
      (0,r.jsxs)('div',{className:'mb-2 flex items-center justify-between gap-2',children:[(0,r.jsx)(tA.ThemedSelect,{value:preset,options:[{value:'custom',label:'Preset…'},{value:'flat',label:'Flat / reset'},{value:'lowcut',label:'Low cut · 80 Hz'},{value:'voice',label:'Voice cleanup'},{value:'warm',label:'Warm'},{value:'air',label:'Air'},{value:'telephone',label:'Telephone'}],onChange:applyPreset,disabled:locked,ariaLabel:'EQ preset',className:'min-w-0 flex-1'}),(0,r.jsxs)('label',{className:'flex shrink-0 items-center gap-1 text-[10px] text-muted-foreground',children:[(0,r.jsx)('input',{type:'checkbox',checked:spectrum,onChange:event=>setSpectrum(event.target.checked),className:'accent-primary'}),'Spectrum']})]}),
      (0,r.jsxs)('div',{style:{display:expanded?'grid':'block',gridTemplateColumns:expanded?'minmax(0,1fr) 240px':void 0,gap:16},children:[
        (0,r.jsxs)('div',{className:'min-w-0',children:[(0,r.jsx)(ModEqGraph,{layer,effect,selected,onSelect:index=>{setSelected(index);setPreset('custom')},spectrum}),(0,r.jsx)('p',{className:'mt-1 text-[10px] leading-relaxed text-muted-foreground',children:spectrum?'Shaded: input spectrum (dBFS). Curve: filter gain (dB). Play to view spectrum.':'Drag nodes: frequency/gain. Wheel: Q. Shift: fine. Double-click: reset band.'})]}),
        (0,r.jsxs)('div',{className:'min-w-0',children:[(0,r.jsx)('div',{className:'my-2 flex items-center justify-between gap-1',children:Array.from({length:7},(_,index)=>(0,r.jsx)('button',{type:'button',onClick:()=>setSelected(index),'aria-label':'Select EQ band '+(index+1),'aria-pressed':selected===index,style:{width:23,height:23,borderRadius:999,border:'2px solid '+(selected===index?modEqColors[index]:'transparent'),color:modEqColors[index],background:'var(--panel-deep)',fontSize:11},children:index+1},index))}),
          effect?(0,r.jsxs)(r.Fragment,{children:[field('enabled','Band '+(selected+1)+' enabled',{checkbox:true}),field('type','Filter',{options:modEqTypeLabels}),field('freq','Frequency',{min:20,max:20000,unit:' Hz',perPixel:10}),field('gain','Gain',{min:-24,max:24,unit:' dB',perPixel:.1,disabled:locked||!effect.enabled||band.kind>2}),field('q','Q',{min:.1,max:18,perPixel:.01,step:.01,disabled:locked||!effect.enabled||band.kind===1||band.kind===2}), (band.kind===3||band.kind===4)&&field('slope','Slope',{options:['12 dB/oct','24 dB/oct','36 dB/oct','48 dB/oct']}),(0,r.jsx)(df,{layer,path:'effects.'+effect.id+'.outputGain',label:'Output',unit:' dB',min:-24,max:24,perPixel:.1,disabled:locked||!effect.enabled})]}):(0,r.jsx)('p',{className:'py-2 text-xs text-muted-foreground',children:'Enable EQ to edit bands and automate filter parameters.'})
        ]})
      ]})
    ]});
  }
  function ModAudioEffectControls({layer,type,title,rows}){
    const effect=modAudioFx(layer,type),[open,setOpen]=(0,a.useState)(false),locked=(0,o.isLayerLockedIn)(layer,(0,n.getActiveComp)(n.useEditor.getState().project))||effect?.locked;
    return (0,r.jsxs)('div',{className:'mt-3 border-t border-border pt-2',children:[(0,r.jsx)(ModAudioFxHeader,{layer,type,title}),
      (0,r.jsx)('button',{type:'button',onClick:()=>setOpen(value=>!value),'aria-expanded':open,className:'mb-1 text-[10px] text-muted-foreground hover:text-foreground',children:open?'▾ Parameters':'▸ Parameters'}),
      open&&effect&&rows.map(([key,label,extra])=>(0,r.jsx)(df,{layer,path:'effects.'+effect.id+'.'+key,label,disabled:locked||!effect.enabled,...extra},key)),
      open&&!effect&&(0,r.jsx)('p',{className:'text-xs text-muted-foreground',children:'Enable '+title.toLowerCase()+' to edit its parameters.'})
    ]});
  }
  function ModAudioTimeControls({layer}){
    const settings=layer.props[layer.props.type].modPlayback??{rate:1,mode:'resample',quality:'high'},[rate,setRate]=(0,a.useState)((settings.rate??1)*100),[ripple,setRipple]=(0,a.useState)(true);
    (0,a.useEffect)(()=>setRate((settings.rate??1)*100),[layer.id,settings.rate]);
    const locked=(0,o.isLayerLockedIn)(layer,(0,n.getActiveComp)(n.useEditor.getState().project)),custom=!!layer.props[layer.props.type].timeRemap;
    const set=patch=>{if(!n.useEditor.getState().setClipPlayback(layer.id,patch))n1('Cannot retime: check source duration, linked clips, custom Time Remap and locked tracks.','info')};
    return (0,r.jsxs)('div',{className:'mt-3 border-t border-border pt-2',children:[(0,r.jsx)('h4',{className:'mb-2 text-xs font-medium',children:'Speed & time stretch'}),
      (0,r.jsxs)('div',{className:'flex items-center justify-between gap-2 text-xs text-muted-foreground',children:['Speed',(0,r.jsx)(t6.ScrubInput,{value:rate,onChange:setRate,min:25,max:400,perPixel:.5,step:1,unit:'%',label:'Clip playback speed',disabled:locked||custom}),(0,r.jsx)('button',{type:'button',disabled:locked||custom||Math.abs(rate-(settings.rate??1)*100)<.001,onClick:()=>set({rate:rate/100,resize:ripple}),className:'rounded border border-border px-2 py-1 text-[10px] hover:bg-accent disabled:opacity-40',children:'Apply'})]}),
      (0,r.jsxs)('label',{className:'my-2 flex items-center gap-2 text-[10px] text-muted-foreground',children:[(0,r.jsx)('input',{type:'checkbox',checked:ripple,disabled:locked||custom,onChange:event=>setRipple(event.target.checked),className:'accent-primary'}),'Adjust clip length / ripple following clips']}),
      (0,r.jsx)(tA.ThemedSelect,{value:settings.mode??'resample',options:[{value:'resample',label:'Resample · pitch follows speed'},{value:'stretch',label:'Granular stretch · preserve pitch'}],onChange:mode=>set({mode}),disabled:locked||custom,ariaLabel:'Audio time processing',className:'w-full'}),
      settings.mode==='stretch'&&(0,r.jsxs)('label',{className:'my-2 flex items-center gap-2 text-[10px] text-muted-foreground',children:[(0,r.jsx)('input',{type:'checkbox',checked:settings.quality!=='economy',disabled:locked||custom,onChange:event=>set({quality:event.target.checked?'high':'economy'}),className:'accent-primary'}),'Higher quality · four overlapping grains']}),
      (0,r.jsx)('p',{className:'mt-1 text-[10px] leading-relaxed text-muted-foreground',children:custom?'Custom Time Remap controls this clip. Disable it before using constant speed.':settings.mode==='stretch'?'Granular pitch compensation, shared by preview and export. Large changes can color transients.':'25–400%. Linked clips retain sync. Uncheck ripple to keep block length; source limits still apply.'})
    ]});
  }
  function ModAdvancedAudioProperties({layer}){
    return (0,r.jsxs)('div',{className:'mt-3 border-t border-border pt-2',children:[
      (0,r.jsx)(ModParametricEQ,{layer}),
      (0,r.jsx)(ModAudioEffectControls,{layer,type:'audio-compressor',title:'Dynamics · compressor',rows:[['threshold','Threshold',{min:-60,max:0,unit:' dB',perPixel:.25}],['ratio','Ratio',{min:1,max:20,perPixel:.1}],['knee','Knee',{min:0,max:40,unit:' dB',perPixel:.25}],['attack','Attack',{min:.1,max:1000,unit:' ms',perPixel:1}],['release','Release',{min:10,max:1000,unit:' ms',perPixel:2}],['makeup','Makeup',{min:-24,max:24,unit:' dB',perPixel:.1}],['mix','Mix',{min:0,max:100,unit:'%',perPixel:.5}]]}),
      (0,r.jsx)(ModAudioEffectControls,{layer,type:'audio-pan',title:'Stereo image',rows:[['pan','Pan',{min:-100,max:100,unit:'%',perPixel:.5}],['width','Width',{min:0,max:200,unit:'%',perPixel:.5}]]}),
      (0,r.jsx)(ModAudioEffectControls,{layer,type:'audio-pitch',title:'Pitch · independent',rows:[['semitones','Semitones',{min:-24,max:24,perPixel:.05,integer:true}],['cents','Fine',{min:-100,max:100,unit:' ct',perPixel:.5}],['highQuality','High quality',{checkbox:true}]]}),
      (0,r.jsx)(ModAudioTimeControls,{layer})
    ]});
  }
  function ModAudioEqDialog(){
    const [id,setId]=(0,a.useState)(null),close=(0,a.useRef)(null),layer=(0,n.useEditor)(state=>id?(0,n.findLayer)((0,n.getActiveComp)(state.project),id):null);
    (0,ef.useModalShortcutGuard)(!!layer);
    (0,a.useEffect)(()=>{const open=event=>setId(event.detail);window.addEventListener('animoia:audio-eq-editor',open);return()=>window.removeEventListener('animoia:audio-eq-editor',open)},[]);
    (0,a.useEffect)(()=>{if(!layer)return;const previous=document.activeElement;close.current?.focus();const key=event=>{if(event.key==='Escape'){event.preventDefault();setId(null)}};window.addEventListener('keydown',key);return()=>{window.removeEventListener('keydown',key);previous?.isConnected&&previous.focus?.()}},[!!layer]);
    if(!layer)return null;
    return (0,r.jsx)('div',{className:'fixed inset-0 z-50 flex items-center justify-center bg-background/80 p-4 backdrop-blur-sm modal-appear',role:'dialog','aria-modal':'true','aria-label':'Parametric EQ editor',onClick:()=>setId(null),children:(0,r.jsxs)('div',{className:'rounded-xl border border-border bg-card shadow-2xl',style:{width:'min(960px,calc(100vw - 32px))',maxHeight:'85vh',overflowY:'auto'},onClick:event=>event.stopPropagation(),children:[
      (0,r.jsxs)('div',{'data-window-header':true,className:'flex h-10 items-center justify-between border-b border-border bg-panel-deep pl-4 pr-2',children:[(0,r.jsx)('h2',{className:'truncate text-xs font-medium',children:'Parametric EQ · '+layer.name}),(0,r.jsx)('button',{ref:close,type:'button',onClick:()=>setId(null),'aria-label':'Close EQ editor',className:'flex size-7 items-center justify-center rounded text-muted-foreground hover:bg-accent',children:(0,r.jsx)(e$.X,{className:'size-4'})})]}),
      (0,r.jsx)('div',{className:'p-4',children:(0,r.jsx)(ModParametricEQ,{layer,expanded:true})})
    ]})});
  }
`;
replace('  function ModCostProfile() {',helpers+'\n  function ModCostProfile() {');
replace('searchLabels: ["Volume", "Bass", "Treble"],','searchLabels: ["Volume", "Bass", "Treble", "Parametric EQ", "Compressor", "Stereo", "Pitch", "Speed", "Time stretch"],');
const sectionStart=source.indexOf('              title: "Audio",',source.indexOf('"video" === y.props.type && y.props.video.tracking'));
if(sectionStart<0)throw Error('Audio property section missing');const sectionEnd=source.indexOf('          })(), (0, r.jsxs)("div",',sectionStart);if(sectionEnd<0)throw Error('Audio property section end missing');
let section=source.slice(sectionStart,sectionEnd);if(section.split('              })]').length!==2)throw Error('Audio section children changed');section=section.replace('              })]','              }), (0,r.jsx)(ModAdvancedAudioProperties,{layer:y})]');source=source.slice(0,sectionStart)+section+source.slice(sectionEnd);
replace('(0,r.jsx)(ModAudioTransitionDialog,{}),','(0,r.jsx)(ModAudioTransitionDialog,{}), (0,r.jsx)(ModAudioEqDialog,{}),');
replace('linear-gradient(to top right,rgba(0,0,0,.55) 49%,transparent 51%)','linear-gradient(to bottom right,rgba(0,0,0,.55) 49%,transparent 51%)');
replace('linear-gradient(to top left,rgba(0,0,0,.55) 49%,transparent 51%)','linear-gradient(to bottom left,rgba(0,0,0,.55) 49%,transparent 51%)');
replace('Math.max(4,(fade[edge]??0)*pxPerSec-4),opacity:selected||preview?1:.65','Math.max(3,(fade[edge]??0)*pxPerSec-5),opacity:1');
replace("className:'pointer-events-none absolute right-2 bottom-0 text-[9px] text-white'","className:'pointer-events-none absolute right-2 top-0 text-[9px] text-white'");
parser.parseExpression(source);fs.writeFileSync(file,source);
const css=root+'/src/out/_next/static/chunks/413_6ho4-e2ke.css';let styles=fs.readFileSync(css,'utf8');
const old='top:1px;width:8px;height:8px;z-index:6;border:1px solid rgba(0,0,0,.6);border-radius:2px;background:#fff;';
if(styles.split(old).length!==2)throw Error('Fade handle CSS changed');styles=styles.replace(old,'top:1px;width:10px;height:10px;z-index:6;border:2px solid #080808;border-radius:999px;background:#fff;');fs.writeFileSync(css,styles);
console.log('Graph EQ, presets, enlarged editor, dynamics/stereo/pitch/time controls and circular fade handles integrated.');
