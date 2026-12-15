// Recovered factory; IDs 28458. Original names not inferred.
// Bundle: out/_next/static/chunks/0_-bx1iu8rlqz.js
(e, t, n) => {
  "use strict";

  e.i(5815), Object.defineProperty(n, "__esModule", {
    value: !0
  });
  var r = {
    isRecoverableError: function () {
      return c;
    },
    onRecoverableError: function () {
      return f;
    }
  };
  for (var l in r) Object.defineProperty(n, l, {
    enumerable: !0,
    get: r[l]
  });
  let a = e.r(36437),
    o = e.r(11698),
    i = a._(e.r(96108)),
    u = e.r(6703),
    s = new WeakSet();
  function c(e) {
    return s.has(e);
  }
  let f = e => {
    let t = (0, i.default)(e) && "cause" in e ? e.cause : e;
    (0, o.isBailoutToCSRError)(t) || (0, u.reportGlobalError)(t);
  };
  ("function" == typeof n.default || "object" == typeof n.default && null !== n.default) && void 0 === n.default.__esModule && (Object.defineProperty(n.default, "__esModule", {
    value: !0
  }), Object.assign(n.default, n), t.exports = n.default);
}
