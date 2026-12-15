// Recovered factory; IDs 49073. Original names not inferred.
// Bundle: out/_next/static/chunks/2o-9swuz0jrmp.js
(e, t, r) => {
  "use strict";

  Object.defineProperty(r, "__esModule", {
    value: !0
  }), Object.defineProperty(r, "addPathPrefix", {
    enumerable: !0,
    get: function () {
      return a;
    }
  });
  let n = e.r(57164);
  function a(e, t) {
    if (!e.startsWith("/") || !t) return e;
    let {
      pathname: r,
      query: a,
      hash: l
    } = (0, n.parsePath)(e);
    return `${t}${r}${a}${l}`;
  }
}
