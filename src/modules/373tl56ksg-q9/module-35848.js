// Recovered factory; IDs 35848. Original names not inferred.
// Bundle: out/_next/static/chunks/373tl56ksg-q9.js
(e, t, r) => {
  !function () {
    "use strict";

    var r,
      a,
      i,
      n,
      o = {};
    o.version = "6.4.2.2", o.use_lines = !0, o.use_xyz = !1;
    var l = !1;
    if (t.exports ? (t.exports = o, l = !0) : ("function" == typeof define && define.amd && e.v(o), "u" > typeof document ? window.ClipperLib = o : self.ClipperLib = o), l) {
      var s = "chrome";
      r = "Netscape";
    } else {
      var s = navigator.userAgent.toString().toLowerCase();
      r = navigator.appName;
    }
    var p = {};
    -1 != s.indexOf("chrome") && -1 == s.indexOf("chromium") ? p.chrome = 1 : p.chrome = 0, -1 != s.indexOf("chromium") ? p.chromium = 1 : p.chromium = 0, -1 != s.indexOf("safari") && -1 == s.indexOf("chrome") && -1 == s.indexOf("chromium") ? p.safari = 1 : p.safari = 0, -1 != s.indexOf("firefox") ? p.firefox = 1 : p.firefox = 0, -1 != s.indexOf("firefox/17") ? p.firefox17 = 1 : p.firefox17 = 0, -1 != s.indexOf("firefox/15") ? p.firefox15 = 1 : p.firefox15 = 0, -1 != s.indexOf("firefox/3") ? p.firefox3 = 1 : p.firefox3 = 0, -1 != s.indexOf("opera") ? p.opera = 1 : p.opera = 0, -1 != s.indexOf("msie 10") ? p.msie10 = 1 : p.msie10 = 0, -1 != s.indexOf("msie 9") ? p.msie9 = 1 : p.msie9 = 0, -1 != s.indexOf("msie 8") ? p.msie8 = 1 : p.msie8 = 0, -1 != s.indexOf("msie 7") ? p.msie7 = 1 : p.msie7 = 0, -1 != s.indexOf("msie ") ? p.msie = 1 : p.msie = 0, o.biginteger_used = null;
    function u(e, t, r) {
      o.biginteger_used = 1, null != e && ("number" == typeof e && void 0 === t ? this.fromInt(e) : "number" == typeof e ? this.fromNumber(e, t, r) : null == t && "string" != typeof e ? this.fromString(e, 256) : this.fromString(e, t));
    }
    function c() {
      return new u(null, void 0, void 0);
    }
    "Microsoft Internet Explorer" == r ? (u.prototype.am = function (e, t, r, a, i, n) {
      for (var o = 32767 & t, l = t >> 15; --n >= 0;) {
        var s = 32767 & this[e],
          p = this[e++] >> 15,
          u = l * s + p * o;
        i = ((s = o * s + ((32767 & u) << 15) + r[a] + (0x3fffffff & i)) >>> 30) + (u >>> 15) + l * p + (i >>> 30), r[a++] = 0x3fffffff & s;
      }
      return i;
    }, a = 30) : "Netscape" != r ? (u.prototype.am = function (e, t, r, a, i, n) {
      for (; --n >= 0;) {
        var o = t * this[e++] + r[a] + i;
        i = Math.floor(o / 0x4000000), r[a++] = 0x3ffffff & o;
      }
      return i;
    }, a = 26) : (u.prototype.am = function (e, t, r, a, i, n) {
      for (var o = 16383 & t, l = t >> 14; --n >= 0;) {
        var s = 16383 & this[e],
          p = this[e++] >> 14,
          u = l * s + p * o;
        i = ((s = o * s + ((16383 & u) << 14) + r[a] + i) >> 28) + (u >> 14) + l * p, r[a++] = 0xfffffff & s;
      }
      return i;
    }, a = 28), u.prototype.DB = a, u.prototype.DM = (1 << a) - 1, u.prototype.DV = 1 << a, u.prototype.FV = 0x10000000000000, u.prototype.F1 = 52 - a, u.prototype.F2 = 2 * a - 52;
    var d = [];
    for (n = 0, i = 48; n <= 9; ++n) d[i++] = n;
    for (n = 10, i = 97; n < 36; ++n) d[i++] = n;
    for (n = 10, i = 65; n < 36; ++n) d[i++] = n;
    function f(e) {
      return "0123456789abcdefghijklmnopqrstuvwxyz".charAt(e);
    }
    function m(e, t) {
      var r = d[e.charCodeAt(t)];
      return null == r ? -1 : r;
    }
    function h(e) {
      var t = c();
      return t.fromInt(e), t;
    }
    function y(e) {
      var t,
        r = 1;
      return 0 != (t = e >>> 16) && (e = t, r += 16), 0 != (t = e >> 8) && (e = t, r += 8), 0 != (t = e >> 4) && (e = t, r += 4), 0 != (t = e >> 2) && (e = t, r += 2), 0 != (t = e >> 1) && (e = t, r += 1), r;
    }
    function g(e) {
      this.m = e;
    }
    function x(e) {
      this.m = e, this.mp = e.invDigit(), this.mpl = 32767 & this.mp, this.mph = this.mp >> 15, this.um = (1 << e.DB - 15) - 1, this.mt2 = 2 * e.t;
    }
    function v(e, t) {
      return e & t;
    }
    function b(e, t) {
      return e | t;
    }
    function S(e, t) {
      return e ^ t;
    }
    function P(e, t) {
      return e & ~t;
    }
    function M() {}
    function A(e) {
      return e;
    }
    function w(e) {
      this.r2 = c(), this.q3 = c(), u.ONE.dlShiftTo(2 * e.t, this.r2), this.mu = this.r2.divide(e), this.m = e;
    }
    g.prototype.convert = function (e) {
      return e.s < 0 || e.compareTo(this.m) >= 0 ? e.mod(this.m) : e;
    }, g.prototype.revert = function (e) {
      return e;
    }, g.prototype.reduce = function (e) {
      e.divRemTo(this.m, null, e);
    }, g.prototype.mulTo = function (e, t, r) {
      e.multiplyTo(t, r), this.reduce(r);
    }, g.prototype.sqrTo = function (e, t) {
      e.squareTo(t), this.reduce(t);
    }, x.prototype.convert = function (e) {
      var t = c();
      return e.abs().dlShiftTo(this.m.t, t), t.divRemTo(this.m, null, t), e.s < 0 && t.compareTo(u.ZERO) > 0 && this.m.subTo(t, t), t;
    }, x.prototype.revert = function (e) {
      var t = c();
      return e.copyTo(t), this.reduce(t), t;
    }, x.prototype.reduce = function (e) {
      for (; e.t <= this.mt2;) e[e.t++] = 0;
      for (var t = 0; t < this.m.t; ++t) {
        var r = 32767 & e[t],
          a = r * this.mpl + ((r * this.mph + (e[t] >> 15) * this.mpl & this.um) << 15) & e.DM;
        for (r = t + this.m.t, e[r] += this.m.am(0, a, e, t, 0, this.m.t); e[r] >= e.DV;) e[r] -= e.DV, e[++r]++;
      }
      e.clamp(), e.drShiftTo(this.m.t, e), e.compareTo(this.m) >= 0 && e.subTo(this.m, e);
    }, x.prototype.mulTo = function (e, t, r) {
      e.multiplyTo(t, r), this.reduce(r);
    }, x.prototype.sqrTo = function (e, t) {
      e.squareTo(t), this.reduce(t);
    }, u.prototype.copyTo = function (e) {
      for (var t = this.t - 1; t >= 0; --t) e[t] = this[t];
      e.t = this.t, e.s = this.s;
    }, u.prototype.fromInt = function (e) {
      this.t = 1, this.s = e < 0 ? -1 : 0, e > 0 ? this[0] = e : e < -1 ? this[0] = e + this.DV : this.t = 0;
    }, u.prototype.fromString = function (e, t) {
      if (16 == t) r = 4;else if (8 == t) r = 3;else if (256 == t) r = 8;else if (2 == t) r = 1;else if (32 == t) r = 5;else {
        if (4 != t) return void this.fromRadix(e, t);
        r = 2;
      }
      this.t = 0, this.s = 0;
      for (var r, a = e.length, i = !1, n = 0; --a >= 0;) {
        var o = 8 == r ? 255 & e[a] : m(e, a);
        if (o < 0) {
          "-" == e.charAt(a) && (i = !0);
          continue;
        }
        i = !1, 0 == n ? this[this.t++] = o : n + r > this.DB ? (this[this.t - 1] |= (o & (1 << this.DB - n) - 1) << n, this[this.t++] = o >> this.DB - n) : this[this.t - 1] |= o << n, (n += r) >= this.DB && (n -= this.DB);
      }
      8 == r && (128 & e[0]) != 0 && (this.s = -1, n > 0 && (this[this.t - 1] |= (1 << this.DB - n) - 1 << n)), this.clamp(), i && u.ZERO.subTo(this, this);
    }, u.prototype.clamp = function () {
      for (var e = this.s & this.DM; this.t > 0 && this[this.t - 1] == e;) --this.t;
    }, u.prototype.dlShiftTo = function (e, t) {
      var r;
      for (r = this.t - 1; r >= 0; --r) t[r + e] = this[r];
      for (r = e - 1; r >= 0; --r) t[r] = 0;
      t.t = this.t + e, t.s = this.s;
    }, u.prototype.drShiftTo = function (e, t) {
      for (var r = e; r < this.t; ++r) t[r - e] = this[r];
      t.t = Math.max(this.t - e, 0), t.s = this.s;
    }, u.prototype.lShiftTo = function (e, t) {
      var r,
        a = e % this.DB,
        i = this.DB - a,
        n = (1 << i) - 1,
        o = Math.floor(e / this.DB),
        l = this.s << a & this.DM;
      for (r = this.t - 1; r >= 0; --r) t[r + o + 1] = this[r] >> i | l, l = (this[r] & n) << a;
      for (r = o - 1; r >= 0; --r) t[r] = 0;
      t[o] = l, t.t = this.t + o + 1, t.s = this.s, t.clamp();
    }, u.prototype.rShiftTo = function (e, t) {
      t.s = this.s;
      var r = Math.floor(e / this.DB);
      if (r >= this.t) {
        t.t = 0;
        return;
      }
      var a = e % this.DB,
        i = this.DB - a,
        n = (1 << a) - 1;
      t[0] = this[r] >> a;
      for (var o = r + 1; o < this.t; ++o) t[o - r - 1] |= (this[o] & n) << i, t[o - r] = this[o] >> a;
      a > 0 && (t[this.t - r - 1] |= (this.s & n) << i), t.t = this.t - r, t.clamp();
    }, u.prototype.subTo = function (e, t) {
      for (var r = 0, a = 0, i = Math.min(e.t, this.t); r < i;) a += this[r] - e[r], t[r++] = a & this.DM, a >>= this.DB;
      if (e.t < this.t) {
        for (a -= e.s; r < this.t;) a += this[r], t[r++] = a & this.DM, a >>= this.DB;
        a += this.s;
      } else {
        for (a += this.s; r < e.t;) a -= e[r], t[r++] = a & this.DM, a >>= this.DB;
        a -= e.s;
      }
      t.s = a < 0 ? -1 : 0, a < -1 ? t[r++] = this.DV + a : a > 0 && (t[r++] = a), t.t = r, t.clamp();
    }, u.prototype.multiplyTo = function (e, t) {
      var r = this.abs(),
        a = e.abs(),
        i = r.t;
      for (t.t = i + a.t; --i >= 0;) t[i] = 0;
      for (i = 0; i < a.t; ++i) t[i + r.t] = r.am(0, a[i], t, i, 0, r.t);
      t.s = 0, t.clamp(), this.s != e.s && u.ZERO.subTo(t, t);
    }, u.prototype.squareTo = function (e) {
      for (var t = this.abs(), r = e.t = 2 * t.t; --r >= 0;) e[r] = 0;
      for (r = 0; r < t.t - 1; ++r) {
        var a = t.am(r, t[r], e, 2 * r, 0, 1);
        (e[r + t.t] += t.am(r + 1, 2 * t[r], e, 2 * r + 1, a, t.t - r - 1)) >= t.DV && (e[r + t.t] -= t.DV, e[r + t.t + 1] = 1);
      }
      e.t > 0 && (e[e.t - 1] += t.am(r, t[r], e, 2 * r, 0, 1)), e.s = 0, e.clamp();
    }, u.prototype.divRemTo = function (e, t, r) {
      var a = e.abs();
      if (!(a.t <= 0)) {
        var i = this.abs();
        if (i.t < a.t) {
          null != t && t.fromInt(0), null != r && this.copyTo(r);
          return;
        }
        null == r && (r = c());
        var n = c(),
          o = this.s,
          l = e.s,
          s = this.DB - y(a[a.t - 1]);
        s > 0 ? (a.lShiftTo(s, n), i.lShiftTo(s, r)) : (a.copyTo(n), i.copyTo(r));
        var p = n.t,
          d = n[p - 1];
        if (0 != d) {
          var f = d * (1 << this.F1) + (p > 1 ? n[p - 2] >> this.F2 : 0),
            m = this.FV / f,
            h = (1 << this.F1) / f,
            g = 1 << this.F2,
            x = r.t,
            v = x - p,
            b = null == t ? c() : t;
          for (n.dlShiftTo(v, b), r.compareTo(b) >= 0 && (r[r.t++] = 1, r.subTo(b, r)), u.ONE.dlShiftTo(p, b), b.subTo(n, n); n.t < p;) n[n.t++] = 0;
          for (; --v >= 0;) {
            var S = r[--x] == d ? this.DM : Math.floor(r[x] * m + (r[x - 1] + g) * h);
            if ((r[x] += n.am(0, S, r, v, 0, p)) < S) for (n.dlShiftTo(v, b), r.subTo(b, r); r[x] < --S;) r.subTo(b, r);
          }
          null != t && (r.drShiftTo(p, t), o != l && u.ZERO.subTo(t, t)), r.t = p, r.clamp(), s > 0 && r.rShiftTo(s, r), o < 0 && u.ZERO.subTo(r, r);
        }
      }
    }, u.prototype.invDigit = function () {
      if (this.t < 1) return 0;
      var e = this[0];
      if ((1 & e) == 0) return 0;
      var t = 3 & e;
      return (t = (t = (t = (t = t * (2 - (15 & e) * t) & 15) * (2 - (255 & e) * t) & 255) * (2 - ((65535 & e) * t & 65535)) & 65535) * (2 - e * t % this.DV) % this.DV) > 0 ? this.DV - t : -t;
    }, u.prototype.isEven = function () {
      return (this.t > 0 ? 1 & this[0] : this.s) == 0;
    }, u.prototype.exp = function (e, t) {
      if (e > 0xffffffff || e < 1) return u.ONE;
      var r = c(),
        a = c(),
        i = t.convert(this),
        n = y(e) - 1;
      for (i.copyTo(r); --n >= 0;) if (t.sqrTo(r, a), (e & 1 << n) > 0) t.mulTo(a, i, r);else {
        var o = r;
        r = a, a = o;
      }
      return t.revert(r);
    }, u.prototype.toString = function (e) {
      if (this.s < 0) return "-" + this.negate().toString(e);
      if (16 == e) t = 4;else if (8 == e) t = 3;else if (2 == e) t = 1;else if (32 == e) t = 5;else {
        if (4 != e) return this.toRadix(e);
        t = 2;
      }
      var t,
        r,
        a = (1 << t) - 1,
        i = !1,
        n = "",
        o = this.t,
        l = this.DB - o * this.DB % t;
      if (o-- > 0) for (l < this.DB && (r = this[o] >> l) > 0 && (i = !0, n = f(r)); o >= 0;) l < t ? r = (this[o] & (1 << l) - 1) << t - l | this[--o] >> (l += this.DB - t) : (r = this[o] >> (l -= t) & a, l <= 0 && (l += this.DB, --o)), r > 0 && (i = !0), i && (n += f(r));
      return i ? n : "0";
    }, u.prototype.negate = function () {
      var e = c();
      return u.ZERO.subTo(this, e), e;
    }, u.prototype.abs = function () {
      return this.s < 0 ? this.negate() : this;
    }, u.prototype.compareTo = function (e) {
      var t = this.s - e.s;
      if (0 != t) return t;
      var r = this.t;
      if (0 != (t = r - e.t)) return this.s < 0 ? -t : t;
      for (; --r >= 0;) if (0 != (t = this[r] - e[r])) return t;
      return 0;
    }, u.prototype.bitLength = function () {
      return this.t <= 0 ? 0 : this.DB * (this.t - 1) + y(this[this.t - 1] ^ this.s & this.DM);
    }, u.prototype.mod = function (e) {
      var t = c();
      return this.abs().divRemTo(e, null, t), this.s < 0 && t.compareTo(u.ZERO) > 0 && e.subTo(t, t), t;
    }, u.prototype.modPowInt = function (e, t) {
      var r;
      return r = e < 256 || t.isEven() ? new g(t) : new x(t), this.exp(e, r);
    }, u.ZERO = h(0), u.ONE = h(1), M.prototype.convert = A, M.prototype.revert = A, M.prototype.mulTo = function (e, t, r) {
      e.multiplyTo(t, r);
    }, M.prototype.sqrTo = function (e, t) {
      e.squareTo(t);
    }, w.prototype.convert = function (e) {
      if (e.s < 0 || e.t > 2 * this.m.t) return e.mod(this.m);
      if (0 > e.compareTo(this.m)) return e;
      var t = c();
      return e.copyTo(t), this.reduce(t), t;
    }, w.prototype.revert = function (e) {
      return e;
    }, w.prototype.reduce = function (e) {
      for (e.drShiftTo(this.m.t - 1, this.r2), e.t > this.m.t + 1 && (e.t = this.m.t + 1, e.clamp()), this.mu.multiplyUpperTo(this.r2, this.m.t + 1, this.q3), this.m.multiplyLowerTo(this.q3, this.m.t + 1, this.r2); 0 > e.compareTo(this.r2);) e.dAddOffset(1, this.m.t + 1);
      for (e.subTo(this.r2, e); e.compareTo(this.m) >= 0;) e.subTo(this.m, e);
    }, w.prototype.mulTo = function (e, t, r) {
      e.multiplyTo(t, r), this.reduce(r);
    }, w.prototype.sqrTo = function (e, t) {
      e.squareTo(t), this.reduce(t);
    };
    var _ = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97, 101, 103, 107, 109, 113, 127, 131, 137, 139, 149, 151, 157, 163, 167, 173, 179, 181, 191, 193, 197, 199, 211, 223, 227, 229, 233, 239, 241, 251, 257, 263, 269, 271, 277, 281, 283, 293, 307, 311, 313, 317, 331, 337, 347, 349, 353, 359, 367, 373, 379, 383, 389, 397, 401, 409, 419, 421, 431, 433, 439, 443, 449, 457, 461, 463, 467, 479, 487, 491, 499, 503, 509, 521, 523, 541, 547, 557, 563, 569, 571, 577, 587, 593, 599, 601, 607, 613, 617, 619, 631, 641, 643, 647, 653, 659, 661, 673, 677, 683, 691, 701, 709, 719, 727, 733, 739, 743, 751, 757, 761, 769, 773, 787, 797, 809, 811, 821, 823, 827, 829, 839, 853, 857, 859, 863, 877, 881, 883, 887, 907, 911, 919, 929, 937, 941, 947, 953, 967, 971, 977, 983, 991, 997],
      C = 0x4000000 / _[_.length - 1];
    u.prototype.chunkSize = function (e) {
      return Math.floor(Math.LN2 * this.DB / Math.log(e));
    }, u.prototype.toRadix = function (e) {
      if (null == e && (e = 10), 0 == this.signum() || e < 2 || e > 36) return "0";
      var t = this.chunkSize(e),
        r = Math.pow(e, t),
        a = h(r),
        i = c(),
        n = c(),
        o = "";
      for (this.divRemTo(a, i, n); i.signum() > 0;) o = (r + n.intValue()).toString(e).substr(1) + o, i.divRemTo(a, i, n);
      return n.intValue().toString(e) + o;
    }, u.prototype.fromRadix = function (e, t) {
      this.fromInt(0), null == t && (t = 10);
      for (var r = this.chunkSize(t), a = Math.pow(t, r), i = !1, n = 0, o = 0, l = 0; l < e.length; ++l) {
        var s = m(e, l);
        if (s < 0) {
          "-" == e.charAt(l) && 0 == this.signum() && (i = !0);
          continue;
        }
        o = t * o + s, ++n >= r && (this.dMultiply(a), this.dAddOffset(o, 0), n = 0, o = 0);
      }
      n > 0 && (this.dMultiply(Math.pow(t, n)), this.dAddOffset(o, 0)), i && u.ZERO.subTo(this, this);
    }, u.prototype.fromNumber = function (e, t, r) {
      if ("number" == typeof t) {
        if (e < 2) this.fromInt(1);else for (this.fromNumber(e, r), this.testBit(e - 1) || this.bitwiseTo(u.ONE.shiftLeft(e - 1), b, this), this.isEven() && this.dAddOffset(1, 0); !this.isProbablePrime(t);) this.dAddOffset(2, 0), this.bitLength() > e && this.subTo(u.ONE.shiftLeft(e - 1), this);
      } else {
        var a = [],
          i = 7 & e;
        a.length = (e >> 3) + 1, t.nextBytes(a), i > 0 ? a[0] &= (1 << i) - 1 : a[0] = 0, this.fromString(a, 256);
      }
    }, u.prototype.bitwiseTo = function (e, t, r) {
      var a,
        i,
        n = Math.min(e.t, this.t);
      for (a = 0; a < n; ++a) r[a] = t(this[a], e[a]);
      if (e.t < this.t) {
        for (i = e.s & this.DM, a = n; a < this.t; ++a) r[a] = t(this[a], i);
        r.t = this.t;
      } else {
        for (i = this.s & this.DM, a = n; a < e.t; ++a) r[a] = t(i, e[a]);
        r.t = e.t;
      }
      r.s = t(this.s, e.s), r.clamp();
    }, u.prototype.changeBit = function (e, t) {
      var r = u.ONE.shiftLeft(e);
      return this.bitwiseTo(r, t, r), r;
    }, u.prototype.addTo = function (e, t) {
      for (var r = 0, a = 0, i = Math.min(e.t, this.t); r < i;) a += this[r] + e[r], t[r++] = a & this.DM, a >>= this.DB;
      if (e.t < this.t) {
        for (a += e.s; r < this.t;) a += this[r], t[r++] = a & this.DM, a >>= this.DB;
        a += this.s;
      } else {
        for (a += this.s; r < e.t;) a += e[r], t[r++] = a & this.DM, a >>= this.DB;
        a += e.s;
      }
      t.s = a < 0 ? -1 : 0, a > 0 ? t[r++] = a : a < -1 && (t[r++] = this.DV + a), t.t = r, t.clamp();
    }, u.prototype.dMultiply = function (e) {
      this[this.t] = this.am(0, e - 1, this, 0, 0, this.t), ++this.t, this.clamp();
    }, u.prototype.dAddOffset = function (e, t) {
      if (0 != e) {
        for (; this.t <= t;) this[this.t++] = 0;
        for (this[t] += e; this[t] >= this.DV;) this[t] -= this.DV, ++t >= this.t && (this[this.t++] = 0), ++this[t];
      }
    }, u.prototype.multiplyLowerTo = function (e, t, r) {
      var a,
        i = Math.min(this.t + e.t, t);
      for (r.s = 0, r.t = i; i > 0;) r[--i] = 0;
      for (a = r.t - this.t; i < a; ++i) r[i + this.t] = this.am(0, e[i], r, i, 0, this.t);
      for (a = Math.min(e.t, t); i < a; ++i) this.am(0, e[i], r, i, 0, t - i);
      r.clamp();
    }, u.prototype.multiplyUpperTo = function (e, t, r) {
      --t;
      var a = r.t = this.t + e.t - t;
      for (r.s = 0; --a >= 0;) r[a] = 0;
      for (a = Math.max(t - this.t, 0); a < e.t; ++a) r[this.t + a - t] = this.am(t - a, e[a], r, 0, 0, this.t + a - t);
      r.clamp(), r.drShiftTo(1, r);
    }, u.prototype.modInt = function (e) {
      if (e <= 0) return 0;
      var t = this.DV % e,
        r = this.s < 0 ? e - 1 : 0;
      if (this.t > 0) if (0 == t) r = this[0] % e;else for (var a = this.t - 1; a >= 0; --a) r = (t * r + this[a]) % e;
      return r;
    }, u.prototype.millerRabin = function (e) {
      var t = this.subtract(u.ONE),
        r = t.getLowestSetBit();
      if (r <= 0) return !1;
      var a = t.shiftRight(r);
      (e = e + 1 >> 1) > _.length && (e = _.length);
      for (var i = c(), n = 0; n < e; ++n) {
        i.fromInt(_[Math.floor(Math.random() * _.length)]);
        var o = i.modPow(a, this);
        if (0 != o.compareTo(u.ONE) && 0 != o.compareTo(t)) {
          for (var l = 1; l++ < r && 0 != o.compareTo(t);) if (0 == (o = o.modPowInt(2, this)).compareTo(u.ONE)) return !1;
          if (0 != o.compareTo(t)) return !1;
        }
      }
      return !0;
    }, u.prototype.clone = function () {
      var e = c();
      return this.copyTo(e), e;
    }, u.prototype.intValue = function () {
      if (this.s < 0) {
        if (1 == this.t) return this[0] - this.DV;else if (0 == this.t) return -1;
      } else if (1 == this.t) return this[0];else if (0 == this.t) return 0;
      return (this[1] & (1 << 32 - this.DB) - 1) << this.DB | this[0];
    }, u.prototype.byteValue = function () {
      return 0 == this.t ? this.s : this[0] << 24 >> 24;
    }, u.prototype.shortValue = function () {
      return 0 == this.t ? this.s : this[0] << 16 >> 16;
    }, u.prototype.signum = function () {
      return this.s < 0 ? -1 : this.t <= 0 || 1 == this.t && this[0] <= 0 ? 0 : 1;
    }, u.prototype.toByteArray = function () {
      var e = this.t,
        t = [];
      t[0] = this.s;
      var r,
        a = this.DB - e * this.DB % 8,
        i = 0;
      if (e-- > 0) for (a < this.DB && (r = this[e] >> a) != (this.s & this.DM) >> a && (t[i++] = r | this.s << this.DB - a); e >= 0;) a < 8 ? r = (this[e] & (1 << a) - 1) << 8 - a | this[--e] >> (a += this.DB - 8) : (r = this[e] >> (a -= 8) & 255, a <= 0 && (a += this.DB, --e)), (128 & r) != 0 && (r |= -256), 0 == i && (128 & this.s) != (128 & r) && ++i, (i > 0 || r != this.s) && (t[i++] = r);
      return t;
    }, u.prototype.equals = function (e) {
      return 0 == this.compareTo(e);
    }, u.prototype.min = function (e) {
      return 0 > this.compareTo(e) ? this : e;
    }, u.prototype.max = function (e) {
      return this.compareTo(e) > 0 ? this : e;
    }, u.prototype.and = function (e) {
      var t = c();
      return this.bitwiseTo(e, v, t), t;
    }, u.prototype.or = function (e) {
      var t = c();
      return this.bitwiseTo(e, b, t), t;
    }, u.prototype.xor = function (e) {
      var t = c();
      return this.bitwiseTo(e, S, t), t;
    }, u.prototype.andNot = function (e) {
      var t = c();
      return this.bitwiseTo(e, P, t), t;
    }, u.prototype.not = function () {
      for (var e = c(), t = 0; t < this.t; ++t) e[t] = this.DM & ~this[t];
      return e.t = this.t, e.s = ~this.s, e;
    }, u.prototype.shiftLeft = function (e) {
      var t = c();
      return e < 0 ? this.rShiftTo(-e, t) : this.lShiftTo(e, t), t;
    }, u.prototype.shiftRight = function (e) {
      var t = c();
      return e < 0 ? this.lShiftTo(-e, t) : this.rShiftTo(e, t), t;
    }, u.prototype.getLowestSetBit = function () {
      for (var e = 0; e < this.t; ++e) if (0 != this[e]) return e * this.DB + function (e) {
        if (0 == e) return -1;
        var t = 0;
        return (65535 & e) == 0 && (e >>= 16, t += 16), (255 & e) == 0 && (e >>= 8, t += 8), (15 & e) == 0 && (e >>= 4, t += 4), (3 & e) == 0 && (e >>= 2, t += 2), (1 & e) == 0 && ++t, t;
      }(this[e]);
      return this.s < 0 ? this.t * this.DB : -1;
    }, u.prototype.bitCount = function () {
      for (var e = 0, t = this.s & this.DM, r = 0; r < this.t; ++r) e += function (e) {
        for (var t = 0; 0 != e;) e &= e - 1, ++t;
        return t;
      }(this[r] ^ t);
      return e;
    }, u.prototype.testBit = function (e) {
      var t = Math.floor(e / this.DB);
      return t >= this.t ? 0 != this.s : (this[t] & 1 << e % this.DB) != 0;
    }, u.prototype.setBit = function (e) {
      return this.changeBit(e, b);
    }, u.prototype.clearBit = function (e) {
      return this.changeBit(e, P);
    }, u.prototype.flipBit = function (e) {
      return this.changeBit(e, S);
    }, u.prototype.add = function (e) {
      var t = c();
      return this.addTo(e, t), t;
    }, u.prototype.subtract = function (e) {
      var t = c();
      return this.subTo(e, t), t;
    }, u.prototype.multiply = function (e) {
      var t = c();
      return this.multiplyTo(e, t), t;
    }, u.prototype.divide = function (e) {
      var t = c();
      return this.divRemTo(e, t, null), t;
    }, u.prototype.remainder = function (e) {
      var t = c();
      return this.divRemTo(e, null, t), t;
    }, u.prototype.divideAndRemainder = function (e) {
      var t = c(),
        r = c();
      return this.divRemTo(e, t, r), [t, r];
    }, u.prototype.modPow = function (e, t) {
      var r,
        a,
        i = e.bitLength(),
        n = h(1);
      if (i <= 0) return n;
      r = i < 18 ? 1 : i < 48 ? 3 : i < 144 ? 4 : i < 768 ? 5 : 6, a = i < 8 ? new g(t) : t.isEven() ? new w(t) : new x(t);
      var o = [],
        l = 3,
        s = r - 1,
        p = (1 << r) - 1;
      if (o[1] = a.convert(this), r > 1) {
        var u = c();
        for (a.sqrTo(o[1], u); l <= p;) o[l] = c(), a.mulTo(u, o[l - 2], o[l]), l += 2;
      }
      var d,
        f,
        m = e.t - 1,
        v = !0,
        b = c();
      for (i = y(e[m]) - 1; m >= 0;) {
        for (i >= s ? d = e[m] >> i - s & p : (d = (e[m] & (1 << i + 1) - 1) << s - i, m > 0 && (d |= e[m - 1] >> this.DB + i - s)), l = r; (1 & d) == 0;) d >>= 1, --l;
        if ((i -= l) < 0 && (i += this.DB, --m), v) o[d].copyTo(n), v = !1;else {
          for (; l > 1;) a.sqrTo(n, b), a.sqrTo(b, n), l -= 2;
          l > 0 ? a.sqrTo(n, b) : (f = n, n = b, b = f), a.mulTo(b, o[d], n);
        }
        for (; m >= 0 && (e[m] & 1 << i) == 0;) a.sqrTo(n, b), f = n, n = b, b = f, --i < 0 && (i = this.DB - 1, --m);
      }
      return a.revert(n);
    }, u.prototype.modInverse = function (e) {
      var t = e.isEven();
      if (this.isEven() && t || 0 == e.signum()) return u.ZERO;
      for (var r = e.clone(), a = this.clone(), i = h(1), n = h(0), o = h(0), l = h(1); 0 != r.signum();) {
        for (; r.isEven();) r.rShiftTo(1, r), t ? (i.isEven() && n.isEven() || (i.addTo(this, i), n.subTo(e, n)), i.rShiftTo(1, i)) : n.isEven() || n.subTo(e, n), n.rShiftTo(1, n);
        for (; a.isEven();) a.rShiftTo(1, a), t ? (o.isEven() && l.isEven() || (o.addTo(this, o), l.subTo(e, l)), o.rShiftTo(1, o)) : l.isEven() || l.subTo(e, l), l.rShiftTo(1, l);
        r.compareTo(a) >= 0 ? (r.subTo(a, r), t && i.subTo(o, i), n.subTo(l, n)) : (a.subTo(r, a), t && o.subTo(i, o), l.subTo(n, l));
      }
      return 0 != a.compareTo(u.ONE) ? u.ZERO : l.compareTo(e) >= 0 ? l.subtract(e) : 0 > l.signum() && (l.addTo(e, l), 0 > l.signum()) ? l.add(e) : l;
    }, u.prototype.pow = function (e) {
      return this.exp(e, new M());
    }, u.prototype.gcd = function (e) {
      var t = this.s < 0 ? this.negate() : this.clone(),
        r = e.s < 0 ? e.negate() : e.clone();
      if (0 > t.compareTo(r)) {
        var a = t;
        t = r, r = a;
      }
      var i = t.getLowestSetBit(),
        n = r.getLowestSetBit();
      if (n < 0) return t;
      for (i < n && (n = i), n > 0 && (t.rShiftTo(n, t), r.rShiftTo(n, r)); t.signum() > 0;) (i = t.getLowestSetBit()) > 0 && t.rShiftTo(i, t), (i = r.getLowestSetBit()) > 0 && r.rShiftTo(i, r), t.compareTo(r) >= 0 ? (t.subTo(r, t), t.rShiftTo(1, t)) : (r.subTo(t, r), r.rShiftTo(1, r));
      return n > 0 && r.lShiftTo(n, r), r;
    }, u.prototype.isProbablePrime = function (e) {
      var t,
        r = this.abs();
      if (1 == r.t && r[0] <= _[_.length - 1]) {
        for (t = 0; t < _.length; ++t) if (r[0] == _[t]) return !0;
        return !1;
      }
      if (r.isEven()) return !1;
      for (t = 1; t < _.length;) {
        for (var a = _[t], i = t + 1; i < _.length && a < C;) a *= _[i++];
        for (a = r.modInt(a); t < i;) if (a % _[t++] == 0) return !1;
      }
      return r.millerRabin(e);
    }, u.prototype.square = function () {
      var e = c();
      return this.squareTo(e), e;
    }, u.prototype.IsNegative = function () {
      return -1 == this.compareTo(u.ZERO);
    }, u.op_Equality = function (e, t) {
      return 0 == e.compareTo(t);
    }, u.op_Inequality = function (e, t) {
      return 0 != e.compareTo(t);
    }, u.op_GreaterThan = function (e, t) {
      return e.compareTo(t) > 0;
    }, u.op_LessThan = function (e, t) {
      return 0 > e.compareTo(t);
    }, u.op_Addition = function (e, t) {
      return new u(e, void 0, void 0).add(new u(t, void 0, void 0));
    }, u.op_Subtraction = function (e, t) {
      return new u(e, void 0, void 0).subtract(new u(t, void 0, void 0));
    }, u.Int128Mul = function (e, t) {
      return new u(e, void 0, void 0).multiply(new u(t, void 0, void 0));
    }, u.op_Division = function (e, t) {
      return e.divide(t);
    }, u.prototype.ToDouble = function () {
      return parseFloat(this.toString());
    };
    var k = function (e, t) {
      var r;
      if (void 0 === Object.getOwnPropertyNames) {
        for (r in t.prototype) (void 0 === e.prototype[r] || e.prototype[r] === Object.prototype[r]) && (e.prototype[r] = t.prototype[r]);
        for (r in t) void 0 === e[r] && (e[r] = t[r]);
        e.$baseCtor = t;
      } else {
        for (var a = Object.getOwnPropertyNames(t.prototype), i = 0; i < a.length; i++) void 0 === Object.getOwnPropertyDescriptor(e.prototype, a[i]) && Object.defineProperty(e.prototype, a[i], Object.getOwnPropertyDescriptor(t.prototype, a[i]));
        for (r in t) void 0 === e[r] && (e[r] = t[r]);
        e.$baseCtor = t;
      }
    };
    o.Path = function () {
      return [];
    }, o.Path.prototype.push = Array.prototype.push, o.Paths = function () {
      return [];
    }, o.Paths.prototype.push = Array.prototype.push, o.DoublePoint = function () {
      var e = arguments;
      this.X = 0, this.Y = 0, 1 === e.length ? (this.X = e[0].X, this.Y = e[0].Y) : 2 === e.length && (this.X = e[0], this.Y = e[1]);
    }, o.DoublePoint0 = function () {
      this.X = 0, this.Y = 0;
    }, o.DoublePoint0.prototype = o.DoublePoint.prototype, o.DoublePoint1 = function (e) {
      this.X = e.X, this.Y = e.Y;
    }, o.DoublePoint1.prototype = o.DoublePoint.prototype, o.DoublePoint2 = function (e, t) {
      this.X = e, this.Y = t;
    }, o.DoublePoint2.prototype = o.DoublePoint.prototype, o.PolyNode = function () {
      this.m_Parent = null, this.m_polygon = new o.Path(), this.m_Index = 0, this.m_jointype = 0, this.m_endtype = 0, this.m_Childs = [], this.IsOpen = !1;
    }, o.PolyNode.prototype.IsHoleNode = function () {
      for (var e = !0, t = this.m_Parent; null !== t;) e = !e, t = t.m_Parent;
      return e;
    }, o.PolyNode.prototype.ChildCount = function () {
      return this.m_Childs.length;
    }, o.PolyNode.prototype.Contour = function () {
      return this.m_polygon;
    }, o.PolyNode.prototype.AddChild = function (e) {
      var t = this.m_Childs.length;
      this.m_Childs.push(e), e.m_Parent = this, e.m_Index = t;
    }, o.PolyNode.prototype.GetNext = function () {
      return this.m_Childs.length > 0 ? this.m_Childs[0] : this.GetNextSiblingUp();
    }, o.PolyNode.prototype.GetNextSiblingUp = function () {
      return null === this.m_Parent ? null : this.m_Index === this.m_Parent.m_Childs.length - 1 ? this.m_Parent.GetNextSiblingUp() : this.m_Parent.m_Childs[this.m_Index + 1];
    }, o.PolyNode.prototype.Childs = function () {
      return this.m_Childs;
    }, o.PolyNode.prototype.Parent = function () {
      return this.m_Parent;
    }, o.PolyNode.prototype.IsHole = function () {
      return this.IsHoleNode();
    }, o.PolyTree = function () {
      this.m_AllPolys = [], o.PolyNode.call(this);
    }, o.PolyTree.prototype.Clear = function () {
      for (var e = 0, t = this.m_AllPolys.length; e < t; e++) this.m_AllPolys[e] = null;
      this.m_AllPolys.length = 0, this.m_Childs.length = 0;
    }, o.PolyTree.prototype.GetFirst = function () {
      return this.m_Childs.length > 0 ? this.m_Childs[0] : null;
    }, o.PolyTree.prototype.Total = function () {
      var e = this.m_AllPolys.length;
      return e > 0 && this.m_Childs[0] !== this.m_AllPolys[0] && e--, e;
    }, k(o.PolyTree, o.PolyNode), o.Math_Abs_Int64 = o.Math_Abs_Int32 = o.Math_Abs_Double = function (e) {
      return Math.abs(e);
    }, o.Math_Max_Int32_Int32 = function (e, t) {
      return Math.max(e, t);
    }, p.msie || p.opera || p.safari ? o.Cast_Int32 = function (e) {
      return 0 | e;
    } : o.Cast_Int32 = function (e) {
      return ~~e;
    }, void 0 === Number.toInteger && (Number.toInteger = null), p.chrome ? o.Cast_Int64 = function (e) {
      return e < -0x80000000 || e > 0x7fffffff ? e < 0 ? Math.ceil(e) : Math.floor(e) : ~~e;
    } : p.firefox && "function" == typeof Number.toInteger ? o.Cast_Int64 = function (e) {
      return Number.toInteger(e);
    } : p.msie7 || p.msie8 ? o.Cast_Int64 = function (e) {
      return parseInt(e, 10);
    } : p.msie ? o.Cast_Int64 = function (e) {
      return e < -0x80000000 || e > 0x7fffffff ? e < 0 ? Math.ceil(e) : Math.floor(e) : 0 | e;
    } : o.Cast_Int64 = function (e) {
      return e < 0 ? Math.ceil(e) : Math.floor(e);
    }, o.Clear = function (e) {
      e.length = 0;
    }, o.PI = 3.141592653589793, o.PI2 = 6.283185307179586, o.IntPoint = function () {
      var e = arguments,
        t = e.length;
      if (this.X = 0, this.Y = 0, o.use_xyz) {
        if (this.Z = 0, 3 === t) this.X = e[0], this.Y = e[1], this.Z = e[2];else if (2 === t) this.X = e[0], this.Y = e[1], this.Z = 0;else if (1 === t) {
          if (e[0] instanceof o.DoublePoint) {
            var r = e[0];
            this.X = o.Clipper.Round(r.X), this.Y = o.Clipper.Round(r.Y), this.Z = 0;
          } else {
            var a = e[0];
            void 0 === a.Z && (a.Z = 0), this.X = a.X, this.Y = a.Y, this.Z = a.Z;
          }
        } else this.X = 0, this.Y = 0, this.Z = 0;
      } else if (2 === t) this.X = e[0], this.Y = e[1];else if (1 === t) {
        if (e[0] instanceof o.DoublePoint) {
          var r = e[0];
          this.X = o.Clipper.Round(r.X), this.Y = o.Clipper.Round(r.Y);
        } else {
          var a = e[0];
          this.X = a.X, this.Y = a.Y;
        }
      } else this.X = 0, this.Y = 0;
    }, o.IntPoint.op_Equality = function (e, t) {
      return e.X === t.X && e.Y === t.Y;
    }, o.IntPoint.op_Inequality = function (e, t) {
      return e.X !== t.X || e.Y !== t.Y;
    }, o.IntPoint0 = function () {
      this.X = 0, this.Y = 0, o.use_xyz && (this.Z = 0);
    }, o.IntPoint0.prototype = o.IntPoint.prototype, o.IntPoint1 = function (e) {
      this.X = e.X, this.Y = e.Y, o.use_xyz && (void 0 === e.Z ? this.Z = 0 : this.Z = e.Z);
    }, o.IntPoint1.prototype = o.IntPoint.prototype, o.IntPoint1dp = function (e) {
      this.X = o.Clipper.Round(e.X), this.Y = o.Clipper.Round(e.Y), o.use_xyz && (this.Z = 0);
    }, o.IntPoint1dp.prototype = o.IntPoint.prototype, o.IntPoint2 = function (e, t, r) {
      this.X = e, this.Y = t, o.use_xyz && (void 0 === r ? this.Z = 0 : this.Z = r);
    }, o.IntPoint2.prototype = o.IntPoint.prototype, o.IntRect = function () {
      var e = arguments,
        t = e.length;
      if (4 === t) this.left = e[0], this.top = e[1], this.right = e[2], this.bottom = e[3];else if (1 === t) {
        var r = e[0];
        this.left = r.left, this.top = r.top, this.right = r.right, this.bottom = r.bottom;
      } else this.left = 0, this.top = 0, this.right = 0, this.bottom = 0;
    }, o.IntRect0 = function () {
      this.left = 0, this.top = 0, this.right = 0, this.bottom = 0;
    }, o.IntRect0.prototype = o.IntRect.prototype, o.IntRect1 = function (e) {
      this.left = e.left, this.top = e.top, this.right = e.right, this.bottom = e.bottom;
    }, o.IntRect1.prototype = o.IntRect.prototype, o.IntRect4 = function (e, t, r, a) {
      this.left = e, this.top = t, this.right = r, this.bottom = a;
    }, o.IntRect4.prototype = o.IntRect.prototype, o.ClipType = {
      ctIntersection: 0,
      ctUnion: 1,
      ctDifference: 2,
      ctXor: 3
    }, o.PolyType = {
      ptSubject: 0,
      ptClip: 1
    }, o.PolyFillType = {
      pftEvenOdd: 0,
      pftNonZero: 1,
      pftPositive: 2,
      pftNegative: 3
    }, o.JoinType = {
      jtSquare: 0,
      jtRound: 1,
      jtMiter: 2
    }, o.EndType = {
      etOpenSquare: 0,
      etOpenRound: 1,
      etOpenButt: 2,
      etClosedLine: 3,
      etClosedPolygon: 4
    }, o.EdgeSide = {
      esLeft: 0,
      esRight: 1
    }, o.Direction = {
      dRightToLeft: 0,
      dLeftToRight: 1
    }, o.TEdge = function () {
      this.Bot = new o.IntPoint0(), this.Curr = new o.IntPoint0(), this.Top = new o.IntPoint0(), this.Delta = new o.IntPoint0(), this.Dx = 0, this.PolyTyp = o.PolyType.ptSubject, this.Side = o.EdgeSide.esLeft, this.WindDelta = 0, this.WindCnt = 0, this.WindCnt2 = 0, this.OutIdx = 0, this.Next = null, this.Prev = null, this.NextInLML = null, this.NextInAEL = null, this.PrevInAEL = null, this.NextInSEL = null, this.PrevInSEL = null;
    }, o.IntersectNode = function () {
      this.Edge1 = null, this.Edge2 = null, this.Pt = new o.IntPoint0();
    }, o.MyIntersectNodeSort = function () {}, o.MyIntersectNodeSort.Compare = function (e, t) {
      var r = t.Pt.Y - e.Pt.Y;
      return r > 0 ? 1 : r < 0 ? -1 : 0;
    }, o.LocalMinima = function () {
      this.Y = 0, this.LeftBound = null, this.RightBound = null, this.Next = null;
    }, o.Scanbeam = function () {
      this.Y = 0, this.Next = null;
    }, o.Maxima = function () {
      this.X = 0, this.Next = null, this.Prev = null;
    }, o.OutRec = function () {
      this.Idx = 0, this.IsHole = !1, this.IsOpen = !1, this.FirstLeft = null, this.Pts = null, this.BottomPt = null, this.PolyNode = null;
    }, o.OutPt = function () {
      this.Idx = 0, this.Pt = new o.IntPoint0(), this.Next = null, this.Prev = null;
    }, o.Join = function () {
      this.OutPt1 = null, this.OutPt2 = null, this.OffPt = new o.IntPoint0();
    }, o.ClipperBase = function () {
      this.m_MinimaList = null, this.m_CurrentLM = null, this.m_edges = [], this.m_UseFullRange = !1, this.m_HasOpenPaths = !1, this.PreserveCollinear = !1, this.m_Scanbeam = null, this.m_PolyOuts = null, this.m_ActiveEdges = null;
    }, o.ClipperBase.horizontal = -0x20000000000000, o.ClipperBase.Skip = -2, o.ClipperBase.Unassigned = -1, o.ClipperBase.tolerance = 1e-20, o.ClipperBase.loRange = 0x2d413cc, o.ClipperBase.hiRange = 0xfffffffffffff, o.ClipperBase.near_zero = function (e) {
      return e > -o.ClipperBase.tolerance && e < o.ClipperBase.tolerance;
    }, o.ClipperBase.IsHorizontal = function (e) {
      return 0 === e.Delta.Y;
    }, o.ClipperBase.prototype.PointIsVertex = function (e, t) {
      var r = t;
      do {
        if (o.IntPoint.op_Equality(r.Pt, e)) return !0;
        r = r.Next;
      } while (r !== t);
      return !1;
    }, o.ClipperBase.prototype.PointOnLineSegment = function (e, t, r, a) {
      return a ? e.X === t.X && e.Y === t.Y || e.X === r.X && e.Y === r.Y || e.X > t.X == e.X < r.X && e.Y > t.Y == e.Y < r.Y && u.op_Equality(u.Int128Mul(e.X - t.X, r.Y - t.Y), u.Int128Mul(r.X - t.X, e.Y - t.Y)) : e.X === t.X && e.Y === t.Y || e.X === r.X && e.Y === r.Y || e.X > t.X == e.X < r.X && e.Y > t.Y == e.Y < r.Y && (e.X - t.X) * (r.Y - t.Y) == (r.X - t.X) * (e.Y - t.Y);
    }, o.ClipperBase.prototype.PointOnPolygon = function (e, t, r) {
      for (var a = t;;) {
        if (this.PointOnLineSegment(e, a.Pt, a.Next.Pt, r)) return !0;
        if ((a = a.Next) === t) break;
      }
      return !1;
    }, o.ClipperBase.prototype.SlopesEqual = o.ClipperBase.SlopesEqual = function () {
      var e,
        t,
        r,
        a,
        i,
        n,
        l = arguments,
        s = l.length;
      return 3 === s ? (e = l[0], t = l[1], l[2]) ? u.op_Equality(u.Int128Mul(e.Delta.Y, t.Delta.X), u.Int128Mul(e.Delta.X, t.Delta.Y)) : o.Cast_Int64(e.Delta.Y * t.Delta.X) === o.Cast_Int64(e.Delta.X * t.Delta.Y) : 4 === s ? (r = l[0], a = l[1], i = l[2], l[3]) ? u.op_Equality(u.Int128Mul(r.Y - a.Y, a.X - i.X), u.Int128Mul(r.X - a.X, a.Y - i.Y)) : o.Cast_Int64((r.Y - a.Y) * (a.X - i.X)) - o.Cast_Int64((r.X - a.X) * (a.Y - i.Y)) == 0 : (r = l[0], a = l[1], i = l[2], n = l[3], l[4]) ? u.op_Equality(u.Int128Mul(r.Y - a.Y, i.X - n.X), u.Int128Mul(r.X - a.X, i.Y - n.Y)) : o.Cast_Int64((r.Y - a.Y) * (i.X - n.X)) - o.Cast_Int64((r.X - a.X) * (i.Y - n.Y)) == 0;
    }, o.ClipperBase.SlopesEqual3 = function (e, t, r) {
      return r ? u.op_Equality(u.Int128Mul(e.Delta.Y, t.Delta.X), u.Int128Mul(e.Delta.X, t.Delta.Y)) : o.Cast_Int64(e.Delta.Y * t.Delta.X) === o.Cast_Int64(e.Delta.X * t.Delta.Y);
    }, o.ClipperBase.SlopesEqual4 = function (e, t, r, a) {
      return a ? u.op_Equality(u.Int128Mul(e.Y - t.Y, t.X - r.X), u.Int128Mul(e.X - t.X, t.Y - r.Y)) : o.Cast_Int64((e.Y - t.Y) * (t.X - r.X)) - o.Cast_Int64((e.X - t.X) * (t.Y - r.Y)) == 0;
    }, o.ClipperBase.SlopesEqual5 = function (e, t, r, a, i) {
      return i ? u.op_Equality(u.Int128Mul(e.Y - t.Y, r.X - a.X), u.Int128Mul(e.X - t.X, r.Y - a.Y)) : o.Cast_Int64((e.Y - t.Y) * (r.X - a.X)) - o.Cast_Int64((e.X - t.X) * (r.Y - a.Y)) == 0;
    }, o.ClipperBase.prototype.Clear = function () {
      this.DisposeLocalMinimaList();
      for (var e = 0, t = this.m_edges.length; e < t; ++e) {
        for (var r = 0, a = this.m_edges[e].length; r < a; ++r) this.m_edges[e][r] = null;
        o.Clear(this.m_edges[e]);
      }
      o.Clear(this.m_edges), this.m_UseFullRange = !1, this.m_HasOpenPaths = !1;
    }, o.ClipperBase.prototype.DisposeLocalMinimaList = function () {
      for (; null !== this.m_MinimaList;) {
        var e = this.m_MinimaList.Next;
        this.m_MinimaList = null, this.m_MinimaList = e;
      }
      this.m_CurrentLM = null;
    }, o.ClipperBase.prototype.RangeTest = function (e, t) {
      t.Value ? (e.X > o.ClipperBase.hiRange || e.Y > o.ClipperBase.hiRange || -e.X > o.ClipperBase.hiRange || -e.Y > o.ClipperBase.hiRange) && o.Error("Coordinate outside allowed range in RangeTest().") : (e.X > o.ClipperBase.loRange || e.Y > o.ClipperBase.loRange || -e.X > o.ClipperBase.loRange || -e.Y > o.ClipperBase.loRange) && (t.Value = !0, this.RangeTest(e, t));
    }, o.ClipperBase.prototype.InitEdge = function (e, t, r, a) {
      e.Next = t, e.Prev = r, e.Curr.X = a.X, e.Curr.Y = a.Y, o.use_xyz && (e.Curr.Z = a.Z), e.OutIdx = -1;
    }, o.ClipperBase.prototype.InitEdge2 = function (e, t) {
      e.Curr.Y >= e.Next.Curr.Y ? (e.Bot.X = e.Curr.X, e.Bot.Y = e.Curr.Y, o.use_xyz && (e.Bot.Z = e.Curr.Z), e.Top.X = e.Next.Curr.X, e.Top.Y = e.Next.Curr.Y, o.use_xyz && (e.Top.Z = e.Next.Curr.Z)) : (e.Top.X = e.Curr.X, e.Top.Y = e.Curr.Y, o.use_xyz && (e.Top.Z = e.Curr.Z), e.Bot.X = e.Next.Curr.X, e.Bot.Y = e.Next.Curr.Y, o.use_xyz && (e.Bot.Z = e.Next.Curr.Z)), this.SetDx(e), e.PolyTyp = t;
    }, o.ClipperBase.prototype.FindNextLocMin = function (e) {
      for (var t;;) {
        for (; o.IntPoint.op_Inequality(e.Bot, e.Prev.Bot) || o.IntPoint.op_Equality(e.Curr, e.Top);) e = e.Next;
        if (e.Dx !== o.ClipperBase.horizontal && e.Prev.Dx !== o.ClipperBase.horizontal) break;
        for (; e.Prev.Dx === o.ClipperBase.horizontal;) e = e.Prev;
        for (t = e; e.Dx === o.ClipperBase.horizontal;) e = e.Next;
        if (e.Top.Y !== e.Prev.Bot.Y) {
          t.Prev.Bot.X < e.Bot.X && (e = t);
          break;
        }
      }
      return e;
    }, o.ClipperBase.prototype.ProcessBound = function (e, t) {
      var r,
        a,
        i = e;
      if (i.OutIdx === o.ClipperBase.Skip) {
        if (e = i, t) {
          for (; e.Top.Y === e.Next.Bot.Y;) e = e.Next;
          for (; e !== i && e.Dx === o.ClipperBase.horizontal;) e = e.Prev;
        } else {
          for (; e.Top.Y === e.Prev.Bot.Y;) e = e.Prev;
          for (; e !== i && e.Dx === o.ClipperBase.horizontal;) e = e.Next;
        }
        if (e === i) i = t ? e.Next : e.Prev;else {
          e = t ? i.Next : i.Prev;
          var n = new o.LocalMinima();
          n.Next = null, n.Y = e.Bot.Y, n.LeftBound = null, n.RightBound = e, e.WindDelta = 0, i = this.ProcessBound(e, t), this.InsertLocalMinima(n);
        }
        return i;
      }
      if (e.Dx === o.ClipperBase.horizontal && ((r = t ? e.Prev : e.Next).Dx === o.ClipperBase.horizontal ? r.Bot.X !== e.Bot.X && r.Top.X !== e.Bot.X && this.ReverseHorizontal(e) : r.Bot.X !== e.Bot.X && this.ReverseHorizontal(e)), r = e, t) {
        for (; i.Top.Y === i.Next.Bot.Y && i.Next.OutIdx !== o.ClipperBase.Skip;) i = i.Next;
        if (i.Dx === o.ClipperBase.horizontal && i.Next.OutIdx !== o.ClipperBase.Skip) {
          for (a = i; a.Prev.Dx === o.ClipperBase.horizontal;) a = a.Prev;
          a.Prev.Top.X > i.Next.Top.X && (i = a.Prev);
        }
        for (; e !== i;) e.NextInLML = e.Next, e.Dx === o.ClipperBase.horizontal && e !== r && e.Bot.X !== e.Prev.Top.X && this.ReverseHorizontal(e), e = e.Next;
        e.Dx === o.ClipperBase.horizontal && e !== r && e.Bot.X !== e.Prev.Top.X && this.ReverseHorizontal(e), i = i.Next;
      } else {
        for (; i.Top.Y === i.Prev.Bot.Y && i.Prev.OutIdx !== o.ClipperBase.Skip;) i = i.Prev;
        if (i.Dx === o.ClipperBase.horizontal && i.Prev.OutIdx !== o.ClipperBase.Skip) {
          for (a = i; a.Next.Dx === o.ClipperBase.horizontal;) a = a.Next;
          (a.Next.Top.X === i.Prev.Top.X || a.Next.Top.X > i.Prev.Top.X) && (i = a.Next);
        }
        for (; e !== i;) e.NextInLML = e.Prev, e.Dx === o.ClipperBase.horizontal && e !== r && e.Bot.X !== e.Next.Top.X && this.ReverseHorizontal(e), e = e.Prev;
        e.Dx === o.ClipperBase.horizontal && e !== r && e.Bot.X !== e.Next.Top.X && this.ReverseHorizontal(e), i = i.Prev;
      }
      return i;
    }, o.ClipperBase.prototype.AddPath = function (e, t, r) {
      o.use_lines ? r || t !== o.PolyType.ptClip || o.Error("AddPath: Open paths must be subject.") : r || o.Error("AddPath: Open paths have been disabled.");
      var a,
        i = e.length - 1;
      if (r) for (; i > 0 && o.IntPoint.op_Equality(e[i], e[0]);) --i;
      for (; i > 0 && o.IntPoint.op_Equality(e[i], e[i - 1]);) --i;
      if (r && i < 2 || !r && i < 1) return !1;
      for (var n = [], l = 0; l <= i; l++) n.push(new o.TEdge());
      var s = !0;
      n[1].Curr.X = e[1].X, n[1].Curr.Y = e[1].Y, o.use_xyz && (n[1].Curr.Z = e[1].Z);
      var p = {
        Value: this.m_UseFullRange
      };
      this.RangeTest(e[0], p), this.m_UseFullRange = p.Value, p.Value = this.m_UseFullRange, this.RangeTest(e[i], p), this.m_UseFullRange = p.Value, this.InitEdge(n[0], n[1], n[i], e[0]), this.InitEdge(n[i], n[0], n[i - 1], e[i]);
      for (var l = i - 1; l >= 1; --l) p.Value = this.m_UseFullRange, this.RangeTest(e[l], p), this.m_UseFullRange = p.Value, this.InitEdge(n[l], n[l + 1], n[l - 1], e[l]);
      for (var u = n[0], c = u, d = u;;) {
        if (c.Curr === c.Next.Curr && (r || c.Next !== u)) {
          if (c === c.Next) break;
          c === u && (u = c.Next), d = c = this.RemoveEdge(c);
          continue;
        }
        if (c.Prev === c.Next) break;
        if (r && o.ClipperBase.SlopesEqual4(c.Prev.Curr, c.Curr, c.Next.Curr, this.m_UseFullRange) && (!this.PreserveCollinear || !this.Pt2IsBetweenPt1AndPt3(c.Prev.Curr, c.Curr, c.Next.Curr))) {
          c === u && (u = c.Next), d = c = (c = this.RemoveEdge(c)).Prev;
          continue;
        }
        if ((c = c.Next) === d || !r && c.Next === u) break;
      }
      if (!r && c === c.Next || r && c.Prev === c.Next) return !1;
      r || (this.m_HasOpenPaths = !0, u.Prev.OutIdx = o.ClipperBase.Skip), c = u;
      do this.InitEdge2(c, t), c = c.Next, s && c.Curr.Y !== u.Curr.Y && (s = !1); while (c !== u);
      if (s) {
        if (r) return !1;
        c.Prev.OutIdx = o.ClipperBase.Skip;
        var f = new o.LocalMinima();
        for (f.Next = null, f.Y = c.Bot.Y, f.LeftBound = null, f.RightBound = c, f.RightBound.Side = o.EdgeSide.esRight, f.RightBound.WindDelta = 0; c.Bot.X !== c.Prev.Top.X && this.ReverseHorizontal(c), c.Next.OutIdx !== o.ClipperBase.Skip;) c.NextInLML = c.Next, c = c.Next;
        return this.InsertLocalMinima(f), this.m_edges.push(n), !0;
      }
      this.m_edges.push(n);
      var m = null;
      for (o.IntPoint.op_Equality(c.Prev.Bot, c.Prev.Top) && (c = c.Next); (c = this.FindNextLocMin(c)) !== m;) {
        null === m && (m = c);
        var f = new o.LocalMinima();
        f.Next = null, f.Y = c.Bot.Y, c.Dx < c.Prev.Dx ? (f.LeftBound = c.Prev, f.RightBound = c, a = !1) : (f.LeftBound = c, f.RightBound = c.Prev, a = !0), f.LeftBound.Side = o.EdgeSide.esLeft, f.RightBound.Side = o.EdgeSide.esRight, r ? f.LeftBound.Next === f.RightBound ? f.LeftBound.WindDelta = -1 : f.LeftBound.WindDelta = 1 : f.LeftBound.WindDelta = 0, f.RightBound.WindDelta = -f.LeftBound.WindDelta, (c = this.ProcessBound(f.LeftBound, a)).OutIdx === o.ClipperBase.Skip && (c = this.ProcessBound(c, a));
        var h = this.ProcessBound(f.RightBound, !a);
        h.OutIdx === o.ClipperBase.Skip && (h = this.ProcessBound(h, !a)), f.LeftBound.OutIdx === o.ClipperBase.Skip ? f.LeftBound = null : f.RightBound.OutIdx === o.ClipperBase.Skip && (f.RightBound = null), this.InsertLocalMinima(f), a || (c = h);
      }
      return !0;
    }, o.ClipperBase.prototype.AddPaths = function (e, t, r) {
      for (var a = !1, i = 0, n = e.length; i < n; ++i) this.AddPath(e[i], t, r) && (a = !0);
      return a;
    }, o.ClipperBase.prototype.Pt2IsBetweenPt1AndPt3 = function (e, t, r) {
      return !(o.IntPoint.op_Equality(e, r) || o.IntPoint.op_Equality(e, t) || o.IntPoint.op_Equality(r, t)) && (e.X !== r.X ? t.X > e.X == t.X < r.X : t.Y > e.Y == t.Y < r.Y);
    }, o.ClipperBase.prototype.RemoveEdge = function (e) {
      e.Prev.Next = e.Next, e.Next.Prev = e.Prev;
      var t = e.Next;
      return e.Prev = null, t;
    }, o.ClipperBase.prototype.SetDx = function (e) {
      e.Delta.X = e.Top.X - e.Bot.X, e.Delta.Y = e.Top.Y - e.Bot.Y, 0 === e.Delta.Y ? e.Dx = o.ClipperBase.horizontal : e.Dx = e.Delta.X / e.Delta.Y;
    }, o.ClipperBase.prototype.InsertLocalMinima = function (e) {
      if (null === this.m_MinimaList) this.m_MinimaList = e;else if (e.Y >= this.m_MinimaList.Y) e.Next = this.m_MinimaList, this.m_MinimaList = e;else {
        for (var t = this.m_MinimaList; null !== t.Next && e.Y < t.Next.Y;) t = t.Next;
        e.Next = t.Next, t.Next = e;
      }
    }, o.ClipperBase.prototype.PopLocalMinima = function (e, t) {
      return t.v = this.m_CurrentLM, null !== this.m_CurrentLM && this.m_CurrentLM.Y === e && (this.m_CurrentLM = this.m_CurrentLM.Next, !0);
    }, o.ClipperBase.prototype.ReverseHorizontal = function (e) {
      var t = e.Top.X;
      e.Top.X = e.Bot.X, e.Bot.X = t, o.use_xyz && (t = e.Top.Z, e.Top.Z = e.Bot.Z, e.Bot.Z = t);
    }, o.ClipperBase.prototype.Reset = function () {
      if (this.m_CurrentLM = this.m_MinimaList, null !== this.m_CurrentLM) {
        this.m_Scanbeam = null;
        for (var e = this.m_MinimaList; null !== e;) {
          this.InsertScanbeam(e.Y);
          var t = e.LeftBound;
          null !== t && (t.Curr.X = t.Bot.X, t.Curr.Y = t.Bot.Y, o.use_xyz && (t.Curr.Z = t.Bot.Z), t.OutIdx = o.ClipperBase.Unassigned), null !== (t = e.RightBound) && (t.Curr.X = t.Bot.X, t.Curr.Y = t.Bot.Y, o.use_xyz && (t.Curr.Z = t.Bot.Z), t.OutIdx = o.ClipperBase.Unassigned), e = e.Next;
        }
        this.m_ActiveEdges = null;
      }
    }, o.ClipperBase.prototype.InsertScanbeam = function (e) {
      if (null === this.m_Scanbeam) this.m_Scanbeam = new o.Scanbeam(), this.m_Scanbeam.Next = null, this.m_Scanbeam.Y = e;else if (e > this.m_Scanbeam.Y) {
        var t = new o.Scanbeam();
        t.Y = e, t.Next = this.m_Scanbeam, this.m_Scanbeam = t;
      } else {
        for (var r = this.m_Scanbeam; null !== r.Next && e <= r.Next.Y;) r = r.Next;
        if (e === r.Y) return;
        var a = new o.Scanbeam();
        a.Y = e, a.Next = r.Next, r.Next = a;
      }
    }, o.ClipperBase.prototype.PopScanbeam = function (e) {
      return null === this.m_Scanbeam ? (e.v = 0, !1) : (e.v = this.m_Scanbeam.Y, this.m_Scanbeam = this.m_Scanbeam.Next, !0);
    }, o.ClipperBase.prototype.LocalMinimaPending = function () {
      return null !== this.m_CurrentLM;
    }, o.ClipperBase.prototype.CreateOutRec = function () {
      var e = new o.OutRec();
      return e.Idx = o.ClipperBase.Unassigned, e.IsHole = !1, e.IsOpen = !1, e.FirstLeft = null, e.Pts = null, e.BottomPt = null, e.PolyNode = null, this.m_PolyOuts.push(e), e.Idx = this.m_PolyOuts.length - 1, e;
    }, o.ClipperBase.prototype.DisposeOutRec = function (e) {
      var t = this.m_PolyOuts[e];
      t.Pts = null, t = null, this.m_PolyOuts[e] = null;
    }, o.ClipperBase.prototype.UpdateEdgeIntoAEL = function (e) {
      null === e.NextInLML && o.Error("UpdateEdgeIntoAEL: invalid call");
      var t = e.PrevInAEL,
        r = e.NextInAEL;
      return e.NextInLML.OutIdx = e.OutIdx, null !== t ? t.NextInAEL = e.NextInLML : this.m_ActiveEdges = e.NextInLML, null !== r && (r.PrevInAEL = e.NextInLML), e.NextInLML.Side = e.Side, e.NextInLML.WindDelta = e.WindDelta, e.NextInLML.WindCnt = e.WindCnt, e.NextInLML.WindCnt2 = e.WindCnt2, (e = e.NextInLML).Curr.X = e.Bot.X, e.Curr.Y = e.Bot.Y, e.PrevInAEL = t, e.NextInAEL = r, o.ClipperBase.IsHorizontal(e) || this.InsertScanbeam(e.Top.Y), e;
    }, o.ClipperBase.prototype.SwapPositionsInAEL = function (e, t) {
      if (e.NextInAEL !== e.PrevInAEL && t.NextInAEL !== t.PrevInAEL) {
        if (e.NextInAEL === t) {
          var r = t.NextInAEL;
          null !== r && (r.PrevInAEL = e);
          var a = e.PrevInAEL;
          null !== a && (a.NextInAEL = t), t.PrevInAEL = a, t.NextInAEL = e, e.PrevInAEL = t, e.NextInAEL = r;
        } else if (t.NextInAEL === e) {
          var i = e.NextInAEL;
          null !== i && (i.PrevInAEL = t);
          var n = t.PrevInAEL;
          null !== n && (n.NextInAEL = e), e.PrevInAEL = n, e.NextInAEL = t, t.PrevInAEL = e, t.NextInAEL = i;
        } else {
          var o = e.NextInAEL,
            l = e.PrevInAEL;
          e.NextInAEL = t.NextInAEL, null !== e.NextInAEL && (e.NextInAEL.PrevInAEL = e), e.PrevInAEL = t.PrevInAEL, null !== e.PrevInAEL && (e.PrevInAEL.NextInAEL = e), t.NextInAEL = o, null !== t.NextInAEL && (t.NextInAEL.PrevInAEL = t), t.PrevInAEL = l, null !== t.PrevInAEL && (t.PrevInAEL.NextInAEL = t);
        }
        null === e.PrevInAEL ? this.m_ActiveEdges = e : null === t.PrevInAEL && (this.m_ActiveEdges = t);
      }
    }, o.ClipperBase.prototype.DeleteFromAEL = function (e) {
      var t = e.PrevInAEL,
        r = e.NextInAEL;
      (null !== t || null !== r || e === this.m_ActiveEdges) && (null !== t ? t.NextInAEL = r : this.m_ActiveEdges = r, null !== r && (r.PrevInAEL = t), e.NextInAEL = null, e.PrevInAEL = null);
    }, o.Clipper = function (e) {
      void 0 === e && (e = 0), this.m_PolyOuts = null, this.m_ClipType = o.ClipType.ctIntersection, this.m_Scanbeam = null, this.m_Maxima = null, this.m_ActiveEdges = null, this.m_SortedEdges = null, this.m_IntersectList = null, this.m_IntersectNodeComparer = null, this.m_ExecuteLocked = !1, this.m_ClipFillType = o.PolyFillType.pftEvenOdd, this.m_SubjFillType = o.PolyFillType.pftEvenOdd, this.m_Joins = null, this.m_GhostJoins = null, this.m_UsingPolyTree = !1, this.ReverseSolution = !1, this.StrictlySimple = !1, o.ClipperBase.call(this), this.m_Scanbeam = null, this.m_Maxima = null, this.m_ActiveEdges = null, this.m_SortedEdges = null, this.m_IntersectList = [], this.m_IntersectNodeComparer = o.MyIntersectNodeSort.Compare, this.m_ExecuteLocked = !1, this.m_UsingPolyTree = !1, this.m_PolyOuts = [], this.m_Joins = [], this.m_GhostJoins = [], this.ReverseSolution = (1 & e) != 0, this.StrictlySimple = (2 & e) != 0, this.PreserveCollinear = (4 & e) != 0, o.use_xyz && (this.ZFillFunction = null);
    }, o.Clipper.ioReverseSolution = 1, o.Clipper.ioStrictlySimple = 2, o.Clipper.ioPreserveCollinear = 4, o.Clipper.prototype.Clear = function () {
      0 !== this.m_edges.length && (this.DisposeAllPolyPts(), o.ClipperBase.prototype.Clear.call(this));
    }, o.Clipper.prototype.InsertMaxima = function (e) {
      var t = new o.Maxima();
      if (t.X = e, null === this.m_Maxima) this.m_Maxima = t, this.m_Maxima.Next = null, this.m_Maxima.Prev = null;else if (e < this.m_Maxima.X) t.Next = this.m_Maxima, t.Prev = null, this.m_Maxima = t;else {
        for (var r = this.m_Maxima; null !== r.Next && e >= r.Next.X;) r = r.Next;
        if (e === r.X) return;
        t.Next = r.Next, t.Prev = r, null !== r.Next && (r.Next.Prev = t), r.Next = t;
      }
    }, o.Clipper.prototype.Execute = function () {
      var e = arguments,
        t = e.length,
        r = e[1] instanceof o.PolyTree;
      if (4 !== t || r) {
        if (4 === t && r) {
          var a = e[0],
            i = e[1],
            n = e[2],
            l = e[3];
          if (this.m_ExecuteLocked) return !1;
          this.m_ExecuteLocked = !0, this.m_SubjFillType = n, this.m_ClipFillType = l, this.m_ClipType = a, this.m_UsingPolyTree = !0;
          try {
            var s = this.ExecuteInternal();
            s && this.BuildResult2(i);
          } finally {
            this.DisposeAllPolyPts(), this.m_ExecuteLocked = !1;
          }
          return s;
        } else if (2 !== t || r) {
          if (2 === t && r) {
            var a = e[0],
              i = e[1];
            return this.Execute(a, i, o.PolyFillType.pftEvenOdd, o.PolyFillType.pftEvenOdd);
          }
        } else {
          var a = e[0],
            p = e[1];
          return this.Execute(a, p, o.PolyFillType.pftEvenOdd, o.PolyFillType.pftEvenOdd);
        }
      } else {
        var a = e[0],
          p = e[1],
          n = e[2],
          l = e[3];
        if (this.m_ExecuteLocked) return !1;
        this.m_HasOpenPaths && o.Error("Error: PolyTree struct is needed for open path clipping."), this.m_ExecuteLocked = !0, o.Clear(p), this.m_SubjFillType = n, this.m_ClipFillType = l, this.m_ClipType = a, this.m_UsingPolyTree = !1;
        try {
          var s = this.ExecuteInternal();
          s && this.BuildResult(p);
        } finally {
          this.DisposeAllPolyPts(), this.m_ExecuteLocked = !1;
        }
        return s;
      }
    }, o.Clipper.prototype.FixHoleLinkage = function (e) {
      if (null !== e.FirstLeft && (e.IsHole === e.FirstLeft.IsHole || null === e.FirstLeft.Pts)) {
        for (var t = e.FirstLeft; null !== t && (t.IsHole === e.IsHole || null === t.Pts);) t = t.FirstLeft;
        e.FirstLeft = t;
      }
    }, o.Clipper.prototype.ExecuteInternal = function () {
      try {
        this.Reset(), this.m_SortedEdges = null, this.m_Maxima = null;
        var e,
          t,
          r,
          a = {},
          i = {};
        if (!this.PopScanbeam(a)) return !1;
        for (this.InsertLocalMinimaIntoAEL(a.v); this.PopScanbeam(i) || this.LocalMinimaPending();) {
          if (this.ProcessHorizontals(), this.m_GhostJoins.length = 0, !this.ProcessIntersections(i.v)) return !1;
          this.ProcessEdgesAtTopOfScanbeam(i.v), a.v = i.v, this.InsertLocalMinimaIntoAEL(a.v);
        }
        for (t = 0, r = this.m_PolyOuts.length; t < r; t++) e = this.m_PolyOuts[t], null === e.Pts || e.IsOpen || (e.IsHole ^ this.ReverseSolution) == this.Area$1(e) > 0 && this.ReversePolyPtLinks(e.Pts);
        for (this.JoinCommonEdges(), t = 0, r = this.m_PolyOuts.length; t < r; t++) e = this.m_PolyOuts[t], null !== e.Pts && (e.IsOpen ? this.FixupOutPolyline(e) : this.FixupOutPolygon(e));
        return this.StrictlySimple && this.DoSimplePolygons(), !0;
      } finally {
        this.m_Joins.length = 0, this.m_GhostJoins.length = 0;
      }
    }, o.Clipper.prototype.DisposeAllPolyPts = function () {
      for (var e = 0, t = this.m_PolyOuts.length; e < t; ++e) this.DisposeOutRec(e);
      o.Clear(this.m_PolyOuts);
    }, o.Clipper.prototype.AddJoin = function (e, t, r) {
      var a = new o.Join();
      a.OutPt1 = e, a.OutPt2 = t, a.OffPt.X = r.X, a.OffPt.Y = r.Y, o.use_xyz && (a.OffPt.Z = r.Z), this.m_Joins.push(a);
    }, o.Clipper.prototype.AddGhostJoin = function (e, t) {
      var r = new o.Join();
      r.OutPt1 = e, r.OffPt.X = t.X, r.OffPt.Y = t.Y, o.use_xyz && (r.OffPt.Z = t.Z), this.m_GhostJoins.push(r);
    }, o.Clipper.prototype.SetZ = function (e, t, r) {
      if (null !== this.ZFillFunction) if (0 !== e.Z || null === this.ZFillFunction) return;else o.IntPoint.op_Equality(e, t.Bot) ? e.Z = t.Bot.Z : o.IntPoint.op_Equality(e, t.Top) ? e.Z = t.Top.Z : o.IntPoint.op_Equality(e, r.Bot) ? e.Z = r.Bot.Z : o.IntPoint.op_Equality(e, r.Top) ? e.Z = r.Top.Z : this.ZFillFunction(t.Bot, t.Top, r.Bot, r.Top, e);
    }, o.Clipper.prototype.InsertLocalMinimaIntoAEL = function (e) {
      for (var t, r, a = {}; this.PopLocalMinima(e, a);) {
        t = a.v.LeftBound, r = a.v.RightBound;
        var i = null;
        if (null === t ? (this.InsertEdgeIntoAEL(r, null), this.SetWindingCount(r), this.IsContributing(r) && (i = this.AddOutPt(r, r.Bot))) : (null === r ? (this.InsertEdgeIntoAEL(t, null), this.SetWindingCount(t), this.IsContributing(t) && (i = this.AddOutPt(t, t.Bot))) : (this.InsertEdgeIntoAEL(t, null), this.InsertEdgeIntoAEL(r, t), this.SetWindingCount(t), r.WindCnt = t.WindCnt, r.WindCnt2 = t.WindCnt2, this.IsContributing(t) && (i = this.AddLocalMinPoly(t, r, t.Bot))), this.InsertScanbeam(t.Top.Y)), null !== r && (o.ClipperBase.IsHorizontal(r) ? (null !== r.NextInLML && this.InsertScanbeam(r.NextInLML.Top.Y), this.AddEdgeToSEL(r)) : this.InsertScanbeam(r.Top.Y)), null !== t && null !== r) {
          if (null !== i && o.ClipperBase.IsHorizontal(r) && this.m_GhostJoins.length > 0 && 0 !== r.WindDelta) for (var n = 0, l = this.m_GhostJoins.length; n < l; n++) {
            var s = this.m_GhostJoins[n];
            this.HorzSegmentsOverlap(s.OutPt1.Pt.X, s.OffPt.X, r.Bot.X, r.Top.X) && this.AddJoin(s.OutPt1, i, s.OffPt);
          }
          if (t.OutIdx >= 0 && null !== t.PrevInAEL && t.PrevInAEL.Curr.X === t.Bot.X && t.PrevInAEL.OutIdx >= 0 && o.ClipperBase.SlopesEqual5(t.PrevInAEL.Curr, t.PrevInAEL.Top, t.Curr, t.Top, this.m_UseFullRange) && 0 !== t.WindDelta && 0 !== t.PrevInAEL.WindDelta) {
            var p = this.AddOutPt(t.PrevInAEL, t.Bot);
            this.AddJoin(i, p, t.Top);
          }
          if (t.NextInAEL !== r) {
            if (r.OutIdx >= 0 && r.PrevInAEL.OutIdx >= 0 && o.ClipperBase.SlopesEqual5(r.PrevInAEL.Curr, r.PrevInAEL.Top, r.Curr, r.Top, this.m_UseFullRange) && 0 !== r.WindDelta && 0 !== r.PrevInAEL.WindDelta) {
              var p = this.AddOutPt(r.PrevInAEL, r.Bot);
              this.AddJoin(i, p, r.Top);
            }
            var u = t.NextInAEL;
            if (null !== u) for (; u !== r;) this.IntersectEdges(r, u, t.Curr), u = u.NextInAEL;
          }
        }
      }
    }, o.Clipper.prototype.InsertEdgeIntoAEL = function (e, t) {
      if (null === this.m_ActiveEdges) e.PrevInAEL = null, e.NextInAEL = null, this.m_ActiveEdges = e;else if (null === t && this.E2InsertsBeforeE1(this.m_ActiveEdges, e)) e.PrevInAEL = null, e.NextInAEL = this.m_ActiveEdges, this.m_ActiveEdges.PrevInAEL = e, this.m_ActiveEdges = e;else {
        for (null === t && (t = this.m_ActiveEdges); null !== t.NextInAEL && !this.E2InsertsBeforeE1(t.NextInAEL, e);) t = t.NextInAEL;
        e.NextInAEL = t.NextInAEL, null !== t.NextInAEL && (t.NextInAEL.PrevInAEL = e), e.PrevInAEL = t, t.NextInAEL = e;
      }
    }, o.Clipper.prototype.E2InsertsBeforeE1 = function (e, t) {
      return t.Curr.X !== e.Curr.X ? t.Curr.X < e.Curr.X : t.Top.Y > e.Top.Y ? t.Top.X < o.Clipper.TopX(e, t.Top.Y) : e.Top.X > o.Clipper.TopX(t, e.Top.Y);
    }, o.Clipper.prototype.IsEvenOddFillType = function (e) {
      return e.PolyTyp === o.PolyType.ptSubject ? this.m_SubjFillType === o.PolyFillType.pftEvenOdd : this.m_ClipFillType === o.PolyFillType.pftEvenOdd;
    }, o.Clipper.prototype.IsEvenOddAltFillType = function (e) {
      return e.PolyTyp === o.PolyType.ptSubject ? this.m_ClipFillType === o.PolyFillType.pftEvenOdd : this.m_SubjFillType === o.PolyFillType.pftEvenOdd;
    }, o.Clipper.prototype.IsContributing = function (e) {
      var t, r;
      switch (e.PolyTyp === o.PolyType.ptSubject ? (t = this.m_SubjFillType, r = this.m_ClipFillType) : (t = this.m_ClipFillType, r = this.m_SubjFillType), t) {
        case o.PolyFillType.pftEvenOdd:
          if (0 === e.WindDelta && 1 !== e.WindCnt) return !1;
          break;
        case o.PolyFillType.pftNonZero:
          if (1 !== Math.abs(e.WindCnt)) return !1;
          break;
        case o.PolyFillType.pftPositive:
          if (1 !== e.WindCnt) return !1;
          break;
        default:
          if (-1 !== e.WindCnt) return !1;
      }
      switch (this.m_ClipType) {
        case o.ClipType.ctIntersection:
          switch (r) {
            case o.PolyFillType.pftEvenOdd:
            case o.PolyFillType.pftNonZero:
              return 0 !== e.WindCnt2;
            case o.PolyFillType.pftPositive:
              return e.WindCnt2 > 0;
            default:
              return e.WindCnt2 < 0;
          }
        case o.ClipType.ctUnion:
          switch (r) {
            case o.PolyFillType.pftEvenOdd:
            case o.PolyFillType.pftNonZero:
              return 0 === e.WindCnt2;
            case o.PolyFillType.pftPositive:
              return e.WindCnt2 <= 0;
            default:
              return e.WindCnt2 >= 0;
          }
        case o.ClipType.ctDifference:
          if (e.PolyTyp === o.PolyType.ptSubject) switch (r) {
            case o.PolyFillType.pftEvenOdd:
            case o.PolyFillType.pftNonZero:
              return 0 === e.WindCnt2;
            case o.PolyFillType.pftPositive:
              return e.WindCnt2 <= 0;
            default:
              return e.WindCnt2 >= 0;
          }
          switch (r) {
            case o.PolyFillType.pftEvenOdd:
            case o.PolyFillType.pftNonZero:
              return 0 !== e.WindCnt2;
            case o.PolyFillType.pftPositive:
              return e.WindCnt2 > 0;
            default:
              return e.WindCnt2 < 0;
          }
        case o.ClipType.ctXor:
          if (0 === e.WindDelta) switch (r) {
            case o.PolyFillType.pftEvenOdd:
            case o.PolyFillType.pftNonZero:
              return 0 === e.WindCnt2;
            case o.PolyFillType.pftPositive:
              return e.WindCnt2 <= 0;
            default:
              return e.WindCnt2 >= 0;
          }
      }
      return !0;
    }, o.Clipper.prototype.SetWindingCount = function (e) {
      for (var t = e.PrevInAEL; null !== t && (t.PolyTyp !== e.PolyTyp || 0 === t.WindDelta);) t = t.PrevInAEL;
      if (null === t) {
        var r = e.PolyTyp === o.PolyType.ptSubject ? this.m_SubjFillType : this.m_ClipFillType;
        0 === e.WindDelta ? e.WindCnt = r === o.PolyFillType.pftNegative ? -1 : 1 : e.WindCnt = e.WindDelta, e.WindCnt2 = 0, t = this.m_ActiveEdges;
      } else if (0 === e.WindDelta && this.m_ClipType !== o.ClipType.ctUnion) e.WindCnt = 1, e.WindCnt2 = t.WindCnt2, t = t.NextInAEL;else if (this.IsEvenOddFillType(e)) {
        if (0 === e.WindDelta) {
          for (var a = !0, i = t.PrevInAEL; null !== i;) i.PolyTyp === t.PolyTyp && 0 !== i.WindDelta && (a = !a), i = i.PrevInAEL;
          e.WindCnt = +!a;
        } else e.WindCnt = e.WindDelta;
        e.WindCnt2 = t.WindCnt2, t = t.NextInAEL;
      } else t.WindCnt * t.WindDelta < 0 ? Math.abs(t.WindCnt) > 1 ? t.WindDelta * e.WindDelta < 0 ? e.WindCnt = t.WindCnt : e.WindCnt = t.WindCnt + e.WindDelta : e.WindCnt = 0 === e.WindDelta ? 1 : e.WindDelta : 0 === e.WindDelta ? e.WindCnt = t.WindCnt < 0 ? t.WindCnt - 1 : t.WindCnt + 1 : t.WindDelta * e.WindDelta < 0 ? e.WindCnt = t.WindCnt : e.WindCnt = t.WindCnt + e.WindDelta, e.WindCnt2 = t.WindCnt2, t = t.NextInAEL;
      if (this.IsEvenOddAltFillType(e)) for (; t !== e;) 0 !== t.WindDelta && (e.WindCnt2 = +(0 === e.WindCnt2)), t = t.NextInAEL;else for (; t !== e;) e.WindCnt2 += t.WindDelta, t = t.NextInAEL;
    }, o.Clipper.prototype.AddEdgeToSEL = function (e) {
      null === this.m_SortedEdges ? (this.m_SortedEdges = e, e.PrevInSEL = null, e.NextInSEL = null) : (e.NextInSEL = this.m_SortedEdges, e.PrevInSEL = null, this.m_SortedEdges.PrevInSEL = e, this.m_SortedEdges = e);
    }, o.Clipper.prototype.PopEdgeFromSEL = function (e) {
      if (e.v = this.m_SortedEdges, null === e.v) return !1;
      var t = e.v;
      return this.m_SortedEdges = e.v.NextInSEL, null !== this.m_SortedEdges && (this.m_SortedEdges.PrevInSEL = null), t.NextInSEL = null, t.PrevInSEL = null, !0;
    }, o.Clipper.prototype.CopyAELToSEL = function () {
      var e = this.m_ActiveEdges;
      for (this.m_SortedEdges = e; null !== e;) e.PrevInSEL = e.PrevInAEL, e.NextInSEL = e.NextInAEL, e = e.NextInAEL;
    }, o.Clipper.prototype.SwapPositionsInSEL = function (e, t) {
      if ((null !== e.NextInSEL || null !== e.PrevInSEL) && (null !== t.NextInSEL || null !== t.PrevInSEL)) {
        if (e.NextInSEL === t) {
          var r = t.NextInSEL;
          null !== r && (r.PrevInSEL = e);
          var a = e.PrevInSEL;
          null !== a && (a.NextInSEL = t), t.PrevInSEL = a, t.NextInSEL = e, e.PrevInSEL = t, e.NextInSEL = r;
        } else if (t.NextInSEL === e) {
          var r = e.NextInSEL;
          null !== r && (r.PrevInSEL = t);
          var a = t.PrevInSEL;
          null !== a && (a.NextInSEL = e), e.PrevInSEL = a, e.NextInSEL = t, t.PrevInSEL = e, t.NextInSEL = r;
        } else {
          var r = e.NextInSEL,
            a = e.PrevInSEL;
          e.NextInSEL = t.NextInSEL, null !== e.NextInSEL && (e.NextInSEL.PrevInSEL = e), e.PrevInSEL = t.PrevInSEL, null !== e.PrevInSEL && (e.PrevInSEL.NextInSEL = e), t.NextInSEL = r, null !== t.NextInSEL && (t.NextInSEL.PrevInSEL = t), t.PrevInSEL = a, null !== t.PrevInSEL && (t.PrevInSEL.NextInSEL = t);
        }
        null === e.PrevInSEL ? this.m_SortedEdges = e : null === t.PrevInSEL && (this.m_SortedEdges = t);
      }
    }, o.Clipper.prototype.AddLocalMaxPoly = function (e, t, r) {
      this.AddOutPt(e, r), 0 === t.WindDelta && this.AddOutPt(t, r), e.OutIdx === t.OutIdx ? (e.OutIdx = -1, t.OutIdx = -1) : e.OutIdx < t.OutIdx ? this.AppendPolygon(e, t) : this.AppendPolygon(t, e);
    }, o.Clipper.prototype.AddLocalMinPoly = function (e, t, r) {
      if (o.ClipperBase.IsHorizontal(t) || e.Dx > t.Dx ? (a = this.AddOutPt(e, r), t.OutIdx = e.OutIdx, e.Side = o.EdgeSide.esLeft, t.Side = o.EdgeSide.esRight, n = (i = e).PrevInAEL === t ? t.PrevInAEL : i.PrevInAEL) : (a = this.AddOutPt(t, r), e.OutIdx = t.OutIdx, e.Side = o.EdgeSide.esRight, t.Side = o.EdgeSide.esLeft, n = (i = t).PrevInAEL === e ? e.PrevInAEL : i.PrevInAEL), null !== n && n.OutIdx >= 0 && n.Top.Y < r.Y && i.Top.Y < r.Y) {
        var a,
          i,
          n,
          l = o.Clipper.TopX(n, r.Y),
          s = o.Clipper.TopX(i, r.Y);
        if (l === s && 0 !== i.WindDelta && 0 !== n.WindDelta && o.ClipperBase.SlopesEqual5(new o.IntPoint2(l, r.Y), n.Top, new o.IntPoint2(s, r.Y), i.Top, this.m_UseFullRange)) {
          var p = this.AddOutPt(n, r);
          this.AddJoin(a, p, i.Top);
        }
      }
      return a;
    }, o.Clipper.prototype.AddOutPt = function (e, t) {
      if (e.OutIdx < 0) {
        var r = this.CreateOutRec();
        r.IsOpen = 0 === e.WindDelta;
        var a = new o.OutPt();
        return r.Pts = a, a.Idx = r.Idx, a.Pt.X = t.X, a.Pt.Y = t.Y, o.use_xyz && (a.Pt.Z = t.Z), a.Next = a, a.Prev = a, r.IsOpen || this.SetHoleState(e, r), e.OutIdx = r.Idx, a;
      }
      var r = this.m_PolyOuts[e.OutIdx],
        i = r.Pts,
        n = e.Side === o.EdgeSide.esLeft;
      if (n && o.IntPoint.op_Equality(t, i.Pt)) return i;
      if (!n && o.IntPoint.op_Equality(t, i.Prev.Pt)) return i.Prev;
      var a = new o.OutPt();
      return a.Idx = r.Idx, a.Pt.X = t.X, a.Pt.Y = t.Y, o.use_xyz && (a.Pt.Z = t.Z), a.Next = i, a.Prev = i.Prev, a.Prev.Next = a, i.Prev = a, n && (r.Pts = a), a;
    }, o.Clipper.prototype.GetLastOutPt = function (e) {
      var t = this.m_PolyOuts[e.OutIdx];
      return e.Side === o.EdgeSide.esLeft ? t.Pts : t.Pts.Prev;
    }, o.Clipper.prototype.SwapPoints = function (e, t) {
      var r = new o.IntPoint1(e.Value);
      e.Value.X = t.Value.X, e.Value.Y = t.Value.Y, o.use_xyz && (e.Value.Z = t.Value.Z), t.Value.X = r.X, t.Value.Y = r.Y, o.use_xyz && (t.Value.Z = r.Z);
    }, o.Clipper.prototype.HorzSegmentsOverlap = function (e, t, r, a) {
      var i;
      return e > t && (i = e, e = t, t = i), r > a && (i = r, r = a, a = i), e < a && r < t;
    }, o.Clipper.prototype.SetHoleState = function (e, t) {
      for (var r = e.PrevInAEL, a = null; null !== r;) r.OutIdx >= 0 && 0 !== r.WindDelta && (null === a ? a = r : a.OutIdx === r.OutIdx && (a = null)), r = r.PrevInAEL;
      null === a ? (t.FirstLeft = null, t.IsHole = !1) : (t.FirstLeft = this.m_PolyOuts[a.OutIdx], t.IsHole = !t.FirstLeft.IsHole);
    }, o.Clipper.prototype.GetDx = function (e, t) {
      return e.Y === t.Y ? o.ClipperBase.horizontal : (t.X - e.X) / (t.Y - e.Y);
    }, o.Clipper.prototype.FirstIsBottomPt = function (e, t) {
      for (var r = e.Prev; o.IntPoint.op_Equality(r.Pt, e.Pt) && r !== e;) r = r.Prev;
      var a = Math.abs(this.GetDx(e.Pt, r.Pt));
      for (r = e.Next; o.IntPoint.op_Equality(r.Pt, e.Pt) && r !== e;) r = r.Next;
      var i = Math.abs(this.GetDx(e.Pt, r.Pt));
      for (r = t.Prev; o.IntPoint.op_Equality(r.Pt, t.Pt) && r !== t;) r = r.Prev;
      var n = Math.abs(this.GetDx(t.Pt, r.Pt));
      for (r = t.Next; o.IntPoint.op_Equality(r.Pt, t.Pt) && r !== t;) r = r.Next;
      var l = Math.abs(this.GetDx(t.Pt, r.Pt));
      return Math.max(a, i) === Math.max(n, l) && Math.min(a, i) === Math.min(n, l) ? this.Area(e) > 0 : a >= n && a >= l || i >= n && i >= l;
    }, o.Clipper.prototype.GetBottomPt = function (e) {
      for (var t = null, r = e.Next; r !== e;) r.Pt.Y > e.Pt.Y ? (e = r, t = null) : r.Pt.Y === e.Pt.Y && r.Pt.X <= e.Pt.X && (r.Pt.X < e.Pt.X ? (t = null, e = r) : r.Next !== e && r.Prev !== e && (t = r)), r = r.Next;
      if (null !== t) for (; t !== r;) for (this.FirstIsBottomPt(r, t) || (e = t), t = t.Next; o.IntPoint.op_Inequality(t.Pt, e.Pt);) t = t.Next;
      return e;
    }, o.Clipper.prototype.GetLowermostRec = function (e, t) {
      null === e.BottomPt && (e.BottomPt = this.GetBottomPt(e.Pts)), null === t.BottomPt && (t.BottomPt = this.GetBottomPt(t.Pts));
      var r = e.BottomPt,
        a = t.BottomPt;
      if (r.Pt.Y > a.Pt.Y) return e;
      if (r.Pt.Y < a.Pt.Y) return t;
      if (r.Pt.X < a.Pt.X) return e;
      if (r.Pt.X > a.Pt.X) return t;
      if (r.Next === r) return t;else if (a.Next === a) return e;else if (this.FirstIsBottomPt(r, a)) return e;else return t;
    }, o.Clipper.prototype.OutRec1RightOfOutRec2 = function (e, t) {
      do if ((e = e.FirstLeft) === t) return !0; while (null !== e);
      return !1;
    }, o.Clipper.prototype.GetOutRec = function (e) {
      for (var t = this.m_PolyOuts[e]; t !== this.m_PolyOuts[t.Idx];) t = this.m_PolyOuts[t.Idx];
      return t;
    }, o.Clipper.prototype.AppendPolygon = function (e, t) {
      var r,
        a = this.m_PolyOuts[e.OutIdx],
        i = this.m_PolyOuts[t.OutIdx];
      r = this.OutRec1RightOfOutRec2(a, i) ? i : this.OutRec1RightOfOutRec2(i, a) ? a : this.GetLowermostRec(a, i);
      var n = a.Pts,
        l = n.Prev,
        s = i.Pts,
        p = s.Prev;
      e.Side === o.EdgeSide.esLeft ? t.Side === o.EdgeSide.esLeft ? (this.ReversePolyPtLinks(s), s.Next = n, n.Prev = s, l.Next = p, p.Prev = l, a.Pts = p) : (p.Next = n, n.Prev = p, s.Prev = l, l.Next = s, a.Pts = s) : t.Side === o.EdgeSide.esRight ? (this.ReversePolyPtLinks(s), l.Next = p, p.Prev = l, s.Next = n, n.Prev = s) : (l.Next = s, s.Prev = l, n.Prev = p, p.Next = n), a.BottomPt = null, r === i && (i.FirstLeft !== a && (a.FirstLeft = i.FirstLeft), a.IsHole = i.IsHole), i.Pts = null, i.BottomPt = null, i.FirstLeft = a;
      var u = e.OutIdx,
        c = t.OutIdx;
      e.OutIdx = -1, t.OutIdx = -1;
      for (var d = this.m_ActiveEdges; null !== d;) {
        if (d.OutIdx === c) {
          d.OutIdx = u, d.Side = e.Side;
          break;
        }
        d = d.NextInAEL;
      }
      i.Idx = a.Idx;
    }, o.Clipper.prototype.ReversePolyPtLinks = function (e) {
      var t, r;
      if (null !== e) {
        t = e;
        do r = t.Next, t.Next = t.Prev, t.Prev = r, t = r; while (t !== e);
      }
    }, o.Clipper.SwapSides = function (e, t) {
      var r = e.Side;
      e.Side = t.Side, t.Side = r;
    }, o.Clipper.SwapPolyIndexes = function (e, t) {
      var r = e.OutIdx;
      e.OutIdx = t.OutIdx, t.OutIdx = r;
    }, o.Clipper.prototype.IntersectEdges = function (e, t, r) {
      var a,
        i,
        n,
        l,
        s,
        p,
        u,
        c,
        d = e.OutIdx >= 0,
        f = t.OutIdx >= 0;
      if (o.use_xyz && this.SetZ(r, e, t), o.use_lines && (0 === e.WindDelta || 0 === t.WindDelta)) {
        0 === e.WindDelta && 0 === t.WindDelta || (e.PolyTyp === t.PolyTyp && e.WindDelta !== t.WindDelta && this.m_ClipType === o.ClipType.ctUnion ? 0 === e.WindDelta ? f && (this.AddOutPt(e, r), d && (e.OutIdx = -1)) : d && (this.AddOutPt(t, r), f && (t.OutIdx = -1)) : e.PolyTyp !== t.PolyTyp && (0 === e.WindDelta && 1 === Math.abs(t.WindCnt) && (this.m_ClipType !== o.ClipType.ctUnion || 0 === t.WindCnt2) ? (this.AddOutPt(e, r), d && (e.OutIdx = -1)) : 0 === t.WindDelta && 1 === Math.abs(e.WindCnt) && (this.m_ClipType !== o.ClipType.ctUnion || 0 === e.WindCnt2) && (this.AddOutPt(t, r), f && (t.OutIdx = -1))));
        return;
      }
      if (e.PolyTyp === t.PolyTyp) {
        if (this.IsEvenOddFillType(e)) {
          var m = e.WindCnt;
          e.WindCnt = t.WindCnt, t.WindCnt = m;
        } else e.WindCnt + t.WindDelta === 0 ? e.WindCnt = -e.WindCnt : e.WindCnt += t.WindDelta, t.WindCnt - e.WindDelta == 0 ? t.WindCnt = -t.WindCnt : t.WindCnt -= e.WindDelta;
      } else this.IsEvenOddFillType(t) ? e.WindCnt2 = +(0 === e.WindCnt2) : e.WindCnt2 += t.WindDelta, this.IsEvenOddFillType(e) ? t.WindCnt2 = +(0 === t.WindCnt2) : t.WindCnt2 -= e.WindDelta;
      switch (e.PolyTyp === o.PolyType.ptSubject ? (a = this.m_SubjFillType, n = this.m_ClipFillType) : (a = this.m_ClipFillType, n = this.m_SubjFillType), t.PolyTyp === o.PolyType.ptSubject ? (i = this.m_SubjFillType, l = this.m_ClipFillType) : (i = this.m_ClipFillType, l = this.m_SubjFillType), a) {
        case o.PolyFillType.pftPositive:
          s = e.WindCnt;
          break;
        case o.PolyFillType.pftNegative:
          s = -e.WindCnt;
          break;
        default:
          s = Math.abs(e.WindCnt);
      }
      switch (i) {
        case o.PolyFillType.pftPositive:
          p = t.WindCnt;
          break;
        case o.PolyFillType.pftNegative:
          p = -t.WindCnt;
          break;
        default:
          p = Math.abs(t.WindCnt);
      }
      if (d && f) 0 !== s && 1 !== s || 0 !== p && 1 !== p || e.PolyTyp !== t.PolyTyp && this.m_ClipType !== o.ClipType.ctXor ? this.AddLocalMaxPoly(e, t, r) : (this.AddOutPt(e, r), this.AddOutPt(t, r), o.Clipper.SwapSides(e, t), o.Clipper.SwapPolyIndexes(e, t));else if (d) (0 === p || 1 === p) && (this.AddOutPt(e, r), o.Clipper.SwapSides(e, t), o.Clipper.SwapPolyIndexes(e, t));else if (f) (0 === s || 1 === s) && (this.AddOutPt(t, r), o.Clipper.SwapSides(e, t), o.Clipper.SwapPolyIndexes(e, t));else if ((0 === s || 1 === s) && (0 === p || 1 === p)) {
        switch (n) {
          case o.PolyFillType.pftPositive:
            u = e.WindCnt2;
            break;
          case o.PolyFillType.pftNegative:
            u = -e.WindCnt2;
            break;
          default:
            u = Math.abs(e.WindCnt2);
        }
        switch (l) {
          case o.PolyFillType.pftPositive:
            c = t.WindCnt2;
            break;
          case o.PolyFillType.pftNegative:
            c = -t.WindCnt2;
            break;
          default:
            c = Math.abs(t.WindCnt2);
        }
        if (e.PolyTyp !== t.PolyTyp) this.AddLocalMinPoly(e, t, r);else if (1 === s && 1 === p) switch (this.m_ClipType) {
          case o.ClipType.ctIntersection:
            u > 0 && c > 0 && this.AddLocalMinPoly(e, t, r);
            break;
          case o.ClipType.ctUnion:
            u <= 0 && c <= 0 && this.AddLocalMinPoly(e, t, r);
            break;
          case o.ClipType.ctDifference:
            (e.PolyTyp === o.PolyType.ptClip && u > 0 && c > 0 || e.PolyTyp === o.PolyType.ptSubject && u <= 0 && c <= 0) && this.AddLocalMinPoly(e, t, r);
            break;
          case o.ClipType.ctXor:
            this.AddLocalMinPoly(e, t, r);
        } else o.Clipper.SwapSides(e, t);
      }
    }, o.Clipper.prototype.DeleteFromSEL = function (e) {
      var t = e.PrevInSEL,
        r = e.NextInSEL;
      (null !== t || null !== r || e === this.m_SortedEdges) && (null !== t ? t.NextInSEL = r : this.m_SortedEdges = r, null !== r && (r.PrevInSEL = t), e.NextInSEL = null, e.PrevInSEL = null);
    }, o.Clipper.prototype.ProcessHorizontals = function () {
      for (var e = {}; this.PopEdgeFromSEL(e);) this.ProcessHorizontal(e.v);
    }, o.Clipper.prototype.GetHorzDirection = function (e, t) {
      e.Bot.X < e.Top.X ? (t.Left = e.Bot.X, t.Right = e.Top.X, t.Dir = o.Direction.dLeftToRight) : (t.Left = e.Top.X, t.Right = e.Bot.X, t.Dir = o.Direction.dRightToLeft);
    }, o.Clipper.prototype.ProcessHorizontal = function (e) {
      var t = {
        Dir: null,
        Left: null,
        Right: null
      };
      this.GetHorzDirection(e, t);
      for (var r = t.Dir, a = t.Left, i = t.Right, n = 0 === e.WindDelta, l = e, s = null; null !== l.NextInLML && o.ClipperBase.IsHorizontal(l.NextInLML);) l = l.NextInLML;
      null === l.NextInLML && (s = this.GetMaximaPair(l));
      var p = this.m_Maxima;
      if (null !== p) if (r === o.Direction.dLeftToRight) {
        for (; null !== p && p.X <= e.Bot.X;) p = p.Next;
        null !== p && p.X >= l.Top.X && (p = null);
      } else {
        for (; null !== p.Next && p.Next.X < e.Bot.X;) p = p.Next;
        p.X <= l.Top.X && (p = null);
      }
      for (var u = null;;) {
        for (var c = e === l, d = this.GetNextInAEL(e, r); null !== d;) {
          if (null !== p) if (r === o.Direction.dLeftToRight) for (; null !== p && p.X < d.Curr.X;) e.OutIdx >= 0 && !n && this.AddOutPt(e, new o.IntPoint2(p.X, e.Bot.Y)), p = p.Next;else for (; null !== p && p.X > d.Curr.X;) e.OutIdx >= 0 && !n && this.AddOutPt(e, new o.IntPoint2(p.X, e.Bot.Y)), p = p.Prev;
          if (r === o.Direction.dLeftToRight && d.Curr.X > i || r === o.Direction.dRightToLeft && d.Curr.X < a || d.Curr.X === e.Top.X && null !== e.NextInLML && d.Dx < e.NextInLML.Dx) break;
          if (e.OutIdx >= 0 && !n) {
            o.use_xyz && (r === o.Direction.dLeftToRight ? this.SetZ(d.Curr, e, d) : this.SetZ(d.Curr, d, e)), u = this.AddOutPt(e, d.Curr);
            for (var f = this.m_SortedEdges; null !== f;) {
              if (f.OutIdx >= 0 && this.HorzSegmentsOverlap(e.Bot.X, e.Top.X, f.Bot.X, f.Top.X)) {
                var m = this.GetLastOutPt(f);
                this.AddJoin(m, u, f.Top);
              }
              f = f.NextInSEL;
            }
            this.AddGhostJoin(u, e.Bot);
          }
          if (d === s && c) {
            e.OutIdx >= 0 && this.AddLocalMaxPoly(e, s, e.Top), this.DeleteFromAEL(e), this.DeleteFromAEL(s);
            return;
          }
          if (r === o.Direction.dLeftToRight) {
            var h = new o.IntPoint2(d.Curr.X, e.Curr.Y);
            this.IntersectEdges(e, d, h);
          } else {
            var h = new o.IntPoint2(d.Curr.X, e.Curr.Y);
            this.IntersectEdges(d, e, h);
          }
          var y = this.GetNextInAEL(d, r);
          this.SwapPositionsInAEL(e, d), d = y;
        }
        if (null === e.NextInLML || !o.ClipperBase.IsHorizontal(e.NextInLML)) break;
        (e = this.UpdateEdgeIntoAEL(e)).OutIdx >= 0 && this.AddOutPt(e, e.Bot), t = {
          Dir: r,
          Left: a,
          Right: i
        }, this.GetHorzDirection(e, t), r = t.Dir, a = t.Left, i = t.Right;
      }
      if (e.OutIdx >= 0 && null === u) {
        u = this.GetLastOutPt(e);
        for (var f = this.m_SortedEdges; null !== f;) {
          if (f.OutIdx >= 0 && this.HorzSegmentsOverlap(e.Bot.X, e.Top.X, f.Bot.X, f.Top.X)) {
            var m = this.GetLastOutPt(f);
            this.AddJoin(m, u, f.Top);
          }
          f = f.NextInSEL;
        }
        this.AddGhostJoin(u, e.Top);
      }
      if (null !== e.NextInLML) {
        if (e.OutIdx >= 0) {
          if (u = this.AddOutPt(e, e.Top), 0 === (e = this.UpdateEdgeIntoAEL(e)).WindDelta) return;
          var g = e.PrevInAEL,
            y = e.NextInAEL;
          if (null !== g && g.Curr.X === e.Bot.X && g.Curr.Y === e.Bot.Y && 0 === g.WindDelta && g.OutIdx >= 0 && g.Curr.Y > g.Top.Y && o.ClipperBase.SlopesEqual3(e, g, this.m_UseFullRange)) {
            var m = this.AddOutPt(g, e.Bot);
            this.AddJoin(u, m, e.Top);
          } else if (null !== y && y.Curr.X === e.Bot.X && y.Curr.Y === e.Bot.Y && 0 !== y.WindDelta && y.OutIdx >= 0 && y.Curr.Y > y.Top.Y && o.ClipperBase.SlopesEqual3(e, y, this.m_UseFullRange)) {
            var m = this.AddOutPt(y, e.Bot);
            this.AddJoin(u, m, e.Top);
          }
        } else e = this.UpdateEdgeIntoAEL(e);
      } else e.OutIdx >= 0 && this.AddOutPt(e, e.Top), this.DeleteFromAEL(e);
    }, o.Clipper.prototype.GetNextInAEL = function (e, t) {
      return t === o.Direction.dLeftToRight ? e.NextInAEL : e.PrevInAEL;
    }, o.Clipper.prototype.IsMinima = function (e) {
      return null !== e && e.Prev.NextInLML !== e && e.Next.NextInLML !== e;
    }, o.Clipper.prototype.IsMaxima = function (e, t) {
      return null !== e && e.Top.Y === t && null === e.NextInLML;
    }, o.Clipper.prototype.IsIntermediate = function (e, t) {
      return e.Top.Y === t && null !== e.NextInLML;
    }, o.Clipper.prototype.GetMaximaPair = function (e) {
      return o.IntPoint.op_Equality(e.Next.Top, e.Top) && null === e.Next.NextInLML ? e.Next : o.IntPoint.op_Equality(e.Prev.Top, e.Top) && null === e.Prev.NextInLML ? e.Prev : null;
    }, o.Clipper.prototype.GetMaximaPairEx = function (e) {
      var t = this.GetMaximaPair(e);
      return null !== t && t.OutIdx !== o.ClipperBase.Skip && (t.NextInAEL !== t.PrevInAEL || o.ClipperBase.IsHorizontal(t)) ? t : null;
    }, o.Clipper.prototype.ProcessIntersections = function (e) {
      if (null === this.m_ActiveEdges) return !0;
      try {
        if (this.BuildIntersectList(e), 0 === this.m_IntersectList.length) return !0;
        if (!(1 === this.m_IntersectList.length || this.FixupIntersectionOrder())) return !1;
        this.ProcessIntersectList();
      } catch (e) {
        this.m_SortedEdges = null, this.m_IntersectList.length = 0, o.Error("ProcessIntersections error");
      }
      return this.m_SortedEdges = null, !0;
    }, o.Clipper.prototype.BuildIntersectList = function (e) {
      if (null !== this.m_ActiveEdges) {
        var t = this.m_ActiveEdges;
        for (this.m_SortedEdges = t; null !== t;) t.PrevInSEL = t.PrevInAEL, t.NextInSEL = t.NextInAEL, t.Curr.X = o.Clipper.TopX(t, e), t = t.NextInAEL;
        for (var r = !0; r && null !== this.m_SortedEdges;) {
          for (r = !1, t = this.m_SortedEdges; null !== t.NextInSEL;) {
            var a = t.NextInSEL,
              i = new o.IntPoint0();
            if (t.Curr.X > a.Curr.X) {
              this.IntersectPoint(t, a, i), i.Y < e && (i = new o.IntPoint2(o.Clipper.TopX(t, e), e));
              var n = new o.IntersectNode();
              n.Edge1 = t, n.Edge2 = a, n.Pt.X = i.X, n.Pt.Y = i.Y, o.use_xyz && (n.Pt.Z = i.Z), this.m_IntersectList.push(n), this.SwapPositionsInSEL(t, a), r = !0;
            } else t = a;
          }
          if (null !== t.PrevInSEL) t.PrevInSEL.NextInSEL = null;else break;
        }
        this.m_SortedEdges = null;
      }
    }, o.Clipper.prototype.EdgesAdjacent = function (e) {
      return e.Edge1.NextInSEL === e.Edge2 || e.Edge1.PrevInSEL === e.Edge2;
    }, o.Clipper.IntersectNodeSort = function (e, t) {
      return t.Pt.Y - e.Pt.Y;
    }, o.Clipper.prototype.FixupIntersectionOrder = function () {
      this.m_IntersectList.sort(this.m_IntersectNodeComparer), this.CopyAELToSEL();
      for (var e = this.m_IntersectList.length, t = 0; t < e; t++) {
        if (!this.EdgesAdjacent(this.m_IntersectList[t])) {
          for (var r = t + 1; r < e && !this.EdgesAdjacent(this.m_IntersectList[r]);) r++;
          if (r === e) return !1;
          var a = this.m_IntersectList[t];
          this.m_IntersectList[t] = this.m_IntersectList[r], this.m_IntersectList[r] = a;
        }
        this.SwapPositionsInSEL(this.m_IntersectList[t].Edge1, this.m_IntersectList[t].Edge2);
      }
      return !0;
    }, o.Clipper.prototype.ProcessIntersectList = function () {
      for (var e = 0, t = this.m_IntersectList.length; e < t; e++) {
        var r = this.m_IntersectList[e];
        this.IntersectEdges(r.Edge1, r.Edge2, r.Pt), this.SwapPositionsInAEL(r.Edge1, r.Edge2);
      }
      this.m_IntersectList.length = 0;
    }, p.msie ? o.Clipper.Round = function (e) {
      return e < 0 ? Math.ceil(e - .5) : Math.round(e);
    } : p.chromium ? o.Clipper.Round = function (e) {
      return e < 0 ? -Math.round(Math.abs(e)) : Math.round(e);
    } : p.safari ? o.Clipper.Round = function (e) {
      return e < 0 ? (e -= .5) < -0x80000000 ? Math.ceil(e) : 0 | e : (e += .5) > 0x7fffffff ? Math.floor(e) : 0 | e;
    } : o.Clipper.Round = function (e) {
      return e < 0 ? Math.ceil(e - .5) : Math.floor(e + .5);
    }, o.Clipper.TopX = function (e, t) {
      return t === e.Top.Y ? e.Top.X : e.Bot.X + o.Clipper.Round(e.Dx * (t - e.Bot.Y));
    }, o.Clipper.prototype.IntersectPoint = function (e, t, r) {
      if (r.X = 0, r.Y = 0, e.Dx === t.Dx) {
        r.Y = e.Curr.Y, r.X = o.Clipper.TopX(e, r.Y);
        return;
      }
      if (0 === e.Delta.X) r.X = e.Bot.X, o.ClipperBase.IsHorizontal(t) ? r.Y = t.Bot.Y : (i = t.Bot.Y - t.Bot.X / t.Dx, r.Y = o.Clipper.Round(r.X / t.Dx + i));else if (0 === t.Delta.X) r.X = t.Bot.X, o.ClipperBase.IsHorizontal(e) ? r.Y = e.Bot.Y : (a = e.Bot.Y - e.Bot.X / e.Dx, r.Y = o.Clipper.Round(r.X / e.Dx + a));else {
        var a = e.Bot.X - e.Bot.Y * e.Dx,
          i = t.Bot.X - t.Bot.Y * t.Dx,
          n = (i - a) / (e.Dx - t.Dx);
        r.Y = o.Clipper.Round(n), Math.abs(e.Dx) < Math.abs(t.Dx) ? r.X = o.Clipper.Round(e.Dx * n + a) : r.X = o.Clipper.Round(t.Dx * n + i);
      }
      if (r.Y < e.Top.Y || r.Y < t.Top.Y) {
        if (e.Top.Y > t.Top.Y) return r.Y = e.Top.Y, r.X = o.Clipper.TopX(t, e.Top.Y), r.X < e.Top.X;
        r.Y = t.Top.Y, Math.abs(e.Dx) < Math.abs(t.Dx) ? r.X = o.Clipper.TopX(e, r.Y) : r.X = o.Clipper.TopX(t, r.Y);
      }
      r.Y > e.Curr.Y && (r.Y = e.Curr.Y, Math.abs(e.Dx) > Math.abs(t.Dx) ? r.X = o.Clipper.TopX(t, r.Y) : r.X = o.Clipper.TopX(e, r.Y));
    }, o.Clipper.prototype.ProcessEdgesAtTopOfScanbeam = function (e) {
      for (var t = this.m_ActiveEdges; null !== t;) {
        var r = this.IsMaxima(t, e);
        if (r) {
          var a = this.GetMaximaPairEx(t);
          r = null === a || !o.ClipperBase.IsHorizontal(a);
        }
        if (r) {
          this.StrictlySimple && this.InsertMaxima(t.Top.X);
          var i = t.PrevInAEL;
          this.DoMaxima(t), t = null === i ? this.m_ActiveEdges : i.NextInAEL;
        } else {
          if (this.IsIntermediate(t, e) && o.ClipperBase.IsHorizontal(t.NextInLML) ? ((t = this.UpdateEdgeIntoAEL(t)).OutIdx >= 0 && this.AddOutPt(t, t.Bot), this.AddEdgeToSEL(t)) : (t.Curr.X = o.Clipper.TopX(t, e), t.Curr.Y = e), o.use_xyz && (t.Top.Y === e ? t.Curr.Z = t.Top.Z : t.Bot.Y === e ? t.Curr.Z = t.Bot.Z : t.Curr.Z = 0), this.StrictlySimple) {
            var i = t.PrevInAEL;
            if (t.OutIdx >= 0 && 0 !== t.WindDelta && null !== i && i.OutIdx >= 0 && i.Curr.X === t.Curr.X && 0 !== i.WindDelta) {
              var n = new o.IntPoint1(t.Curr);
              o.use_xyz && this.SetZ(n, i, t);
              var l = this.AddOutPt(i, n),
                s = this.AddOutPt(t, n);
              this.AddJoin(l, s, n);
            }
          }
          t = t.NextInAEL;
        }
      }
      for (this.ProcessHorizontals(), this.m_Maxima = null, t = this.m_ActiveEdges; null !== t;) {
        if (this.IsIntermediate(t, e)) {
          var l = null;
          t.OutIdx >= 0 && (l = this.AddOutPt(t, t.Top));
          var i = (t = this.UpdateEdgeIntoAEL(t)).PrevInAEL,
            p = t.NextInAEL;
          if (null !== i && i.Curr.X === t.Bot.X && i.Curr.Y === t.Bot.Y && null !== l && i.OutIdx >= 0 && i.Curr.Y === i.Top.Y && o.ClipperBase.SlopesEqual5(t.Curr, t.Top, i.Curr, i.Top, this.m_UseFullRange) && 0 !== t.WindDelta && 0 !== i.WindDelta) {
            var s = this.AddOutPt(ePrev2, t.Bot);
            this.AddJoin(l, s, t.Top);
          } else if (null !== p && p.Curr.X === t.Bot.X && p.Curr.Y === t.Bot.Y && null !== l && p.OutIdx >= 0 && p.Curr.Y === p.Top.Y && o.ClipperBase.SlopesEqual5(t.Curr, t.Top, p.Curr, p.Top, this.m_UseFullRange) && 0 !== t.WindDelta && 0 !== p.WindDelta) {
            var s = this.AddOutPt(p, t.Bot);
            this.AddJoin(l, s, t.Top);
          }
        }
        t = t.NextInAEL;
      }
    }, o.Clipper.prototype.DoMaxima = function (e) {
      var t = this.GetMaximaPairEx(e);
      if (null === t) {
        e.OutIdx >= 0 && this.AddOutPt(e, e.Top), this.DeleteFromAEL(e);
        return;
      }
      for (var r = e.NextInAEL; null !== r && r !== t;) this.IntersectEdges(e, r, e.Top), this.SwapPositionsInAEL(e, r), r = e.NextInAEL;
      -1 === e.OutIdx && -1 === t.OutIdx ? (this.DeleteFromAEL(e), this.DeleteFromAEL(t)) : e.OutIdx >= 0 && t.OutIdx >= 0 ? (e.OutIdx >= 0 && this.AddLocalMaxPoly(e, t, e.Top), this.DeleteFromAEL(e), this.DeleteFromAEL(t)) : o.use_lines && 0 === e.WindDelta ? (e.OutIdx >= 0 && (this.AddOutPt(e, e.Top), e.OutIdx = o.ClipperBase.Unassigned), this.DeleteFromAEL(e), t.OutIdx >= 0 && (this.AddOutPt(t, e.Top), t.OutIdx = o.ClipperBase.Unassigned), this.DeleteFromAEL(t)) : o.Error("DoMaxima error");
    }, o.Clipper.ReversePaths = function (e) {
      for (var t = 0, r = e.length; t < r; t++) e[t].reverse();
    }, o.Clipper.Orientation = function (e) {
      return o.Clipper.Area(e) >= 0;
    }, o.Clipper.prototype.PointCount = function (e) {
      if (null === e) return 0;
      var t = 0,
        r = e;
      do t++, r = r.Next; while (r !== e);
      return t;
    }, o.Clipper.prototype.BuildResult = function (e) {
      o.Clear(e);
      for (var t = 0, r = this.m_PolyOuts.length; t < r; t++) {
        var a = this.m_PolyOuts[t];
        if (null !== a.Pts) {
          var i = a.Pts.Prev,
            n = this.PointCount(i);
          if (!(n < 2)) {
            for (var l = Array(n), s = 0; s < n; s++) l[s] = i.Pt, i = i.Prev;
            e.push(l);
          }
        }
      }
    }, o.Clipper.prototype.BuildResult2 = function (e) {
      e.Clear();
      for (var t = 0, r = this.m_PolyOuts.length; t < r; t++) {
        var a = this.m_PolyOuts[t],
          i = this.PointCount(a.Pts);
        if ((!a.IsOpen || !(i < 2)) && (a.IsOpen || !(i < 3))) {
          this.FixHoleLinkage(a);
          var n = new o.PolyNode();
          e.m_AllPolys.push(n), a.PolyNode = n, n.m_polygon.length = i;
          for (var l = a.Pts.Prev, s = 0; s < i; s++) n.m_polygon[s] = l.Pt, l = l.Prev;
        }
      }
      for (var t = 0, r = this.m_PolyOuts.length; t < r; t++) {
        var a = this.m_PolyOuts[t];
        null !== a.PolyNode && (a.IsOpen ? (a.PolyNode.IsOpen = !0, e.AddChild(a.PolyNode)) : null !== a.FirstLeft && null !== a.FirstLeft.PolyNode ? a.FirstLeft.PolyNode.AddChild(a.PolyNode) : e.AddChild(a.PolyNode));
      }
    }, o.Clipper.prototype.FixupOutPolyline = function (e) {
      for (var t = e.Pts, r = t.Prev; t !== r;) if (t = t.Next, o.IntPoint.op_Equality(t.Pt, t.Prev.Pt)) {
        t === r && (r = t.Prev);
        var a = t.Prev;
        a.Next = t.Next, t.Next.Prev = a, t = a;
      }
      t === t.Prev && (e.Pts = null);
    }, o.Clipper.prototype.FixupOutPolygon = function (e) {
      var t = null;
      e.BottomPt = null;
      for (var r = e.Pts, a = this.PreserveCollinear || this.StrictlySimple;;) {
        if (r.Prev === r || r.Prev === r.Next) {
          e.Pts = null;
          return;
        }
        if (o.IntPoint.op_Equality(r.Pt, r.Next.Pt) || o.IntPoint.op_Equality(r.Pt, r.Prev.Pt) || o.ClipperBase.SlopesEqual4(r.Prev.Pt, r.Pt, r.Next.Pt, this.m_UseFullRange) && (!a || !this.Pt2IsBetweenPt1AndPt3(r.Prev.Pt, r.Pt, r.Next.Pt))) t = null, r.Prev.Next = r.Next, r.Next.Prev = r.Prev, r = r.Prev;else if (r === t) break;else null === t && (t = r), r = r.Next;
      }
      e.Pts = r;
    }, o.Clipper.prototype.DupOutPt = function (e, t) {
      var r = new o.OutPt();
      return r.Pt.X = e.Pt.X, r.Pt.Y = e.Pt.Y, o.use_xyz && (r.Pt.Z = e.Pt.Z), r.Idx = e.Idx, t ? (r.Next = e.Next, r.Prev = e, e.Next.Prev = r, e.Next = r) : (r.Prev = e.Prev, r.Next = e, e.Prev.Next = r, e.Prev = r), r;
    }, o.Clipper.prototype.GetOverlap = function (e, t, r, a, i) {
      return e < t ? r < a ? (i.Left = Math.max(e, r), i.Right = Math.min(t, a)) : (i.Left = Math.max(e, a), i.Right = Math.min(t, r)) : r < a ? (i.Left = Math.max(t, r), i.Right = Math.min(e, a)) : (i.Left = Math.max(t, a), i.Right = Math.min(e, r)), i.Left < i.Right;
    }, o.Clipper.prototype.JoinHorz = function (e, t, r, a, i, n) {
      var l = e.Pt.X > t.Pt.X ? o.Direction.dRightToLeft : o.Direction.dLeftToRight,
        s = r.Pt.X > a.Pt.X ? o.Direction.dRightToLeft : o.Direction.dLeftToRight;
      if (l === s) return !1;
      if (l === o.Direction.dLeftToRight) {
        for (; e.Next.Pt.X <= i.X && e.Next.Pt.X >= e.Pt.X && e.Next.Pt.Y === i.Y;) e = e.Next;
        n && e.Pt.X !== i.X && (e = e.Next), t = this.DupOutPt(e, !n), o.IntPoint.op_Inequality(t.Pt, i) && ((e = t).Pt.X = i.X, e.Pt.Y = i.Y, o.use_xyz && (e.Pt.Z = i.Z), t = this.DupOutPt(e, !n));
      } else {
        for (; e.Next.Pt.X >= i.X && e.Next.Pt.X <= e.Pt.X && e.Next.Pt.Y === i.Y;) e = e.Next;
        n || e.Pt.X === i.X || (e = e.Next), t = this.DupOutPt(e, n), o.IntPoint.op_Inequality(t.Pt, i) && ((e = t).Pt.X = i.X, e.Pt.Y = i.Y, o.use_xyz && (e.Pt.Z = i.Z), t = this.DupOutPt(e, n));
      }
      if (s === o.Direction.dLeftToRight) {
        for (; r.Next.Pt.X <= i.X && r.Next.Pt.X >= r.Pt.X && r.Next.Pt.Y === i.Y;) r = r.Next;
        n && r.Pt.X !== i.X && (r = r.Next), a = this.DupOutPt(r, !n), o.IntPoint.op_Inequality(a.Pt, i) && ((r = a).Pt.X = i.X, r.Pt.Y = i.Y, o.use_xyz && (r.Pt.Z = i.Z), a = this.DupOutPt(r, !n));
      } else {
        for (; r.Next.Pt.X >= i.X && r.Next.Pt.X <= r.Pt.X && r.Next.Pt.Y === i.Y;) r = r.Next;
        n || r.Pt.X === i.X || (r = r.Next), a = this.DupOutPt(r, n), o.IntPoint.op_Inequality(a.Pt, i) && ((r = a).Pt.X = i.X, r.Pt.Y = i.Y, o.use_xyz && (r.Pt.Z = i.Z), a = this.DupOutPt(r, n));
      }
      return l === o.Direction.dLeftToRight === n ? (e.Prev = r, r.Next = e, t.Next = a, a.Prev = t) : (e.Next = r, r.Prev = e, t.Prev = a, a.Next = t), !0;
    }, o.Clipper.prototype.JoinPoints = function (e, t, r) {
      var a = e.OutPt1,
        i = new o.OutPt(),
        n = e.OutPt2,
        l = new o.OutPt(),
        s = e.OutPt1.Pt.Y === e.OffPt.Y;
      if (s && o.IntPoint.op_Equality(e.OffPt, e.OutPt1.Pt) && o.IntPoint.op_Equality(e.OffPt, e.OutPt2.Pt)) {
        if (t !== r) return !1;
        for (i = e.OutPt1.Next; i !== a && o.IntPoint.op_Equality(i.Pt, e.OffPt);) i = i.Next;
        var p = i.Pt.Y > e.OffPt.Y;
        for (l = e.OutPt2.Next; l !== n && o.IntPoint.op_Equality(l.Pt, e.OffPt);) l = l.Next;
        return p !== l.Pt.Y > e.OffPt.Y && (p ? (i = this.DupOutPt(a, !1), l = this.DupOutPt(n, !0), a.Prev = n, n.Next = a, i.Next = l, l.Prev = i) : (i = this.DupOutPt(a, !0), l = this.DupOutPt(n, !1), a.Next = n, n.Prev = a, i.Prev = l, l.Next = i), e.OutPt1 = a, e.OutPt2 = i, !0);
      }
      if (s) {
        for (i = a; a.Prev.Pt.Y === a.Pt.Y && a.Prev !== i && a.Prev !== n;) a = a.Prev;
        for (; i.Next.Pt.Y === i.Pt.Y && i.Next !== a && i.Next !== n;) i = i.Next;
        if (i.Next === a || i.Next === n) return !1;
        for (l = n; n.Prev.Pt.Y === n.Pt.Y && n.Prev !== l && n.Prev !== i;) n = n.Prev;
        for (; l.Next.Pt.Y === l.Pt.Y && l.Next !== n && l.Next !== a;) l = l.Next;
        if (l.Next === n || l.Next === a) return !1;
        var u,
          c = {
            Left: null,
            Right: null
          };
        if (!this.GetOverlap(a.Pt.X, i.Pt.X, n.Pt.X, l.Pt.X, c)) return !1;
        var d = c.Left,
          f = c.Right,
          m = new o.IntPoint0();
        return a.Pt.X >= d && a.Pt.X <= f ? (m.X = a.Pt.X, m.Y = a.Pt.Y, o.use_xyz && (m.Z = a.Pt.Z), u = a.Pt.X > i.Pt.X) : n.Pt.X >= d && n.Pt.X <= f ? (m.X = n.Pt.X, m.Y = n.Pt.Y, o.use_xyz && (m.Z = n.Pt.Z), u = n.Pt.X > l.Pt.X) : i.Pt.X >= d && i.Pt.X <= f ? (m.X = i.Pt.X, m.Y = i.Pt.Y, o.use_xyz && (m.Z = i.Pt.Z), u = i.Pt.X > a.Pt.X) : (m.X = l.Pt.X, m.Y = l.Pt.Y, o.use_xyz && (m.Z = l.Pt.Z), u = l.Pt.X > n.Pt.X), e.OutPt1 = a, e.OutPt2 = n, this.JoinHorz(a, i, n, l, m, u);
      }
      for (i = a.Next; o.IntPoint.op_Equality(i.Pt, a.Pt) && i !== a;) i = i.Next;
      var h = i.Pt.Y > a.Pt.Y || !o.ClipperBase.SlopesEqual4(a.Pt, i.Pt, e.OffPt, this.m_UseFullRange);
      if (h) {
        for (i = a.Prev; o.IntPoint.op_Equality(i.Pt, a.Pt) && i !== a;) i = i.Prev;
        if (i.Pt.Y > a.Pt.Y || !o.ClipperBase.SlopesEqual4(a.Pt, i.Pt, e.OffPt, this.m_UseFullRange)) return !1;
      }
      for (l = n.Next; o.IntPoint.op_Equality(l.Pt, n.Pt) && l !== n;) l = l.Next;
      var y = l.Pt.Y > n.Pt.Y || !o.ClipperBase.SlopesEqual4(n.Pt, l.Pt, e.OffPt, this.m_UseFullRange);
      if (y) {
        for (l = n.Prev; o.IntPoint.op_Equality(l.Pt, n.Pt) && l !== n;) l = l.Prev;
        if (l.Pt.Y > n.Pt.Y || !o.ClipperBase.SlopesEqual4(n.Pt, l.Pt, e.OffPt, this.m_UseFullRange)) return !1;
      }
      return i !== a && l !== n && i !== l && (t !== r || h !== y) && (h ? (i = this.DupOutPt(a, !1), l = this.DupOutPt(n, !0), a.Prev = n, n.Next = a, i.Next = l, l.Prev = i) : (i = this.DupOutPt(a, !0), l = this.DupOutPt(n, !1), a.Next = n, n.Prev = a, i.Prev = l, l.Next = i), e.OutPt1 = a, e.OutPt2 = i, !0);
    }, o.Clipper.GetBounds = function (e) {
      for (var t = 0, r = e.length; t < r && 0 === e[t].length;) t++;
      if (t === r) return new o.IntRect(0, 0, 0, 0);
      var a = new o.IntRect();
      for (a.left = e[t][0].X, a.right = a.left, a.top = e[t][0].Y, a.bottom = a.top; t < r; t++) for (var i = 0, n = e[t].length; i < n; i++) e[t][i].X < a.left ? a.left = e[t][i].X : e[t][i].X > a.right && (a.right = e[t][i].X), e[t][i].Y < a.top ? a.top = e[t][i].Y : e[t][i].Y > a.bottom && (a.bottom = e[t][i].Y);
      return a;
    }, o.Clipper.prototype.GetBounds2 = function (e) {
      var t = e,
        r = new o.IntRect();
      for (r.left = e.Pt.X, r.right = e.Pt.X, r.top = e.Pt.Y, r.bottom = e.Pt.Y, e = e.Next; e !== t;) e.Pt.X < r.left && (r.left = e.Pt.X), e.Pt.X > r.right && (r.right = e.Pt.X), e.Pt.Y < r.top && (r.top = e.Pt.Y), e.Pt.Y > r.bottom && (r.bottom = e.Pt.Y), e = e.Next;
      return r;
    }, o.Clipper.PointInPolygon = function (e, t) {
      var r = 0,
        a = t.length;
      if (a < 3) return 0;
      for (var i = t[0], n = 1; n <= a; ++n) {
        var o = n === a ? t[0] : t[n];
        if (o.Y === e.Y && (o.X === e.X || i.Y === e.Y && o.X > e.X == i.X < e.X)) return -1;
        if (i.Y < e.Y != o.Y < e.Y) {
          if (i.X >= e.X) {
            if (o.X > e.X) r = 1 - r;else {
              var l = (i.X - e.X) * (o.Y - e.Y) - (o.X - e.X) * (i.Y - e.Y);
              if (0 === l) return -1;
              l > 0 == o.Y > i.Y && (r = 1 - r);
            }
          } else if (o.X > e.X) {
            var l = (i.X - e.X) * (o.Y - e.Y) - (o.X - e.X) * (i.Y - e.Y);
            if (0 === l) return -1;
            l > 0 == o.Y > i.Y && (r = 1 - r);
          }
        }
        i = o;
      }
      return r;
    }, o.Clipper.prototype.PointInPolygon = function (e, t) {
      var r = 0,
        a = t,
        i = e.X,
        n = e.Y,
        o = t.Pt.X,
        l = t.Pt.Y;
      do {
        var s = (t = t.Next).Pt.X,
          p = t.Pt.Y;
        if (p === n && (s === i || l === n && s > i == o < i)) return -1;
        if (l < n != p < n) {
          if (o >= i) {
            if (s > i) r = 1 - r;else {
              var u = (o - i) * (p - n) - (s - i) * (l - n);
              if (0 === u) return -1;
              u > 0 == p > l && (r = 1 - r);
            }
          } else if (s > i) {
            var u = (o - i) * (p - n) - (s - i) * (l - n);
            if (0 === u) return -1;
            u > 0 == p > l && (r = 1 - r);
          }
        }
        o = s, l = p;
      } while (a !== t);
      return r;
    }, o.Clipper.prototype.Poly2ContainsPoly1 = function (e, t) {
      var r = e;
      do {
        var a = this.PointInPolygon(r.Pt, t);
        if (a >= 0) return a > 0;
        r = r.Next;
      } while (r !== e);
      return !0;
    }, o.Clipper.prototype.FixupFirstLefts1 = function (e, t) {
      for (var r, a, i = 0, n = this.m_PolyOuts.length; i < n; i++) r = this.m_PolyOuts[i], a = o.Clipper.ParseFirstLeft(r.FirstLeft), null !== r.Pts && a === e && this.Poly2ContainsPoly1(r.Pts, t.Pts) && (r.FirstLeft = t);
    }, o.Clipper.prototype.FixupFirstLefts2 = function (e, t) {
      for (var r, a, i = t.FirstLeft, n = 0, l = this.m_PolyOuts.length; n < l; n++) null !== (r = this.m_PolyOuts[n]).Pts && r !== t && r !== e && ((a = o.Clipper.ParseFirstLeft(r.FirstLeft)) === i || a === e || a === t) && (this.Poly2ContainsPoly1(r.Pts, e.Pts) ? r.FirstLeft = e : this.Poly2ContainsPoly1(r.Pts, t.Pts) ? r.FirstLeft = t : (r.FirstLeft === e || r.FirstLeft === t) && (r.FirstLeft = i));
    }, o.Clipper.prototype.FixupFirstLefts3 = function (e, t) {
      for (var r, a, i = 0, n = this.m_PolyOuts.length; i < n; i++) r = this.m_PolyOuts[i], a = o.Clipper.ParseFirstLeft(r.FirstLeft), null !== r.Pts && a === e && (r.FirstLeft = t);
    }, o.Clipper.ParseFirstLeft = function (e) {
      for (; null !== e && null === e.Pts;) e = e.FirstLeft;
      return e;
    }, o.Clipper.prototype.JoinCommonEdges = function () {
      for (var e = 0, t = this.m_Joins.length; e < t; e++) {
        var r,
          a = this.m_Joins[e],
          i = this.GetOutRec(a.OutPt1.Idx),
          n = this.GetOutRec(a.OutPt2.Idx);
        null !== i.Pts && null !== n.Pts && !i.IsOpen && !n.IsOpen && (r = i === n ? i : this.OutRec1RightOfOutRec2(i, n) ? n : this.OutRec1RightOfOutRec2(n, i) ? i : this.GetLowermostRec(i, n), this.JoinPoints(a, i, n) && (i === n ? (i.Pts = a.OutPt1, i.BottomPt = null, (n = this.CreateOutRec()).Pts = a.OutPt2, this.UpdateOutPtIdxs(n), this.Poly2ContainsPoly1(n.Pts, i.Pts) ? (n.IsHole = !i.IsHole, n.FirstLeft = i, this.m_UsingPolyTree && this.FixupFirstLefts2(n, i), (n.IsHole ^ this.ReverseSolution) == this.Area$1(n) > 0 && this.ReversePolyPtLinks(n.Pts)) : this.Poly2ContainsPoly1(i.Pts, n.Pts) ? (n.IsHole = i.IsHole, i.IsHole = !n.IsHole, n.FirstLeft = i.FirstLeft, i.FirstLeft = n, this.m_UsingPolyTree && this.FixupFirstLefts2(i, n), (i.IsHole ^ this.ReverseSolution) == this.Area$1(i) > 0 && this.ReversePolyPtLinks(i.Pts)) : (n.IsHole = i.IsHole, n.FirstLeft = i.FirstLeft, this.m_UsingPolyTree && this.FixupFirstLefts1(i, n))) : (n.Pts = null, n.BottomPt = null, n.Idx = i.Idx, i.IsHole = r.IsHole, r === n && (i.FirstLeft = n.FirstLeft), n.FirstLeft = i, this.m_UsingPolyTree && this.FixupFirstLefts3(n, i))));
      }
    }, o.Clipper.prototype.UpdateOutPtIdxs = function (e) {
      var t = e.Pts;
      do t.Idx = e.Idx, t = t.Prev; while (t !== e.Pts);
    }, o.Clipper.prototype.DoSimplePolygons = function () {
      for (var e = 0; e < this.m_PolyOuts.length;) {
        var t = this.m_PolyOuts[e++],
          r = t.Pts;
        if (null !== r && !t.IsOpen) do {
          for (var a = r.Next; a !== t.Pts;) {
            if (o.IntPoint.op_Equality(r.Pt, a.Pt) && a.Next !== r && a.Prev !== r) {
              var i = r.Prev,
                n = a.Prev;
              r.Prev = n, n.Next = r, a.Prev = i, i.Next = a, t.Pts = r;
              var l = this.CreateOutRec();
              l.Pts = a, this.UpdateOutPtIdxs(l), this.Poly2ContainsPoly1(l.Pts, t.Pts) ? (l.IsHole = !t.IsHole, l.FirstLeft = t, this.m_UsingPolyTree && this.FixupFirstLefts2(l, t)) : this.Poly2ContainsPoly1(t.Pts, l.Pts) ? (l.IsHole = t.IsHole, t.IsHole = !l.IsHole, l.FirstLeft = t.FirstLeft, t.FirstLeft = l, this.m_UsingPolyTree && this.FixupFirstLefts2(t, l)) : (l.IsHole = t.IsHole, l.FirstLeft = t.FirstLeft, this.m_UsingPolyTree && this.FixupFirstLefts1(t, l)), a = r;
            }
            a = a.Next;
          }
          r = r.Next;
        } while (r !== t.Pts);
      }
    }, o.Clipper.Area = function (e) {
      if (!Array.isArray(e)) return 0;
      var t = e.length;
      if (t < 3) return 0;
      for (var r = 0, a = 0, i = t - 1; a < t; ++a) r += (e[i].X + e[a].X) * (e[i].Y - e[a].Y), i = a;
      return -(.5 * r);
    }, o.Clipper.prototype.Area = function (e) {
      var t = e;
      if (null === e) return 0;
      var r = 0;
      do r += (e.Prev.Pt.X + e.Pt.X) * (e.Prev.Pt.Y - e.Pt.Y), e = e.Next; while (e !== t);
      return .5 * r;
    }, o.Clipper.prototype.Area$1 = function (e) {
      return this.Area(e.Pts);
    }, o.Clipper.SimplifyPolygon = function (e, t) {
      var r = [],
        a = new o.Clipper(0);
      return a.StrictlySimple = !0, a.AddPath(e, o.PolyType.ptSubject, !0), a.Execute(o.ClipType.ctUnion, r, t, t), r;
    }, o.Clipper.SimplifyPolygons = function (e, t) {
      void 0 === t && (t = o.PolyFillType.pftEvenOdd);
      var r = [],
        a = new o.Clipper(0);
      return a.StrictlySimple = !0, a.AddPaths(e, o.PolyType.ptSubject, !0), a.Execute(o.ClipType.ctUnion, r, t, t), r;
    }, o.Clipper.DistanceSqrd = function (e, t) {
      var r = e.X - t.X,
        a = e.Y - t.Y;
      return r * r + a * a;
    }, o.Clipper.DistanceFromLineSqrd = function (e, t, r) {
      var a = t.Y - r.Y,
        i = r.X - t.X,
        n = a * t.X + i * t.Y;
      return (n = a * e.X + i * e.Y - n) * n / (a * a + i * i);
    }, o.Clipper.SlopesNearCollinear = function (e, t, r, a) {
      if (Math.abs(e.X - t.X) > Math.abs(e.Y - t.Y)) if (e.X > t.X == e.X < r.X) return o.Clipper.DistanceFromLineSqrd(e, t, r) < a;else if (t.X > e.X == t.X < r.X) return o.Clipper.DistanceFromLineSqrd(t, e, r) < a;else return o.Clipper.DistanceFromLineSqrd(r, e, t) < a;
      return e.Y > t.Y == e.Y < r.Y ? o.Clipper.DistanceFromLineSqrd(e, t, r) < a : t.Y > e.Y == t.Y < r.Y ? o.Clipper.DistanceFromLineSqrd(t, e, r) < a : o.Clipper.DistanceFromLineSqrd(r, e, t) < a;
    }, o.Clipper.PointsAreClose = function (e, t, r) {
      var a = e.X - t.X,
        i = e.Y - t.Y;
      return a * a + i * i <= r;
    }, o.Clipper.ExcludeOp = function (e) {
      var t = e.Prev;
      return t.Next = e.Next, e.Next.Prev = t, t.Idx = 0, t;
    }, o.Clipper.CleanPolygon = function (e, t) {
      void 0 === t && (t = 1.415);
      var r = e.length;
      if (0 === r) return [];
      for (var a = Array(r), i = 0; i < r; ++i) a[i] = new o.OutPt();
      for (var i = 0; i < r; ++i) a[i].Pt = e[i], a[i].Next = a[(i + 1) % r], a[i].Next.Prev = a[i], a[i].Idx = 0;
      for (var n = t * t, l = a[0]; 0 === l.Idx && l.Next !== l.Prev;) o.Clipper.PointsAreClose(l.Pt, l.Prev.Pt, n) ? (l = o.Clipper.ExcludeOp(l), r--) : o.Clipper.PointsAreClose(l.Prev.Pt, l.Next.Pt, n) ? (o.Clipper.ExcludeOp(l.Next), l = o.Clipper.ExcludeOp(l), r -= 2) : o.Clipper.SlopesNearCollinear(l.Prev.Pt, l.Pt, l.Next.Pt, n) ? (l = o.Clipper.ExcludeOp(l), r--) : (l.Idx = 1, l = l.Next);
      r < 3 && (r = 0);
      for (var s = Array(r), i = 0; i < r; ++i) s[i] = new o.IntPoint1(l.Pt), l = l.Next;
      return a = null, s;
    }, o.Clipper.CleanPolygons = function (e, t) {
      for (var r = Array(e.length), a = 0, i = e.length; a < i; a++) r[a] = o.Clipper.CleanPolygon(e[a], t);
      return r;
    }, o.Clipper.Minkowski = function (e, t, r, a) {
      var i = +!!a,
        n = e.length,
        l = t.length,
        s = [];
      if (r) for (var p = 0; p < l; p++) {
        for (var u = Array(n), c = 0, d = e.length, f = e[c]; c < d; f = e[++c]) u[c] = new o.IntPoint2(t[p].X + f.X, t[p].Y + f.Y);
        s.push(u);
      } else for (var p = 0; p < l; p++) {
        for (var u = Array(n), c = 0, d = e.length, f = e[c]; c < d; f = e[++c]) u[c] = new o.IntPoint2(t[p].X - f.X, t[p].Y - f.Y);
        s.push(u);
      }
      for (var m = [], p = 0; p < l - 1 + i; p++) for (var c = 0; c < n; c++) {
        var h = [];
        h.push(s[p % l][c % n]), h.push(s[(p + 1) % l][c % n]), h.push(s[(p + 1) % l][(c + 1) % n]), h.push(s[p % l][(c + 1) % n]), o.Clipper.Orientation(h) || h.reverse(), m.push(h);
      }
      return m;
    }, o.Clipper.MinkowskiSum = function (e, t, r) {
      if (t[0] instanceof Array) {
        for (var a = t, i = new o.Paths(), n = new o.Clipper(), l = 0; l < a.length; ++l) {
          var s = o.Clipper.Minkowski(e, a[l], !0, r);
          if (n.AddPaths(s, o.PolyType.ptSubject, !0), r) {
            var p = o.Clipper.TranslatePath(a[l], e[0]);
            n.AddPath(p, o.PolyType.ptClip, !0);
          }
        }
        return n.Execute(o.ClipType.ctUnion, i, o.PolyFillType.pftNonZero, o.PolyFillType.pftNonZero), i;
      }
      var p = t,
        a = o.Clipper.Minkowski(e, p, !0, r),
        n = new o.Clipper();
      return n.AddPaths(a, o.PolyType.ptSubject, !0), n.Execute(o.ClipType.ctUnion, a, o.PolyFillType.pftNonZero, o.PolyFillType.pftNonZero), a;
    }, o.Clipper.TranslatePath = function (e, t) {
      for (var r = new o.Path(), a = 0; a < e.length; a++) r.push(new o.IntPoint2(e[a].X + t.X, e[a].Y + t.Y));
      return r;
    }, o.Clipper.MinkowskiDiff = function (e, t) {
      var r = o.Clipper.Minkowski(e, t, !1, !0),
        a = new o.Clipper();
      return a.AddPaths(r, o.PolyType.ptSubject, !0), a.Execute(o.ClipType.ctUnion, r, o.PolyFillType.pftNonZero, o.PolyFillType.pftNonZero), r;
    }, o.Clipper.PolyTreeToPaths = function (e) {
      var t = [];
      return o.Clipper.AddPolyNodeToPaths(e, o.Clipper.NodeType.ntAny, t), t;
    }, o.Clipper.AddPolyNodeToPaths = function (e, t, r) {
      var a = !0;
      switch (t) {
        case o.Clipper.NodeType.ntOpen:
          return;
        case o.Clipper.NodeType.ntClosed:
          a = !e.IsOpen;
      }
      e.m_polygon.length > 0 && a && r.push(e.m_polygon);
      for (var i = 0, n = e.Childs(), l = n.length, s = n[i]; i < l; s = n[++i]) o.Clipper.AddPolyNodeToPaths(s, t, r);
    }, o.Clipper.OpenPathsFromPolyTree = function (e) {
      for (var t = new o.Paths(), r = 0, a = e.ChildCount(); r < a; r++) e.Childs()[r].IsOpen && t.push(e.Childs()[r].m_polygon);
      return t;
    }, o.Clipper.ClosedPathsFromPolyTree = function (e) {
      var t = new o.Paths();
      return o.Clipper.AddPolyNodeToPaths(e, o.Clipper.NodeType.ntClosed, t), t;
    }, k(o.Clipper, o.ClipperBase), o.Clipper.NodeType = {
      ntAny: 0,
      ntOpen: 1,
      ntClosed: 2
    }, o.ClipperOffset = function (e, t) {
      void 0 === e && (e = 2), void 0 === t && (t = o.ClipperOffset.def_arc_tolerance), this.m_destPolys = new o.Paths(), this.m_srcPoly = new o.Path(), this.m_destPoly = new o.Path(), this.m_normals = [], this.m_delta = 0, this.m_sinA = 0, this.m_sin = 0, this.m_cos = 0, this.m_miterLim = 0, this.m_StepsPerRad = 0, this.m_lowest = new o.IntPoint0(), this.m_polyNodes = new o.PolyNode(), this.MiterLimit = e, this.ArcTolerance = t, this.m_lowest.X = -1;
    }, o.ClipperOffset.two_pi = 6.28318530717959, o.ClipperOffset.def_arc_tolerance = .25, o.ClipperOffset.prototype.Clear = function () {
      o.Clear(this.m_polyNodes.Childs()), this.m_lowest.X = -1;
    }, o.ClipperOffset.Round = o.Clipper.Round, o.ClipperOffset.prototype.AddPath = function (e, t, r) {
      var a = e.length - 1;
      if (!(a < 0)) {
        var i = new o.PolyNode();
        if (i.m_jointype = t, i.m_endtype = r, r === o.EndType.etClosedLine || r === o.EndType.etClosedPolygon) for (; a > 0 && o.IntPoint.op_Equality(e[0], e[a]);) a--;
        i.m_polygon.push(e[0]);
        for (var n = 0, l = 0, s = 1; s <= a; s++) o.IntPoint.op_Inequality(i.m_polygon[n], e[s]) && (n++, i.m_polygon.push(e[s]), (e[s].Y > i.m_polygon[l].Y || e[s].Y === i.m_polygon[l].Y && e[s].X < i.m_polygon[l].X) && (l = n));
        if ((r !== o.EndType.etClosedPolygon || !(n < 2)) && (this.m_polyNodes.AddChild(i), r === o.EndType.etClosedPolygon)) if (this.m_lowest.X < 0) this.m_lowest = new o.IntPoint2(this.m_polyNodes.ChildCount() - 1, l);else {
          var p = this.m_polyNodes.Childs()[this.m_lowest.X].m_polygon[this.m_lowest.Y];
          (i.m_polygon[l].Y > p.Y || i.m_polygon[l].Y === p.Y && i.m_polygon[l].X < p.X) && (this.m_lowest = new o.IntPoint2(this.m_polyNodes.ChildCount() - 1, l));
        }
      }
    }, o.ClipperOffset.prototype.AddPaths = function (e, t, r) {
      for (var a = 0, i = e.length; a < i; a++) this.AddPath(e[a], t, r);
    }, o.ClipperOffset.prototype.FixOrientations = function () {
      if (this.m_lowest.X >= 0 && !o.Clipper.Orientation(this.m_polyNodes.Childs()[this.m_lowest.X].m_polygon)) for (var e = 0; e < this.m_polyNodes.ChildCount(); e++) {
        var t = this.m_polyNodes.Childs()[e];
        (t.m_endtype === o.EndType.etClosedPolygon || t.m_endtype === o.EndType.etClosedLine && o.Clipper.Orientation(t.m_polygon)) && t.m_polygon.reverse();
      } else for (var e = 0; e < this.m_polyNodes.ChildCount(); e++) {
        var t = this.m_polyNodes.Childs()[e];
        t.m_endtype !== o.EndType.etClosedLine || o.Clipper.Orientation(t.m_polygon) || t.m_polygon.reverse();
      }
    }, o.ClipperOffset.GetUnitNormal = function (e, t) {
      var r = t.X - e.X,
        a = t.Y - e.Y;
      if (0 === r && 0 === a) return new o.DoublePoint2(0, 0);
      var i = 1 / Math.sqrt(r * r + a * a);
      return r *= i, a *= i, new o.DoublePoint2(a, -r);
    }, o.ClipperOffset.prototype.DoOffset = function (e) {
      if (this.m_destPolys = [], this.m_delta = e, o.ClipperBase.near_zero(e)) {
        for (var t = 0; t < this.m_polyNodes.ChildCount(); t++) {
          var r = this.m_polyNodes.Childs()[t];
          r.m_endtype === o.EndType.etClosedPolygon && this.m_destPolys.push(r.m_polygon);
        }
        return;
      }
      this.MiterLimit > 2 ? this.m_miterLim = 2 / (this.MiterLimit * this.MiterLimit) : this.m_miterLim = .5;
      var a = 3.14159265358979 / Math.acos(1 - (this.ArcTolerance <= 0 ? o.ClipperOffset.def_arc_tolerance : this.ArcTolerance > Math.abs(e) * o.ClipperOffset.def_arc_tolerance ? Math.abs(e) * o.ClipperOffset.def_arc_tolerance : this.ArcTolerance) / Math.abs(e));
      this.m_sin = Math.sin(o.ClipperOffset.two_pi / a), this.m_cos = Math.cos(o.ClipperOffset.two_pi / a), this.m_StepsPerRad = a / o.ClipperOffset.two_pi, e < 0 && (this.m_sin = -this.m_sin);
      for (var t = 0; t < this.m_polyNodes.ChildCount(); t++) {
        var r = this.m_polyNodes.Childs()[t];
        this.m_srcPoly = r.m_polygon;
        var i = this.m_srcPoly.length;
        if (0 !== i && (!(e <= 0) || !(i < 3) && r.m_endtype === o.EndType.etClosedPolygon)) {
          if (this.m_destPoly = [], 1 === i) {
            if (r.m_jointype === o.JoinType.jtRound) for (var n = 1, l = 0, s = 1; s <= a; s++) {
              this.m_destPoly.push(new o.IntPoint2(o.ClipperOffset.Round(this.m_srcPoly[0].X + n * e), o.ClipperOffset.Round(this.m_srcPoly[0].Y + l * e)));
              var p = n;
              n = n * this.m_cos - this.m_sin * l, l = p * this.m_sin + l * this.m_cos;
            } else for (var n = -1, l = -1, s = 0; s < 4; ++s) this.m_destPoly.push(new o.IntPoint2(o.ClipperOffset.Round(this.m_srcPoly[0].X + n * e), o.ClipperOffset.Round(this.m_srcPoly[0].Y + l * e))), n < 0 ? n = 1 : l < 0 ? l = 1 : n = -1;
            this.m_destPolys.push(this.m_destPoly);
            continue;
          }
          this.m_normals.length = 0;
          for (var s = 0; s < i - 1; s++) this.m_normals.push(o.ClipperOffset.GetUnitNormal(this.m_srcPoly[s], this.m_srcPoly[s + 1]));
          if (r.m_endtype === o.EndType.etClosedLine || r.m_endtype === o.EndType.etClosedPolygon ? this.m_normals.push(o.ClipperOffset.GetUnitNormal(this.m_srcPoly[i - 1], this.m_srcPoly[0])) : this.m_normals.push(new o.DoublePoint1(this.m_normals[i - 2])), r.m_endtype === o.EndType.etClosedPolygon) {
            for (var u = i - 1, s = 0; s < i; s++) u = this.OffsetPoint(s, u, r.m_jointype);
            this.m_destPolys.push(this.m_destPoly);
          } else if (r.m_endtype === o.EndType.etClosedLine) {
            for (var u = i - 1, s = 0; s < i; s++) u = this.OffsetPoint(s, u, r.m_jointype);
            this.m_destPolys.push(this.m_destPoly), this.m_destPoly = [];
            for (var c = this.m_normals[i - 1], s = i - 1; s > 0; s--) this.m_normals[s] = new o.DoublePoint2(-this.m_normals[s - 1].X, -this.m_normals[s - 1].Y);
            this.m_normals[0] = new o.DoublePoint2(-c.X, -c.Y), u = 0;
            for (var s = i - 1; s >= 0; s--) u = this.OffsetPoint(s, u, r.m_jointype);
            this.m_destPolys.push(this.m_destPoly);
          } else {
            for (var d, f, u = 0, s = 1; s < i - 1; ++s) u = this.OffsetPoint(s, u, r.m_jointype);
            if (r.m_endtype === o.EndType.etOpenButt) {
              var s = i - 1;
              f = new o.IntPoint2(o.ClipperOffset.Round(this.m_srcPoly[s].X + this.m_normals[s].X * e), o.ClipperOffset.Round(this.m_srcPoly[s].Y + this.m_normals[s].Y * e)), this.m_destPoly.push(f), f = new o.IntPoint2(o.ClipperOffset.Round(this.m_srcPoly[s].X - this.m_normals[s].X * e), o.ClipperOffset.Round(this.m_srcPoly[s].Y - this.m_normals[s].Y * e)), this.m_destPoly.push(f);
            } else {
              var s = i - 1;
              u = i - 2, this.m_sinA = 0, this.m_normals[s] = new o.DoublePoint2(-this.m_normals[s].X, -this.m_normals[s].Y), r.m_endtype === o.EndType.etOpenSquare ? this.DoSquare(s, u) : this.DoRound(s, u);
            }
            for (var s = i - 1; s > 0; s--) this.m_normals[s] = new o.DoublePoint2(-this.m_normals[s - 1].X, -this.m_normals[s - 1].Y);
            this.m_normals[0] = new o.DoublePoint2(-this.m_normals[1].X, -this.m_normals[1].Y), u = i - 1;
            for (var s = u - 1; s > 0; --s) u = this.OffsetPoint(s, u, r.m_jointype);
            r.m_endtype === o.EndType.etOpenButt ? (f = new o.IntPoint2(o.ClipperOffset.Round(this.m_srcPoly[0].X - this.m_normals[0].X * e), o.ClipperOffset.Round(this.m_srcPoly[0].Y - this.m_normals[0].Y * e)), this.m_destPoly.push(f), f = new o.IntPoint2(o.ClipperOffset.Round(this.m_srcPoly[0].X + this.m_normals[0].X * e), o.ClipperOffset.Round(this.m_srcPoly[0].Y + this.m_normals[0].Y * e)), this.m_destPoly.push(f)) : (u = 1, this.m_sinA = 0, r.m_endtype === o.EndType.etOpenSquare ? this.DoSquare(0, 1) : this.DoRound(0, 1)), this.m_destPolys.push(this.m_destPoly);
          }
        }
      }
    }, o.ClipperOffset.prototype.Execute = function () {
      var e = arguments;
      if (e[0] instanceof o.PolyTree) {
        var t = e[0],
          r = e[1];
        t.Clear(), this.FixOrientations(), this.DoOffset(r);
        var a = new o.Clipper(0);
        if (a.AddPaths(this.m_destPolys, o.PolyType.ptSubject, !0), r > 0) a.Execute(o.ClipType.ctUnion, t, o.PolyFillType.pftPositive, o.PolyFillType.pftPositive);else {
          var i = o.Clipper.GetBounds(this.m_destPolys),
            n = new o.Path();
          if (n.push(new o.IntPoint2(i.left - 10, i.bottom + 10)), n.push(new o.IntPoint2(i.right + 10, i.bottom + 10)), n.push(new o.IntPoint2(i.right + 10, i.top - 10)), n.push(new o.IntPoint2(i.left - 10, i.top - 10)), a.AddPath(n, o.PolyType.ptSubject, !0), a.ReverseSolution = !0, a.Execute(o.ClipType.ctUnion, t, o.PolyFillType.pftNegative, o.PolyFillType.pftNegative), 1 === t.ChildCount() && t.Childs()[0].ChildCount() > 0) {
            var l = t.Childs()[0];
            t.Childs()[0] = l.Childs()[0], t.Childs()[0].m_Parent = t;
            for (var s = 1; s < l.ChildCount(); s++) t.AddChild(l.Childs()[s]);
          } else t.Clear();
        }
      } else {
        var t = e[0],
          r = e[1];
        o.Clear(t), this.FixOrientations(), this.DoOffset(r);
        var a = new o.Clipper(0);
        if (a.AddPaths(this.m_destPolys, o.PolyType.ptSubject, !0), r > 0) a.Execute(o.ClipType.ctUnion, t, o.PolyFillType.pftPositive, o.PolyFillType.pftPositive);else {
          var i = o.Clipper.GetBounds(this.m_destPolys),
            n = new o.Path();
          n.push(new o.IntPoint2(i.left - 10, i.bottom + 10)), n.push(new o.IntPoint2(i.right + 10, i.bottom + 10)), n.push(new o.IntPoint2(i.right + 10, i.top - 10)), n.push(new o.IntPoint2(i.left - 10, i.top - 10)), a.AddPath(n, o.PolyType.ptSubject, !0), a.ReverseSolution = !0, a.Execute(o.ClipType.ctUnion, t, o.PolyFillType.pftNegative, o.PolyFillType.pftNegative), t.length > 0 && t.splice(0, 1);
        }
      }
    }, o.ClipperOffset.prototype.OffsetPoint = function (e, t, r) {
      if (this.m_sinA = this.m_normals[t].X * this.m_normals[e].Y - this.m_normals[e].X * this.m_normals[t].Y, 1 > Math.abs(this.m_sinA * this.m_delta)) {
        if (this.m_normals[t].X * this.m_normals[e].X + this.m_normals[e].Y * this.m_normals[t].Y > 0) return this.m_destPoly.push(new o.IntPoint2(o.ClipperOffset.Round(this.m_srcPoly[e].X + this.m_normals[t].X * this.m_delta), o.ClipperOffset.Round(this.m_srcPoly[e].Y + this.m_normals[t].Y * this.m_delta))), t;
      } else this.m_sinA > 1 ? this.m_sinA = 1 : this.m_sinA < -1 && (this.m_sinA = -1);
      if (this.m_sinA * this.m_delta < 0) this.m_destPoly.push(new o.IntPoint2(o.ClipperOffset.Round(this.m_srcPoly[e].X + this.m_normals[t].X * this.m_delta), o.ClipperOffset.Round(this.m_srcPoly[e].Y + this.m_normals[t].Y * this.m_delta))), this.m_destPoly.push(new o.IntPoint1(this.m_srcPoly[e])), this.m_destPoly.push(new o.IntPoint2(o.ClipperOffset.Round(this.m_srcPoly[e].X + this.m_normals[e].X * this.m_delta), o.ClipperOffset.Round(this.m_srcPoly[e].Y + this.m_normals[e].Y * this.m_delta)));else switch (r) {
        case o.JoinType.jtMiter:
          var a = 1 + (this.m_normals[e].X * this.m_normals[t].X + this.m_normals[e].Y * this.m_normals[t].Y);
          a >= this.m_miterLim ? this.DoMiter(e, t, a) : this.DoSquare(e, t);
          break;
        case o.JoinType.jtSquare:
          this.DoSquare(e, t);
          break;
        case o.JoinType.jtRound:
          this.DoRound(e, t);
      }
      return e;
    }, o.ClipperOffset.prototype.DoSquare = function (e, t) {
      var r = Math.tan(Math.atan2(this.m_sinA, this.m_normals[t].X * this.m_normals[e].X + this.m_normals[t].Y * this.m_normals[e].Y) / 4);
      this.m_destPoly.push(new o.IntPoint2(o.ClipperOffset.Round(this.m_srcPoly[e].X + this.m_delta * (this.m_normals[t].X - this.m_normals[t].Y * r)), o.ClipperOffset.Round(this.m_srcPoly[e].Y + this.m_delta * (this.m_normals[t].Y + this.m_normals[t].X * r)))), this.m_destPoly.push(new o.IntPoint2(o.ClipperOffset.Round(this.m_srcPoly[e].X + this.m_delta * (this.m_normals[e].X + this.m_normals[e].Y * r)), o.ClipperOffset.Round(this.m_srcPoly[e].Y + this.m_delta * (this.m_normals[e].Y - this.m_normals[e].X * r))));
    }, o.ClipperOffset.prototype.DoMiter = function (e, t, r) {
      var a = this.m_delta / r;
      this.m_destPoly.push(new o.IntPoint2(o.ClipperOffset.Round(this.m_srcPoly[e].X + (this.m_normals[t].X + this.m_normals[e].X) * a), o.ClipperOffset.Round(this.m_srcPoly[e].Y + (this.m_normals[t].Y + this.m_normals[e].Y) * a)));
    }, o.ClipperOffset.prototype.DoRound = function (e, t) {
      for (var r, a = Math.atan2(this.m_sinA, this.m_normals[t].X * this.m_normals[e].X + this.m_normals[t].Y * this.m_normals[e].Y), i = Math.max(o.Cast_Int32(o.ClipperOffset.Round(this.m_StepsPerRad * Math.abs(a))), 1), n = this.m_normals[t].X, l = this.m_normals[t].Y, s = 0; s < i; ++s) this.m_destPoly.push(new o.IntPoint2(o.ClipperOffset.Round(this.m_srcPoly[e].X + n * this.m_delta), o.ClipperOffset.Round(this.m_srcPoly[e].Y + l * this.m_delta))), r = n, n = n * this.m_cos - this.m_sin * l, l = r * this.m_sin + l * this.m_cos;
      this.m_destPoly.push(new o.IntPoint2(o.ClipperOffset.Round(this.m_srcPoly[e].X + this.m_normals[e].X * this.m_delta), o.ClipperOffset.Round(this.m_srcPoly[e].Y + this.m_normals[e].Y * this.m_delta)));
    }, o.Error = function (e) {
      try {
        throw Error(e);
      } catch (e) {
        alert(e.message);
      }
    }, o.JS = {}, o.JS.AreaOfPolygon = function (e, t) {
      return t || (t = 1), o.Clipper.Area(e) / (t * t);
    }, o.JS.AreaOfPolygons = function (e, t) {
      t || (t = 1);
      for (var r = 0, a = 0; a < e.length; a++) r += o.Clipper.Area(e[a]);
      return r / (t * t);
    }, o.JS.BoundsOfPath = function (e, t) {
      return o.JS.BoundsOfPaths([e], t);
    }, o.JS.BoundsOfPaths = function (e, t) {
      t || (t = 1);
      var r = o.Clipper.GetBounds(e);
      return r.left /= t, r.bottom /= t, r.right /= t, r.top /= t, r;
    }, o.JS.Clean = function (e, t) {
      if (!(e instanceof Array)) return [];
      var r,
        a,
        i,
        n,
        l,
        s,
        p,
        u = e[0] instanceof Array,
        e = o.JS.Clone(e);
      if ("number" != typeof t || null === t) return o.Error("Delta is not a number in Clean()."), e;
      if (0 === e.length || 1 === e.length && 0 === e[0].length || t < 0) return e;
      u || (e = [e]);
      for (var c = e.length, d = [], f = 0; f < c; f++) if (0 !== (r = (a = e[f]).length)) {
        if (r < 3) {
          i = a, d.push(i);
          continue;
        }
        for (i = a, n = t * t, l = a[0], s = 1, p = 1; p < r; p++) !((a[p].X - l.X) * (a[p].X - l.X) + (a[p].Y - l.Y) * (a[p].Y - l.Y) <= n) && (i[s] = a[p], l = a[p], s++);
        l = a[s - 1], (a[0].X - l.X) * (a[0].X - l.X) + (a[0].Y - l.Y) * (a[0].Y - l.Y) <= n && s--, s < r && i.splice(s, r - s), i.length && d.push(i);
      }
      return !u && d.length ? d = d[0] : u || 0 !== d.length ? u && 0 === d.length && (d = [[]]) : d = [], d;
    }, o.JS.Clone = function (e) {
      if (!(e instanceof Array) || 0 === e.length) return [];
      if (1 === e.length && 0 === e[0].length) return [[]];
      var t = e[0] instanceof Array;
      t || (e = [e]);
      var r,
        a,
        i,
        n,
        o = e.length,
        l = Array(o);
      for (a = 0; a < o; a++) {
        for (n = Array(r = e[a].length), i = 0; i < r; i++) n[i] = {
          X: e[a][i].X,
          Y: e[a][i].Y
        };
        l[a] = n;
      }
      return t || (l = l[0]), l;
    }, o.JS.Lighten = function (e, t) {
      if (!(e instanceof Array)) return [];
      if ("number" != typeof t || null === t) return o.Error("Tolerance is not a number in Lighten()."), o.JS.Clone(e);
      if (0 === e.length || 1 === e.length && 0 === e[0].length || t < 0) return o.JS.Clone(e);
      var r,
        a,
        i,
        n,
        l,
        s,
        p,
        u,
        c,
        d,
        f,
        m,
        h,
        y,
        g,
        x,
        v = e[0] instanceof Array;
      v || (e = [e]);
      var b = e.length,
        S = t * t,
        P = [];
      for (r = 0; r < b; r++) if (0 !== (s = (i = e[r]).length)) {
        for (n = 0; n < 1e6; n++) {
          for (l = [], s = i.length, i[s - 1].X !== i[0].X || i[s - 1].Y !== i[0].Y ? (f = 1, i.push({
            X: i[0].X,
            Y: i[0].Y
          }), s = i.length) : f = 0, d = [], a = 0; a < s - 2; a++) p = i[a], c = i[a + 1], u = i[a + 2], g = p.X, x = p.Y, m = u.X - g, h = u.Y - x, (0 !== m || 0 !== h) && ((y = ((c.X - g) * m + (c.Y - x) * h) / (m * m + h * h)) > 1 ? (g = u.X, x = u.Y) : y > 0 && (g += m * y, x += h * y)), (m = c.X - g) * m + (h = c.Y - x) * h <= S && (d[a + 1] = 1, a++);
          for (l.push({
            X: i[0].X,
            Y: i[0].Y
          }), a = 1; a < s - 1; a++) d[a] || l.push({
            X: i[a].X,
            Y: i[a].Y
          });
          if (l.push({
            X: i[s - 1].X,
            Y: i[s - 1].Y
          }), f && i.pop(), d.length) i = l;else break;
        }
        s = l.length, l[s - 1].X === l[0].X && l[s - 1].Y === l[0].Y && l.pop(), l.length > 2 && P.push(l);
      }
      return v || (P = P[0]), void 0 === P && (P = []), P;
    }, o.JS.PerimeterOfPath = function (e, t, r) {
      if (void 0 === e) return 0;
      var a,
        i,
        n = Math.sqrt,
        o = 0,
        l = 0,
        s = 0,
        p = 0,
        u = 0,
        c = e.length;
      if (c < 2) return 0;
      for (t && (e[c] = e[0], c++); --c;) l = (a = e[c]).X, s = a.Y, o += n((l - (p = (i = e[c - 1]).X)) * (l - p) + (s - (u = i.Y)) * (s - u));
      return t && e.pop(), o / r;
    }, o.JS.PerimeterOfPaths = function (e, t, r) {
      r || (r = 1);
      for (var a = 0, i = 0; i < e.length; i++) a += o.JS.PerimeterOfPath(e[i], t, r);
      return a;
    }, o.JS.ScaleDownPath = function (e, t) {
      var r, a;
      for (t || (t = 1), r = e.length; r--;) (a = e[r]).X = a.X / t, a.Y = a.Y / t;
    }, o.JS.ScaleDownPaths = function (e, t) {
      var r, a, i;
      for (t || (t = 1), r = e.length; r--;) for (a = e[r].length; a--;) (i = e[r][a]).X = i.X / t, i.Y = i.Y / t;
    }, o.JS.ScaleUpPath = function (e, t) {
      var r,
        a,
        i = Math.round;
      for (t || (t = 1), r = e.length; r--;) (a = e[r]).X = i(a.X * t), a.Y = i(a.Y * t);
    }, o.JS.ScaleUpPaths = function (e, t) {
      var r,
        a,
        i,
        n = Math.round;
      for (t || (t = 1), r = e.length; r--;) for (a = e[r].length; a--;) (i = e[r][a]).X = n(i.X * t), i.Y = n(i.Y * t);
    }, o.ExPolygons = function () {
      return [];
    }, o.ExPolygon = function () {
      this.outer = null, this.holes = null;
    }, o.JS.AddOuterPolyNodeToExPolygons = function (e, t) {
      var r,
        a,
        i,
        n,
        l,
        s,
        p = new o.ExPolygon();
      p.outer = e.Contour();
      var u = e.Childs(),
        c = u.length;
      for (p.holes = Array(c), i = 0; i < c; i++) for (r = u[i], p.holes[i] = r.Contour(), n = 0, s = (l = r.Childs()).length; n < s; n++) a = l[n], o.JS.AddOuterPolyNodeToExPolygons(a, t);
      t.push(p);
    }, o.JS.ExPolygonsToPaths = function (e) {
      var t,
        r,
        a,
        i,
        n = new o.Paths();
      for (t = 0, a = e.length; t < a; t++) for (n.push(e[t].outer), r = 0, i = e[t].holes.length; r < i; r++) n.push(e[t].holes[r]);
      return n;
    }, o.JS.PolyTreeToExPolygons = function (e) {
      var t,
        r,
        a,
        i,
        n = new o.ExPolygons();
      for (r = 0, i = (a = e.Childs()).length; r < i; r++) t = a[r], o.JS.AddOuterPolyNodeToExPolygons(t, n);
      return n;
    };
  }();
}
