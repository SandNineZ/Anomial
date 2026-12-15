// Recovered factory; IDs 45174. Original names not inferred.
// Bundle: out/_next/static/chunks/2murlons8pp8y.js
(e, t, r) => {
  "use strict";

  var i = e.r(63194),
    n = e.r(74213),
    a = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";
  r.encode = function (e) {
    for (var t, r, n, o, s, l, u, f = [], h = 0, c = e.length, d = c, p = "string" !== i.getTypeOf(e); h < e.length;) d = c - h, p ? (t = e[h++], r = h < c ? e[h++] : 0, n = h < c ? e[h++] : 0) : (t = e.charCodeAt(h++), r = h < c ? e.charCodeAt(h++) : 0, n = h < c ? e.charCodeAt(h++) : 0), o = t >> 2, s = (3 & t) << 4 | r >> 4, l = d > 1 ? (15 & r) << 2 | n >> 6 : 64, u = d > 2 ? 63 & n : 64, f.push(a.charAt(o) + a.charAt(s) + a.charAt(l) + a.charAt(u));
    return f.join("");
  }, r.decode = function (e) {
    var t,
      r,
      i,
      o,
      s,
      l,
      u,
      f,
      h = 0,
      c = 0,
      d = "data:";
    if (e.substr(0, d.length) === d) throw Error("Invalid base64 input, it looks like a data url.");
    var p = 3 * (e = e.replace(/[^A-Za-z0-9+/=]/g, "")).length / 4;
    if (e.charAt(e.length - 1) === a.charAt(64) && p--, e.charAt(e.length - 2) === a.charAt(64) && p--, p % 1 != 0) throw Error("Invalid base64 input, bad content length.");
    for (f = n.uint8array ? new Uint8Array(0 | p) : Array(0 | p); h < e.length;) o = a.indexOf(e.charAt(h++)), s = a.indexOf(e.charAt(h++)), l = a.indexOf(e.charAt(h++)), u = a.indexOf(e.charAt(h++)), t = o << 2 | s >> 4, r = (15 & s) << 4 | l >> 2, i = (3 & l) << 6 | u, f[c++] = t, 64 !== l && (f[c++] = r), 64 !== u && (f[c++] = i);
    return f;
  };
}
