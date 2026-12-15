// Recovered factory; IDs 4035. Original names not inferred.
// Bundle: out/_next/static/chunks/3f_9glawe7qy6.js
(e, t, r) => {
  "use strict";

  Object.defineProperty(r, "__esModule", {
    value: !0
  }), Object.defineProperty(r, "ClientSegmentRoot", {
    enumerable: !0,
    get: function () {
      return o;
    }
  });
  let n = e.r(88752),
    l = e.r(29729),
    u = e.r(35356),
    a = e.r(50413);
  function o({
    Component: e,
    slots: t,
    serverProvidedParams: r
  }) {
    let d;
    if (null !== r) d = r.params;else {
      let e = (0, u.use)(l.LayoutRouterContext);
      d = null !== e ? e.parentParams : {};
    }
    let s = (0, a.createClientParams)(d);
    return (0, n.jsx)(e, {
      ...t,
      params: s
    });
  }
  ("function" == typeof r.default || "object" == typeof r.default && null !== r.default) && void 0 === r.default.__esModule && (Object.defineProperty(r.default, "__esModule", {
    value: !0
  }), Object.assign(r.default, r), t.exports = r.default);
}
