// Recovered factory; IDs 34468. Original names not inferred.
// Bundle: out/_next/static/chunks/0_-bx1iu8rlqz.js
(e, t, n) => {
  "use strict";

  e.i(5815), Object.defineProperty(n, "__esModule", {
    value: !0
  }), Object.defineProperty(n, "default", {
    enumerable: !0,
    get: function () {
      return R;
    }
  });
  let r = e.r(36437),
    l = e.r(56421),
    a = e.r(88752),
    o = l._(e.r(35356)),
    i = e.r(29729),
    u = e.r(27772),
    s = e.r(32216),
    c = e.r(23001),
    f = e.r(14737),
    d = e.r(97232),
    p = e.r(22258),
    m = e.r(74046),
    h = e.r(47257),
    g = e.r(53285),
    v = e.r(55504),
    y = e.r(27487),
    b = e.r(78627),
    w = e.r(4699),
    S = e.r(71813),
    k = e.r(84014),
    E = e.r(24231),
    _ = e.r(29679),
    x = r._(e.r(67289)),
    P = r._(e.r(8897)),
    N = e.r(12470);
  e.r(56145);
  let C = {};
  function T({
    appRouterState: e
  }) {
    return (0, o.useInsertionEffect)(() => {
      let {
          tree: t,
          pushRef: n,
          canonicalUrl: r,
          renderedSearch: l
        } = e,
        a = {
          ...(n.preserveCustomHistoryState ? window.history.state : {}),
          __NA: !0,
          __PRIVATE_NEXTJS_INTERNALS_TREE: {
            tree: t,
            renderedSearch: l
          }
        };
      n.pendingPush && (0, s.createHrefFromUrl)(new URL(window.location.href)) !== r ? (n.pendingPush = !1, window.history.pushState(a, "", r)) : window.history.replaceState(a, "", r), (0, d.setLastCommittedTree)(t);
    }, [e]), (0, o.useEffect)(() => {
      (0, _.pingVisibleLinks)(e.nextUrl, e.tree);
    }, [e.nextUrl, e.tree]), null;
  }
  function O(e) {
    null == e && (e = {});
    let t = window.history.state,
      n = t?.__NA;
    n && (e.__NA = n);
    let r = t?.__PRIVATE_NEXTJS_INTERNALS_TREE;
    return r && (e.__PRIVATE_NEXTJS_INTERNALS_TREE = r), e;
  }
  function z({
    headCacheNode: e
  }) {
    let t = null !== e ? e.head : null,
      n = null !== e ? e.prefetchHead : null,
      r = null !== n ? n : t;
    return (0, o.useDeferredValue)(t, r);
  }
  function L({
    actionQueue: e,
    globalError: t,
    webSocket: n,
    staticIndicatorState: r
  }) {
    let l,
      s = (0, f.useActionQueue)(e),
      {
        canonicalUrl: d
      } = s,
      {
        searchParams: w,
        pathname: _
      } = (0, o.useMemo)(() => {
        let e = new URL(d, "u" < typeof window ? "http://n" : window.location.href);
        return {
          searchParams: e.searchParams,
          pathname: (0, y.hasBasePath)(e.pathname) ? (0, v.removeBasePath)(e.pathname) : e.pathname
        };
      }, [d]);
    (0, o.useEffect)(() => {
      let e = (0, b.extractSourcePageFromFlightRouterState)(s.tree);
      void 0 !== e ? window.next.__internal_src_page = e : delete window.next.__internal_src_page;
    }, [s.tree]), (0, o.useEffect)(() => {
      function e(e) {
        e.persisted && window.history.state?.__PRIVATE_NEXTJS_INTERNALS_TREE && (C.pendingMpaPath = void 0, (0, f.dispatchAppRouterAction)({
          type: u.ACTION_RESTORE,
          url: new URL(window.location.href),
          historyState: window.history.state.__PRIVATE_NEXTJS_INTERNALS_TREE
        }));
      }
      return window.addEventListener("pageshow", e), () => {
        window.removeEventListener("pageshow", e);
      };
    }, []), (0, o.useEffect)(() => {
      function e(e) {
        let t = "reason" in e ? e.reason : e.error;
        if ((0, E.isRedirectError)(t)) {
          e.preventDefault();
          let n = (0, k.getURLFromRedirectError)(t);
          "push" === (0, k.getRedirectTypeFromError)(t) ? S.publicAppRouterInstance.push(n, {}) : S.publicAppRouterInstance.replace(n, {});
        }
      }
      return window.addEventListener("error", e), window.addEventListener("unhandledrejection", e), () => {
        window.removeEventListener("error", e), window.removeEventListener("unhandledrejection", e);
      };
    }, []);
    let {
      pushRef: P
    } = s;
    if (P.mpaNavigation) {
      if (C.pendingMpaPath !== d) {
        let e = window.location;
        P.pendingPush ? e.assign(d) : e.replace(d), C.pendingMpaPath = d;
      }
      throw g.unresolvedThenable;
    }
    (0, o.useEffect)(() => {
      let e = window.history.pushState.bind(window.history),
        t = window.history.replaceState.bind(window.history),
        n = e => {
          let t = window.location.href,
            n = window.history.state?.__PRIVATE_NEXTJS_INTERNALS_TREE;
          (0, o.startTransition)(() => {
            (0, f.dispatchAppRouterAction)({
              type: u.ACTION_RESTORE,
              url: new URL(e ?? t, t),
              historyState: n
            });
          });
        };
      window.history.pushState = function (t, r, l) {
        return t?.__NA || t?._N || (t = O(t), l && n(l)), e(t, r, l);
      }, window.history.replaceState = function (e, r, l) {
        return e?.__NA || e?._N || (e = O(e), l && n(l)), t(e, r, l);
      };
      let r = e => {
        if (e.state) {
          if (!e.state.__NA) return void window.location.reload();
          (0, o.startTransition)(() => {
            (0, S.dispatchTraverseAction)(window.location.href, e.state.__PRIVATE_NEXTJS_INTERNALS_TREE);
          });
        }
      };
      return window.addEventListener("popstate", r), () => {
        window.history.pushState = e, window.history.replaceState = t, window.removeEventListener("popstate", r);
      };
    }, []);
    let {
        cache: R,
        tree: M,
        nextUrl: I,
        focusAndScrollRef: D,
        previousNextUrl: F
      } = s,
      A = (0, o.useMemo)(() => (0, h.findHeadInCache)(R, M[1]), [R, M]),
      j = (0, o.useMemo)(() => (0, b.getSelectedParams)(M), [M]),
      U = (0, o.useMemo)(() => ({
        parentTree: M,
        parentCacheNode: R,
        parentSegmentPath: null,
        parentParams: {},
        parentLoadingData: null,
        debugNameContext: "/",
        url: d,
        isActive: !0
      }), [M, R, d]),
      B = (0, o.useMemo)(() => ({
        tree: M,
        focusAndScrollRef: D,
        nextUrl: I,
        previousNextUrl: F
      }), [M, D, I, F]);
    if (null !== A) {
      let [e, t, n] = A;
      l = (0, a.jsx)(z, {
        headCacheNode: e
      }, "u" < typeof window ? n : t);
    } else l = null;
    let V = (0, a.jsxs)(m.RedirectBoundary, {
      children: [l, (0, a.jsx)(N.RootLayoutBoundary, {
        children: R.rsc
      }), (0, a.jsx)(p.AppRouterAnnouncer, {
        tree: M
      })]
    });
    return V = (0, a.jsx)(x.default, {
      errorComponent: t[0],
      errorStyles: t[1],
      children: V
    }), (0, a.jsxs)(a.Fragment, {
      children: [(0, a.jsx)(T, {
        appRouterState: s
      }), null, (0, a.jsx)(c.NavigationPromisesContext.Provider, {
        value: null,
        children: (0, a.jsx)(c.PathParamsContext.Provider, {
          value: j,
          children: (0, a.jsx)(c.PathnameContext.Provider, {
            value: _,
            children: (0, a.jsx)(c.SearchParamsContext.Provider, {
              value: w,
              children: (0, a.jsx)(i.GlobalLayoutRouterContext.Provider, {
                value: B,
                children: (0, a.jsx)(i.AppRouterContext.Provider, {
                  value: S.publicAppRouterInstance,
                  children: (0, a.jsx)(i.LayoutRouterContext.Provider, {
                    value: U,
                    children: V
                  })
                })
              })
            })
          })
        })
      })]
    });
  }
  function R({
    actionQueue: e,
    globalErrorState: t,
    webSocket: n,
    staticIndicatorState: r
  }) {
    (0, w.useNavFailureHandler)();
    let l = (0, a.jsx)(L, {
      actionQueue: e,
      globalError: t,
      webSocket: n,
      staticIndicatorState: r
    });
    return (0, a.jsx)(x.default, {
      errorComponent: P.default,
      children: l
    });
  }
  ("function" == typeof n.default || "object" == typeof n.default && null !== n.default) && void 0 === n.default.__esModule && (Object.defineProperty(n.default, "__esModule", {
    value: !0
  }), Object.assign(n.default, n), t.exports = n.default);
}
