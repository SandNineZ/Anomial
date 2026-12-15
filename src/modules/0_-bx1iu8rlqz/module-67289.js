// Recovered factory; IDs 67289. Original names not inferred.
// Bundle: out/_next/static/chunks/0_-bx1iu8rlqz.js
(e, t, n) => {
  "use strict";

  Object.defineProperty(n, "__esModule", {
    value: !0
  }), Object.defineProperty(n, "default", {
    enumerable: !0,
    get: function () {
      return s;
    }
  });
  let r = e.r(36437),
    l = e.r(88752);
  e.r(35356);
  let a = r._(e.r(61134)),
    o = e.r(10933),
    i = e.r(26659),
    u = "u" > typeof window && (0, i.isBot)(window.navigator.userAgent);
  function s({
    children: e,
    errorComponent: t,
    errorStyles: n,
    errorScripts: r
  }) {
    return u ? (0, l.jsx)(a.default, {
      children: e
    }) : (0, l.jsx)(o.ErrorBoundary, {
      errorComponent: t,
      errorStyles: n,
      errorScripts: r,
      children: e
    });
  }
  ("function" == typeof n.default || "object" == typeof n.default && null !== n.default) && void 0 === n.default.__esModule && (Object.defineProperty(n.default, "__esModule", {
    value: !0
  }), Object.assign(n.default, n), t.exports = n.default);
}
