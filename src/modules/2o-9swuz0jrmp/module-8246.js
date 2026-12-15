// Recovered factory; IDs 8246. Original names not inferred.
// Bundle: out/_next/static/chunks/2o-9swuz0jrmp.js
(e, t, r) => {
  "use strict";

  Object.defineProperty(r, "__esModule", {
    value: !0
  });
  var n = {
    ReadonlyURLSearchParams: function () {
      return l.ReadonlyURLSearchParams;
    },
    RedirectType: function () {
      return d;
    },
    forbidden: function () {
      return i.forbidden;
    },
    notFound: function () {
      return o.notFound;
    },
    permanentRedirect: function () {
      return u.permanentRedirect;
    },
    redirect: function () {
      return u.redirect;
    },
    unauthorized: function () {
      return c.unauthorized;
    },
    unstable_isUnrecognizedActionError: function () {
      return f;
    },
    unstable_rethrow: function () {
      return s.unstable_rethrow;
    }
  };
  for (var a in n) Object.defineProperty(r, a, {
    enumerable: !0,
    get: n[a]
  });
  let l = e.r(41202),
    u = e.r(84014),
    o = e.r(94361),
    i = e.r(41948),
    c = e.r(73946),
    s = e.r(20309);
  function f() {
    throw Object.defineProperty(Error("`unstable_isUnrecognizedActionError` can only be used on the client."), "__NEXT_ERROR_CODE", {
      value: "E776",
      enumerable: !1,
      configurable: !0
    });
  }
  let d = {
    push: "push",
    replace: "replace"
  };
  ("function" == typeof r.default || "object" == typeof r.default && null !== r.default) && void 0 === r.default.__esModule && (Object.defineProperty(r.default, "__esModule", {
    value: !0
  }), Object.assign(r.default, r), t.exports = r.default);
}
