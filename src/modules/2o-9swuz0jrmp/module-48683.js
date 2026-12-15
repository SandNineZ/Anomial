// Recovered factory; IDs 48683. Original names not inferred.
// Bundle: out/_next/static/chunks/2o-9swuz0jrmp.js
(e, t, r) => {
  "use strict";

  Object.defineProperty(r, "__esModule", {
    value: !0
  });
  var n = {
    discoverKnownRoute: function () {
      return p;
    },
    matchKnownRoute: function () {
      return g;
    },
    resetKnownRoutes: function () {
      return v;
    }
  };
  for (var a in n) Object.defineProperty(r, a, {
    enumerable: !0,
    get: n[a]
  });
  let l = e.r(54576),
    u = e.r(27139),
    o = e.r(86070),
    i = e.r(43997),
    c = e.r(35040),
    s = e.r(17183);
  function f(e, t) {
    let r = t.pattern;
    return null === r ? null : (0, o.isValueExpired)(e, (0, u.getCurrentRouteCacheVersion)(), r) ? (t.pattern = null, null) : r;
  }
  function d() {
    return {
      staticChildren: null,
      dynamicChild: null,
      dynamicChildParamName: null,
      dynamicChildParamType: null,
      pattern: null,
      hasConflictingDynamicChildren: !1
    };
  }
  let h = d();
  function p(e, t, r, n, a, l, o, i, s, f, d) {
    let p = (0, c.splitPathnameIntoParts)(t);
    if (null !== a) {
      let c = (0, u.fulfillRouteCacheEntry)(e, a, l, o, i, s, f);
      return d && (c.hasDynamicRewrite = !0), _(h, l, p, 0, c, e, t, r, n, l, o, i, s, f, d), c;
    }
    return _(h, l, p, 0, null, e, t, r, n, l, o, i, s, f, d);
  }
  function y(e, t, r, n, a, l, o, i, c, s) {
    return null !== e ? e : (0, u.writeRouteIntoCache)(t, r, n, a, l, o, i, c, s);
  }
  function _(e, t, r, n, a, l, o, c, s, h, p, g, v, E, R) {
    let m,
      P = t.segment,
      S = n < r.length ? r[n] : null,
      b = e,
      T = n;
    if ("string" == typeof P) {
      if ((0, i.doesStaticSegmentAppearInURL)(P)) {
        if (null === S || S !== P) return y(a, l, o, c, s, h, p, g, v, E);
        null === e.staticChildren && (e.staticChildren = new Map());
        let t = e.staticChildren.get(S);
        void 0 === t && (t = d(), e.staticChildren.set(S, t)), b = t, T = n + 1;
      }
    } else {
      let t = P[0],
        u = P[1],
        f = P[2],
        _ = P[3];
      if ("oc" !== f && null === S || null !== _ && null !== S && _.includes(S)) return y(a, l, o, c, s, h, p, g, v, E);
      switch (f) {
        case "d":
          if (null !== S && (0, i.canonicalizeURLPart)(S) !== u) return y(a, l, o, c, s, h, p, g, v, E);
          break;
        case "c":
        case "oc":
          if (r.slice(n).map(i.canonicalizeURLPart).join("/") !== u) return y(a, l, o, c, s, h, p, g, v, E);
      }
      if (e.hasConflictingDynamicChildren || null !== e.dynamicChild && (e.dynamicChildParamName !== t || e.dynamicChildParamType !== f)) return e.hasConflictingDynamicChildren = !0, y(a, l, o, c, s, h, p, g, v, E);
      if (b = function (e, t, r) {
        if (null !== e.dynamicChild) return e.dynamicChild;
        let n = d();
        return e.dynamicChild = n, e.dynamicChildParamName = t, e.dynamicChildParamType = r, n;
      }(e, t, f), null !== _) for (let t of (null === e.staticChildren && (e.staticChildren = new Map()), _)) e.staticChildren.has(t) || e.staticChildren.set(t, d());
      T = "c" === f || "oc" === f ? r.length : n + 1;
    }
    let O = t.slots,
      A = null;
    if (null !== O) {
      for (let e of O.values()) null === e.refreshState && (A = _(b, e, r, T, a, l, o, c, s, h, p, g, v, E, R));
      return null !== A ? A : y(a, l, o, c, s, h, p, g, v, E);
    }
    if (T < r.length) return y(a, l, o, c, s, h, p, g, v, E);
    let C = f(l, b);
    return null !== C ? (R && (C.hasDynamicRewrite = !0), C) : (m = null !== a ? a : (0, u.writeRouteIntoCache)(l, o, c, s, h, p, g, v, E), R && (m.hasDynamicRewrite = !0), b.pattern = m, m);
  }
  function g(e, t, r) {
    let n = (0, c.splitPathnameIntoParts)(t),
      a = new Map(),
      o = function e(t, r, n, a, l) {
        let u = a < n.length ? n[a] : null;
        if (null === r.staticChildren) {
          if (null === u) {
            let e = f(t, r);
            if (null !== e && !e.hasDynamicRewrite) return {
              part: r,
              pattern: e
            };
          }
          return null;
        }
        if (null !== u) {
          let o = r.staticChildren.get(u);
          if (void 0 !== o) {
            if (null === o.pattern && null === o.dynamicChild && null === o.staticChildren) return null;
            let r = e(t, o, n, a + 1, l);
            return null !== r ? r : null;
          }
        }
        if (null !== r.dynamicChild && !r.hasConflictingDynamicChildren) {
          let o = r.dynamicChild,
            i = r.dynamicChildParamName,
            c = r.dynamicChildParamType,
            s = f(t, o);
          switch (c) {
            case "c":
              if (null !== s && !s.hasDynamicRewrite && null !== u) return l.set(i, n.slice(a).join("/")), {
                part: o,
                pattern: s
              };
              break;
            case "oc":
              if (null !== s && !s.hasDynamicRewrite) {
                if (null !== u) return l.set(i, n.slice(a).join("/")), {
                  part: o,
                  pattern: s
                };
                let e = f(t, r);
                if (null === e || e.hasDynamicRewrite) return l.set(i, ""), {
                  part: o,
                  pattern: s
                };
              }
              break;
            case "d":
              if (null !== u) return l.set(i, u), e(t, o, n, a + 1, l);
              break;
            case "ci(..)(..)":
            case "ci(.)":
            case "ci(..)":
            case "ci(...)":
            case "di(..)(..)":
            case "di(.)":
            case "di(..)":
            case "di(...)":
              return null;
          }
        }
        if (null === u) {
          let e = f(t, r);
          if (null !== e && !e.hasDynamicRewrite) return {
            part: r,
            pattern: e
          };
        }
        return null;
      }(e, h, n, 0, a);
    if (null === o) return null;
    let i = o.part,
      d = o.pattern;
    if (d.couldBeIntercepted) return null;
    let p = {
        metadataVaryPath: null
      },
      y = function e(t, r, n, a, u) {
        let o,
          i = t.segment,
          c = (t.prefetchHints & l.PrefetchHint.IsRootLayoutOrAbove) != 0,
          f = i;
        if ("string" != typeof i) {
          let e = i[0],
            t = i[2],
            n = i[3],
            l = r.get(e);
          void 0 !== l ? (f = [e, l, t, n], o = (0, s.appendLayoutVaryPath)(a, l, e, c)) : o = a;
        } else o = a;
        let d = null,
          h = t.slots;
        if (null !== h) for (let [t, a] of (d = new Map(), h)) d.set(t, e(a, r, n, o, u));
        if (t.isPage) {
          let e = (0, s.finalizePageVaryPath)(t.requestKey, n, o);
          return null === u.metadataVaryPath && (u.metadataVaryPath = (0, s.finalizeMetadataVaryPath)(t.requestKey, n, o)), {
            requestKey: t.requestKey,
            segment: f,
            shellVaryPath: (0, s.getShellSegmentVaryPath)(e),
            refreshState: t.refreshState,
            varyPath: e,
            isPage: !0,
            slots: d,
            prefetchHints: t.prefetchHints
          };
        }
        {
          let e = (0, s.finalizeLayoutVaryPath)(t.requestKey, o);
          return {
            requestKey: t.requestKey,
            segment: f,
            shellVaryPath: (0, s.getShellSegmentVaryPath)(e),
            refreshState: t.refreshState,
            varyPath: e,
            isPage: !1,
            slots: d,
            prefetchHints: t.prefetchHints
          };
        }
      }(d.tree, a, r, null, p),
      _ = p.metadataVaryPath;
    if (null === _) return null;
    let g = (0, u.createMetadataRouteTree)(_),
      v = {
        canonicalUrl: t + r,
        status: u.EntryStatus.Fulfilled,
        blockedTasks: null,
        tree: y,
        metadata: g,
        couldBeIntercepted: d.couldBeIntercepted,
        supportsPerSegmentPrefetching: d.supportsPerSegmentPrefetching,
        hasDynamicRewrite: !1,
        renderedSearch: r,
        ref: null,
        size: d.size,
        staleAt: d.staleAt,
        version: d.version
      };
    return i.pattern = v, v;
  }
  function v() {
    h = d();
  }
  ("function" == typeof r.default || "object" == typeof r.default && null !== r.default) && void 0 === r.default.__esModule && (Object.defineProperty(r.default, "__esModule", {
    value: !0
  }), Object.assign(r.default, r), t.exports = r.default);
}
