// Recovered factory; IDs 17132. Original names not inferred.
// Bundle: out/_next/static/chunks/1xxjigybucl_o.js
(e, t, r) => {
  "use strict";

  Object.defineProperty(r, "__esModule", {
    value: !0
  }), Object.defineProperty(r, "handleISRError", {
    enumerable: !0,
    get: function () {
      return o;
    }
  });
  let n = e.r(91386);
  function o({
    error: e
  }) {
    if (n.workAsyncStorage) {
      let t = n.workAsyncStorage.getStore();
      if (t?.isStaticGeneration) throw e && console.error(e), e;
    }
  }
  ("function" == typeof r.default || "object" == typeof r.default && null !== r.default) && void 0 === r.default.__esModule && (Object.defineProperty(r.default, "__esModule", {
    value: !0
  }), Object.assign(r.default, r), t.exports = r.default);
}
