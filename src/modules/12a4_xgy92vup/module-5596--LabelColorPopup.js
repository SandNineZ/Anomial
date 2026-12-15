// Recovered factory; IDs 5596. Original names not inferred.
// Bundle: out/_next/static/chunks/12a4_xgy92vup.js
e => {
  "use strict";

  var t = e.i(88752),
    r = e.i(35356),
    n = e.i(31284),
    i = e.i(20414),
    a = e.i(87163),
    o = e.i(62749),
    l = e.i(47163);
  e.s(["LabelColorPopup", 0, function ({
    layerId: e,
    current: s,
    anchor: u,
    onClose: c,
    onPick: d
  }) {
    let f = (0, r.useRef)(null);
    (0, r.useEffect)(() => {
      let e = e => {
          f.current?.contains(e.target) || c();
        },
        t = e => {
          "Escape" === e.key && (e.stopPropagation(), c());
        };
      return window.addEventListener("pointerdown", e, !0), window.addEventListener("keydown", t, !0), window.addEventListener("scroll", c, !0), () => {
        window.removeEventListener("pointerdown", e, !0), window.removeEventListener("keydown", t, !0), window.removeEventListener("scroll", c, !0);
      };
    }, [c]);
    let h = 22 * a.LABEL_PALETTE.length - 4 + 16,
      p = Math.min(Math.max(8, u.left - 8), window.innerWidth - h - 8),
      m = u.bottom + 4 + 34 > window.innerHeight ? u.top - 34 - 4 : u.bottom + 4;
    return (0, n.createPortal)((0, t.jsx)("div", {
      ref: f,
      onPointerDown: e => e.stopPropagation(),
      onClick: e => e.stopPropagation(),
      onDoubleClick: e => e.stopPropagation(),
      "data-label-color-popup": !0,
      role: "menu",
      "aria-label": "Layer label color",
      className: "fixed z-50 flex items-center gap-1 rounded-md border border-border bg-popover p-2 shadow-lg",
      style: {
        left: p,
        top: m,
        width: "max-content",
        height: "auto"
      },
      children: a.LABEL_PALETTE.map(r => {
        let n = (0, a.normalizeTagColor)(s) === r.color;
        return (0, t.jsx)("button", {
          type: "button",
          role: "menuitemradio",
          "aria-checked": n,
          onClick: () => (t => {
            if (d) {
              d(t), c();
              return;
            }
            let r = o.useEditor.getState(),
              n = r.selectedLayerIds.includes(e) ? r.selectedLayerIds : [e];
            (0, o.withHistoryGesture)(() => {
              for (let e of n) r.setLayerLabelColor(e, t);
            }), c();
          })(r.color),
          className: (0, l.cn)("flex size-[18px] shrink-0 cursor-pointer items-center justify-center rounded-full ring-1 ring-inset transition-transform hover:scale-110", n ? "ring-2 ring-foreground" : "ring-foreground/20"),
          style: {
            backgroundColor: r.color
          },
          "aria-label": `Label color ${r.name}`,
          title: r.name,
          children: n && (0, t.jsx)(i.Check, {
            className: "size-2.5 stroke-[3] text-primary-foreground",
            "aria-hidden": !0
          })
        }, r.name);
      })
    }), document.body);
  }]);
}
