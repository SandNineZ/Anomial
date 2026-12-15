// Recovered factory; IDs 68303. Original names not inferred.
// Bundle: out/_next/static/chunks/2o-9swuz0jrmp.js
(e, t, r) => {
  "use strict";

  Object.defineProperty(r, "__esModule", {
    value: !0
  });
  var n = {
    compareAppPaths: function () {
      return i;
    },
    normalizeAppPath: function () {
      return o;
    },
    normalizeRscURL: function () {
      return c;
    }
  };
  for (var a in n) Object.defineProperty(r, a, {
    enumerable: !0,
    get: n[a]
  });
  let l = e.r(84308),
    u = e.r(43298);
  function o(e) {
    return (0, l.ensureLeadingSlash)(e.split("/").reduce((e, t, r, n) => !t || (0, u.isGroupSegment)(t) || "@" === t[0] || ("page" === t || "route" === t) && r === n.length - 1 ? e : `${e}/${t}`, ""));
  }
  function i(e, t) {
    let r = e.includes("/@"),
      n = t.includes("/@");
    return r && !n ? -1 : !r && n ? 1 : e.localeCompare(t);
  }
  function c(e) {
    return e.replace(/\.rsc($|\?)/, "$1");
  }
}
