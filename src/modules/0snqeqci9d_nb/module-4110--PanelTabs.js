// Recovered factory; IDs 4110. Original names not inferred.
// Bundle: out/_next/static/chunks/0snqeqci9d_nb.js
e => {
  "use strict";

  var t = e.i(88752),
    r = e.i(47163);
  e.s(["PanelTabs", 0, function ({
    tabs: e,
    value: n,
    onChange: i,
    ariaLabel: a,
    labelFor: l
  }) {
    return (0, t.jsx)("div", {
      role: "tablist",
      "aria-label": a,
      className: "flex shrink-0 border-b border-border bg-panel-deep",
      children: e.map(e => {
        let a = n === e.id,
          o = l?.(e) || e.label;
        return (0, t.jsxs)("button", {
          type: "button",
          role: "tab",
          "aria-selected": a,
          onClick: () => i(e.id),
          title: o,
          className: (0, r.cn)("flex h-9 min-w-0 flex-1 items-center justify-center gap-1.5 border-t-[3px] px-2 text-xs font-medium transition-colors", a ? "border-primary bg-panel text-foreground" : "border-transparent text-muted-foreground hover:text-foreground"),
          children: [(0, t.jsx)("span", {
            className: (0, r.cn)("shrink-0", a ? "text-primary" : "text-[#545559]"),
            children: e.icon
          }), (0, t.jsx)("span", {
            className: "truncate",
            children: o
          })]
        }, e.id);
      })
    });
  }]);
}
