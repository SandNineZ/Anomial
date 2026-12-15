// Recovered factory; IDs 34054. Original names not inferred.
// Bundle: out/_next/static/chunks/2o-9swuz0jrmp.js
(e, t, r) => {
  "use strict";

  Object.defineProperty(r, "__esModule", {
    value: !0
  }), Object.defineProperty(r, "useUntrackedPathname", {
    enumerable: !0,
    get: function () {
      return u;
    }
  });
  let n = e.r(35356),
    a = e.r(23001),
    l = e.r(91386);
  function u() {
    return !function () {
      if ("u" < typeof window) {
        let e = l.workUnitAsyncStorage.getStore();
        if (!e) return !1;
        switch (e.type) {
          case "prerender":
          case "prerender-client":
          case "prerender-ppr":
          case "validation-client":
            let t = e.fallbackRouteParams;
            return !!t && t.size > 0;
        }
      }
      return !1;
    }() ? (0, n.useContext)(a.PathnameContext) : null;
  }
  ("function" == typeof r.default || "object" == typeof r.default && null !== r.default) && void 0 === r.default.__esModule && (Object.defineProperty(r.default, "__esModule", {
    value: !0
  }), Object.assign(r.default, r), t.exports = r.default);
}
