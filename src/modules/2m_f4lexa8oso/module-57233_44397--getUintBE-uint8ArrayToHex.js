// Recovered factory; IDs 57233, 44397. Original names not inferred.
// Bundle: out/_next/static/chunks/2m_f4lexa8oso.js
e => {
  "use strict";

  var t = e.i(81995),
    r = e.i(84724);
  let n = Object.prototype.toString;
  new globalThis.TextDecoder("utf8"), new globalThis.TextEncoder();
  let i = Array.from({
    length: 256
  }, (e, t) => t.toString(16).padStart(2, "0"));
  function s(e) {
    let {
      byteLength: t
    } = e;
    return 6 === t ? 0x100000000 * e.getUint16(0) + e.getUint32(2) : 5 === t ? 0x100000000 * e.getUint8(0) + e.getUint32(1) : 4 === t ? e.getUint32(0) : 3 === t ? 65536 * e.getUint8(0) + e.getUint16(1) : 2 === t ? e.getUint16(0) : 1 === t ? e.getUint8(0) : void 0;
  }
  function o(e) {
    let t = e.length;
    if ((1 & t) != 0) throw new r.FieldDecodingError("Buffer length must be even");
    for (let r = 0; r < t; r += 2) {
      let t = e[r];
      e[r] = e[r + 1], e[r + 1] = t;
    }
    return e;
  }
  function a(e, t, r, n) {
    let i = t + ~~(r / 8),
      s = r % 8,
      o = e[i];
    o &= 255 >> s;
    let l = 8 - s,
      u = n - l;
    return u < 0 ? o >>= 8 - s - n : u > 0 && (o <<= u, o |= a(e, t, r + l, u)), o;
  }
  e.s(["getUintBE", 0, s, "uint8ArrayToHex", 0, function (e) {
    var t;
    if (t = Uint8Array, !e || e.constructor !== t && "[object Uint8Array]" !== n.call(e)) throw TypeError(`Expected \`Uint8Array\`, got \`${typeof e}\``);
    let r = "";
    for (let t = 0; t < e.length; t++) r += i[e[t]];
    return r;
  }], 44397), e.s(["a2hex", 0, function (e) {
    let t = [];
    for (let r = 0, n = e.length; r < n; r++) {
      let n = Number(e.charCodeAt(r)).toString(16);
      t.push(1 === n.length ? `0${n}` : n);
    }
    return t.join(" ");
  }, "decodeString", 0, function e(n, i) {
    if (255 === n[0] && 254 === n[1]) return e(n.subarray(2), i);
    if ("utf-16le" === i && 254 === n[0] && 255 === n[1]) {
      if ((1 & n.length) != 0) throw new r.FieldDecodingError("Expected even number of octets for 16-bit unicode string");
      return e(o(n), i);
    }
    if ("utf-16be" === i) {
      if ((1 & n.length) != 0) throw new r.FieldDecodingError("Expected even number of octets for 16-bit unicode string");
      return new t.StringType(n.length, "utf-16le").get(o(Uint8Array.from(n)), 0);
    }
    return new t.StringType(n.length, i).get(n, 0);
  }, "decodeUintBE", 0, function (e) {
    if (0 === e.length) throw Error("decodeUintBE: empty Uint8Array");
    return s(new DataView(e.buffer, e.byteOffset, e.byteLength));
  }, "findZero", 0, function (e, t) {
    let r = e.length;
    if ("utf-16le" === t || "utf-16be" === t) {
      for (let t = 0; t + 1 < r; t += 2) if (0 === e[t] && 0 === e[t + 1]) return t;
      return r;
    }
    for (let t = 0; t < r; t++) if (0 === e[t]) return t;
    return r;
  }, "getBit", 0, function (e, t, r) {
    return (e[t] & 1 << r) != 0;
  }, "getBitAllignedNumber", 0, a, "isBitSet", 0, function (e, t, r) {
    return 1 === a(e, t, r, 1);
  }, "stripNulls", 0, function (e) {
    return (e = e.replace(/^\x00+/g, "")).replace(/\x00+$/g, "");
  }, "toRatio", 0, function (e) {
    let t = e.split(" ").map(e => e.trim().toLowerCase());
    if (t.length >= 1) {
      let e = Number.parseFloat(t[0]);
      return 2 === t.length && "db" === t[1] ? {
        dB: e,
        ratio: 10 ** (e / 10)
      } : {
        dB: 10 * Math.log10(e),
        ratio: e
      };
    }
  }, "trimRightNull", 0, function (e) {
    let t = e.indexOf("\0");
    return -1 === t ? e : e.substring(0, t);
  }], 57233);
}
