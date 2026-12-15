// Recovered factory; IDs 70523. Original names not inferred.
// Bundle: out/_next/static/chunks/2g4d3tj25w7nv.js
e => {
  "use strict";

  var t = e.i(35356),
    r = e.i(62749);
  function o(e = !1) {
    let a = (0, t.useRef)(!1),
      n = (0, t.useCallback)(() => {
        a.current || (a.current = !0, (0, r.beginHistoryGesture)());
      }, []),
      l = (0, t.useCallback)(() => {
        a.current && (a.current = !1, (0, r.endHistoryGesture)());
      }, []),
      s = (0, t.useCallback)(() => a.current, []);
    return (0, t.useEffect)(() => l, [l]), (0, t.useEffect)(() => {
      if (e) return window.addEventListener("blur", l), () => window.removeEventListener("blur", l);
    }, [e, l]), (0, t.useMemo)(() => ({
      open: n,
      close: l,
      isOpen: s
    }), [n, l, s]);
  }
  e.s(["useHistoryGesture", 0, o, "useKeyRepeatHistoryGesture", 0, function () {
    let e = o(),
      {
        close: r
      } = e;
    return (0, t.useEffect)(() => (window.addEventListener("keyup", r), window.addEventListener("blur", r), () => {
      window.removeEventListener("keyup", r), window.removeEventListener("blur", r);
    }), [r]), e;
  }]);
}
