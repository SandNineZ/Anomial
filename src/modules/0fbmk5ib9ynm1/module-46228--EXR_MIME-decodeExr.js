// Recovered factory; IDs 46228. Original names not inferred.
// Bundle: out/_next/static/chunks/0fbmk5ib9ynm1.js
e => {
  "use strict";

  async function t(t) {
    let r = function (e) {
        let t = new DataView(e);
        if (t.byteLength < 9 || 0x1312f76 !== t.getUint32(0, !0)) throw Error("Invalid OpenEXR file.");
        let r = t.getUint32(4, !0);
        if ((255 & r) != 2 || 6144 & r) throw Error("Deep and multipart EXR files are not supported. Export a single-part RGB/RGBA EXR.");
        let i = 8,
          n = new TextDecoder(),
          a = (r = t.byteLength) => {
            let a = i;
            for (; i < r && 0 !== t.getUint8(i);) i++;
            if (i >= r) throw Error("Truncated EXR header.");
            return n.decode(new Uint8Array(e, a, i++ - a));
          },
          o = 0,
          s = 0,
          l = new Map();
        for (;;) {
          let e = a();
          if (!e) break;
          let r = a();
          if (i + 4 > t.byteLength) throw Error("Truncated EXR header.");
          let n = t.getUint32(i, !0),
            u = (i += 4) + n;
          if (u > t.byteLength) throw Error("Truncated EXR header.");
          if ("dataWindow" === e && "box2i" === r && 16 === n && (o = t.getInt32(i + 8, !0) - t.getInt32(i, !0) + 1, s = t.getInt32(i + 12, !0) - t.getInt32(i + 4, !0) + 1), "channels" === e && "chlist" === r) for (; i < u;) {
            let e = a(u);
            if (!e) break;
            if (i + 16 > u) throw Error("Invalid EXR channels.");
            if (["R", "G", "B", "A"].includes(e)) {
              let r = t.getInt32(i, !0);
              if (![1, 2].includes(r) || 1 !== t.getInt32(i + 8, !0) || 1 !== t.getInt32(i + 12, !0)) throw Error("EXR color channels must be full-resolution HALF or FLOAT.");
              l.set(e, r);
            }
            i += 16;
          }
          if ("chromaticities" === e && "chromaticities" === r && 32 === n && [.64, .33, .3, .6, .15, .06, .3127, .329].some((e, r) => Math.abs(t.getFloat32(i + 4 * r, !0) - e) > .001)) throw Error("This EXR uses non-Rec.709 primaries. Convert it to linear Rec.709/sRGB before importing; wide-gamut color management is not supported yet.");
          i = u;
        }
        if (!["R", "G", "B"].every(e => l.has(e)) || 1 !== new Set(l.values()).size) throw Error("Import a single RGB/RGBA EXR with matching HALF or FLOAT color channels (not layered AOVs).");
        if (o < 1 || s < 1 || o > 16384 || s > 16384 || o * s > 0x1000000) throw Error("EXR dimensions are invalid or exceed the 16-megapixel decode limit.");
        return {
          width: o,
          height: s,
          bitDepth: 1 === l.get("R") ? 16 : 32
        };
      }(t),
      [{
        EXRLoader: i
      }, {
        FloatType: n
      }] = await Promise.all([e.A(80582), e.A(9983)]),
      a = new i().setDataType(n).parse(t);
    if (!(a.data instanceof Float32Array) || a.data.length !== r.width * r.height * 4) throw Error("EXR decoder did not return floating-point RGBA data.");
    let o = a.data,
      s = 4 * r.width,
      l = new Float32Array(s);
    for (let e = 0; e < Math.floor(r.height / 2); e++) {
      let t = e * s,
        i = (r.height - 1 - e) * s;
      l.set(o.subarray(t, t + s)), o.copyWithin(t, i, i + s), o.set(l, i);
    }
    for (let e = 0; e < o.length; e++) {
      let t = o[e];
      if (t - t != 0) throw Error("EXR contains non-finite pixel values (NaN or infinity).");
    }
    return {
      ...r,
      data: o
    };
  }
  function r(e, t) {
    let {
        canvas: r
      } = e,
      i = e.createImageData(r.width, r.height);
    for (let e = 0; e < r.height; e++) for (let n = 0; n < r.width; n++) {
      let a = (Math.floor(e * t.height / r.height) * t.width + Math.floor(n * t.width / r.width)) * 4,
        o = (e * r.width + n) * 4,
        s = Math.max(0, Math.min(1, t.data[a + 3]));
      for (let e = 0; e < 3; e++) {
        let r = s > 0 ? t.data[a + e] / s : 0;
        i.data[o + e] = 255 * Math.pow(Math.max(0, r), 1 / 2.2);
      }
      i.data[o + 3] = 255 * s;
    }
    e.putImageData(i, 0, 0);
  }
  e.s(["EXR_MIME", 0, "image/x-exr", "decodeExr", 0, t, "drawExrPreview", 0, r, "exrThumbnail", 0, function (e) {
    let t = Math.min(1, 224 / Math.max(e.width, e.height)),
      i = document.createElement("canvas");
    i.width = Math.max(1, Math.round(e.width * t)), i.height = Math.max(1, Math.round(e.height * t));
    let n = i.getContext("2d");
    return n ? (r(n, e), i.toDataURL("image/png")) : "";
  }, "isExrFile", 0, function (e) {
    return /\.exr$/i.test(e.name) || /^(image\/(x-)?exr|image\/aces)$/i.test(e.type);
  }]);
}
