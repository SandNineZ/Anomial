// Recovered factory; IDs 86635, 50637, 96410. Original names not inferred.
// Bundle: out/_next/static/chunks/0k2u1upq8hql0.js
e => {
  "use strict";

  let r = (0, e.i(6927).default)("step-back", [["path", {
    d: "M13.971 4.285A2 2 0 0 1 17 6v12a2 2 0 0 1-3.029 1.715l-9.997-5.998a2 2 0 0 1-.003-3.432z",
    key: "19qhus"
  }], ["path", {
    d: "M21 20V4",
    key: "cb8qj8"
  }]]);
  e.s(["StepBack", 0, r], 86635);
  var t = e.i(88752),
    n = e.i(35356),
    a = e.i(47163);
  e.s(["FrameScrubber", 0, function ({
    frame: e,
    start: r,
    end: o,
    segments: i,
    disabled: l = !1,
    onScrub: d,
    ariaLabel: s,
    ariaValueText: u,
    segmentTitle: c
  }) {
    let p = (0, n.useRef)(null),
      b = (0, n.useRef)(!1),
      h = Math.max(1, o - r),
      m = e => {
        let t = p.current;
        if (!t) return r;
        let n = t.getBoundingClientRect();
        return r + Math.round((e - n.left) / n.width * h);
      };
    return (0, t.jsxs)("div", {
      ref: p,
      className: (0, a.cn)("relative h-7 shrink-0 touch-none select-none", l && "pointer-events-none opacity-60"),
      onPointerDown: e => {
        b.current = !0;
        try {
          e.currentTarget.setPointerCapture(e.pointerId);
        } catch {}
        d(m(e.clientX));
      },
      onPointerMove: e => b.current && d(m(e.clientX)),
      onPointerUp: () => b.current = !1,
      onPointerCancel: () => b.current = !1,
      role: "slider",
      "aria-label": s,
      "aria-disabled": l,
      "aria-valuemin": r,
      "aria-valuemax": o,
      "aria-valuenow": e,
      "aria-valuetext": u,
      tabIndex: 0,
      onKeyDown: r => {
        "PageUp" === r.key && d(e - (r.shiftKey ? 10 : 1)), "PageDown" === r.key && d(e + (r.shiftKey ? 10 : 1));
      },
      children: [(0, t.jsx)("div", {
        className: "pointer-events-none absolute inset-0 overflow-hidden rounded bg-secondary",
        title: c,
        "aria-hidden": !0,
        children: i.map(e => (0, t.jsx)("span", {
          className: "absolute inset-y-1",
          style: {
            left: `${(e.from - r) / h * 100}%`,
            width: `${(e.to - e.from + 1) / h * 100}%`,
            background: e.ok ? "#30a46c" : "#e5484d"
          }
        }, `${e.from}-${e.ok}`))
      }), (0, t.jsx)("div", {
        className: "pointer-events-none absolute inset-y-0 z-20 w-0.5 bg-playhead",
        style: {
          left: `${(e - r) / h * 100}%`
        },
        "aria-hidden": !0,
        children: (0, t.jsx)("div", {
          className: "-ml-[4px] size-0 border-x-[5px] border-t-[7px] border-x-transparent border-t-playhead"
        })
      })]
    });
  }], 50637);
  let o = "#1f1f21";
  e.s(["CONTROL_HALO", 0, "rgba(0,0,0,0.5)", "CONTROL_HALO_WIDTH", 0, 3, "CONTROL_HANDLE_OUTLINE", 0, "rgba(0,0,0,0.7)", "CONTROL_STROKE_WIDTH", 0, 1.5, "MARQUEE_BOX", 0, "pointer-events-none absolute border border-primary/60 bg-primary/10", "STAGE_FALLBACK", 0, o, "STAGE_HAIRLINE", 0, "rgba(255,255,255,0.22)", "VIEWPORT_FRAME", 0, "relative size-full overflow-hidden rounded-md border border-border/60 bg-panel-deep", "readStageColor", 0, function () {
    return "u" < typeof document ? o : getComputedStyle(document.documentElement).getPropertyValue("--panel").trim() || o;
  }], 96410);
}
