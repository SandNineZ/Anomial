// Recovered factory; IDs 89873. Original names not inferred.
// Bundle: out/_next/static/chunks/2o-9swuz0jrmp.js
(e, t, r) => {
  "use strict";

  Object.defineProperty(r, "__esModule", {
    value: !0
  }), Object.defineProperty(r, "serverPatchReducer", {
    enumerable: !0,
    get: function () {
      return c;
    }
  });
  let n = e.r(32216),
    a = e.r(27772),
    l = e.r(25126),
    u = e.r(27139),
    o = e.r(2009),
    i = e.r(71421);
  function c(e, t) {
    let r = t.mpa,
      c = new URL(t.url, location.origin),
      s = t.seed,
      f = t.navigateType;
    if (r || null === s) return (0, l.completeHardNavigation)(e, c, f);
    let d = new URL(e.canonicalUrl, location.origin),
      h = e.renderedSearch;
    if (t.previousTree !== e.tree) return (0, o.refreshReducer)(e, {
      type: a.ACTION_REFRESH
    });
    let p = (0, n.createHrefFromUrl)(c),
      y = t.nextUrl,
      _ = a.ScrollBehavior.Default,
      g = (0, i.getCurrentNavigationLock)(),
      v = Date.now();
    return (0, l.navigateToKnownRoute)(v, e, c, p, s, d, h, e.cache, e.tree, t.freshnessPolicy, y, _, f, g, u.segmentCacheMap, null, null, void 0);
  }
  ("function" == typeof r.default || "object" == typeof r.default && null !== r.default) && void 0 === r.default.__esModule && (Object.defineProperty(r.default, "__esModule", {
    value: !0
  }), Object.assign(r.default, r), t.exports = r.default);
}
