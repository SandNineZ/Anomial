// Headless renderer replay plus optional Chromium layout/paint trace. No desktop profile.
const fs=require('node:fs'),os=require('node:os'),path=require('node:path'),{spawn}=require('node:child_process'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),url=process.argv[2];
assert.ok(url&&/^http:\/\/127\.0\.0\.1:\d+\//.test(url),'Pass the loopback fixture URL');
const tracing=process.argv.includes('--trace'),profile=fs.mkdtempSync(path.join(os.tmpdir(),'animoia-headless-'));
const browser=spawn('C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',['--headless=new','--remote-debugging-port=0','--user-data-dir='+profile,'--no-first-run','--no-default-browser-check','--disable-extensions','--disable-background-networking','about:blank'],{windowsHide:true,stdio:'ignore'});
let launchError;browser.on('error',error=>{launchError=error});
const sleep=ms=>new Promise(resolve=>setTimeout(resolve,ms));let ws,serial=0;const pending=new Map(),listeners=new Map();
function call(method,params={}){return new Promise((resolve,reject)=>{const id=++serial;const timer=setTimeout(()=>{pending.delete(id);reject(Error('CDP timeout: '+method))},10000);pending.set(id,{resolve:value=>{clearTimeout(timer);resolve(value)},reject:error=>{clearTimeout(timer);reject(error)}});ws.send(JSON.stringify({id,method,params}))})}
function once(method){return new Promise(resolve=>listeners.set(method,resolve))}
(async()=>{
  try{
    const portFile=path.join(profile,'DevToolsActivePort');
    for(let n=0;!fs.existsSync(portFile)&&n<100;n++){if(launchError)throw launchError;await sleep(100)}
    assert.ok(fs.existsSync(portFile),'Headless browser did not start');
    const port=Number(fs.readFileSync(portFile,'utf8').split('\n')[0]),targets=await(await fetch('http://127.0.0.1:'+port+'/json/list')).json(),target=targets.find(item=>item.type==='page');
    assert.ok(target?.webSocketDebuggerUrl,'No renderer target');ws=new WebSocket(target.webSocketDebuggerUrl);await new Promise((resolve,reject)=>{ws.onopen=resolve;ws.onerror=reject});
    ws.onclose=event=>{for(const request of pending.values())request.reject(Error('CDP closed: '+event.code+' '+event.reason));pending.clear()};
    ws.onmessage=event=>{const message=JSON.parse(event.data);if(message.id){const request=pending.get(message.id);if(request){pending.delete(message.id);message.error?request.reject(Error(JSON.stringify(message.error))):request.resolve(message.result)}}else if(listeners.has(message.method)){const listener=listeners.get(message.method);listeners.delete(message.method);listener(message.params)}};
    await call('Runtime.enable');await call('Page.enable');
    await call('Emulation.setDeviceMetricsOverride',{width:1440,height:900,deviceScaleFactor:1,mobile:false});
    await call('Emulation.setEmulatedMedia',{features:[{name:'prefers-color-scheme',value:'dark'},{name:'prefers-reduced-motion',value:'no-preference'}]});
    if(tracing){await call('Profiler.enable');await call('Profiler.start');await call('Tracing.start',{categories:'devtools.timeline,blink.user_timing,disabled-by-default-devtools.timeline',transferMode:'ReturnAsStream'})}
    await call('Page.navigate',{url});
    let result;for(let n=0;n<600;n++){await sleep(100);const response=await call('Runtime.evaluate',{expression:'globalThis.__benchResult||null',returnByValue:true});if(response.result.value){result=response.result.value;break}}
    assert.equal(result?.kind,'run',JSON.stringify(result??'Replay did not finish'));
    let traceSummary;
    if(tracing){
      const {profile:cpu}=await call('Profiler.stop');
      const completed=once('Tracing.tracingComplete');await call('Tracing.end');const {stream}=await completed;let data='';
      for(;;){const part=await call('IO.read',{handle:stream,size:1000000});assert.ok(!part.base64Encoded,'Unexpected trace encoding');data+=part.data;assert.ok(data.length<64000000,'Trace exceeded 64 MB');if(part.eof)break}
      await call('IO.close',{handle:stream});
      const events=JSON.parse(data).traceEvents,marks=events.filter(item=>item.name.startsWith('bench-trim-start-'));
      traceSummary=marks.map(mark=>{
        const windowMs=result.import?result.import.firstClipMs+600:500,rows=events.filter(item=>item.pid===mark.pid&&item.tid===mark.tid&&item.ph==='X'&&item.ts>=mark.ts&&item.ts<mark.ts+windowMs*1000),grouped={};
        for(const item of rows){const group=grouped[item.name]??(grouped[item.name]={calls:0,totalMs:0,maxMs:0});group.calls++;group.totalMs+=(item.dur??0)/1000;group.maxMs=Math.max(group.maxMs,(item.dur??0)/1000)}
        const samples=new Map(),nodes=new Map(cpu.nodes.map(node=>[node.id,node.callFrame]));let at=cpu.startTime;
        for(let index=0;index<(cpu.samples?.length??0);index++){at+=cpu.timeDeltas[index];if(at>=mark.ts&&at<mark.ts+windowMs*1000)samples.set(cpu.samples[index],(samples.get(cpu.samples[index])??0)+cpu.timeDeltas[index])}
        return{gesture:mark.name,grouped,cpuTop:[...samples].sort((a,b)=>b[1]-a[1]).slice(0,25).map(([id,us])=>({frame:nodes.get(id),selfMs:us/1000})),largest:rows.filter(item=>item.dur>=2000).sort((a,b)=>b.dur-a.dur).slice(0,20).map(item=>({name:item.name,atMs:(item.ts-mark.ts)/1000,durationMs:item.dur/1000,data:item.args?.data}))};
      });
    }
    const summary={variant:result.variant,gpu:result.environment.gpu,runs:result.runs.map(({frames,events,spans,...run})=>run),import:result.import,whole:result.whole,completion:result.completion,functions:result.functions,longTasks:result.longTasks,trace:traceSummary};
    const tag=String(new URL(url).searchParams.get('label')??'headless').replace(/[^a-z0-9_-]/gi,'').slice(0,80),file=path.join(root,'provenance/timeline-runtime','trace-'+tag+'.json');
    fs.writeFileSync(file,JSON.stringify(summary,null,2)+'\n');console.log(JSON.stringify({report:file,runs:summary.runs.map(run=>({first:run.firstVisibleWidthChangeMs,first500:run.first500,steady:run.steady})),import:summary.import,whole:summary.whole,completion:summary.completion,functions:summary.functions,trace:traceSummary}));
  }finally{
    if(ws?.readyState===1){try{await call('Browser.close')}catch{}ws.close()}
    if(browser.exitCode===null){browser.kill();await Promise.race([new Promise(resolve=>browser.once('exit',resolve)),sleep(3000)])}
    // Only this invocation's freshly created profile is eligible for cleanup.
    assert.ok(path.dirname(profile)===path.resolve(os.tmpdir())&&path.basename(profile).startsWith('animoia-headless-'));
    fs.rmSync(profile,{recursive:true,force:true,maxRetries:6,retryDelay:250});
  }
})().catch(error=>{console.error(error);process.exitCode=1});
