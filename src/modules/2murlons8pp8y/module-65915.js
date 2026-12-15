// Recovered factory; IDs 65915. Original names not inferred.
// Bundle: out/_next/static/chunks/2murlons8pp8y.js
(e, t, r) => {
  "use strict";

  var i = e.r(63194),
    n = function () {
      for (var e, t = [], r = 0; r < 256; r++) {
        e = r;
        for (var i = 0; i < 8; i++) e = 1 & e ? 0xedb88320 ^ e >>> 1 : e >>> 1;
        t[r] = e;
      }
      return t;
    }();
  t.exports = function (e, t) {
    return void 0 !== e && e.length ? "string" !== i.getTypeOf(e) ? function (e, t, r) {
      var i = 0 + r;
      e ^= -1;
      for (var a = 0; a < i; a++) e = e >>> 8 ^ n[(e ^ t[a]) & 255];
      return -1 ^ e;
    }(0 | t, e, e.length) : function (e, t, r) {
      var i = 0 + r;
      e ^= -1;
      for (var a = 0; a < i; a++) e = e >>> 8 ^ n[(e ^ t.charCodeAt(a)) & 255];
      return -1 ^ e;
    }(0 | t, e, e.length) : 0;
  };
}
