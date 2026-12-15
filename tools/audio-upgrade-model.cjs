// One-time source migration. Canonical code lives in src/ after this script runs.
const fs=require('fs'),path=require('path');
const root=path.resolve(__dirname,'..'),parser=require(root+'/runtime/resources/app/node_modules/@babel/parser');
const model=root+'/src/modules/373tl56ksg-q9/module-62749_64453_78502--beginHistoryGesture-decomposeSpaceMatr.js';let source=fs.readFileSync(model,'utf8');
function replace(a,b){if(source.split(a).length!==2)throw Error('Target missing/ambiguous: '+a.slice(0,90));source=source.replace(a,b)}
const num=(id,name,min,max,value,step=.1)=>({id,name,type:'number',min,max,step,default:value});
const eqParams=[];
for(let band=0;band<7;band++){
  const prefix='b'+band+'_',label='Band '+(band+1)+' ';
  eqParams.push({id:prefix+'enabled',name:label+'Enabled',type:'checkbox',default:1},
    {id:prefix+'type',name:label+'Type',type:'enum',options:['Bell','Low shelf','High shelf','High pass','Low pass','Notch','Band pass'],default:band===0?1:band===6?2:0},
    num(prefix+'freq',label+'Frequency (Hz)',20,20000,[60,150,400,1000,2500,6000,12000][band],1),
    num(prefix+'gain',label+'Gain (dB)',-24,24,0),num(prefix+'q',label+'Q',.1,18,.707,.01),
    {id:prefix+'slope',name:label+'Cut Slope',type:'enum',options:['12 dB/oct','24 dB/oct','36 dB/oct','48 dB/oct'],default:0});
}
eqParams.push(num('outputGain','Output (dB)',-24,24,0));
const effects=[{id:'audio-parametric-eq',name:'Parametric EQ · 7 bands',category:'Audio',audioOnly:true,params:eqParams,passes:[]},
  {id:'audio-compressor',name:'Compressor',category:'Audio',audioOnly:true,params:[num('threshold','Threshold (dB)',-60,0,-18),num('ratio','Ratio',1,20,4),num('knee','Knee (dB)',0,40,6),num('attack','Attack (ms)',.1,1000,10),num('release','Release (ms)',10,1000,100),num('makeup','Makeup (dB)',-24,24,0),num('mix','Mix (%)',0,100,100,1)],passes:[]}];
replace('  let sf = new Map(sd.map(e => [e.id, e]));','  sd.push(...'+JSON.stringify(effects,null,2)+');\n  let sf = new Map(sd.map(e => [e.id, e]));');
replace('    return r ? Math.max(0, rO(r, t)) : null;',`    if(r)return Math.max(0,rO(r,t));
    const rate=modClipPlaybackRate(e);return rate!==1?Math.max(0,p0(e)+(t-e.inPoint)*rate):null;`);
replace('    if (!r) return null;\n    let a = 1 / 120,','    if (!r) return modClipPlaybackRate(e)!==1?modClipPlaybackRate(e):null;\n    let a = 1 / 120,');
replace('  function p0(e) {',`  function modClipPlaybackRate(clip){
    const rate=Number(clip.props[clip.props.type]?.modPlayback?.rate??1);return Number.isFinite(rate)?Math.max(.25,Math.min(4,rate)):1;
  }
  function modAdvanceClipSource(clip,seconds){p1(clip,Math.max(0,p0(clip)+seconds*modClipPlaybackRate(clip)))}
  function p0(e) {`);
