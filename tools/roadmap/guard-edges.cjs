const fs=require('fs'),path=require('path');
const root=path.resolve(__dirname,'../..'),parser=require(root+'/runtime/resources/app/node_modules/@babel/parser');
const file=root+'/src/modules/373tl56ksg-q9/module-62749_64453_78502--beginHistoryGesture-decomposeSpaceMatr.js';let source=fs.readFileSync(file,'utf8');
function replace(a,b){if(source.split(a).length!==2)throw Error('Ambiguous/missing '+a.slice(0,100));source=source.replace(a,b)}
replace('    const ranges = modInsertionRanges(sources.map',`    for(let index=0;index<sources.length;index++)for(const other of sources.slice(index+1)){
      const clip=sources[index];if(mapping.get(modTrackOf(clip))===mapping.get(modTrackOf(other))&&clip.inPoint<other.outPoint-1e-8&&clip.outPoint>other.inPoint+1e-8)return null;
    }
    const ranges = modInsertionRanges(sources.map`);
const trimStart=source.indexOf('  function modPlanTimelineTrim('),trimEnd=source.indexOf('  function modTrimLimit(',trimStart);
if(trimStart<0||trimEnd<0)throw Error('Trim planner missing');
let trim=source.slice(trimStart,trimEnd);
const tail='    return plans;';if(trim.split(tail).length!==2)throw Error('Trim planner tail changed');
trim=trim.replace(tail,String.raw`
    const groups=new Map();for(const plan of plans){const clip=cK(comp,plan.id);if(!clip.modLinkGroup)continue;
      if(!groups.has(clip.modLinkGroup))groups.set(clip.modLinkGroup,[]);groups.get(clip.modLinkGroup).push(plan);
    }
    for(const group of groups.values()){
      const deltas=group.map(plan=>{const clip=cK(comp,plan.id);return plan.target-(edge==='in'?clip.inPoint:clip.outPoint)});
      if(deltas.some(delta=>delta>1e-8)&&deltas.some(delta=>delta< -1e-8))return [];
      const common=deltas.some(delta=>delta>1e-8)?Math.min(...deltas):Math.max(...deltas);
      for(const plan of group){const clip=cK(comp,plan.id);plan.target=(edge==='in'?clip.inPoint:clip.outPoint)+common;plan.inPoint=edge==='in'?plan.target:clip.inPoint;plan.outPoint=edge==='out'?plan.target:clip.outPoint}
    }
    return plans;`);
source=source.slice(0,trimStart)+trim+source.slice(trimEnd);
replace('      previewTrimLayers: (requests, edge) => modPlanTimelineTrim(t(), requests, edge),',"      previewTrimLayers: (requests, edge) => {const linked=modLinkedTrimRequests(t(),requests,edge);return linked?modPlanTimelineTrim(t(),linked,edge):[]},");
// A bake with no sampled frame inside the work area is a no-op, including undo.
replace('        dF(i);\n        let d = {\n          v: ""\n        };\n        return e(e => {\n          let t = e.project.compositions.find(e => e.id === r);',"        if(!a.some(entry=>entry.poses.some(pose=>pose.frame/o>=u-1e-8&&pose.frame/o<=u+c+1e-8)))return;\n        dF(i);\n        let d = {\n          v: \"\"\n        };\n        return e(e => {\n          let t = e.project.compositions.find(e => e.id === r);");
parser.parseExpression(source);fs.writeFileSync(file,source);console.log('Linked trim common limits, clipboard overlap and empty Bake guards integrated.');
