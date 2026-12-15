// Recovered factory; IDs 89151. Original names not inferred.
// Bundle: out/_next/static/chunks/2o-9swuz0jrmp.js
(e, t, r) => {
  "use strict";

  e.i(5815), Object.defineProperty(r, "__esModule", {
    value: !0
  });
  var n = {
    initializeRouterTransitionModules: function () {
      return u;
    },
    startRouterTransition: function () {
      return o;
    }
  };
  for (var a in n) Object.defineProperty(r, a, {
    enumerable: !0,
    get: n[a]
  });
  e.r(43298), e.r(78627);
  let l = [];
  function u(e) {
    l = e.filter(e => null != e);
  }
  function o(e, t, r, n) {
    for (let r of l) try {
      let n;
      n = r, n.onRouterTransitionStart?.(e, t, null);
    } catch (e) {
      console.error("An instrumentation-client router transition hook failed", e);
    }
  }
  ("function" == typeof r.default || "object" == typeof r.default && null !== r.default) && void 0 === r.default.__esModule && (Object.defineProperty(r.default, "__esModule", {
    value: !0
  }), Object.assign(r.default, r), t.exports = r.default);
}
