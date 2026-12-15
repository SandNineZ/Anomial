// Recovered factory; IDs 82640. Original names not inferred.
// Bundle: out/_next/static/chunks/05xqzarlt2cwl.js
(e, t, r) => {
  "use strict";

  e.i(5815), Object.defineProperty(r, "__esModule", {
    value: !0
  }), Object.defineProperty(r, "Image", {
    enumerable: !0,
    get: function () {
      return j;
    }
  });
  let n = e.r(36437),
    i = e.r(56421),
    a = e.r(88752),
    o = i._(e.r(35356)),
    l = n._(e.r(31284)),
    s = n._(e.r(37849)),
    u = e.r(58719),
    c = e.r(56958),
    d = e.r(20600),
    f = e.r(95039),
    p = n._(e.r(87266)),
    m = e.r(25345),
    h = {
      deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
      imageSizes: [32, 48, 64, 96, 128, 256, 384],
      qualities: [75],
      path: "/_next/image",
      loader: "default",
      dangerouslyAllowSVG: !1,
      unoptimized: !0
    };
  function g(e, t, r, n, i, a, o) {
    let l = e?.src;
    e && e["data-loaded-src"] !== l && (e["data-loaded-src"] = l, ("decode" in e ? e.decode() : Promise.resolve()).catch(() => {}).then(() => {
      if (e.parentElement && e.isConnected) {
        if ("empty" !== t && i(!0), r?.current) {
          let t = new Event("load");
          Object.defineProperty(t, "target", {
            writable: !1,
            value: e
          });
          let n = !1,
            i = !1;
          r.current({
            ...t,
            nativeEvent: t,
            currentTarget: e,
            target: e,
            isDefaultPrevented: () => n,
            isPropagationStopped: () => i,
            persist: () => {},
            preventDefault: () => {
              n = !0, t.preventDefault();
            },
            stopPropagation: () => {
              i = !0, t.stopPropagation();
            }
          });
        }
        n?.current && n.current(e);
      }
    }));
  }
  function y(e) {
    return o.use ? {
      fetchPriority: e
    } : {
      fetchpriority: e
    };
  }
  "u" < typeof window && (globalThis.__NEXT_IMAGE_IMPORTED = !0);
  let b = "u" < typeof window ? o.useEffect : o.useLayoutEffect,
    v = (0, o.forwardRef)(({
      src: e,
      srcSet: t,
      sizes: r,
      height: n,
      width: i,
      decoding: l,
      className: s,
      style: u,
      fetchPriority: c,
      placeholder: d,
      loading: f,
      unoptimized: p,
      fill: h,
      onLoadRef: v,
      onLoadingCompleteRef: w,
      setBlurComplete: j,
      setShowAltText: _,
      sizesInput: x,
      onLoad: P,
      onError: O,
      ...S
    }, k) => {
      let R = (0, o.useRef)(!1),
        E = (0, o.useRef)(null);
      b(() => {
        let {
            current: e
          } = R,
          {
            current: t
          } = E;
        e || null === t || (O && (t.src = t.src), t.complete && g(t, d, v, w, j, p, x), R.current = !0);
      }, [e, d, v, w, O, p, x]);
      let C = (0, m.useMergedRef)(k, E);
      return (0, a.jsx)("img", {
        ...S,
        ...y(c),
        loading: f,
        width: i,
        height: n,
        decoding: l,
        "data-nimg": h ? "fill" : "1",
        className: s,
        style: u,
        sizes: r,
        srcSet: t,
        src: e,
        ref: C,
        onLoad: e => {
          g(e.currentTarget, d, v, w, j, p, x);
        },
        onError: e => {
          _(!0), "empty" !== d && j(!0), O && O(e);
        }
      });
    });
  function w({
    isAppRouter: e,
    imgAttributes: t
  }) {
    let r = {
      as: "image",
      imageSrcSet: t.srcSet,
      imageSizes: t.sizes,
      crossOrigin: t.crossOrigin,
      referrerPolicy: t.referrerPolicy,
      ...y(t.fetchPriority)
    };
    return e && l.default.preload ? (l.default.preload(t.src, r), null) : (0, a.jsx)(s.default, {
      children: (0, a.jsx)("link", {
        rel: "preload",
        href: t.srcSet ? void 0 : t.src,
        ...r
      }, "__nimg-" + t.src + t.srcSet + t.sizes)
    });
  }
  let j = (0, o.forwardRef)((e, t) => {
    let r = (0, o.useContext)(f.RouterContext),
      n = (0, o.useContext)(d.ImageConfigContext),
      i = (0, o.useMemo)(() => {
        let e = h || n || c.imageConfigDefault,
          t = [...e.deviceSizes, ...e.imageSizes].sort((e, t) => e - t),
          r = e.deviceSizes.sort((e, t) => e - t),
          i = e.qualities?.sort((e, t) => e - t);
        return {
          ...e,
          allSizes: t,
          deviceSizes: r,
          qualities: i,
          localPatterns: "u" < typeof window ? n?.localPatterns : e.localPatterns
        };
      }, [n]),
      {
        onLoad: l,
        onLoadingComplete: s
      } = e,
      m = (0, o.useRef)(l);
    (0, o.useEffect)(() => {
      m.current = l;
    }, [l]);
    let g = (0, o.useRef)(s);
    (0, o.useEffect)(() => {
      g.current = s;
    }, [s]);
    let [y, b] = (0, o.useState)(!1),
      [j, _] = (0, o.useState)(!1),
      {
        props: x,
        meta: P
      } = (0, u.getImgProps)(e, {
        defaultLoader: p.default,
        imgConf: i,
        blurComplete: y,
        showAltText: j
      });
    return (0, a.jsxs)(a.Fragment, {
      children: [(0, a.jsx)(v, {
        ...x,
        unoptimized: P.unoptimized,
        placeholder: P.placeholder,
        fill: P.fill,
        onLoadRef: m,
        onLoadingCompleteRef: g,
        setBlurComplete: b,
        setShowAltText: _,
        sizesInput: e.sizes,
        ref: t
      }), P.preload ? (0, a.jsx)(w, {
        isAppRouter: !r,
        imgAttributes: x
      }) : null]
    });
  });
  ("function" == typeof r.default || "object" == typeof r.default && null !== r.default) && void 0 === r.default.__esModule && (Object.defineProperty(r.default, "__esModule", {
    value: !0
  }), Object.assign(r.default, r), t.exports = r.default);
}
