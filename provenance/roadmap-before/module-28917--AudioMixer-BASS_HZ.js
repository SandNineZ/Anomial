// Recovered factory; IDs 28917. Original names not inferred.
// Bundle: out/_next/static/chunks/2murlons8pp8y.js
e => {
  "use strict";

  var t = e.i(82052),
    r = e.i(85727),
    i = e.i(8439),
    n = e.i(18426),
    a = e.i(37387),
    o = e.i(54378);
  function s(e) {
    return Math.pow(10, e / 20);
  }
  let l = null;
  function u(e, t, i) {
    return e ? (0, r.evalPropertyMod)(e, t) : i;
  }
  let f = [];
  function h(e, t, r) {
    let i = (0, n.audioEffectsOf)(e);
    if (0 === i.length) return r && r.length > 0 ? r : f;
    let a = [{
      effects: i,
      time: t
    }];
    return r && a.push(...r), a;
  }
  function c(e, r, n, a, o, s, l, f, d) {
    if (s >= 8) return;
    let p = (0, t.hasSolo)(n.layers);
    for (let t of n.layers) {
      if (!1 === t.audio || p && !t.solo || a < t.inPoint || a >= t.outPoint) continue;
      let n = t.props;
      if ("audio" === n.type) {
        let e = r.find(e => e.id === n.audio.assetId);
        e?.objectUrl && d.push({
          key: `${o}${t.id}`,
          url: e.objectUrl,
          mediaTime: (0, i.remappedSourceTime)(t, a) ?? a - t.inPoint + n.audio.startTime,
          speed: f.speed * ((0, i.remappedSourceSpeed)(t, a) ?? 1),
          volumeDb: f.volumeDb + u(n.audio.volume, a, 0),
          bassDb: f.bassDb + u(n.audio.bass, a, 0),
          trebleDb: f.trebleDb + u(n.audio.treble, a, 0),
          audioStages: h(t.effects, a, f.audioStages)
        });
      } else if ("video" === n.type) {
        let e = r.find(e => e.id === n.video.assetId);
        e?.objectUrl && !1 !== e.hasAudio && d.push({
          key: `${o}${t.id}`,
          url: e.objectUrl,
          mediaTime: (0, i.remappedSourceTime)(t, a) ?? a - t.inPoint + n.video.startTime,
          speed: f.speed * ((0, i.remappedSourceSpeed)(t, a) ?? 1),
          volumeDb: f.volumeDb + u(n.video.volume, a, 0),
          bassDb: f.bassDb + u(n.video.bass, a, 0),
          trebleDb: f.trebleDb + u(n.video.treble, a, 0),
          audioStages: h(t.effects, a, f.audioStages)
        });
      } else if ("precomp" === n.type) {
        let p = e.find(e => e.id === n.precomp.compId);
        if (p && !l.has(p.id)) {
          l.add(p.id);
          let m = (0, i.remappedSourceTime)(t, a) ?? a - t.inPoint + n.precomp.timeOffset,
            y = {
              volumeDb: f.volumeDb + u(n.precomp.volume, a, 0),
              bassDb: f.bassDb + u(n.precomp.bass, a, 0),
              trebleDb: f.trebleDb + u(n.precomp.treble, a, 0),
              speed: f.speed * ((0, i.remappedSourceSpeed)(t, a) ?? 1),
              audioStages: h(t.effects, a, f.audioStages)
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
        if (this.ctx ??= new AudioContext(), "suspended" === this.ctx.state && this.ctx.resume(), (0, a.ensureAudioWorklets)(this.ctx), !this.limiter) {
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
      return h.lastMediaTime = t.mediaTime, h.gain.gain.setTargetAtTime(s(t.volumeDb), u, .03), h.bass.gain.setTargetAtTime(t.bassDb, u, .03), h.treble.gain.setTargetAtTime(t.trebleDb, u, .03), this.syncAudioFx(h, h.gain, t.audioStages), !0;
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
      let i = performance.now();
      r !== this.pausedT && (this.pausedT = r, this.pausedSince = i);
      let n = [];
      c(e.compositions, e.assets, t, r, "", 0, new Set([t.id]), {
        volumeDb: 0,
        bassDb: 0,
        trebleDb: 0,
        speed: 1
      }, n);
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
        n.playbackRate !== o && (n.preservesPitch = !1, n.playbackRate = o);
        let l = this.chainFor(t.key, n);
        if (l && this.ctx) {
          let e = this.ctx.currentTime;
          l.gain.gain.setTargetAtTime(s(t.volumeDb), e, .03), l.bass.gain.setTargetAtTime(t.bassDb, e, .03), l.treble.gain.setTargetAtTime(t.trebleDb, e, .03), this.syncAudioFx(l, l.gain, t.audioStages);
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
      for (let [e, t] of this.elements) d.has(e) || t.paused || t.pause();
      for (let e of [...this.forwardVoices.keys()]) p.has(e) || this.stopBufferVoice(this.forwardVoices, e);
      for (let e of [...this.reverseVoices.keys()]) m.has(e) || this.stopBufferVoice(this.reverseVoices, e);
    }
    pauseAll() {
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
  e.s(["AudioMixer", 0, d, "BASS_HZ", 0, 200, "LAG_RESUME_PACE", 0, .97, "MIN_PLAYBACK_RATE", 0, .0625, "TREBLE_HZ", 0, 2e3, "collectAudibleInstances", 0, c, "dbToGain", 0, s, "readMasterLevels", 0, function () {
    return l ? l() : null;
  }]);
}
