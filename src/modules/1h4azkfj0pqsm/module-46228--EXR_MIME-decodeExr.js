// Recovered factory; IDs 46228. Original names not inferred.
// Bundle: out/_next/static/chunks/1h4azkfj0pqsm.js
t => {
  "use strict";

  async function e(e) {
    let r = function (t) {
        let e = new DataView(t);
        if (e.byteLength < 9 || 0x1312f76 !== e.getUint32(0, !0)) throw Error("Invalid OpenEXR file.");
        let r = e.getUint32(4, !0);
        if ((255 & r) != 2 || 6144 & r) throw Error("Deep and multipart EXR files are not supported. Export a single-part RGB/RGBA EXR.");
        let a = 8,
          i = new TextDecoder(),
          o = (r = e.byteLength) => {
            let o = a;
            for (; a < r && 0 !== e.getUint8(a);) a++;
            if (a >= r) throw Error("Truncated EXR header.");
            return i.decode(new Uint8Array(t, o, a++ - o));
          },
          n = 0,
          h = 0,
          s = new Map();
        for (;;) {
          let t = o();
          if (!t) break;
          let r = o();
          if (a + 4 > e.byteLength) throw Error("Truncated EXR header.");
          let i = e.getUint32(a, !0),
            l = (a += 4) + i;
          if (l > e.byteLength) throw Error("Truncated EXR header.");
          if ("dataWindow" === t && "box2i" === r && 16 === i && (n = e.getInt32(a + 8, !0) - e.getInt32(a, !0) + 1, h = e.getInt32(a + 12, !0) - e.getInt32(a + 4, !0) + 1), "channels" === t && "chlist" === r) for (; a < l;) {
            let t = o(l);
            if (!t) break;
            if (a + 16 > l) throw Error("Invalid EXR channels.");
            if (["R", "G", "B", "A"].includes(t)) {
              let r = e.getInt32(a, !0);
              if (![1, 2].includes(r) || 1 !== e.getInt32(a + 8, !0) || 1 !== e.getInt32(a + 12, !0)) throw Error("EXR color channels must be full-resolution HALF or FLOAT.");
              s.set(t, r);
            }
            a += 16;
          }
          if ("chromaticities" === t && "chromaticities" === r && 32 === i && [.64, .33, .3, .6, .15, .06, .3127, .329].some((t, r) => Math.abs(e.getFloat32(a + 4 * r, !0) - t) > .001)) throw Error("This EXR uses non-Rec.709 primaries. Convert it to linear Rec.709/sRGB before importing; wide-gamut color management is not supported yet.");
          a = l;
        }
        if (!["R", "G", "B"].every(t => s.has(t)) || 1 !== new Set(s.values()).size) throw Error("Import a single RGB/RGBA EXR with matching HALF or FLOAT color channels (not layered AOVs).");
        if (n < 1 || h < 1 || n > 16384 || h > 16384 || n * h > 0x1000000) throw Error("EXR dimensions are invalid or exceed the 16-megapixel decode limit.");
        return {
          width: n,
          height: h,
          bitDepth: 1 === s.get("R") ? 16 : 32
        };
      }(e),
      [{
        EXRLoader: a
      }, {
        FloatType: i
      }] = await Promise.all([t.A(80582), t.A(9983)]),
      o = new a().setDataType(i).parse(e);
    if (!(o.data instanceof Float32Array) || o.data.length !== r.width * r.height * 4) throw Error("EXR decoder did not return floating-point RGBA data.");
    let n = o.data,
      h = 4 * r.width,
      s = new Float32Array(h);
    for (let t = 0; t < Math.floor(r.height / 2); t++) {
      let e = t * h,
        a = (r.height - 1 - t) * h;
      s.set(n.subarray(e, e + h)), n.copyWithin(e, a, a + h), n.set(s, a);
    }
    for (let t = 0; t < n.length; t++) {
      let e = n[t];
      if (e - e != 0) throw Error("EXR contains non-finite pixel values (NaN or infinity).");
    }
    return {
      ...r,
      data: n
    };
  }
  function r(t, e) {
    let {
        canvas: r
      } = t,
      a = t.createImageData(r.width, r.height);
    for (let t = 0; t < r.height; t++) for (let i = 0; i < r.width; i++) {
      let o = (Math.floor(t * e.height / r.height) * e.width + Math.floor(i * e.width / r.width)) * 4,
        n = (t * r.width + i) * 4,
        h = Math.max(0, Math.min(1, e.data[o + 3]));
      for (let t = 0; t < 3; t++) {
        let r = h > 0 ? e.data[o + t] / h : 0;
        a.data[n + t] = 255 * Math.pow(Math.max(0, r), 1 / 2.2);
      }
      a.data[n + 3] = 255 * h;
    }
    t.putImageData(a, 0, 0);
  }
  t.s(["EXR_MIME", 0, "image/x-exr", "decodeExr", 0, e, "drawExrPreview", 0, r, "exrThumbnail", 0, function (t) {
    let e = Math.min(1, 224 / Math.max(t.width, t.height)),
      a = document.createElement("canvas");
    a.width = Math.max(1, Math.round(t.width * e)), a.height = Math.max(1, Math.round(t.height * e));
    let i = a.getContext("2d");
    return i ? (r(i, t), a.toDataURL("image/png")) : "";
  }, "isExrFile", 0, function (t) {
    return /\.exr$/i.test(t.name) || /^(image\/(x-)?exr|image\/aces)$/i.test(t.type);
  }]);
}
