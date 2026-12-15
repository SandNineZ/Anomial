const fs=require('fs'),path=require('path');
const root=path.resolve(__dirname,'..'),parser=require(root+'/runtime/resources/app/node_modules/@babel/parser');
const file=root+'/src/modules/2murlons8pp8y/module-18426_37387--BITCRUSHER_PROCESSOR-PITCH_PROCESSOR.js';let source=fs.readFileSync(file,'utf8');
function replace(a,b){if(source.split(a).length!==2)throw Error('Target missing/ambiguous: '+a.slice(0,90));source=source.replace(a,b)}
const helpers=String.raw`
  const modEqTypes=['peaking','lowshelf','highshelf','highpass','lowpass','notch','bandpass'];
  function modEqBands(params){
    return Array.from({length:7},(_,index)=>{const key='b'+index+'_',kind=Math.max(0,Math.min(6,Math.round(params[key+'type']??(index===0?1:index===6?2:0))));return {
      index,enabled:(params[key+'enabled']??1)>=.5,kind,type:modEqTypes[kind],
      frequency:m(Number(params[key+'freq']??[60,150,400,1000,2500,6000,12000][index]),20,20000),
      gain:m(Number(params[key+'gain']??0),-24,24),q:m(Number(params[key+'q']??.707),.1,18),
      stages:kind===3||kind===4?1+Math.max(0,Math.min(3,Math.round(params[key+'slope']??0))):1
    }});
  }
  function modEqConfigure(filter,band,stage,sampleRate,write){
    const cut=band.kind===3||band.kind===4,q=cut&&stage>0?.707:band.q;
    write(filter.frequency,Math.min(band.frequency,sampleRate*.49));
    write(filter.gain,band.gain);
    // Web Audio specifies HP/LP Q in dB; the editor presents conventional linear Q.
    write(filter.Q,cut?20*Math.log10(q):q);
  }
  function modCreateEq(context,initial){
    const input=y(context),output=context.createGain(),nodes=[input,output],bands=modEqBands(initial),filters=[];
    let tail=input;
    for(const band of bands){const row=[];if(band.enabled)for(let stage=0;stage<band.stages;stage++){
      const node=context.createBiquadFilter();node.type=band.type;modEqConfigure(node,band,stage,context.sampleRate,(param,value)=>param.value=value);tail.connect(node);tail=node;row.push(node);nodes.push(node);
    }filters.push(row)}tail.connect(output);
    return {input,output,update(params,write){const bands=modEqBands(params);for(let index=0;index<7;index++)filters[index].forEach((filter,stage)=>modEqConfigure(filter,bands[index],stage,context.sampleRate,write));write(output.gain,p(m(params.outputGain??0,-24,24)))},dispose(){for(const node of nodes)try{node.disconnect()}catch{}}};
  }
  function modEqResponse(params,selected,sampleRate=48000){
    const count=240,maxHz=Math.min(20000,sampleRate*.49),freq=new Float32Array(count),mag=new Float32Array(count),phase=new Float32Array(count),total=new Float32Array(count).fill(params.outputGain??0),bandCurve=new Float32Array(count);
    for(let point=0;point<count;point++)freq[point]=20*Math.pow(maxHz/20,point/(count-1));
    const context=new OfflineAudioContext(1,1,sampleRate);
    for(const band of modEqBands(params))if(band.enabled)for(let stage=0;stage<band.stages;stage++){
      const filter=context.createBiquadFilter();filter.type=band.type;modEqConfigure(filter,band,stage,sampleRate,(param,value)=>param.value=value);filter.getFrequencyResponse(freq,mag,phase);
      for(let point=0;point<count;point++){const value=20*Math.log10(Math.max(1e-12,mag[point]));total[point]+=value;if(band.index===selected)bandCurve[point]+=value}
      filter.disconnect();
    }
    return {maxHz,total,band:bandCurve};
  }
  function modCreateCompressor(context){
    const input=y(context),output=context.createGain(),compressor=context.createDynamicsCompressor(),makeup=context.createGain(),dry=context.createGain(),wet=context.createGain(),delay=context.createDelay(.02);
    delay.delayTime.value=.006;input.connect(delay).connect(dry).connect(output);input.connect(compressor).connect(makeup).connect(wet).connect(output);
    return {input,output,update(params,write){
      write(compressor.threshold,m(params.threshold??-18,-60,0));write(compressor.ratio,m(params.ratio??4,1,20));write(compressor.knee,m(params.knee??6,0,40));write(compressor.attack,m(params.attack??10,.1,1000)/1000);write(compressor.release,m(params.release??100,10,1000)/1000);write(makeup.gain,p(m(params.makeup??0,-24,24)));const mix=m((params.mix??100)/100,0,1);write(dry.gain,1-mix);write(wet.gain,mix);
    },dispose(){for(const node of [input,output,compressor,makeup,dry,wet,delay])try{node.disconnect()}catch{}}};
  }
`;
replace('  function u(e) {',helpers+'\n  function u(e) {');
replace('t.push(r.effectId + e);',`"audio-parametric-eq"===r.effectId&&(e=':'+modEqBands(f(r,i)).map(band=>band.enabled?band.type+'x'+band.stages:'off').join(','));t.push(r.effectId + e);`);
replace('          case "audio-reverb":',`          case 'audio-parametric-eq':return modCreateEq(e,f(t,r));
          case 'audio-compressor':return modCreateCompressor(e);
          case "audio-reverb":`);
replace('e.s(["audioChainSignature", 0, c,','e.s(["parametricEqBands",0,modEqBands,"parametricEqResponse",0,modEqResponse,"audioChainSignature", 0, c,');
// Keep the delay line warm even when pitch is bypassed at unity.
replace('        if (inCh && outCh) outCh.set(inCh)',`        if (inCh && outCh) outCh.set(inCh)
        if(inCh){const buf=this.buffers[ch];for(let i=0;i<inCh.length;i++)buf[(this.write+i)&(size-1)]=inCh[i]}`);
replace('      fanOutChannels(output, input.length)\n      return true','      this.write=(this.write+input[0].length)&(size-1)\n      fanOutChannels(output, input.length)\n      return true');
parser.parseExpression(source);fs.writeFileSync(file,source);console.log('Native parametric filters, exact response curve, compressor and warm pitch buffer integrated.');
