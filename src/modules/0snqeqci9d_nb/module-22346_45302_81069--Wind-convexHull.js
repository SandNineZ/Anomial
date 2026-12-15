// Recovered factory; IDs 22346, 45302, 81069. Original names not inferred.
// Bundle: out/_next/static/chunks/0snqeqci9d_nb.js
e => {
  "use strict";

  let t = (0, e.i(6927).default)("wind", [["path", {
    d: "M12.8 19.6A2 2 0 1 0 14 16H2",
    key: "148xed"
  }], ["path", {
    d: "M17.5 8a2.5 2.5 0 1 1 2 4H2",
    key: "1u4tom"
  }], ["path", {
    d: "M9.8 4.4A2 2 0 1 1 11 8H2",
    key: "75valh"
  }]]);
  e.s(["Wind", 0, t], 22346);
  var r = e.i(62749),
    n = e.i(11814),
    i = e.i(85727),
    a = e.i(51303),
    l = e.i(68311),
    o = e.i(5605),
    s = e.i(3970);
  function u(e, t, r) {
    let n = Math.min(e.length, t.length);
    if (n < 2) return [];
    let i = [],
      a = r ? n : n - 1;
    for (let r = 0; r < a; r++) {
      let a = (r + 1) % n;
      !function (e, t) {
        let r = N(t);
        if (r.length < 3) return;
        let n = z(r);
        if (!(1e-7 > Math.abs(P(n)))) {
          if (S(n)) return e.push(n);
          for (let t = 1; t + 1 < n.length; t++) {
            let r = z([n[0], n[t], n[t + 1]]);
            Math.abs(P(r)) >= 1e-7 && e.push(r);
          }
        }
      }(i, [{
        x: e[r][0],
        y: e[r][1]
      }, {
        x: e[a][0],
        y: e[a][1]
      }, {
        x: t[a][0],
        y: t[a][1]
      }, {
        x: t[r][0],
        y: t[r][1]
      }]);
    }
    return p(i);
  }
  function c(e) {
    let t = N(e.map(([e, t]) => ({
      x: e,
      y: t
    })));
    if (t.length < 3) return null;
    let r = z(t);
    return Math.abs(P(r)) >= 1e-7 ? r : null;
  }
  function d(e) {
    let t = [];
    for (let r of e) {
      let e = r[0];
      if (e && !(e.length < 3)) for (let n of function (e, t) {
        let r = C(e, !0),
          n = t.map(e => C(e, !1)),
          i = h(r);
        if (!i || (n.length > 0 && (i = function (e, t) {
          let r = [];
          for (let e of t) {
            let t = h(e);
            t && (t === t.next && (t.steiner = !0), r.push(function (e) {
              let t = e,
                r = e;
              do (t.x < r.x || t.x === r.x && t.y < r.y) && (r = t), t = t.next; while (t !== e);
              return r;
            }(t)));
          }
          r.sort((e, t) => e.x - t.x || e.y - t.y);
          let n = e;
          for (let e of r) n = function (e, t) {
            let r = function (e, t) {
              let r = t,
                n = e.x,
                i = e.y,
                a = -1 / 0,
                l = null;
              do {
                if (i <= r.y && i >= r.next.y && r.next.y !== r.y) {
                  let e = r.x + (i - r.y) * (r.next.x - r.x) / (r.next.y - r.y);
                  if (e <= n && e > a && (a = e, l = r.x < r.next.x ? r : r.next, e === n)) return l;
                }
                r = r.next;
              } while (r !== t);
              if (!l) return null;
              let o = l,
                s = l.x,
                u = l.y,
                c = 1 / 0;
              r = l;
              do {
                if (n >= r.x && r.x >= s && n !== r.x && b(i < u ? n : a, i, s, u, i < u ? a : n, i, r.x, r.y)) {
                  var d, p;
                  let t = Math.abs(i - r.y) / (n - r.x);
                  w(r, e) && (t < c || t === c && (r.x > l.x || r.x === l.x && (d = l, p = r, 0 > g(d.prev, d, p.prev) && 0 > g(p.next, d, d.next)))) && (l = r, c = t);
                }
                r = r.next;
              } while (r !== o);
              return l;
            }(e, t);
            if (!r) return t;
            let n = y(r, e);
            return f(n, n.next), f(r, r.next) ?? t;
          }(e, n);
          return n;
        }(i, n)), !(i = f(i, i.next)))) return [];
        let a = [];
        if (function e(t, r, n) {
          if (!t) return;
          let i = t,
            a = i;
          for (; i.prev !== i.next;) {
            let t = i.prev,
              l = i.next;
            if (function (e) {
              let t = e.prev,
                r = e.next;
              if (g(t, e, r) >= 0) return !1;
              let n = t.x,
                i = e.x,
                a = r.x,
                l = t.y,
                o = e.y,
                s = r.y,
                u = Math.min(n, i, a),
                c = Math.min(l, o, s),
                d = Math.max(n, i, a),
                p = Math.max(l, o, s),
                x = r.next;
              for (; x !== t;) {
                if (x.x >= u && x.x <= d && x.y >= c && x.y <= p && b(n, l, i, o, a, s, x.x, x.y) && g(x.prev, x, x.next) >= 0) return !1;
                x = x.next;
              }
              return !0;
            }(i)) {
              r.push([{
                x: t.x,
                y: t.y
              }, {
                x: i.x,
                y: i.y
              }, {
                x: l.x,
                y: l.y
              }]), x(i), i = l.next, a = l.next;
              continue;
            }
            if ((i = l) === a) {
              if (0 === n) return void e(f(i), r, 1);
              if (1 === n) return void e(function (e, t) {
                let r = e,
                  n = r;
                do {
                  let e = n.prev,
                    i = n.next.next;
                  !m(e, i) && k(e, n, n.next, i) && w(e, i) && w(i, e) && (t.push([{
                    x: e.x,
                    y: e.y
                  }, {
                    x: n.x,
                    y: n.y
                  }, {
                    x: i.x,
                    y: i.y
                  }]), x(n), x(n.next), n = r = i), n = n.next;
                } while (n !== r);
                return f(n);
              }(f(i) ?? i, r), r, 2);
              2 === n && function (t, r) {
                let n = t;
                do {
                  let t = n.next.next;
                  for (; t !== n.prev;) {
                    var i, a;
                    if (n !== t && (i = n, a = t, i.next !== a && i.prev !== a && !function (e, t) {
                      let r = e;
                      do {
                        if (r !== e && r.next !== e && r !== t && r.next !== t && k(r, r.next, e, t)) return !0;
                        r = r.next;
                      } while (r !== e);
                      return !1;
                    }(i, a) && (w(i, a) && w(a, i) && function (e, t) {
                      let r = e,
                        n = !1,
                        i = (e.x + t.x) / 2,
                        a = (e.y + t.y) / 2;
                      do r.y > a != r.next.y > a && r.next.y !== r.y && i < (r.next.x - r.x) * (a - r.y) / (r.next.y - r.y) + r.x && (n = !n), r = r.next; while (r !== e);
                      return n;
                    }(i, a) && (0 !== g(i.prev, i, a.prev) || 0 !== g(i, a.prev, a)) || m(i, a) && g(i.prev, i, i.next) > 0 && g(a.prev, a, a.next) > 0))) {
                      let i = y(n, t),
                        a = f(n, n.next);
                      i = f(i, i.next), e(a, r, 0), e(i, r, 0);
                      return;
                    }
                    t = t.next;
                  }
                  n = n.next;
                } while (n !== t);
              }(i, r);
              return;
            }
          }
        }(i, a, 0), 0 === a.length) {
          let e = E(r.map(([e, t]) => ({
            x: e,
            y: t
          })));
          return e.length >= 3 ? [z(e)] : [];
        }
        return function (e) {
          let t = e.map(e => z(N(e))).filter(e => e.length >= 3),
            r = !0,
            n = 0;
          for (; r && n++ < 64;) {
            r = !1;
            let e = new Map();
            for (let r = 0; r < t.length; r++) {
              let n = t[r];
              for (let t = 0; t < n.length; t++) {
                let i = function (e, t) {
                    let r = `${Math.round(4096 * e.x)}:${Math.round(4096 * e.y)}`,
                      n = `${Math.round(4096 * t.x)}:${Math.round(4096 * t.y)}`;
                    return r < n ? `${r}|${n}` : `${n}|${r}`;
                  }(n[t], n[(t + 1) % n.length]),
                  a = e.get(i);
                a ? a.push(r) : e.set(i, [r]);
              }
            }
            let n = new Set(),
              i = [];
            for (let a of e.values()) {
              if (2 !== a.length) continue;
              let [e, l] = a;
              if (e === l || n.has(e) || n.has(l)) continue;
              let o = function (e, t) {
                let r = null;
                for (let n = 0; n < e.length; n++) {
                  let i = j(e[n]),
                    a = j(e[(n + 1) % e.length]);
                  for (let e = 0; e < t.length; e++) {
                    let l = j(t[e]),
                      o = j(t[(e + 1) % t.length]);
                    if (i === o && a === l) {
                      if (r) return null;
                      r = {
                        ai: n,
                        bi: e
                      };
                    } else if (i === l && a === o) return null;
                  }
                }
                if (!r) return null;
                let {
                    ai: n,
                    bi: i
                  } = r,
                  a = [];
                for (let t = 0; t <= n; t++) a.push(e[t]);
                for (let e = 1; e < t.length; e++) a.push(t[(i + 1 + e) % t.length]);
                for (let t = n + 1; t < e.length; t++) a.push(e[t]);
                return N(a);
              }(t[e], t[l]);
              o && S(o) && (n.add(e), n.add(l), i.push(o), r = !0);
            }
            if (r) {
              for (let e = 0; e < t.length; e++) n.has(e) || i.push(t[e]);
              t = i;
            }
          }
          return t.filter(e => e.length >= 3 && Math.abs(P(e)) > 1e-7);
        }(a);
      }(e, r.slice(1).filter(e => e.length >= 3))) t.push(n);
    }
    return p(t);
  }
  function p(e) {
    return e.length <= 160 ? e : e.map(e => ({
      p: e,
      a: Math.abs(P(e))
    })).sort((e, t) => t.a - e.a).slice(0, 160).map(e => e.p);
  }
  function x(e) {
    e.next.prev = e.prev, e.prev.next = e.next;
  }
  function h(e) {
    let t = null;
    for (let [r, n] of e) t = function (e, t, r) {
      let n = {
        x: e,
        y: t,
        steiner: !1
      };
      return r ? (n.next = r.next, n.prev = r, r.next.prev = n, r.next = n) : (n.prev = n, n.next = n), n;
    }(r, n, t);
    return t ? (m(t, t.next) && (x(t), t = t.next), t) : null;
  }
  function f(e, t) {
    if (!e) return null;
    let r = t ?? e,
      n = e,
      i = !0;
    for (; i || n !== r;) if (i = !1, !n.steiner && (m(n, n.next) || 0 === g(n.prev, n, n.next))) {
      if (x(n), (n = r = n.prev) === n.next) break;
      i = !0;
    } else n = n.next;
    return r;
  }
  function y(e, t) {
    let r = {
        x: e.x,
        y: e.y,
        steiner: !1
      },
      n = {
        x: t.x,
        y: t.y,
        steiner: !1
      },
      i = e.next,
      a = t.prev;
    return e.next = t, t.prev = e, r.next = i, i.prev = r, n.next = r, r.prev = n, a.next = n, n.prev = a, n;
  }
  function g(e, t, r) {
    return (t.y - e.y) * (r.x - t.x) - (t.x - e.x) * (r.y - t.y);
  }
  function m(e, t) {
    return e.x === t.x && e.y === t.y;
  }
  function b(e, t, r, n, i, a, l, o) {
    return (i - l) * (t - o) >= (e - l) * (a - o) && (e - l) * (n - o) >= (r - l) * (t - o) && (r - l) * (a - o) >= (i - l) * (n - o);
  }
  function v(e) {
    return e > 0 ? 1 : e < 0 ? -1 : 0;
  }
  function k(e, t, r, n) {
    let i = v(g(e, t, r)),
      a = v(g(e, t, n)),
      l = v(g(r, n, e)),
      o = v(g(r, n, t));
    return !!(i !== a && l !== o || 0 === i && M(e, r, t) || 0 === a && M(e, n, t) || 0 === l && M(r, e, n) || 0 === o && M(r, t, n));
  }
  function M(e, t, r) {
    return t.x <= Math.max(e.x, r.x) && t.x >= Math.min(e.x, r.x) && t.y <= Math.max(e.y, r.y) && t.y >= Math.min(e.y, r.y);
  }
  function w(e, t) {
    return 0 > g(e.prev, e, e.next) ? g(e, t, e.next) >= 0 && g(e, e.prev, t) >= 0 : 0 > g(e, t, e.prev) || 0 > g(e, e.next, t);
  }
  function j(e) {
    return `${Math.round(4096 * e.x)}:${Math.round(4096 * e.y)}`;
  }
  function S(e) {
    let t = e.length;
    if (t < 3) return !1;
    for (let r = 0; r < t; r++) {
      let n = e[(r - 1 + t) % t],
        i = e[r],
        a = e[(r + 1) % t];
      if ((i.x - n.x) * (a.y - n.y) - (i.y - n.y) * (a.x - n.x) < -1e-6) return !1;
    }
    return !0;
  }
  function C(e, t) {
    return (0, s.signedArea)(e) > 0 === t ? e.slice() : e.slice().reverse();
  }
  function z(e) {
    return P(e) >= 0 ? e : e.slice().reverse();
  }
  function P(e) {
    let t = 0;
    for (let r = 0; r < e.length; r++) {
      let n = e[r],
        i = e[(r + 1) % e.length];
      t += n.x * i.y - i.x * n.y;
    }
    return t / 2;
  }
  function N(e) {
    let t = [];
    for (let r of e) {
      let e = t[t.length - 1];
      e && 1e-9 > Math.abs(e.x - r.x) && 1e-9 > Math.abs(e.y - r.y) || t.push(r);
    }
    for (; t.length > 1;) {
      let e = t[0],
        r = t[t.length - 1];
      if (1e-9 > Math.abs(e.x - r.x) && 1e-9 > Math.abs(e.y - r.y)) t.pop();else break;
    }
    return t;
  }
  function E(e) {
    if (e.length < 3) return e.slice();
    let t = e.slice().sort((e, t) => e.x === t.x ? e.y - t.y : e.x - t.x),
      r = (e, t, r) => (t.x - e.x) * (r.y - e.y) - (t.y - e.y) * (r.x - e.x),
      n = [];
    for (let e of t) {
      for (; n.length >= 2 && 0 >= r(n[n.length - 2], n[n.length - 1], e);) n.pop();
      n.push(e);
    }
    let i = [];
    for (let e = t.length - 1; e >= 0; e--) {
      let n = t[e];
      for (; i.length >= 2 && 0 >= r(i[i.length - 2], i[i.length - 1], n);) i.pop();
      i.push(n);
    }
    return n.pop(), i.pop(), n.concat(i);
  }
  e.s(["convexHull", 0, E, "decomposeRegion", 0, d, "decomposeRibbon", 0, u, "polygonArea", 0, P, "ringToPart", 0, c], 45302);
  var R = e.i(46702);
  function L(e, t, r, l, u = "collision") {
    let c = "snapping" === u;
    if ("shape" === r.props.type) {
      let u = function (e, t, r = !1) {
        var a, l;
        let u;
        if ("shape" !== e.props.type) return null;
        let c = e.props.shape,
          d = (0, n.sourceOutlineAt)(e, t);
        if (!d || !(0, s.pathCanEnclose)(d)) return null;
        let p = (0, i.evalPropertyMod)(c.fill, t).a,
          x = (0, i.evalPropertyMod)(c.stroke, t).a,
          h = (0, i.evalPropertyMod)(c.strokeWidth, t),
          f = c.fillPaint?.type !== "none" && ((0, o.isGradientPaint)(c.fillPaint) || p > .002),
          y = c.strokePaint?.type !== "none" && h > .01 && ((0, o.isGradientPaint)(c.strokePaint) || x > .002),
          g = c.strokeCap ?? "round",
          m = c.strokeJoin ?? ("round" === g ? "round" : "miter"),
          b = (a = c, l = t, {
            trimStart: (u = (e, t) => e ? (0, i.evalPropertyMod)(e, l) : t)(a.trimStart, 0),
            trimEnd: u(a.trimEnd, 100),
            trimOffset: u(a.trimOffset, 0),
            dash: u(a.dash, 0),
            dashGap: u(a.dashGap, 0),
            dashOffset: u(a.dashOffset, 0),
            taperStart: u(a.taperStart, 0),
            taperEnd: u(a.taperEnd, 0),
            taperStartWidth: u(a.taperStartWidth, 0),
            taperEndWidth: u(a.taperEndWidth, 0),
            taperStartEase: u(a.taperStartEase, 0),
            taperEndEase: u(a.taperEndEase, 0),
            gradientOffset: u(a.gradientOffset, 0)
          }),
          v = y ? (0, s.strokeRibbons)(d, h, g, m, b) : [];
        if (!f && y) {
          if (v.length > 0) {
            let e = (0, s.ribbonsRegion)(v);
            if (e.length > 0) return {
              region: e,
              ribbons: v,
              source: "stroke"
            };
          }
          return null;
        }
        if (f) {
          let e = (0, s.pathRegion)(d);
          if (e.length > 0) {
            let t = v.length > 0 ? (0, s.regionUnion)(e, (0, s.ribbonsRegion)(v)) : e;
            return {
              region: t.length > 0 ? t : e,
              ribbons: [],
              source: "shape"
            };
          }
        }
        if (r) return null;
        let k = (0, s.pathRegion)(d);
        return 0 === k.length ? null : {
          region: k,
          ribbons: [],
          source: "path-fallback"
        };
      }(r, l, c);
      if (!u) return null;
      let d = (0, a.maskLocalRegion)(r, l, A(e, t, r, l), c);
      if (d && (c || d.region.length > 0)) {
        let e = (0, a.regionIntersect)(u.region, d.region);
        if (c && 0 === e.length) return null;
        if (e.length > 0) return {
          region: e,
          ribbons: [],
          source: u.source
        };
      }
      return u;
    }
    if (c) {
      let n = (0, a.maskedFootageRegion)(r, l, A(e, t, r, l));
      return n.length > 0 ? {
        region: n,
        ribbons: [],
        source: "masks"
      } : null;
    }
    let d = (0, a.maskLocalRegion)(r, l, A(e, t, r, l), c);
    if (d && d.region.length > 0) return {
      region: d.region,
      ribbons: [],
      source: "masks"
    };
    let p = A(e, t, r, l);
    return 0 === p.length ? null : {
      region: p,
      ribbons: [],
      source: "box"
    };
  }
  function A(e, t, r, n) {
    let i = (0, l.getLayerContentSize)(r, e, t, n),
      a = (0, l.getLayerContentCenter)(r, n, e);
    return (0, s.rectRegion)({
      x: a.x - i.x / 2,
      y: a.y - i.y / 2
    }, {
      x: a.x + i.x / 2,
      y: a.y + i.y / 2
    });
  }
  e.s(["animatedPoseAt", 0, function (e, t, n) {
    let a = (0, i.evalPropertyMod)(t.transform.position, n),
      l = (0, i.evalPropertyMod)(t.transform.rotation, n),
      o = (0, r.parentSpaceMatrixAt)(e, t, n);
    if (!o) return {
      position: a,
      rotation: l
    };
    let {
      rotDeg: s
    } = (0, r.decomposeSpaceMatrix)(o);
    return {
      position: {
        x: o[0] * a.x + o[2] * a.y + o[4],
        y: o[1] * a.x + o[3] * a.y + o[5]
      },
      rotation: l + s
    };
  }, "colliderIsStatic", 0, function (e) {
    let t = e => !!e && ((e.keyframes?.length ?? 0) > 0 || (e.modifiers?.length ?? 0) > 0);
    if (t(e.transform.scale) || t(e.transform.anchor) || e.parentId) return !1;
    for (let r of e.effects) if (r.enabled) {
      for (let e of Object.values(r.params)) if (t(e)) return !1;
    }
    if ("shape" === e.props.type) {
      let r = e.props.shape;
      for (let e of [r.size, r.strokeWidth, r.cornerRadius, r.points, r.innerRadius, r.path, r.fill, r.stroke, r.trimStart, r.trimEnd, r.trimOffset, r.taperStart, r.taperEnd, r.taperStartWidth, r.taperEndWidth, r.taperStartEase, r.taperEndEase]) if (t(e)) return !1;
    }
    return !0;
  }, "collisionShapeAt", 0, function (e, t, a, l) {
    var o;
    let p,
      x,
      h = L(e, t, a, l);
    if (!h) return null;
    let {
        region: f,
        ribbons: y,
        source: g
      } = h,
      m = (0, i.evalPropertyMod)(a.transform.scale, l),
      b = (0, i.evalPropertyMod)(a.transform.anchor, l),
      v = (0, r.parentSpaceMatrixAt)(e, a, l),
      k = v ? (0, r.decomposeSpaceMatrix)(v) : null,
      M = k ? {
        x: m.x * k.sx,
        y: m.y * k.sy
      } : m,
      w = (0, n.localMatrix)({
        x: 0,
        y: 0
      }, M, 0, b),
      j = (0, R.requiresBoxCollider)(a) ? "box" : (0, R.rigidBodyOf)(a).collider ?? "precise",
      S = function (e, t) {
        if ("precise" === t) return {
          region: e
        };
        if (0 === e.length) return null;
        if ("box" === t) {
          let t = (0, s.regionBounds)(e);
          return t ? {
            region: (0, s.rectRegion)(t.min, t.max),
            source: "box"
          } : null;
        }
        let r = [];
        for (let t of e) for (let [e, n] of t[0] ?? []) r.push({
          x: e,
          y: n
        });
        let n = E(r);
        return n.length < 3 ? null : {
          region: [[n.map(e => [e.x, e.y])]],
          source: "hull"
        };
      }((0, s.transformRegion)(f, w), j);
    if (!S) return null;
    let C = S.region,
      z = "precise" === j ? y : [],
      N = S.source ?? g,
      A = (0, s.regionArea)(C);
    if (!(A > 1e-6)) return null;
    let T = function (e) {
        let t = 0,
          r = 0,
          n = 0;
        for (let i of e) for (let e = 0; e < i.length; e++) {
          let a = i[e].map(([e, t]) => ({
              x: e,
              y: t
            })),
            l = P(a);
          if (1e-12 > Math.abs(l)) continue;
          let o = function (e, t) {
              let r = 0,
                n = 0;
              for (let t = 0; t < e.length; t++) {
                let i = e[t],
                  a = e[(t + 1) % e.length],
                  l = i.x * a.y - a.x * i.y;
                r += (i.x + a.x) * l, n += (i.y + a.y) * l;
              }
              return {
                x: r / (6 * t),
                y: n / (6 * t)
              };
            }(a, l),
            s = 0 === e ? Math.abs(l) : -Math.abs(l);
          t += o.x * s, r += o.y * s, n += s;
        }
        if (1e-9 > Math.abs(n)) {
          let t = (0, s.regionBounds)(e);
          return t ? {
            x: (t.min.x + t.max.x) / 2,
            y: (t.min.y + t.max.y) / 2
          } : {
            x: 0,
            y: 0
          };
        }
        return {
          x: t / n,
          y: r / n
        };
      }(C),
      I = [1, 0, 0, 1, -T.x, -T.y],
      O = (0, s.simplifyRegion)((0, s.transformRegion)(C, I));
    if (0 === O.length) return null;
    let D = "precise" === j ? z.length > 0 ? function (e, t, r) {
      let n = [];
      for (let i of e) {
        let e = (0, s.simplifyRibbon)((0, s.transformRibbon)((0, s.transformRibbon)(i, t), r));
        for (let t of u(e.outer, e.inner, e.closed)) n.push(t);
        for (let t of e.caps) {
          let e = c(t);
          e && n.push(e);
        }
      }
      return n;
    }(z, w, I) : d(O) : (x = (p = 1 === (o = O).length && 1 === o[0].length ? o[0][0] : null) ? c(p) : null) ? [x] : d(o);
    return 0 === D.length ? null : {
      parts: D,
      region: O,
      com: T,
      area: A,
      source: N
    };
  }, "layerPositionToPose", 0, function (e, t, r) {
    let n = t * Math.PI / 180,
      i = Math.cos(n),
      a = Math.sin(n);
    return {
      x: e.x + (i * r.x - a * r.y),
      y: e.y + (a * r.x + i * r.y)
    };
  }, "poseToLayerPosition", 0, function (e, t, r) {
    let n = t * Math.PI / 180,
      i = Math.cos(n),
      a = Math.sin(n);
    return {
      x: e.x - (i * r.x - a * r.y),
      y: e.y - (a * r.x + i * r.y)
    };
  }, "regionToComp", 0, function (e, t, r) {
    let n = r * Math.PI / 180,
      i = Math.cos(n),
      a = Math.sin(n);
    return (0, s.transformRegion)(e, [i, a, -a, i, t.x, t.y]);
  }, "snappingRegionAt", 0, function (e, t, r, n) {
    return !r.visible || "audio" === r.type || n < r.inPoint || n >= r.outPoint || 0 >= (0, i.evalPropertyMod)(r.transform.opacity, n) ? [] : L(e, t, r, n, "snapping")?.region ?? [];
  }], 81069);
}
