// Recovered factory; IDs 23228. Original names not inferred.
// Bundle: out/_next/static/chunks/2o-9swuz0jrmp.js
(e, t, r) => {
  "use strict";

  Object.defineProperty(r, "__esModule", {
    value: !0
  }), Object.defineProperty(r, "createRouterCacheKey", {
    enumerable: !0,
    get: function () {
      return a;
    }
  });
  let n = e.r(43298);
  function a(e, t = !1) {
    return Array.isArray(e) ? `${e[0]}|${e[1]}|${e[2]}` : t && e.startsWith(n.PAGE_SEGMENT_KEY) ? n.PAGE_SEGMENT_KEY : e;
  }
  ("function" == typeof r.default || "object" == typeof r.default && null !== r.default) && void 0 === r.default.__esModule && (Object.defineProperty(r.default, "__esModule", {
    value: !0
  }), Object.assign(r.default, r), t.exports = r.default);
}