replace('    let i = e.inPoint - p0(e);\n    return {\n      start: i,\n      end: i + r,\n      duration: r','    const rate=modClipPlaybackRate(e);\n    let i = e.inPoint - p0(e)/rate;\n    return {\n      start: i,\n      end: i + r/rate,\n      duration: r/rate');
replace('p1(clip, Math.max(0, p0(clip) + delta))','modAdvanceClipSource(clip,delta)');
replace('p1(r, Math.max(0, p0(r) + t))','modAdvanceClipSource(r,t)');
replace('p1(right,p0(right)+offset)','modAdvanceClipSource(right,offset)');
replace('p1(clip,Math.max(0,p0(clip)+delta))','modAdvanceClipSource(clip,delta)');
replace('p1(t, Math.max(0, p0(t) + a))','modAdvanceClipSource(t,a)');
replace('const after=leftAsset.duration-p0(left)-(left.outPoint-left.inPoint),before=p0(right);','const leftRate=modClipPlaybackRate(left),rightRate=modClipPlaybackRate(right);\n    const after=(leftAsset.duration-p0(left))/leftRate-(left.outPoint-left.inPoint),before=p0(right)/rightRate;');
const actions=String.raw`
      setClipPlayback: (id,patch) => {
        const state=t(),comp=cY(state.project),anchor=cK(comp,id);
        if(!anchor||tc(anchor,comp)||!['audio','video','precomp'].includes(anchor.props.type))return false;
        const current=anchor.props[anchor.props.type].modPlayback??{rate:1,mode:'resample',quality:'high'};
        const requested=patch.rate??current.rate;
        if(!Number.isFinite(requested)||requested<.25||requested>4||patch.mode&&!['stretch','resample'].includes(patch.mode)||patch.quality&&!['high','economy'].includes(patch.quality))return false;
        const rateChanged=Math.abs(requested-(current.rate??1))>1e-8;
        const targets=rateChanged?modLinkedIds(comp,[id]).map(id=>cK(comp,id)):[anchor],plans=[],moves=[];
        for(const clip of targets){
          if(!clip||tc(clip,comp)||!['audio','video','precomp'].includes(clip.props.type))return false;
          const props=clip.props[clip.props.type];if(rateChanged&&props.timeRemap)return false;
          const oldRate=modClipPlaybackRate(clip),oldDuration=clip.outPoint-clip.inPoint,sourceSpan=oldDuration*oldRate;
          const duration=rateChanged&&patch.resize!==false?Math.max(1,Math.round(sourceSpan/requested*comp.fps))/comp.fps:oldDuration;
          const rate=rateChanged&&patch.resize!==false?sourceSpan/duration:requested;
          if(rate<.25-1e-7||rate>4+1e-7)return false;
          const asset=clip.props.type==='precomp'?state.project.compositions.find(item=>item.id===props.compId):state.project.assets.find(item=>item.id===props.assetId);
          if(rateChanged&&(!asset||!Number.isFinite(asset.duration)||p0(clip)+duration*rate>asset.duration+1e-6))return false;
          const delta=duration-oldDuration,followers=comp.layers.filter(other=>other.id!==clip.id&&modTrackOf(other)===modTrackOf(clip)&&other.inPoint>=clip.outPoint-1e-8);
          if(Math.abs(delta)>1e-8){if(followers.some(other=>tc(other,comp)))return false;for(const other of followers)moves.push({id:other.id,delta})}
          plans.push({id:clip.id,rate,duration,mode:patch.mode??props.modPlayback?.mode??'resample',quality:patch.quality??props.modPlayback?.quality??'high'});
        }
        if(new Set(targets.map(modTrackOf)).size!==targets.length||!modLinkedDeltasValid(comp,moves,new Set(targets.map(clip=>clip.id))))return false;
        if(!rateChanged&&current.mode===(patch.mode??current.mode)&&current.quality===(patch.quality??current.quality))return true;
        modCommitTimeline(t,e,(state,comp)=>{
          for(const plan of plans){const clip=cK(comp,plan.id);clip.props[clip.props.type].modPlayback={rate:plan.rate,mode:plan.mode,quality:plan.quality};clip.outPoint=clip.inPoint+plan.duration}
          for(const move of moves)dy(cK(comp,move.id),move.delta);
        });return true;
      },
`;
replace("      modTimelineEditMode: 'overwrite',",actions+"\n      modTimelineEditMode: 'overwrite',");
parser.parseExpression(source);fs.writeFileSync(model,source);console.log('Audio effect definitions, source-time rate and transactional retime action integrated.');
