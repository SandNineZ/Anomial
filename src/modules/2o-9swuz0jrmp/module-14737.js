// Recovered factory; IDs 14737. Original names not inferred.
// Bundle: out/_next/static/chunks/2o-9swuz0jrmp.js
(e, t, r) => {
  "use strict";

  e.i(5815), Object.defineProperty(r, "__esModule", {
    value: !0
  });
  var n = {
    dispatchAppRouterAction: function () {
      return c;
    },
    dispatchGestureState: function () {
      return f;
    },
    refreshOnInstantNavigationUnlock: function () {
      return i;
    },
    useActionQueue: function () {
      return d;
    }
  };
  for (var a in n) Object.defineProperty(r, a, {
    enumerable: !0,
    get: n[a]
  });
  let l = e.r(56421)._(e.r(35356)),
    u = e.r(69130);
  e.r(27772);
  let o = null;
  function i() {}
  function c(e) {
    if (null === o) throw Object.defineProperty(Error("Internal Next.js error: Router action dispatched before initialization."), "__NEXT_ERROR_CODE", {
      value: "E668",
      enumerable: !1,
      configurable: !0
    });
    o(e);
  }
  let s = null;
  function f(e) {
    if (null === s) throw Object.defineProperty(Error("Internal Next.js error: Router action dispatched before initialization."), "__NEXT_ERROR_CODE", {
      value: "E668",
      enumerable: !1,
      configurable: !0
    });
    s(e);
  }
  function d(e) {
    let [t, r] = l.default.useState(e.state),
      [n, a] = (0, l.useOptimistic)(t);
    "u" > typeof window && (s = a), "u" > typeof window && (o = t => e.dispatch(t, r));
    let i = (0, l.useMemo)(() => n, [n]);
    return (0, u.isThenable)(i) ? (0, l.use)(i) : i;
  }
  ("function" == typeof r.default || "object" == typeof r.default && null !== r.default) && void 0 === r.default.__esModule && (Object.defineProperty(r.default, "__esModule", {
    value: !0
  }), Object.assign(r.default, r), t.exports = r.default);
}
