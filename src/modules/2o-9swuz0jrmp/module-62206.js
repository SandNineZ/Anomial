// Recovered factory; IDs 62206. Original names not inferred.
// Bundle: out/_next/static/chunks/2o-9swuz0jrmp.js
(e, t, r) => {
  "use strict";

  Object.defineProperty(r, "__esModule", {
    value: !0
  });
  var n = {
    UnknownDynamicStaleTime: function () {
      return o;
    },
    computeDynamicStaleAt: function () {
      return i;
    },
    invalidateBfCache: function () {
      return f;
    },
    readFromBFCache: function () {
      return y;
    },
    readFromBFCacheDuringRegularNavigation: function () {
      return _;
    },
    updateBFCacheEntryStaleAt: function () {
      return p;
    },
    writeHeadToBFCache: function () {
      return h;
    },
    writeToBFCache: function () {
      return d;
    }
  };
  for (var a in n) Object.defineProperty(r, a, {
    enumerable: !0,
    get: n[a]
  });
  let l = e.r(14341),
    u = e.r(86070),
    o = -1;
  function i(e, t) {
    return t !== o ? e + 1e3 * t : e + l.DYNAMIC_STALETIME_MS;
  }
  let c = (0, u.createCacheMap)(),
    s = 0;
  function f() {
    "u" > typeof window && s++;
  }
  function d(e, t, r, n, a, l, o, i) {
    if ("u" < typeof window) return;
    let f = {
      rsc: r,
      prefetchRsc: n,
      head: a,
      prefetchHead: l,
      bfcacheId: i,
      ref: null,
      size: 100,
      navigatedAt: e,
      staleAt: o,
      version: s,
      status: u.EntryStatus.Fulfilled
    };
    (0, u.setInCacheMap)(c, t, f, !1);
  }
  function h(e, t, r, n, a, l) {
    d(e, t, r, n, null, null, a, l);
  }
  function p(e, t) {
    if ("u" < typeof window) return;
    let r = (0, u.getFromCacheMap)(-1, s, c, e, !1, !1);
    null !== r && (r.staleAt = t);
  }
  function y(e) {
    return "u" < typeof window ? null : (0, u.getFromCacheMap)(-1, s, c, e, !1, !1);
  }
  function _(e, t) {
    return "u" < typeof window ? null : (0, u.getFromCacheMap)(e, s, c, t, !1, !1);
  }
  ("function" == typeof r.default || "object" == typeof r.default && null !== r.default) && void 0 === r.default.__esModule && (Object.defineProperty(r.default, "__esModule", {
    value: !0
  }), Object.assign(r.default, r), t.exports = r.default);
}
