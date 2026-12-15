// Recovered factory; IDs 73806, 63558. Original names not inferred.
// Bundle: out/_next/static/chunks/0snqeqci9d_nb.js
e => {
  "use strict";

  var t = e.i(88752),
    r = e.i(54866),
    n = e.i(31836),
    i = e.i(84823),
    a = e.i(51288),
    l = e.i(48407),
    o = e.i(31552),
    s = e.i(96504),
    u = e.i(94902),
    c = e.i(69402),
    d = e.i(83819),
    p = e.i(33360),
    x = e.i(52944),
    h = e.i(61320),
    f = e.i(87163),
    y = e.i(47163);
  e.s(["LayerTypeIcon", 0, function ({
    layer: e,
    className: g
  }) {
    let m = "Layer",
      b = n.Box,
      v = (0, h.isDedicatedAdjustment)(e) && "precomp" !== e.type;
    return "precomp" === e.type ? [m, b] = ["Composition", u.Layers] : v ? [m, b] = ["Adjustment Layer", i.Contrast] : e.isNull ? [m, b] = ["Null Layer", o.Frame] : "video" === e.type ? [m, b] = ["Video", l.Film] : "image" === e.type ? [m, b] = ["Image", a.FileImage] : "audio" === e.type ? [m, b] = ["Audio", r.AudioLines] : "text" === e.type ? [m, b] = ["Text", x.Type] : "solid" === e.type ? [m, b] = ["Solid", c.RectangleHorizontal] : "shape" === e.type ? [m, b] = ["Shape", p.Shapes] : "connector" === e.type ? [m, b] = ["Connector", d.Route] : "convexHull" === e.type && ([m, b] = ["Convex Hull", s.Lasso]), e.adjustment && !v && (m = `${m} (Adjustment)`), (0, t.jsxs)("span", {
      className: (0, y.cn)("ml-0.5 mr-[5px] flex w-4 shrink-0 items-center justify-center", g),
      style: {
        color: (0, f.layerTagColor)(e)
      },
      title: m,
      children: [(0, t.jsx)(b, {
        className: "size-3",
        "aria-hidden": !0
      }), (0, t.jsx)("span", {
        className: "sr-only",
        children: m
      })]
    });
  }], 73806), e.s(["SwitchButton", 0, function ({
    on: e,
    onClick: r,
    label: n,
    title: i,
    children: a,
    offIcon: l,
    disabled: o
  }) {
    return (0, t.jsx)("button", {
      type: "button",
      disabled: o,
      onPointerDown: e => {
        0 === e.button && e.stopPropagation();
      },
      onClick: e => {
        e.stopPropagation(), r();
      },
      className: "group flex size-[18px] shrink-0 items-center justify-center rounded-sm border border-border/70 bg-secondary/80 text-foreground/85 transition-colors hover:border-border hover:bg-accent hover:text-foreground disabled:opacity-40",
      "aria-pressed": e,
      "aria-label": n,
      title: i ?? n,
      children: (0, t.jsx)("span", {
        className: (0, y.cn)("flex items-center justify-center", !e && !l && "opacity-0 group-hover:opacity-55"),
        "aria-hidden": !0,
        children: !e && l ? l : a
      })
    });
  }, "SwitchSpacer", 0, function () {
    return (0, t.jsx)("span", {
      className: "size-[18px] shrink-0 rounded-sm border border-border/30 bg-secondary/35",
      "aria-hidden": !0
    });
  }], 63558);
}
