// Recovered factory; IDs 78532. Original names not inferred.
// Bundle: out/_next/static/chunks/05xqzarlt2cwl.js
e => {
  "use strict";

  const t = e.i(88752);
  e.s(["SplashScreen", 0, function ({label, progress = null}) {
    const determinate = Number.isFinite(progress);
    return (0, t.jsx)("div", {
      className: "anomial-startup-overlay",
      children: (0, t.jsxs)("main", {
        className: "anomial-startup",
        role: "status",
        "aria-live": "polite",
        "aria-busy": true,
        children: [(0, t.jsx)("img", {
          className: "anomial-startup-mark",
          src: "/anomial-mark.png",
          width: 256,
          height: 256,
          alt: ""
        }), (0, t.jsx)("h1", {
          className: "anomial-startup-name",
          children: "Anomial"
        }), (0, t.jsx)("p", {
          className: "anomial-startup-status",
          children: label
        }), (0, t.jsx)("div", {
          className: "anomial-startup-progress",
          "data-indeterminate": determinate ? undefined : "",
          "aria-hidden": true,
          children: (0, t.jsx)("span", {
            style: determinate ? {width: Math.max(0, Math.min(1, progress)) * 100 + "%"} : undefined
          })
        })]
      })
    });
  }], 78532);
}
