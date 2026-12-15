// Recovered factory; IDs 8342. Original names not inferred.
// Bundle: out/_next/static/chunks/0_-bx1iu8rlqz.js
(e, t, n) => {
  "use strict";

  let r, l, a, o;
  e.i(5815), Object.defineProperty(n, "__esModule", {
    value: !0
  }), Object.defineProperty(n, "hydrate", {
    enumerable: !0,
    get: function () {
      return U;
    }
  });
  let i = e.r(36437),
    u = e.r(88752);
  e.r(33240);
  let s = i._(e.r(92092)),
    c = i._(e.r(35356)),
    f = e.r(67411),
    d = e.r(37615),
    p = e.r(28458),
    m = e.r(34344),
    h = e.r(80951),
    g = e.r(1080),
    v = e.r(71813),
    y = i._(e.r(34468)),
    b = e.r(87828);
  e.r(29729);
  let w = e.r(5679),
    S = e.r(56145),
    k = e.r(30240),
    E = e.r(89151),
    _ = f.createFromReadableStream,
    x = f.createFromFetch,
    P = document,
    N = self.__next_instant_test ? self.__next_instant_test : void 0,
    C = new TextEncoder(),
    T = !1,
    O = !1,
    z = null;
  function L(e) {
    if (0 === e[0]) a = [];else if (1 === e[0]) {
      if (!a) throw Object.defineProperty(Error("Unexpected server data: missing bootstrap script."), "__NEXT_ERROR_CODE", {
        value: "E18",
        enumerable: !1,
        configurable: !0
      });
      o ? o.enqueue(C.encode(e[1])) : a.push(e[1]);
    } else if (2 === e[0]) z = e[1];else if (3 === e[0]) {
      if (!a) throw Object.defineProperty(Error("Unexpected server data: missing bootstrap script."), "__NEXT_ERROR_CODE", {
        value: "E18",
        enumerable: !1,
        configurable: !0
      });
      let n = atob(e[1]),
        r = new Uint8Array(n.length);
      for (var t = 0; t < n.length; t++) r[t] = n.charCodeAt(t);
      o ? o.enqueue(r) : a.push(r);
    }
  }
  let R = function () {
    o && !O && (o.close(), O = !0, a = void 0), T = !0;
  };
  "loading" === document.readyState ? document.addEventListener("DOMContentLoaded", R, !1) : setTimeout(R);
  let M = self.__next_f = self.__next_f || [];
  M.forEach(L), M.length = 0, M.push = L;
  let I = new ReadableStream({
    start(e) {
      a && (a.forEach(t => {
        e.enqueue("string" == typeof t ? C.encode(t) : t);
      }), T && !O) && (null === e.desiredSize || e.desiredSize < 0 ? N || e.error(Object.defineProperty(Error("The connection to the page was unexpectedly closed, possibly due to the stop button being clicked, loss of Wi-Fi, or an unstable internet connection."), "__NEXT_ERROR_CODE", {
        value: "E117",
        enumerable: !1,
        configurable: !0
      })) : e.close(), O = !0, a = void 0), o = e;
    }
  });
  if (N) l = Promise.resolve(x(N, {
    callServer: h.callServer,
    findSourceMapURL: g.findSourceMapURL,
    debugChannel: r,
    unstable_allowPartialStream: !0
  })).then(async e => (0, w.createInitialRSCPayloadFromFallbackPrerender)(await N, e));else if (window.__NEXT_CLIENT_RESUME) {
    let e = window.__NEXT_CLIENT_RESUME;
    l = Promise.resolve(x(e, {
      callServer: h.callServer,
      findSourceMapURL: g.findSourceMapURL,
      debugChannel: r
    })).then(async t => (0, w.createInitialRSCPayloadFromFallbackPrerender)(await e, t));
  } else l = _(I, {
    callServer: h.callServer,
    findSourceMapURL: g.findSourceMapURL,
    debugChannel: r,
    startTime: 0
  });
  function D({
    initialRSCPayload: e,
    actionQueue: t,
    webSocket: n,
    staticIndicatorState: r
  }) {
    return (0, u.jsx)(y.default, {
      actionQueue: t,
      globalErrorState: e.G,
      webSocket: n,
      staticIndicatorState: r
    });
  }
  let F = c.default.StrictMode;
  function A({
    children: e
  }) {
    return e;
  }
  let j = {
    onDefaultTransitionIndicator: function () {
      return () => {};
    },
    onRecoverableError: p.onRecoverableError,
    onCaughtError: m.onCaughtError,
    onUncaughtError: m.onUncaughtError
  };
  async function U(e, t) {
    let n,
      r,
      a = await l;
    a.b ? (0, k.setNavigationBuildId)(a.b) : (0, k.setNavigationBuildId)((0, S.getDeploymentId)()), (0, E.initializeRouterTransitionModules)(e);
    let o = Date.now(),
      i = (0, v.createMutableActionQueue)((0, b.createInitialRouterState)({
        navigatedAt: o,
        initialRSCPayload: a,
        initialFlightStreamForCache: null,
        location: window.location
      })),
      f = (0, u.jsx)(F, {
        children: (0, u.jsx)(d.HeadManagerContext.Provider, {
          value: {
            appDir: !0
          },
          children: (0, u.jsx)(A, {
            children: (0, u.jsx)(D, {
              initialRSCPayload: a,
              actionQueue: i,
              webSocket: r,
              staticIndicatorState: n
            })
          })
        })
      });
    "__next_error__" === document.documentElement.id ? s.default.createRoot(P, j).render(f) : c.default.startTransition(() => {
      s.default.hydrateRoot(P, f, {
        ...j,
        formState: z
      });
    });
  }
  ("function" == typeof n.default || "object" == typeof n.default && null !== n.default) && void 0 === n.default.__esModule && (Object.defineProperty(n.default, "__esModule", {
    value: !0
  }), Object.assign(n.default, n), t.exports = n.default);
}
