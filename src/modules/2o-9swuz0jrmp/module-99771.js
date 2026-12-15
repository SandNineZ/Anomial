// Recovered factory; IDs 99771. Original names not inferred.
// Bundle: out/_next/static/chunks/2o-9swuz0jrmp.js
(e, t, r) => {
  "use strict";

  Object.defineProperty(r, "__esModule", {
    value: !0
  });
  var n = {
    HTTPAccessErrorStatus: function () {
      return l;
    },
    HTTP_ERROR_FALLBACK_ERROR_CODE: function () {
      return o;
    },
    getAccessFallbackErrorTypeByStatus: function () {
      return s;
    },
    getAccessFallbackHTTPStatus: function () {
      return c;
    },
    isHTTPAccessFallbackError: function () {
      return i;
    }
  };
  for (var a in n) Object.defineProperty(r, a, {
    enumerable: !0,
    get: n[a]
  });
  let l = {
      NOT_FOUND: 404,
      FORBIDDEN: 403,
      UNAUTHORIZED: 401
    },
    u = new Set(Object.values(l)),
    o = "NEXT_HTTP_ERROR_FALLBACK";
  function i(e) {
    if ("object" != typeof e || null === e || !("digest" in e) || "string" != typeof e.digest) return !1;
    let [t, r] = e.digest.split(";");
    return t === o && u.has(Number(r));
  }
  function c(e) {
    return Number(e.digest.split(";")[1]);
  }
  function s(e) {
    switch (e) {
      case 401:
        return "unauthorized";
      case 403:
        return "forbidden";
      case 404:
        return "not-found";
      default:
        return;
    }
  }
  ("function" == typeof r.default || "object" == typeof r.default && null !== r.default) && void 0 === r.default.__esModule && (Object.defineProperty(r.default, "__esModule", {
    value: !0
  }), Object.assign(r.default, r), t.exports = r.default);
}
