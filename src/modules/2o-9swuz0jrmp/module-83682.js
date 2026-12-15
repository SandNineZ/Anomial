// Recovered factory; IDs 83682. Original names not inferred.
// Bundle: out/_next/static/chunks/2o-9swuz0jrmp.js
(e, t, r) => {
  "use strict";

  e.i(5815), Object.defineProperty(r, "__esModule", {
    value: !0
  });
  var n = {
    createPrefetchURL: function () {
      return i;
    },
    isExternalURL: function () {
      return o;
    }
  };
  for (var a in n) Object.defineProperty(r, a, {
    enumerable: !0,
    get: n[a]
  });
  let l = e.r(26659),
    u = e.r(9720);
  function o(e) {
    return e.origin !== window.location.origin;
  }
  function i(e) {
    let t;
    if ((0, l.isBot)(window.navigator.userAgent)) return null;
    try {
      t = new URL((0, u.addBasePath)(e), window.location.href);
    } catch (t) {
      throw Object.defineProperty(Error(`Cannot prefetch '${e}' because it cannot be converted to a URL.`), "__NEXT_ERROR_CODE", {
        value: "E234",
        enumerable: !1,
        configurable: !0
      });
    }
    return o(t) ? null : t;
  }
  ("function" == typeof r.default || "object" == typeof r.default && null !== r.default) && void 0 === r.default.__esModule && (Object.defineProperty(r.default, "__esModule", {
    value: !0
  }), Object.assign(r.default, r), t.exports = r.default);
}
