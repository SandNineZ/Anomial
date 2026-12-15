// Recovered factory; IDs 97935. Original names not inferred.
// Bundle: out/_next/static/chunks/2o-9swuz0jrmp.js
(e, t, r) => {
  "use strict";

  Object.defineProperty(r, "__esModule", {
    value: !0
  }), Object.defineProperty(r, "pathHasPrefix", {
    enumerable: !0,
    get: function () {
      return a;
    }
  });
  let n = e.r(57164);
  function a(e, t) {
    if ("string" != typeof e) return !1;
    let {
      pathname: r
    } = (0, n.parsePath)(e);
    return r === t || r.startsWith(t + "/");
  }
}
