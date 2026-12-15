// Recovered factory; IDs 94361. Original names not inferred.
// Bundle: out/_next/static/chunks/2o-9swuz0jrmp.js
(e, t, r) => {
  "use strict";

  Object.defineProperty(r, "__esModule", {
    value: !0
  }), Object.defineProperty(r, "notFound", {
    enumerable: !0,
    get: function () {
      return l;
    }
  });
  let n = e.r(99771),
    a = `${n.HTTP_ERROR_FALLBACK_ERROR_CODE};404`;
  function l() {
    let e = Object.defineProperty(Error(a), "__NEXT_ERROR_CODE", {
      value: "E1041",
      enumerable: !1,
      configurable: !0
    });
    throw e.digest = a, e;
  }
  ("function" == typeof r.default || "object" == typeof r.default && null !== r.default) && void 0 === r.default.__esModule && (Object.defineProperty(r.default, "__esModule", {
    value: !0
  }), Object.assign(r.default, r), t.exports = r.default);
}
