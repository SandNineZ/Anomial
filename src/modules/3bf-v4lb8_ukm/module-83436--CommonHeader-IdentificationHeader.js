// Recovered factory; IDs 83436. Original names not inferred.
// Bundle: out/_next/static/chunks/3bf-v4lb8_ukm.js
e => {
  "use strict";

  var t = e.i(81995),
    a = e.i(8964);
  class r {
    static fromBase64(e) {
      return r.fromBuffer(Uint8Array.from(atob(e), e => e.charCodeAt(0)));
    }
    static fromBuffer(e) {
      return new r(e.length).get(e, 0);
    }
    constructor(e) {
      this.len = e;
    }
    get(e, r) {
      let i = a.AttachedPictureType[t.UINT32_BE.get(e, r)];
      r += 4;
      let s = t.UINT32_BE.get(e, r);
      r += 4;
      let n = new t.StringType(s, "utf-8").get(e, r);
      r += s;
      let o = t.UINT32_BE.get(e, r);
      r += 4;
      let d = new t.StringType(o, "utf-8").get(e, r);
      r += o;
      let l = t.UINT32_BE.get(e, r);
      r += 4;
      let c = t.UINT32_BE.get(e, r);
      r += 4;
      let h = t.UINT32_BE.get(e, r);
      r += 4;
      let g = t.UINT32_BE.get(e, r);
      r += 4;
      let m = t.UINT32_BE.get(e, r);
      return r += 4, {
        type: i,
        format: n,
        description: d,
        width: l,
        height: c,
        colour_depth: h,
        indexed_color: g,
        data: e.slice(r, r + m)
      };
    }
  }
  e.s(["CommonHeader", 0, {
    len: 7,
    get: (e, a) => ({
      packetType: t.UINT8.get(e, a),
      vorbis: new t.StringType(6, "ascii").get(e, a + 1)
    })
  }, "IdentificationHeader", 0, {
    len: 23,
    get: (e, a) => ({
      version: t.UINT32_LE.get(e, a + 0),
      channelMode: t.UINT8.get(e, a + 4),
      sampleRate: t.UINT32_LE.get(e, a + 5),
      bitrateMax: t.UINT32_LE.get(e, a + 9),
      bitrateNominal: t.UINT32_LE.get(e, a + 13),
      bitrateMin: t.UINT32_LE.get(e, a + 17)
    })
  }, "VorbisPictureToken", 0, r]);
}
