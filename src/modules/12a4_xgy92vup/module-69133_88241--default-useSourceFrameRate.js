// Recovered factory; IDs 69133, 88241. Original names not inferred.
// Bundle: out/_next/static/chunks/12a4_xgy92vup.js
e => {
  "use strict";

  let t;
  var r = e.i(35356),
    n = e.i(56032),
    i = Object.prototype.hasOwnProperty;
  let a = new WeakMap(),
    o = () => {},
    l = o(),
    s = Object,
    u = e => e === l,
    c = (e, t) => ({
      ...e,
      ...t
    }),
    d = {},
    f = {},
    h = "undefined",
    p = typeof window != h,
    m = typeof document != h,
    g = p && "Deno" in window,
    y = (e, t) => {
      let r = a.get(e);
      return [() => !u(t) && e.get(t) || d, n => {
        if (!u(t)) {
          let i = e.get(t);
          t in f || (f[t] = i), r[5](t, c(i, n), i || d);
        }
      }, r[6], () => !u(t) && t in f ? f[t] : !u(t) && e.get(t) || d];
    },
    v = !0,
    [b, w] = p && window.addEventListener ? [window.addEventListener.bind(window), window.removeEventListener.bind(window)] : [o, o],
    x = {
      initFocus: e => (m && document.addEventListener("visibilitychange", e), b("focus", e), () => {
        m && document.removeEventListener("visibilitychange", e), w("focus", e);
      }),
      initReconnect: e => {
        let t = () => {
            v = !0, e();
          },
          r = () => {
            v = !1;
          };
        return b("online", t), b("offline", r), () => {
          w("online", t), w("offline", r);
        };
      }
    },
    k = !r.default.useId,
    E = !p || g,
    S = E ? r.useEffect : r.useLayoutEffect,
    j = "u" > typeof navigator && navigator.connection,
    L = !E && j && (["slow-2g", "2g"].includes(j.effectiveType) || j.saveData),
    C = new WeakMap(),
    M = (e, t) => e === `[object ${t}]`,
    R = 0,
    O = e => {
      let t,
        r,
        n = typeof e,
        i = s.prototype.toString.call(e),
        a = M(i, "Date"),
        o = M(i, "RegExp"),
        l = M(i, "Object");
      if (s(e) !== e || a || o) t = a ? e.toJSON() : "symbol" == n ? e.toString() : "string" == n ? JSON.stringify(e) : "" + e;else {
        if (t = C.get(e)) return t;
        if (t = ++R + "~", C.set(e, t), Array.isArray(e)) {
          for (r = 0, t = "@"; r < e.length; r++) t += O(e[r]) + ",";
          C.set(e, t);
        }
        if (l) {
          t = "#";
          let n = s.keys(e).sort();
          for (; !u(r = n.pop());) u(e[r]) || (t += r + ":" + O(e[r]) + ",");
          C.set(e, t);
        }
      }
      return t;
    },
    _ = e => {
      if ("function" == typeof e) try {
        e = e();
      } catch (t) {
        e = "";
      }
      let t = e;
      return [e = "string" == typeof e ? e : (Array.isArray(e) ? e.length : e) ? O(e) : "", t];
    },
    T = 0,
    D = () => ++T;
  async function P(...e) {
    let [t, r, n, i] = e,
      o = c({
        populateCache: !0,
        throwOnError: !0
      }, "boolean" == typeof i ? {
        revalidate: i
      } : i || {}),
      s = o.populateCache,
      d = o.rollbackOnError,
      f = o.optimisticData,
      h = o.throwOnError;
    if ("function" == typeof r) {
      let e = [];
      for (let n of t.keys()) !/^\$(inf|sub)\$/.test(n) && r(t.get(n)._k) && e.push(n);
      return Promise.all(e.map(p));
    }
    return p(r);
    async function p(r) {
      let i,
        [c] = _(r);
      if (!c) return;
      let [p, m] = y(t, c),
        [g, v, b, w] = a.get(t),
        x = () => {
          let e = g[c];
          return ("function" == typeof o.revalidate ? o.revalidate(p().data, r) : !1 !== o.revalidate) && (delete b[c], delete w[c], e && e[0]) ? e[0](2).then(() => p().data) : p().data;
        };
      if (e.length < 3) return x();
      let k = n,
        E = !1,
        S = D();
      v[c] = [S, 0];
      let j = !u(f),
        L = p(),
        C = L.data,
        M = L._c,
        R = u(M) ? C : M;
      if (j && m({
        data: f = "function" == typeof f ? f(R, C) : f,
        _c: R
      }), "function" == typeof k) try {
        k = k(R);
      } catch (e) {
        i = e, E = !0;
      }
      if (k && "function" == typeof k.then) {
        let e;
        if (k = await k.catch(e => {
          i = e, E = !0;
        }), S !== v[c][0]) {
          if (E) throw i;
          return k;
        }
        E && j && (e = i, "function" == typeof d ? d(e) : !1 !== d) && (s = !0, m({
          data: R,
          _c: l
        }));
      }
      if (s && !E && ("function" == typeof s ? m({
        data: s(k, R),
        error: l,
        _c: l
      }) : m({
        data: k,
        error: l,
        _c: l
      })), v[c][1] = D(), Promise.resolve(x()).then(() => {
        m({
          _c: l
        });
      }), E) {
        if (h) throw i;
        return;
      }
      return k;
    }
  }
  let N = (e, t) => {
      for (let r in e) e[r][0] && e[r][0](t);
    },
    V = (e, t) => {
      if (!a.has(e)) {
        let r = c(x, t),
          n = Object.create(null),
          i = P.bind(l, e),
          s = o,
          u = Object.create(null),
          d = (e, t) => {
            let r = u[e] || [];
            return u[e] = r, r.push(t), () => {
              let e = r.indexOf(t);
              e >= 0 && (r[e] = r[r.length - 1], r.pop());
            };
          },
          f = (t, r, n) => {
            e.set(t, r);
            let i = u[t];
            if (i) for (let e of i) e(r, n);
          },
          h = t => {
            let r = a.get(e),
              [, i, o, l] = r,
              s = D();
            for (let e in r[8]++, o) delete o[e];
            for (let e in l) delete l[e];
            for (let e in i) i[e] = [s, s];
            let c = {};
            for (let t of [...e.keys()]) {
              let r = e.get(t);
              e.delete(t);
              let n = u[t];
              if (n) for (let e of n) e(c, r);
            }
            let d = !t || !1 !== t.revalidate;
            for (let e in n) {
              let t = n[e];
              for (let e = 0; e < t.length; e++) t[e](4, {
                revalidate: d && !e
              });
            }
          },
          p = () => {
            if (!a.has(e) && (a.set(e, [n, Object.create(null), Object.create(null), Object.create(null), i, f, d, h, 0]), !E)) {
              let t = r.initFocus(setTimeout.bind(l, N.bind(l, n, 0))),
                i = r.initReconnect(setTimeout.bind(l, N.bind(l, n, 1)));
              s = () => {
                t && t(), i && i(), a.delete(e);
              };
            }
          };
        return p(), [e, i, p, s, h];
      }
      let r = a.get(e);
      return [e, r[4], l, l, r[7]];
    },
    [z, A,,, F] = V(new Map()),
    W = c({
      onLoadingSlow: o,
      onSuccess: o,
      onError: o,
      onErrorRetry: (e, t, r, n, i) => {
        let a = r.errorRetryCount,
          o = i.retryCount,
          l = ~~((Math.random() + .5) * (1 << (o < 8 ? o : 8))) * r.errorRetryInterval;
        (u(a) || !(o > a)) && setTimeout(n, l, i);
      },
      onDiscarded: o,
      revalidateOnFocus: !0,
      revalidateOnReconnect: !0,
      revalidateIfStale: !0,
      shouldRetryOnError: !0,
      errorRetryInterval: L ? 1e4 : 5e3,
      focusThrottleInterval: 5e3,
      dedupingInterval: 2e3,
      loadingTimeout: L ? 5e3 : 3e3,
      compare: function e(t, r) {
        var n, a;
        if (t === r) return !0;
        if (t && r && (n = t.constructor) === r.constructor) {
          if (n === Date) return t.getTime() === r.getTime();
          if (n === RegExp) return t.toString() === r.toString();
          if (n === Array) {
            if ((a = t.length) === r.length) for (; a-- && e(t[a], r[a]););
            return -1 === a;
          }
          if (!n || "object" == typeof t) {
            for (n in a = 0, t) if (i.call(t, n) && ++a && !i.call(r, n) || !(n in r) || !e(t[n], r[n])) return !1;
            return Object.keys(r).length === a;
          }
        }
        return t != t && r != r;
      },
      isPaused: () => !1,
      cache: z,
      mutate: A,
      unload: F,
      fallback: {}
    }, {
      isOnline: () => v,
      isVisible: () => {
        let e = m && document.visibilityState;
        return u(e) || "hidden" !== e;
      }
    }),
    H = (e, t) => {
      let r = c(e, t);
      if (t) {
        let {
            use: n,
            fallback: i,
            cacheData: a
          } = e,
          {
            use: o,
            fallback: l,
            cacheData: s
          } = t;
        n && o && (r.use = n.concat(o)), i && l && (r.fallback = c(i, l)), a && s && (r.cacheData = c(a, s));
      }
      return r;
    },
    I = (0, r.createContext)({}),
    $ = p && window.__SWR_DEVTOOLS_USE__,
    B = ($ ? window.__SWR_DEVTOOLS_USE__ : []).concat(e => (t, r, n) => {
      let i = r && ((...e) => {
        let [n] = _(t),
          [,,, i] = a.get(z);
        if (n.startsWith("$inf$")) return r(...e);
        let o = i[n];
        return u(o) ? r(...e) : (delete i[n], o);
      });
      return e(t, i, n);
    });
  $ && (window.__SWR_DEVTOOLS_REACT__ = r.default);
  let U = r.default.use || (e => {
      switch (e.status) {
        case "pending":
          throw e;
        case "fulfilled":
          return e.value;
        case "rejected":
          throw e.reason;
        default:
          throw e.status = "pending", e.then(t => {
            e.status = "fulfilled", e.value = t;
          }, t => {
            e.status = "rejected", e.reason = t;
          }), e;
      }
    }),
    q = {
      dedupe: !0
    },
    K = (e, t, r) => {
      var n;
      return !!t && (null == (n = e.get(t)) ? void 0 : n.has(r)) === !0;
    },
    J = (e, t, r) => {
      if (!t) return;
      let n = e.get(t);
      n || (n = new Set(), e.set(t, n)), n.add(r);
    },
    Y = Promise.resolve(l);
  Y.status = "fulfilled", Y.value = l;
  let G = () => o;
  s.defineProperty(e => {
    let {
        value: t
      } = e,
      n = (0, r.useContext)(I),
      i = "function" == typeof t,
      a = (0, r.useMemo)(() => i ? t(n) : t, [i, n, t]),
      o = (0, r.useMemo)(() => i ? a : H(n, a), [i, n, a]),
      s = a && a.provider,
      u = (0, r.useRef)(l);
    s && !u.current && (u.current = V(s(o.cache || z), a));
    let d = u.current;
    return d && (o.cache = d[0], o.mutate = d[1], o.unload = d[4]), S(() => {
      if (d) return d[2] && d[2](), d[3];
    }, []), (0, r.createElement)(I.Provider, c(e, {
      value: o
    }));
  }, "defaultValue", {
    value: W
  });
  let X = (t = (e, t, i) => {
    let {
        cache: o,
        compare: s,
        suspense: d,
        fallbackData: f,
        revalidateOnMount: m,
        revalidateIfStale: g,
        refreshInterval: v,
        refreshWhenHidden: b,
        refreshWhenOffline: w,
        keepPreviousData: x,
        strictServerPrefetchWarning: j
      } = i,
      [L, C, M, R] = a.get(o),
      [O, T] = _(e),
      N = (0, r.useRef)(!1),
      V = (0, r.useRef)(!1),
      z = (0, r.useRef)(O),
      A = (0, r.useRef)(t),
      F = (0, r.useRef)(i),
      W = () => F.current.isVisible() && F.current.isOnline(),
      [H, I, $, B] = y(o, O),
      X = (0, r.useRef)({}).current,
      Q = u(f) ? u(i.fallback) ? l : i.fallback[O] : f,
      Z = i.cacheData,
      ee = O ? null == Z ? void 0 : Z[O] : l,
      et = O ? R[O] : l,
      er = u(et) && !u(ee),
      en = er ? ee : et,
      ei = (e, t) => {
        for (let r in X) if ("data" === r) {
          if (!s(e[r], t[r]) && (!u(e[r]) || !s(eg, t[r]))) return !1;
        } else if (t[r] !== e[r]) return !1;
        return !0;
      },
      ea = !N.current,
      eo = (0, r.useMemo)(() => {
        let e = H(),
          r = B(),
          n = e => {
            let r = c(e);
            return (delete r._k, (() => {
              if (!O || !t || F.current.isPaused()) return !1;
              if (ea && !u(m)) return m;
              let e = u(Q) ? r.data : Q;
              return !(d && er && u(e)) && (u(e) || g);
            })()) ? {
              isValidating: !0,
              isLoading: !0,
              ...r
            } : r;
          },
          i = n(e),
          a = e === r ? i : n(r),
          o = i;
        return [() => {
          let e = n(H());
          return ei(e, o) ? (o.data = e.data, o.isLoading = e.isLoading, o.isValidating = e.isValidating, o.error = e.error, o) : (o = e, e);
        }, () => a];
      }, [o, O]),
      el = (0, n.useSyncExternalStore)((0, r.useCallback)(e => $(O, (t, r) => {
        ei(r, t) || e();
      }), [o, O]), eo[0], eo[1]),
      es = L[O] && L[O].length > 0,
      eu = el.data,
      ec = u(eu) ? Q && "function" == typeof Q.then ? U(Q) : Q : eu,
      ed = el.error,
      ef = (0, r.useRef)(ec),
      eh = (0, r.useRef)(l),
      ep = eh.current;
    ep || (eh.current = ep = new WeakMap());
    let em = (0, r.useRef)(null),
      eg = x ? u(eu) ? u(ef.current) ? ec : ef.current : eu : ec,
      ey = O && u(ec),
      ev = (0, r.useRef)(null);
    E || (0, n.useSyncExternalStore)(G, () => (ev.current = !1, ev), () => (ev.current = !0, ev));
    let eb = ev.current;
    j && eb && !d && ey && console.warn(`Missing pre-initiated data for serialized key "${O}" during server-side rendering. Data fetching should be initiated on the server and provided to SWR via fallback data. You can set "strictServerPrefetchWarning: false" to disable this warning.`);
    let ew = !(!O || !t || F.current.isPaused()) && (!es || !!u(ed)) && (ea && !u(m) ? m : (!d || !er || !ey) && (d ? !u(ec) && g : u(ec) || g)),
      ex = ea && ew,
      ek = u(el.isValidating) ? ex : el.isValidating,
      eE = u(el.isLoading) ? ex : el.isLoading,
      eS = (0, r.useCallback)(async e => {
        let t,
          r,
          n = A.current;
        if (!O || !n || V.current || F.current.isPaused()) return !1;
        let a = !0,
          o = e || {},
          c = !M[O] || !o.dedupe,
          d = er && !K(ep, Z, O) && !u(en) && u(H().data),
          f = () => k ? !V.current && O === z.current && N.current : O === z.current,
          h = {
            isValidating: !1,
            isLoading: !1
          },
          p = () => {
            I(h);
          },
          m = () => {
            let e = M[O];
            e && e[1] === r && delete M[O];
          },
          g = {
            isValidating: !0
          };
        u(H().data) && (g.isLoading = !0);
        try {
          if (c && (I(g), i.loadingTimeout && u(H().data) && setTimeout(() => {
            a && f() && F.current.onLoadingSlow(O, i);
          }, i.loadingTimeout), d && J(ep, Z, O), M[O] = [d ? en : n(T), D()], d && R[O] && delete R[O]), [t, r] = M[O], t = await t, c && setTimeout(m, i.dedupingInterval), !M[O] || M[O][1] !== r) return c && f() && F.current.onDiscarded(O), !1;
          h.error = l;
          let e = C[O];
          if (!u(e) && (r <= e[0] || r <= e[1] || 0 === e[1])) return p(), c && f() && F.current.onDiscarded(O), !1;
          let o = H().data;
          h.data = s(o, t) ? o : t, c && f() && F.current.onSuccess(t, O, i);
        } catch (r) {
          m();
          let e = F.current,
            {
              shouldRetryOnError: t
            } = e;
          !e.isPaused() && (h.error = r, c && f()) && (e.onError(r, O, e), (!0 === t || "function" == typeof t && t(r)) && (!F.current.revalidateOnFocus || !F.current.revalidateOnReconnect || W()) && e.onErrorRetry(r, O, e, e => {
            let t = L[O];
            t && t[0] && t[0](3, e);
          }, {
            retryCount: (o.retryCount || 0) + 1,
            dedupe: !0
          }));
        }
        return a = !1, p(), !0;
      }, [O, o]),
      ej = (0, r.useCallback)((...e) => P(o, z.current, ...e), []);
    if (S(() => {
      let e = em.current;
      e && (em.current = null, J(ep, e.cacheData, e.key), u(H().data) && I({
        data: e.data,
        error: l,
        _k: e._k
      }), R[e.key] && delete R[e.key]);
    }), S(() => {
      A.current = t, F.current = i, u(eu) || (ef.current = eu);
    }), S(() => {
      if (t || !er || u(en) || K(ep, Z, O) || !u(H().data)) return;
      J(ep, Z, O);
      let e = C[O];
      (({
        value: e,
        getCacheData: t,
        canCommit: r,
        setCache: n
      }) => {
        let i = e => {
          r() && u(t()) && n(e);
        };
        Promise.resolve(e).then(e => {
          i({
            data: e,
            error: l
          });
        }, e => {
          i({
            error: e
          });
        });
      })({
        value: en,
        getCacheData: () => H().data,
        canCommit: () => !V.current && O === z.current && C[O] === e,
        setCache: e => I({
          ...e,
          _k: T
        })
      });
    }), S(() => {
      var e;
      let t;
      if (!O) return;
      let r = eS.bind(l, q),
        n = 0;
      F.current.revalidateOnFocus && (n = Date.now() + F.current.focusThrottleInterval);
      let i = (e = (e, t = {}) => {
        if (0 == e) {
          let e = Date.now();
          F.current.revalidateOnFocus && e > n && W() && (n = e + F.current.focusThrottleInterval, r());
        } else if (1 == e) F.current.revalidateOnReconnect && W() && r();else if (2 == e) return eS();else if (3 == e) return eS(t);else if (4 == e && (ef.current = l, t.revalidate)) return eS();
      }, (t = L[O] || (L[O] = [])).push(e), () => {
        let r = t.indexOf(e);
        r >= 0 && (t[r] = t[t.length - 1], t.pop());
      });
      if (V.current = !1, z.current = O, N.current = !0, I({
        _k: T
      }), ew && !M[O]) if (u(ec) || E) r();else p && typeof window.requestAnimationFrame != h ? window.requestAnimationFrame(r) : setTimeout(r, 1);
      return () => {
        V.current = !0, i();
      };
    }, [O]), S(() => {
      let e;
      function t() {
        let t = "function" == typeof v ? v(H().data) : v;
        t && -1 !== e && (e = setTimeout(r, t));
      }
      function r() {
        !H().error && (b || F.current.isVisible()) && (w || F.current.isOnline()) ? eS(q).then(t) : t();
      }
      return t(), () => {
        e && (clearTimeout(e), e = -1);
      };
    }, [v, b, w, O]), (0, r.useDebugValue)(eg), d) {
      if (!k && E && ey && u(en)) throw Error("Fallback data is required when using Suspense in SSR.");
      ey && (A.current = t, F.current = i, V.current = !1);
      let e = !u(en) && ey,
        r = l;
      if (e && er ? (ec = r = en && "function" == typeof en.then ? U(en) : en, eg = r, E || (em.current = {
        data: r,
        _k: T,
        key: O,
        cacheData: Z
      })) : U(e ? ej(en) : Y), !u(ed) && ey) throw ed;
      let n = ey && u(r) ? eS(q) : Y;
      !u(eg) && ey && (n.status = "fulfilled", n.value = !0), U(n);
    }
    return {
      mutate: ej,
      get data() {
        return X.data = !0, eg;
      },
      get error() {
        return X.error = !0, ed;
      },
      get isValidating() {
        return X.isValidating = !0, ek;
      },
      get isLoading() {
        return X.isLoading = !0, eE;
      }
    };
  }, function (...e) {
    let n,
      i = (n = (0, r.useContext)(I), (0, r.useMemo)(() => c(W, n), [n])),
      [a, o, l] = "function" == typeof e[1] ? [e[0], e[1], e[2] || {}] : [e[0], null, (null === e[1] ? e[2] : e[1]) || {}],
      s = H(i, l),
      u = t,
      {
        use: d
      } = s,
      f = (d || []).concat(B);
    for (let e = f.length; e--;) u = f[e](u);
    return u(a, o || s.fetcher || null, s);
  });
  e.s(["default", 0, X], 88241);
  var Q = e.i(22283);
  e.s(["useSourceFrameRate", 0, function (e) {
    let t = (0, Q.sourceFrameRate)(e),
      {
        data: r,
        error: n
      } = X(e?.type === "video" && !t && e.objectUrl ? ["source-frame-rate", e.objectUrl] : null, ([, e]) => (0, Q.probeSourceFrameRate)(e), {
        revalidateOnFocus: !1,
        revalidateOnReconnect: !1,
        shouldRetryOnError: !1
      });
    return {
      fps: t ?? r,
      error: n
    };
  }], 69133);
}
