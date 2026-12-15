// Recovered factory; IDs 84014. Original names not inferred.
// Bundle: out/_next/static/chunks/2o-9swuz0jrmp.js
(e, t, r) => {
  "use strict";

  Object.defineProperty(r, "__esModule", {
    value: !0
  });
  var n = {
    getRedirectError: function () {
      return i;
    },
    getRedirectStatusCodeFromError: function () {
      return h;
    },
    getRedirectTypeFromError: function () {
      return d;
    },
    getURLFromRedirectError: function () {
      return f;
    },
    permanentRedirect: function () {
      return s;
    },
    redirect: function () {
      return c;
    }
  };
  for (var a in n) Object.defineProperty(r, a, {
    enumerable: !0,
    get: n[a]
  });
  let l = e.r(92505),
    u = e.r(24231),
    o = e.r(91386);
  function i(e, t, r = l.RedirectStatusCode.TemporaryRedirect) {
    let n = Object.defineProperty(Error(u.REDIRECT_ERROR_CODE), "__NEXT_ERROR_CODE", {
      value: "E394",
      enumerable: !1,
      configurable: !0
    });
    return n.digest = `${u.REDIRECT_ERROR_CODE};${t};${e};${r};`, n;
  }
  function c(e, t) {
    throw i(e, t ??= o.actionAsyncStorage?.getStore()?.isAction ? "push" : "replace", l.RedirectStatusCode.TemporaryRedirect);
  }
  function s(e, t = "replace") {
    throw i(e, t, l.RedirectStatusCode.PermanentRedirect);
  }
  function f(e) {
    return (0, u.isRedirectError)(e) ? e.digest.split(";").slice(2, -2).join(";") : null;
  }
  function d(e) {
    if (!(0, u.isRedirectError)(e)) throw Object.defineProperty(Error("Not a redirect error"), "__NEXT_ERROR_CODE", {
      value: "E260",
      enumerable: !1,
      configurable: !0
    });
    return e.digest.split(";", 2)[1];
  }
  function h(e) {
    if (!(0, u.isRedirectError)(e)) throw Object.defineProperty(Error("Not a redirect error"), "__NEXT_ERROR_CODE", {
      value: "E260",
      enumerable: !1,
      configurable: !0
    });
    return Number(e.digest.split(";").at(-2));
  }
  ("function" == typeof r.default || "object" == typeof r.default && null !== r.default) && void 0 === r.default.__esModule && (Object.defineProperty(r.default, "__esModule", {
    value: !0
  }), Object.assign(r.default, r), t.exports = r.default);
}
