// Recovered factory; IDs 77627. Original names not inferred.
// Bundle: out/_next/static/chunks/2murlons8pp8y.js
(e, t, r) => {
  "use strict";

  var i = e.r(92775),
    n = !0,
    a = !0;
  try {
    String.fromCharCode.apply(null, [0]);
  } catch (e) {
    n = !1;
  }
  try {
    String.fromCharCode.apply(null, new Uint8Array(1));
  } catch (e) {
    a = !1;
  }
  for (var o = new i.Buf8(256), s = 0; s < 256; s++) o[s] = s >= 252 ? 6 : s >= 248 ? 5 : s >= 240 ? 4 : s >= 224 ? 3 : s >= 192 ? 2 : 1;
  function l(e, t) {
    if (t < 65534 && (e.subarray && a || !e.subarray && n)) return String.fromCharCode.apply(null, i.shrinkBuf(e, t));
    for (var r = "", o = 0; o < t; o++) r += String.fromCharCode(e[o]);
    return r;
  }
  o[254] = o[254] = 1, r.string2buf = function (e) {
    var t,
      r,
      n,
      a,
      o,
      s = e.length,
      l = 0;
    for (a = 0; a < s; a++) (64512 & (r = e.charCodeAt(a))) == 55296 && a + 1 < s && (64512 & (n = e.charCodeAt(a + 1))) == 56320 && (r = 65536 + (r - 55296 << 10) + (n - 56320), a++), l += r < 128 ? 1 : r < 2048 ? 2 : r < 65536 ? 3 : 4;
    for (t = new i.Buf8(l), o = 0, a = 0; o < l; a++) (64512 & (r = e.charCodeAt(a))) == 55296 && a + 1 < s && (64512 & (n = e.charCodeAt(a + 1))) == 56320 && (r = 65536 + (r - 55296 << 10) + (n - 56320), a++), r < 128 ? t[o++] = r : (r < 2048 ? t[o++] = 192 | r >>> 6 : (r < 65536 ? t[o++] = 224 | r >>> 12 : (t[o++] = 240 | r >>> 18, t[o++] = 128 | r >>> 12 & 63), t[o++] = 128 | r >>> 6 & 63), t[o++] = 128 | 63 & r);
    return t;
  }, r.buf2binstring = function (e) {
    return l(e, e.length);
  }, r.binstring2buf = function (e) {
    for (var t = new i.Buf8(e.length), r = 0, n = t.length; r < n; r++) t[r] = e.charCodeAt(r);
    return t;
  }, r.buf2string = function (e, t) {
    var r,
      i,
      n,
      a,
      s = t || e.length,
      u = Array(2 * s);
    for (i = 0, r = 0; r < s;) {
      if ((n = e[r++]) < 128) {
        u[i++] = n;
        continue;
      }
      if ((a = o[n]) > 4) {
        u[i++] = 65533, r += a - 1;
        continue;
      }
      for (n &= 2 === a ? 31 : 3 === a ? 15 : 7; a > 1 && r < s;) n = n << 6 | 63 & e[r++], a--;
      if (a > 1) {
        u[i++] = 65533;
        continue;
      }
      n < 65536 ? u[i++] = n : (n -= 65536, u[i++] = 55296 | n >> 10 & 1023, u[i++] = 56320 | 1023 & n);
    }
    return l(u, i);
  }, r.utf8border = function (e, t) {
    var r;
    for ((t = t || e.length) > e.length && (t = e.length), r = t - 1; r >= 0 && (192 & e[r]) == 128;) r--;
    return r < 0 || 0 === r ? t : r + o[e[r]] > t ? r : t;
  };
}
