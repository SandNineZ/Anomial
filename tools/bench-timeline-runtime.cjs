// Automated headless replay of the built renderer. Never opens the desktop app/profile.
const fs=require('node:fs'),path=require('node:path'),http=require('node:http'),crypto=require('node:crypto');
const root=path.resolve(__dirname,'..'),out=path.join(root,'runtime/resources/app/out'),parser=require(path.join(root,'runtime/resources/app/node_modules/@babel/parser'));
const reports=path.join(root,'provenance/timeline-runtime');fs.mkdirSync(reports,{recursive:true});
const editorPath='src/modules/2mb3uhak2l-1d/module-76535--Editor.js',modelPath='src/modules/373tl56ksg-q9/module-62749_64453_78502--beginHistoryGesture-decomposeSpaceMatr.js',importPath='src/modules/0fbmk5ib9ynm1/module-50810_92743_54549--del-get.js';
function walk(node,visit){if(!node||typeof node!=='object')return;visit(node);for(const value of Object.values(node))if(Array.isArray(value))value.forEach(child=>walk(child,visit));else if(value&&typeof value==='object')walk(value,visit)}
function instrument(relative,bundle,expose){
  const source=fs.readFileSync(path.join(root,relative),'utf8'),tree=parser.parseExpression(source),edits=[];
  if(relative===editorPath){
    const names=new Set(['modGetTimelineDragCache','modSnapTimelineDrag','modPreviewClipTrim','modShowTimelinePlan','modTimelineDropPreview']);
    for(const node of tree.body.body)if(node.type==='FunctionDeclaration'){
      if(names.has(node.id.name))edits.push({start:node.end,end:node.end,text:'\n'+node.id.name+'=globalThis.__benchWrap('+JSON.stringify(node.id.name)+','+node.id.name+');'});
      if(['c5','ModTimelineDropPreview'].includes(node.id.name))walk(node,child=>{
        if(child.type==='VariableDeclarator'&&['paint','updateWaveforms','paintWaveforms'].includes(child.id?.name)&&child.init?.type==='ArrowFunctionExpression')edits.push({start:child.init.start,end:child.init.end,text:'globalThis.__benchWrap('+JSON.stringify(node.id.name+'.'+child.id.name)+','+source.slice(child.init.start,child.init.end)+')'});
      });
    }
  }
  const profiled=relative===modelPath?['dD','dF','rt','modPrepareAudioAnalysis']:relative===importPath?['K','G','q','D']:[];
  for(const node of tree.body.body)if(node.type==='FunctionDeclaration'&&profiled.includes(node.id.name))edits.push({start:node.end,end:node.end,text:'\n'+node.id.name+'=globalThis.__benchWrap('+JSON.stringify((relative===modelPath?'model.':'import.')+node.id.name)+','+node.id.name+');'});
  if(expose)edits.push({start:tree.body.end-1,end:tree.body.end-1,text:'\nglobalThis.__benchApp={store:dJ,active:cY,waveforms:()=>[...re].map(([id,value])=>({id,state:value.state,peaks:rr.get(id)?.length??0}))};\n'});
  else if(relative===editorPath)edits.push({start:tree.body.end-1,end:tree.body.end-1,text:'\nglobalThis.__benchEditor={peaks:(id,url)=>l_.getWaveformPeaks(id,url)};\n'});
  let patched=source;for(const edit of edits.sort((a,b)=>b.start-a.start))patched=patched.slice(0,edit.start)+edit.text+patched.slice(edit.end);
  const original=fs.readFileSync(path.join(out,'_next/static/chunks',bundle),'utf8');
  if(!original.includes(source.trim()))throw Error('Build/source mismatch for '+bundle+'; build before benchmarking.');
  const output=original.replace(source.trim(),()=>patched.trim());
  parser.parse(output,{sourceType:'unambiguous'});
  return output;
}
const bundles=new Map([
  ['/_next/static/chunks/2mb3uhak2l-1d.js',instrument(editorPath,'2mb3uhak2l-1d.js',false)],
  ['/_next/static/chunks/373tl56ksg-q9.js',instrument(modelPath,'373tl56ksg-q9.js',true)],
  ['/_next/static/chunks/0fbmk5ib9ynm1.js',instrument(importPath,'0fbmk5ib9ynm1.js',false)]
]);
const bootstrap=`globalThis.__benchActive=false;globalThis.__benchSpans=[];globalThis.__benchWrap=(name,fn)=>function(...args){if(globalThis.__benchSkipPreviewWaveforms&&name==='ModTimelineDropPreview.updateWaveforms')return;if(!globalThis.__benchActive)return fn.apply(this,args);const at=performance.now();try{return fn.apply(this,args)}finally{if(globalThis.__benchSpans.length<20000)globalThis.__benchSpans.push({name,at,duration:performance.now()-at})}};`;
const mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.png':'image/png','.svg':'image/svg+xml','.jpg':'image/jpeg','.woff2':'font/woff2','.wasm':'application/wasm','.wav':'audio/wav'};
function makeWav(seconds){const rate=48000,bytes=Buffer.alloc(44+rate*seconds*2);bytes.write('RIFF');bytes.writeUInt32LE(bytes.length-8,4);bytes.write('WAVEfmt ',8);bytes.writeUInt32LE(16,16);bytes.writeUInt16LE(1,20);bytes.writeUInt16LE(1,22);bytes.writeUInt32LE(rate,24);bytes.writeUInt32LE(rate*2,28);bytes.writeUInt16LE(2,32);bytes.writeUInt16LE(16,34);bytes.write('data',36);bytes.writeUInt32LE(bytes.length-44,40);for(let n=0;n<rate*seconds;n++)bytes.writeInt16LE(Math.round(Math.sin(n*2*Math.PI*220/rate)*(.15+.1*Math.sin(n/rate*3))*32767),44+n*2);return bytes}
const wav=makeWav(24),fixtures=new Map([[24,wav]]);
let videoFixture;
const server=http.createServer(async(req,res)=>{
  try{
    const url=new URL(req.url,'http://localhost');
    if(url.pathname==='/__bench__/result'&&req.method==='POST'){
      let body='';for await(const chunk of req){body+=chunk;if(body.length>2000000)throw Error('Report too large')}
      const result=JSON.parse(body),tag=String(result.variant?[result.variant.label,result.variant.snap,result.variant.previewWaveforms,result.variant.tracks,result.variant.edge,result.variant.velocityPxPerSec].join('-'):result.kind??'probe').replace(/[^a-z0-9_-]/gi,'').slice(0,120),file=path.join(reports,'latest-'+tag+'.json');fs.writeFileSync(file,JSON.stringify(result,null,2)+'\n');console.log(JSON.stringify({report:file,kind:result.kind,variant:result.variant,message:result.message}));res.end('ok');return;
    }
    let body,type;
    if(url.pathname==='/__bench__/driver.js'){body=fs.readFileSync(path.join(__dirname,'bench-timeline-runtime-page.js'));type='text/javascript'}
    else if(url.pathname==='/__bench__/import.js'){body=fs.readFileSync(path.join(__dirname,'bench-media-import-page.js'));type='text/javascript'}
    else if(url.pathname==='/__bench__/tone.wav'){const seconds=Math.max(1,Math.min(600,Math.round(Number(url.searchParams.get('seconds'))||24)));if(!fixtures.has(seconds))fixtures.set(seconds,makeWav(seconds));body=fixtures.get(seconds);type='audio/wav'}
    else if(url.pathname==='/__bench__/video.mp4'){if(!videoFixture){const result=require('node:child_process').spawnSync('C:\\ProgramData\\chocolatey\\bin\\ffmpeg.exe',['-hide_banner','-loglevel','error','-f','lavfi','-i','color=c=blue:s=64x64:r=12:d=1','-an','-c:v','libx264','-pix_fmt','yuv420p','-movflags','frag_keyframe+empty_moov','-f','mp4','pipe:1'],{windowsHide:true,maxBuffer:2000000});if(result.status!==0)throw Error('Video fixture generation failed');videoFixture=result.stdout}body=videoFixture;type='video/mp4'}
    else if(bundles.has(url.pathname)){body=bundles.get(url.pathname);type='text/javascript'}
    else{
      const requested=decodeURIComponent(url.pathname==='/'?'/index.html':url.pathname),file=path.resolve(out,'.'+requested);
      if(!file.startsWith(out+path.sep))throw Error('Outside renderer root');
      body=fs.readFileSync(file);type=mime[path.extname(file)]??'application/octet-stream';
      if(file.endsWith('index.html'))body=body.toString().replace('<head>','<head><script>'+bootstrap+'</script>').replace('</body>','<script src="/__bench__/'+(url.searchParams.get('suite')==='import'?'import.js':'driver.js')+'" defer></script></body>');
    }
    res.writeHead(200,{'Content-Type':type,'Cache-Control':'no-store','Cross-Origin-Opener-Policy':'same-origin','Cross-Origin-Embedder-Policy':'require-corp'});res.end(body);
  }catch(error){res.writeHead(404,{'Content-Type':'text/plain'});res.end(error.message)}
});
server.listen(0,'127.0.0.1',()=>console.log(JSON.stringify({url:'http://127.0.0.1:'+server.address().port+'/?suite=probe',pid:process.pid,renderer:'built app with test-only timing wrappers',fixtureSha256:crypto.createHash('sha256').update(wav).digest('hex')})));
process.on('SIGTERM',()=>server.close());
