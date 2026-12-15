// Recovered factory; IDs 31712. Original names not inferred.
// Bundle: out/_next/static/chunks/0fbmk5ib9ynm1.js
e => {
  "use strict";

  function t(e, t, r) {
    let i = [],
      n = t;
    for (; n + 8 <= r;) {
      let t = e.getUint32(n),
        a = String.fromCharCode(e.getUint8(n + 4), e.getUint8(n + 5), e.getUint8(n + 6), e.getUint8(n + 7)),
        o = n + 8;
      if (1 === t ? (t = 0x100000000 * e.getUint32(n + 8) + e.getUint32(n + 12), o = n + 16) : 0 === t && (t = r - n), t < 8 || n + t > r) break;
      i.push({
        type: a,
        start: o,
        end: n + t
      }), n += t;
    }
    return i;
  }
  function r(e, r, i, n) {
    return t(e, r, i).find(e => e.type === n) ?? null;
  }
  e.s(["parseImageSequenceMov", 0, function (e) {
    let i = new DataView(e),
      n = r(i, 0, e.byteLength, "moov");
    if (!n) return null;
    for (let e of t(i, n.start, n.end).filter(e => "trak" === e.type)) {
      let t,
        n = r(i, e.start, e.end, "mdia");
      if (!n) continue;
      let a = r(i, n.start, n.end, "hdlr");
      if (!a || "vide" !== String.fromCharCode(i.getUint8(a.start + 8), i.getUint8(a.start + 9), i.getUint8(a.start + 10), i.getUint8(a.start + 11))) continue;
      let o = r(i, n.start, n.end, "mdhd");
      if (!o) continue;
      let s = 1 === i.getUint8(o.start) ? i.getUint32(o.start + 20) : i.getUint32(o.start + 12);
      if (!s) continue;
      let l = function (e, t, i, n) {
        let a = {
          type: "",
          start: t,
          end: i
        };
        for (let t of n) if (!(a = r(e, a.start, a.end, t))) return null;
        return a;
      }(i, n.start, n.end, ["minf", "stbl"]);
      if (!l) continue;
      let u = r(i, l.start, l.end, "stsd");
      if (!u) continue;
      let c = u.start + 8,
        f = String.fromCharCode(i.getUint8(c + 4), i.getUint8(c + 5), i.getUint8(c + 6), i.getUint8(c + 7));
      if ("png " === f) t = "png";else {
        if ("jpeg" !== f && "mjpg" !== f) continue;
        t = "jpeg";
      }
      let d = i.getUint16(c + 32),
        h = i.getUint16(c + 34),
        m = r(i, l.start, l.end, "stsz");
      if (!m) continue;
      let p = i.getUint32(m.start + 4),
        g = i.getUint32(m.start + 8);
      if (!g) continue;
      let w = Array(g);
      for (let e = 0; e < g; e++) w[e] = p || i.getUint32(m.start + 12 + 4 * e);
      let y = [],
        b = r(i, l.start, l.end, "stco"),
        v = r(i, l.start, l.end, "co64");
      if (b) {
        let e = i.getUint32(b.start + 4);
        y = Array(e);
        for (let t = 0; t < e; t++) y[t] = i.getUint32(b.start + 8 + 4 * t);
      } else {
        if (!v) continue;
        let e = i.getUint32(v.start + 4);
        y = Array(e);
        for (let t = 0; t < e; t++) {
          let e = i.getUint32(v.start + 8 + 8 * t),
            r = i.getUint32(v.start + 12 + 8 * t);
          y[t] = 0x100000000 * e + r;
        }
      }
      let E = r(i, l.start, l.end, "stsc");
      if (!E) continue;
      let x = i.getUint32(E.start + 4),
        A = [];
      for (let e = 0; e < x; e++) {
        let t = E.start + 8 + 12 * e;
        A.push({
          firstChunk: i.getUint32(t),
          samplesPerChunk: i.getUint32(t + 4)
        });
      }
      let S = r(i, l.start, l.end, "stts");
      if (!S) continue;
      let j = i.getUint32(S.start + 4),
        U = Array(g);
      {
        let e = 0,
          t = 0;
        for (let r = 0; r < j && t < g; r++) {
          let n = S.start + 8 + 8 * r,
            a = i.getUint32(n),
            o = i.getUint32(n + 4);
          for (let r = 0; r < a && t < g; r++) U[t++] = e / s, e += o;
        }
        for (; t < g;) U[t] = U[t - 1] ?? 0, t++;
      }
      let k = [],
        R = 0;
      for (let e = 0; e < y.length && R < g; e++) {
        let t = A[0]?.samplesPerChunk ?? 1;
        for (let r of A) if (r.firstChunk <= e + 1) t = r.samplesPerChunk;else break;
        let r = y[e];
        for (let e = 0; e < t && R < g; e++) k.push({
          offset: r,
          size: w[R],
          time: U[R]
        }), r += w[R], R++;
      }
      if (0 === k.length) continue;
      let T = k[k.length - 1],
        I = k.length > 1 ? T.time / (k.length - 1) : 1 / 30;
      return {
        codec: t,
        width: d,
        height: h,
        duration: T.time + I,
        samples: k,
        mime: "png" === t ? "image/png" : "image/jpeg"
      };
    }
    return null;
  }]);
}
