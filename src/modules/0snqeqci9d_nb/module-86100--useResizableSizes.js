// Recovered factory; IDs 86100. Original names not inferred.
// Bundle: out/_next/static/chunks/0snqeqci9d_nb.js
e => {
  "use strict";

  var t = e.i(35356);
  e.s(["useResizableSizes", 0, function (e, r, n) {
    let i = (0, t.useCallback)(e => {
        let t = {};
        for (let i of Object.keys(r)) {
          let a = n[i],
            l = Number.isFinite(e[i]) ? e[i] : r[i];
          t[i] = Math.min(a.max, Math.max(a.min, l));
        }
        return t;
      }, [r, n]),
      [a, l] = (0, t.useState)(() => ({
        ...r
      }));
    (0, t.useEffect)(() => {
      try {
        let t = localStorage.getItem(e);
        t && l(i({
          ...r,
          ...JSON.parse(t)
        }));
      } catch {}
    }, [e]);
    let o = (0, t.useCallback)(t => {
        try {
          localStorage.setItem(e, JSON.stringify(t));
        } catch {}
      }, [e]),
      s = (0, t.useCallback)((e, t) => {
        l(r => {
          let n = i({
            ...r,
            [e]: t
          });
          return o(n), n;
        });
      }, [i, o]),
      u = (0, t.useCallback)(() => {
        let e = {
          ...r
        };
        l(e), o(e);
      }, [r, o]);
    return (0, t.useMemo)(() => ({
      sizes: a,
      setSize: s,
      reset: u,
      limits: n
    }), [a, s, u, n]);
  }]);
}
