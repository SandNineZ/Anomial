// Recovered factory; IDs 43298. Original names not inferred.
// Bundle: out/_next/static/chunks/2o-9swuz0jrmp.js
(e, t, r) => {
  "use strict";

  Object.defineProperty(r, "__esModule", {
    value: !0
  });
  var n = {
    DEFAULT_SEGMENT_KEY: function () {
      return f;
    },
    NOT_FOUND_SEGMENT_KEY: function () {
      return d;
    },
    PAGE_SEGMENT_KEY: function () {
      return s;
    },
    addSearchParamsIfPageSegment: function () {
      return i;
    },
    computeSelectedLayoutSegment: function () {
      return c;
    },
    getSegmentValue: function () {
      return l;
    },
    getSelectedLayoutSegmentPath: function () {
      return function e(t, r, n = !0, a = []) {
        let u;
        if (n) u = t[1][r];else {
          let e = t[1];
          u = e.children ?? Object.values(e)[0];
        }
        if (!u) return a;
        let o = l(u[0]);
        return !o || o.startsWith(s) ? a : (a.push(o), e(u, r, !1, a));
      };
    },
    isGroupSegment: function () {
      return u;
    },
    isParallelRouteSegment: function () {
      return o;
    }
  };
  for (var a in n) Object.defineProperty(r, a, {
    enumerable: !0,
    get: n[a]
  });
  function l(e) {
    return Array.isArray(e) ? e[1] : e;
  }
  function u(e) {
    return "(" === e[0] && e.endsWith(")");
  }
  function o(e) {
    return e.startsWith("@") && "@children" !== e;
  }
  function i(e, t) {
    if (e.includes(s)) {
      let e = JSON.stringify(t);
      return "{}" !== e ? s + "?" + e : s;
    }
    return e;
  }
  function c(e, t) {
    if (!e || 0 === e.length) return null;
    let r = "children" === t ? e[0] : e[e.length - 1];
    return r === f ? null : r;
  }
  let s = "__PAGE__",
    f = "__DEFAULT__",
    d = "/_not-found";
}
