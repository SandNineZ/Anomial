// Recovered factory; IDs 23370, 41385. Original names not inferred.
// Bundle: out/_next/static/chunks/2g4d3tj25w7nv.js
e => {
  "use strict";

  var t = e.i(88752),
    r = e.i(35356),
    o = e.i(70523),
    a = e.i(47163);
  const modFieldBackgroundEvent = 'animoia:property-field-background-change';
  const modFieldBackgroundKey = 'animoia:property-field-background';
  const modFieldBrightnessKey = 'animoia:property-field-background-brightness';
  const modFieldDefaults = Object.freeze({ enabled: true, brightness: 0 });
  const modFieldSubscribers = new Set();
  function modClampFieldBrightness(value) {
    const number = Number(value);
    return Number.isFinite(number) ? Math.max(-100, Math.min(100, Math.round(number))) : 0;
  }
  function modReadFieldAppearance(fallback = modFieldDefaults) {
    try {
      const storage = globalThis.localStorage;
      if (!storage) return fallback;
      return { enabled: storage.getItem(modFieldBackgroundKey) !== 'false', brightness: modClampFieldBrightness(storage.getItem(modFieldBrightnessKey)) };
    } catch { return fallback; }
  }
  let modFieldAppearance = Object.freeze(modReadFieldAppearance());
  function modPublishFieldAppearance(next) {
    if (next.enabled === modFieldAppearance.enabled && next.brightness === modFieldAppearance.brightness) return;
    modFieldAppearance = Object.freeze(next);
    for (const notify of modFieldSubscribers) notify();
  }
  function modSyncFieldAppearance(event) {
    if (event?.type === 'storage' && event.key !== null && ![modFieldBackgroundKey, modFieldBrightnessKey].includes(event.key)) return;
    const detail = event?.type === modFieldBackgroundEvent ? event.detail : null;
    modPublishFieldAppearance(detail && typeof detail.enabled === 'boolean'
      ? { enabled: detail.enabled, brightness: modClampFieldBrightness(detail.brightness) }
      : modReadFieldAppearance(modFieldAppearance));
  }
  function modSubscribeFieldAppearance(notify) {
    if (!modFieldSubscribers.size) {
      window.addEventListener(modFieldBackgroundEvent, modSyncFieldAppearance);
      window.addEventListener('storage', modSyncFieldAppearance);
      modSyncFieldAppearance();
    }
    modFieldSubscribers.add(notify);
    return () => {
      modFieldSubscribers.delete(notify);
      if (!modFieldSubscribers.size) {
        window.removeEventListener(modFieldBackgroundEvent, modSyncFieldAppearance);
        window.removeEventListener('storage', modSyncFieldAppearance);
      }
    };
  }
  function usePropertyFieldAppearance() {
    return (0, r.useSyncExternalStore)(modSubscribeFieldAppearance, () => modFieldAppearance, () => modFieldDefaults);
  }
  function setPropertyFieldAppearance(patch) {
    const next = {
      enabled: typeof patch.enabled === 'boolean' ? patch.enabled : modFieldAppearance.enabled,
      brightness: patch.brightness === undefined ? modFieldAppearance.brightness : modClampFieldBrightness(patch.brightness)
    };
    try {
      localStorage.setItem(modFieldBackgroundKey, String(next.enabled));
      localStorage.setItem(modFieldBrightnessKey, String(next.brightness));
    } catch {}
    modPublishFieldAppearance(next);
    window.dispatchEvent(new CustomEvent(modFieldBackgroundEvent, { detail: next }));
  }
  function propertyFieldBackgroundColor(brightness) {
    const value = modClampFieldBrightness(brightness);
    if (!value) return undefined;
    return `color-mix(in srgb, var(--input) ${100 - Math.abs(value)}%, ${value > 0 ? 'white' : 'black'} ${Math.abs(value)}%)`;
  }
  function n(e) {
    return e.replace(/,/g, ".");
  }
  function l(e) {
    let t = e < 0,
      r = Math.abs(e),
      o = Math.floor(r / 360),
      a = Number((r - 360 * o).toPrecision(12));
    return a >= 360 ? {
      revs: t ? -(o + 1) : o + 1,
      degrees: 0
    } : {
      revs: t ? -o : o,
      degrees: a
    };
  }
  function s(e, t) {
    return (e < 0 || Object.is(e, -0) ? -1 : 1) * (360 * Math.abs(e) + t);
  }
  function i(e) {
    let t = e < 0 || Object.is(e, -0);
    return `${t ? "-" : ""}${Math.abs(Math.round(e))}`;
  }
  var c = e.i(84334);
  function d() {
    let e,
      t = (0, r.useRef)(null);
    t.current ??= (e = !1, {
      pressed() {
        e = !0;
      },
      focused(t) {
        t || (e = !1);
      },
      blurred() {
        e = !1;
      },
      ownsArrowKeys: () => !e
    });
    let o = t.current,
      a = (0, r.useCallback)(() => o.pressed(), [o]),
      n = (0, r.useCallback)(e => o.focused(e), [o]),
      l = (0, r.useCallback)(() => o.blurred(), [o]),
      s = (0, r.useCallback)(() => o.ownsArrowKeys(), [o]),
      i = (0, r.useCallback)(e => {
        e instanceof HTMLElement && e.blur();
      }, []);
    return (0, r.useMemo)(() => ({
      markPointerPress: a,
      markFocus: n,
      markBlur: l,
      ownsArrowKeys: s,
      releaseAfterDrag: i
    }), [a, n, l, s, i]);
  }
  function u(e) {
    return e.ctrlKey || e.metaKey;
  }
  e.s(["useArrowKeyOwnership", 0, d], 41385);
  let p = (e, t) => Math.round(e / t) * t + 0;
  function m(e, t) {
    return e && t ? "text-prop-value-animated-modified" : t ? "text-prop-value-modified" : e ? "text-prop-value-animated" : "text-prop-value";
  }
  e.s(["ScrubInput", 0, function e({
    value: f,
    rawValue: h,
    onChange: g,
    label: b,
    min: y = -1 / 0,
    max: w = 1 / 0,
    step: k = 1,
    perPixel: v = 1,
    precision: x = 1,
    unit: S,
    rotation: M = !1,
    rotationClassName: C,
    wrapText: N,
    snapDrag: K,
    invertDrag: yAxisInverted = !1,
    timecodeFps: A,
    integer: z = !1,
    animated: E = !1,
    hasModifiers: j = !1,
    formatValue: T,
    formatEdit: L,
    className: P,
    graphHighlight: R
  }) {
    const fieldAppearance = usePropertyFieldAppearance();
    const fieldBgEnabled = fieldAppearance.enabled;
    const fieldBackgroundMode = !fieldBgEnabled ? 'off' : fieldAppearance.brightness ? 'adjusted' : 'default';
    let D = {
        ...(R ? {
        color: R,
        fontWeight: 700
        } : {}),
        ...(fieldBackgroundMode === 'adjusted' ? { '--mod-property-field-background': propertyFieldBackgroundColor(fieldAppearance.brightness) } : {})
      },
      [$, B] = (0, r.useState)(!1),
      [O, I] = (0, r.useState)(""),
      F = (0, r.useRef)(null),
      [G, H] = (0, r.useState)(!1),
      U = d(),
      V = h ?? f,
      W = $ || G ? V : f,
      J = (0, r.useCallback)(e => {
        let t = Math.max(y, Math.min(w, e));
        return z ? Math.round(t) : M || A ? t : Math.round((t + Number.EPSILON) * 100) / 100;
      }, [y, w, z, M, A]),
      {
        open: X,
        close: _
      } = (0, o.useHistoryGesture)(),
      q = (0, o.useKeyRepeatHistoryGesture)(),
      Z = (0, r.useCallback)(e => {
        if (!$ && e.button===0) {
          try {
            e.currentTarget.setPointerCapture?.(e.pointerId);
            e.currentTarget.requestPointerLock?.()?.catch?.(()=>{});
          } catch {}
          U.markPointerPress(), F.current = {
            element:e.currentTarget,
            pointerId:e.pointerId,
            lastY: e.clientY,
            startV: V,
            lastValue:V,
            moved: !1
          }, H(!0);
        }
      }, [$, V, U]),
      Q = (0, r.useCallback)(e => {
        let t = F.current;
        if (!t || e.pointerId!==t.pointerId) return;
        const delta=document.pointerLockElement===e.currentTarget?e.movementY:e.clientY-t.lastY;
        t.lastY=e.clientY;
        if(!Number.isFinite(delta)||delta===0)return;
        t.moved=true;
        // Keep fractional motion. Round only the emitted value, never the accumulator.
        const direction=yAxisInverted?-1:1;
        t.startV=Math.max(y,Math.min(w,t.startV-delta*direction*v*(u(e)?.1:1)));
        const value=J(e.shiftKey&&K?p(t.startV,K):t.startV);
        if(value===t.lastValue)return;
        t.lastValue=value;X();g(value,"drag");
      }, [g, J, v, X, K, y, w, yAxisInverted]),
      Y = (0, r.useCallback)(e => {
        let t = F.current;
        if(t&&e.pointerId!==t.pointerId)return;
        if (F.current = null, t?.moved && U.releaseAfterDrag(e.currentTarget), document.pointerLockElement===e.currentTarget&&document.exitPointerLock(), _(), H(!1), t && !t.moved) {
          let e = L ? L(V) : A ? (0, c.formatTimecode)(V, A) : z ? String(Math.round(V)) : String(Number(V.toFixed(2)));
          I(e), eo.current = e, ea.current = !1, et.current = !1, B(!0);
        }
        try{e.currentTarget.releasePointerCapture?.(e.pointerId)}catch{}
      }, [V, L, A, z, _, U]),
      ee = (0, r.useCallback)(e => {
        const t=F.current;if(!t)return;
        F.current=null;
        if(document.pointerLockElement===e.currentTarget)document.exitPointerLock();
        try{e.currentTarget.releasePointerCapture?.(t.pointerId)}catch{}
        _();H(!1);
      }, [_]),
      et = (0, r.useRef)(!0),
      er = (0, r.useCallback)(e => A ? (0, c.parseTimecode)(e, A) ?? NaN : function (e) {
        let t = n(e).trim();
        if (0 === t.length || !/^[\d.+\-*/()\s]+$/.test(t)) return NaN;
        let r = 0,
          o = () => t[r] ?? "",
          a = () => {
            for (; r < t.length && (" " === t[r] || "	" === t[r]);) r++;
          },
          l = () => {
            let e = s();
            for (a(); "+" === o() || "-" === o();) {
              let o = t[r++],
                n = s();
              e = "+" === o ? e + n : e - n, a();
            }
            return e;
          },
          s = () => {
            let e = i();
            for (a(); "*" === o() || "/" === o();) {
              let o = t[r++],
                n = i();
              e = "*" === o ? e * n : e / n, a();
            }
            return e;
          },
          i = () => {
            if (a(), "-" === o()) return r++, -i();
            if ("+" === o()) return r++, i();
            if ("(" === o()) {
              r++;
              let e = l();
              return (a(), ")" !== o()) ? NaN : (r++, e);
            }
            let e = r;
            for (; r < t.length && /[\d]/.test(t[r]);) r++;
            if ("." === o()) for (r++; r < t.length && /[\d]/.test(t[r]);) r++;
            return r === e || r === e + 1 && "." === t[e] ? NaN : Number.parseFloat(t.slice(e, r));
          },
          c = l();
        return (a(), r !== t.length) ? NaN : Number.isFinite(c) ? c : NaN;
      }(e), [A]),
      eo = (0, r.useRef)(""),
      ea = (0, r.useRef)(!1),
      en = (0, r.useCallback)(() => {
        if (et.current) return;
        et.current = !0;
        let e = er(O);
        Number.isNaN(e) || g(J(e), "typed"), B(!1);
      }, [O, g, J, er]),
      el = (0, r.useCallback)(() => {
        if (et.current = !0, ea.current) {
          let e = er(eo.current);
          Number.isNaN(e) || g(J(e), "typed");
        }
        ea.current = !1, B(!1);
      }, [er, g, J]),
      es = (0, r.useCallback)((e, t) => {
        let r = er(O);
        if (Number.isNaN(r)) return;
        let o = J(r + e * (t ? 10 : 1) * (A ? 1 / A : 1)),
          a = void 0 !== N && N > 0 ? (o % N + N) % N : o;
        I(A ? (0, c.formatTimecode)(o, A) : String(a)), ea.current = !0, g(o, "typed");
      }, [O, J, g, A, er, N]),
      ei = (0, r.useRef)(en);
    (0,r.useEffect)(()=>()=>{const active=F.current;if(!active)return;F.current=null;if(document.pointerLockElement===active.element)document.exitPointerLock();try{active.element.releasePointerCapture?.(active.pointerId)}catch{} _()},[_]);
    if (ei.current = en, (0, r.useEffect)(() => () => ei.current(), []), M) {
      let r,
        o,
        n,
        c,
        d = l(V),
        u = l(W);
      return (0, t.jsxs)("div", {
        className: (0, a.cn)("flex items-center", m(E, j), C),
        role: "group",
        "aria-label": `${b}: ${r = f < 0 ? "-" : "", n = Math.floor((o = Math.abs(f)) / 360), (c = Math.round(o - 360 * n)) >= 360 ? `${r}${n + 1}x0` : `${r}${n}x${c}`}\xb0, as revolutions and degrees`,
        children: [(0, t.jsx)(e, {
          value: u.revs,
          rawValue: d.revs,
          onChange: (e, t) => g(J(s(e, d.degrees)), t),
          label: `${b} revolutions`,
          integer: !0,
          perPixel: .05,
          formatValue: i,
          formatEdit: i,
          animated: E,
          hasModifiers: j,
          graphHighlight: R,
          className: "w-14"
        }), (0, t.jsx)("span", {
          "aria-hidden": "true",
          className: "text-[9px] opacity-60",
          children: "×"
        }), (0, t.jsx)(e, {
          value: W,
          rawValue: V,
          onChange: (e, t) => g(J("typed" === t ? s(d.revs, e) : e), t),
          label: `${b} degrees`,
          formatValue: e => String(Math.round(l(e).degrees)),
          formatEdit: e => String(l(e).degrees),
          wrapText: 360,
          unit: "°",
          snapDrag: 10,
          animated: E,
          hasModifiers: j,
          graphHighlight: R,
          className: "w-14"
        })]
      });
    }
    let ec = T ? T(W) : A ? (0, c.formatTimecode)(W, A) : z ? String(Math.round(W)) : W.toFixed(1),
      ed = A ? void 0 : S;
    return $ ? (0, t.jsx)("input", {
      autoFocus: !0,
      "data-numeric-edit": "true",
      "data-mod-field-background": fieldBackgroundMode,
      "data-graph-highlight": R,
      "data-scrub-field": "",
      style: D,
      onFocus: e => e.currentTarget.select(),
      value: O,
      onChange: e => {
        let t = e.currentTarget,
          r = A ? t.value : n(t.value);
        if (r !== t.value) {
          let {
            selectionStart: e,
            selectionEnd: o
          } = t;
          t.value = r, t.setSelectionRange(e, o);
        }
        I(r);
      },
      onBlur: en,
      onKeyDown: e => {
        e.nativeEvent.isComposing || 229 === e.keyCode || ("Enter" === e.key && en(), "Escape" === e.key && el(), ("ArrowUp" === e.key || "ArrowDown" === e.key) && (e.preventDefault(), q.open(), es("ArrowUp" === e.key ? 1 : -1, e.shiftKey)));
      },
      className: (0, a.cn)("h-5 w-14 rounded border border-ring bg-input px-1 text-right font-mono text-xs text-foreground outline-none", P),
      "aria-label": `${b}. Arrow keys step by 1, Shift+arrows by 10.`,
      "data-scope-neutral": ""
    }) : (0, t.jsxs)("button", {
      type: "button",
      "data-scrub-field": "",
      "data-mod-field-background": fieldBackgroundMode,
      "data-graph-highlight": R,
      style: D,
      "data-scope-neutral": "",
      onPointerDown: Z,
      onPointerMove: Q,
      onPointerUp: Y,
      onPointerCancel: ee,
      onLostPointerCapture:e=>{if(F.current&&document.pointerLockElement!==e.currentTarget)ee(e)},
      onFocus: () => U.markFocus(null !== F.current),
      onBlur: U.markBlur,
      onKeyDown: e => {
        if ("ArrowUp" !== e.key && "ArrowDown" !== e.key || !U.ownsArrowKeys()) return;
        let t = "ArrowUp" === e.key ? 1 : -1;
        e.preventDefault(), q.open(), g(J(function (e, t, r, o, a, n = !1) {
          if (n && a) {
            let r = p(e, a);
            return 1e-9 > Math.abs(r - e) ? e + t * a : Math.sign(r - e) === t ? r : r + t * a;
          }
          return e + t * (o ? .1 * r : r);
        }(V, t, k, u(e), K, e.shiftKey)), "arrow");
      },
      className: (0, a.cn)("scrub-cursor h-5 w-14 rounded px-1 text-right font-mono text-xs tabular-nums hover:bg-accent cursor-ns-resize", fieldBgEnabled && "border border-border bg-input", m(E, j), P),
      "aria-label": b,
      children: [(0,t.jsx)('span',{'data-scrub-value':'',children:ec}), ed && (0, t.jsx)("span", {
        "data-scrub-unit":"",
        className: "text-[9px]",
        children: ed.trim()
      })]
    });
  }, "usePropertyFieldAppearance", 0, usePropertyFieldAppearance, "setPropertyFieldAppearance", 0, setPropertyFieldAppearance, "propertyFieldBackgroundColor", 0, propertyFieldBackgroundColor, "isPrecisionModifier", 0, u, "propertyStateTone", 0, m, "stopwatchTone", 0, function (e, t) {
    return e || t ? m(e, t) : "text-muted-foreground/50 hover:text-muted-foreground";
  }], 23370);
}
