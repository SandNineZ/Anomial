// Recovered factory; IDs 56958. Original names not inferred.
// Bundle: out/_next/static/chunks/05xqzarlt2cwl.js
(e, t, r) => {
  "use strict";

  Object.defineProperty(r, "__esModule", {
    value: !0
  });
  var n = {
    VALID_LOADERS: function () {
      return a;
    },
    imageConfigDefault: function () {
      return o;
    }
  };
  for (var i in n) Object.defineProperty(r, i, {
    enumerable: !0,
    get: n[i]
  });
  let a = ["default", "imgix", "cloudinary", "akamai", "custom"],
    o = {
      deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
      imageSizes: [32, 48, 64, 96, 128, 256, 384],
      path: "/_next/image",
      loader: "default",
      loaderFile: "",
      domains: [],
      disableStaticImages: !1,
      minimumCacheTTL: 14400,
      formats: ["image/webp"],
      maximumDiskCacheSize: void 0,
      maximumRedirects: 3,
      maximumResponseBody: 5e7,
      dangerouslyAllowLocalIP: !1,
      dangerouslyAllowSVG: !1,
      contentSecurityPolicy: "script-src 'none'; frame-src 'none'; sandbox;",
      contentDispositionType: "attachment",
      localPatterns: void 0,
      remotePatterns: [],
      qualities: [75],
      unoptimized: !1,
      customCacheHandler: !1
    };
}
