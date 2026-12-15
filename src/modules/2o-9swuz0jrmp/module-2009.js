// Recovered factory; IDs 2009. Original names not inferred.
// Bundle: out/_next/static/chunks/2o-9swuz0jrmp.js
(e, t, r) => {
  "use strict";

  e.i(5815), Object.defineProperty(r, "__esModule", {
    value: !0
  });
  var n = {
    refreshDynamicData: function () {
      return d;
    },
    refreshReducer: function () {
      return f;
    }
  };
  for (var a in n) Object.defineProperty(r, a, {
    enumerable: !0,
    get: n[a]
  });
  let l = e.r(27772),
    u = e.r(25126),
    o = e.r(27139),
    i = e.r(21411),
    c = e.r(71421),
    s = e.r(62206);
  function f(e, t) {
    {
      let t = e.nextUrl,
        r = e.tree;
      (0, o.invalidateSegmentCacheEntries)(t, r);
    }
    return d(e, c.FreshnessPolicy.RefreshAll, void 0);
  }
  function d(e, t, r) {
    (0, s.invalidateBfCache)();
    let n = e.nextUrl,
      a = (0, i.hasInterceptionRouteInCurrentTree)(e.tree) ? e.previousNextUrl || n : null,
      f = e.canonicalUrl,
      d = new URL(f, location.origin),
      h = e.renderedSearch,
      p = e.tree,
      y = l.ScrollBehavior.NoScroll,
      _ = (0, c.getCurrentNavigationLock)(),
      g = Date.now(),
      v = (0, u.convertServerPatchToFullTree)(g, p, null, h, s.UnknownDynamicStaleTime),
      E = e.pushRef.pendingPush ? "push" : "replace";
    return (0, u.navigateToKnownRoute)(g, e, d, f, v, d, h, e.cache, p, t, a, y, E, _, o.segmentCacheMap, null, null, r);
  }
  ("function" == typeof r.default || "object" == typeof r.default && null !== r.default) && void 0 === r.default.__esModule && (Object.defineProperty(r.default, "__esModule", {
    value: !0
  }), Object.assign(r.default, r), t.exports = r.default);
}
