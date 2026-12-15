// Recovered factory; IDs 27139. Original names not inferred.
// Bundle: out/_next/static/chunks/2o-9swuz0jrmp.js
(e, t, r) => {
  "use strict";

  e.i(5815), Object.defineProperty(r, "__esModule", {
    value: !0
  });
  var n = {
    EntryStatus: function () {
      return y.EntryStatus;
    },
    MetadataOnlyRequestTree: function () {
      return w;
    },
    attemptToFulfillDynamicSegmentFromBFCache: function () {
      return en;
    },
    attemptToUpgradeSegmentFromBFCache: function () {
      return ea;
    },
    canNewFetchStrategyProvideMoreContent: function () {
      return eI;
    },
    convertReusedFlightRouterStateToRouteTree: function () {
      return ep;
    },
    convertRootFlightRouterStateToRouteTree: function () {
      return eh;
    },
    convertRouteTreeToFlightRouterState: function () {
      return function e(t) {
        let r = {},
          n = t.slots;
        if (null !== n) for (let [t, a] of n) r[t] = e(a);
        let a = [t.segment, r, null, null];
        return 0 !== t.prefetchHints && (a[4] = t.prefetchHints), a;
      };
    },
    createDetachedSegmentCacheEntry: function () {
      return et;
    },
    createMetadataRouteTree: function () {
      return eu;
    },
    createNonTaskyPrefetchResponseStream: function () {
      return eM;
    },
    deprecated_requestOptimisticRouteCacheEntry: function () {
      return K;
    },
    fetchRouteOnCacheMiss: function () {
      return e_;
    },
    fetchSegmentPrefetchesUsingDynamicRequest: function () {
      return eA;
    },
    fetchSegmentsOnCacheMiss: function () {
      return ev;
    },
    fulfillRouteCacheEntry: function () {
      return eo;
    },
    getCurrentRouteCacheVersion: function () {
      return D;
    },
    getCurrentSegmentCacheVersion: function () {
      return x;
    },
    getStaleTimeMs: function () {
      return C;
    },
    invalidateEntirePrefetchCache: function () {
      return U;
    },
    invalidateRouteCacheEntries: function () {
      return L;
    },
    invalidateSegmentCacheEntries: function () {
      return k;
    },
    markRouteEntryAsDynamicRewrite: function () {
      return ec;
    },
    overwriteRevalidatingSegmentCacheEntry: function () {
      return Q;
    },
    pingInvalidationListeners: function () {
      return H;
    },
    processRuntimePrefetchStream: function () {
      return eU;
    },
    readOrCreateRevalidatingSegmentEntry: function () {
      return W;
    },
    readOrCreateRouteCacheEntry: function () {
      return G;
    },
    readOrCreateSegmentCacheEntry: function () {
      return q;
    },
    readRouteCacheEntry: function () {
      return B;
    },
    readSegmentCacheEntryForNavigation: function () {
      return V;
    },
    resolveStaleAt: function () {
      return eD;
    },
    segmentCacheMap: function () {
      return N;
    },
    stripIsPartialByte: function () {
      return eL;
    },
    upgradeToPendingSegment: function () {
      return er;
    },
    upsertSegmentEntry: function () {
      return Z;
    },
    waitForSegmentCacheEntry: function () {
      return X;
    },
    writeDynamicRenderResponseIntoCache: function () {
      return ew;
    },
    writePrerenderResponseIntoCache: function () {
      return ex;
    },
    writeRouteIntoCache: function () {
      return ei;
    }
  };
  for (var a in n) Object.defineProperty(r, a, {
    enumerable: !0,
    get: n[a]
  });
  let l = e.r(54576),
    u = e.r(382),
    o = e.r(75910),
    i = e.r(20034),
    c = e.r(7666),
    s = e.r(42318),
    f = e.r(17183),
    d = e.r(32216),
    h = e.r(35040),
    p = e.r(43997),
    y = e.r(86070),
    _ = e.r(10286),
    g = e.r(5679),
    v = e.r(14341),
    E = e.r(29679),
    R = e.r(43298),
    m = e.r(36352),
    P = e.r(70036),
    S = e.r(62206),
    b = e.r(48683),
    T = e.r(25126),
    O = e.r(30240),
    A = e.r(21217);
  function C(e) {
    return 1e3 * Math.max(e, 30);
  }
  let w = ["", {}, null, "metadata-only"],
    j = (0, y.createCacheMap)(),
    N = (0, y.createCacheMap)(),
    M = null,
    F = 0,
    I = 0;
  function D() {
    return F;
  }
  function x() {
    return I;
  }
  function U(e, t) {
    F++, I++, (0, E.pingVisibleLinks)(e, t), H(e, t);
  }
  function L(e, t) {
    F++, (0, E.pingVisibleLinks)(e, t), H(e, t);
  }
  function k(e, t) {
    I++, (0, E.pingVisibleLinks)(e, t), H(e, t);
  }
  function H(e, t) {
    if (null !== M) {
      let r = M;
      for (let n of (M = null, r)) (0, s.isPrefetchTaskDirty)(n, e, t) && function (e) {
        let t = e.onInvalidate;
        if (null !== t) {
          e.onInvalidate = null;
          try {
            t();
          } catch (e) {
            "function" == typeof reportError ? reportError(e) : console.error(e);
          }
        }
      }(n);
    }
  }
  function B(e, t) {
    let r = (0, f.getRouteVaryPath)(t.pathname, t.search, t.nextUrl),
      n = (0, y.getFromCacheMap)(e, F, j, r, !1, !1);
    return null !== n ? n : (0, b.matchKnownRoute)(e, t.pathname, t.search);
  }
  function V(e, t, r, n = !1) {
    let a = (0, y.getFromCacheMap)(e, I, t, r, !1, !0);
    return null !== a ? a : (0, y.getFromCacheMap)(e, I, t, r, !1, !1);
  }
  function X(e) {
    let t = e.promise;
    return null === t && (t = e.promise = (0, P.createPromiseWithResolvers)()), t.promise;
  }
  function $() {
    return {
      canonicalUrl: null,
      status: y.EntryStatus.Empty,
      blockedTasks: null,
      tree: null,
      metadata: null,
      couldBeIntercepted: !0,
      supportsPerSegmentPrefetching: !1,
      hasDynamicRewrite: !1,
      renderedSearch: null,
      ref: null,
      size: 0,
      staleAt: 1 / 0,
      version: F
    };
  }
  function G(e, t, r) {
    null !== t.onInvalidate && (null === M ? M = new Set([t]) : M.add(t));
    let n = B(e, r);
    if (null !== n) return n;
    let a = $(),
      l = (0, f.getRouteVaryPath)(r.pathname, r.search, r.nextUrl);
    return (0, y.setInCacheMap)(j, l, a, !1), a;
  }
  function K(e, t, r) {
    let n = t.search;
    if ("" === n) return null;
    let a = new URL(t);
    a.search = "";
    let l = B(e, (0, h.createCacheKey)(a.href, r));
    if (null === l || l.status !== y.EntryStatus.Fulfilled) return null;
    let u = new URL(l.canonicalUrl, t.origin),
      o = "" !== u.search ? u.search : n,
      i = "" !== l.renderedSearch ? l.renderedSearch : n,
      c = new URL(l.canonicalUrl, location.origin);
    c.search = o;
    let s = (0, d.createHrefFromUrl)(c),
      f = Y(l.tree, i),
      p = Y(l.metadata, i);
    return {
      canonicalUrl: s,
      status: y.EntryStatus.Fulfilled,
      blockedTasks: null,
      tree: f,
      metadata: p,
      couldBeIntercepted: l.couldBeIntercepted,
      supportsPerSegmentPrefetching: l.supportsPerSegmentPrefetching,
      hasDynamicRewrite: l.hasDynamicRewrite,
      renderedSearch: i,
      ref: null,
      size: 0,
      staleAt: l.staleAt,
      version: l.version
    };
  }
  function Y(e, t) {
    let r = null,
      n = e.slots;
    if (null !== n) for (let [e, a] of (r = new Map(), n)) r.set(e, Y(a, t));
    return e.isPage ? {
      requestKey: e.requestKey,
      segment: e.segment,
      shellVaryPath: e.shellVaryPath,
      refreshState: e.refreshState,
      varyPath: (0, f.clonePageVaryPathWithNewSearchParams)(e.varyPath, t),
      isPage: !0,
      slots: r,
      prefetchHints: e.prefetchHints
    } : {
      requestKey: e.requestKey,
      segment: e.segment,
      shellVaryPath: e.shellVaryPath,
      refreshState: e.refreshState,
      varyPath: e.varyPath,
      isPage: !1,
      slots: r,
      prefetchHints: e.prefetchHints
    };
  }
  function q(e, t, r, n) {
    let a = (0, y.getFromCacheMap)(e, I, t, n.varyPath, !1, !1);
    return null !== a ? a : z(e, t, r, n);
  }
  function z(e, t, r, n) {
    let a = (0, f.getSegmentVaryPathForRequest)(r, n),
      l = et(e);
    return (0, y.setInCacheMap)(t, a, l, !1), l;
  }
  function W(e, t, r, n) {
    var a;
    let l = (a = n.varyPath, (0, y.getFromCacheMap)(e, I, t, a, !0, !1));
    if (null !== l) return l;
    let u = (0, f.getSegmentVaryPathForRequest)(r, n),
      o = et(e);
    return (0, y.setInCacheMap)(t, u, o, !0), o;
  }
  function Q(e, t, r, n) {
    let a = (0, f.getSegmentVaryPathForRequest)(r, n),
      l = et(e);
    return (0, y.setInCacheMap)(t, a, l, !0), l;
  }
  function J(e, t) {
    var r;
    return t.fetchStrategy !== e.fetchStrategy && (r = e.fetchStrategy, !(r < t.fetchStrategy)) || !e.isPartial && t.isPartial;
  }
  function Z(e, t, r, n, a) {
    if ((0, y.isValueExpired)(e, I, n)) return null;
    let l = (0, y.getFromCacheMap)(e, I, t, r, !1, !1);
    if (null !== l) {
      if (J(l, n)) return null;
      (l.status === y.EntryStatus.Empty || l.status === y.EntryStatus.Pending) && el(l);
    }
    return (0, y.setInCacheMap)(t, r, n, !1), null !== a && ee(e, t, a, n), n;
  }
  function ee(e, t, r, n) {
    for (let a = 0; a < 32; a++) {
      let a = (0, y.getFromCacheMap)(e, I, t, r, !1, !1);
      if (null === a || a === n || a.status !== y.EntryStatus.Fulfilled && a.status !== y.EntryStatus.Rejected || J(a, n)) return;
      el(a), (0, y.deleteFromCacheMap)(a);
    }
  }
  function et(e) {
    return {
      status: y.EntryStatus.Empty,
      blockedTasks: null,
      fetchStrategy: m.FetchStrategy.PPR,
      rsc: null,
      isPartial: !0,
      isUpgradeableISRFallback: !1,
      promise: null,
      ref: null,
      size: 0,
      staleAt: e + 3e4,
      version: 0
    };
  }
  function er(e, t) {
    return e.status = y.EntryStatus.Pending, e.fetchStrategy = t, t === m.FetchStrategy.Full && (e.isPartial = !1), e.version = I, e;
  }
  function en(e, t, r) {
    let n = r.varyPath,
      a = (0, S.readFromBFCache)(n);
    if (null !== a) {
      let r = a.navigatedAt + v.STATIC_STALETIME_MS;
      return e > r ? null : es(er(t, m.FetchStrategy.Full), a.rsc, r, !1, !1, m.FetchStrategy.Full);
    }
    return null;
  }
  function ea(e, t, r) {
    let n = r.varyPath,
      a = (0, S.readFromBFCache)(n);
    if (null !== a) {
      let n = a.navigatedAt + v.STATIC_STALETIME_MS;
      if (e > n) return null;
      let l = es(er(et(e), m.FetchStrategy.Full), a.rsc, n, !1, !1, m.FetchStrategy.Full),
        u = Z(e, t, (0, f.getSegmentVaryPathForRequest)(m.FetchStrategy.Full, r), l, r.varyPath);
      if (null !== u && u.status === y.EntryStatus.Fulfilled) return u;
    }
    return null;
  }
  function el(e) {
    let t = e.blockedTasks;
    if (null !== t) {
      for (let e of t) (0, s.pingPrefetchTask)(e);
      e.blockedTasks = null;
    }
  }
  function eu(e) {
    return {
      requestKey: _.HEAD_REQUEST_KEY,
      segment: _.HEAD_REQUEST_KEY,
      shellVaryPath: (0, f.getShellSegmentVaryPath)(e),
      refreshState: null,
      varyPath: e,
      isPage: !0,
      slots: null,
      prefetchHints: 0
    };
  }
  function eo(e, t, r, n, a, u, o) {
    let i = (0, f.getRenderedSearchFromVaryPath)(n) ?? "";
    return t.status = y.EntryStatus.Fulfilled, t.tree = r, t.metadata = eu(n), r.prefetchHints & l.PrefetchHint.InliningHintsStale ? t.staleAt = -1 : t.staleAt = e + v.STATIC_STALETIME_MS, t.couldBeIntercepted = a, t.canonicalUrl = u, t.renderedSearch = i, t.supportsPerSegmentPrefetching = o, t.hasDynamicRewrite = !1, el(t), t;
  }
  function ei(e, t, r, n, a, l, u, o, i) {
    let c = eo(e, $(), a, l, u, o, i),
      s = (0, f.getFulfilledRouteVaryPath)(t, r, n, u);
    return (0, y.setInCacheMap)(j, s, c, !1), c;
  }
  function ec(e) {
    e.hasDynamicRewrite = !0;
  }
  function es(e, t, r, n, a, l) {
    return e.status = y.EntryStatus.Fulfilled, e.rsc = t, e.staleAt = r, e.isPartial = n, e.isUpgradeableISRFallback = a, e.fetchStrategy = l, null !== e.promise && (e.promise.resolve(e), e.promise = null), el(e), e;
  }
  function ef(e, t) {
    e.status = y.EntryStatus.Rejected, e.staleAt = t, el(e);
  }
  function ed(e, t) {
    e.status = y.EntryStatus.Rejected, e.staleAt = t, null !== e.promise && (e.promise.resolve(null), e.promise = null), el(e);
  }
  function eh(e, t, r) {
    return ey(e, _.ROOT_SEGMENT_REQUEST_KEY, null, t, r);
  }
  function ep(e, t, r, n, a) {
    let l = e.isPage ? (0, f.getPartialPageVaryPath)(e.varyPath) : (0, f.getPartialLayoutVaryPath)(e.varyPath),
      u = r[0],
      o = e.requestKey,
      i = (0, _.createSegmentRequestKeyPart)(u);
    return ey(r, (0, _.appendSegmentRequestKeyPart)(o, t, i), l, n, a);
  }
  function ey(e, t, r, n, a) {
    let u,
      o,
      i,
      c,
      s = e[0],
      d = ((e[4] ?? 0) & l.PrefetchHint.IsRootLayoutOrAbove) != 0,
      h = e[2] ?? null,
      p = null !== h ? {
        canonicalUrl: h[0],
        renderedSearch: h[1]
      } : null,
      y = null !== p ? p.renderedSearch : n;
    if (Array.isArray(s)) {
      i = !1;
      let e = s[1],
        n = s[0];
      o = (0, f.appendLayoutVaryPath)(r, e, n, d), c = (0, f.finalizeLayoutVaryPath)(t, o), u = s;
    } else o = r, t.endsWith(R.PAGE_SEGMENT_KEY) ? (i = !0, u = R.PAGE_SEGMENT_KEY, c = (0, f.finalizePageVaryPath)(t, y, o), null === a.metadataVaryPath && (a.metadataVaryPath = (0, f.finalizeMetadataVaryPath)(t, y, o))) : (i = !1, u = s, c = (0, f.finalizeLayoutVaryPath)(t, o));
    let g = null,
      v = e[1];
    for (let e in v) {
      let r = v[e],
        n = r[0],
        l = (0, _.createSegmentRequestKeyPart)(n),
        u = ey(r, (0, _.appendSegmentRequestKeyPart)(t, e, l), o, y, a);
      null === g && (g = new Map()), g.set(e, u);
    }
    return {
      requestKey: t,
      segment: u,
      shellVaryPath: (0, f.getShellSegmentVaryPath)(c),
      refreshState: p,
      varyPath: c,
      isPage: i,
      slots: g,
      prefetchHints: e[4] ?? 0
    };
  }
  async function e_(e, t, r) {
    let n = t.pathname,
      a = t.search,
      u = t.nextUrl,
      s = "/_tree",
      g = {
        [o.RSC_HEADER]: "1",
        [o.NEXT_ROUTER_PREFETCH_HEADER]: "1",
        [o.NEXT_ROUTER_SEGMENT_PREFETCH_HEADER]: s
      };
    null !== u && (g[o.NEXT_URL] = u);
    try {
      let t,
        r,
        v = new URL(n + a, location.origin);
      {
        let n = await (0, c.fetch)(v, {
          method: "HEAD"
        });
        if (n.status < 200 || n.status >= 400) return ef(e, Date.now() + 1e4), null;
        r = n.redirected ? new URL(n.url) : v, t = await eN(eF(r, s), g);
      }
      if (!t || !t.ok || !t.body) return ef(e, Date.now() + 1e4), null;
      let E = (0, d.createHrefFromUrl)(r),
        m = t.headers.get("vary"),
        S = null !== m && m.includes(o.NEXT_URL),
        T = (0, P.createPromiseWithResolvers)(),
        C = "2" === t.headers.get(o.NEXT_DID_POSTPONE_HEADER) || !0;
      {
        let r,
          o,
          {
            stream: c,
            size: s
          } = await eM(t.body);
        T.resolve(), (0, y.setSizeInCacheMap)(e, s);
        let d = await (0, i.createFromNextReadableStream)(c, g, {
          allowPartialStream: !0
        });
        if ((t.headers.get(A.NEXT_NAV_DEPLOYMENT_ID_HEADER) ?? d.buildId) !== (0, O.getNavigationBuildId)()) return ef(e, Date.now() + 1e4), null;
        let v = (0, p.getRenderedPathname)(t),
          m = (0, p.getRenderedSearch)(t),
          P = {
            metadataVaryPath: null,
            treeDivergedFromBase: !1
          },
          w = (r = (0, h.splitPathnameIntoParts)(v), o = _.ROOT_SEGMENT_REQUEST_KEY, function e(t, r, n, a, u, o, i, c) {
            let s,
              d,
              h = null,
              y = t.slots;
            if (null !== y) for (let t in s = !1, d = (0, f.finalizeLayoutVaryPath)(a, n), h = new Map(), y) {
              let r,
                s,
                d,
                g = y[t],
                v = g.name,
                E = g.param;
              if (null !== E) {
                let e = (0, p.parseDynamicParamFromURLPart)(E.type, u, o),
                  t = null !== E.key ? E.key : (0, p.getCacheKeyForDynamicParam)(e, "");
                d = (0, f.appendLayoutVaryPath)(n, t, v, (g.prefetchHints & l.PrefetchHint.IsRootLayoutOrAbove) != 0), s = [v, t, E.type, E.siblings], r = !0;
              } else d = n, s = v, r = (0, p.doesStaticSegmentAppearInURL)(v);
              let R = r ? o + 1 : o,
                m = (0, _.createSegmentRequestKeyPart)(s),
                P = (0, _.appendSegmentRequestKeyPart)(a, t, m);
              h.set(t, e(g, s, d, P, u, R, i, c));
            } else a.endsWith(R.PAGE_SEGMENT_KEY) ? (s = !0, d = (0, f.finalizePageVaryPath)(a, i, n), null === c.metadataVaryPath && (c.metadataVaryPath = (0, f.finalizeMetadataVaryPath)(a, i, n))) : (s = !1, d = (0, f.finalizeLayoutVaryPath)(a, n));
            return {
              requestKey: a,
              segment: r,
              shellVaryPath: (0, f.getShellSegmentVaryPath)(d),
              refreshState: null,
              varyPath: d,
              isPage: s,
              slots: h,
              prefetchHints: t.prefetchHints
            };
          }(d.tree, o, null, _.ROOT_SEGMENT_REQUEST_KEY, r, 0, m, P)),
          j = P.metadataVaryPath;
        if (null === j) return ef(e, Date.now() + 1e4), null;
        (0, b.discoverKnownRoute)(Date.now(), n, a, u, e, w, j, S, E, C, !1);
      }
      if (!S) {
        let t = (0, f.getFulfilledRouteVaryPath)(n, a, u, S);
        (0, y.setInCacheMap)(j, t, e, !1);
      }
      return {
        value: null,
        closed: T.promise
      };
    } catch (t) {
      return ef(e, Date.now() + 1e4), null;
    }
  }
  function eg(e, t) {
    let r = e;
    for (; null !== r;) null !== r.entry && r.entry.status === y.EntryStatus.Pending && ed(r.entry, t), r = r.parent;
  }
  async function ev(e, t, r, n, a, l, u) {
    let o;
    try {
      o = await eE(t, r, n);
    } catch (e) {
      return eg(a, Date.now() + 1e4), null;
    }
    if (null === o) return eg(a, Date.now() + 1e4), null;
    let {
        serverResponse: i,
        shellResponse: c,
        responseSize: s,
        closed: f
      } = o,
      d = Date.now();
    return eR(e.segmentCacheMap, i, c, s, a, l, d, u), i.isUpgradeableISRFallback && e.fallbackRetryStatus === y.EntryStatus.Empty && !e.isCanceled && (e.fallbackRetryStatus = y.EntryStatus.Pending, eO(e, t, r, n, a, l, u)), {
      value: null,
      closed: f
    };
  }
  async function eE(e, t, r) {
    let n,
      a = new URL(e.canonicalUrl, location.origin),
      l = t.nextUrl,
      u = r.requestKey,
      c = u === _.ROOT_SEGMENT_REQUEST_KEY ? "/_index" : u,
      s = {
        [o.RSC_HEADER]: "1",
        [o.NEXT_ROUTER_PREFETCH_HEADER]: "1",
        [o.NEXT_ROUTER_SEGMENT_PREFETCH_HEADER]: c
      };
    null !== l && (s[o.NEXT_URL] = l);
    let f = eF(a, c),
      d = await eN(f, s);
    if (!d || !d.ok || "2" !== d.headers.get(o.NEXT_DID_POSTPONE_HEADER) && 0 || !d.body) return null;
    let h = (0, P.createPromiseWithResolvers)(),
      {
        stream: p,
        size: y,
        buffer: g
      } = await eM(d.body);
    h.resolve();
    let v = await (0, i.createFromNextReadableStream)(p, s, {
      allowPartialStream: !0
    });
    if (0 === v.data.length || (d.headers.get(A.NEXT_NAV_DEPLOYMENT_ID_HEADER) ?? v.buildId) !== (0, O.getNavigationBuildId)()) return null;
    let E = eS(v.a, 0);
    if (null === E) n = v;else if (0 === E) n = null;else try {
      n = await (0, i.decodeBufferedStage)(g.subarray(0, E), s);
    } catch {
      n = null;
    }
    return {
      serverResponse: v,
      responseSize: y,
      shellResponse: n,
      closed: h.promise
    };
  }
  function eR(e, t, r, n, a, l, u, o) {
    o === m.FetchStrategy.StaticShell ? (r !== t && em(e, t, n, eP(a), l, u, m.FetchStrategy.PPR, m.FetchStrategy.PPR), null === r ? eg(a, u + 1e4) : em(e, r, n, a, l, u, m.FetchStrategy.StaticShell, r === t ? m.FetchStrategy.PPR : m.FetchStrategy.StaticShell)) : (em(e, t, n, a, l, u, m.FetchStrategy.PPR, m.FetchStrategy.PPR), null !== r && r !== t && em(e, r, n, eP(a), l, u, m.FetchStrategy.StaticShell, m.FetchStrategy.StaticShell));
  }
  function em(e, t, r, n, a, l, o, i) {
    let c = r / a,
      s = n;
    for (; null !== s;) null !== s.entry && (0, y.setSizeInCacheMap)(s.entry, c), s = s.parent;
    let d = t.data,
      h = t.isUpgradeableISRFallback,
      p = eS(t.needsRuntimeRequest, !1),
      _ = n,
      g = 0;
    for (; null !== _ && g < d.length;) {
      var v;
      let r = d[g];
      if (null === r || null === _.tree) {
        null !== _.entry && _.entry.status === y.EntryStatus.Pending && ed(_.entry, l + 1e4), _ = _.parent, g++;
        continue;
      }
      let n = eb(l, r.staleTime),
        a = (0, u.readVaryParams)(r.varyParams, t.rootVaryParams),
        c = ((v = r.isPartial).then(eT, eT), "fulfilled" !== v.status),
        s = p && c ? o : i === m.FetchStrategy.StaticShell ? m.FetchStrategy.RuntimeShell : m.FetchStrategy.PPRRuntime,
        E = null !== a ? (0, f.getFulfilledSegmentVaryPath)(_.tree.varyPath, a) : (0, f.getSegmentVaryPathForRequest)(i, _.tree),
        R = _.entry;
      if (null !== R && R.status === y.EntryStatus.Pending) Z(l, e, E, es(R, r.rsc, n, c, h, s), _.tree.varyPath);else {
        let t = es(er(et(l), o), r.rsc, n, c, h, s);
        Z(l, e, E, t, _.tree.varyPath);
      }
      _ = _.parent, g++;
    }
    null !== _ && eg(_, l + 1e4);
  }
  function eP(e) {
    let t = {
        tree: e.tree,
        entry: null,
        parent: null
      },
      r = t,
      n = e.parent;
    for (; null !== n;) {
      let e = {
        tree: n.tree,
        entry: null,
        parent: null
      };
      r.parent = e, r = e, n = n.parent;
    }
    return t;
  }
  function eS(e, t) {
    return (e.then(eT, eT), "fulfilled" === e.status && void 0 !== e.value) ? e.value : t;
  }
  function eb(e, t) {
    let r;
    if (void 0 === t) return e + v.STATIC_STALETIME_MS;
    let n = t[Symbol.asyncIterator]();
    for (;;) {
      let e = n.next();
      if (e.then(eT, eT), "fulfilled" !== e.status || void 0 === e.value || e.value.done) break;
      r = e.value.value;
    }
    return void 0 === r || isNaN(r) ? e + v.STATIC_STALETIME_MS : e + C(r);
  }
  let eT = () => {};
  async function eO(e, t, r, n, a, l, u) {
    for (let o = 0; o < 3; o++) {
      let o;
      if (await new Promise(e => setTimeout(e, 2e3)), e.isCanceled) break;
      try {
        o = await eE(t, r, n);
      } catch {
        break;
      }
      if (e.isCanceled) break;
      if (null === o || o.serverResponse.isUpgradeableISRFallback) continue;
      let {
          serverResponse: i,
          shellResponse: c,
          responseSize: f
        } = o,
        d = Date.now();
      eR(e.segmentCacheMap, i, c, f, a, l, d, u), e.fallbackRetryStatus = y.EntryStatus.Fulfilled, (0, s.pingPrefetchTask)(e);
      return;
    }
    e.fallbackRetryStatus = y.EntryStatus.Rejected;
  }
  async function eA(e, t, r, n, a) {
    let l = e.key,
      c = new URL(t.canonicalUrl, location.origin),
      s = l.nextUrl;
    1 === a.size && a.has(t.metadata.requestKey) && (n = w);
    let f = {
      [o.RSC_HEADER]: "1",
      [o.NEXT_ROUTER_STATE_TREE_HEADER]: (0, g.prepareFlightRouterStateForRequest)(n)
    };
    switch (null !== s && (f[o.NEXT_URL] = s), r) {
      case m.FetchStrategy.Full:
        break;
      case m.FetchStrategy.PPRRuntime:
        f[o.NEXT_ROUTER_PREFETCH_HEADER] = "2";
        break;
      case m.FetchStrategy.RuntimeShell:
        f[o.NEXT_ROUTER_PREFETCH_HEADER] = "3";
        break;
      case m.FetchStrategy.LoadingBoundary:
        f[o.NEXT_ROUTER_PREFETCH_HEADER] = "1";
    }
    try {
      let o,
        s,
        v = await eN(c, f);
      if (!v || !v.ok || !v.body) return eC(a, Date.now() + 1e4), null;
      let E = (0, p.getRenderedSearch)(v);
      if (E !== t.renderedSearch) return eC(a, Date.now() + 1e4), null;
      let R = (0, P.createPromiseWithResolvers)(),
        b = null,
        O = null;
      if (r === m.FetchStrategy.Full) {
        var d, h, _;
        let e, t;
        d = v.body, h = R.resolve, _ = function (e) {
          if (null === b) return;
          let t = e / b.length;
          for (let e of b) (0, y.setSizeInCacheMap)(e, t);
        }, e = 0, t = d.getReader(), o = new ReadableStream({
          async pull(r) {
            for (;;) {
              let {
                done: n,
                value: a
              } = await t.read();
              if (!n) {
                r.enqueue(a), _(e += a.byteLength);
                continue;
              }
              r.close(), h();
              return;
            }
          }
        });
      } else {
        let {
          stream: e,
          size: t
        } = await eM(v.body);
        R.resolve(), o = e, O = t;
      }
      let [C, j] = await Promise.all([(0, i.createFromNextReadableStream)(o, f, {
          allowPartialStream: !0
        }), v.cacheData]),
        N = Date.now(),
        M = await eD(N, C.s, v),
        F = v.headers.get(A.NEXT_NAV_DEPLOYMENT_ID_HEADER) ?? C.b,
        I = M;
      if (null === j) s = C;else {
        let t = await (0, i.resolveShellStageData)(j, C, f);
        if (null === t) s = C;else {
          let a = eb(N, t.s);
          r === m.FetchStrategy.RuntimeShell ? (s = t, I = a, ex(N, m.FetchStrategy.PPR, C.f, F, C.h, C.r ?? null, M, n, E, j.isResponsePartial, e.segmentCacheMap)) : (s = C, ex(N, m.FetchStrategy.RuntimeShell, t.f, F, t.h, t.r ?? null, a, n, E, !0, e.segmentCacheMap));
        }
      }
      let D = s.r ?? null,
        x = (0, u.readVaryParams)(s.h, D),
        U = r === m.FetchStrategy.RuntimeShell || r === m.FetchStrategy.PPRRuntime && (j?.isResponsePartial ?? !1),
        k = (0, g.normalizeFlightData)(s.f);
      if ("string" == typeof k) return eC(a, Date.now() + 1e4), null;
      let H = (0, T.convertServerPatchToFullTree)(N, n, k, E, S.UnknownDynamicStaleTime);
      if (H.treeDivergedFromBase && n !== w) return ec(t), L(l.nextUrl, e.treeAtTimeOfPrefetch), eC(a, -1), null;
      if (b = ew(N, r, k, F, U, x, D, I, H, a, e.segmentCacheMap), null !== O && null !== b && b.length > 0) {
        let e = O / b.length;
        for (let t of b) (0, y.setSizeInCacheMap)(t, e);
      }
      return {
        value: null,
        closed: R.promise
      };
    } catch (e) {
      return eC(a, Date.now() + 1e4), null;
    }
  }
  function eC(e, t) {
    let r = [];
    for (let n of e.values()) n.status === y.EntryStatus.Pending ? ed(n, t) : n.status === y.EntryStatus.Fulfilled && r.push(n);
    return r;
  }
  function ew(e, t, r, n, a, l, o, i, c, s, f) {
    if (n && n !== (0, O.getNavigationBuildId)()) return null !== s && eC(s, e + 1e4), null;
    let d = c.routeTree,
      h = null !== c.metadataVaryPath ? eu(c.metadataVaryPath) : null;
    for (let n of r) {
      let r = n.seedData;
      if (null !== r) {
        let l = n.segmentPath,
          c = d;
        for (let t = 0; t < l.length; t += 2) {
          let r = l[t],
            n = c?.slots?.get(r);
          if (void 0 === n) return null !== s && eC(s, e + 1e4), null;
          c = n;
        }
        !function e(t, r, n, a, l, o, i, c, s) {
          let f = o[0];
          ej(t, r, n, f, null === f || i, l, (0, u.readVaryParams)(o[4], c), a, s);
          let d = a.slots;
          if (null !== d) {
            let a = o[1];
            for (let [u, o] of d) {
              let f = a[u];
              null != f && e(t, r, n, o, l, f, i, c, s);
            }
          }
        }(e, f, t, c, i, r, a, o, s);
      }
      let c = n.head;
      null !== c && null !== h && ej(e, f, t, c, n.isHeadPartial, i, l, h, s);
    }
    return null !== s ? eC(s, e + 1e4) : null;
  }
  function ej(e, t, r, n, a, l, u, o, i) {
    let c = null;
    r === m.FetchStrategy.RuntimeShell ? c = o.shellVaryPath : r !== m.FetchStrategy.Full && null !== u && (c = (0, f.getFulfilledSegmentVaryPath)(o.varyPath, u));
    let s = null !== i ? i.get(o.requestKey) : void 0;
    if (void 0 !== s) {
      let u = es(s, n, l, a, !1, r),
        i = null !== c ? c : r !== m.FetchStrategy.Full ? (0, f.getSegmentVaryPathForRequest)(r, o) : null;
      null !== i && ((0, y.setInCacheMap)(t, i, u, !1), ee(e, t, o.varyPath, u));
    } else {
      let u = (0, y.getFromCacheMap)(e, I, t, o.varyPath, !1, !1);
      if (null === u && (u = z(e, t, r, o)), u.status === y.EntryStatus.Empty) {
        let i = es(er(u, r), n, l, a, !1, r);
        null !== c && ((0, y.setInCacheMap)(t, c, i, !1), ee(e, t, o.varyPath, i));
      } else {
        let u = es(er(et(e), r), n, l, a, !1, r);
        Z(e, t, null !== c ? c : (0, f.getSegmentVaryPathForRequest)(r, o), u, o.varyPath);
      }
    }
  }
  async function eN(e, t) {
    let r = await (0, i.createFetch)(e, t, "low", !1);
    return r.ok ? r : null;
  }
  async function eM(e, t) {
    let r,
      n = e.getReader(),
      a = [],
      l = 0;
    for (;;) {
      let {
        done: e,
        value: r
      } = await n.read();
      if (e) break;
      if (void 0 !== t && l + r.byteLength >= t) {
        let e = t - l;
        e > 0 && (a.push(r.byteLength > e ? r.subarray(0, e) : r), l += e), n.cancel();
        break;
      }
      a.push(r), l += r.byteLength;
    }
    if (1 === a.length) r = a[0];else if (a.length > 1) {
      r = new Uint8Array(l);
      let e = 0;
      for (let t of a) r.set(t, e), e += t.byteLength;
    } else r = new Uint8Array(0);
    return {
      stream: new ReadableStream({
        start(e) {
          e.enqueue(r), e.close();
        }
      }),
      size: l,
      buffer: r
    };
  }
  function eF(e, t) {
    {
      let r = new URL(e),
        n = r.pathname.endsWith("/") ? r.pathname.slice(0, -1) : r.pathname,
        a = (0, _.convertSegmentPathToStaticExportFilename)(t);
      return r.pathname = `${n}/${a}`, r;
    }
  }
  function eI(e, t) {
    return e < t;
  }
  async function eD(e, t, r) {
    if (void 0 !== t) {
      let r;
      for await (let e of t) r = e;
      if (void 0 !== r) return e + (isNaN(r) ? v.STATIC_STALETIME_MS : C(r));
    }
    if (void 0 !== r) {
      let t;
      return e + (isNaN(t = parseInt(r.headers.get(o.NEXT_ROUTER_STALE_TIME_HEADER) ?? "", 10)) ? v.STATIC_STALETIME_MS : C(t));
    }
    return e + v.STATIC_STALETIME_MS;
  }
  function ex(e, t, r, n, a, l, o, i, c, s, f) {
    let d = (0, u.readVaryParams)(a, l),
      h = (0, g.normalizeFlightData)(r);
    if ("string" == typeof h) return;
    let p = (0, T.convertServerPatchToFullTree)(e, i, h, c, S.UnknownDynamicStaleTime);
    ew(e, t, h, n, s, d, l, o, p, null, f);
  }
  async function eU(e, t, r, n) {
    let {
        stream: a,
        isPartial: l
      } = await eL(t),
      o = await (0, i.createFromNextReadableStream)(a, void 0, {
        allowPartialStream: !0
      }),
      c = o.r ?? null,
      s = (0, u.readVaryParams)(o.h, c),
      f = await eD(e, o.s),
      d = (0, g.normalizeFlightData)(o.f);
    if ("string" == typeof d) return null;
    let h = (0, T.convertServerPatchToFullTree)(e, r, d, n, S.UnknownDynamicStaleTime);
    return {
      flightDatas: d,
      navigationSeed: h,
      buildId: o.b,
      isResponsePartial: l,
      headVaryParams: s,
      rootVaryParamsIterable: c,
      staleAt: f
    };
  }
  async function eL(e) {
    let t = e.getReader(),
      {
        done: r,
        value: n
      } = await t.read();
    if (r || !n || 0 === n.byteLength) return {
      stream: new ReadableStream({
        start: e => e.close()
      }),
      isPartial: !1
    };
    let a = n[0],
      l = 35 === a || 126 === a,
      u = l ? n.byteLength > 1 ? n.subarray(1) : null : n;
    return {
      isPartial: !!l && 126 === a,
      stream: new ReadableStream({
        start(e) {
          u && e.enqueue(u);
        },
        async pull(e) {
          let r = await t.read();
          r.done ? e.close() : e.enqueue(r.value);
        }
      })
    };
  }
  ("function" == typeof r.default || "object" == typeof r.default && null !== r.default) && void 0 === r.default.__esModule && (Object.defineProperty(r.default, "__esModule", {
    value: !0
  }), Object.assign(r.default, r), t.exports = r.default);
}
