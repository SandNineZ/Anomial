// Recovered factory; IDs 49373. Original names not inferred.
// Bundle: out/_next/static/chunks/0snqeqci9d_nb.js
e => {
  "use strict";

  var t = e.i(88752),
    r = e.i(47163);
  function n({
    checked: e,
    size: i = "md"
  }) {
    let a = "lg" === i;
    return (0, t.jsx)("span", {
      "aria-hidden": !0,
      className: (0, r.cn)("discord-switch relative inline-flex shrink-0 items-center overflow-hidden rounded-full border-0", a ? "h-6 w-10" : "h-5 w-[34px]", e ? "discord-switch-on bg-primary" : "discord-switch-off bg-transparent"),
      children: (0, t.jsx)("span", {
        className: (0, r.cn)("discord-knob absolute rounded-full bg-primary-foreground", a ? "size-4.5" : "size-3.5", "left-[3px]", e && (a ? "translate-x-[16px]" : "translate-x-[14px]"))
      })
    });
  }
  e.s(["RadioDot", 0, function ({
    selected: e,
    size: n = "md"
  }) {
    let i = "lg" === n;
    return (0, t.jsx)("span", {
      "aria-hidden": !0,
      className: (0, r.cn)("discord-radio flex shrink-0 items-center justify-center rounded-full border-2", i ? "size-5.5" : "size-4.5", e ? "border-primary bg-primary" : "border-muted-foreground/50 bg-transparent"),
      children: (0, t.jsx)("span", {
        className: (0, r.cn)("discord-radio-dot rounded-full bg-white", i ? "size-2.5" : "size-2", e ? "scale-100" : "scale-0")
      })
    });
  }, "ToggleRow", 0, function ({
    checked: e,
    onChange: i,
    label: a,
    title: l,
    size: o = "md",
    className: s,
    children: u
  }) {
    return (0, t.jsxs)("label", {
      className: (0, r.cn)("relative flex cursor-pointer select-none items-center gap-2 rounded-lg px-2 py-1 transition-colors hover:bg-accent", e ? "text-foreground" : "text-muted-foreground", s),
      title: l,
      children: [(0, t.jsx)("input", {
        type: "checkbox",
        checked: e,
        onChange: i,
        className: "peer absolute inset-0 size-full cursor-pointer opacity-0"
      }), (0, t.jsx)(n, {
        checked: e,
        size: o
      }), a, u]
    });
  }, "ToggleSwitch", 0, n]);
}
