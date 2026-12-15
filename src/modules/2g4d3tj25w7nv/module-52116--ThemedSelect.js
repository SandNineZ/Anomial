// Recovered factory; IDs 52116. Original names not inferred.
// Bundle: out/_next/static/chunks/2g4d3tj25w7nv.js
e => {
  "use strict";

  var t = e.i(88752),
    r = e.i(35356),
    o = e.i(31284),
    a = e.i(20414),
    n = e.i(55107),
    l = e.i(47163);
  e.s(["ThemedSelect", 0, function ({
    value: e,
    options: s,
    onChange: i,
    ariaLabel: c,
    title: d,
    disabled: u,
    className: p,
    optionClassName: m,
    menuClassName: modMenuClassName,
    buttonLabel: f,
    searchable: h,
    onPreview: g
  }) {
    let [b, y] = (0, r.useState)(!1),
      [w, k] = (0, r.useState)({
        top: 0,
        left: 0,
        width: 0
      }),
      v = (0, r.useRef)(null),
      x = (0, r.useRef)(null),
      S = (0, r.useRef)(null),
      [M, C] = (0, r.useState)(0),
      [N, K] = (0, r.useState)(""),
      A = (0, r.useRef)(g);
    A.current = g;
    let z = (0, r.useRef)(!1),
      [E, j] = (0, r.useState)(null),
      T = (0, r.useCallback)(e => {
        A.current && (z.current = !0, A.current(e));
      }, []),
      L = (0, r.useCallback)(() => {
        j(null), z.current && (z.current = !1, A.current?.(null));
      }, []),
      P = E ?? e,
      R = s.find(e => e.value === P) ?? s[0],
      D = (0, r.useMemo)(() => {
        let e = N.trim().toLowerCase();
        if (!h || !e) return s;
        let t = s.filter(t => t.label.toLowerCase().includes(e)),
          r = 0,
          o = new Map();
        for (let e of s) e.separatorBefore && r++, o.set(e.value, r);
        return t.map((e, r) => ({
          ...e,
          separatorBefore: r > 0 && o.get(e.value) !== o.get(t[r - 1].value)
        }));
      }, [s, h, N]),
      $ = (0, r.useCallback)(() => {
        L(), y(!1);
      }, [L]),
      B = (0, r.useCallback)(() => {
        let e = v.current;
        if (!e) return;
        let t = e.getBoundingClientRect(),
          r = s.filter((e, t) => e.separatorBefore && t > 0).length,
          o = Math.min(24 * s.length + 9 * r + 8, 240);
        k({
          top: t.bottom + o > window.innerHeight - 8 ? Math.max(8, t.top - o - 2) : t.bottom + 2,
          left: Math.min(t.left, window.innerWidth - Math.max(t.width, 140) - 8),
          width: Math.max(t.width, 140)
        });
      }, [s]),
      O = (0, r.useCallback)(() => {
        v.current && (B(), C(Math.max(0, s.findIndex(t => t.value === e))), K(""), g && j(e), y(!0), requestAnimationFrame(() => {
          let e = x.current,
            t = e?.querySelector('[aria-selected="true"]');
          if (e && t instanceof HTMLElement) {
            let r = S.current ? S.current.offsetHeight + 8 : 0,
              o = t.offsetTop - e.offsetTop;
            o < e.scrollTop + r ? e.scrollTop = Math.max(0, o - r) : o + t.offsetHeight > e.scrollTop + e.clientHeight && (e.scrollTop = o + t.offsetHeight - e.clientHeight);
          }
          S.current?.focus({
            preventScroll: !0
          });
        }));
      }, [s, e, g, B]);
    return (0, r.useEffect)(() => {
      if (!b) return;
      let e = e => {
          x.current?.contains(e.target) || v.current?.contains(e.target) || $();
        },
        t = e => C(t => {
          let r = Math.max(0, Math.min(t + e, D.length - 1));
          return D[r] && T(D[r].value), r;
        }),
        r = e => {
          "Escape" === e.key ? (e.stopPropagation(), $()) : "ArrowDown" === e.key ? (e.preventDefault(), t(1)) : "ArrowUp" === e.key ? (e.preventDefault(), t(-1)) : "Enter" === e.key && (e.preventDefault(), y(!1), C(e => (L(), D[e] && i(D[e].value), e)));
        },
        o = e => {
          let t = x.current;
          if (t && (t === e.target || t.contains(e.target)) || z.current) return;
          let r = v.current;
          if (!r) return $();
          let o = r.getBoundingClientRect();
          if (o.bottom < 0 || o.top > window.innerHeight) return $();
          let a = r.closest(".editor-scroll");
          if (a) {
            let e = a.getBoundingClientRect();
            if (o.bottom <= e.top || o.top >= e.bottom) return $();
          }
          B();
        };
      return window.addEventListener("pointerdown", e, !0), window.addEventListener("keydown", r, !0), window.addEventListener("scroll", o, !0), () => {
        window.removeEventListener("pointerdown", e, !0), window.removeEventListener("keydown", r, !0), window.removeEventListener("scroll", o, !0);
      };
    }, [b, D, i, $, L, T, B]), (0, r.useEffect)(() => L, [L]), (0, t.jsxs)(t.Fragment, {
      children: [(0, t.jsxs)("button", {
        ref: v,
        type: "button",
        disabled: u,
        onMouseDown: e => {
          e.preventDefault(), e.stopPropagation();
        },
        onClick: e => {
          e.stopPropagation(), b ? $() : O();
        },
        onKeyDown: e => {
          ("ArrowDown" === e.key || "Enter" === e.key || " " === e.key) && (e.preventDefault(), e.stopPropagation(), b || O());
        },
        className: (0, l.cn)("flex h-6 min-w-0 shrink-0 items-center gap-1 rounded border border-border bg-secondary px-1.5 text-xs text-secondary-foreground outline-none hover:border-input focus-visible:ring-1 focus-visible:ring-ring disabled:opacity-40", p),
        role: "combobox",
        "aria-expanded": b,
        "aria-haspopup": "listbox",
        "aria-label": c,
        title: d,
        children: [void 0 === f && R?.icon && (0, t.jsx)("span", {
          className: "flex size-3 shrink-0 items-center justify-center [&>svg]:size-3",
          "aria-hidden": !0,
          children: R.icon
        }), (0, t.jsx)("span", {
          className: (0, l.cn)("min-w-0 flex-1 truncate text-left", m),
          children: f ?? R?.label ?? ""
        }), (0, t.jsx)(n.ChevronDown, {
          className: "size-2.5 shrink-0 text-muted-foreground",
          "aria-hidden": !0
        })]
      }), b && "u" > typeof document && (0, o.createPortal)((0, t.jsxs)("div", {
        ref: x,
        role: "listbox",
        "aria-label": c,
        tabIndex: -1,
        onPointerLeave: L,
        className: (0, l.cn)("editor-scroll fixed z-50 max-h-60 overflow-y-auto rounded-md border border-border bg-popover shadow-lg", h ? "pb-1" : "py-1", modMenuClassName),
        style: {
          top: w.top,
          left: w.left,
          width: w.width,
          height: "auto"
        },
        children: [h && (0, t.jsx)("div", {
          className: "sticky top-0 z-20 border-b border-border/50 bg-popover px-1.5 pb-1 pt-1",
          children: (0, t.jsx)("input", {
            ref: S,
            type: "text",
            value: N,
            onChange: e => {
              K(e.target.value), C(0);
            },
            onKeyDown: e => {
              "ArrowDown" !== e.key && "ArrowUp" !== e.key && "Enter" !== e.key && "Escape" !== e.key && e.stopPropagation();
            },
            placeholder: "Search…",
            className: "h-6 w-full rounded border border-border/50 bg-input px-1.5 text-[11px] text-foreground outline-none placeholder:text-muted-foreground focus-visible:ring-1 focus-visible:ring-ring",
            "aria-label": `Search ${c}`
          })
        }), 0 === D.length && (0, t.jsx)("div", {
          className: "px-2 py-1.5 text-[11px] text-muted-foreground",
          children: "No matches"
        }), D.map((e, o) => {
          let n = e.value === P;
          return (0, t.jsxs)(r.Fragment, {
            children: [e.separatorBefore && (0, t.jsx)("div", {
              className: "my-1 h-px bg-border",
              role: "separator",
              "aria-hidden": !0
            }), (0, t.jsxs)("button", {
              type: "button",
              role: "option",
              "aria-selected": n,
              onMouseDown: e => e.preventDefault(),
              onClick: t => {
                var r;
                t.stopPropagation(), r = e.value, L(), i(r), y(!1);
              },
              onPointerEnter: () => {
                C(o), T(e.value);
              },
              className: (0, l.cn)("flex h-6 w-full items-center gap-1.5 px-2 text-left text-[11px]", o === M ? "bg-accent text-accent-foreground" : "text-popover-foreground", m),
              style: {
                contentVisibility: "auto",
                containIntrinsicSize: "auto 24px"
              },
              children: [(0, t.jsx)("span", {
                className: "flex w-3 shrink-0 items-center justify-center",
                children: n && (0, t.jsx)(a.Check, {
                  className: "size-3",
                  "aria-hidden": !0
                })
              }), e.icon && (0, t.jsx)("span", {
                className: "flex size-3 shrink-0 items-center justify-center [&>svg]:size-3",
                "aria-hidden": !0,
                children: e.icon
              }), (0, t.jsx)("span", {
                className: "min-w-0 flex-1 truncate",
                style: e.style,
                children: e.label
              })]
            })]
          }, e.value);
        })]
      }), document.body)]
    });
  }]);
}
