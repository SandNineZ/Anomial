// Recovered factory; IDs 30235. Original names not inferred.
// Bundle: out/_next/static/chunks/2o-9swuz0jrmp.js
(e, t, r) => {
  "use strict";

  Object.defineProperty(r, "__esModule", {
    value: !0
  }), Object.defineProperty(r, "prefetch", {
    enumerable: !0,
    get: function () {
      return o;
    }
  });
  let n = e.r(83682),
    a = e.r(35040),
    l = e.r(42318),
    u = e.r(36352);
  function o(e, t, r, o, i) {
    let c = (0, n.createPrefetchURL)(e);
    if (null === c) return;
    let s = (0, a.createCacheKey)(c.href, t);
    (0, l.schedulePrefetchTask)(s, r, o, u.PrefetchPriority.Default, i, null);
  }
  ("function" == typeof r.default || "object" == typeof r.default && null !== r.default) && void 0 === r.default.__esModule && (Object.defineProperty(r.default, "__esModule", {
    value: !0
  }), Object.assign(r.default, r), t.exports = r.default);
}
