const fs=require('fs'),path=require('path');
const root=path.resolve(__dirname,'../..'),parser=require(root+'/runtime/resources/app/node_modules/@babel/parser');
const file=root+'/src/modules/2mb3uhak2l-1d/module-76535--Editor.js';let source=fs.readFileSync(file,'utf8');
function replace(a,b){if(source.split(a).length!==2)throw Error('Ambiguous/missing '+a.slice(0,100));source=source.replace(a,b)}
const helpers=String.raw`
  function modTimelineCommand(action) {
    const state=n.useEditor.getState(),ids=state.selectedLayerIds;
    const okay=action==='rippleDelete'?state.rippleDeleteLayers(ids):action==='rippleIn'?state.rippleTrimLayers(ids,'in',state.currentTime):action==='rippleOut'?state.rippleTrimLayers(ids,'out',state.currentTime):action==='link'?state.linkTimelineClips(ids):action==='unlink'?state.unlinkTimelineClips(ids):action==='crossfade'?state.crossfadeTimelineClips(ids):action==='clearFades'?state.clearTimelineAudioFades(ids):false;
    if(okay===false)n1(action==='crossfade'?'Select adjacent audio/video clips on one track with source handles before and after the cut. Time-remapped clips cannot use this crossfade.':'Edit unavailable: check the selection, locked tracks and media limits.','info');
    return okay;
  }
  function modTimelineEditingMenu() {
    const state=n.useEditor.getState(),comp=(0,n.getActiveComp)(state.project),ids=state.selectedLayerIds;
    const disabled=!ids.length||ids.some(id=>{const clip=(0,n.findLayer)(comp,id);return !clip||(0,o.isLayerLockedIn)(clip,comp)});
    const row=(label,action,shortcut)=>({label,disabled,shortcut:shortcut?(0,rs.shortcutLabel)(shortcut):void 0,onSelect:()=>modTimelineCommand(action)});
    return {type:'submenu',label:'Timeline editing',items:[
      row('Ripple delete (selected tracks)','rippleDelete','timeline.rippleDelete'),
      row('Ripple trim start to playhead','rippleIn','timeline.rippleIn'),
      row('Ripple trim end to playhead','rippleOut','timeline.rippleOut'),
      {type:'separator'},row('Link selected clips','link','timeline.link'),row('Unlink selected clips','unlink','timeline.unlink'),
      {type:'separator'},row('Audio crossfade at selected cuts','crossfade','timeline.crossfade'),row('Clear fades / crossfades','clearFades')
    ]};
  }
  function ModTimelineEditMode() {
    const mode=(0,n.useEditor)(state=>state.modTimelineEditMode);
    return (0,r.jsx)(tA.ThemedSelect,{value:mode,options:[{value:'overwrite',label:'Overwrite'},{value:'insert',label:'Insert'}],onChange:value=>n.useEditor.getState().setTimelineEditMode(value),ariaLabel:'Timeline edit mode for dragging and pasting clips',className:'w-24',title:'Overwrite replaces covered footage. Insert opens space on destination tracks.'});
  }
  function ModClipFadeHandles({clip,pxPerSec,locked,selected}) {
    const [preview,setPreview]=(0,a.useState)(null),drag=(0,a.useRef)(null);
    (0,a.useEffect)(()=>()=>drag.current?.cancel(),[]);
    if(!['audio','video','precomp'].includes(clip.props.type)||clip.audio===false)return null;
    const duration=clip.outPoint-clip.inPoint,fade=preview??clip.modAudioFades??{in:0,out:0};
    const begin=(event,edge)=>{
      if(locked||event.button!==0)return;event.preventDefault();event.stopPropagation();
      const state=n.useEditor.getState(),version=state.docVersion,comp=(0,n.getActiveComp)(state.project),pointer=event.pointerId,startX=event.clientX;
      const original={in:clip.modAudioFades?.in??0,out:clip.modAudioFades?.out??0},other=edge==='in'?'out':'in';
      let value=original[edge];const element=event.currentTarget;
      try{element.setPointerCapture(pointer)}catch{}
      const move=event=>{if(event.pointerId!==pointer)return;event.stopPropagation();value=Math.max(0,Math.min(duration-original[other],Math.round((original[edge]+(event.clientX-startX)/pxPerSec*(edge==='in'?1:-1))*comp.fps)/comp.fps));setPreview({...original,[edge]:value})};
      const clean=()=>{window.removeEventListener('pointermove',move);window.removeEventListener('pointerup',up);window.removeEventListener('pointercancel',cancel);window.removeEventListener('blur',cancel);drag.current=null;setPreview(null);try{element.releasePointerCapture(pointer)}catch{}};
      const cancel=()=>clean(),up=event=>{if(event.pointerId!==pointer)return;move(event);clean();const current=n.useEditor.getState();if(current.docVersion===version)current.setClipAudioFade(clip.id,edge,value);else n1('The clip changed during the fade edit. The edit was cancelled.','info')};
      drag.current={cancel};window.addEventListener('pointermove',move);window.addEventListener('pointerup',up);window.addEventListener('pointercancel',cancel);window.addEventListener('blur',cancel);
    };
    const indicator=(edge,seconds)=>(0,r.jsx)('div',{'aria-hidden':true,className:'pointer-events-none absolute inset-y-0',style:{[edge==='in'?'left':'right']:0,width:Math.max(0,seconds*pxPerSec),background:edge==='in'?'linear-gradient(to top right,rgba(0,0,0,.55) 49%,transparent 51%)':'linear-gradient(to top left,rgba(0,0,0,.55) 49%,transparent 51%)'}});
    const handle=edge=>(0,r.jsx)('button',{type:'button',disabled:locked,'aria-label':edge==='in'?'Audio fade in':'Audio fade out',title:(edge==='in'?'Fade in: ':'Fade out: ')+(fade[edge]??0).toFixed(2)+' s — drag, arrows: one frame, double-click: reset',className:'mod-audio-fade-handle',style:{[edge==='in'?'left':'right']:Math.max(4,(fade[edge]??0)*pxPerSec-4),opacity:selected||preview?1:.65},onPointerDown:event=>begin(event,edge),onDoubleClick:event=>{event.stopPropagation();n.useEditor.getState().setClipAudioFade(clip.id,edge,0)},onKeyDown:event=>{if(!['ArrowLeft','ArrowRight'].includes(event.key))return;event.preventDefault();event.stopPropagation();const comp=(0,n.getActiveComp)(n.useEditor.getState().project);n.useEditor.getState().setClipAudioFade(clip.id,edge,(fade[edge]??0)+(event.key==='ArrowRight'?1:-1)*(edge==='in'?1:-1)/comp.fps)}} ,edge);
    return (0,r.jsxs)(r.Fragment,{children:[indicator('in',fade.in??0),indicator('out',fade.out??0),handle('in'),handle('out'),clip.modAudioCrossfade&&(0,r.jsx)('span',{className:'pointer-events-none absolute right-2 bottom-0 text-[9px] text-white',title:'Equal-power audio crossfade: '+clip.modAudioCrossfade.duration.toFixed(2)+' s',children:'⋈'})]});
  }
  function ModCostProfile() {
    const prefs=useModPlaybackPreferences(),[stats,setStats]=(0,a.useState)(()=>globalThis.AnimoiaPlayback.metrics().costProfile);
    (0,a.useEffect)(()=>{if(!prefs.profileCosts){setStats(null);return}const update=()=>setStats(globalThis.AnimoiaPlayback.metrics().costProfile);update();const timer=setInterval(update,1000);return()=>clearInterval(timer)},[prefs.profileCosts]);
    if(!prefs.profileCosts)return null;
    if(!stats?.layers?.length)return (0,r.jsx)('p',{className:'text-xs text-muted-foreground',children:'Play or scrub the preview to measure layer and effect costs. Cached frames need no new rendering.'});
    const table=(title,rows)=>(0,r.jsxs)('div',{className:'mt-3',children:[(0,r.jsx)('h5',{className:'mb-1 text-xs font-medium',children:title}),(0,r.jsxs)('table',{className:'w-full text-xs tabular-nums',children:[(0,r.jsx)('thead',{children:(0,r.jsxs)('tr',{children:[(0,r.jsx)('th',{className:'text-left font-normal',children:'Name'}),(0,r.jsx)('th',{className:'text-right font-normal',children:'ms / rendered frame'})]})}),(0,r.jsx)('tbody',{children:rows.slice(0,12).map(row=>(0,r.jsxs)('tr',{children:[(0,r.jsx)('td',{className:'max-w-56 truncate pr-3',title:row.name,children:row.name}),(0,r.jsx)('td',{className:'text-right',children:row.ms.toFixed(2)})]},row.id))})]})]});
    return (0,r.jsxs)('section',{className:'rounded-md border border-border p-3',children:[(0,r.jsx)('p',{className:'text-[10px] text-muted-foreground',children:'Preview CPU submission cost, including driver waits. GPU execution is asynchronous; these are not GPU timings. Layer totals include effects; do not add both tables. Last '+stats.frames+' rendered frames.'}),table('Layers: raster + effects',stats.layers),table('Effects',stats.effects)]});
  }
`;
replace('  function ModWorkflowSettings() {',helpers+'\n  function ModWorkflowSettings() {');
replace("toggle('showStats', 'Show playback statistics', 'Display presented FPS and active preview resolution beside the preview controls.'), (0, r.jsx)(ModPlaybackDiagnostics, {})", "toggle('showStats', 'Show playback statistics', 'Display presented FPS and active preview resolution beside the preview controls.'), toggle('profileCosts', 'Profile layer and effect costs', 'Measure preview rendering work. Disable when finished to remove measurement overhead.'), (0, r.jsx)(ModPlaybackDiagnostics, {}), (0,r.jsx)(ModCostProfile,{})");
replace('        let i = n.useEditor.getState().selectedLayerIds;','        const linkedState=n.useEditor.getState();\n        let i = linkedState.linkedTimelineIds(linkedState.selectedLayerIds.includes(e.id)?linkedState.selectedLayerIds:[e.id]);');
replace('        (0, r4.openContextMenu)(t, [...modTrackMenuItems({','        (0, r4.openContextMenu)(t, [modTimelineEditingMenu(), ...modTrackMenuItems({');
replace('          }), (0, r.jsx)(ModSimulationButton, {}), (0, r.jsx)(ModAddTrackButton, {}),','          }), (0, r.jsx)(ModTimelineEditMode, {}), (0, r.jsx)(ModSimulationButton, {}), (0, r.jsx)(ModAddTrackButton, {}),');
replace('            }), !1 !== e.audio && eQ && (0, r.jsx)(c5, {','            }), (0,r.jsx)(ModClipFadeHandles,{clip:e,pxPerSec:i,locked:ea,selected:v}), !1 !== e.audio && eQ && (0, r.jsx)(c5, {');
replace('            } else if ((0, rs.matchesShortcut)(e, "timeline.split")) {',`            } else if (['timeline.rippleDelete','timeline.rippleIn','timeline.rippleOut','timeline.link','timeline.unlink','timeline.crossfade'].some(id=>(0,rs.matchesShortcut)(e,id))) {
              if((0,s.getSelectScope)()!=='layers')return;e.preventDefault();
              const actions={'timeline.rippleDelete':'rippleDelete','timeline.rippleIn':'rippleIn','timeline.rippleOut':'rippleOut','timeline.link':'link','timeline.unlink':'unlink','timeline.crossfade':'crossfade'};
              for(const [id,action] of Object.entries(actions))if((0,rs.matchesShortcut)(e,id)){modTimelineCommand(action);break}
            } else if ((0, rs.matchesShortcut)(e, "timeline.split")) {`);
