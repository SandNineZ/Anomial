// Recovered factory; IDs 98265. Original names not inferred.
// Bundle: out/_next/static/chunks/05xqzarlt2cwl.js
(e, t, r) => {
  "use strict";

  Object.defineProperty(r, "__esModule", {
    value: !0
  }), Object.defineProperty(r, "default", {
    enumerable: !0,
    get: function () {
      return u;
    }
  });
  let n = e.r(88752),
    i = e.r(35356),
    a = e.r(96445),
    o = e.r(33599);
  function l(e) {
    return {
      default: e && "default" in e ? e.default : e
    };
  }
  let s = {
      loader: () => Promise.resolve(l(() => null)),
      loading: null,
      ssr: !0
    },
    u = function (e) {
      let t = {
          ...s,
          ...e
        },
        r = (0, i.lazy)(() => t.loader().then(l)),
        u = t.loading;
      function c(e) {
        let l = u ? (0, n.jsx)(u, {
            isLoading: !0,
            pastDelay: !0,
            error: null
          }) : null,
          s = !t.ssr || !!t.loading,
          c = s ? i.Suspense : i.Fragment,
          d = t.ssr ? (0, n.jsxs)(n.Fragment, {
            children: ["u" < typeof window ? (0, n.jsx)(o.PreloadChunks, {
              moduleIds: t.modules
            }) : null, (0, n.jsx)(r, {
              ...e
            })]
          }) : (0, n.jsx)(a.BailoutToCSR, {
            reason: "next/dynamic",
            children: (0, n.jsx)(r, {
              ...e
            })
          });
        return (0, n.jsx)(c, {
          ...(s ? {
            fallback: l
          } : {}),
          children: d
        });
      }
      return c.displayName = "LoadableComponent", c;
    };
}
