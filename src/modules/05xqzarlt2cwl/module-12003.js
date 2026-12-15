// Recovered factory; IDs 12003. Original names not inferred.
// Bundle: out/_next/static/chunks/05xqzarlt2cwl.js
(e, t, r) => {
  "use strict";

  function n(e, t) {
    let r = e || 75;
    return t?.qualities?.length ? t.qualities.reduce((e, t) => Math.abs(t - r) < Math.abs(e - r) ? t : e, t.qualities[0]) : r;
  }
  Object.defineProperty(r, "__esModule", {
    value: !0
  }), Object.defineProperty(r, "findClosestQuality", {
    enumerable: !0,
    get: function () {
      return n;
    }
  });
}
