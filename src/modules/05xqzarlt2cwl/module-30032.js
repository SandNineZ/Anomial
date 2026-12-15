// Recovered factory; IDs 30032. Original names not inferred.
// Bundle: out/_next/static/chunks/05xqzarlt2cwl.js
(e, t, r) => {
  "use strict";

  e.i(5815), Object.defineProperty(r, "__esModule", {
    value: !0
  });
  var n = {
    default: function () {
      return c;
    },
    getImageProps: function () {
      return u;
    }
  };
  for (var i in n) Object.defineProperty(r, i, {
    enumerable: !0,
    get: n[i]
  });
  let a = e.r(36437),
    o = e.r(58719),
    l = e.r(82640),
    s = a._(e.r(87266));
  function u(e) {
    let {
      props: t
    } = (0, o.getImgProps)(e, {
      defaultLoader: s.default,
      imgConf: {
        deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
        imageSizes: [32, 48, 64, 96, 128, 256, 384],
        qualities: [75],
        path: "/_next/image",
        loader: "default",
        dangerouslyAllowSVG: !1,
        unoptimized: !0
      }
    });
    for (let [e, r] of Object.entries(t)) void 0 === r && delete t[e];
    return {
      props: t
    };
  }
  let c = l.Image;
}
