// Recovered factory; IDs 57960. Original names not inferred.
// Bundle: out/_next/static/chunks/2o-9swuz0jrmp.js
(e, t, r) => {
  "use strict";

  Object.defineProperty(r, "__esModule", {
    value: !0
  }), Object.defineProperty(r, "isNavigatingToNewRootLayout", {
    enumerable: !0,
    get: function () {
      return function e(t, r) {
        let a = ((t[4] ?? 0) & n.PrefetchHint.IsRootLayoutOrAbove) != 0,
          l = (r.prefetchHints & n.PrefetchHint.IsRootLayoutOrAbove) != 0;
        if (!a && !l) return !1;
        if (a !== l) return !0;
        let u = t[0],
          o = r.segment;
        if (Array.isArray(u) && Array.isArray(o)) {
          if (u[0] !== o[0] || u[2] !== o[2]) return !0;
        } else if (u !== o) return !0;
        let i = r.slots,
          c = t[1];
        if (null !== i) for (let [t, r] of i) {
          let n = c[t];
          if (void 0 === n || e(n, r)) return !0;
        }
        return !1;
      };
    }
  });
  let n = e.r(54576);
  ("function" == typeof r.default || "object" == typeof r.default && null !== r.default) && void 0 === r.default.__esModule && (Object.defineProperty(r.default, "__esModule", {
    value: !0
  }), Object.assign(r.default, r), t.exports = r.default);
}
