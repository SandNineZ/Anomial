// Recovered factory; IDs 87828. Original names not inferred.
// Bundle: out/_next/static/chunks/0_-bx1iu8rlqz.js
(e, t, n) => {
  "use strict";

  Object.defineProperty(n, "__esModule", {
    value: !0
  }), Object.defineProperty(n, "createInitialRouterState", {
    enumerable: !0,
    get: function () {
      return d;
    }
  });
  let r = e.r(32216),
    l = e.r(78627),
    a = e.r(5679),
    o = e.r(71421),
    i = e.r(27139),
    u = e.r(36352),
    s = e.r(62206),
    c = e.r(20034),
    f = e.r(48683);
  function d({
    navigatedAt: e,
    initialRSCPayload: t,
    initialFlightStreamForCache: n,
    location: p
  }) {
    let {
        c: m,
        f: h,
        q: g,
        i: v,
        S: y,
        s: b,
        l: w,
        h: S,
        r: k,
        p: E,
        d: _
      } = t,
      x = m.join("/"),
      {
        tree: P,
        seedData: N,
        head: C
      } = (0, a.getFlightDataPartsFromPath)(h[0]),
      T = p ? (0, r.createHrefFromUrl)(p) : x,
      O = {
        metadataVaryPath: null,
        treeDivergedFromBase: !1
      },
      z = (0, i.convertRootFlightRouterStateToRouteTree)(P, g, O),
      L = O.metadataVaryPath,
      R = (0, o.createInitialCacheNodeForHydration)(e, z, N, C, (0, s.computeDynamicStaleAt)(e, _ ?? s.UnknownDynamicStaleTime));
    if (null !== p && null !== L) {
      if ((0, f.discoverKnownRoute)(Date.now(), p.pathname, p.search, null, null, z, L, v, T, y, !1), null !== N && void 0 !== b) {
        if (void 0 !== w && null != n) Promise.resolve(w).then(async e => {
          let t = await (0, c.decodeStageUntilBoundary)(n, e, void 0),
            r = Date.now(),
            l = await (0, i.resolveStaleAt)(r, t.s);
          (0, i.writePrerenderResponseIntoCache)(r, u.FetchStrategy.PPR, t.f, void 0, t.h, t.r ?? null, l, P, g, !0, i.segmentCacheMap);
        }).catch(() => {});else {
          let e = Date.now();
          (0, i.resolveStaleAt)(e, b).then(t => {
            (0, i.writePrerenderResponseIntoCache)(e, u.FetchStrategy.PPR, h, void 0, S, k ?? null, t, P, g, !1, i.segmentCacheMap);
          }).catch(() => {}), n?.cancel();
        }
      } else n?.cancel();
      null != E && (0, i.processRuntimePrefetchStream)(Date.now(), E, P, g).then(e => {
        null !== e && (0, i.writeDynamicRenderResponseIntoCache)(Date.now(), u.FetchStrategy.PPRRuntime, e.flightDatas, e.buildId, e.isResponsePartial, e.headVaryParams, e.rootVaryParamsIterable, e.staleAt, e.navigationSeed, null, i.segmentCacheMap);
      }).catch(() => {});
    }
    return {
      tree: R.route,
      cache: R.node,
      pushRef: {
        pendingPush: !1,
        mpaNavigation: !1,
        preserveCustomHistoryState: !0
      },
      focusAndScrollRef: {
        scrollRef: null,
        forceScroll: !1,
        onlyHashChange: !1,
        hashFragment: null
      },
      canonicalUrl: T,
      renderedSearch: g,
      nextUrl: ((0, l.extractPathFromFlightRouterState)(P) || p?.pathname) ?? null,
      previousNextUrl: null,
      debugInfo: null
    };
  }
  ("function" == typeof n.default || "object" == typeof n.default && null !== n.default) && void 0 === n.default.__esModule && (Object.defineProperty(n.default, "__esModule", {
    value: !0
  }), Object.assign(n.default, n), t.exports = n.default);
}
