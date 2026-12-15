// Recovered factory; IDs 18426, 37387. Original names not inferred.
// Bundle: out/_next/static/chunks/2murlons8pp8y.js
e => {
  "use strict";

  var t = e.i(85727),
    r = e.i(39205);
  let i = "v0-pitch-processor",
    n = "v0-bitcrusher-processor",
    a = `
// Both processors below declare outputChannelCount [2] but can only fill as
// many channels as the INPUT has. A mono source (an imported voiceover, say)
// would therefore leave the right channel digitally silent — the signal would
// jump hard to one side the moment the effect was applied. Duplicating the
// processed channel across the unwritten ones makes a mono input come out
// centred, matching how every stock WebAudio node up-mixes.
function fanOutChannels(output, written) {
  if (written < 1) return
  const src = output[written - 1]
  if (!src) return
  for (let ch = written; ch < output.length; ch++) {
    if (output[ch]) output[ch].set(src)
  }
}

// --- Pitch: band-limited resampling inside overlap-add grains -----------------
// Duration is preserved. Economy uses two Hann grains. HQ uses four grains,
// waveform-similarity alignment shared by stereo channels, and 32-tap sinc.
// Tables are shared by processors in this AudioWorkletGlobalScope; no per-block
// arrays or per-coefficient trigonometry on the real-time audio thread.
const pitchLutScale = 1024
const pitchSinc = new Float32Array(16 * pitchLutScale + 2)
const pitchWindow = new Float32Array(pitchLutScale + 2)
for (let j = 0; j < pitchSinc.length; j++) {
  const x = j / pitchLutScale
  pitchSinc[j] = j === 0 ? 1 : Math.sin(Math.PI * x) / (Math.PI * x)
}
for (let j = 0; j < pitchWindow.length; j++) {
  const x = Math.min(1, j / pitchLutScale)
  pitchWindow[j] = .42 + .5 * Math.cos(Math.PI * x) + .08 * Math.cos(2 * Math.PI * x)
}
class PitchProcessor extends AudioWorkletProcessor {
  static get parameterDescriptors() {
    return [
      { name: "ratio", defaultValue: 1, minValue: .25, maxValue: 4, automationRate: "a-rate" },
      { name: "quality", defaultValue: 1, minValue: 0, maxValue: 1, automationRate: "k-rate" },
    ]
  }

  constructor(options) {
    super()
    const opts = (options && options.processorOptions) || {}
    this.grain = Math.max(512, Math.min(8192, Math.round((opts.grain || 2048) * sampleRate / 48000)))
    this.size = 1 << 15
    this.buffers = []
    this.write = 0
    this.phase = 0
    this.ratio = 1
    this.mix = 0
    this.quality = 1
    this.initialized = false
    this.ratioSlew = 1 - Math.exp(-1 / (.012 * sampleRate))
    this.mixSlew = 1 - Math.exp(-1 / (.008 * sampleRate))
    this.offsets = new Float64Array(4)
    this.lastHeadPhase = new Float64Array([0, .25, .5, .75])
    this.positions = new Float64Array(4)
    this.windows = new Float64Array(4)
    this.matchReference = new Float64Array(128)
    this.searchRadius = Math.min(768, Math.round(sampleRate * .012))
    this.matchStride = Math.max(1, Math.round(sampleRate / 24000))
    this.written = 0
    this.fastEnergy = 0
    this.slowEnergy = 0
    this.fastSlew = 1 - Math.exp(-1 / (.0005 * sampleRate))
    this.slowSlew = 1 - Math.exp(-1 / (.02 * sampleRate))
    this.attackHold = 0
    this.attackCooldown = 0
  }

  read(buffer, position, cutoff, radius) {
    const index = Math.floor(position), fraction = position - index, mask = this.size - 1
    let sum = 0, gain = 0
    for (let tap = 1 - radius; tap <= radius; tap++) {
      const distance = Math.abs(tap - fraction)
      const si = distance * cutoff * pitchLutScale, s0 = Math.floor(si), sf = si - s0
      const wi = distance * pitchLutScale / radius, w0 = Math.floor(wi), wf = wi - w0
      const sinc = pitchSinc[s0] + (pitchSinc[s0 + 1] - pitchSinc[s0]) * sf
      const window = pitchWindow[w0] + (pitchWindow[w0 + 1] - pitchWindow[w0]) * wf
      const weight = cutoff * sinc * window
      sum += buffer[(index + tap) & mask] * weight
      gain += weight
    }
    return Math.abs(gain) > 1e-8 ? sum / gain : 0
  }

  alignHead(head, write, channels, grain, guard) {
    // Choose the strongest existing overlap, then find a positively correlated
    // input window near the incoming grain. Both channels use the SAME offset.
    // Only change an offset at a Hann zero; never jump an audible read head.
    if (this.attackHold > 0 || this.written < grain + this.searchRadius + guard + this.matchStride * 64 + 18) return 0
    let reference = -1, weight = 0
    for (let k = 0; k < 4; k++) if (k !== head && this.windows[k] > weight) {
      reference = k; weight = this.windows[k]
    }
    if (reference < 0 || weight < .25) return 0
    const mask = this.size - 1, length = 64, stride = this.matchStride
    const referencePosition = Math.floor(this.positions[reference] + this.offsets[reference])
    const origin = Math.floor(this.positions[head]), radius = this.searchRadius
    // Bound offsets for the ENTIRE sweep, including the sinc's right wing.
    // The small HQ guard permits a little forward alignment, never a future read.
    const lower = -radius, upper = Math.min(radius, guard - 18)
    let referencePower = 0
    for (let ch = 0; ch < channels; ch++) for (let j = 0; j < length; j++) {
      const value = this.buffers[ch][(referencePosition - j * stride) & mask]
      this.matchReference[ch * length + j] = value
      referencePower += value * value
    }
    if (referencePower < 1e-9) return 0
    const score = offset => {
      let dot = 0, power = 0
      for (let ch = 0; ch < channels; ch++) for (let j = 0; j < length; j++) {
        const value = this.buffers[ch][(origin + offset - j * stride) & mask]
        dot += this.matchReference[ch * length + j] * value
        power += value * value
      }
      return power > 1e-9 ? dot / Math.sqrt(referencePower * power) - .015 * Math.abs(offset) / radius : -1
    }
    const initial = score(0)
    let best = 0, bestScore = initial
    for (let offset = lower; offset <= upper; offset += 16) {
      const value = score(offset)
      if (value > bestScore) { bestScore = value; best = offset }
    }
    const coarse = best
    for (let offset = Math.max(lower, coarse - 15); offset <= Math.min(upper, coarse + 15); offset++) {
      const value = score(offset)
      if (value > bestScore) { bestScore = value; best = offset }
    }
    return bestScore > .65 && bestScore > initial + .025 ? best : 0
  }

  process(inputs, outputs, parameters) {
    const input = inputs[0]
    const output = outputs[0]
    if (!input || input.length === 0 || !output || !output.length) return true
    const ratios = parameters.ratio, targetQuality = parameters.quality[0]
    if (!this.initialized) {
      this.ratio = ratios[0]
      this.mix = Math.abs(ratios[0] - 1) > 1e-7 ? 1 : 0
      this.quality = targetQuality
      this.initialized = true
    }
    const grain = this.grain
    const size = this.size
    const mask = size - 1
    const channels = Math.min(2, input.length, output.length), frames = input[0].length
    while (this.buffers.length < channels) this.buffers.push(new Float32Array(size))

    // Warm bypass: settling at unity is exact, entering/leaving it is crossfaded.
    if (ratios.every(value => Math.abs(value - 1) < 1e-7) && this.mix < 1e-6 && Math.abs(this.ratio - 1) < 1e-6) {
      this.ratio = 1; this.mix = 0; this.quality = targetQuality
      for (let ch = 0; ch < channels; ch++) {
        const inCh = input[ch]
        const outCh = output[ch]
        if (inCh && outCh) outCh.set(inCh)
        if(inCh){const buf=this.buffers[ch];for(let i=0;i<inCh.length;i++)buf[(this.write+i)&(size-1)]=inCh[i]}
      }
      this.write=(this.write+input[0].length)&(size-1)
      this.written = Math.min(size, this.written + frames)
      fanOutChannels(output, channels)
      return true
    }

    // Sinc needs samples on either side of its centre. Keep every read behind
    // the writer, including its rightmost coefficient, in both quality modes.
    const guard = Math.max(18, Math.round(sampleRate * .002))
    let write = this.write, phase = this.phase, ratio = this.ratio, mix = this.mix, quality = this.quality
    for (let frame = 0; frame < frames; frame++) {
      let energy = 0
      for (let ch = 0; ch < channels; ch++) {
        const sample = input[ch][frame]
        this.buffers[ch][write] = sample
        energy += sample * sample / channels
      }
      this.written = Math.min(size, this.written + 1)
      this.fastEnergy += (energy - this.fastEnergy) * this.fastSlew
      this.slowEnergy += (energy - this.slowEnergy) * this.slowSlew
      if (this.attackCooldown > 0) this.attackCooldown--
      if (this.attackHold > 0) this.attackHold--
      if (this.attackCooldown === 0 && this.fastEnergy > Math.max(1e-6, this.slowEnergy * 5)) {
        this.attackHold = Math.round(sampleRate * .012)
        this.attackCooldown = Math.round(sampleRate * .025)
      }
      const requested = ratios.length === 1 ? ratios[0] : ratios[frame]
      ratio += (requested - ratio) * this.ratioSlew
      mix += ((Math.abs(requested - 1) > 1e-7 ? 1 : 0) - mix) * this.mixSlew
      quality += (targetQuality - quality) * this.ratioSlew
      const cutoff = .94 / Math.max(1, ratio), normalActive = quality < .9999, hqActive = quality > .0001
      for (let k = 0; k < 4; k++) {
        let p = phase + k / 4
        p -= Math.floor(p)
        this.positions[k] = write - guard - p * grain
        this.windows[k] = .5 - .5 * Math.cos(2 * Math.PI * p)
      }
      for (let k = 0; k < 4; k++) {
        let p = phase + k / 4
        p -= Math.floor(p)
        const previous = this.lastHeadPhase[k]
        const wrapped = ratio < 1 ? p < previous - .5 : p > previous + .5
        if (wrapped && hqActive) this.offsets[k] = this.alignHead(k, write, channels, grain, guard)
        this.lastHeadPhase[k] = p
      }
      for (let ch = 0; ch < channels; ch++) {
        let normal = 0, high = 0
        if (mix > 1e-6) for (let k = 0; k < 4; k++) {
          const window = this.windows[k]
          if (window < 1e-8) continue
          if (normalActive && (k & 1) === 0) normal += window * this.read(this.buffers[ch], this.positions[k] + guard - 18, cutoff, 8)
          if (hqActive) high += window * this.read(this.buffers[ch], this.positions[k] + this.offsets[k], cutoff, 16)
        }
        const shifted = normal * (1 - quality) + high * .5 * quality
        const dry = input[ch][frame]
        output[ch][frame] = dry + (shifted - dry) * mix
      }
      phase += (1 - ratio) / grain
      phase -= Math.floor(phase)
      write = (write + 1) & mask
    }
    this.write = write; this.phase = phase; this.ratio = ratio; this.mix = mix; this.quality = quality
    fanOutChannels(output, channels)
    return true
  }
}

// --- Bitcrusher: bit-depth quantization + sample-rate decimation --------------
class BitcrusherProcessor extends AudioWorkletProcessor {
  static get parameterDescriptors() {
    return [
      { name: "bits", defaultValue: 8, minValue: 1, maxValue: 16, automationRate: "k-rate" },
      { name: "reduction", defaultValue: 4, minValue: 1, maxValue: 50, automationRate: "k-rate" },
      { name: "mix", defaultValue: 1, minValue: 0, maxValue: 1, automationRate: "k-rate" },
    ]
  }

  constructor() {
    super()
    // sample-and-hold state, per channel
    this.held = []
    this.counter = []
  }

  process(inputs, outputs, parameters) {
    const input = inputs[0]
    const output = outputs[0]
    if (!input || input.length === 0) return true

    const bits = Math.max(1, Math.round(parameters.bits[0]))
    const reduction = Math.max(1, Math.round(parameters.reduction[0]))
    const mix = parameters.mix[0]
    // quantization step count for a signed signal in -1..1
    const levels = Math.pow(2, bits - 1)

    for (let ch = 0; ch < input.length; ch++) {
      const inCh = input[ch]
      const outCh = output[ch]
      if (!inCh || !outCh) continue
      if (this.held[ch] === undefined) {
        this.held[ch] = 0
        this.counter[ch] = 0
      }
      let held = this.held[ch]
      let counter = this.counter[ch]

      for (let i = 0; i < inCh.length; i++) {
        const dry = inCh[i]
        // hold every nth sample: the decimation half of the effect
        if (counter <= 0) {
          held = Math.round(dry * levels) / levels
          counter = reduction
        }
        counter--
        outCh[i] = dry + (held - dry) * mix
      }

      this.held[ch] = held
      this.counter[ch] = counter
    }
    fanOutChannels(output, input.length)
    return true
  }
}

class RestorationProcessor extends AudioWorkletProcessor {
  static get parameterDescriptors(){return [
    {name:'threshold',defaultValue:-40,minValue:-90,maxValue:0,automationRate:'k-rate'},
    {name:'amount',defaultValue:75,minValue:0,maxValue:100,automationRate:'k-rate'},
    {name:'release',defaultValue:140,minValue:10,maxValue:2000,automationRate:'k-rate'},
    {name:'frequency',defaultValue:5500,minValue:1000,maxValue:16000,automationRate:'k-rate'}
  ]}
  constructor(options){
    super();this.mode=options.processorOptions.mode;this.gain=1;this.env=0;
    this.port.onmessage=()=>{this.disposed=true};
    this.low=[new Float64Array(5),new Float64Array(5)];
    this.coefs=[180,600,1700,4200,8500].map(f=>1-Math.exp(-2*Math.PI*f/sampleRate));
    this.bands=new Float64Array(12);this.bandEnv=new Float64Array(6);
    this.floor=new Float64Array(6);this.tail=new Float64Array(6);
    this.attack=1-Math.exp(-1/(.004*sampleRate));this.slow=1-Math.exp(-1/(2*sampleRate));
  }
  process(inputs,outputs,p){
    if(this.disposed)return false;
    const input=inputs[0],out=outputs[0];if(!input.length)return true;
    const amount=p.amount[0]/100,threshold=Math.pow(10,p.threshold[0]/20),rel=1-Math.exp(-1000/(p.release[0]*sampleRate));
    const cutoff=1-Math.exp(-2*Math.PI*Math.min(sampleRate*.45,p.frequency[0])/sampleRate);
    const count=Math.min(2,input.length,out.length);
    for(let i=0;i<out[0].length;i++){
      if(this.mode==='denoise'||this.mode==='dereverb'){
        for(let c=0;c<count;c++){const x=input[c][i];let last=0;
          for(let b=0;b<5;b++){let y=this.low[c][b]+=this.coefs[b]*(x-this.low[c][b]);this.bands[c*6+b]=y-last;last=y}
          this.bands[c*6+5]=x-last;out[c][i]=0;
        }
        for(let b=0;b<6;b++){
          const level=Math.max(Math.abs(this.bands[b]),count===2?Math.abs(this.bands[6+b]):0);
          const env=this.bandEnv[b]+=(level-this.bandEnv[b])*(level>this.bandEnv[b]?this.attack:.002);
          let gain;
          if(this.mode==='denoise'){
            const noise=this.floor[b]+=(env-this.floor[b])*(env<this.floor[b]?.003:this.slow);
            gain=1-amount*Math.min(1,Math.min(threshold,Math.max(threshold*.12,noise))*1.5/Math.max(env,1e-7));
          }else{
            const tail=this.tail[b]=Math.max(env,this.tail[b]*(1-rel));
            gain=1-amount*Math.min(1,Math.max(0,1-env/Math.max(1e-7,tail))*2.5);
          }
          for(let c=0;c<count;c++)out[c][i]+=this.bands[c*6+b]*gain;
        }
      }else{
        let peak=0;
        for(let c=0;c<count;c++){
          let x=input[c][i];
          if(this.mode==='deesser'){this.low[c][0]+=cutoff*(x-this.low[c][0]);x-=this.low[c][0]}
          peak=Math.max(peak,Math.abs(x));
        }
        this.env=Math.max(peak,this.env*(1-rel));
        let target=this.mode==='noise-gate'?(this.env>=threshold?1:1-amount):Math.min(1,threshold/Math.max(this.env,1e-8));
        if(this.mode==='deesser')target=1-amount*(1-target);
        this.gain+=(target-this.gain)*(this.mode==='limiter'&&target<this.gain?1:target>this.gain&&this.mode!=='noise-gate'?rel:this.attack);
        for(let c=0;c<count;c++){const x=input[c][i];out[c][i]=this.mode==='deesser'?this.low[c][0]+(x-this.low[c][0])*this.gain:x*this.gain}
      }
    }
    fanOutChannels(out,count);return true;
  }
}
registerProcessor("animoia-restoration",RestorationProcessor);
registerProcessor("${i}", PitchProcessor)
registerProcessor("${n}", BitcrusherProcessor)
`,
    o = null,
    s = new WeakMap(),
    l = new WeakSet();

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
    const cut=band.kind===3||band.kind===4;
    // Cascaded Butterworth poles: each extra biquad adds 12 dB/oct, with a shared resonance scale.
    const q=cut?band.q/Math.SQRT1_2/(2*Math.cos((2*stage+1)*Math.PI/(4*band.stages))):band.q;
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
  let modEqResponseContext=null;
  function modEqResponse(params,selected,sampleRate=48000){
    const count=240,maxHz=Math.min(20000,sampleRate*.49),freq=new Float32Array(count),mag=new Float32Array(count),phase=new Float32Array(count),total=new Float32Array(count).fill(params.outputGain??0),bandCurve=new Float32Array(count);
    for(let point=0;point<count;point++)freq[point]=20*Math.pow(maxHz/20,point/(count-1));
    if(!modEqResponseContext||modEqResponseContext.sampleRate!==sampleRate)modEqResponseContext={sampleRate,context:new OfflineAudioContext(1,1,sampleRate),filters:[]};
    const context=modEqResponseContext.context;let filterIndex=0;
    for(const band of modEqBands(params))if(band.enabled)for(let stage=0;stage<band.stages;stage++){
      const filter=modEqResponseContext.filters[filterIndex]??(modEqResponseContext.filters[filterIndex]=context.createBiquadFilter());filterIndex++;filter.type=band.type;modEqConfigure(filter,band,stage,sampleRate,(param,value)=>param.value=value);filter.getFrequencyResponse(freq,mag,phase);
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

  function u(e) {
    return l.has(e);
  }
  function f(e, i) {
    let n = r.EFFECTS_BY_ID.get(e.effectId),
      a = {};
    if (!n) return a;
    for (let r of n.params) {
      let n,
        o = e.params?.[r.id];
      if (o) {
        let e = (0, t.evalPropertyMod)(o, i);
        n = "number" == typeof e ? e : Number(e);
      } else n = "number" == typeof r.default ? r.default : 0;
      a[r.id] = Number.isFinite(n) ? n : 0;
    }
    if(e.modRequiredStretch&&Number.isFinite(e.modStretchRatio))a.modStretchRatio=e.modStretchRatio;
    return a;
  }
  function h(e) {
    let t = [];
    for (let r of e) for (let e of r.effects) t.push({
      fx: e,
      time: r.time
    });
    return t;
  }
  function c(e, t) {
    return `${u(t) ? "w1" : "w0"}|${d(e)}`;
  }
  function d(e) {
    let t = [];
    for (let {
      fx: r,
      time: i
    } of h(e)) {
      let e = "";
      "audio-parametric-eq"===r.effectId&&(e=':'+modEqBands(f(r,i)).map(band=>band.enabled?band.type+'x'+band.stages:'off').join(','));t.push(r.effectId+(r.modRequiredStretch?':stretch':'')+e);
    }
    return t.join("|");
  }
  function p(e) {
    return Math.pow(10, e / 20);
  }
  function m(e, t, r) {
    return e < t ? t : e > r ? r : e;
  }
  function y(e, t = 1) {
    let r = e.createGain();
    return r.gain.value = t, r.channelCount = 2, r.channelCountMode = "explicit", r.channelInterpretation = "speakers", r;
  }
  function g(e) {
    let t = e.createGain(),
      r = e.createGain(),
      i = e.createGain(),
      n = e.createGain();
    return t.connect(i).connect(r), n.connect(r), {
      input: t,
      output: r,
      dry: i,
      wet: n
    };
  }
  function b(e, t, r) {
    let i = m(t / 100, 0, 1);
    r(e.wet.gain, i), r(e.dry.gain, 1 - i);
  }
  e.s(["BITCRUSHER_PROCESSOR", 0, n, "PITCH_PROCESSOR", 0, i, "audioWorkletsReady", 0, u, "ensureAudioWorklets", 0, function (e) {
    let t = s.get(e);
    if (t) return t;
    let r = function () {
      if (o) return o;
      if ("u" < typeof Blob || "u" < typeof URL || !URL.createObjectURL) return null;
      try {
        return o = URL.createObjectURL(new Blob([a], {
          type: "text/javascript"
        }));
      } catch {
        return null;
      }
    }();
    if (!r || !e.audioWorklet) {
      let t = Promise.resolve(!1);
      return s.set(e, t), t;
    }
    let i = e.audioWorklet.addModule(r).then(() => (l.add(e), !0)).catch(() => !1);
    return s.set(e, i), i;
  }], 37387), e.s(["parametricEqBands",0,modEqBands,"parametricEqResponse",0,modEqResponse,"audioChainSignature", 0, c, "audioChainStructureKey", 0, d, "audioEffectsOf", 0, function (e) {
    return e && 0 !== e.length ? e.filter(e => e.enabled && (0, r.isAudioEffect)(e.effectId)) : [];
  }, "buildAudioEffectChain", 0, function (e, t) {
    let r = h(t);
    if (0 === r.length) return null;
    let a = [],
      o = [];
    for (let {
      fx: t,
      time: s
    } of r) {
      let r = function (e, t, r) {
        switch (t.effectId) {
          case "audio-dehum": {
            const filters=Array.from({length:5},()=>{const node=e.createBiquadFilter();node.type="notch";return node});
            for(let i=1;i<filters.length;i++)filters[i-1].connect(filters[i]);
            const input=e.createGain(),dry=e.createGain(),wet=e.createGain(),output=e.createGain();
            input.connect(filters[0]);filters[4].connect(wet).connect(output);input.connect(dry).connect(output);
            return {input,output,update(params,write){filters.forEach((node,i)=>{write(node.frequency,(params.mains??60)*(i+1));write(node.Q,22)});const mix=(params.amount??100)/100;write(wet.gain,mix);write(dry.gain,1-mix)},dispose(){for(const node of [input,dry,wet,output,...filters])node.disconnect()}};
          }
          case "audio-denoise":case "audio-dereverb":case "audio-deesser":case "audio-noise-gate":case "audio-limiter":{
            if(!u(e))return null;
            const node=new AudioWorkletNode(e,"animoia-restoration",{outputChannelCount:[2],processorOptions:{mode:t.effectId.slice(6)}});
            return {input:node,output:node,update(params,write){for(const [id,param] of node.parameters)if(Number.isFinite(params[id]))write(param,params[id])},dispose(){node.port.postMessage("dispose");node.disconnect()}};
          }
          case 'audio-parametric-eq':return modCreateEq(e,f(t,r));
          case 'audio-compressor':return modCreateCompressor(e);
          case "audio-reverb":
            let a, o, s, l;
            return a = g(e), o = e.createDelay(.5), (s = e.createConvolver()).normalize = !0, a.input.connect(o).connect(s).connect(a.wet), l = "", {
              input: a.input,
              output: a.output,
              update(t, r) {
                let i = `${Math.round(t.roomSize)}|${Math.round(100 * t.decay)}|${Math.round(t.damping)}`;
                i !== l && (l = i, ((t, r, i) => {
                  let n = e.sampleRate,
                    a = Math.max(1, Math.floor(n * m(r * (.4 + t / 100 * 1.6), .02, 12))),
                    o = e.createBuffer(2, a, n),
                    l = m(i / 100, 0, 1),
                    u = 1 - .995 * Math.pow(l, .35);
                  for (let e = 0; e < 2; e++) {
                    let t = o.getChannelData(e),
                      r = 0;
                    for (let e = 0; e < a; e++) {
                      let i = 2 * Math.random() - 1;
                      r += u * (i - r);
                      let n = Math.pow(1 - e / a, 2 + (1 - l) * 2);
                      t[e] = r * n;
                    }
                  }
                  s.buffer = o;
                })(t.roomSize, t.decay, t.damping)), r(o.delayTime, m(t.preDelay / 1e3, 0, .5)), b(a, t.mix, r);
              },
              dispose() {
                for (let e of [a.input, a.output, a.dry, a.wet, o, s]) try {
                  e.disconnect();
                } catch {}
              }
            };
          case "audio-delay":
            let h, c, d, v, x, w, _, S;
            return h = g(e), c = e.createChannelSplitter(2), d = e.createChannelMerger(2), v = y(e), x = e.createDelay(3), w = e.createDelay(3), _ = e.createGain(), S = e.createGain(), h.input.connect(v).connect(c), c.connect(x, 0), c.connect(w, 1), x.connect(_).connect(x), w.connect(S).connect(w), x.connect(d, 0, 0), w.connect(d, 0, 1), d.connect(h.wet), {
              input: h.input,
              output: h.output,
              update(e, t) {
                let r = m(e.time / 1e3, 0, 2),
                  i = .5 * m(e.stereoOffset / 100, -1, 1);
                t(x.delayTime, m(r * (1 + i), 0, 3)), t(w.delayTime, m(r * (1 - i), 0, 3));
                let n = m(e.feedback / 100, 0, .95);
                t(_.gain, n), t(S.gain, n), b(h, e.mix, t);
              },
              dispose() {
                for (let e of [h.input, h.output, h.dry, h.wet, v, c, d, x, w, _, S]) try {
                  e.disconnect();
                } catch {}
              }
            };
          case "audio-pitch":
            return function (e, t) {
              let r = e.createGain(),
                n = e.createGain(),
                a = null;
              if (u(e)) try {
                a = new AudioWorkletNode(e, i, {
                  numberOfInputs: 1,
                  numberOfOutputs: 1,
                  outputChannelCount: [2],
                  processorOptions: {
                    grain: 2048
                  }
                }), r.connect(a).connect(n);
              } catch {
                a = null;
              }
              return a || r.connect(n), {
                input: r,
                output: n,
                update(e, t) {
                  if (!a) return;
                  let r = Number.isFinite(e.modStretchRatio)?1/m(e.modStretchRatio,.25,4):Math.pow(2, m((e.semitones ?? 0) + (e.cents ?? 0) / 100, -24, 24) / 12),
                    i = a.parameters.get("ratio");
                  i && t(i, r);
                  const quality=a.parameters.get('quality');
                  quality&&t(quality,(e.highQuality??1)>=.5?1:0);
                },
                dispose() {
                  for (let e of [r, n, a]) if (e) try {
                    e.disconnect();
                  } catch {}
                }
              };
            }(e, f(t, r).highQuality >= .5);
          case "audio-bitcrusher":
            let M = e.createGain(),
              E = e.createGain(),
              A = null;
            if (u(e)) try {
              A = new AudioWorkletNode(e, n, {
                numberOfInputs: 1,
                numberOfOutputs: 1,
                outputChannelCount: [2]
              }), M.connect(A).connect(E);
            } catch {
              A = null;
            }
            return A || M.connect(E), {
              input: M,
              output: E,
              update(e, t) {
                if (!A) return;
                let r = A.parameters.get("bits"),
                  i = A.parameters.get("reduction"),
                  n = A.parameters.get("mix");
                r && t(r, m(e.bits, 1, 16)), i && t(i, m(e.reduction, 1, 50)), n && t(n, m(e.mix / 100, 0, 1));
              },
              dispose() {
                for (let e of [M, E, A]) if (e) try {
                  e.disconnect();
                } catch {}
              }
            };
          case "audio-distortion":
            let T, k, P, R, F;
            return T = g(e), (k = e.createWaveShaper()).oversample = "4x", (P = e.createBiquadFilter()).type = "lowpass", R = e.createGain(), T.input.connect(k).connect(P).connect(R).connect(T.wet), F = -1, {
              input: T.input,
              output: T.output,
              update(e, t) {
                let r = Math.round(2 * e.drive);
                r !== F && (F = r, (e => {
                  let t = m(e, 0, 100) / 100 * 60,
                    r = new Float32Array(2048);
                  for (let e = 0; e < 2048; e++) {
                    let i = e / 2047 * 2 - 1;
                    r[e] = (1 + t) * i / (1 + t * Math.abs(i));
                  }
                  k.curve = r;
                })(e.drive));
                let i = m(e.tone / 100, 0, 1);
                t(P.frequency, 300 * Math.pow(60, i)), t(R.gain, p(m(e.outputGain, -24, 24))), b(T, e.mix, t);
              },
              dispose() {
                for (let e of [T.input, T.output, T.dry, T.wet, k, P, R]) try {
                  e.disconnect();
                } catch {}
              }
            };
          case "audio-pan":
            let O, C, I, B, D, U, L, N, z, j, G, W, X;
            return O = y(e), C = e.createGain(), I = e.createChannelSplitter(2), B = e.createChannelMerger(2), D = e.createStereoPanner(), U = e.createGain(), L = e.createGain(), N = e.createGain(), (z = e.createGain()).gain.value = -1, j = e.createGain(), G = e.createGain(), j.gain.value = .5, G.gain.value = .5, W = e.createGain(), X = e.createGain(), W.gain.value = .5, X.gain.value = -.5, O.connect(I), I.connect(j, 0).connect(U), I.connect(G, 1).connect(U), I.connect(W, 0).connect(L), I.connect(X, 1).connect(L), L.connect(N), N.connect(z), U.connect(B, 0, 0), N.connect(B, 0, 0), U.connect(B, 0, 1), z.connect(B, 0, 1), B.connect(D).connect(C), {
              input: O,
              output: C,
              update(e, t) {
                t(D.pan, m(e.pan / 100, -1, 1)), t(N.gain, m(e.width / 100, 0, 2));
              },
              dispose() {
                for (let e of [O, C, I, B, D, U, L, N, z, j, G, W, X]) try {
                  e.disconnect();
                } catch {}
              }
            };
          case "audio-bass-treble":
            let V, $, H;
            return (V = e.createBiquadFilter()).type = "lowshelf", V.frequency.value = 200, ($ = e.createBiquadFilter()).type = "highshelf", $.frequency.value = 2e3, H = e.createGain(), V.connect($).connect(H), {
              input: V,
              output: H,
              update(e, t) {
                t(V.gain, m(e.bass, -24, 24)), t($.gain, m(e.treble, -24, 24)), t(H.gain, p(m(e.outputGain, -24, 24)));
              },
              dispose() {
                for (let e of [V, $, H]) try {
                  e.disconnect();
                } catch {}
              }
            };
          default:
            return null;
        }
      }(e, t, s);
      r && (r.update(f(t,s),(param,value)=>{if(Number.isFinite(value))param.value=value}),a.push(r), o.push(t));
    }
    if (0 === a.length) return null;
    for (let e = 0; e < a.length - 1; e++) a[e].output.connect(a[e + 1].input);
    let s = c(t, e);
    return {
      input: a[0].input,
      output: a[a.length - 1].output,
      signature: s,
      update(e, t) {
        let r = h(e);
        if (r.length === o.length) for (let e = 0; e < a.length; e++) {
          let i = r[e];
          if (!i || i.fx.effectId !== o[e].effectId) return;
          a[e].update(f(i.fx, i.time), t);
        }
      },
      dispose() {
        for (let e of a) e.dispose();
      }
    };
  }, "makeScheduleWrite", 0, function (e, t) {
    return (r, i) => {
      if (Number.isFinite(i)) try {
        t ? r.setValueAtTime(i, e) : r.linearRampToValueAtTime(i, e);
      } catch {}
    };
  }, "makeSmoothWrite", 0, function (context, seconds) {
    const targets=new WeakMap();
    return (param, value) => {
      if(!Number.isFinite(value)||targets.get(param)===value)return;
      try {param.setTargetAtTime(value,context.currentTime,seconds);targets.set(param,value)}catch{}
    };
  }], 18426);
}
