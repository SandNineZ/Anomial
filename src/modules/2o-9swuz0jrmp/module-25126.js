// Recovered factory; IDs 25126. Original names not inferred.
// Bundle: out/_next/static/chunks/2o-9swuz0jrmp.js
(e, t, r) => {
  "use strict";

  e.i(5815), Object.defineProperty(r, "__esModule", {
    value: !0
  });
  var n = {
    completeHardNavigation: function () {
      return b;
    },
    completeSoftNavigation: function () {
      return T;
    },
    completeTraverseNavigation: function () {
      return O;
    },
    convertServerPatchToFullTree: function () {
      return A;
    },
    navigate: function () {
      return R;
    },
    navigateToKnownRoute: function () {
      return m;
    }
  };
  for (var a in n) Object.defineProperty(r, a, {
    enumerable: !0,
    get: n[a]
  });
  let l = e.r(54576),
    u = e.r(20034),
    o = e.r(71421),
    i = e.r(32216),
    c = e.r(21217),
    s = e.r(27139),
    f = e.r(48683),
    d = e.r(35040);
  e.r(42318);
  let h = e.r(36352);
  e.r(29679);
  let p = e.r(27772),
    y = e.r(78627),
    _ = e.r(85002),
    g = e.r(62206);
  e.r(32218);
  let v = e.r(25317),
    E = e.r(43298);
  function R(e, t, r, n, a, l, u, o, i, c) {
    var f, h, p, y, _, v, E, R, P, b, T, O, A, C, w, j, N, M, F, I, D, x, U, L, k;
    let H, B, V, X, $, G, K;
    return f = e, h = t, p = r, y = n, _ = a, v = l, E = u, R = o, P = i, b = c, T = s.segmentCacheMap, H = Date.now(), B = h.href, V = (0, d.createCacheKey)(B, E), null !== (X = (0, s.readRouteCacheEntry)(H, V)) && X.status === s.EntryStatus.Fulfilled ? (O = H, A = f, C = h, w = p, j = y, N = E, M = _, F = v, I = R, D = P, x = b, U = X, L = null, k = T, $ = U.tree, G = U.canonicalUrl + C.hash, K = {
      renderedSearch: U.renderedSearch,
      routeTree: $,
      metadataVaryPath: U.metadata.varyPath,
      data: null,
      head: null,
      dynamicStaleAt: (0, g.computeDynamicStaleAt)(O, g.UnknownDynamicStaleTime),
      treeDivergedFromBase: !1
    }, m(O, A, C, G, K, w, j, M, F, I, N, D, x, L, k, null, U, void 0)) : S(H, f, h, p, y, E, _, v, R, P, b, null, T).catch(() => f);
  }
  function m(e, t, r, n, a, l, u, i, c, s, f, d, h, p, y, _, g, v) {
    let E = {
        separateRefreshUrls: null,
        scrollRef: null
      },
      R = r.href === l.href,
      m = (0, o.startPPRNavigation)(e, l, u, i, c, a.routeTree, a.metadataVaryPath, s, a.data, a.head, a.dynamicStaleAt, R, E, y, !1);
    return null !== m ? (s !== o.FreshnessPolicy.Gesture && (0, o.spawnDynamicRequests)(m, r, f, s, E, g, h, p, y, v), T(t, r, f, m.route, m.node, a.renderedSearch, n, h, d, E.scrollRef, _)) : b(t, r, h);
  }
  let P = ["", {}, null, "refetch"];
  async function S(e, t, r, n, a, l, d, p, y, _, g, v, E) {
    let R;
    switch (y) {
      case o.FreshnessPolicy.Default:
      case o.FreshnessPolicy.HistoryTraversal:
      case o.FreshnessPolicy.Gesture:
        R = p;
        break;
      case o.FreshnessPolicy.Hydration:
      case o.FreshnessPolicy.RefreshAll:
      case o.FreshnessPolicy.HMRRefresh:
        R = P;
        break;
      default:
        R = p;
    }
    let S = (0, u.fetchServerResponse)(r, {
        flightRouterState: R,
        nextUrl: l
      }),
      T = await S;
    if ("string" == typeof T) return b(t, new URL(T, location.origin), g);
    let {
        flightData: O,
        canonicalUrl: C,
        renderedSearch: w,
        couldBeIntercepted: j,
        supportsPerSegmentPrefetching: N,
        dynamicStaleTime: M,
        staticStageData: F,
        runtimePrefetchStream: I,
        responseHeaders: D,
        debugInfo: x
      } = T,
      U = A(e, p, O, w, M),
      L = U.metadataVaryPath;
    if (null !== L) {
      if ((0, f.discoverKnownRoute)(e, r.pathname, r.search, l, null, U.routeTree, L, j, (0, i.createHrefFromUrl)(C, !1), N, !1), null !== F) {
        let {
          response: t,
          isResponsePartial: r
        } = F;
        (0, s.resolveStaleAt)(e, t.s).then(n => {
          let a = D.get(c.NEXT_NAV_DEPLOYMENT_ID_HEADER) ?? t.b;
          (0, s.writePrerenderResponseIntoCache)(e, h.FetchStrategy.PPR, t.f, a, t.h, t.r ?? null, n, p, w, r, E);
        }).catch(() => {});
      }
      null !== I && (0, s.processRuntimePrefetchStream)(e, I, p, w).then(t => {
        null !== t && (0, s.writeDynamicRenderResponseIntoCache)(e, h.FetchStrategy.PPRRuntime, t.flightDatas, t.buildId, t.isResponsePartial, t.headVaryParams, t.rootVaryParamsIterable, t.staleAt, t.navigationSeed, null, E);
      }).catch(() => {});
    }
    return null !== T.revealAfter && (await T.revealAfter), m(e, t, r, (0, i.createHrefFromUrl)(C), U, n, a, d, p, y, l, _, g, v, E, x, null, void 0);
  }
  function b(e, t, r) {
    return (0, _.isJavaScriptURLString)(t.href) ? (console.error("Next.js has blocked a javascript: URL as a security precaution."), e) : {
      canonicalUrl: t.origin === location.origin ? (0, i.createHrefFromUrl)(t) : t.href,
      pushRef: {
        pendingPush: "push" === r,
        mpaNavigation: !0,
        preserveCustomHistoryState: !1
      },
      renderedSearch: e.renderedSearch,
      focusAndScrollRef: e.focusAndScrollRef,
      cache: e.cache,
      tree: e.tree,
      nextUrl: e.nextUrl,
      previousNextUrl: e.previousNextUrl,
      debugInfo: null
    };
  }
  function T(e, t, r, n, a, l, u, o, i, c, s) {
    let f,
      d,
      h = (0, y.computeChangedPath)(e.tree, n) || e.nextUrl,
      _ = new URL(e.canonicalUrl, t),
      g = t.pathname === _.pathname && t.search === _.search && t.hash !== _.hash;
    if (i === p.ScrollBehavior.NoScroll) null !== c && (c.current = !1), f = e.focusAndScrollRef.scrollRef, d = !1;else if (g) {
      let t = e.focusAndScrollRef.scrollRef;
      null !== t && (t.current = !1), null !== c && (c.current = !1), f = {
        current: !0
      }, d = !0;
    } else {
      if (f = c, null !== c) {
        let t = e.focusAndScrollRef.scrollRef;
        null !== t && (t.current = !1);
      }
      d = !1;
    }
    return {
      canonicalUrl: u,
      renderedSearch: l,
      pushRef: {
        pendingPush: "push" === o,
        mpaNavigation: !1,
        preserveCustomHistoryState: !1
      },
      focusAndScrollRef: {
        scrollRef: f,
        forceScroll: d,
        onlyHashChange: g,
        hashFragment: i !== p.ScrollBehavior.NoScroll && "" !== t.hash ? decodeURIComponent(t.hash.slice(1)) : e.focusAndScrollRef.hashFragment
      },
      cache: a,
      tree: n,
      nextUrl: h,
      previousNextUrl: r,
      debugInfo: s
    };
  }
  function O(e, t, r, n, a, l) {
    return {
      canonicalUrl: (0, i.createHrefFromUrl)(t),
      renderedSearch: r,
      pushRef: {
        pendingPush: !1,
        mpaNavigation: !1,
        preserveCustomHistoryState: !0
      },
      focusAndScrollRef: e.focusAndScrollRef,
      cache: n,
      tree: a,
      nextUrl: l,
      previousNextUrl: null,
      debugInfo: null
    };
  }
  function A(e, t, r, n, a) {
    let u = t,
      o = null,
      i = null,
      c = !1;
    if (null !== r) for (let {
      segmentPath: e,
      tree: a,
      seedData: s,
      head: f
    } of r) {
      c || (c = function (e, t, r) {
        let n = e;
        for (let e = 0; e + 1 < t.length; e += 2) {
          let r = t[e],
            a = t[e + 1],
            l = n[1][r];
          if (void 0 === l) return a !== E.DEFAULT_SEGMENT_KEY;
          if (C(a, l[0])) return !0;
          n = l;
        }
        return function e(t, r) {
          if (C(t[0], r[0])) return !0;
          let n = t[1],
            a = r[1];
          for (let t in n) {
            let r = n[t],
              l = a[t];
            if (void 0 === l) {
              if (r[0] !== E.DEFAULT_SEGMENT_KEY) return !0;
            } else if ((l[2] ?? null) !== null) ;else if (e(r, l)) return !0;
          }
          return !1;
        }(r, n);
      }(t, e, a));
      let r = function e(t, r, n, a, u, o, i) {
        let c;
        if (i === u.length) return {
          tree: n,
          data: a
        };
        let s = u[i],
          f = t[1],
          d = null !== r ? r[1] : null,
          h = {},
          p = {};
        for (let t in f) {
          let r = f[t],
            l = null !== d ? d[t] ?? null : null;
          if (t === s) {
            let c = e(r, l, n, a, u, o, i + 2);
            h[t] = c.tree, p[t] = c.data;
          } else h[t] = r, p[t] = l;
        }
        if (c = [t[0], h], 2 in t) {
          let e = t[2];
          null != e && (c[2] = [e[0], o]);
        }
        3 in t && (c[3] = t[3]);
        let y = (t[4] ?? 0) & ~l.SubtreePrefetchHints;
        for (let e in h) {
          let t = h[e][4];
          void 0 !== t && (y = (0, l.propagateSubtreeBits)(y, t));
        }
        return 0 !== y && (c[4] = y), {
          tree: c,
          data: [null, p, null, !0, null]
        };
      }(u, o, a, s, e, n, 0);
      u = r.tree, o = r.data, i = f;
    }
    let f = u,
      d = {
        metadataVaryPath: null,
        treeDivergedFromBase: !1
      };
    return {
      routeTree: (0, s.convertRootFlightRouterStateToRouteTree)(f, n, d),
      metadataVaryPath: d.metadataVaryPath,
      data: o,
      renderedSearch: n,
      head: i,
      dynamicStaleAt: (0, g.computeDynamicStaleAt)(e, a),
      treeDivergedFromBase: c
    };
  }
  function C(e, t) {
    return !("string" == typeof e && "string" == typeof t && e.startsWith(E.PAGE_SEGMENT_KEY) && t.startsWith(E.PAGE_SEGMENT_KEY)) && e !== E.DEFAULT_SEGMENT_KEY && !(0, v.matchSegment)(t, e);
  }
  ("function" == typeof r.default || "object" == typeof r.default && null !== r.default) && void 0 === r.default.__esModule && (Object.defineProperty(r.default, "__esModule", {
    value: !0
  }), Object.assign(r.default, r), t.exports = r.default);
}
