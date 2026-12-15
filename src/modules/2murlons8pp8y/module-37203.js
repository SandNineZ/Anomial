// Recovered factory; IDs 37203. Original names not inferred.
// Bundle: out/_next/static/chunks/2murlons8pp8y.js
(e, t, r) => {
  "use strict";

  t.exports = function (e, t, r, i) {
    for (var n = 65535 & e, a = e >>> 16 & 65535, o = 0; 0 !== r;) {
      o = r > 2e3 ? 2e3 : r, r -= o;
      do a = a + (n = n + t[i++] | 0) | 0; while (--o);
      n %= 65521, a %= 65521;
    }
    return n | a << 16;
  };
}
