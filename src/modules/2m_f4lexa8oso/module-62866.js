// Recovered factory; IDs 62866. Original names not inferred.
// Bundle: out/_next/static/chunks/2m_f4lexa8oso.js
(e, t, r) => {
  r.read = function (e, t, r, n, i) {
    var s,
      o,
      a = 8 * i - n - 1,
      l = (1 << a) - 1,
      u = l >> 1,
      c = -7,
      f = r ? i - 1 : 0,
      h = r ? -1 : 1,
      d = e[t + f];
    for (f += h, s = d & (1 << -c) - 1, d >>= -c, c += a; c > 0; s = 256 * s + e[t + f], f += h, c -= 8);
    for (o = s & (1 << -c) - 1, s >>= -c, c += n; c > 0; o = 256 * o + e[t + f], f += h, c -= 8);
    if (0 === s) s = 1 - u;else {
      if (s === l) return o ? NaN : 1 / 0 * (d ? -1 : 1);
      o += Math.pow(2, n), s -= u;
    }
    return (d ? -1 : 1) * o * Math.pow(2, s - n);
  }, r.write = function (e, t, r, n, i, s) {
    var o,
      a,
      l,
      u = 8 * s - i - 1,
      c = (1 << u) - 1,
      f = c >> 1,
      h = 5960464477539062e-23 * (23 === i),
      d = n ? 0 : s - 1,
      g = n ? 1 : -1,
      p = +(t < 0 || 0 === t && 1 / t < 0);
    for (isNaN(t = Math.abs(t)) || t === 1 / 0 ? (a = +!!isNaN(t), o = c) : (o = Math.floor(Math.log(t) / Math.LN2), t * (l = Math.pow(2, -o)) < 1 && (o--, l *= 2), o + f >= 1 ? t += h / l : t += h * Math.pow(2, 1 - f), t * l >= 2 && (o++, l /= 2), o + f >= c ? (a = 0, o = c) : o + f >= 1 ? (a = (t * l - 1) * Math.pow(2, i), o += f) : (a = t * Math.pow(2, f - 1) * Math.pow(2, i), o = 0)); i >= 8; e[r + d] = 255 & a, d += g, a /= 256, i -= 8);
    for (o = o << i | a, u += i; u > 0; e[r + d] = 255 & o, d += g, o /= 256, u -= 8);
    e[r + d - g] |= 128 * p;
  };
}