parser.parseExpression(source);fs.writeFileSync(file,source);
const css=root+'/src/out/_next/static/chunks/413_6ho4-e2ke.css';
fs.appendFileSync(css,'\n/* Native timeline audio fade controls. */\n.mod-audio-fade-handle{position:absolute;top:1px;width:8px;height:8px;z-index:6;border:1px solid rgba(0,0,0,.6);border-radius:2px;background:#fff;cursor:ew-resize;padding:0;touch-action:none}.mod-audio-fade-handle:hover,.mod-audio-fade-handle:focus-visible{opacity:1!important;outline:1px solid var(--primary);outline-offset:1px}.mod-audio-fade-handle:disabled{cursor:not-allowed}\n');
const shortcutFile=root+'/src/modules/2g4d3tj25w7nv/module-55836_30488--isMac-MAX_SHORTCUTS_PER_ACTION.js';
let shortcuts=fs.readFileSync(shortcutFile,'utf8'),ast=parser.parseExpression(shortcuts),array;
function walk(node){if(!node||typeof node!=='object')return;if(node.type==='VariableDeclarator'&&node.id?.name==='a'&&node.init?.type==='ArrayExpression')array=node.init;for(const child of Object.values(node))if(Array.isArray(child))child.forEach(walk);else if(child&&typeof child==='object')walk(child)}walk(ast);if(!array)throw Error('No shortcut registry');
const additions=[['timeline.rippleDelete','Ripple delete','Shift+Delete','Delete selected clips and close gaps on their tracks'],['timeline.rippleIn','Ripple trim start to playhead','Mod+Alt+BracketLeft','Trim source start and close the gap'],['timeline.rippleOut','Ripple trim end to playhead','Mod+Alt+BracketRight','Trim end and shift following clips'],['timeline.link','Link clips','Mod+Alt+KeyL','Move and edit linked clips together'],['timeline.unlink','Unlink clips','Mod+Alt+Shift+KeyL','Remove clip links'],['timeline.crossfade','Audio crossfade',[],'Equal-power crossfade across adjacent cuts with available source handles']];
const code=additions.map(([id,name,keys,description])=>'o('+[id,name,'Timeline',keys,description].map(JSON.stringify).join(',')+')').join(',');
shortcuts=shortcuts.slice(0,array.end-1)+','+code+shortcuts.slice(array.end-1);parser.parseExpression(shortcuts);fs.writeFileSync(shortcutFile,shortcuts);console.log('Native menus, shortcuts, edit mode, audio handles and cost panel integrated.');
