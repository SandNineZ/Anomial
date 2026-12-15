// Recovered factory; IDs 63538. Original names not inferred.
// Bundle: out/_next/static/chunks/2o-9swuz0jrmp.js
(e, t, r) => {
  "use strict";

  e.i(5815), Object.defineProperty(r, "__esModule", {
    value: !0
  });
  var n = {
    ReadonlyURLSearchParams: function () {
      return o.ReadonlyURLSearchParams;
    },
    RedirectType: function () {
      return d.RedirectType;
    },
    ServerInsertedHTMLContext: function () {
      return s.ServerInsertedHTMLContext;
    },
    forbidden: function () {
      return d.forbidden;
    },
    notFound: function () {
      return d.notFound;
    },
    permanentRedirect: function () {
      return d.permanentRedirect;
    },
    redirect: function () {
      return d.redirect;
    },
    unauthorized: function () {
      return d.unauthorized;
    },
    unstable_isUnrecognizedActionError: function () {
      return f.unstable_isUnrecognizedActionError;
    },
    unstable_rethrow: function () {
      return d.unstable_rethrow;
    },
    useParams: function () {
      return E;
    },
    usePathname: function () {
      return g;
    },
    useRouter: function () {
      return v;
    },
    useSearchParams: function () {
      return _;
    },
    useSelectedLayoutSegment: function () {
      return m;
    },
    useSelectedLayoutSegments: function () {
      return R;
    },
    useServerInsertedHTML: function () {
      return s.useServerInsertedHTML;
    }
  };
  for (var a in n) Object.defineProperty(r, a, {
    enumerable: !0,
    get: n[a]
  });
  let l = e.r(56421)._(e.r(35356)),
    u = e.r(29729),
    o = e.r(23001),
    i = e.r(43298),
    c = e.r(60958),
    s = e.r(43182),
    f = e.r(4736),
    d = e.r(8246),
    {
      instrumentParamsForClientValidation: h,
      instrumentSearchParamsForClientValidation: p,
      expectCompleteParamsInClientValidation: y
    } = {};
  function _() {
    c.useDynamicSearchParams?.("useSearchParams()");
    let e = (0, l.useContext)(o.SearchParamsContext);
    return (0, l.useMemo)(() => e ? new o.ReadonlyURLSearchParams(e) : null, [e]);
  }
  function g() {
    return c.useDynamicRouteParams?.("usePathname()"), (0, l.useContext)(o.PathnameContext);
  }
  function v() {
    let e = (0, l.useContext)(u.AppRouterContext);
    if (null === e) throw Object.defineProperty(Error("invariant expected app router to be mounted"), "__NEXT_ERROR_CODE", {
      value: "E238",
      enumerable: !1,
      configurable: !0
    });
    let t = (0, l.useContext)(u.LayoutRouterContext),
      r = t?.parentCacheNode.bfcacheId ?? 0;
    return (0, l.useMemo)(() => ({
      back: e.back,
      forward: e.forward,
      refresh: e.refresh,
      hmrRefresh: e.hmrRefresh,
      push: e.push,
      replace: e.replace,
      prefetch: e.prefetch,
      experimental_gesturePush: e.experimental_gesturePush,
      bfcacheId: "_b_" + r + "_"
    }), [e, r]);
  }
  function E() {
    return c.useDynamicRouteParams?.("useParams()"), (0, l.useContext)(o.PathParamsContext);
  }
  function R(e = "children") {
    c.useDynamicRouteParams?.("useSelectedLayoutSegments()");
    let t = (0, l.useContext)(u.LayoutRouterContext);
    return t ? (0, i.getSelectedLayoutSegmentPath)(t.parentTree, e) : null;
  }
  function m(e = "children") {
    c.useDynamicRouteParams?.("useSelectedLayoutSegment()"), (0, l.useContext)(o.NavigationPromisesContext);
    let t = R(e);
    return (0, i.computeSelectedLayoutSegment)(t, e);
  }
  ("function" == typeof r.default || "object" == typeof r.default && null !== r.default) && void 0 === r.default.__esModule && (Object.defineProperty(r.default, "__esModule", {
    value: !0
  }), Object.assign(r.default, r), t.exports = r.default);
}
