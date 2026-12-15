// Recovered factory; IDs 23001. Original names not inferred.
// Bundle: out/_next/static/chunks/2o-9swuz0jrmp.js
(e, t, r) => {
  "use strict";

  e.i(5815), Object.defineProperty(r, "__esModule", {
    value: !0
  });
  var n = {
    NavigationPromisesContext: function () {
      return s;
    },
    PathParamsContext: function () {
      return c;
    },
    PathnameContext: function () {
      return i;
    },
    ReadonlyURLSearchParams: function () {
      return u.ReadonlyURLSearchParams;
    },
    SearchParamsContext: function () {
      return o;
    },
    createDevToolsInstrumentedPromise: function () {
      return f;
    }
  };
  for (var a in n) Object.defineProperty(r, a, {
    enumerable: !0,
    get: n[a]
  });
  let l = e.r(35356),
    u = e.r(41202),
    o = (0, l.createContext)(null),
    i = (0, l.createContext)(null),
    c = (0, l.createContext)(null),
    s = (0, l.createContext)(null);
  function f(e, t) {
    let r = Promise.resolve(t);
    return r.status = "fulfilled", r.value = t, r.displayName = `${e} (SSR)`, r;
  }
}
