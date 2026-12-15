// Recovered factory; IDs 88013. Original names not inferred.
// Bundle: out/_next/static/chunks/0zfxl78s68xfj.js
e => {
  "use strict";

  e.s(["fromAlaw", 0, e => {
    let t = 0,
      r = 0,
      i = 85 ^ e;
    128 & i && (i &= -129, t = -1);
    let a = 0;
    return a = 4 != (r = ((240 & i) >> 4) + 4) ? 1 << r | (15 & i) << r - 4 | 1 << r - 5 : i << 1 | 1, 0 === t ? a : -a;
  }, "fromUlaw", 0, e => {
    let t = 0,
      r = 0,
      i = ~e;
    128 & i && (i &= -129, t = -1);
    let a = (1 << (r = ((240 & i) >> 4) + 5) | (15 & i) << r - 4 | 1 << r - 5) - 33;
    return 0 === t ? a : -a;
  }, "toAlaw", 0, e => {
    let t = 2048,
      r = 0,
      i = 11,
      a = 0,
      s = e;
    for (s < 0 && (s = -s, r = 128), s > 4095 && (s = 4095); (s & t) !== t && i >= 5;) t >>= 1, i--;
    return a = s >> (4 === i ? 1 : i - 4) & 15, (r | i - 4 << 4 | a) ^ 85;
  }, "toUlaw", 0, e => {
    let t = e,
      r = 4096,
      i = 0,
      a = 12,
      s = 0;
    for (t < 0 && (t = -t, i = 128), (t += 33) > 8191 && (t = 8191); (t & r) !== r && a >= 5;) r >>= 1, a--;
    return s = t >> a - 4 & 15, 255 & ~(i | a - 5 << 4 | s);
  }]);
}
