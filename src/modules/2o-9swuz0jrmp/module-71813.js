// Recovered factory; IDs 71813. Original names not inferred.
// Bundle: out/_next/static/chunks/2o-9swuz0jrmp.js
(e, t, r) => {
  "use strict";

  e.i(5815), Object.defineProperty(r, "__esModule", {
    value: !0
  });
  var n = {
    createMutableActionQueue: function () {
      return R;
    },
    dispatchNavigateAction: function () {
      return S;
    },
    dispatchTraverseAction: function () {
      return b;
    },
    getCurrentAppRouterState: function () {
      return m;
    },
    publicAppRouterInstance: function () {
      return T;
    }
  };
  for (var a in n) Object.defineProperty(r, a, {
    enumerable: !0,
    get: n[a]
  });
  let l = e.r(27772),
    u = e.r(48466),
    o = e.r(35356),
    i = e.r(69130),
    c = e.r(36352),
    s = e.r(30235);
  e.r(25126);
  let f = e.r(14737);
  e.r(48683), e.r(71421);
  let d = e.r(9720),
    h = e.r(83682),
    p = e.r(29679),
    y = e.r(85002),
    _ = e.r(89151);
  function g(e, t, r) {
    e.pending === t && (e.pending = t.next, null !== e.pending) ? v({
      actionQueue: e,
      action: e.pending,
      setState: r
    }) : null === e.pending && e.needsRefresh && (e.needsRefresh = !1, e.dispatch({
      type: l.ACTION_REFRESH
    }, r));
  }
  async function v({
    actionQueue: e,
    action: t,
    setState: r
  }) {
    let n = e.state;
    e.pending = t;
    let a = t.payload,
      u = e.action(n, a);
    function o(n) {
      if (t.discarded) {
        t.payload.type === l.ACTION_SERVER_ACTION && t.payload.didRevalidate && (e.needsRefresh = !0), g(e, t, r);
        return;
      }
      e.state = n, g(e, t, r), t.resolve(n);
    }
    (0, i.isThenable)(u) ? u.then(o, n => {
      g(e, t, r), t.reject(n);
    }) : o(u);
  }
  let E = null;
  function R(e) {
    let t = {
      state: e,
      dispatch: (e, r) => function (e, t, r) {
        let n = {
          resolve: r,
          reject: () => {}
        };
        if (t.type !== l.ACTION_RESTORE) {
          let e = new Promise((e, t) => {
            n = {
              resolve: e,
              reject: t
            };
          });
          (0, o.startTransition)(() => {
            r(e);
          });
        }
        let a = {
          payload: t,
          next: null,
          resolve: n.resolve,
          reject: n.reject
        };
        null === e.pending ? (e.last = a, v({
          actionQueue: e,
          action: a,
          setState: r
        })) : t.type === l.ACTION_NAVIGATE || t.type === l.ACTION_RESTORE ? (e.pending.discarded = !0, a.next = e.pending.next, e.last === e.pending && (e.last = a), v({
          actionQueue: e,
          action: a,
          setState: r
        })) : (null !== e.last && (e.last.next = a), e.last = a);
      }(t, e, r),
      action: async (e, t) => (0, u.reducer)(e, t),
      pending: null,
      last: null
    };
    if ("u" > typeof window) {
      if (null !== E) throw Object.defineProperty(Error("Internal Next.js Error: createMutableActionQueue was called more than once"), "__NEXT_ERROR_CODE", {
        value: "E624",
        enumerable: !1,
        configurable: !0
      });
      E = t;
    }
    return t;
  }
  function m() {
    return null !== E ? E.state : null;
  }
  function P() {
    if (null === E) throw Object.defineProperty(Error("Internal Next.js error: Router action dispatched before initialization."), "__NEXT_ERROR_CODE", {
      value: "E668",
      enumerable: !1,
      configurable: !0
    });
    return E;
  }
  function S(e, t, r, n, a, u) {
    if (a) for (let e of a) (0, o.addTransitionType)(e);
    let i = new URL((0, d.addBasePath)(e), location.href);
    (0, p.setLinkForCurrentNavigation)(n), (0, _.startRouterTransition)(e, t, P().state.tree, u), (0, f.dispatchAppRouterAction)({
      type: l.ACTION_NAVIGATE,
      url: i,
      isExternalUrl: (0, h.isExternalURL)(i),
      locationSearch: location.search,
      scrollBehavior: r,
      navigateType: t
    });
  }
  function b(e, t) {
    (0, _.startRouterTransition)(e, "traverse", P().state.tree, null), (0, f.dispatchAppRouterAction)({
      type: l.ACTION_RESTORE,
      url: new URL(e),
      historyState: t
    });
  }
  let T = {
    back: () => window.history.back(),
    forward: () => window.history.forward(),
    prefetch: (e, t) => {
      let r;
      if ((0, y.isJavaScriptURLString)(e)) throw Object.defineProperty(Error("Next.js has blocked a javascript: URL as a security precaution."), "__NEXT_ERROR_CODE", {
        value: "E978",
        enumerable: !1,
        configurable: !0
      });
      let n = P();
      switch (t?.kind ?? l.PrefetchKind.AUTO) {
        case l.PrefetchKind.AUTO:
          r = c.FetchStrategy.PPR;
          break;
        case l.PrefetchKind.FULL:
          r = c.FetchStrategy.Full;
          break;
        default:
          r = c.FetchStrategy.PPR;
      }
      (0, s.prefetch)(e, n.state.nextUrl, n.state.tree, r, t?.onInvalidate ?? null);
    },
    replace: (e, t) => {
      if ((0, y.isJavaScriptURLString)(e)) throw Object.defineProperty(Error("Next.js has blocked a javascript: URL as a security precaution."), "__NEXT_ERROR_CODE", {
        value: "E978",
        enumerable: !1,
        configurable: !0
      });
      (0, o.startTransition)(() => {
        S(e, "replace", t?.scroll === !1 ? l.ScrollBehavior.NoScroll : l.ScrollBehavior.Default, null, t?.transitionTypes, null);
      });
    },
    push: (e, t) => {
      if ((0, y.isJavaScriptURLString)(e)) throw Object.defineProperty(Error("Next.js has blocked a javascript: URL as a security precaution."), "__NEXT_ERROR_CODE", {
        value: "E978",
        enumerable: !1,
        configurable: !0
      });
      (0, o.startTransition)(() => {
        S(e, "push", t?.scroll === !1 ? l.ScrollBehavior.NoScroll : l.ScrollBehavior.Default, null, t?.transitionTypes, null);
      });
    },
    refresh: () => {
      (0, o.startTransition)(() => {
        (0, f.dispatchAppRouterAction)({
          type: l.ACTION_REFRESH
        });
      });
    },
    hmrRefresh: () => {
      throw Object.defineProperty(Error("hmrRefresh can only be used in development mode. Please use refresh instead."), "__NEXT_ERROR_CODE", {
        value: "E485",
        enumerable: !1,
        configurable: !0
      });
    },
    bfcacheId: "0"
  };
  "u" > typeof window && window.next && (window.next.router = T), ("function" == typeof r.default || "object" == typeof r.default && null !== r.default) && void 0 === r.default.__esModule && (Object.defineProperty(r.default, "__esModule", {
    value: !0
  }), Object.assign(r.default, r), t.exports = r.default);
}
