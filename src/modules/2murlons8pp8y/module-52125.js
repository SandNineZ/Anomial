// Recovered factory; IDs 52125. Original names not inferred.
// Bundle: out/_next/static/chunks/2murlons8pp8y.js
(e, t, r) => {
  "use strict";

  var i,
    n,
    a,
    o = e.r(92775);
  function s(e) {
    for (var t = e.length; --t >= 0;) e[t] = 0;
  }
  var l = 573,
    u = [0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0],
    f = [0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13],
    h = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 3, 7],
    c = [16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15],
    d = Array(576);
  s(d);
  var p = Array(60);
  s(p);
  var m = Array(512);
  s(m);
  var y = Array(256);
  s(y);
  var g = Array(29);
  s(g);
  var b = Array(30);
  function v(e, t, r, i, n) {
    this.static_tree = e, this.extra_bits = t, this.extra_base = r, this.elems = i, this.max_length = n, this.has_stree = e && e.length;
  }
  function x(e, t) {
    this.dyn_tree = e, this.max_code = 0, this.stat_desc = t;
  }
  function w(e) {
    return e < 256 ? m[e] : m[256 + (e >>> 7)];
  }
  function _(e, t) {
    e.pending_buf[e.pending++] = 255 & t, e.pending_buf[e.pending++] = t >>> 8 & 255;
  }
  function S(e, t, r) {
    e.bi_valid > 16 - r ? (e.bi_buf |= t << e.bi_valid & 65535, _(e, e.bi_buf), e.bi_buf = t >> 16 - e.bi_valid, e.bi_valid += r - 16) : (e.bi_buf |= t << e.bi_valid & 65535, e.bi_valid += r);
  }
  function M(e, t, r) {
    S(e, r[2 * t], r[2 * t + 1]);
  }
  function E(e, t) {
    var r = 0;
    do r |= 1 & e, e >>>= 1, r <<= 1; while (--t > 0);
    return r >>> 1;
  }
  function A(e, t, r) {
    var i,
      n,
      a = Array(16),
      o = 0;
    for (i = 1; i <= 15; i++) a[i] = o = o + r[i - 1] << 1;
    for (n = 0; n <= t; n++) {
      var s = e[2 * n + 1];
      0 !== s && (e[2 * n] = E(a[s]++, s));
    }
  }
  function T(e) {
    var t;
    for (t = 0; t < 286; t++) e.dyn_ltree[2 * t] = 0;
    for (t = 0; t < 30; t++) e.dyn_dtree[2 * t] = 0;
    for (t = 0; t < 19; t++) e.bl_tree[2 * t] = 0;
    e.dyn_ltree[512] = 1, e.opt_len = e.static_len = 0, e.last_lit = e.matches = 0;
  }
  function k(e) {
    e.bi_valid > 8 ? _(e, e.bi_buf) : e.bi_valid > 0 && (e.pending_buf[e.pending++] = e.bi_buf), e.bi_buf = 0, e.bi_valid = 0;
  }
  function P(e, t, r, i) {
    var n = 2 * t,
      a = 2 * r;
    return e[n] < e[a] || e[n] === e[a] && i[t] <= i[r];
  }
  function R(e, t, r) {
    for (var i = e.heap[r], n = r << 1; n <= e.heap_len && (n < e.heap_len && P(t, e.heap[n + 1], e.heap[n], e.depth) && n++, !P(t, i, e.heap[n], e.depth));) e.heap[r] = e.heap[n], r = n, n <<= 1;
    e.heap[r] = i;
  }
  function F(e, t, r) {
    var i,
      n,
      a,
      o,
      s = 0;
    if (0 !== e.last_lit) do i = e.pending_buf[e.d_buf + 2 * s] << 8 | e.pending_buf[e.d_buf + 2 * s + 1], n = e.pending_buf[e.l_buf + s], s++, 0 === i ? M(e, n, t) : (M(e, (a = y[n]) + 256 + 1, t), 0 !== (o = u[a]) && S(e, n -= g[a], o), M(e, a = w(--i), r), 0 !== (o = f[a]) && S(e, i -= b[a], o)); while (s < e.last_lit);
    M(e, 256, t);
  }
  function O(e, t) {
    var r,
      i,
      n,
      a = t.dyn_tree,
      o = t.stat_desc.static_tree,
      s = t.stat_desc.has_stree,
      u = t.stat_desc.elems,
      f = -1;
    for (e.heap_len = 0, e.heap_max = l, r = 0; r < u; r++) 0 !== a[2 * r] ? (e.heap[++e.heap_len] = f = r, e.depth[r] = 0) : a[2 * r + 1] = 0;
    for (; e.heap_len < 2;) a[2 * (n = e.heap[++e.heap_len] = f < 2 ? ++f : 0)] = 1, e.depth[n] = 0, e.opt_len--, s && (e.static_len -= o[2 * n + 1]);
    for (t.max_code = f, r = e.heap_len >> 1; r >= 1; r--) R(e, a, r);
    n = u;
    do r = e.heap[1], e.heap[1] = e.heap[e.heap_len--], R(e, a, 1), i = e.heap[1], e.heap[--e.heap_max] = r, e.heap[--e.heap_max] = i, a[2 * n] = a[2 * r] + a[2 * i], e.depth[n] = (e.depth[r] >= e.depth[i] ? e.depth[r] : e.depth[i]) + 1, a[2 * r + 1] = a[2 * i + 1] = n, e.heap[1] = n++, R(e, a, 1); while (e.heap_len >= 2);
    e.heap[--e.heap_max] = e.heap[1], function (e, t) {
      var r,
        i,
        n,
        a,
        o,
        s,
        u = t.dyn_tree,
        f = t.max_code,
        h = t.stat_desc.static_tree,
        c = t.stat_desc.has_stree,
        d = t.stat_desc.extra_bits,
        p = t.stat_desc.extra_base,
        m = t.stat_desc.max_length,
        y = 0;
      for (a = 0; a <= 15; a++) e.bl_count[a] = 0;
      for (u[2 * e.heap[e.heap_max] + 1] = 0, r = e.heap_max + 1; r < l; r++) (a = u[2 * u[2 * (i = e.heap[r]) + 1] + 1] + 1) > m && (a = m, y++), u[2 * i + 1] = a, !(i > f) && (e.bl_count[a]++, o = 0, i >= p && (o = d[i - p]), s = u[2 * i], e.opt_len += s * (a + o), c && (e.static_len += s * (h[2 * i + 1] + o)));
      if (0 !== y) {
        do {
          for (a = m - 1; 0 === e.bl_count[a];) a--;
          e.bl_count[a]--, e.bl_count[a + 1] += 2, e.bl_count[m]--, y -= 2;
        } while (y > 0);
        for (a = m; 0 !== a; a--) for (i = e.bl_count[a]; 0 !== i;) !((n = e.heap[--r]) > f) && (u[2 * n + 1] !== a && (e.opt_len += (a - u[2 * n + 1]) * u[2 * n], u[2 * n + 1] = a), i--);
      }
    }(e, t), A(a, f, e.bl_count);
  }
  function C(e, t, r) {
    var i,
      n,
      a = -1,
      o = t[1],
      s = 0,
      l = 7,
      u = 4;
    for (0 === o && (l = 138, u = 3), t[(r + 1) * 2 + 1] = 65535, i = 0; i <= r; i++) n = o, o = t[(i + 1) * 2 + 1], ++s < l && n === o || (s < u ? e.bl_tree[2 * n] += s : 0 !== n ? (n !== a && e.bl_tree[2 * n]++, e.bl_tree[32]++) : s <= 10 ? e.bl_tree[34]++ : e.bl_tree[36]++, s = 0, a = n, 0 === o ? (l = 138, u = 3) : n === o ? (l = 6, u = 3) : (l = 7, u = 4));
  }
  function I(e, t, r) {
    var i,
      n,
      a = -1,
      o = t[1],
      s = 0,
      l = 7,
      u = 4;
    for (0 === o && (l = 138, u = 3), i = 0; i <= r; i++) if (n = o, o = t[(i + 1) * 2 + 1], !(++s < l) || n !== o) {
      if (s < u) do M(e, n, e.bl_tree); while (0 != --s);else 0 !== n ? (n !== a && (M(e, n, e.bl_tree), s--), M(e, 16, e.bl_tree), S(e, s - 3, 2)) : s <= 10 ? (M(e, 17, e.bl_tree), S(e, s - 3, 3)) : (M(e, 18, e.bl_tree), S(e, s - 11, 7));
      s = 0, a = n, 0 === o ? (l = 138, u = 3) : n === o ? (l = 6, u = 3) : (l = 7, u = 4);
    }
  }
  s(b);
  var B = !1;
  function D(e, t, r, i) {
    S(e, 0 + +!!i, 3), k(e), _(e, r), _(e, ~r), o.arraySet(e.pending_buf, e.window, t, r, e.pending), e.pending += r;
  }
  r._tr_init = function (e) {
    B || (!function () {
      var e,
        t,
        r,
        o,
        s,
        l = Array(16);
      for (o = 0, r = 0; o < 28; o++) for (g[o] = r, e = 0; e < 1 << u[o]; e++) y[r++] = o;
      for (y[r - 1] = o, s = 0, o = 0; o < 16; o++) for (b[o] = s, e = 0; e < 1 << f[o]; e++) m[s++] = o;
      for (s >>= 7; o < 30; o++) for (b[o] = s << 7, e = 0; e < 1 << f[o] - 7; e++) m[256 + s++] = o;
      for (t = 0; t <= 15; t++) l[t] = 0;
      for (e = 0; e <= 143;) d[2 * e + 1] = 8, e++, l[8]++;
      for (; e <= 255;) d[2 * e + 1] = 9, e++, l[9]++;
      for (; e <= 279;) d[2 * e + 1] = 7, e++, l[7]++;
      for (; e <= 287;) d[2 * e + 1] = 8, e++, l[8]++;
      for (A(d, 287, l), e = 0; e < 30; e++) p[2 * e + 1] = 5, p[2 * e] = E(e, 5);
      i = new v(d, u, 257, 286, 15), n = new v(p, f, 0, 30, 15), a = new v([], h, 0, 19, 7);
    }(), B = !0), e.l_desc = new x(e.dyn_ltree, i), e.d_desc = new x(e.dyn_dtree, n), e.bl_desc = new x(e.bl_tree, a), e.bi_buf = 0, e.bi_valid = 0, T(e);
  }, r._tr_stored_block = D, r._tr_flush_block = function (e, t, r, i) {
    var n,
      a,
      o = 0;
    e.level > 0 ? (2 === e.strm.data_type && (e.strm.data_type = function (e) {
      var t,
        r = 0xf3ffc07f;
      for (t = 0; t <= 31; t++, r >>>= 1) if (1 & r && 0 !== e.dyn_ltree[2 * t]) return 0;
      if (0 !== e.dyn_ltree[18] || 0 !== e.dyn_ltree[20] || 0 !== e.dyn_ltree[26]) return 1;
      for (t = 32; t < 256; t++) if (0 !== e.dyn_ltree[2 * t]) return 1;
      return 0;
    }(e)), O(e, e.l_desc), O(e, e.d_desc), o = function (e) {
      var t;
      for (C(e, e.dyn_ltree, e.l_desc.max_code), C(e, e.dyn_dtree, e.d_desc.max_code), O(e, e.bl_desc), t = 18; t >= 3 && 0 === e.bl_tree[2 * c[t] + 1]; t--);
      return e.opt_len += 3 * (t + 1) + 5 + 5 + 4, t;
    }(e), n = e.opt_len + 3 + 7 >>> 3, (a = e.static_len + 3 + 7 >>> 3) <= n && (n = a)) : n = a = r + 5, r + 4 <= n && -1 !== t ? D(e, t, r, i) : 4 === e.strategy || a === n ? (S(e, 2 + +!!i, 3), F(e, d, p)) : (S(e, 4 + +!!i, 3), function (e, t, r, i) {
      var n;
      for (S(e, t - 257, 5), S(e, r - 1, 5), S(e, i - 4, 4), n = 0; n < i; n++) S(e, e.bl_tree[2 * c[n] + 1], 3);
      I(e, e.dyn_ltree, t - 1), I(e, e.dyn_dtree, r - 1);
    }(e, e.l_desc.max_code + 1, e.d_desc.max_code + 1, o + 1), F(e, e.dyn_ltree, e.dyn_dtree)), T(e), i && k(e);
  }, r._tr_tally = function (e, t, r) {
    return e.pending_buf[e.d_buf + 2 * e.last_lit] = t >>> 8 & 255, e.pending_buf[e.d_buf + 2 * e.last_lit + 1] = 255 & t, e.pending_buf[e.l_buf + e.last_lit] = 255 & r, e.last_lit++, 0 === t ? e.dyn_ltree[2 * r]++ : (e.matches++, t--, e.dyn_ltree[(y[r] + 256 + 1) * 2]++, e.dyn_dtree[2 * w(t)]++), e.last_lit === e.lit_bufsize - 1;
  }, r._tr_align = function (e) {
    S(e, 2, 3), M(e, 256, d), 16 === e.bi_valid ? (_(e, e.bi_buf), e.bi_buf = 0, e.bi_valid = 0) : e.bi_valid >= 8 && (e.pending_buf[e.pending++] = 255 & e.bi_buf, e.bi_buf >>= 8, e.bi_valid -= 8);
  };
}
