// Recovered factory; IDs 90354. Original names not inferred.
// Bundle: out/_next/static/chunks/2murlons8pp8y.js
(e, t, r) => {
  "use strict";

  for (var i = e.r(63194), n = e.r(74213), a = e.r(71053), o = e.r(32704), s = Array(256), l = 0; l < 256; l++) s[l] = l >= 252 ? 6 : l >= 248 ? 5 : l >= 240 ? 4 : l >= 224 ? 3 : l >= 192 ? 2 : 1;
  s[254] = s[254] = 1;
  var u = function (e) {
      var t,
        r,
        i,
        a,
        o,
        s = e.length,
        l = 0;
      for (a = 0; a < s; a++) (64512 & (r = e.charCodeAt(a))) == 55296 && a + 1 < s && (64512 & (i = e.charCodeAt(a + 1))) == 56320 && (r = 65536 + (r - 55296 << 10) + (i - 56320), a++), l += r < 128 ? 1 : r < 2048 ? 2 : r < 65536 ? 3 : 4;
      for (t = n.uint8array ? new Uint8Array(l) : Array(l), o = 0, a = 0; o < l; a++) (64512 & (r = e.charCodeAt(a))) == 55296 && a + 1 < s && (64512 & (i = e.charCodeAt(a + 1))) == 56320 && (r = 65536 + (r - 55296 << 10) + (i - 56320), a++), r < 128 ? t[o++] = r : (r < 2048 ? t[o++] = 192 | r >>> 6 : (r < 65536 ? t[o++] = 224 | r >>> 12 : (t[o++] = 240 | r >>> 18, t[o++] = 128 | r >>> 12 & 63), t[o++] = 128 | r >>> 6 & 63), t[o++] = 128 | 63 & r);
      return t;
    },
    f = function (e, t) {
      var r;
      for ((t = t || e.length) > e.length && (t = e.length), r = t - 1; r >= 0 && (192 & e[r]) == 128;) r--;
      return r < 0 || 0 === r ? t : r + s[e[r]] > t ? r : t;
    },
    h = function (e) {
      var t,
        r,
        n,
        a,
        o = e.length,
        l = Array(2 * o);
      for (r = 0, t = 0; t < o;) {
        if ((n = e[t++]) < 128) {
          l[r++] = n;
          continue;
        }
        if ((a = s[n]) > 4) {
          l[r++] = 65533, t += a - 1;
          continue;
        }
        for (n &= 2 === a ? 31 : 3 === a ? 15 : 7; a > 1 && t < o;) n = n << 6 | 63 & e[t++], a--;
        if (a > 1) {
          l[r++] = 65533;
          continue;
        }
        n < 65536 ? l[r++] = n : (n -= 65536, l[r++] = 55296 | n >> 10 & 1023, l[r++] = 56320 | 1023 & n);
      }
      return l.length !== r && (l.subarray ? l = l.subarray(0, r) : l.length = r), i.applyFromCharCode(l);
    };
  function c() {
    o.call(this, "utf-8 decode"), this.leftOver = null;
  }
  function d() {
    o.call(this, "utf-8 encode");
  }
  r.utf8encode = function (e) {
    return n.nodebuffer ? a.newBufferFrom(e, "utf-8") : u(e);
  }, r.utf8decode = function (e) {
    return n.nodebuffer ? i.transformTo("nodebuffer", e).toString("utf-8") : h(e = i.transformTo(n.uint8array ? "uint8array" : "array", e));
  }, i.inherits(c, o), c.prototype.processChunk = function (e) {
    var t = i.transformTo(n.uint8array ? "uint8array" : "array", e.data);
    if (this.leftOver && this.leftOver.length) {
      if (n.uint8array) {
        var a = t;
        (t = new Uint8Array(a.length + this.leftOver.length)).set(this.leftOver, 0), t.set(a, this.leftOver.length);
      } else t = this.leftOver.concat(t);
      this.leftOver = null;
    }
    var o = f(t),
      s = t;
    o !== t.length && (n.uint8array ? (s = t.subarray(0, o), this.leftOver = t.subarray(o, t.length)) : (s = t.slice(0, o), this.leftOver = t.slice(o, t.length))), this.push({
      data: r.utf8decode(s),
      meta: e.meta
    });
  }, c.prototype.flush = function () {
    this.leftOver && this.leftOver.length && (this.push({
      data: r.utf8decode(this.leftOver),
      meta: {}
    }), this.leftOver = null);
  }, r.Utf8DecodeWorker = c, i.inherits(d, o), d.prototype.processChunk = function (e) {
    this.push({
      data: r.utf8encode(e.data),
      meta: e.meta
    });
  }, r.Utf8EncodeWorker = d;
}
