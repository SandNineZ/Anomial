// Recovered factory; IDs 33599. Original names not inferred.
// Bundle: out/_next/static/chunks/05xqzarlt2cwl.js
(e, t, r) => {
  "use strict";

  Object.defineProperty(r, "__esModule", {
    value: !0
  }), Object.defineProperty(r, "PreloadChunks", {
    enumerable: !0,
    get: function () {
      return s;
    }
  });
  let n = e.r(88752),
    i = e.r(31284),
    a = e.r(35316),
    o = e.r(3374),
    l = e.r(56145);
  function s({
    moduleIds: e
  }) {
    if ("u" > typeof window) return null;
    let t = a.workAsyncStorage.getStore();
    if (void 0 === t) return null;
    let r = [];
    if (t.reactLoadableManifest && e) {
      let n = t.reactLoadableManifest;
      for (let t of e) {
        if (!n[t]) continue;
        let e = n[t].files;
        r.push(...e);
      }
    }
    if (0 === r.length) return null;
    let u = (0, l.getAssetTokenQuery)();
    return (0, n.jsx)(n.Fragment, {
      children: r.map(e => {
        let r = `${t.assetPrefix}/_next/${(0, o.encodeURIPath)(e)}${u}`;
        return e.endsWith(".css") ? (0, n.jsx)("link", {
          precedence: "dynamic",
          href: r,
          rel: "stylesheet",
          as: "style",
          nonce: t.nonce
        }, e) : ((0, i.preload)(r, {
          as: "script",
          fetchPriority: "low",
          nonce: t.nonce
        }), null);
      })
    });
  }
}
