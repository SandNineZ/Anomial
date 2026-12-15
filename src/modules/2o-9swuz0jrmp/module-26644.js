// Recovered factory; IDs 26644. Original names not inferred.
// Bundle: out/_next/static/chunks/2o-9swuz0jrmp.js
(e, t, r) => {
  "use strict";

  Object.defineProperty(r, "__esModule", {
    value: !0
  });
  var n = {
    SERVER_REFERENCE_ID_LENGTH: function () {
      return l;
    },
    extractInfoFromServerReferenceId: function () {
      return o;
    },
    mightBeServerReferenceId: function () {
      return u;
    },
    omitUnusedArgs: function () {
      return i;
    }
  };
  for (var a in n) Object.defineProperty(r, a, {
    enumerable: !0,
    get: n[a]
  });
  let l = 42;
  function u(e) {
    return e.length === l;
  }
  function o(e) {
    let t = parseInt(e.slice(0, 2), 16),
      r = t >> 1 & 63,
      n = Array(6);
    for (let e = 0; e < 6; e++) {
      let t = r >> 5 - e & 1;
      n[e] = 1 === t;
    }
    return {
      type: 1 == (t >> 7 & 1) ? "use-cache" : "server-action",
      usedArgs: n,
      hasRestArgs: 1 == (1 & t)
    };
  }
  function i(e, t) {
    let r = Array(e.length),
      n = 0;
    for (let a = 0; a < e.length; a++) (a < 6 && t.usedArgs[a] || a >= 6 && t.hasRestArgs) && (r[a] = e[a], n = a + 1);
    return r.length = n, r;
  }
}
