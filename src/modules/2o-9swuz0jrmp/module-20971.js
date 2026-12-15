// Recovered factory; IDs 20971. Original names not inferred.
// Bundle: out/_next/static/chunks/2o-9swuz0jrmp.js
(e, t, r) => {
  "use strict";

  Object.defineProperty(r, "__esModule", {
    value: !0
  }), Object.defineProperty(r, "restoreReducer", {
    enumerable: !0,
    get: function () {
      return i;
    }
  });
  let n = e.r(78627),
    a = e.r(71421),
    l = e.r(25126),
    u = e.r(27139),
    o = e.r(62206);
  function i(e, t) {
    let r,
      i,
      c = t.historyState;
    c ? (r = c.tree, i = c.renderedSearch) : (r = e.tree, i = e.renderedSearch);
    let s = new URL(e.canonicalUrl, location.origin),
      f = t.url,
      d = (0, n.extractPathFromFlightRouterState)(r) ?? f.pathname,
      h = Date.now(),
      p = {
        separateRefreshUrls: null,
        scrollRef: null
      },
      y = (0, l.convertServerPatchToFullTree)(h, r, null, i, o.UnknownDynamicStaleTime),
      _ = (0, a.startPPRNavigation)(h, s, e.renderedSearch, e.cache, e.tree, y.routeTree, y.metadataVaryPath, a.FreshnessPolicy.HistoryTraversal, null, null, y.dynamicStaleAt, !1, p, u.segmentCacheMap, !1);
    return null === _ ? (0, l.completeHardNavigation)(e, f, "replace") : ((0, a.spawnDynamicRequests)(_, f, d, a.FreshnessPolicy.HistoryTraversal, p, null, "replace", null, u.segmentCacheMap, void 0), (0, a.resetNavigationLockToPending)(), (0, l.completeTraverseNavigation)(e, f, i, _.node, _.route, d));
  }
  ("function" == typeof r.default || "object" == typeof r.default && null !== r.default) && void 0 === r.default.__esModule && (Object.defineProperty(r.default, "__esModule", {
    value: !0
  }), Object.assign(r.default, r), t.exports = r.default);
}
