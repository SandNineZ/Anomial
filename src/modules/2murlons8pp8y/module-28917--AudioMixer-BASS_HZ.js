// Recovered factory; IDs 28917. Original names not inferred.
// Bundle: out/_next/static/chunks/2murlons8pp8y.js
e => {
  "use strict";

  var t = e.i(82052),
    r = e.i(85727),
    i = e.i(8439),
    n = e.i(18426),
    modAudioWorklets = e.i(37387),
    o = e.i(54378);
  function s(e) {
    return Math.pow(10, e / 20);
  }
  let l = null;

  const modAudioMonitor={
    requests:new Map(),entries:new Map(),sampleRate:48000,
    watch(id){this.requests.set(id,(this.requests.get(id)??0)+1);return()=>{const count=(this.requests.get(id)??1)-1;if(count>0)this.requests.set(id,count);else{this.requests.delete(id);for(const [key,entry] of this.entries)if(entry.id===id)this.release(key)}}},
    attach(key,id,node,context){
      if(!this.requests.has(id)){this.release(key);return}
      const current=this.entries.get(key);if(current?.node===node)return;this.release(key);
      const analyser=context.createAnalyser();analyser.fftSize=2048;analyser.smoothingTimeConstant=.75;analyser.minDecibels=-100;analyser.maxDecibels=0;node.connect(analyser);
      this.sampleRate=context.sampleRate;this.entries.set(key,{id,node,analyser,rate:context.sampleRate,data:new Float32Array(analyser.frequencyBinCount)});
    },
    release(key){const entry=this.entries.get(key);if(!entry)return;try{entry.node.disconnect(entry.analyser);entry.analyser.disconnect()}catch{}this.entries.delete(key)},
    read(id){for(const entry of this.entries.values())if(entry.id===id){entry.analyser.getFloatFrequencyData(entry.data);return {data:entry.data,sampleRate:entry.rate,fftSize:entry.analyser.fftSize}}return null},
    clear(){for(const key of [...this.entries.keys()])this.release(key)}
  };

  function u(e, t, i) {
    return e ? (0, r.evalPropertyMod)(e, t) : i;
  }
  let f = [];
  const modMediaIndexes=new WeakMap();
  function modMediaById(items,id){
    if(!Object.isFrozen(items))return items.find(item=>item.id===id);
    let index=modMediaIndexes.get(items);
    if(!index){
      index=new Map();
      for(const item of items)if(!index.has(item.id))index.set(item.id,item);
      modMediaIndexes.set(items,index);
    }
    return index.get(id);
  }
  // Static targets need one automation event per node. Animated targets still
  // use the original 30 ms smoothing whenever their evaluated value changes.
  function modMixerTargets(chain,instance,now){
    if(chain.lastVolumeDb!==instance.volumeDb){
      chain.gain.gain.setTargetAtTime(s(instance.volumeDb),now,.03);
      chain.lastVolumeDb=instance.volumeDb;
    }
    if(chain.lastBassDb!==instance.bassDb){
      chain.bass.gain.setTargetAtTime(instance.bassDb,now,.03);
      chain.lastBassDb=instance.bassDb;
    }
    if(chain.lastTrebleDb!==instance.trebleDb){
      chain.treble.gain.setTargetAtTime(instance.trebleDb,now,.03);
      chain.lastTrebleDb=instance.trebleDb;
    }
  }
  const iSourceRate=(layer,time)=>(0,i.remappedSourceSpeed)(layer,time)??1;
  function h(e, t, r) {
    let i = (0, n.audioEffectsOf)(e.effects);
    const props=e.props[e.props.type],settings=props?.modPlayback;
    if(settings?.mode==='stretch'&&!props.timeRemap){
      // Keep the processor alive at 100%, so dragging through unity does not
      // drop/rebuild it. The source clock still advances at the selected rate.
      const rate=(0,iSourceRate)(e,t);
      i=[{id:e.id+':stretch',effectId:'audio-pitch',enabled:true,modRequiredStretch:true,modStretchRatio:rate,params:{semitones:{value:0,keyframes:[]},cents:{value:0,keyframes:[]},highQuality:{value:settings.quality==='economy'?0:1,keyframes:[]}}},...i];
    }
    if (0 === i.length) return r && r.length > 0 ? r : f;
    let a = [{
      effects: i,
      time: t
    }];
    return r && a.push(...r), a;
  }

  const modMixerPlans=new WeakMap();
  function modMixerPlan(layers){
    const immutable=Object.isFrozen(layers);
    if(immutable&&modMixerPlans.has(layers))return modMixerPlans.get(layers);
    const solo=(0,t.hasSolo)(layers),voices=[],edges=new Map();
    let byId;
    function edge(clip){
      let entry=edges.get(clip.id);
      if(!entry){entry={start:clip.inPoint,end:clip.outPoint,ramps:[]};edges.set(clip.id,entry);}
      return entry;
    }
    for(const clip of layers){
      if(clip.audio!==false&&(!solo||clip.solo)&&['audio','video','precomp'].includes(clip.props.type))voices.push(clip);
      const fade=clip.modAudioCrossfade;
      if(!fade||!Number.isFinite(fade.duration)||fade.duration<=0)continue;
      byId??=new Map(layers.map(layer=>[layer.id,layer]));
      const right=byId.get(fade.rightId);
      if(!right||(right.modTrackId??right.id)!==(clip.modTrackId??clip.id)||Math.abs(right.inPoint-clip.outPoint)>1e-7)continue;
      const start=clip.outPoint-fade.duration/2,end=clip.outPoint+fade.duration/2;
      const from=edge(clip),to=edge(right);
      from.end=Math.max(from.end,end);
      to.start=Math.min(to.start,start);
      from.ramps.push({start,duration:fade.duration,incoming:false});
      to.ramps.push({start,duration:fade.duration,incoming:true});
    }
    const audibleIds=voices.some(clip=>clip.modDucking?.enabled)?new Set(voices.map(clip=>clip.id)):null;
    const plan=voices.map(clip=>({clip,edge:edges.get(clip.id),duckSource:audibleIds?.has(clip.modDucking?.sourceId)?modMediaById(layers,clip.modDucking.sourceId):null}));
    if(immutable)modMixerPlans.set(layers,plan);
    return plan;
  }
  function modVoiceEnvelope(clip,edge,time){
    if(!edge&&!clip.modAudioFades)return 0;
    let gain=1;
    if(edge)for(const ramp of edge.ramps){
      const phase=Math.max(0,Math.min(1,(time-ramp.start)/ramp.duration))*Math.PI/2;
      gain*=ramp.incoming?Math.sin(phase):Math.cos(phase);
    }
    const fade=clip.modAudioFades;
    if(fade?.in>0)gain*=Math.sin(Math.max(0,Math.min(1,(time-clip.inPoint)/fade.in))*Math.PI/2);
    if(fade?.out>0)gain*=Math.sin(Math.max(0,Math.min(1,(clip.outPoint-time)/fade.out))*Math.PI/2);
    return 20*Math.log10(Math.max(1e-6,gain));
  }
  // Shared by playback and offline export. Cache a stereo-linked detector envelope per source.
  const duckEnvelopes=new WeakMap();
  function prepareDuckSource(asset){
    let entry=duckEnvelopes.get(asset);
    if(entry?.url===asset.objectUrl)return entry;
    entry={url:asset.objectUrl};duckEnvelopes.set(asset,entry);
    entry.ready=(async()=>{
      const buffer=await o.decodeAudioFile(asset.objectUrl);
      if(!buffer)return;
      const channels=Array.from({length:buffer.numberOfChannels},(_,i)=>buffer.getChannelData(i));
      const hop=Math.max(1,Math.round(buffer.sampleRate/100)),levels=new Float32Array(Math.ceil(buffer.length/hop));
      let env=0,deadline=performance.now()+5;
      for(let bin=0;bin<levels.length;bin++){
        let power=0,count=0;
        const end=Math.min(buffer.length,(bin+1)*hop);
        for(const channel of channels)for(let i=bin*hop;i<end;i+=4){power+=channel[i]*channel[i];count++}
        const rms=Math.sqrt(power/Math.max(count,1));
        env+=(rms-env)*(rms>env ? .35 : .095);levels[bin]=env;
        if((bin&127)===0&&performance.now()>deadline){await new Promise(resolve=>setTimeout(resolve,0));deadline=performance.now()+5}
      }
      entry.hz=buffer.sampleRate/hop;entry.levels=levels;
    })().catch(()=>{});
    return entry;
  }
  async function prepareDucking(project){
    const pending=new Set();
    for(const comp of project.compositions)for(const target of comp.layers){
      if(!target.modDucking?.enabled)continue;
      const source=modMediaById(comp.layers,target.modDucking.sourceId);
      const asset=source&&modMediaById(project.assets,source.props[source.type]?.assetId);
      if(asset?.objectUrl)pending.add(prepareDuckSource(asset).ready);
    }
    await Promise.all(pending);
  }
  function duckGain(clip,source,assets,time){
    if(!clip.modDucking?.enabled||!source||source===clip||time<source.inPoint||time>=source.outPoint+.32)return 0;
    const release=Math.max(0,1-Math.max(0,time-source.outPoint)/.32);
    time=Math.min(time,source.outPoint-.00001);
    const props=source.props[source.type],asset=modMediaById(assets,props?.assetId);
    if(!asset?.objectUrl||asset.hasAudio===false)return 0;
    const envelope=prepareDuckSource(asset);
    if(!envelope.levels)return 0;
    const media=(0,i.remappedSourceTime)(source,time)??time-source.inPoint+(props.startTime??0);
    const level=envelope.levels[Math.floor(media*envelope.hz)]??0;
    const db=20*Math.log10(Math.max(1e-6,level))+u(props.volume,time,0)+modVoiceEnvelope(source,null,time);
    return -18*release*Math.max(0,Math.min(1,(db+48)/24));
  }
  function c(e, r, n, a, o, s, l, f, d) {
    if (s >= 8) return;
    const layers=n.layers;
    for (const {clip:t,edge,duckSource} of modMixerPlan(layers)) {
      if(a<(edge?.start??t.inPoint)||a>=(edge?.end??t.outPoint))continue;
      const envelopeDb=modVoiceEnvelope(t,edge,a)+duckGain(t,duckSource,r,a);
      let n = t.props;
      if ("audio" === n.type) {
        let e = modMediaById(r,n.audio.assetId);
        const mediaTime=(0,i.remappedSourceTime)(t,a)??a-t.inPoint+n.audio.startTime;
        if(mediaTime<0||e&&Number.isFinite(e.duration)&&mediaTime>=e.duration)continue;
        e?.objectUrl && d.push({
          key: `${o}${t.id}`,
          layerId:t.id,
          url: e.objectUrl,
          mediaTime,
          speed: f.speed * ((0, i.remappedSourceSpeed)(t, a) ?? 1),
          volumeDb: f.volumeDb + envelopeDb + u(n.audio.volume, a, 0),
          modFadeToSilence: !!(t.modAudioFades?.out || t.modAudioCrossfade),
          bassDb: f.bassDb + u(n.audio.bass, a, 0),
          trebleDb: f.trebleDb + u(n.audio.treble, a, 0),
          audioStages: h(t, a, f.audioStages)
        });
      } else if ("video" === n.type) {
        let e = modMediaById(r,n.video.assetId);
        const mediaTime=(0,i.remappedSourceTime)(t,a)??a-t.inPoint+n.video.startTime;
        if(mediaTime<0||e&&Number.isFinite(e.duration)&&mediaTime>=e.duration)continue;
        e?.objectUrl && !1 !== e.hasAudio && d.push({
          key: `${o}${t.id}`,
          layerId:t.id,
          url: e.objectUrl,
          mediaTime,
          speed: f.speed * ((0, i.remappedSourceSpeed)(t, a) ?? 1),
          volumeDb: f.volumeDb + envelopeDb + u(n.video.volume, a, 0),
          modFadeToSilence: !!(t.modAudioFades?.out || t.modAudioCrossfade),
          bassDb: f.bassDb + u(n.video.bass, a, 0),
          trebleDb: f.trebleDb + u(n.video.treble, a, 0),
          audioStages: h(t, a, f.audioStages)
        });
      } else if ("precomp" === n.type) {
        let p = modMediaById(e,n.precomp.compId);
        if (p && !l.has(p.id)) {
          l.add(p.id);
          let m = (0, i.remappedSourceTime)(t, a) ?? a - t.inPoint + n.precomp.timeOffset,
            y = {
              volumeDb: f.volumeDb + envelopeDb + u(n.precomp.volume, a, 0),
              bassDb: f.bassDb + u(n.precomp.bass, a, 0),
              trebleDb: f.trebleDb + u(n.precomp.treble, a, 0),
              speed: f.speed * ((0, i.remappedSourceSpeed)(t, a) ?? 1),
              audioStages: h(t, a, f.audioStages)
            };
          c(e, r, p, m, `${o}${t.id}/`, s + 1, l, y, d), l.delete(p.id);
        }
      }
    }
  }
  class d {
    elements = new Map();
    chains = new Map();
    seekMeta = new Map();
    ctx = null;
    limiter = null;
    masterGain = null;
    previewVolume = 1;
    playing = !1;
    lagMuted = !1;
    paceFlipTimes = [];
    calmSince = null;
    wasLagging = !1;
    ensureGraph() {
      try {
        if (this.ctx ??= new AudioContext({latencyHint:'interactive'}), "suspended" === this.ctx.state && this.ctx.resume().catch(()=>{}), (0, modAudioWorklets.ensureAudioWorklets)(this.ctx), !this.limiter) {
          this.limiter = this.ctx.createDynamicsCompressor(), this.limiter.threshold.value = -1, this.limiter.knee.value = 0, this.limiter.ratio.value = 20, this.limiter.attack.value = .002, this.limiter.release.value = .1, this.masterGain = this.ctx.createGain(), this.masterGain.gain.value = this.previewVolume, this.limiter.connect(this.masterGain).connect(this.ctx.destination);
          let e = this.ctx.createChannelSplitter(2),
            t = () => {
              let e = this.ctx.createAnalyser();
              return e.fftSize = 1024, e;
            },
            r = t(),
            i = t();
          this.masterGain.connect(e), e.connect(r, 0), e.connect(i, 1);
          let n = new Float32Array(r.fftSize),
            a = e => {
              e.getFloatTimeDomainData(n);
              let t = 0;
              for (let e = 0; e < n.length; e++) {
                let r = Math.abs(n[e]);
                r > t && (t = r);
              }
              return t;
            };
          l = () => ({
            left: a(r),
            right: a(i)
          });
        }
        return this.ctx;
      } catch {
        return null;
      }
    }
    chainFor(e, t) {
      let r = this.chains.get(e);
      if (r) return r;
      let i = this.ensureGraph();
      if (!i || !this.limiter) return null;
      try {
        let n = i.createMediaElementSource(t),
          a = i.createBiquadFilter();
        a.type = "lowshelf", a.frequency.value = 200;
        let o = i.createBiquadFilter();
        o.type = "highshelf", o.frequency.value = 2e3;
        let s = i.createGain();
        return n.connect(a).connect(o).connect(s).connect(this.limiter), r = {
          source: n,
          bass: a,
          treble: o,
          gain: s,
          fx: null
        }, this.chains.set(e, r), r;
      } catch {
        return null;
      }
    }
    syncAudioFx(e, t, r) {
      let i = this.ctx;
      if (!i || !this.limiter) return;
      if (0 === r.length) {
        if (e.fx) {
          try {
            t.disconnect(), e.fx.dispose();
          } catch {}
          e.fx = null;
          try {
            t.connect(this.limiter);
          } catch {}
        }
        return;
      }
      let a = (0, n.audioChainSignature)(r, i);
      if (e.fx && e.fx.signature !== a) {
        try {
          t.disconnect(), e.fx.dispose();
        } catch {}
        e.fx = null;
        try {
          t.connect(this.limiter);
        } catch {}
      }
      if (!e.fx) {
        let a = (0, n.buildAudioEffectChain)(i, r);
        if (!a) return;
        try {
          t.disconnect(), t.connect(a.input), a.output.connect(this.limiter), e.fx = a;
        } catch {
          try {
            a.dispose();
          } catch {}
          try {
            t.connect(this.limiter);
          } catch {}
          return;
        }
      }
      e.fx.update(r, this.smoothWrite());
    }
    smoothWriteFn = null;
    smoothWrite() {
      return !this.smoothWriteFn && this.ctx && (this.smoothWriteFn = (0, n.makeSmoothWrite)(this.ctx, .03)), this.smoothWriteFn ?? ((e, t) => e.value = t);
    }
    decoded = new Map();
    decodedBytes = 0;
    ensureDecoded(e, t) {
      let r = this.decoded.get(e);
      if (void 0 !== r) return "object" == typeof r ? r : null;
      let i = t.find(t => t.objectUrl === e)?.duration,
        n = void 0 !== i && Number.isFinite(i) ? (0, o.estimatePcmBytes)(i) : 0;
      return this.decodedBytes + n > 0x18000000 ? this.decoded.set(e, "skipped") : (this.decoded.set(e, "loading"), (0, o.decodeAudioFile)(e).then(t => {
        if ("loading" === this.decoded.get(e)) {
          if (!t || this.decodedBytes + (0, o.pcmBytesOf)(t) > 0x18000000) return void this.decoded.set(e, "skipped");
          this.decodedBytes += (0, o.pcmBytesOf)(t), this.decoded.set(e, t);
        }
      })), null;
    }
    forwardVoices = new Map();
    reverseVoices = new Map();
    stopBufferVoice(e, t) {
      let r = e.get(t);
      modAudioMonitor.release(t);
      if (r) {
        try {
          r.src.stop(), r.src.disconnect(), r.gain.disconnect(), r.fx?.dispose();
        } catch {}
        e.delete(t);
      }
    }
    syncBufferVoice(e, t, r, i, n, a) {
      let o = this.ensureGraph();
      if (!o || !this.limiter) return !1;
      let l = n > 0 ? t.mediaTime : r.duration - t.mediaTime;
      if (!(l >= 0 && l < r.duration)) return this.stopBufferVoice(e, t.key), !0;
      let u = o.currentTime,
        f = Math.min(16, i),
        h = e.get(t.key);
      if (h) {
        let r = h.posMediaTime + n * (u - h.posCtxTime) * h.rate,
          o = n * (t.mediaTime - h.lastMediaTime) < -1e-4;
        (h.url !== t.url || o || Math.abs(r - t.mediaTime) > a * Math.max(1, i)) && (this.stopBufferVoice(e, t.key), h = void 0);
      }
      if (h) Math.abs(h.rate - f) > .001 && (h.posMediaTime += n * (u - h.posCtxTime) * h.rate, h.posCtxTime = u, h.rate = f, h.src.playbackRate.setTargetAtTime(f, u, .03));else {
        let i = o.createBufferSource();
        i.buffer = r, i.playbackRate.value = f;
        let n = o.createBiquadFilter();
        n.type = "lowshelf", n.frequency.value = 200;
        let a = o.createBiquadFilter();
        a.type = "highshelf", a.frequency.value = 2e3;
        let s = o.createGain();
        i.connect(n).connect(a).connect(s).connect(this.limiter), i.start(0, l), h = {
          src: i,
          bass: n,
          treble: a,
          gain: s,
          fx: null,
          posMediaTime: t.mediaTime,
          posCtxTime: u,
          rate: f,
          url: t.url,
          lastMediaTime: t.mediaTime
        }, e.set(t.key, h);
      }
      return h.lastMediaTime = t.mediaTime, modMixerTargets(h,t,u), this.syncAudioFx(h, h.gain, t.audioStages), modAudioMonitor.attach(t.key,t.layerId,h.gain,this.ctx), !0;
    }
    reverseBuffers = new Map();
    loadReversedBuffer(e, t) {
      let r = this.reverseBuffers.get(e);
      if ("loading" === r || "failed" === r) return null;
      if (r) return r;
      let i = this.ensureDecoded(e, t);
      if (i) {
        let t = (0, o.reverseAudioBuffer)(i);
        return this.reverseBuffers.set(e, t), t;
      }
      return "loading" === this.decoded.get(e) || (this.reverseBuffers.set(e, "loading"), (0, o.decodeAudioFile)(e).then(t => {
        "loading" === this.reverseBuffers.get(e) && this.reverseBuffers.set(e, t ? (0, o.reverseAudioBuffer)(t) : "failed");
      })), null;
    }
    syncReverse(e, t, r, i) {
      let n = this.loadReversedBuffer(e.url, i);
      return !!n && this.syncBufferVoice(this.reverseVoices, e, n, t, -1, r);
    }
    elementFor(e) {
      let t = this.elements.get(e);
      if (t) return t;
      (t = new Audio()).preload = "auto", this.elements.set(e, t);
      let r = {
        latency: 0,
        issuedAt: 0
      };
      return this.seekMeta.set(e, r), t.addEventListener("seeked", () => {
        if (r.issuedAt > 0) {
          let e = (performance.now() - r.issuedAt) / 1e3;
          r.issuedAt = 0, r.latency = Math.min(1.5, .6 * r.latency + .4 * e);
        }
      }), t;
    }
    pausedT = null;
    pausedSince = 0;
    prepareWhilePaused(e, t, r) {
      if(t.layers.some(clip=>clip.props[clip.props.type]?.modPlayback?.mode==='stretch'))this.ensureGraph();
      let i = performance.now();
      r !== this.pausedT && (this.pausedT = r, this.pausedSince = i);
      let n = [];
      c(e.compositions, e.assets, t, r, "", 0, new Set([t.id]), {
        volumeDb: 0,
        bassDb: 0,
        trebleDb: 0,
        speed: 1
      }, n);
      if(n.length&&!this.ctx)this.ensureGraph();
      let a = i - this.pausedSince >= 150;
      for (let t of n) {
        if (this.ensureDecoded(t.url, e.assets) || "loading" === this.decoded.get(t.url) || t.speed < .0625 || !a) continue;
        let r = this.elementFor(t.key),
          n = this.seekMeta.get(t.key);
        r.src !== t.url ? (r.src = t.url, n && (n.issuedAt = i), r.currentTime = t.mediaTime) : !r.seeking && Math.abs(r.currentTime - t.mediaTime) > .05 && (n && (n.issuedAt = i), r.currentTime = t.mediaTime);
      }
    }
    sync(e, t, r, i, n = 1) {
      let a = Math.max(0, Math.min(1, e.uiState?.previewVolume ?? 1));
      if (a !== this.previewVolume && (this.previewVolume = a, this.ctx && this.masterGain && this.masterGain.gain.setTargetAtTime(a, this.ctx.currentTime, .015)), !i) {
        this.playing && this.pauseAll(), this.lagMuted = !1, this.paceFlipTimes.length = 0, this.calmSince = null, this.wasLagging = !1, this.prepareWhilePaused(e, t, r);
        return;
      }
      this.pausedT = null;
      let o = performance.now(),
        l = n < .97;
      for (l !== this.wasLagging && (this.wasLagging = l, this.paceFlipTimes.push(o)); this.paceFlipTimes.length > 0 && o - this.paceFlipTimes[0] > 2e3;) this.paceFlipTimes.shift();
      if (!this.lagMuted && this.paceFlipTimes.length >= 4 && (this.lagMuted = !0), this.lagMuted && (l ? this.calmSince = null : (this.calmSince ??= o, o - this.calmSince >= 1e3 && (this.lagMuted = !1, this.paceFlipTimes.length = 0))), this.lagMuted || n < .5) {
        this.playing && this.pauseAll();
        return;
      }
      this.playing = !0, this.ctx && "running" !== this.ctx.state && this.ctx.resume().catch(() => {});
      let u = n >= .97 ? 1 : Math.max(.0625, n),
        f = [];
      c(e.compositions, e.assets, t, r, "", 0, new Set([t.id]), {
        volumeDb: 0,
        bassDb: 0,
        trebleDb: 0,
        speed: 1
      }, f);
      const modNeedsStretch=f.some(instance=>instance.audioStages?.some(stage=>stage.effects.some(effect=>effect.modRequiredStretch)));
      if(modNeedsStretch){const context=this.ensureGraph();if(!context||!(0,modAudioWorklets.audioWorkletsReady)(context)){this.pauseAll();return}}
      let h = Math.max(.1, 2.5 / Math.max(1, t.fps)),
        d = new Set(),
        p = new Set(),
        m = new Set();
      for (let t of f) {
        let r = u * t.speed;
        if (r <= -.0625) {
          this.syncReverse(t, -r, h, e.assets) && m.add(t.key);
          continue;
        }
        if (r < .0625) continue;
        let i = this.ensureDecoded(t.url, e.assets);
        if (i && this.syncBufferVoice(this.forwardVoices, t, i, r, 1, h)) {
          p.add(t.key);
          continue;
        }
        d.add(t.key);
        let n = this.elementFor(t.key),
          a = this.seekMeta.get(t.key),
          o = Math.min(16, r);
        if (n.src !== t.url) n.src = t.url, a && (a.issuedAt = performance.now()), n.currentTime = t.mediaTime;else if (!n.seeking && Math.abs(n.currentTime - t.mediaTime) > .18 * Math.max(1, t.speed)) {
          let e = (a?.latency ?? 0) * o;
          a && (a.issuedAt = performance.now()), n.currentTime = Math.max(0, t.mediaTime + e);
        }
        // Pitch preservation is owned by the shared stretch DSP, not also by
        // the media element (which would compensate twice on this fallback).
        n.preservesPitch = !1;
        n.playbackRate !== o && (n.playbackRate = o);
        let l = this.chainFor(t.key, n);
        if (l && this.ctx) {
          let e = this.ctx.currentTime;
          modMixerTargets(l,t,e), this.syncAudioFx(l, l.gain, t.audioStages);
          modAudioMonitor.attach(t.key,t.layerId,l.gain,this.ctx);
        } else n.volume = Math.min(1, Math.max(0, s(t.volumeDb)));
        if (n.paused) {
          let e = t.mediaTime,
            r = performance.now();
          n.play().then(() => {
            let t = (performance.now() - r) / 1e3 * o;
            t > .03 && !n.paused && (n.currentTime = e + t);
          }).catch(() => {});
        }
      }
      for (let [e, t] of this.elements) if(!d.has(e)){t.paused||t.pause();modAudioMonitor.release(e)}
      for (let e of [...this.forwardVoices.keys()]) p.has(e) || this.stopBufferVoice(this.forwardVoices, e);
      for (let e of [...this.reverseVoices.keys()]) m.has(e) || this.stopBufferVoice(this.reverseVoices, e);
    }
    pauseAll() {
      modAudioMonitor.clear();
      for (let e of (this.playing = !1, this.elements.values())) e.paused || e.pause();
      for (let e of [...this.forwardVoices.keys()]) this.stopBufferVoice(this.forwardVoices, e);
      for (let e of [...this.reverseVoices.keys()]) this.stopBufferVoice(this.reverseVoices, e);
    }
    releaseDocumentMedia() {
      for (let e of (this.pauseAll(), this.chains.values())) try {
        e.source.disconnect(), e.gain.disconnect(), e.fx?.dispose();
      } catch {}
      for (let e of (this.chains.clear(), this.elements.values())) e.src = "";
      this.elements.clear(), this.seekMeta.clear(), this.pausedT = null, this.decoded.clear(), this.decodedBytes = 0, this.reverseBuffers.clear();
    }
    destroy() {
      if (this.releaseDocumentMedia(), this.limiter) {
        try {
          this.limiter.disconnect();
        } catch {}
        this.limiter = null, l = null;
      }
      this.ctx && (this.ctx.close().catch(() => {}), this.ctx = null);
    }
  }
  e.s(["audioMonitor",0,modAudioMonitor,"AudioMixer", 0, d, "BASS_HZ", 0, 200, "LAG_RESUME_PACE", 0, .97, "MIN_PLAYBACK_RATE", 0, .0625, "TREBLE_HZ", 0, 2e3, "prepareDucking", 0, prepareDucking, "collectAudibleInstances", 0, c, "dbToGain", 0, s, "readMasterLevels", 0, function () {
    return l ? l() : null;
  }]);
}
