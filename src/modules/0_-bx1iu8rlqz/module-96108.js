// Recovered factory; IDs 96108. Original names not inferred.
// Bundle: out/_next/static/chunks/0_-bx1iu8rlqz.js
(e, t, n) => {
  "use strict";

  e.i(5815), Object.defineProperty(n, "__esModule", {
    value: !0
  });
  var r = {
    default: function () {
      return o;
    },
    getProperError: function () {
      return i;
    }
  };
  for (var l in r) Object.defineProperty(n, l, {
    enumerable: !0,
    get: r[l]
  });
  let a = e.r(34723);
  function o(e) {
    return "object" == typeof e && null !== e && "name" in e && "message" in e;
  }
  function i(e) {
    let t;
    return o(e) ? e : Object.defineProperty(Error((0, a.isPlainObject)(e) ? (t = new WeakSet(), JSON.stringify(e, (e, n) => {
      if ("object" == typeof n && null !== n) {
        if (t.has(n)) return "[Circular]";
        t.add(n);
      }
      return n;
    })) : e + ""), "__NEXT_ERROR_CODE", {
      value: "E394",
      enumerable: !1,
      configurable: !0
    });
  }
}
