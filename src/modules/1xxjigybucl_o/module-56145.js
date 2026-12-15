// Recovered factory; IDs 56145. Original names not inferred.
// Bundle: out/_next/static/chunks/1xxjigybucl_o.js
(e, t, r) => {
  "use strict";

  let n;
  e.i(5815), Object.defineProperty(r, "__esModule", {
    value: !0
  });
  var o = {
    getAssetToken: function () {
      return a;
    },
    getAssetTokenQuery: function () {
      return c;
    },
    getDeploymentId: function () {
      return u;
    },
    getDeploymentIdQuery: function () {
      return s;
    }
  };
  for (var i in o) Object.defineProperty(r, i, {
    enumerable: !0,
    get: o[i]
  });
  function u() {
    return n;
  }
  function s(e = !1) {
    let t = n;
    return t ? `${e ? "&" : "?"}dpl=${t}` : "";
  }
  function a() {
    return !1;
  }
  function c(e = !1) {
    return "";
  }
  "u" > typeof window ? (n = document.documentElement.dataset.dplId, delete document.documentElement.dataset.dplId) : n = void 0;
}
