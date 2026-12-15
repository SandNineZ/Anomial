// Recovered factory; IDs 60427. Original names not inferred.
// Bundle: out/_next/static/chunks/3f_9glawe7qy6.js
(e, t, r) => {
  "use strict";

  function n(e, t = {}) {
    if (t.onlyHashChange) return void e();
    let r = document.documentElement;
    if ("smooth" !== r.dataset.scrollBehavior) return void e();
    let l = r.style.scrollBehavior;
    r.style.scrollBehavior = "auto", t.dontForceLayout || r.getClientRects(), e(), r.style.scrollBehavior = l;
  }
  e.i(5815), Object.defineProperty(r, "__esModule", {
    value: !0
  }), Object.defineProperty(r, "disableSmoothScrollDuringRouteTransition", {
    enumerable: !0,
    get: function () {
      return n;
    }
  });
}
