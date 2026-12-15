// Recovered factory; IDs 54378. Original names not inferred.
// Bundle: out/_next/static/chunks/2murlons8pp8y.js
e => {
  "use strict";

  async function t(t, strict = false) {
    let {
        ALL_FORMATS: r,
        AudioBufferSink: i,
        BlobSource: n,
        Input: a
      } = await e.A(16576),
      o = null;
    try {
      let e = await (await fetch(t)).blob();
      o = new a({
        formats: r,
        source: new n(e)
      });
      let s = await o.getPrimaryAudioTrack();
      if (!s) return null;
      let l = new i(s),
        u = [];
      for await (let e of l.buffers()) u.push(e);
      if (0 === u.length) {
        if (strict) throw Error("The timeline audio track contains no decodable samples.");
        return null;
      }
      let f = u[0].buffer.sampleRate,
        h = Math.max(1, u[0].buffer.numberOfChannels),
        c = u[u.length - 1],
        d = Math.max(1, Math.ceil((c.timestamp + c.duration) * f)),
        p = new AudioBuffer({
          numberOfChannels: h,
          length: d,
          sampleRate: f
        });
      for (let e of u) {
        let t = Math.max(0, Math.round(e.timestamp * f)),
          r = p.length - t;
        if (!(r <= 0)) for (let i = 0; i < h; i++) {
          let n = e.buffer.getChannelData(Math.min(i, e.buffer.numberOfChannels - 1));
          p.getChannelData(i).set(n.length > r ? n.subarray(0, r) : n, t);
        }
      }
      return p;
    } catch (error) {
      if (strict) throw error;
      return null;
    } finally {
      try {
        o?.dispose?.();
      } catch {}
    }
  }
  async function r(e, { strict = false } = {}) {
    try {
      let t = await (await fetch(e)).arrayBuffer(),
        r = new OfflineAudioContext(1, 1, 44100);
      return await r.decodeAudioData(t);
    } catch {
      return await t(e, strict);
    }
  }
  e.s(["decodeAudioFile", 0, r, "estimatePcmBytes", 0, function (e) {
    return 48e3 * Math.max(0, e) * 8;
  }, "pcmBytesOf", 0, function (e) {
    return e.length * e.numberOfChannels * 4;
  }, "reverseAudioBuffer", 0, function (e) {
    let t = new AudioBuffer({
      numberOfChannels: e.numberOfChannels,
      length: e.length,
      sampleRate: e.sampleRate
    });
    for (let r = 0; r < e.numberOfChannels; r++) {
      let i = e.getChannelData(r),
        n = t.getChannelData(r);
      for (let e = 0, t = i.length; e < t; e++) n[e] = i[t - 1 - e];
    }
    return t;
  }]);
}
