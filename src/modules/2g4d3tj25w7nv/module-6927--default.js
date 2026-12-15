// Recovered factory; IDs 6927. Original names not inferred.
// Bundle: out/_next/static/chunks/2g4d3tj25w7nv.js
e => {
  "use strict";

  var t = e.i(35356);
  let r = (...e) => e.filter((e, t, r) => !!e && "" !== e.trim() && r.indexOf(e) === t).join(" ").trim(),
    o = e => {
      let t = e.replace(/^([A-Z])|[\s-_]+(\w)/g, (e, t, r) => r ? r.toUpperCase() : t.toLowerCase());
      return t.charAt(0).toUpperCase() + t.slice(1);
    };
  var a = {
    xmlns: "http://www.w3.org/2000/svg",
    width: 24,
    height: 24,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round",
    strokeLinejoin: "round"
  };
  let n = (0, t.createContext)({}),
    l = (0, t.forwardRef)(({
      color: e,
      size: o,
      strokeWidth: l,
      absoluteStrokeWidth: s,
      className: i = "",
      children: c,
      iconNode: d,
      ...u
    }, p) => {
      let {
          size: m = 24,
          strokeWidth: f = 2,
          absoluteStrokeWidth: h = !1,
          color: g = "currentColor",
          className: b = ""
        } = (0, t.useContext)(n) ?? {},
        y = s ?? h ? 24 * Number(l ?? f) / Number(o ?? m) : l ?? f;
      return (0, t.createElement)("svg", {
        ref: p,
        ...a,
        width: o ?? m ?? a.width,
        height: o ?? m ?? a.height,
        stroke: e ?? g,
        strokeWidth: y,
        className: r("lucide", b, i),
        ...(!c && !(e => {
          for (let t in e) if (t.startsWith("aria-") || "role" === t || "title" === t) return !0;
          return !1;
        })(u) && {
          "aria-hidden": "true"
        }),
        ...u
      }, [...d.map(([e, r]) => (0, t.createElement)(e, r)), ...(Array.isArray(c) ? c : [c])]);
    });
  e.s(["default", 0, (e, a) => {
    let n = (0, t.forwardRef)(({
      className: n,
      ...s
    }, i) => (0, t.createElement)(l, {
      ref: i,
      iconNode: a,
      className: r(`lucide-${o(e).replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase()}`, `lucide-${e}`, n),
      ...s
    }));
    return n.displayName = o(e), n;
  }], 6927);
}
