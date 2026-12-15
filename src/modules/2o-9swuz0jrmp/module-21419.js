// Recovered factory; IDs 21419. Original names not inferred.
// Bundle: out/_next/static/chunks/2o-9swuz0jrmp.js
(e, t, r) => {
  "use strict";

  Object.defineProperty(r, "__esModule", {
    value: !0
  });
  var n = {
    cleanup: function () {
      return h;
    },
    deleteFromLru: function () {
      return f;
    },
    lruPut: function () {
      return c;
    },
    updateLruSize: function () {
      return s;
    }
  };
  for (var a in n) Object.defineProperty(r, a, {
    enumerable: !0,
    get: n[a]
  });
  let l = e.r(86070),
    u = e.r(42318),
    o = null,
    i = 0;
  function c(e) {
    if (o === e) return;
    let t = e.prev,
      r = e.next;
    if (null === r || null === t ? (i += e.size, d()) : (t.next = r, r.prev = t), null === o) e.prev = e, e.next = e;else {
      let t = o.prev;
      e.prev = t, null !== t && (t.next = e), e.next = o, o.prev = e;
    }
    o = e;
  }
  function s(e, t) {
    let r = e.size;
    e.size = t, null !== e.next && (i = i - r + t, d());
  }
  function f(e) {
    let t = e.next,
      r = e.prev;
    null !== t && null !== r && (i -= e.size, e.next = null, e.prev = null, o === e ? t === o ? o = null : (o = t, r.next = t, t.prev = r) : (r.next = t, t.prev = r));
  }
  function d() {
    i <= 0x3200000 || (0, u.pingPrefetchScheduler)();
  }
  function h() {
    if (!(i <= 0x3200000)) for (; i > 0x2d00000 && null !== o;) {
      let e = o.prev;
      null !== e && (0, l.deleteMapEntry)(e);
    }
  }
  ("function" == typeof r.default || "object" == typeof r.default && null !== r.default) && void 0 === r.default.__esModule && (Object.defineProperty(r.default, "__esModule", {
    value: !0
  }), Object.assign(r.default, r), t.exports = r.default);
}
