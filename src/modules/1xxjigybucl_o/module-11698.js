// Recovered factory; IDs 11698. Original names not inferred.
// Bundle: out/_next/static/chunks/1xxjigybucl_o.js
(e, t, r) => {
  "use strict";

  Object.defineProperty(r, "__esModule", {
    value: !0
  });
  var n = {
    BailoutToCSRError: function () {
      return u;
    },
    isBailoutToCSRError: function () {
      return s;
    }
  };
  for (var o in n) Object.defineProperty(r, o, {
    enumerable: !0,
    get: n[o]
  });
  let i = "BAILOUT_TO_CLIENT_SIDE_RENDERING";
  class u extends Error {
    constructor(e) {
      super(`Bail out to client-side rendering: ${e}`), this.reason = e, this.digest = i;
    }
  }
  function s(e) {
    return "object" == typeof e && null !== e && "digest" in e && e.digest === i;
  }
}
