// Recovered factory; IDs 42318. Original names not inferred.
// Bundle: out/_next/static/chunks/2o-9swuz0jrmp.js
(e, t, r) => {
  "use strict";

  e.i(5815), Object.defineProperty(r, "__esModule", {
    value: !0
  });
  var n = {
    cancelPrefetchTask: function () {
      return P;
    },
    isPrefetchTaskDirty: function () {
      return b;
    },
    pingPrefetchScheduler: function () {
      return O;
    },
    pingPrefetchTask: function () {
      return j;
    },
    reschedulePrefetchTask: function () {
      return S;
    },
    schedulePrefetchTask: function () {
      return m;
    },
    startRevalidationCooldown: function () {
      return R;
    },
    subtreeHasSpeculativePrefetch: function () {
      return V;
    }
  };
  for (var a in n) Object.defineProperty(r, a, {
    enumerable: !0,
    get: n[a]
  });
  let l = e.r(54576),
    u = e.r(25317),
    o = e.r(27139),
    i = e.r(35040),
    c = e.r(43997),
    s = e.r(36352),
    f = e.r(43298),
    d = e.r(21419),
    h = "function" == typeof queueMicrotask ? queueMicrotask : e => Promise.resolve().then(e).catch(e => setTimeout(() => {
      throw e;
    })),
    p = [],
    y = 0,
    _ = 0,
    g = !1,
    v = null,
    E = null;
  function R() {
    null !== E && clearTimeout(E), E = setTimeout(() => {
      E = null, O();
    }, 300);
  }
  function m(e, t, r, n, a, l) {
    let u = o.segmentCacheMap,
      i = {
        key: e,
        treeAtTimeOfPrefetch: t,
        routeCacheVersion: (0, o.getCurrentRouteCacheVersion)(),
        segmentCacheVersion: (0, o.getCurrentSegmentCacheVersion)(),
        segmentCacheMap: u,
        priority: n,
        phase: 2,
        hasBackgroundWork: !1,
        hasPendingResponses: !1,
        spawnedRuntimePrefetches: null,
        fetchStrategy: r,
        sortId: _++,
        isCanceled: !1,
        fallbackRetryStatus: o.EntryStatus.Empty,
        onInvalidate: a,
        _heapIndex: -1
      };
    return T(i), $(p, i), O(), i;
  }
  function P(e) {
    e.isCanceled = !0, function (e, t) {
      let r = t._heapIndex;
      if (-1 !== r && (t._heapIndex = -1, 0 !== e.length)) {
        let n = e.pop();
        n !== t && (e[r] = n, n._heapIndex = r, z(e, n, r));
      }
    }(p, e);
  }
  function S(e, t, r, n) {
    e.isCanceled = !1, e.phase = 2, e.sortId = _++, e.priority = e === v ? s.PrefetchPriority.Intent : n, e.treeAtTimeOfPrefetch = t, e.fetchStrategy = r, T(e), -1 !== e._heapIndex ? Y(p, e) : $(p, e), O();
  }
  function b(e, t, r) {
    return e.routeCacheVersion !== (0, o.getCurrentRouteCacheVersion)() || e.segmentCacheVersion !== (0, o.getCurrentSegmentCacheVersion)() || e.treeAtTimeOfPrefetch !== r || e.key.nextUrl !== t;
  }
  function T(e) {
    e.priority === s.PrefetchPriority.Intent && e !== v && (null !== v && v.priority !== s.PrefetchPriority.Background && (v.priority = s.PrefetchPriority.Default, Y(p, v)), v = e);
  }
  function O() {
    g || (g = !0, h(N));
  }
  function A(e) {
    return null === E && (e.priority === s.PrefetchPriority.Intent ? y < 12 : y < 4);
  }
  function C(e) {
    return y++, e.then(e => null === e ? (w(), null) : (e.closed.then(w), e.value));
  }
  function w() {
    y--, O();
  }
  function j(e) {
    e.isCanceled || -1 !== e._heapIndex || ($(p, e), O());
  }
  function N() {
    g = !1;
    let e = Date.now(),
      t = G(p);
    for (; null !== t && A(t);) {
      t.routeCacheVersion = (0, o.getCurrentRouteCacheVersion)(), t.segmentCacheVersion = (0, o.getCurrentSegmentCacheVersion)();
      let r = function (e, t) {
          let r = t.key,
            n = (0, o.readOrCreateRouteCacheEntry)(e, t, r),
            a = function (e, t, r) {
              switch (r.status) {
                case o.EntryStatus.Empty:
                  C((0, o.fetchRouteOnCacheMiss)(r, t.key, t.segmentCacheMap)), r.staleAt = e + 6e4, r.status = o.EntryStatus.Pending;
                case o.EntryStatus.Pending:
                  {
                    let e = r.blockedTasks;
                    return null === e ? r.blockedTasks = new Set([t]) : e.add(t), 1;
                  }
                case o.EntryStatus.Rejected:
                  break;
                case o.EntryStatus.Fulfilled:
                  {
                    let n;
                    if (2 === t.phase) return 2;
                    if (!A(t)) return 0;
                    let a = r.tree;
                    switch (n = a.prefetchHints & l.PrefetchHint.SubtreeHasPartialPrefetching ? s.FetchStrategy.PPR : t.fetchStrategy === s.FetchStrategy.PPR ? r.supportsPerSegmentPrefetching ? s.FetchStrategy.PPR : s.FetchStrategy.LoadingBoundary : t.fetchStrategy) {
                      case s.FetchStrategy.PPR:
                        {
                          let n = 1 === t.phase ? s.FetchStrategy.StaticShell : s.FetchStrategy.PPR;
                          if (n === s.FetchStrategy.PPR && !V(t.fetchStrategy, a.prefetchHints)) return 2;
                          if (function (e, t, r, n) {
                            let a = M(n, r);
                            if (a && (r.tree.prefetchHints & l.PrefetchHint.ShouldAttemptStaticPrefetch) == 0) return I(t, r.metadata.requestKey);
                            if (!(r.tree.prefetchHints & l.PrefetchHint.HeadOutlined)) return;
                            let u = {
                                tree: r.metadata,
                                entry: (0, o.readOrCreateSegmentCacheEntry)(e, t.segmentCacheMap, n, r.metadata),
                                parent: null
                              },
                              i = L(e, t, r, t.key, r.metadata, u, n, !0);
                            a && i && I(t, r.metadata.requestKey);
                          }(e, t, r, n), 0 === function e(t, r, n, a, u, o, i) {
                            let c = k(t, r, n, u, o, s.FetchStrategy.PPR, !0).bundle,
                              f = a[1],
                              d = u.slots;
                            if (null !== d) for (let [a, u] of d) {
                              if (!A(r)) return 0;
                              let o = u.segment,
                                d = f[a],
                                h = d?.[0],
                                p = null !== c && u.prefetchHints & l.PrefetchHint.ParentInlinedIntoSelf ? c : null;
                              if (0 === (void 0 !== h && B(n, o, h) ? e(t, r, n, d, u, p, i) : function e(t, r, n, a, u, o) {
                                if (o === s.FetchStrategy.PPR && !V(r.fetchStrategy, a.prefetchHints)) return 2;
                                let i = M(o, n),
                                  c = (a.prefetchHints & l.PrefetchHint.ShouldAttemptStaticPrefetch) != 0;
                                if (i && !c) return I(r, a.requestKey), null !== u && function e(t, r, n, a, u, o) {
                                  let i = k(t, r, n, a, u, o, !1).bundle;
                                  if (null !== i && null !== a.slots) {
                                    for (let u of a.slots.values()) if (u.prefetchHints & l.PrefetchHint.ParentInlinedIntoSelf) return void e(t, r, n, u, i, o);
                                  }
                                }(t, r, n, a, u, o), 2;
                                let f = k(t, r, n, a, u, o, !0),
                                  d = f.bundle;
                                if (i && f.needsRuntimeRequest) return I(r, a.requestKey), 2;
                                if (null !== a.slots) {
                                  if (!A(r)) return 0;
                                  for (let u of a.slots.values()) {
                                    let a = null !== d && u.prefetchHints & l.PrefetchHint.ParentInlinedIntoSelf ? d : null;
                                    if (0 === e(t, r, n, u, a, o)) return 0;
                                  }
                                }
                                return 2;
                              }(t, r, n, u, i === s.FetchStrategy.StaticShell ? null : p, i))) return 0;
                            }
                            return 2;
                          }(e, t, r, t.treeAtTimeOfPrefetch, a, null, n)) return 0;
                          if (M(n, r)) {
                            let l = n === s.FetchStrategy.StaticShell ? s.FetchStrategy.RuntimeShell : s.FetchStrategy.PPRRuntime,
                              u = t.spawnedRuntimePrefetches;
                            if (null !== u) {
                              let n = new Map();
                              D(e, t, r, n, l);
                              let i = function e(t, r, n, a, l, u, o) {
                                if (l.has(a.requestKey)) return U(t, r, n, a, !1, u, o);
                                let i = {},
                                  c = a.slots;
                                if (null !== c) for (let [a, s] of c) i[a] = e(t, r, n, s, l, u, o);
                                let s = [a.segment, i, null, null];
                                return 0 !== a.prefetchHints && (s[4] = a.prefetchHints), s;
                              }(e, t, r, a, u, n, l);
                              n.size > 0 && C((0, o.fetchSegmentPrefetchesUsingDynamicRequest)(t, r, l, i, n));
                            }
                          }
                          return 2;
                        }
                      case s.FetchStrategy.Full:
                      case s.FetchStrategy.PPRRuntime:
                      case s.FetchStrategy.LoadingBoundary:
                        {
                          if (1 === t.phase) return 2;
                          let u = new Map();
                          D(e, t, r, u, n);
                          let i = function e(t, r, n, a, u, i, c) {
                            let f = a[1],
                              d = u.slots,
                              h = {};
                            if (null !== d) for (let [a, u] of d) {
                              let d = u.segment,
                                p = f[a],
                                y = p?.[0];
                              if (void 0 !== y && B(n, d, y)) {
                                let l = e(t, r, n, p, u, i, c);
                                h[a] = l;
                              } else switch (c) {
                                case s.FetchStrategy.LoadingBoundary:
                                  {
                                    let e = (u.prefetchHints & (l.PrefetchHint.SegmentHasLoadingBoundary | l.PrefetchHint.SubtreeHasLoadingBoundary)) != 0 ? function e(t, r, n, a, u, i) {
                                      let c = null === u ? "inside-shared-layout" : null,
                                        f = (0, o.readOrCreateSegmentCacheEntry)(t, r.segmentCacheMap, r.fetchStrategy, a);
                                      switch (f.status) {
                                        case o.EntryStatus.Empty:
                                          {
                                            let e = (0, o.upgradeToPendingSegment)(f, s.FetchStrategy.LoadingBoundary);
                                            i.set(a.requestKey, e), x(r, e), "refetch" !== u && (c = u = "refetch");
                                            break;
                                          }
                                        case o.EntryStatus.Fulfilled:
                                          if ((a.prefetchHints & l.PrefetchHint.SegmentHasLoadingBoundary) != 0) return (0, o.convertRouteTreeToFlightRouterState)(a);
                                          break;
                                        case o.EntryStatus.Pending:
                                          x(r, f);
                                        case o.EntryStatus.Rejected:
                                      }
                                      let d = {};
                                      if (null !== a.slots) for (let [l, o] of a.slots) d[l] = e(t, r, n, o, u, i);
                                      let h = [a.segment, d, null, c];
                                      return 0 !== a.prefetchHints && (h[4] = a.prefetchHints), h;
                                    }(t, r, n, u, null, i) : (0, o.convertRouteTreeToFlightRouterState)(u);
                                    h[a] = e;
                                    break;
                                  }
                                case s.FetchStrategy.PPRRuntime:
                                  {
                                    let e = U(t, r, n, u, !1, i, c);
                                    h[a] = e;
                                    break;
                                  }
                                case s.FetchStrategy.Full:
                                  {
                                    let e = U(t, r, n, u, !1, i, c);
                                    h[a] = e;
                                  }
                              }
                            }
                            let p = [u.segment, h, null, null];
                            return 0 !== u.prefetchHints && (p[4] = u.prefetchHints), p;
                          }(e, t, r, t.treeAtTimeOfPrefetch, a, u, n);
                          return u.size > 0 && C((0, o.fetchSegmentPrefetchesUsingDynamicRequest)(t, r, n, i, u)), 2;
                        }
                    }
                  }
              }
              return 2;
            }(e, t, n);
          if (0 !== a && "" !== r.search) {
            let n = new URL(r.pathname, location.origin),
              a = (0, i.createCacheKey)(n.href, r.nextUrl),
              l = (0, o.readOrCreateRouteCacheEntry)(e, t, a);
            switch (l.status) {
              case o.EntryStatus.Empty:
                (t.priority === s.PrefetchPriority.Background || (t.hasBackgroundWork = !0, 0)) && (l.status = o.EntryStatus.Pending, C((0, o.fetchRouteOnCacheMiss)(l, a, t.segmentCacheMap)));
              case o.EntryStatus.Pending:
              case o.EntryStatus.Fulfilled:
              case o.EntryStatus.Rejected:
            }
          }
          return 2 === a && t.hasPendingResponses ? 1 : a;
        }(e, t),
        n = t.hasBackgroundWork;
      switch (t.hasBackgroundWork = !1, t.hasPendingResponses = !1, t.spawnedRuntimePrefetches = null, r) {
        case 0:
          return;
        case 1:
          K(p), t = G(p);
          continue;
        case 2:
          if (2 === t.phase) {
            let r = (0, o.readRouteCacheEntry)(e, t.key),
              n = null !== r && r.status === o.EntryStatus.Fulfilled && (r.tree.prefetchHints & l.PrefetchHint.SubtreeHasPartialPrefetching) != 0;
            t.phase = +!!n, Y(p, t);
          } else 1 === t.phase ? (t.phase = 0, Y(p, t)) : n ? (t.priority = s.PrefetchPriority.Background, Y(p, t)) : K(p);
          t = G(p);
          continue;
      }
    }
    null === t && 0 === y && (0, d.cleanup)();
  }
  function M(e, t) {
    return e === s.FetchStrategy.StaticShell || (t.tree.prefetchHints & l.PrefetchHint.SubtreeHasPartialPrefetching) != 0;
  }
  function F(e, t) {
    return (0, o.canNewFetchStrategyProvideMoreContent)(e.fetchStrategy, t === s.FetchStrategy.StaticShell ? s.FetchStrategy.RuntimeShell : s.FetchStrategy.PPRRuntime);
  }
  function I(e, t) {
    null === e.spawnedRuntimePrefetches ? e.spawnedRuntimePrefetches = new Set([t]) : e.spawnedRuntimePrefetches.add(t);
  }
  function D(e, t, r, n, a) {
    U(e, t, r, r.metadata, !1, n, a === s.FetchStrategy.LoadingBoundary ? s.FetchStrategy.Full : a);
  }
  function x(e, t) {
    e.hasPendingResponses = !0, null === t.blockedTasks ? t.blockedTasks = new Set([e]) : t.blockedTasks.add(e);
  }
  function U(e, t, r, n, a, l, u) {
    let i = (0, o.readOrCreateSegmentCacheEntry)(e, t.segmentCacheMap, u, n),
      c = null;
    switch (i.status) {
      case o.EntryStatus.Empty:
        if (u === s.FetchStrategy.Full && null !== (0, o.attemptToFulfillDynamicSegmentFromBFCache)(e, i, n)) break;
        c = (0, o.upgradeToPendingSegment)(i, u);
        break;
      case o.EntryStatus.Fulfilled:
        if (i.isPartial && (0, o.canNewFetchStrategyProvideMoreContent)(i.fetchStrategy, u)) {
          if (u === s.FetchStrategy.Full && null !== (0, o.attemptToUpgradeSegmentFromBFCache)(e, t.segmentCacheMap, n)) break;
          c = H(e, t, n, u);
        }
        break;
      case o.EntryStatus.Pending:
      case o.EntryStatus.Rejected:
        (0, o.canNewFetchStrategyProvideMoreContent)(i.fetchStrategy, u) && (c = H(e, t, n, u)), i.status === o.EntryStatus.Pending && x(t, i);
    }
    null !== c && x(t, c);
    let f = {};
    if (null !== n.slots) for (let [o, i] of n.slots) f[o] = U(e, t, r, i, a || null !== c, l, u);
    null !== c && l.set(n.requestKey, c);
    let d = a || null === c ? null : "refetch",
      h = [n.segment, f, null, d];
    return 0 !== n.prefetchHints && (h[4] = n.prefetchHints), h;
  }
  function L(e, t, r, n, a, l, u, i) {
    let c = 0,
      f = !1,
      d = !1,
      h = l;
    for (; null !== h;) {
      c++;
      let n = h.entry,
        a = h.tree;
      if (null === n || null === a) {
        h = h.parent;
        continue;
      }
      switch (n.status) {
        case o.EntryStatus.Empty:
          (0, o.upgradeToPendingSegment)(n, u), f = !0, x(t, n);
          break;
        case o.EntryStatus.Pending:
          if (i && u === s.FetchStrategy.PPR && (0, o.canNewFetchStrategyProvideMoreContent)(n.fetchStrategy, u)) {
            let r = (0, o.readOrCreateRevalidatingSegmentEntry)(e, t.segmentCacheMap, u, a);
            r.status === o.EntryStatus.Empty ? ((0, o.upgradeToPendingSegment)(r, u), h.entry = r, f = !0, x(t, r)) : h.entry = null;
          } else h.entry = null;
          x(t, n);
          break;
        case o.EntryStatus.Rejected:
          if (i && u === s.FetchStrategy.PPR && (0, o.canNewFetchStrategyProvideMoreContent)(n.fetchStrategy, u)) {
            let r = (0, o.readOrCreateRevalidatingSegmentEntry)(e, t.segmentCacheMap, u, a);
            r.status === o.EntryStatus.Empty ? ((0, o.upgradeToPendingSegment)(r, u), h.entry = r, f = !0, x(t, r)) : h.entry = null;
          } else h.entry = null;
          break;
        case o.EntryStatus.Fulfilled:
          {
            let l = F(n, u);
            l && (d = !0);
            let c = l && M(u, r),
              s = n.isUpgradeableISRFallback && (t.fallbackRetryStatus === o.EntryStatus.Empty || t.fallbackRetryStatus === o.EntryStatus.Fulfilled);
            if (i && !c && (n.isPartial && (0, o.canNewFetchStrategyProvideMoreContent)(n.fetchStrategy, u) || s)) {
              let r = (0, o.readOrCreateRevalidatingSegmentEntry)(e, t.segmentCacheMap, u, a);
              r.status === o.EntryStatus.Empty ? ((0, o.upgradeToPendingSegment)(r, u), h.entry = r, f = !0, x(t, r)) : (h.entry = null, r.status === o.EntryStatus.Pending && x(t, r));
            } else h.entry = null;
          }
      }
      h = h.parent;
    }
    return f && C((0, o.fetchSegmentsOnCacheMiss)(t, r, n, a, l, c, u)), d;
  }
  function k(e, t, r, n, a, u, i) {
    if (n.prefetchHints & l.StaticPrefetchDisabled) return {
      bundle: {
        tree: null,
        entry: null,
        parent: a
      },
      needsRuntimeRequest: !1
    };
    let c = (0, o.readOrCreateSegmentCacheEntry)(e, t.segmentCacheMap, u, n);
    if (n.prefetchHints & l.PrefetchHint.InlinedIntoChild) return c.status === o.EntryStatus.Pending && x(t, c), {
      bundle: {
        tree: n,
        entry: c,
        parent: a
      },
      needsRuntimeRequest: c.status === o.EntryStatus.Fulfilled && F(c, u)
    };
    let s = a;
    n.prefetchHints & l.PrefetchHint.HeadInlinedIntoSelf && (s = {
      tree: r.metadata,
      entry: (0, o.readOrCreateSegmentCacheEntry)(e, t.segmentCacheMap, u, r.metadata),
      parent: a
    });
    let f = {
      tree: n,
      entry: c,
      parent: s
    };
    return {
      bundle: null,
      needsRuntimeRequest: L(e, t, r, t.key, n, f, u, i)
    };
  }
  function H(e, t, r, n) {
    let a = (0, o.readOrCreateRevalidatingSegmentEntry)(e, t.segmentCacheMap, n, r);
    if (a.status === o.EntryStatus.Empty) return (0, o.upgradeToPendingSegment)(a, n);
    if ((0, o.canNewFetchStrategyProvideMoreContent)(a.fetchStrategy, n)) {
      let a = (0, o.overwriteRevalidatingSegmentCacheEntry)(e, t.segmentCacheMap, n, r);
      return (0, o.upgradeToPendingSegment)(a, n);
    }
    switch (a.status) {
      case o.EntryStatus.Pending:
        return x(t, a), null;
      case o.EntryStatus.Fulfilled:
      case o.EntryStatus.Rejected:
      default:
        return null;
    }
  }
  function B(e, t, r) {
    return r === f.PAGE_SEGMENT_KEY ? t === (0, f.addSearchParamsIfPageSegment)(f.PAGE_SEGMENT_KEY, (0, c.urlSearchParamsToParsedUrlQuery)(new URLSearchParams(e.renderedSearch))) : (0, u.matchSegment)(r, t);
  }
  function V(e, t) {
    return e === s.FetchStrategy.Full || (t & l.PrefetchHint.SubtreeHasEagerPrefetch) != 0;
  }
  function X(e, t) {
    let r = t.priority - e.priority;
    if (0 !== r) return r;
    let n = t.phase - e.phase;
    return 0 !== n ? n : t.sortId - e.sortId;
  }
  function $(e, t) {
    let r = e.length;
    e.push(t), t._heapIndex = r, q(e, t, r);
  }
  function G(e) {
    return 0 === e.length ? null : e[0];
  }
  function K(e) {
    if (0 === e.length) return null;
    let t = e[0];
    t._heapIndex = -1;
    let r = e.pop();
    return r !== t && (e[0] = r, r._heapIndex = 0, z(e, r, 0)), t;
  }
  function Y(e, t) {
    let r = t._heapIndex;
    -1 !== r && (0 === r ? z(e, t, 0) : X(e[r - 1 >>> 1], t) > 0 ? q(e, t, r) : z(e, t, r));
  }
  function q(e, t, r) {
    let n = r;
    for (; n > 0;) {
      let r = n - 1 >>> 1,
        a = e[r];
      if (!(X(a, t) > 0)) return;
      e[r] = t, t._heapIndex = r, e[n] = a, a._heapIndex = n, n = r;
    }
  }
  function z(e, t, r) {
    let n = r,
      a = e.length,
      l = a >>> 1;
    for (; n < l;) {
      let r = (n + 1) * 2 - 1,
        l = e[r],
        u = r + 1,
        o = e[u];
      if (0 > X(l, t)) u < a && 0 > X(o, l) ? (e[n] = o, o._heapIndex = n, e[u] = t, t._heapIndex = u, n = u) : (e[n] = l, l._heapIndex = n, e[r] = t, t._heapIndex = r, n = r);else {
        if (!(u < a && 0 > X(o, t))) return;
        e[n] = o, o._heapIndex = n, e[u] = t, t._heapIndex = u, n = u;
      }
    }
  }
  ("function" == typeof r.default || "object" == typeof r.default && null !== r.default) && void 0 === r.default.__esModule && (Object.defineProperty(r.default, "__esModule", {
    value: !0
  }), Object.assign(r.default, r), t.exports = r.default);
}
