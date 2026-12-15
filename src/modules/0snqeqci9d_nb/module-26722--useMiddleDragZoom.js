// Recovered factory; IDs 26722. Original names not inferred.
// Bundle: out/_next/static/chunks/0snqeqci9d_nb.js
e => {
  "use strict";

  var t = e.i(35356),
    r = e.i(21761);
  e.s(["useMiddleDragZoom", 0, function (e) {
    let n = (0, t.useRef)(null),
      [i, a] = (0, t.useState)(!1);
    return (0, t.useEffect)(() => () => n.current?.(), []), {
      zoomDragging: i,
      onPointerDownCapture: t => {
        if (1 !== t.button || !(t.ctrlKey || t.metaKey) || n.current) return;
        let i = e();
        if (!i) return;
        t.preventDefault(), t.stopPropagation();
        let l = t.currentTarget,
          o = t.pointerId,
          s = t.clientX,
          u = e => {
            e.pointerId === o && i.update((0, r.dragZoomScale)(i.scale, e.clientX - s, .05, 8));
          },
          c = () => {
            n.current = null, window.removeEventListener("pointermove", u), window.removeEventListener("pointerup", d), window.removeEventListener("pointercancel", d), window.removeEventListener("blur", c), l.removeEventListener("lostpointercapture", d), a(!1);
            try {
              l.releasePointerCapture(o);
            } catch {}
          },
          d = e => {
            e.pointerId === o && c();
          };
        n.current = c, a(!0), window.addEventListener("pointermove", u), window.addEventListener("pointerup", d), window.addEventListener("pointercancel", d), window.addEventListener("blur", c), l.addEventListener("lostpointercapture", d);
        try {
          l.setPointerCapture(o);
        } catch {}
      }
    };
  }]);
}
