// Recovered factory; IDs 71421. Original names not inferred.
// Bundle: out/_next/static/chunks/2o-9swuz0jrmp.js
(e, t, r) => {
  "use strict";

  e.i(5815), Object.defineProperty(r, "__esModule", {
    value: !0
  });
  var n,
    a = {
      FreshnessPolicy: function () {
        return S;
      },
      beginLockedNavigation: function () {
        return G;
      },
      createInitialCacheNodeForHydration: function () {
        return T;
      },
      getCurrentNavigationLock: function () {
        return $;
      },
      isDeferredRsc: function () {
        return V;
      },
      resetNavigationLockToPending: function () {
        return K;
      },
      spawnDynamicRequests: function () {
        return U;
      },
      startPPRNavigation: function () {
        return O;
      }
    };
  for (var l in a) Object.defineProperty(r, l, {
    enumerable: !0,
    get: a[l]
  });
  let u = e.r(54576),
    o = e.r(43298),
    i = e.r(25317),
    c = e.r(32216),
    s = e.r(20034),
    f = e.r(14737),
    d = e.r(27772),
    h = e.r(57960),
    p = e.r(97232),
    y = e.r(25126),
    _ = e.r(27139),
    g = e.r(36352),
    v = e.r(48683),
    E = e.r(21217),
    R = e.r(43997),
    m = e.r(17183),
    P = e.r(62206);
  var S = ((n = {})[n.Default = 0] = "Default", n[n.Hydration = 1] = "Hydration", n[n.HistoryTraversal = 2] = "HistoryTraversal", n[n.RefreshAll = 3] = "RefreshAll", n[n.HMRRefresh = 4] = "HMRRefresh", n[n.Gesture = 5] = "Gesture", n);
  let b = () => {};
  function T(e, t, r, n, a) {
    return C(e, t, null, 1, r, n, a, !1, {
      separateRefreshUrls: null,
      scrollRef: null
    }, _.segmentCacheMap, !1);
  }
  function O(e, t, r, n, a, l, s, f, d, p, y, g, v, E, R) {
    let m = {
      canonicalUrl: (0, c.createHrefFromUrl)(t),
      renderedSearch: r
    };
    return function e(t, r, n, a, l, c, s, f, d, p, y, g, v, E, R, m, P) {
      var S, b, T, O, j;
      let I,
        x,
        U,
        L,
        k = a[0],
        H = w(l),
        B = (S = H, b = k, (0, i.matchSegment)(S, b) ? 0 : "string" == typeof S && "string" == typeof b && S.startsWith(o.PAGE_SEGMENT_KEY) && b.startsWith(o.PAGE_SEGMENT_KEY) ? 2 : 1);
      if (1 === B) return (l.prefetchHints & u.PrefetchHint.IsRootLayoutOrAbove) != 0 && (0, h.isNavigatingToNewRootLayout)(a, l) || H === o.NOT_FOUND_SEGMENT_KEY ? null : C(t, l, c, s, f, d, p, g, R, m, P);
      let V = l.slots,
        X = a[1],
        $ = null !== f ? f[1] : null,
        G = !1;
      switch (s) {
        case 0:
        case 2:
        case 1:
        case 5:
          G = !1;
          break;
        case 3:
        case 4:
          G = !0;
      }
      let K = null === V;
      if (void 0 === n || G || K && y || 2 === B) {
        let e = M(t, l, null !== f ? f[0] : null, c, d, s, p, void 0 !== n ? n.bfcacheId : D(s), m, P);
        U = e.cacheNode, L = e.needsDynamicRequest, K && 2 === B ? A(s, U, R) : void 0 !== n && (U.scrollRef = n.scrollRef);
      } else {
        T = !1, U = F((O = n).rsc, T ? null : O.prefetchRsc, O.head, T ? null : O.prefetchHead, O.bfcacheId, O.scrollRef), L = !1;
      }
      let Y = l.refreshState,
        q = null != Y ? Y : E;
      L && null !== q && (j = R, I = q.canonicalUrl, null === (x = j.separateRefreshUrls) ? j.separateRefreshUrls = new Set([I]) : x.add(I));
      let z = {},
        W = null,
        Q = !1,
        J = {},
        Z = null;
      if (null !== V) {
        let a = void 0 !== n ? n.slots : null;
        for (let [n, u] of (U.slots = Z = {}, W = new Map(), V)) {
          let i = X[n];
          if (void 0 === i) return null;
          let f = null !== $ ? $[n] : null,
            h = i[0],
            E = w(u),
            S = d;
          2 !== s && E === o.DEFAULT_SEGMENT_KEY && h !== o.DEFAULT_SEGMENT_KEY && (E = w(u = function (e, t, r, n) {
            let a,
              l,
              u = n[2];
            null != u ? (a = u[0], l = u[1]) : (a = r.canonicalUrl, l = r.renderedSearch);
            let o = (0, _.convertReusedFlightRouterStateToRouteTree)(e, t, n, l, {
              metadataVaryPath: null,
              treeDivergedFromBase: !1
            });
            return o.refreshState = {
              canonicalUrl: a,
              renderedSearch: l
            }, o;
          }(l, n, v, i)), f = null, S = null);
          let b = e(t, r, null !== a ? a[n] : void 0, i, u, c, s, f ?? null, S, p, y, g || L, v, q, R, m, P);
          if (null === b) return null;
          W.set(n, b), Z[n] = b.node;
          let T = b.route;
          z[n] = T;
          let O = b.dynamicRequestTree;
          null !== O ? (Q = !0, J[n] = O) : J[n] = T;
        }
      }
      let ee = [w(l), z, null !== q ? [q.canonicalUrl, q.renderedSearch] : null, null, l.prefetchHints];
      return {
        status: +!L,
        route: ee,
        node: U,
        dynamicRequestTree: N(ee, J, L, Q, g),
        refreshState: q,
        children: W
      };
    }(e, t, null !== n ? n : void 0, a, l, s, f, d, p, y, g, !1, m, null, v, E, R);
  }
  function A(e, t, r) {
    switch (e) {
      case 0:
      case 5:
      case 3:
      case 4:
        null === r.scrollRef && (r.scrollRef = {
          current: !0
        }), t.scrollRef = r.scrollRef;
    }
  }
  function C(e, t, r, n, a, l, u, o, i, c, s) {
    let f = w(t),
      d = t.slots,
      h = null !== a ? a[1] : null,
      p = M(e, t, null !== a ? a[0] : null, r, l, n, u, D(n), c, s),
      y = p.cacheNode,
      _ = p.needsDynamicRequest;
    null === d && A(n, y, i);
    let g = {},
      v = null,
      E = !1,
      R = {},
      m = null;
    if (null !== d) for (let [t, a] of (y.slots = m = {}, v = new Map(), d)) {
      let f = C(e, a, r, n, (null !== h ? h[t] : null) ?? null, l, u, o || _, i, c, s);
      v.set(t, f), m[t] = f.node;
      let d = f.route;
      g[t] = d;
      let p = f.dynamicRequestTree;
      null !== p ? (E = !0, R[t] = p) : R[t] = d;
    }
    let P = [f, g, null, null, t.prefetchHints];
    return {
      status: +!_,
      route: P,
      node: y,
      dynamicRequestTree: N(P, R, _, E, o),
      refreshState: null,
      children: v
    };
  }
  function w(e) {
    if (e.isPage) {
      let t = (0, m.getRenderedSearchFromVaryPath)(e.varyPath);
      if (null === t) return o.PAGE_SEGMENT_KEY;
      let r = JSON.stringify((0, R.urlSearchParamsToParsedUrlQuery)(new URLSearchParams(t)));
      return "{}" !== r ? o.PAGE_SEGMENT_KEY + "?" + r : o.PAGE_SEGMENT_KEY;
    }
    return e.segment;
  }
  function j(e, t) {
    let r = [e[0], t];
    return 2 in e && (r[2] = e[2]), 3 in e && (r[3] = e[3]), 4 in e && (r[4] = e[4]), r;
  }
  function N(e, t, r, n, a) {
    let l = null;
    return r ? (l = j(e, t), a || (l[3] = "refetch")) : l = n ? j(e, t) : null, l;
  }
  function M(e, t, r, n, a, l, u, o, i, c) {
    let s,
      f,
      d,
      h = t.isPage;
    switch (l) {
      case 0:
        {
          let r = (0, P.readFromBFCacheDuringRegularNavigation)(e, t.varyPath);
          if (null !== r) return {
            cacheNode: F(r.rsc, r.prefetchRsc, r.head, r.prefetchHead, o),
            needsDynamicRequest: !1
          };
          break;
        }
      case 1:
        {
          let l = h ? a : null;
          return (0, P.writeToBFCache)(e, t.varyPath, r, null, l, null, u, o), h && null !== n && (0, P.writeHeadToBFCache)(e, n, l, null, u, o), {
            cacheNode: F(r, null, l, null, o),
            needsDynamicRequest: !1
          };
        }
      case 2:
        let p = (0, P.readFromBFCache)(t.varyPath);
        if (null !== p) {
          let e = p.rsc,
            t = !V(e) || "pending" !== e.status;
          return {
            cacheNode: F(p.rsc, t ? null : p.prefetchRsc, p.head, t ? null : p.prefetchHead, p.bfcacheId),
            needsDynamicRequest: !1
          };
        }
    }
    let y = null,
      g = !0,
      v = (0, _.readSegmentCacheEntryForNavigation)(e, i, t.varyPath, c);
    if (null !== v) switch (v.status) {
      case _.EntryStatus.Fulfilled:
        y = v.rsc, g = v.isPartial;
        break;
      case _.EntryStatus.Pending:
        y = (0, _.waitForSegmentCacheEntry)(v).then(e => null !== e ? e.rsc : null), g = v.isPartial;
      case _.EntryStatus.Empty:
      case _.EntryStatus.Rejected:
    }
    null !== r ? (g ? (s = y, f = r) : (s = null, f = y), d = !1) : (g ? (s = y, f = X()) : (s = null, f = y), d = g);
    let E = null,
      R = null,
      m = h;
    if (h) {
      let t = null,
        r = !0;
      if (null !== n) {
        let a = (0, _.readSegmentCacheEntryForNavigation)(e, i, n, c);
        if (null !== a) switch (a.status) {
          case _.EntryStatus.Fulfilled:
            t = a.rsc, r = a.isPartial;
            break;
          case _.EntryStatus.Pending:
            t = (0, _.waitForSegmentCacheEntry)(a).then(e => null !== e ? e.rsc : null), r = a.isPartial;
          case _.EntryStatus.Empty:
          case _.EntryStatus.Rejected:
        }
      }
      r && (t = ""), null !== a ? (r ? (E = t, R = a) : (E = null, R = t), m = !1) : (r ? (E = t, R = X()) : (E = null, R = t), m = r);
    }
    return 5 !== l && ((0, P.writeToBFCache)(e, t.varyPath, f, s, R, E, u, o), h && null !== n && (0, P.writeHeadToBFCache)(e, n, R, E, u, o)), {
      cacheNode: F(f, s, R, E, o),
      needsDynamicRequest: d || m
    };
  }
  function F(e, t, r, n, a, l = null) {
    return {
      rsc: e,
      prefetchRsc: t,
      head: r,
      prefetchHead: n,
      slots: null,
      scrollRef: l,
      bfcacheId: a
    };
  }
  let I = 0;
  function D(e) {
    return "u" < typeof window || 1 === e ? 0 : ++I;
  }
  let x = !1;
  function U(e, t, r, n, a, l, u, o, i, s) {
    let f = e.dynamicRequestTree;
    if (null === f) {
      x = !1;
      return;
    }
    let d = H(e, f, t, r, n, l, o, i, s),
      h = a.separateRefreshUrls,
      p = null;
    if (null !== h) {
      p = [];
      let a = (0, c.createHrefFromUrl)(t);
      for (let t of h) t !== a && null !== f && p.push(H(e, f, new URL(t, location.origin), r, n, l, o, i, s));
    }
    L(e, r, d, p, l, u).then(b, b);
  }
  async function L(e, t, r, n, a, l) {
    var u, o;
    let i = await (u = r, o = n, new Promise(e => {
      let t = t => {
          0 === t.exitStatus ? 0 == --n && e(0) : e(t.exitStatus);
        },
        r = () => e(2),
        n = 1;
      u.then(t, r), null !== o && (n += o.length, o.forEach(e => e.then(t, r)));
    }));
    switch (0 === i && (i = function e(t, r, n) {
      var a, l, u;
      let o, i, c;
      0 === t.status ? (t.status = 2, a = t.node, l = r, u = n, V(i = a.rsc) && (null === l ? i.resolve(null, u) : i.reject(l, u)), V(c = a.head) && c.resolve(null, u), o = null === t.refreshState ? 1 : 2) : o = 0;
      let s = t.children;
      if (null !== s) for (let [, t] of s) {
        let a = e(t, r, n);
        a > o && (o = a);
      }
      return o;
    }(e, null, null)), i) {
      case -1:
        return;
      case 0:
        x = !1;
        return;
      case 1:
        {
          let n = await r;
          k(!1, n.url, t, n.seed, e.route, a, l, 3);
          return;
        }
      case 3:
        {
          let n = await r;
          k(!1, n.url, t, n.seed, e.route, a, l, 2);
          return;
        }
      case 2:
        {
          let n = await r;
          k(!0, n.url, t, n.seed, e.route, a, l, 3);
          return;
        }
      default:
        return i;
    }
  }
  function k(e, t, r, n, a, l, u, o) {
    if (null !== l) (0, _.markRouteEntryAsDynamicRewrite)(l);else if (null !== n) {
      let e = n.metadataVaryPath;
      if (null !== e) {
        let a = Date.now();
        (0, v.discoverKnownRoute)(a, t.pathname, t.search, r, null, n.routeTree, e, !1, (0, c.createHrefFromUrl)(t), !1, !0);
      }
    }
    (0, _.invalidateRouteCacheEntries)(r, a), e = e || x, x = !0;
    let i = (0, p.getLastCommittedTree)(),
      s = null !== i && a !== i ? u : "replace",
      h = {
        type: d.ACTION_SERVER_PATCH,
        previousTree: a,
        url: t,
        nextUrl: r,
        seed: n,
        mpa: e,
        navigateType: s,
        freshnessPolicy: o
      };
    (0, f.dispatchAppRouterAction)(h);
  }
  async function H(e, t, r, n, a, l, u, o, c) {
    try {
      let u = await (0, s.fetchServerResponse)(r, {
        flightRouterState: t,
        nextUrl: n,
        isHmrRefresh: 4 === a,
        signal: c
      });
      if ("string" == typeof u) return {
        exitStatus: 2,
        url: new URL(u, location.origin),
        seed: null
      };
      let f = Date.now(),
        d = (0, y.convertServerPatchToFullTree)(f, e.route, u.flightData, u.renderedSearch, u.dynamicStaleTime);
      if (null !== l && null !== u.staticStageData) {
        let {
          response: e,
          isResponsePartial: r
        } = u.staticStageData;
        (0, _.resolveStaleAt)(f, e.s).then(n => {
          let a = u.responseHeaders.get(E.NEXT_NAV_DEPLOYMENT_ID_HEADER) ?? e.b;
          (0, _.writePrerenderResponseIntoCache)(f, g.FetchStrategy.PPR, e.f, a, e.h, e.r ?? null, n, t, u.renderedSearch, r, o);
        }).catch(() => {});
      }
      null !== l && null !== u.runtimePrefetchStream && (0, _.processRuntimePrefetchStream)(f, u.runtimePrefetchStream, t, u.renderedSearch).then(e => {
        null !== e && (0, _.writeDynamicRenderResponseIntoCache)(f, g.FetchStrategy.PPRRuntime, e.flightDatas, e.buildId, e.isResponsePartial, e.headVaryParams, e.rootVaryParamsIterable, e.staleAt, e.navigationSeed, null, o);
      }).catch(() => {});
      let h = (0, P.computeDynamicStaleAt)(f, u.dynamicStaleTime),
        p = function e(t, r, n, a, l, u, o) {
          0 === t.status && null !== n && (t.status = 1, function (e, t, r, n, a) {
            let l = e.rsc,
              u = t[0];
            if (null === u) return;
            if (null === l) e.rsc = u;else if (V(l)) if (null !== a) {
              let e = () => l.resolve(u, n);
              a.then(e, e);
            } else l.resolve(u, n);
            let o = e.head;
            V(o) && o.resolve(r, n);
          }(t.node, n, a, u, o), (0, P.updateBFCacheEntryStaleAt)(r.varyPath, l));
          let c = t.children,
            s = r.slots,
            f = null !== n ? n[1] : null,
            d = !1;
          if (null !== c) if (null !== s) for (let [t, r] of s) {
            let n = null !== f ? f[t] : null,
              s = c.get(t);
            if (void 0 === s) d = !0;else {
              let t = s.route[0],
                c = w(r);
              (0, i.matchSegment)(c, t) && null != n && e(s, r, n, a, l, u, o) && (d = !0);
            }
          } else null !== s && (d = !0);
          return d;
        }(e, d.routeTree, d.data, d.head, h, u.debugInfo, u.revealAfter),
        v = new URL(u.canonicalUrl, location.origin),
        R = !1;
      if (null !== l) {
        let e = new URL(l.canonicalUrl, location.origin);
        R = e.pathname !== v.pathname || e.search !== v.search;
      }
      return {
        exitStatus: p ? 1 : 3 * !!R,
        url: v,
        seed: d
      };
    } catch {
      if (c?.aborted) return {
        exitStatus: -1,
        url: r,
        seed: null
      };
      return {
        exitStatus: 2,
        url: r,
        seed: null
      };
    }
  }
  let B = Symbol();
  function V(e) {
    return e && "object" == typeof e && e.tag === B;
  }
  function X() {
    let e,
      t,
      r = [],
      n = new Promise((r, n) => {
        e = r, t = n;
      });
    return n.status = "pending", n.resolve = (t, a) => {
      "pending" === n.status && (n.status = "fulfilled", n.value = t, null !== a && r.push.apply(r, a), e(t));
    }, n.reject = (e, a) => {
      "pending" === n.status && (n.status = "rejected", n.reason = e, null !== a && r.push.apply(r, a), t(e));
    }, n.tag = B, n._debugInfo = r, n;
  }
  function $() {
    return null;
  }
  function G() {
    return null;
  }
  function K() {}
  ("function" == typeof r.default || "object" == typeof r.default && null !== r.default) && void 0 === r.default.__esModule && (Object.defineProperty(r.default, "__esModule", {
    value: !0
  }), Object.assign(r.default, r), t.exports = r.default);
}
