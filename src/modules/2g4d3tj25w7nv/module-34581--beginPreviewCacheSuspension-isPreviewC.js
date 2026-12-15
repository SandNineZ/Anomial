// Recovered factory; IDs 34581. Original names not inferred.
// Bundle: out/_next/static/chunks/2g4d3tj25w7nv.js
e => {
  "use strict";

  let t = 0;
  e.s(["beginPreviewCacheSuspension", 0, function () {
    t += 1;
    let e = !1;
    return () => {
      e || (e = !0, t = Math.max(0, t - 1));
    };
  }, "isPreviewCacheSuspended", 0, function () {
    return t > 0;
  }]);
}
