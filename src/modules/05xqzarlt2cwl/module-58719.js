// Recovered factory; IDs 58719. Original names not inferred.
// Bundle: out/_next/static/chunks/05xqzarlt2cwl.js
(e, t, r) => {
  "use strict";

  e.i(5815), Object.defineProperty(r, "__esModule", {
    value: !0
  }), Object.defineProperty(r, "getImgProps", {
    enumerable: !0,
    get: function () {
      return u;
    }
  });
  let n = e.r(56145),
    i = e.r(57132),
    a = e.r(56958),
    o = ["-moz-initial", "fill", "none", "scale-down", void 0];
  function l(e) {
    return void 0 !== e.default;
  }
  function s(e) {
    return void 0 === e ? e : "number" == typeof e ? Number.isFinite(e) ? e : NaN : "string" == typeof e && /^[0-9]+$/.test(e) ? parseInt(e, 10) : NaN;
  }
  function u({
    src: e,
    sizes: t,
    unoptimized: r = !1,
    priority: c = !1,
    preload: d = !1,
    loading: f,
    className: p,
    quality: m,
    width: h,
    height: g,
    fill: y = !1,
    style: b,
    overrideSrc: v,
    onLoad: w,
    onLoadingComplete: j,
    placeholder: _ = "empty",
    blurDataURL: x,
    fetchPriority: P,
    decoding: O = "async",
    layout: S,
    objectFit: k,
    objectPosition: R,
    lazyBoundary: E,
    lazyRoot: C,
    ...M
  }, I) {
    var z;
    let N,
      T,
      A,
      {
        imgConf: $,
        showAltText: D,
        blurComplete: L,
        defaultLoader: W
      } = I,
      q = $ || a.imageConfigDefault;
    if ("allSizes" in q) N = q;else {
      let e = [...q.deviceSizes, ...q.imageSizes].sort((e, t) => e - t),
        t = q.deviceSizes.sort((e, t) => e - t),
        r = q.qualities?.sort((e, t) => e - t);
      N = {
        ...q,
        allSizes: e,
        deviceSizes: t,
        qualities: r
      };
    }
    if (void 0 === W) throw Object.defineProperty(Error("images.loaderFile detected but the file is missing default export.\nRead more: https://nextjs.org/docs/messages/invalid-images-config"), "__NEXT_ERROR_CODE", {
      value: "E163",
      enumerable: !1,
      configurable: !0
    });
    let U = M.loader || W;
    delete M.loader, delete M.srcSet;
    let B = "__next_img_default" in U;
    if (B) {
      if ("custom" === N.loader) throw Object.defineProperty(Error(`Image with src "${e}" is missing "loader" prop.
Read more: https://nextjs.org/docs/messages/next-image-missing-loader`), "__NEXT_ERROR_CODE", {
        value: "E252",
        enumerable: !1,
        configurable: !0
      });
    } else {
      let e = U;
      U = t => {
        let {
          config: r,
          ...n
        } = t;
        return e(n);
      };
    }
    if (S) {
      "fill" === S && (y = !0);
      let e = {
        intrinsic: {
          maxWidth: "100%",
          height: "auto"
        },
        responsive: {
          width: "100%",
          height: "auto"
        }
      }[S];
      e && (b = {
        ...b,
        ...e
      });
      let r = {
        responsive: "100vw",
        fill: "100vw"
      }[S];
      r && !t && (t = r);
    }
    let F = "",
      G = s(h),
      V = s(g),
      X = !1;
    if ((z = e) && "object" == typeof z && (l(z) || void 0 !== z.src)) {
      let t = l(e) ? e.default : e;
      if (!t.src) throw Object.defineProperty(Error(`An object should only be passed to the image component src parameter if it comes from a static image import. It must include src. Received ${JSON.stringify(t)}`), "__NEXT_ERROR_CODE", {
        value: "E460",
        enumerable: !1,
        configurable: !0
      });
      if (!t.height || !t.width) throw Object.defineProperty(Error(`An object should only be passed to the image component src parameter if it comes from a static image import. It must include height and width. Received ${JSON.stringify(t)}`), "__NEXT_ERROR_CODE", {
        value: "E48",
        enumerable: !1,
        configurable: !0
      });
      if (T = t.blurWidth, A = t.blurHeight, x = x || t.blurDataURL, F = t.src, X = /\.avif(?:\?|$)/i.test(F), !y) if (G || V) {
        if (G && !V) {
          let e = G / t.width;
          V = Math.round(t.height * e);
        } else if (!G && V) {
          let e = V / t.height;
          G = Math.round(t.width * e);
        }
      } else G = t.width, V = t.height;
    }
    X && "blur" === _ && !x && (_ = "empty");
    let H = !c && !d && ("lazy" === f || void 0 === f);
    (!(e = "string" == typeof e ? e : F) || e.startsWith("data:") || e.startsWith("blob:")) && (r = !0, H = !1), N.unoptimized && (r = !0), B && !N.dangerouslyAllowSVG && e.split("?", 1)[0].endsWith(".svg") && (r = !0);
    let Y = s(m),
      Q = Object.assign(y ? {
        position: "absolute",
        height: "100%",
        width: "100%",
        left: 0,
        top: 0,
        right: 0,
        bottom: 0,
        objectFit: k,
        objectPosition: R
      } : {}, D ? {} : {
        color: "transparent"
      }, b),
      J = L || "empty" === _ ? null : "blur" === _ ? `url("data:image/svg+xml;charset=utf-8,${(0, i.getImageBlurSvg)({
        widthInt: G,
        heightInt: V,
        blurWidth: T,
        blurHeight: A,
        blurDataURL: x || "",
        objectFit: Q.objectFit
      })}")` : `url("${_}")`,
      K = o.includes(Q.objectFit) ? "fill" === Q.objectFit ? "100% 100%" : "cover" : Q.objectFit,
      Z = J ? {
        backgroundSize: K,
        backgroundPosition: Q.objectPosition || "50% 50%",
        backgroundRepeat: "no-repeat",
        backgroundImage: J
      } : {},
      ee = function ({
        config: e,
        src: t,
        unoptimized: r,
        width: i,
        quality: a,
        sizes: o,
        loader: l
      }) {
        if (r) {
          if (t.startsWith("/") && !t.startsWith("//")) {
            let e = (0, n.getDeploymentId)();
            if (t.includes("/_next/static/immutable") && !(0, n.getAssetToken)()) e = void 0;else if (e) {
              let r = t.indexOf("?");
              if (-1 !== r) {
                let n = new URLSearchParams(t.slice(r + 1));
                n.get("dpl") || (n.append("dpl", e), t = t.slice(0, r) + "?" + n.toString());
              } else t += `?dpl=${e}`;
            }
          }
          return {
            src: t,
            srcSet: void 0,
            sizes: void 0
          };
        }
        let {
            widths: s,
            kind: u
          } = function ({
            deviceSizes: e,
            allSizes: t
          }, r, n) {
            if (n) {
              let r = /(^|\s)(1?\d?\d)vw/g,
                i = [];
              for (let e; e = r.exec(n);) i.push(parseInt(e[2]));
              if (i.length) {
                let r = .01 * Math.min(...i);
                return {
                  widths: t.filter(t => t >= e[0] * r),
                  kind: "w"
                };
              }
              return {
                widths: t,
                kind: "w"
              };
            }
            return "number" != typeof r ? {
              widths: e,
              kind: "w"
            } : {
              widths: [...new Set([r, 2 * r].map(e => t.find(t => t >= e) || t[t.length - 1]))],
              kind: "x"
            };
          }(e, i, o),
          c = s.length - 1;
        return {
          sizes: o || "w" !== u ? o : "100vw",
          srcSet: s.map((r, n) => `${l({
            config: e,
            src: t,
            quality: a,
            width: r
          })} ${"w" === u ? r : n + 1}${u}`).join(", "),
          src: l({
            config: e,
            src: t,
            quality: a,
            width: s[c]
          })
        };
      }({
        config: N,
        src: e,
        unoptimized: r,
        width: G,
        quality: Y,
        sizes: t,
        loader: U
      }),
      et = H ? "lazy" : f;
    return {
      props: {
        ...M,
        loading: et,
        fetchPriority: P,
        width: G,
        height: V,
        decoding: O,
        className: p,
        style: {
          ...Q,
          ...Z
        },
        sizes: ee.sizes,
        srcSet: ee.srcSet,
        src: v || ee.src
      },
      meta: {
        unoptimized: r,
        preload: d || c,
        placeholder: _,
        fill: y
      }
    };
  }
}
