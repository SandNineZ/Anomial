// Recovered factory; IDs 47163. Original names not inferred.
// Bundle: out/_next/static/chunks/2g4d3tj25w7nv.js
e => {
  "use strict";

  var t;
  let r,
    o,
    a,
    n,
    l,
    s = (e = new Map(), t = null, r) => ({
      nextPart: e,
      validators: t,
      classGroupId: r
    }),
    i = [],
    c = (e, t, r) => {
      if (0 == e.length - t) return r.classGroupId;
      let o = e[t],
        a = r.nextPart.get(o);
      if (a) {
        let r = c(e, t + 1, a);
        if (r) return r;
      }
      let n = r.validators;
      if (null === n) return;
      let l = 0 === t ? e.join("-") : e.slice(t).join("-"),
        s = n.length;
      for (let e = 0; e < s; e++) {
        let t = n[e];
        if (t.validator(l)) return t.classGroupId;
      }
    },
    d = (e, t) => {
      let r = s();
      for (let o in e) u(e[o], r, o, t);
      return r;
    },
    u = (e, t, r, o) => {
      let a = e.length;
      for (let n = 0; n < a; n++) p(e[n], t, r, o);
    },
    p = (e, t, r, o) => {
      "string" == typeof e ? m(e, t, r) : "function" == typeof e ? f(e, t, r, o) : h(e, t, r, o);
    },
    m = (e, t, r) => {
      ("" === e ? t : g(t, e)).classGroupId = r;
    },
    f = (e, t, r, o) => {
      b(e) ? u(e(o), t, r, o) : (null === t.validators && (t.validators = []), t.validators.push({
        classGroupId: r,
        validator: e
      }));
    },
    h = (e, t, r, o) => {
      let a = Object.entries(e),
        n = a.length;
      for (let e = 0; e < n; e++) {
        let [n, l] = a[e];
        u(l, g(t, n), r, o);
      }
    },
    g = (e, t) => {
      let r = e,
        o = t.split("-"),
        a = o.length;
      for (let e = 0; e < a; e++) {
        let t = o[e],
          a = r.nextPart.get(t);
        a || (a = s(), r.nextPart.set(t, a)), r = a;
      }
      return r;
    },
    b = e => "isThemeGetter" in e && !0 === e.isThemeGetter,
    y = [],
    w = (e, t, r, o, a) => ({
      modifiers: e,
      hasImportantModifier: t,
      baseClassName: r,
      maybePostfixModifierPosition: o,
      isExternal: a
    }),
    k = /\s+/,
    v = e => {
      let t;
      if ("string" == typeof e) return e;
      let r = "";
      for (let o = 0; o < e.length; o++) e[o] && (t = v(e[o])) && (r && (r += " "), r += t);
      return r;
    },
    x = [],
    S = e => {
      let t = t => t[e] || x;
      return t.isThemeGetter = !0, t;
    },
    M = /^\[(?:(\w[\w-]*):)?(.+)\]$/i,
    C = /^\((?:(\w[\w-]*):)?(.+)\)$/i,
    N = /^\d+\/\d+$/,
    K = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/,
    A = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/,
    z = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix)\(.+\)$/,
    E = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/,
    j = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/,
    T = e => N.test(e),
    L = e => !!e && !Number.isNaN(Number(e)),
    P = e => !!e && Number.isInteger(Number(e)),
    R = e => e.endsWith("%") && L(e.slice(0, -1)),
    D = e => K.test(e),
    $ = () => !0,
    B = e => A.test(e) && !z.test(e),
    O = () => !1,
    I = e => E.test(e),
    F = e => j.test(e),
    G = e => !U(e) && !q(e),
    H = e => eo(e, es, O),
    U = e => M.test(e),
    V = e => eo(e, ei, B),
    W = e => eo(e, ec, L),
    J = e => eo(e, en, O),
    X = e => eo(e, el, F),
    _ = e => eo(e, eu, I),
    q = e => C.test(e),
    Z = e => ea(e, ei),
    Q = e => ea(e, ed),
    Y = e => ea(e, en),
    ee = e => ea(e, es),
    et = e => ea(e, el),
    er = e => ea(e, eu, !0),
    eo = (e, t, r) => {
      let o = M.exec(e);
      return !!o && (o[1] ? t(o[1]) : r(o[2]));
    },
    ea = (e, t, r = !1) => {
      let o = C.exec(e);
      return !!o && (o[1] ? t(o[1]) : r);
    },
    en = e => "position" === e || "percentage" === e,
    el = e => "image" === e || "url" === e,
    es = e => "length" === e || "size" === e || "bg-size" === e,
    ei = e => "length" === e,
    ec = e => "number" === e,
    ed = e => "family-name" === e,
    eu = e => "shadow" === e,
    ep = (t = () => {
      let e = S("color"),
        t = S("font"),
        r = S("text"),
        o = S("font-weight"),
        a = S("tracking"),
        n = S("leading"),
        l = S("breakpoint"),
        s = S("container"),
        i = S("spacing"),
        c = S("radius"),
        d = S("shadow"),
        u = S("inset-shadow"),
        p = S("text-shadow"),
        m = S("drop-shadow"),
        f = S("blur"),
        h = S("perspective"),
        g = S("aspect"),
        b = S("ease"),
        y = S("animate"),
        w = () => ["auto", "avoid", "all", "avoid-page", "page", "left", "right", "column"],
        k = () => ["center", "top", "bottom", "left", "right", "top-left", "left-top", "top-right", "right-top", "bottom-right", "right-bottom", "bottom-left", "left-bottom"],
        v = () => [...k(), q, U],
        x = () => ["auto", "hidden", "clip", "visible", "scroll"],
        M = () => ["auto", "contain", "none"],
        C = () => [q, U, i],
        N = () => [T, "full", "auto", ...C()],
        K = () => [P, "none", "subgrid", q, U],
        A = () => ["auto", {
          span: ["full", P, q, U]
        }, P, q, U],
        z = () => [P, "auto", q, U],
        E = () => ["auto", "min", "max", "fr", q, U],
        j = () => ["start", "end", "center", "between", "around", "evenly", "stretch", "baseline", "center-safe", "end-safe"],
        B = () => ["start", "end", "center", "stretch", "center-safe", "end-safe"],
        O = () => ["auto", ...C()],
        I = () => [T, "auto", "full", "dvw", "dvh", "lvw", "lvh", "svw", "svh", "min", "max", "fit", ...C()],
        F = () => [e, q, U],
        eo = () => [...k(), Y, J, {
          position: [q, U]
        }],
        ea = () => ["no-repeat", {
          repeat: ["", "x", "y", "space", "round"]
        }],
        en = () => ["auto", "cover", "contain", ee, H, {
          size: [q, U]
        }],
        el = () => [R, Z, V],
        es = () => ["", "none", "full", c, q, U],
        ei = () => ["", L, Z, V],
        ec = () => ["solid", "dashed", "dotted", "double"],
        ed = () => ["normal", "multiply", "screen", "overlay", "darken", "lighten", "color-dodge", "color-burn", "hard-light", "soft-light", "difference", "exclusion", "hue", "saturation", "color", "luminosity"],
        eu = () => [L, R, Y, J],
        ep = () => ["", "none", f, q, U],
        em = () => ["none", L, q, U],
        ef = () => ["none", L, q, U],
        eh = () => [L, q, U],
        eg = () => [T, "full", ...C()];
      return {
        cacheSize: 500,
        theme: {
          animate: ["spin", "ping", "pulse", "bounce"],
          aspect: ["video"],
          blur: [D],
          breakpoint: [D],
          color: [$],
          container: [D],
          "drop-shadow": [D],
          ease: ["in", "out", "in-out"],
          font: [G],
          "font-weight": ["thin", "extralight", "light", "normal", "medium", "semibold", "bold", "extrabold", "black"],
          "inset-shadow": [D],
          leading: ["none", "tight", "snug", "normal", "relaxed", "loose"],
          perspective: ["dramatic", "near", "normal", "midrange", "distant", "none"],
          radius: [D],
          shadow: [D],
          spacing: ["px", L],
          text: [D],
          "text-shadow": [D],
          tracking: ["tighter", "tight", "normal", "wide", "wider", "widest"]
        },
        classGroups: {
          aspect: [{
            aspect: ["auto", "square", T, U, q, g]
          }],
          container: ["container"],
          columns: [{
            columns: [L, U, q, s]
          }],
          "break-after": [{
            "break-after": w()
          }],
          "break-before": [{
            "break-before": w()
          }],
          "break-inside": [{
            "break-inside": ["auto", "avoid", "avoid-page", "avoid-column"]
          }],
          "box-decoration": [{
            "box-decoration": ["slice", "clone"]
          }],
          box: [{
            box: ["border", "content"]
          }],
          display: ["block", "inline-block", "inline", "flex", "inline-flex", "table", "inline-table", "table-caption", "table-cell", "table-column", "table-column-group", "table-footer-group", "table-header-group", "table-row-group", "table-row", "flow-root", "grid", "inline-grid", "contents", "list-item", "hidden"],
          sr: ["sr-only", "not-sr-only"],
          float: [{
            float: ["right", "left", "none", "start", "end"]
          }],
          clear: [{
            clear: ["left", "right", "both", "none", "start", "end"]
          }],
          isolation: ["isolate", "isolation-auto"],
          "object-fit": [{
            object: ["contain", "cover", "fill", "none", "scale-down"]
          }],
          "object-position": [{
            object: v()
          }],
          overflow: [{
            overflow: x()
          }],
          "overflow-x": [{
            "overflow-x": x()
          }],
          "overflow-y": [{
            "overflow-y": x()
          }],
          overscroll: [{
            overscroll: M()
          }],
          "overscroll-x": [{
            "overscroll-x": M()
          }],
          "overscroll-y": [{
            "overscroll-y": M()
          }],
          position: ["static", "fixed", "absolute", "relative", "sticky"],
          inset: [{
            inset: N()
          }],
          "inset-x": [{
            "inset-x": N()
          }],
          "inset-y": [{
            "inset-y": N()
          }],
          start: [{
            start: N()
          }],
          end: [{
            end: N()
          }],
          top: [{
            top: N()
          }],
          right: [{
            right: N()
          }],
          bottom: [{
            bottom: N()
          }],
          left: [{
            left: N()
          }],
          visibility: ["visible", "invisible", "collapse"],
          z: [{
            z: [P, "auto", q, U]
          }],
          basis: [{
            basis: [T, "full", "auto", s, ...C()]
          }],
          "flex-direction": [{
            flex: ["row", "row-reverse", "col", "col-reverse"]
          }],
          "flex-wrap": [{
            flex: ["nowrap", "wrap", "wrap-reverse"]
          }],
          flex: [{
            flex: [L, T, "auto", "initial", "none", U]
          }],
          grow: [{
            grow: ["", L, q, U]
          }],
          shrink: [{
            shrink: ["", L, q, U]
          }],
          order: [{
            order: [P, "first", "last", "none", q, U]
          }],
          "grid-cols": [{
            "grid-cols": K()
          }],
          "col-start-end": [{
            col: A()
          }],
          "col-start": [{
            "col-start": z()
          }],
          "col-end": [{
            "col-end": z()
          }],
          "grid-rows": [{
            "grid-rows": K()
          }],
          "row-start-end": [{
            row: A()
          }],
          "row-start": [{
            "row-start": z()
          }],
          "row-end": [{
            "row-end": z()
          }],
          "grid-flow": [{
            "grid-flow": ["row", "col", "dense", "row-dense", "col-dense"]
          }],
          "auto-cols": [{
            "auto-cols": E()
          }],
          "auto-rows": [{
            "auto-rows": E()
          }],
          gap: [{
            gap: C()
          }],
          "gap-x": [{
            "gap-x": C()
          }],
          "gap-y": [{
            "gap-y": C()
          }],
          "justify-content": [{
            justify: [...j(), "normal"]
          }],
          "justify-items": [{
            "justify-items": [...B(), "normal"]
          }],
          "justify-self": [{
            "justify-self": ["auto", ...B()]
          }],
          "align-content": [{
            content: ["normal", ...j()]
          }],
          "align-items": [{
            items: [...B(), {
              baseline: ["", "last"]
            }]
          }],
          "align-self": [{
            self: ["auto", ...B(), {
              baseline: ["", "last"]
            }]
          }],
          "place-content": [{
            "place-content": j()
          }],
          "place-items": [{
            "place-items": [...B(), "baseline"]
          }],
          "place-self": [{
            "place-self": ["auto", ...B()]
          }],
          p: [{
            p: C()
          }],
          px: [{
            px: C()
          }],
          py: [{
            py: C()
          }],
          ps: [{
            ps: C()
          }],
          pe: [{
            pe: C()
          }],
          pt: [{
            pt: C()
          }],
          pr: [{
            pr: C()
          }],
          pb: [{
            pb: C()
          }],
          pl: [{
            pl: C()
          }],
          m: [{
            m: O()
          }],
          mx: [{
            mx: O()
          }],
          my: [{
            my: O()
          }],
          ms: [{
            ms: O()
          }],
          me: [{
            me: O()
          }],
          mt: [{
            mt: O()
          }],
          mr: [{
            mr: O()
          }],
          mb: [{
            mb: O()
          }],
          ml: [{
            ml: O()
          }],
          "space-x": [{
            "space-x": C()
          }],
          "space-x-reverse": ["space-x-reverse"],
          "space-y": [{
            "space-y": C()
          }],
          "space-y-reverse": ["space-y-reverse"],
          size: [{
            size: I()
          }],
          w: [{
            w: [s, "screen", ...I()]
          }],
          "min-w": [{
            "min-w": [s, "screen", "none", ...I()]
          }],
          "max-w": [{
            "max-w": [s, "screen", "none", "prose", {
              screen: [l]
            }, ...I()]
          }],
          h: [{
            h: ["screen", "lh", ...I()]
          }],
          "min-h": [{
            "min-h": ["screen", "lh", "none", ...I()]
          }],
          "max-h": [{
            "max-h": ["screen", "lh", ...I()]
          }],
          "font-size": [{
            text: ["base", r, Z, V]
          }],
          "font-smoothing": ["antialiased", "subpixel-antialiased"],
          "font-style": ["italic", "not-italic"],
          "font-weight": [{
            font: [o, q, W]
          }],
          "font-stretch": [{
            "font-stretch": ["ultra-condensed", "extra-condensed", "condensed", "semi-condensed", "normal", "semi-expanded", "expanded", "extra-expanded", "ultra-expanded", R, U]
          }],
          "font-family": [{
            font: [Q, U, t]
          }],
          "fvn-normal": ["normal-nums"],
          "fvn-ordinal": ["ordinal"],
          "fvn-slashed-zero": ["slashed-zero"],
          "fvn-figure": ["lining-nums", "oldstyle-nums"],
          "fvn-spacing": ["proportional-nums", "tabular-nums"],
          "fvn-fraction": ["diagonal-fractions", "stacked-fractions"],
          tracking: [{
            tracking: [a, q, U]
          }],
          "line-clamp": [{
            "line-clamp": [L, "none", q, W]
          }],
          leading: [{
            leading: [n, ...C()]
          }],
          "list-image": [{
            "list-image": ["none", q, U]
          }],
          "list-style-position": [{
            list: ["inside", "outside"]
          }],
          "list-style-type": [{
            list: ["disc", "decimal", "none", q, U]
          }],
          "text-alignment": [{
            text: ["left", "center", "right", "justify", "start", "end"]
          }],
          "placeholder-color": [{
            placeholder: F()
          }],
          "text-color": [{
            text: F()
          }],
          "text-decoration": ["underline", "overline", "line-through", "no-underline"],
          "text-decoration-style": [{
            decoration: [...ec(), "wavy"]
          }],
          "text-decoration-thickness": [{
            decoration: [L, "from-font", "auto", q, V]
          }],
          "text-decoration-color": [{
            decoration: F()
          }],
          "underline-offset": [{
            "underline-offset": [L, "auto", q, U]
          }],
          "text-transform": ["uppercase", "lowercase", "capitalize", "normal-case"],
          "text-overflow": ["truncate", "text-ellipsis", "text-clip"],
          "text-wrap": [{
            text: ["wrap", "nowrap", "balance", "pretty"]
          }],
          indent: [{
            indent: C()
          }],
          "vertical-align": [{
            align: ["baseline", "top", "middle", "bottom", "text-top", "text-bottom", "sub", "super", q, U]
          }],
          whitespace: [{
            whitespace: ["normal", "nowrap", "pre", "pre-line", "pre-wrap", "break-spaces"]
          }],
          break: [{
            break: ["normal", "words", "all", "keep"]
          }],
          wrap: [{
            wrap: ["break-word", "anywhere", "normal"]
          }],
          hyphens: [{
            hyphens: ["none", "manual", "auto"]
          }],
          content: [{
            content: ["none", q, U]
          }],
          "bg-attachment": [{
            bg: ["fixed", "local", "scroll"]
          }],
          "bg-clip": [{
            "bg-clip": ["border", "padding", "content", "text"]
          }],
          "bg-origin": [{
            "bg-origin": ["border", "padding", "content"]
          }],
          "bg-position": [{
            bg: eo()
          }],
          "bg-repeat": [{
            bg: ea()
          }],
          "bg-size": [{
            bg: en()
          }],
          "bg-image": [{
            bg: ["none", {
              linear: [{
                to: ["t", "tr", "r", "br", "b", "bl", "l", "tl"]
              }, P, q, U],
              radial: ["", q, U],
              conic: [P, q, U]
            }, et, X]
          }],
          "bg-color": [{
            bg: F()
          }],
          "gradient-from-pos": [{
            from: el()
          }],
          "gradient-via-pos": [{
            via: el()
          }],
          "gradient-to-pos": [{
            to: el()
          }],
          "gradient-from": [{
            from: F()
          }],
          "gradient-via": [{
            via: F()
          }],
          "gradient-to": [{
            to: F()
          }],
          rounded: [{
            rounded: es()
          }],
          "rounded-s": [{
            "rounded-s": es()
          }],
          "rounded-e": [{
            "rounded-e": es()
          }],
          "rounded-t": [{
            "rounded-t": es()
          }],
          "rounded-r": [{
            "rounded-r": es()
          }],
          "rounded-b": [{
            "rounded-b": es()
          }],
          "rounded-l": [{
            "rounded-l": es()
          }],
          "rounded-ss": [{
            "rounded-ss": es()
          }],
          "rounded-se": [{
            "rounded-se": es()
          }],
          "rounded-ee": [{
            "rounded-ee": es()
          }],
          "rounded-es": [{
            "rounded-es": es()
          }],
          "rounded-tl": [{
            "rounded-tl": es()
          }],
          "rounded-tr": [{
            "rounded-tr": es()
          }],
          "rounded-br": [{
            "rounded-br": es()
          }],
          "rounded-bl": [{
            "rounded-bl": es()
          }],
          "border-w": [{
            border: ei()
          }],
          "border-w-x": [{
            "border-x": ei()
          }],
          "border-w-y": [{
            "border-y": ei()
          }],
          "border-w-s": [{
            "border-s": ei()
          }],
          "border-w-e": [{
            "border-e": ei()
          }],
          "border-w-t": [{
            "border-t": ei()
          }],
          "border-w-r": [{
            "border-r": ei()
          }],
          "border-w-b": [{
            "border-b": ei()
          }],
          "border-w-l": [{
            "border-l": ei()
          }],
          "divide-x": [{
            "divide-x": ei()
          }],
          "divide-x-reverse": ["divide-x-reverse"],
          "divide-y": [{
            "divide-y": ei()
          }],
          "divide-y-reverse": ["divide-y-reverse"],
          "border-style": [{
            border: [...ec(), "hidden", "none"]
          }],
          "divide-style": [{
            divide: [...ec(), "hidden", "none"]
          }],
          "border-color": [{
            border: F()
          }],
          "border-color-x": [{
            "border-x": F()
          }],
          "border-color-y": [{
            "border-y": F()
          }],
          "border-color-s": [{
            "border-s": F()
          }],
          "border-color-e": [{
            "border-e": F()
          }],
          "border-color-t": [{
            "border-t": F()
          }],
          "border-color-r": [{
            "border-r": F()
          }],
          "border-color-b": [{
            "border-b": F()
          }],
          "border-color-l": [{
            "border-l": F()
          }],
          "divide-color": [{
            divide: F()
          }],
          "outline-style": [{
            outline: [...ec(), "none", "hidden"]
          }],
          "outline-offset": [{
            "outline-offset": [L, q, U]
          }],
          "outline-w": [{
            outline: ["", L, Z, V]
          }],
          "outline-color": [{
            outline: F()
          }],
          shadow: [{
            shadow: ["", "none", d, er, _]
          }],
          "shadow-color": [{
            shadow: F()
          }],
          "inset-shadow": [{
            "inset-shadow": ["none", u, er, _]
          }],
          "inset-shadow-color": [{
            "inset-shadow": F()
          }],
          "ring-w": [{
            ring: ei()
          }],
          "ring-w-inset": ["ring-inset"],
          "ring-color": [{
            ring: F()
          }],
          "ring-offset-w": [{
            "ring-offset": [L, V]
          }],
          "ring-offset-color": [{
            "ring-offset": F()
          }],
          "inset-ring-w": [{
            "inset-ring": ei()
          }],
          "inset-ring-color": [{
            "inset-ring": F()
          }],
          "text-shadow": [{
            "text-shadow": ["none", p, er, _]
          }],
          "text-shadow-color": [{
            "text-shadow": F()
          }],
          opacity: [{
            opacity: [L, q, U]
          }],
          "mix-blend": [{
            "mix-blend": [...ed(), "plus-darker", "plus-lighter"]
          }],
          "bg-blend": [{
            "bg-blend": ed()
          }],
          "mask-clip": [{
            "mask-clip": ["border", "padding", "content", "fill", "stroke", "view"]
          }, "mask-no-clip"],
          "mask-composite": [{
            mask: ["add", "subtract", "intersect", "exclude"]
          }],
          "mask-image-linear-pos": [{
            "mask-linear": [L]
          }],
          "mask-image-linear-from-pos": [{
            "mask-linear-from": eu()
          }],
          "mask-image-linear-to-pos": [{
            "mask-linear-to": eu()
          }],
          "mask-image-linear-from-color": [{
            "mask-linear-from": F()
          }],
          "mask-image-linear-to-color": [{
            "mask-linear-to": F()
          }],
          "mask-image-t-from-pos": [{
            "mask-t-from": eu()
          }],
          "mask-image-t-to-pos": [{
            "mask-t-to": eu()
          }],
          "mask-image-t-from-color": [{
            "mask-t-from": F()
          }],
          "mask-image-t-to-color": [{
            "mask-t-to": F()
          }],
          "mask-image-r-from-pos": [{
            "mask-r-from": eu()
          }],
          "mask-image-r-to-pos": [{
            "mask-r-to": eu()
          }],
          "mask-image-r-from-color": [{
            "mask-r-from": F()
          }],
          "mask-image-r-to-color": [{
            "mask-r-to": F()
          }],
          "mask-image-b-from-pos": [{
            "mask-b-from": eu()
          }],
          "mask-image-b-to-pos": [{
            "mask-b-to": eu()
          }],
          "mask-image-b-from-color": [{
            "mask-b-from": F()
          }],
          "mask-image-b-to-color": [{
            "mask-b-to": F()
          }],
          "mask-image-l-from-pos": [{
            "mask-l-from": eu()
          }],
          "mask-image-l-to-pos": [{
            "mask-l-to": eu()
          }],
          "mask-image-l-from-color": [{
            "mask-l-from": F()
          }],
          "mask-image-l-to-color": [{
            "mask-l-to": F()
          }],
          "mask-image-x-from-pos": [{
            "mask-x-from": eu()
          }],
          "mask-image-x-to-pos": [{
            "mask-x-to": eu()
          }],
          "mask-image-x-from-color": [{
            "mask-x-from": F()
          }],
          "mask-image-x-to-color": [{
            "mask-x-to": F()
          }],
          "mask-image-y-from-pos": [{
            "mask-y-from": eu()
          }],
          "mask-image-y-to-pos": [{
            "mask-y-to": eu()
          }],
          "mask-image-y-from-color": [{
            "mask-y-from": F()
          }],
          "mask-image-y-to-color": [{
            "mask-y-to": F()
          }],
          "mask-image-radial": [{
            "mask-radial": [q, U]
          }],
          "mask-image-radial-from-pos": [{
            "mask-radial-from": eu()
          }],
          "mask-image-radial-to-pos": [{
            "mask-radial-to": eu()
          }],
          "mask-image-radial-from-color": [{
            "mask-radial-from": F()
          }],
          "mask-image-radial-to-color": [{
            "mask-radial-to": F()
          }],
          "mask-image-radial-shape": [{
            "mask-radial": ["circle", "ellipse"]
          }],
          "mask-image-radial-size": [{
            "mask-radial": [{
              closest: ["side", "corner"],
              farthest: ["side", "corner"]
            }]
          }],
          "mask-image-radial-pos": [{
            "mask-radial-at": k()
          }],
          "mask-image-conic-pos": [{
            "mask-conic": [L]
          }],
          "mask-image-conic-from-pos": [{
            "mask-conic-from": eu()
          }],
          "mask-image-conic-to-pos": [{
            "mask-conic-to": eu()
          }],
          "mask-image-conic-from-color": [{
            "mask-conic-from": F()
          }],
          "mask-image-conic-to-color": [{
            "mask-conic-to": F()
          }],
          "mask-mode": [{
            mask: ["alpha", "luminance", "match"]
          }],
          "mask-origin": [{
            "mask-origin": ["border", "padding", "content", "fill", "stroke", "view"]
          }],
          "mask-position": [{
            mask: eo()
          }],
          "mask-repeat": [{
            mask: ea()
          }],
          "mask-size": [{
            mask: en()
          }],
          "mask-type": [{
            "mask-type": ["alpha", "luminance"]
          }],
          "mask-image": [{
            mask: ["none", q, U]
          }],
          filter: [{
            filter: ["", "none", q, U]
          }],
          blur: [{
            blur: ep()
          }],
          brightness: [{
            brightness: [L, q, U]
          }],
          contrast: [{
            contrast: [L, q, U]
          }],
          "drop-shadow": [{
            "drop-shadow": ["", "none", m, er, _]
          }],
          "drop-shadow-color": [{
            "drop-shadow": F()
          }],
          grayscale: [{
            grayscale: ["", L, q, U]
          }],
          "hue-rotate": [{
            "hue-rotate": [L, q, U]
          }],
          invert: [{
            invert: ["", L, q, U]
          }],
          saturate: [{
            saturate: [L, q, U]
          }],
          sepia: [{
            sepia: ["", L, q, U]
          }],
          "backdrop-filter": [{
            "backdrop-filter": ["", "none", q, U]
          }],
          "backdrop-blur": [{
            "backdrop-blur": ep()
          }],
          "backdrop-brightness": [{
            "backdrop-brightness": [L, q, U]
          }],
          "backdrop-contrast": [{
            "backdrop-contrast": [L, q, U]
          }],
          "backdrop-grayscale": [{
            "backdrop-grayscale": ["", L, q, U]
          }],
          "backdrop-hue-rotate": [{
            "backdrop-hue-rotate": [L, q, U]
          }],
          "backdrop-invert": [{
            "backdrop-invert": ["", L, q, U]
          }],
          "backdrop-opacity": [{
            "backdrop-opacity": [L, q, U]
          }],
          "backdrop-saturate": [{
            "backdrop-saturate": [L, q, U]
          }],
          "backdrop-sepia": [{
            "backdrop-sepia": ["", L, q, U]
          }],
          "border-collapse": [{
            border: ["collapse", "separate"]
          }],
          "border-spacing": [{
            "border-spacing": C()
          }],
          "border-spacing-x": [{
            "border-spacing-x": C()
          }],
          "border-spacing-y": [{
            "border-spacing-y": C()
          }],
          "table-layout": [{
            table: ["auto", "fixed"]
          }],
          caption: [{
            caption: ["top", "bottom"]
          }],
          transition: [{
            transition: ["", "all", "colors", "opacity", "shadow", "transform", "none", q, U]
          }],
          "transition-behavior": [{
            transition: ["normal", "discrete"]
          }],
          duration: [{
            duration: [L, "initial", q, U]
          }],
          ease: [{
            ease: ["linear", "initial", b, q, U]
          }],
          delay: [{
            delay: [L, q, U]
          }],
          animate: [{
            animate: ["none", y, q, U]
          }],
          backface: [{
            backface: ["hidden", "visible"]
          }],
          perspective: [{
            perspective: [h, q, U]
          }],
          "perspective-origin": [{
            "perspective-origin": v()
          }],
          rotate: [{
            rotate: em()
          }],
          "rotate-x": [{
            "rotate-x": em()
          }],
          "rotate-y": [{
            "rotate-y": em()
          }],
          "rotate-z": [{
            "rotate-z": em()
          }],
          scale: [{
            scale: ef()
          }],
          "scale-x": [{
            "scale-x": ef()
          }],
          "scale-y": [{
            "scale-y": ef()
          }],
          "scale-z": [{
            "scale-z": ef()
          }],
          "scale-3d": ["scale-3d"],
          skew: [{
            skew: eh()
          }],
          "skew-x": [{
            "skew-x": eh()
          }],
          "skew-y": [{
            "skew-y": eh()
          }],
          transform: [{
            transform: [q, U, "", "none", "gpu", "cpu"]
          }],
          "transform-origin": [{
            origin: v()
          }],
          "transform-style": [{
            transform: ["3d", "flat"]
          }],
          translate: [{
            translate: eg()
          }],
          "translate-x": [{
            "translate-x": eg()
          }],
          "translate-y": [{
            "translate-y": eg()
          }],
          "translate-z": [{
            "translate-z": eg()
          }],
          "translate-none": ["translate-none"],
          accent: [{
            accent: F()
          }],
          appearance: [{
            appearance: ["none", "auto"]
          }],
          "caret-color": [{
            caret: F()
          }],
          "color-scheme": [{
            scheme: ["normal", "dark", "light", "light-dark", "only-dark", "only-light"]
          }],
          cursor: [{
            cursor: ["auto", "default", "pointer", "wait", "text", "move", "help", "not-allowed", "none", "context-menu", "progress", "cell", "crosshair", "vertical-text", "alias", "copy", "no-drop", "grab", "grabbing", "all-scroll", "col-resize", "row-resize", "n-resize", "e-resize", "s-resize", "w-resize", "ne-resize", "nw-resize", "se-resize", "sw-resize", "ew-resize", "ns-resize", "nesw-resize", "nwse-resize", "zoom-in", "zoom-out", q, U]
          }],
          "field-sizing": [{
            "field-sizing": ["fixed", "content"]
          }],
          "pointer-events": [{
            "pointer-events": ["auto", "none"]
          }],
          resize: [{
            resize: ["none", "", "y", "x"]
          }],
          "scroll-behavior": [{
            scroll: ["auto", "smooth"]
          }],
          "scroll-m": [{
            "scroll-m": C()
          }],
          "scroll-mx": [{
            "scroll-mx": C()
          }],
          "scroll-my": [{
            "scroll-my": C()
          }],
          "scroll-ms": [{
            "scroll-ms": C()
          }],
          "scroll-me": [{
            "scroll-me": C()
          }],
          "scroll-mt": [{
            "scroll-mt": C()
          }],
          "scroll-mr": [{
            "scroll-mr": C()
          }],
          "scroll-mb": [{
            "scroll-mb": C()
          }],
          "scroll-ml": [{
            "scroll-ml": C()
          }],
          "scroll-p": [{
            "scroll-p": C()
          }],
          "scroll-px": [{
            "scroll-px": C()
          }],
          "scroll-py": [{
            "scroll-py": C()
          }],
          "scroll-ps": [{
            "scroll-ps": C()
          }],
          "scroll-pe": [{
            "scroll-pe": C()
          }],
          "scroll-pt": [{
            "scroll-pt": C()
          }],
          "scroll-pr": [{
            "scroll-pr": C()
          }],
          "scroll-pb": [{
            "scroll-pb": C()
          }],
          "scroll-pl": [{
            "scroll-pl": C()
          }],
          "snap-align": [{
            snap: ["start", "end", "center", "align-none"]
          }],
          "snap-stop": [{
            snap: ["normal", "always"]
          }],
          "snap-type": [{
            snap: ["none", "x", "y", "both"]
          }],
          "snap-strictness": [{
            snap: ["mandatory", "proximity"]
          }],
          touch: [{
            touch: ["auto", "none", "manipulation"]
          }],
          "touch-x": [{
            "touch-pan": ["x", "left", "right"]
          }],
          "touch-y": [{
            "touch-pan": ["y", "up", "down"]
          }],
          "touch-pz": ["touch-pinch-zoom"],
          select: [{
            select: ["none", "text", "all", "auto"]
          }],
          "will-change": [{
            "will-change": ["auto", "scroll", "contents", "transform", q, U]
          }],
          fill: [{
            fill: ["none", ...F()]
          }],
          "stroke-w": [{
            stroke: [L, Z, V, W]
          }],
          stroke: [{
            stroke: ["none", ...F()]
          }],
          "forced-color-adjust": [{
            "forced-color-adjust": ["auto", "none"]
          }]
        },
        conflictingClassGroups: {
          overflow: ["overflow-x", "overflow-y"],
          overscroll: ["overscroll-x", "overscroll-y"],
          inset: ["inset-x", "inset-y", "start", "end", "top", "right", "bottom", "left"],
          "inset-x": ["right", "left"],
          "inset-y": ["top", "bottom"],
          flex: ["basis", "grow", "shrink"],
          gap: ["gap-x", "gap-y"],
          p: ["px", "py", "ps", "pe", "pt", "pr", "pb", "pl"],
          px: ["pr", "pl"],
          py: ["pt", "pb"],
          m: ["mx", "my", "ms", "me", "mt", "mr", "mb", "ml"],
          mx: ["mr", "ml"],
          my: ["mt", "mb"],
          size: ["w", "h"],
          "font-size": ["leading"],
          "fvn-normal": ["fvn-ordinal", "fvn-slashed-zero", "fvn-figure", "fvn-spacing", "fvn-fraction"],
          "fvn-ordinal": ["fvn-normal"],
          "fvn-slashed-zero": ["fvn-normal"],
          "fvn-figure": ["fvn-normal"],
          "fvn-spacing": ["fvn-normal"],
          "fvn-fraction": ["fvn-normal"],
          "line-clamp": ["display", "overflow"],
          rounded: ["rounded-s", "rounded-e", "rounded-t", "rounded-r", "rounded-b", "rounded-l", "rounded-ss", "rounded-se", "rounded-ee", "rounded-es", "rounded-tl", "rounded-tr", "rounded-br", "rounded-bl"],
          "rounded-s": ["rounded-ss", "rounded-es"],
          "rounded-e": ["rounded-se", "rounded-ee"],
          "rounded-t": ["rounded-tl", "rounded-tr"],
          "rounded-r": ["rounded-tr", "rounded-br"],
          "rounded-b": ["rounded-br", "rounded-bl"],
          "rounded-l": ["rounded-tl", "rounded-bl"],
          "border-spacing": ["border-spacing-x", "border-spacing-y"],
          "border-w": ["border-w-x", "border-w-y", "border-w-s", "border-w-e", "border-w-t", "border-w-r", "border-w-b", "border-w-l"],
          "border-w-x": ["border-w-r", "border-w-l"],
          "border-w-y": ["border-w-t", "border-w-b"],
          "border-color": ["border-color-x", "border-color-y", "border-color-s", "border-color-e", "border-color-t", "border-color-r", "border-color-b", "border-color-l"],
          "border-color-x": ["border-color-r", "border-color-l"],
          "border-color-y": ["border-color-t", "border-color-b"],
          translate: ["translate-x", "translate-y", "translate-none"],
          "translate-none": ["translate", "translate-x", "translate-y", "translate-z"],
          "scroll-m": ["scroll-mx", "scroll-my", "scroll-ms", "scroll-me", "scroll-mt", "scroll-mr", "scroll-mb", "scroll-ml"],
          "scroll-mx": ["scroll-mr", "scroll-ml"],
          "scroll-my": ["scroll-mt", "scroll-mb"],
          "scroll-p": ["scroll-px", "scroll-py", "scroll-ps", "scroll-pe", "scroll-pt", "scroll-pr", "scroll-pb", "scroll-pl"],
          "scroll-px": ["scroll-pr", "scroll-pl"],
          "scroll-py": ["scroll-pt", "scroll-pb"],
          touch: ["touch-x", "touch-y", "touch-pz"],
          "touch-x": ["touch"],
          "touch-y": ["touch"],
          "touch-pz": ["touch"]
        },
        conflictingClassGroupModifiers: {
          "font-size": ["leading"]
        },
        orderSensitiveModifiers: ["*", "**", "after", "backdrop", "before", "details-content", "file", "first-letter", "first-line", "marker", "placeholder", "selection"]
      };
    }, l = e => {
      let t = o(e);
      if (t) return t;
      let n = ((e, t) => {
        let {
            parseClassName: r,
            getClassGroupId: o,
            getConflictingClassGroupIds: a,
            sortModifiers: n
          } = t,
          l = [],
          s = e.trim().split(k),
          i = "";
        for (let e = s.length - 1; e >= 0; e -= 1) {
          let t = s[e],
            {
              isExternal: c,
              modifiers: d,
              hasImportantModifier: u,
              baseClassName: p,
              maybePostfixModifierPosition: m
            } = r(t);
          if (c) {
            i = t + (i.length > 0 ? " " + i : i);
            continue;
          }
          let f = !!m,
            h = o(f ? p.substring(0, m) : p);
          if (!h) {
            if (!f || !(h = o(p))) {
              i = t + (i.length > 0 ? " " + i : i);
              continue;
            }
            f = !1;
          }
          let g = 0 === d.length ? "" : 1 === d.length ? d[0] : n(d).join(":"),
            b = u ? g + "!" : g,
            y = b + h;
          if (l.indexOf(y) > -1) continue;
          l.push(y);
          let w = a(h, f);
          for (let e = 0; e < w.length; ++e) {
            let t = w[e];
            l.push(b + t);
          }
          i = t + (i.length > 0 ? " " + i : i);
        }
        return i;
      })(e, r);
      return a(e, n), n;
    }, n = e => {
      var s;
      let u;
      return o = (r = {
        cache: (e => {
          if (e < 1) return {
            get: () => void 0,
            set: () => {}
          };
          let t = 0,
            r = Object.create(null),
            o = Object.create(null),
            a = (a, n) => {
              r[a] = n, ++t > e && (t = 0, o = r, r = Object.create(null));
            };
          return {
            get(e) {
              let t = r[e];
              return void 0 !== t ? t : void 0 !== (t = o[e]) ? (a(e, t), t) : void 0;
            },
            set(e, t) {
              e in r ? r[e] = t : a(e, t);
            }
          };
        })((s = [].reduce((e, t) => t(e), t())).cacheSize),
        parseClassName: (e => {
          let {
              prefix: t,
              experimentalParseClassName: r
            } = e,
            o = e => {
              let t,
                r = [],
                o = 0,
                a = 0,
                n = 0,
                l = e.length;
              for (let s = 0; s < l; s++) {
                let l = e[s];
                if (0 === o && 0 === a) {
                  if (":" === l) {
                    r.push(e.slice(n, s)), n = s + 1;
                    continue;
                  }
                  if ("/" === l) {
                    t = s;
                    continue;
                  }
                }
                "[" === l ? o++ : "]" === l ? o-- : "(" === l ? a++ : ")" === l && a--;
              }
              let s = 0 === r.length ? e : e.slice(n),
                i = s,
                c = !1;
              return s.endsWith("!") ? (i = s.slice(0, -1), c = !0) : s.startsWith("!") && (i = s.slice(1), c = !0), w(r, c, i, t && t > n ? t - n : void 0);
            };
          if (t) {
            let e = t + ":",
              r = o;
            o = t => t.startsWith(e) ? r(t.slice(e.length)) : w(y, !1, t, void 0, !0);
          }
          if (r) {
            let e = o;
            o = t => r({
              className: t,
              parseClassName: e
            });
          }
          return o;
        })(s),
        sortModifiers: (u = new Map(), s.orderSensitiveModifiers.forEach((e, t) => {
          u.set(e, 1e6 + t);
        }), e => {
          let t = [],
            r = [];
          for (let o = 0; o < e.length; o++) {
            let a = e[o],
              n = "[" === a[0],
              l = u.has(a);
            n || l ? (r.length > 0 && (r.sort(), t.push(...r), r = []), t.push(a)) : r.push(a);
          }
          return r.length > 0 && (r.sort(), t.push(...r)), t;
        }),
        ...(e => {
          let t = (e => {
              let {
                theme: t,
                classGroups: r
              } = e;
              return d(r, t);
            })(e),
            {
              conflictingClassGroups: r,
              conflictingClassGroupModifiers: o
            } = e;
          return {
            getClassGroupId: e => {
              if (e.startsWith("[") && e.endsWith("]")) {
                var r;
                let t, o, a;
                return -1 === (r = e).slice(1, -1).indexOf(":") ? void 0 : (o = (t = r.slice(1, -1)).indexOf(":"), (a = t.slice(0, o)) ? "arbitrary.." + a : void 0);
              }
              let o = e.split("-"),
                a = +("" === o[0] && o.length > 1);
              return c(o, a, t);
            },
            getConflictingClassGroupIds: (e, t) => {
              if (t) {
                let t = o[e],
                  a = r[e];
                if (t) {
                  if (a) {
                    let e = Array(a.length + t.length);
                    for (let t = 0; t < a.length; t++) e[t] = a[t];
                    for (let r = 0; r < t.length; r++) e[a.length + r] = t[r];
                    return e;
                  }
                  return t;
                }
                return a || i;
              }
              return r[e] || i;
            }
          };
        })(s)
      }).cache.get, a = r.cache.set, n = l, l(e);
    }, (...e) => n(((...e) => {
      let t,
        r,
        o = 0,
        a = "";
      for (; o < e.length;) (t = e[o++]) && (r = v(t)) && (a && (a += " "), a += r);
      return a;
    })(...e)));
  e.s(["cn", 0, function (...e) {
    return ep(function () {
      for (var e, t, r = 0, o = "", a = arguments.length; r < a; r++) (e = arguments[r]) && (t = function e(t) {
        var r,
          o,
          a = "";
        if ("string" == typeof t || "number" == typeof t) a += t;else if ("object" == typeof t) if (Array.isArray(t)) {
          var n = t.length;
          for (r = 0; r < n; r++) t[r] && (o = e(t[r])) && (a && (a += " "), a += o);
        } else for (o in t) t[o] && (a && (a += " "), a += o);
        return a;
      }(e)) && (o && (o += " "), o += t);
      return o;
    }(e));
  }], 47163);
}
