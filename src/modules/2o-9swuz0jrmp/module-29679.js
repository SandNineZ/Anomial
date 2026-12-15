// Recovered factory; IDs 29679. Original names not inferred.
// Bundle: out/_next/static/chunks/2o-9swuz0jrmp.js
(e, t, r) => {
  "use strict";

  e.i(5815), Object.defineProperty(r, "__esModule", {
    value: !0
  });
  var n = {
    IDLE_LINK_STATUS: function () {
      return f;
    },
    PENDING_LINK_STATUS: function () {
      return s;
    },
    getLinkForCurrentNavigation: function () {
      return p;
    },
    mountFormInstance: function () {
      return m;
    },
    mountLinkInstance: function () {
      return R;
    },
    onLinkVisibilityChanged: function () {
      return S;
    },
    onNavigationIntent: function () {
      return b;
    },
    pingVisibleLinks: function () {
      return O;
    },
    setLinkForCurrentNavigation: function () {
      return d;
    },
    unmountLinkForCurrentNavigation: function () {
      return h;
    },
    unmountPrefetchableInstance: function () {
      return P;
    }
  };
  for (var a in n) Object.defineProperty(r, a, {
    enumerable: !0,
    get: n[a]
  });
  let l = e.r(36352),
    u = e.r(35040),
    o = e.r(42318),
    i = e.r(35356),
    c = null,
    s = {
      pending: !0
    },
    f = {
      pending: !1
    };
  function d(e) {
    (0, i.startTransition)(() => {
      c?.setOptimisticLinkStatus(f), e?.setOptimisticLinkStatus(s), c = e;
    });
  }
  function h(e) {
    c === e && (c = null);
  }
  function p() {
    return c;
  }
  let y = "function" == typeof WeakMap ? new WeakMap() : new Map(),
    _ = new Set(),
    g = "function" == typeof IntersectionObserver ? new IntersectionObserver(function (e) {
      for (let t = e.length - 1; t >= 0; t--) {
        let r = e[t],
          n = r.intersectionRatio > 0;
        S(r.target, n);
      }
    }, {
      rootMargin: "200px"
    }) : null;
  function v(e, t) {
    void 0 !== y.get(e) && P(e), y.set(e, t), null !== g && g.observe(e);
  }
  function E(t) {
    if (!("u" > typeof window)) return null;
    {
      let {
        createPrefetchURL: r
      } = e.r(83682);
      try {
        return r(t);
      } catch {
        return ("function" == typeof reportError ? reportError : console.error)(`Cannot prefetch '${t}' because it cannot be converted to a URL.`), null;
      }
    }
  }
  function R(e, t, r, n, a, l, u) {
    if (a) {
      let a = E(t);
      if (null !== a) {
        let t = {
          router: r,
          fetchStrategy: n,
          isVisible: !1,
          prefetchTask: null,
          prefetchHref: a.href,
          setOptimisticLinkStatus: l,
          ownerStack: u
        };
        return v(e, t), t;
      }
    }
    return {
      router: r,
      fetchStrategy: n,
      isVisible: !1,
      prefetchTask: null,
      prefetchHref: null,
      setOptimisticLinkStatus: l,
      ownerStack: u
    };
  }
  function m(e, t, r, n) {
    let a = E(t);
    null === a || v(e, {
      router: r,
      fetchStrategy: n,
      isVisible: !1,
      prefetchTask: null,
      prefetchHref: a.href,
      setOptimisticLinkStatus: null
    });
  }
  function P(e) {
    let t = y.get(e);
    if (void 0 !== t) {
      y.delete(e), _.delete(t);
      let r = t.prefetchTask;
      null !== r && (0, o.cancelPrefetchTask)(r);
    }
    null !== g && g.unobserve(e);
  }
  function S(e, t) {
    let r = y.get(e);
    void 0 !== r && (r.isVisible = t, t ? _.add(r) : _.delete(r), T(r, l.PrefetchPriority.Default));
  }
  function b(e, t) {
    let r = y.get(e);
    void 0 !== r && void 0 !== r && T(r, l.PrefetchPriority.Intent);
  }
  function T(t, r) {
    if ("u" > typeof window) {
      let n = t.prefetchTask;
      if (!t.isVisible) {
        null !== n && (0, o.cancelPrefetchTask)(n);
        return;
      }
      let {
          getCurrentAppRouterState: a
        } = e.r(71813),
        l = a();
      if (null !== l) {
        let e = l.tree;
        if (null === n) {
          let n = l.nextUrl,
            a = (0, u.createCacheKey)(t.prefetchHref, n);
          t.prefetchTask = (0, o.schedulePrefetchTask)(a, e, t.fetchStrategy, r, null, null);
        } else (0, o.reschedulePrefetchTask)(n, e, t.fetchStrategy, r);
      }
    }
  }
  function O(e, t) {
    for (let r of _) {
      let n = r.prefetchTask;
      if (null !== n && !(0, o.isPrefetchTaskDirty)(n, e, t)) continue;
      null !== n && (0, o.cancelPrefetchTask)(n);
      let a = (0, u.createCacheKey)(r.prefetchHref, e);
      r.prefetchTask = (0, o.schedulePrefetchTask)(a, t, r.fetchStrategy, l.PrefetchPriority.Default, null, null);
    }
  }
  ("function" == typeof r.default || "object" == typeof r.default && null !== r.default) && void 0 === r.default.__esModule && (Object.defineProperty(r.default, "__esModule", {
    value: !0
  }), Object.assign(r.default, r), t.exports = r.default);
}
