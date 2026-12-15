// Recovered factory; IDs 1522. Original names not inferred.
// Bundle: out/_next/static/chunks/0snqeqci9d_nb.js
e => {
  "use strict";

  var t = e.i(88752),
    r = e.i(55107),
    n = e.i(61161),
    i = e.i(47163);
  e.s(["FIXED_SECTION_COLOR", 0, "bg-destructive/80", "PropertySection", 0, function ({
    title: e,
    color: a,
    colorStyle: l,
    open: o,
    onToggle: s,
    headerExtra: u,
    children: c,
    dimmed: d = !1,
    onContextMenu: p,
    onSelect: x,
    selected: h = !1,
    fxId: f,
    className: y,
    bodyClassName: g
  }) {
    return (0, t.jsxs)("section", {
      "data-fx-pinned": f,
      className: y,
      children: [(0, t.jsxs)("div", {
        "data-fx-header": f,
        className: (0, i.cn)("flex h-7 shrink-0 items-center gap-1 border-b border-border pl-1 pr-1.5", h ? "bg-accent" : "bg-panel hover:bg-accent/40", d && "opacity-60"),
        onContextMenu: p,
        onClick: x,
        onDoubleClick: x ? s : void 0,
        children: [x ? (0, t.jsxs)(t.Fragment, {
          children: [(0, t.jsx)("button", {
            type: "button",
            onClick: e => {
              e.stopPropagation(), s();
            },
            className: "flex size-4 shrink-0 items-center justify-center text-muted-foreground",
            "aria-expanded": o,
            "aria-label": `${o ? "Collapse" : "Expand"} ${e}`,
            children: o ? (0, t.jsx)(r.ChevronDown, {
              className: "size-3"
            }) : (0, t.jsx)(n.ChevronRight, {
              className: "size-3"
            })
          }), (0, t.jsx)("span", {
            className: (0, i.cn)("ml-0.5 mr-1 size-2.5 shrink-0 rounded-[3px]", !l && a),
            style: l ? {
              backgroundColor: l
            } : void 0,
            "aria-hidden": !0
          }), (0, t.jsx)("span", {
            className: "min-w-0 flex-1 truncate text-xs text-foreground",
            children: e
          })]
        }) : (0, t.jsxs)("button", {
          type: "button",
          onClick: s,
          className: "flex min-w-0 flex-1 items-center gap-1 text-left",
          "aria-expanded": o,
          "aria-label": `${o ? "Collapse" : "Expand"} ${e}`,
          children: [(0, t.jsx)("span", {
            className: "flex size-4 items-center justify-center text-muted-foreground",
            children: o ? (0, t.jsx)(r.ChevronDown, {
              className: "size-3"
            }) : (0, t.jsx)(n.ChevronRight, {
              className: "size-3"
            })
          }), (0, t.jsx)("span", {
            className: (0, i.cn)("ml-0.5 mr-1 size-2.5 shrink-0 rounded-[3px]", !l && a),
            style: l ? {
              backgroundColor: l
            } : void 0,
            "aria-hidden": !0
          }), (0, t.jsx)("span", {
            className: "min-w-0 flex-1 truncate text-xs text-foreground",
            children: e
          })]
        }), u]
      }), o && (0, t.jsx)("div", {
        className: (0, i.cn)("flex flex-col gap-0.5 border-b border-border bg-panel-deep/60 py-1.5 pl-7 pr-2", g),
        children: c
      })]
    });
  }, "PropertySubSection", 0, function ({
    title: e,
    children: i,
    open: a,
    onToggle: l
  }) {
    return (0, t.jsxs)("div", {
      className: "flex flex-col gap-1",
      children: [(0, t.jsxs)("button", {
        type: "button",
        onClick: l,
        "aria-expanded": a,
        "aria-label": `${a ? "Collapse" : "Expand"} ${e}`,
        className: "mt-1.5 flex w-full items-center gap-1 border-b border-border/60 pb-1 text-[10px] font-semibold uppercase tracking-widest text-foreground/80 transition-colors hover:text-foreground",
        children: [a ? (0, t.jsx)(r.ChevronDown, {
          className: "size-3 shrink-0"
        }) : (0, t.jsx)(n.ChevronRight, {
          className: "size-3 shrink-0"
        }), e]
      }), a && i]
    });
  }, "SECTION_BODY", 0, "pl-4 pr-3", "SectionNote", 0, function ({
    children: e
  }) {
    return (0, t.jsx)("p", {
      className: "text-pretty text-[10px] leading-relaxed text-muted-foreground",
      children: e
    });
  }, "SectionRow", 0, function ({
    label: e,
    title: r,
    children: n,
    disabled: a = !1
  }) {
    return (0, t.jsxs)("div", {
      className: (0, i.cn)("flex h-6 items-center justify-between gap-2", a && "pointer-events-none opacity-50"),
      children: [(0, t.jsx)("span", {
        className: (0, i.cn)("min-w-0 truncate text-xs text-muted-foreground", a && r && "pointer-events-auto cursor-help"),
        title: r,
        children: e
      }), (0, t.jsx)("div", {
        className: "flex shrink-0 items-center justify-end gap-1 pl-2",
        children: n
      })]
    });
  }, "VALUE_FIELD", 0, "w-16 pl-2"]);
}
