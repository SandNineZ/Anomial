// Recovered factory; IDs 92775. Original names not inferred.
// Bundle: out/_next/static/chunks/2murlons8pp8y.js
(e, t, r) => {
  "use strict";

  var i = "u" > typeof Uint8Array && "u" > typeof Uint16Array && "u" > typeof Int32Array;
  r.assign = function (e) {
    for (var t = Array.prototype.slice.call(arguments, 1); t.length;) {
      var r = t.shift();
      if (r) {
        if ("object" != typeof r) throw TypeError(r + "must be non-object");
        for (var i in r) Object.prototype.hasOwnProperty.call(r, i) && (e[i] = r[i]);
      }
    }
    return e;
  }, r.shrinkBuf = function (e, t) {
    return e.length === t ? e : e.subarray ? e.subarray(0, t) : (e.length = t, e);
  };
  var n = {
      arraySet: function (e, t, r, i, n) {
        if (t.subarray && e.subarray) return void e.set(t.subarray(r, r + i), n);
        for (var a = 0; a < i; a++) e[n + a] = t[r + a];
      },
      flattenChunks: function (e) {
        var t, r, i, n, a, o;
        for (t = 0, i = 0, r = e.length; t < r; t++) i += e[t].length;
        for (o = new Uint8Array(i), n = 0, t = 0, r = e.length; t < r; t++) a = e[t], o.set(a, n), n += a.length;
        return o;
      }
    },
    a = {
      arraySet: function (e, t, r, i, n) {
        for (var a = 0; a < i; a++) e[n + a] = t[r + a];
      },
      flattenChunks: function (e) {
        return [].concat.apply([], e);
      }
    };
  r.setTyped = function (e) {
    e ? (r.Buf8 = Uint8Array, r.Buf16 = Uint16Array, r.Buf32 = Int32Array, r.assign(r, n)) : (r.Buf8 = Array, r.Buf16 = Array, r.Buf32 = Array, r.assign(r, a));
  }, r.setTyped(i);
}
