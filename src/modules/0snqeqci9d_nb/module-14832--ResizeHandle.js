// Recovered factory; IDs 14832. Original names not inferred.
// Bundle: out/_next/static/chunks/0snqeqci9d_nb.js
e => {
  "use strict";

  var t = e.i(88752),
    r = e.i(35356),
    n = e.i(47163);
  e.s(["ResizeHandle", 0, function ({
    orientation: e,
    onResize: i,
    value: a,
    onDoubleClick: l,
    ...o
  }) {
    let s = (0, r.useRef)(null),
      u = "vertical" === e,
      c = (0, r.useCallback)(e => {
        e.preventDefault(), e.currentTarget.setPointerCapture(e.pointerId), s.current = {
          pos: u ? e.clientX : e.clientY,
          value: a
        }, document.body.classList.add("is-resizing", u ? "cursor-col-resize" : "cursor-row-resize");
      }, [u, a]),
      d = (0, r.useCallback)(e => {
        let t = s.current;
        t && i((u ? e.clientX : e.clientY) - t.pos, t.value);
      }, [u, i]),
      p = (0, r.useCallback)(e => {
        if (s.current) {
          s.current = null;
          try {
            e.currentTarget.releasePointerCapture(e.pointerId);
          } catch {}
          document.body.classList.remove("is-resizing", "cursor-col-resize", "cursor-row-resize");
        }
      }, []);
    return (0, t.jsxs)("div", {
      role: "separator",
      "aria-orientation": u ? "vertical" : "horizontal",
      "aria-label": o["aria-label"],
      onPointerDown: c,
      onPointerMove: d,
      onPointerUp: p,
      onPointerCancel: p,
      onDoubleClick: l,
      className: (0, n.cn)("group relative z-10 shrink-0 touch-none bg-transparent", u ? "w-1.5 cursor-col-resize" : "h-1.5 cursor-row-resize"),
      children: [(0, t.jsx)("span", {
        className: (0, n.cn)("pointer-events-none absolute rounded-full bg-transparent transition-colors group-hover:bg-primary/60", u ? "inset-x-0 top-1/2 h-10 -translate-y-1/2" : "inset-y-0 left-1/2 w-10 -translate-x-1/2")
      }), (0, t.jsx)("span", {
        className: (0, n.cn)("absolute", u ? "inset-y-0 -left-1 -right-1" : "inset-x-0 -top-1 -bottom-1")
      })]
    });
  }]);
}
