// Recovered factory; IDs 19831. Original names not inferred.
// Bundle: out/_next/static/chunks/3sop09sshkzn8.js
e => {
  "use strict";

  var t = e.i(88752),
    i = e.i(35356),
    a = e.i(53423),
    n = e.i(73429),
    l = e.i(8814);
  let r = (0, e.i(6927).default)("globe", [["circle", {
    cx: "12",
    cy: "12",
    r: "10",
    key: "1mglay"
  }], ["path", {
    d: "M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20",
    key: "13o1zl"
  }], ["path", {
    d: "M2 12h20",
    key: "9i4pu4"
  }]]);
  var o = e.i(22346),
    s = e.i(4204),
    c = e.i(71969),
    u = e.i(44501),
    d = e.i(86635),
    h = e.i(87271),
    m = e.i(75442),
    p = e.i(62749),
    f = e.i(87163),
    y = e.i(78502),
    x = e.i(60910),
    b = e.i(55836),
    g = e.i(86100),
    v = e.i(34581),
    w = e.i(85727),
    S = e.i(81069),
    M = e.i(46702);
  function j(e, t) {
    let i = (0, w.evalPropertyMod)(e.transform.opacity, t);
    return Number.isFinite(i) ? Math.max(0, Math.min(1, i / 100)) : 1;
  }
  let F = {
    ax: 0,
    ay: 0,
    damping: 0,
    torque: 0
  };
  function I(e, t, i) {
    return t <= 0 ? 1 : Math.max(0, 1 - i / 100 * Math.max(0, Math.min(1, e / t)));
  }
  function k(e, t, i, a) {
    let n = 0,
      l = 1,
      r = 0,
      o = 1,
      s = Math.max(1, Math.min(4, Math.round(a)));
    for (let a = 0; a < s; a++) n += function (e, t, i) {
      let a = Math.floor(e),
        n = Math.floor(t),
        l = Math.floor(i),
        r = N(e - a),
        o = N(t - n),
        s = N(i - l),
        c = E(a, n, l),
        u = E(a + 1, n, l),
        d = E(a, n + 1, l),
        h = E(a + 1, n + 1, l),
        m = E(a, n, l + 1),
        p = E(a + 1, n, l + 1),
        f = E(a, n + 1, l + 1),
        y = E(a + 1, n + 1, l + 1),
        x = c + (u - c) * r,
        b = m + (p - m) * r,
        g = x + (d + (h - d) * r - x) * o;
      return (g + (b + (f + (y - f) * r - b) * o - g) * s) * 2 - 1;
    }(e * o, t * o, i * o) * l, r += l, l *= .5, o *= 2.07;
    return r > 0 ? n / r : 0;
  }
  function E(e, t, i) {
    let a = (0 | e) * 0x165667b1 + (0 | t) * 0x27d4eb2f + (0 | i) * 0x7fffffff;
    return a ^= a >>> 13, a = Math.imul(a, 0x4bf19f61), ((a ^= a >>> 16) >>> 0) / 0xffffffff;
  }
  function N(e) {
    return e * e * (3 - 2 * e);
  }
  var P = e.i(82052),
    R = e.i(45302);
  class C {
    bodies = [];
    byId = new Map();
    pendingSpawns = new Set();
    recoveryFrames = 0;
    immovablePoses = new Map();
    settings;
    fields = [];
    constructor(e) {
      this.settings = e;
    }
    clear() {
      this.bodies = [], this.byId.clear(), this.pendingSpawns.clear(), this.recoveryFrames = 0, this.immovablePoses.clear();
    }
    add(e) {
      this.bodies.push(e), this.byId.set(e.id, e), this.queueSpawn(e), this.openRecoveryEpisode();
    }
    queueSpawn(e) {
      this.openRecoveryEpisode(), !e.inert && e.parts.length > 0 && "wall" !== e.kind && this.pendingSpawns.add(e);
    }
    openRecoveryEpisode() {
      this.recoveryFrames = 4;
    }
    get(e) {
      return this.byId.get(e);
    }
    static makeBody(e) {
      let t = {
        id: e.id,
        kind: e.kind,
        parts: e.parts,
        position: {
          ...e.position
        },
        angle: e.angle * Math.PI / 180,
        velocity: {
          x: 0,
          y: 0
        },
        angularVelocity: 0,
        invMass: 0,
        invInertia: 0,
        restitution: .95 * Z((e.bounciness ?? 0) / 100, 0, 1),
        friction: Z((e.friction ?? 0) / 100, 0, 1),
        canRotate: e.canRotate ?? !0,
        swing: e.swing?.enabled ? {
          anchor: {
            x: e.position.x + Math.sin((Number(e.swing.angle) || 0) * Math.PI / 180) * Math.max(10, Number(e.swing.length) || 160),
            y: e.position.y - Math.cos((Number(e.swing.angle) || 0) * Math.PI / 180) * Math.max(10, Number(e.swing.length) || 160)
          },
          length: Math.max(10, Number(e.swing.length) || 160),
          damping: Math.max(0, Math.min(100, Number(e.swing.damping) || 0))
        } : null,
        inert: !1,
        dormant: "active" === e.kind && !!e.dormant
      };
      return "active" === e.kind && O(t, e.area, e.weight ?? 50), t;
    }
    applyShape(e, t, i, a) {
      e.parts !== t && this.openRecoveryEpisode(), e.parts = t, e.inert = 0 === t.length, "active" === e.kind && O(e, i, a);
    }
    step(e, t = 0, i = e) {
      let a = Math.max(1, Math.min(8, Math.round(1 + (Z(this.settings.accuracy, 1, 10) - 1) * .7))),
        n = Math.max(3, Math.min(20, 3 + Z(this.settings.accuracy, 1, 10))),
        l = e / a;
      if (this.pendingSpawns.size > 0) {
        var r;
        let e = "number" == typeof (r = this.settings.overlapImpulse) && Number.isFinite(r) ? Z(r, 0, 5) : 1;
        if (e > 0) for (let {
          body: t,
          delta: i
        } of this.spawnOverlapKicks(e)) 0 !== A(t) && (t.velocity.x += i.x, t.velocity.y += i.y, Q(t));
        this.pendingSpawns.clear();
      }
      this.immovableGeometryMoved() && this.openRecoveryEpisode();
      let o = this.recoveryFrames > 0;
      o && this.recoveryFrames--;
      let s = !1;
      for (let e = 0; e < a; e++) this.substep(l, n, t + e * i / a, o) && (s = !0);
      o && !s && (this.recoveryFrames = 0);
    }
    immovableGeometryMoved() {
      let e = !1,
        t = new Set();
      for (let i of this.bodies) {
        if (i.inert || 0 === i.parts.length || 0 !== A(i)) continue;
        t.add(i);
        let a = this.immovablePoses.get(i);
        a && a.x === i.position.x && a.y === i.position.y && a.angle === i.angle || (a && (e = !0), this.immovablePoses.set(i, {
          x: i.position.x,
          y: i.position.y,
          angle: i.angle
        }));
      }
      if (this.immovablePoses.size !== t.size) for (let e of this.immovablePoses.keys()) t.has(e) || this.immovablePoses.delete(e);
      return e;
    }
    spawnOverlapKicks(e) {
      let t = this.bodies.filter(e => !e.inert && e.parts.length > 0),
        i = new Map(),
        a = e => {
          let t = i.get(e);
          return t || (t = V(e), i.set(e, t)), t;
        },
        n = new Map(),
        l = (e, t, i, a) => {
          let l = n.get(e);
          l ? (l.delta.x += t, l.delta.y += i, l.budget = Math.max(l.budget, a)) : n.set(e, {
            delta: {
              x: t,
              y: i
            },
            budget: a
          });
        };
      for (let i = 0; i < t.length; i++) for (let n = i + 1; n < t.length; n++) {
        let r = t[i],
          o = t[n];
        if ("wall" === r.kind || "wall" === o.kind || !this.pendingSpawns.has(r) && !this.pendingSpawns.has(o)) continue;
        let s = a(r),
          c = a(o);
        if (!K(s.box, c.box)) continue;
        let u = B(s, c, r, o, .06);
        if (!u) continue;
        L(r, o) && (r.dormant = !1), L(o, r) && (o.dormant = !1);
        let d = A(r),
          h = A(o),
          m = d + h;
        if (0 === m) continue;
        let p = Math.hypot(u.x, u.y);
        if (p <= 0) continue;
        let f = Math.min(4e3, p / .2 * e),
          y = f / m,
          x = u.x / p,
          b = u.y / p;
        l(r, -x * y * d, -b * y * d, f), l(o, x * y * h, b * y * h, f);
      }
      let r = [];
      for (let [e, {
        delta: t,
        budget: i
      }] of n) {
        let a = Math.hypot(t.x, t.y);
        if (a > i && a > 0) {
          let e = i / a;
          t.x *= e, t.y *= e;
        }
        r.push({
          body: e,
          delta: t
        });
      }
      return r;
    }
    substep(e, t, i, a) {
      let {
        gravity: n,
        damping: l
      } = this.settings;
      for (let t of this.bodies) {
        if ("active" !== t.kind || t.inert) continue;
        if (t.dormant) {
          t.velocity.x = 0, t.velocity.y = 0, t.angularVelocity = 0;
          continue;
        }
        t.velocity.x += n.x * e, t.velocity.y += n.y * e;
        let a = 0;
        for (let n of this.fields) {
          let l = n.sample(t.position, i);
          t.velocity.x += l.ax * e, t.velocity.y += l.ay * e, t.canRotate && (t.angularVelocity += l.torque * e), a += l.damping;
        }
        let r = l + a;
        if (r > 0) {
          let i = Math.exp(-r * e);
          t.velocity.x *= i, t.velocity.y *= i, t.angularVelocity *= i;
        }
        Q(t);
      }
      let r = !!a && this.recoverOverlaps(),
        o = this.findContacts(e);
      for (let e = 0; e < t; e++) for (let e of o) !function (e) {
        let {
            a: t,
            b: i,
            normal: a,
            ra: n,
            rb: l
          } = e,
          r = {
            x: -a.y,
            y: a.x
          },
          o = X(e),
          s = (e.targetVelocity + e.bias - o) * e.normalMass,
          c = Math.max(0, e.normalImpulse + s);
        s = c - e.normalImpulse, e.normalImpulse = c, W(t, i, n, l, {
          x: a.x * s,
          y: a.y * s
        });
        let u = U(e, r),
          d = Math.sqrt(t.friction * i.friction) * e.normalImpulse,
          h = -u * e.tangentMass,
          m = Z(e.tangentImpulse + h, -d, d);
        h = m - e.tangentImpulse, e.tangentImpulse = m, W(t, i, n, l, {
          x: r.x * h,
          y: r.y * h
        });
      }(e);
      for (let t of this.bodies) "active" !== t.kind || t.inert || t.dormant || (t.position.x += t.velocity.x * e, t.position.y += t.velocity.y * e, t.swing && function (e, t) {
        let i = e.position.x - e.swing.anchor.x,
          a = e.position.y - e.swing.anchor.y,
          n = Math.hypot(i, a);
        if (n > 1e-9) {
          let l = i / n,
            r = a / n,
            o = n - e.swing.length;
          e.position.x -= l * o, e.position.y -= r * o;
          let s = e.velocity.x * l + e.velocity.y * r;
          e.velocity.x -= l * s, e.velocity.y -= r * s;
          let c = Math.exp(-e.swing.damping / 100 * 6 * t);
          e.velocity.x *= c, e.velocity.y *= c;
        }
      }(t, e), t.canRotate ? t.angle += t.angularVelocity * e : t.angularVelocity = 0);
      return r;
    }
    recoverOverlaps() {
      let e = new Map();
      for (let t of this.bodies) !t.inert && t.parts.length && e.set(t, V(t));
      let t = !1,
        i = null;
      for (let a = 0; a < 8; a++) {
        let a = new Set();
        for (let t = 0; t < this.bodies.length; t++) for (let n = t + 1; n < this.bodies.length; n++) {
          let l = this.bodies[t],
            r = this.bodies[n];
          if (i && !i.has(l) && !i.has(r) || 0 === A(l) && 0 === A(r) && !L(l, r) && !L(r, l)) continue;
          let o = e.get(l),
            s = e.get(r);
          if (!o || !s || !K(o.box, s.box)) continue;
          let c = B(o, s, l, r);
          if (!c) continue;
          let u = L(l, r),
            d = L(r, l);
          u && (l.dormant = !1), d && (r.dormant = !1);
          let h = A(l),
            m = A(r),
            p = h + m;
          0 !== p && (h > 0 && (l.position.x -= c.x * (h / p), l.position.y -= c.y * (h / p), e.set(l, V(l)), a.add(l)), m > 0 && (r.position.x += c.x * (m / p), r.position.y += c.y * (m / p), e.set(r, V(r)), a.add(r)), (u || d) && (a.add(l), a.add(r)));
        }
        if (0 === a.size) break;
        t = !0, i = a;
      }
      return t;
    }
    findContacts(e) {
      let t = [],
        i = new Map(),
        a = new Map();
      for (let e of this.bodies) {
        if (e.inert || 0 === e.parts.length) continue;
        let t = e.parts.map(t => {
          let i = $(t, e);
          return {
            verts: i,
            box: q(i)
          };
        });
        i.set(e.id, t), a.set(e.id, H(t.map(e => e.box)));
      }
      for (let e = 0; e < this.bodies.length; e++) for (let n = e + 1; n < this.bodies.length; n++) {
        let l = this.bodies[e],
          r = this.bodies[n];
        if (0 === A(l) && 0 === A(r) && !L(l, r) && !L(r, l)) continue;
        let o = a.get(l.id),
          s = a.get(r.id);
        if (!o || !s || !K(o, s)) continue;
        let c = i.get(l.id),
          u = i.get(r.id);
        for (let e of c) for (let i of u) K(e.box, i.box) && function (e, t, i, a, n) {
          if (i.length < 3 || a.length < 3) return;
          let l = _(i, a);
          if (l.separation > 0) return;
          let r = _(a, i);
          if (r.separation > 0) return;
          let o = r.separation > l.separation + 1e-6,
            s = o ? a : i,
            c = o ? i : a,
            u = o ? r.index : l.index,
            d = s[u],
            h = s[(u + 1) % s.length],
            m = G({
              x: h.x - d.x,
              y: h.y - d.y
            }),
            p = {
              x: m.y,
              y: -m.x
            },
            f = 0,
            y = 1 / 0;
          for (let e = 0; e < c.length; e++) {
            let t = c[e],
              i = c[(e + 1) % c.length],
              a = G({
                x: i.x - t.x,
                y: i.y - t.y
              }),
              n = {
                x: a.y,
                y: -a.x
              },
              l = n.x * p.x + n.y * p.y;
            l < y && (y = l, f = e);
          }
          let x = c[f],
            b = c[(f + 1) % c.length],
            g = z(x, b, {
              x: -m.x,
              y: -m.y
            }, -(m.x * d.x + m.y * d.y));
          if (!g) return;
          [x, b] = g;
          let v = z(x, b, m, m.x * h.x + m.y * h.y);
          if (!v) return;
          [x, b] = v;
          let w = p.x * d.x + p.y * d.y,
            S = o ? {
              x: -p.x,
              y: -p.y
            } : p;
          for (let i of [x, b]) {
            var M, j, F, I;
            let a = p.x * i.x + p.y * i.y - w;
            a > 0 || n.push((M = e, j = t, F = S, I = i, {
              a: M,
              b: j,
              normal: F,
              point: I,
              separation: a,
              normalMass: 0,
              tangentMass: 0,
              bias: 0,
              targetVelocity: 0,
              normalImpulse: 0,
              tangentImpulse: 0,
              ra: {
                x: I.x - M.position.x,
                y: I.y - M.position.y
              },
              rb: {
                x: I.x - j.position.x,
                y: I.y - j.position.y
              }
            }));
          }
        }(l, r, e.verts, i.verts, t);
      }
      for (let e of t) L(e.a, e.b) && (e.a.dormant = !1), L(e.b, e.a) && (e.b.dormant = !1);
      for (let i of t) !function (e, t) {
        let {
            a: i,
            b: a,
            normal: n,
            ra: l,
            rb: r
          } = e,
          o = {
            x: -n.y,
            y: n.x
          };
        e.normalMass = Y(i, a, l, r, n), e.tangentMass = Y(i, a, l, r, o), e.bias = .22 / t * Math.min(1, Math.max(0, -e.separation - .06));
        let s = X(e),
          c = Math.max(i.restitution, a.restitution);
        e.targetVelocity = s < -40 ? -c * s : 0, e.normalImpulse = 0, e.tangentImpulse = 0;
      }(i, e);
      return t;
    }
  }
  function L(e, t) {
    return e.dormant && !t.dormant && "wall" !== t.kind && !t.inert;
  }
  function A(e) {
    return e.dormant ? 0 : e.invMass;
  }
  function T(e) {
    return e.dormant ? 0 : e.invInertia;
  }
  function V(e) {
    let t = e.parts.map(t => {
      let i = $(t, e);
      return {
        verts: i,
        box: q(i)
      };
    });
    return {
      parts: t,
      box: H(t.map(e => e.box))
    };
  }
  function D(e, t) {
    let i = e[t],
      a = e[(t + 1) % e.length];
    return G({
      x: a.y - i.y,
      y: i.x - a.x
    });
  }
  function B(e, t, i, a, n = .12, l = .03) {
    let r = [],
      o = e => {
        if (!(.5 > Math.hypot(e.x, e.y))) for (let t of [1, -1]) {
          let i = {
            x: e.x * t,
            y: e.y * t
          };
          r.some(e => e.x * i.x + e.y * i.y > 1 - 1e-6) || r.push(i);
        }
      },
      s = !1;
    for (let i of e.parts) for (let e of t.parts) {
      if (!K(i.box, e.box)) continue;
      let t = _(i.verts, e.verts);
      if (t.separation >= -n) continue;
      let a = _(e.verts, i.verts);
      !(a.separation >= -n) && (s = !0, r.length < 24 && (o(D(i.verts, t.index)), o(D(e.verts, a.index))));
    }
    if (!s) return null;
    o(G({
      x: a.position.x - i.position.x,
      y: a.position.y - i.position.y
    })), o({
      x: 1,
      y: 0
    }), o({
      x: 0,
      y: 1
    });
    let c = [];
    for (let i of e.parts) for (let e of t.parts) {
      let t = [];
      for (let a of [i.verts, e.verts]) for (let n = 0; n < a.length; n++) {
        let r = D(a, n);
        if (.5 > Math.hypot(r.x, r.y) || t.some(e => Math.abs(e.normal.x * r.x + e.normal.y * r.y) > 1 - 1e-10)) continue;
        let o = 1 / 0,
          s = -1 / 0,
          c = 1 / 0,
          u = -1 / 0;
        for (let e of i.verts) {
          let t = e.x * r.x + e.y * r.y;
          o = Math.min(o, t), s = Math.max(s, t);
        }
        for (let t of e.verts) {
          let e = t.x * r.x + t.y * r.y;
          c = Math.min(c, e), u = Math.max(u, e);
        }
        t.push({
          normal: r,
          min: o - u + l,
          max: s - c - l
        });
      }
      t.length && c.push(t);
    }
    let u = 1 / 0,
      d = null;
    for (let e of r) {
      let t = [];
      for (let i of c) {
        let a = -1 / 0,
          n = 1 / 0;
        for (let {
          normal: t,
          min: l,
          max: r
        } of i) {
          let i = t.x * e.x + t.y * e.y;
          if (1e-10 > Math.abs(i)) {
            if (l > 0 || r < 0) {
              n = -1 / 0;
              break;
            }
            continue;
          }
          let o = l / i,
            s = r / i;
          if ((a = Math.max(a, Math.min(o, s))) > (n = Math.min(n, Math.max(o, s)))) break;
        }
        a <= n && n >= 0 && t.push({
          enter: a,
          exit: n
        });
      }
      t.sort((e, t) => e.enter - t.enter);
      let i = 0;
      for (let e of t) {
        if (e.enter > i + 1e-7) break;
        i = Math.max(i, e.exit);
      }
      i > 0 && i < u - 1e-7 && (u = i, d = {
        x: e.x * (i + 1e-7),
        y: e.y * (i + 1e-7)
      });
    }
    return d;
  }
  function O(e, t, i) {
    let a = Math.max(1e-4, t / 1e4 * Math.pow(10, (Z(i, 0, 100) - 50) / 25));
    e.invMass = 1 / a;
    let n = function (e, t, i) {
      let a = 0;
      for (let t of e) a += Math.abs((0, R.polygonArea)(t));
      let n = a > 1e-9 ? t / a : i > 1e-9 ? t / i : 0;
      if (n <= 0) return 0;
      let l = 0;
      for (let t of e) {
        let e = t.length;
        for (let i = 0; i < e; i++) {
          let a = t[i],
            n = t[(i + 1) % e];
          l += (a.x * n.y - n.x * a.y) * (a.x * a.x + a.x * n.x + n.x * n.x + a.y * a.y + a.y * n.y + n.y * n.y);
        }
      }
      return Math.abs(l) / 12 * n;
    }(e.parts, a, t);
    e.invInertia = e.canRotate && n > 1e-8 ? 1 / n : 0;
  }
  function _(e, t) {
    let i = 0,
      a = -1 / 0;
    for (let n = 0; n < e.length; n++) {
      let l = e[n],
        r = e[(n + 1) % e.length],
        o = G({
          x: r.x - l.x,
          y: r.y - l.y
        }),
        s = {
          x: o.y,
          y: -o.x
        },
        c = 1 / 0;
      for (let e of t) c = Math.min(c, s.x * (e.x - l.x) + s.y * (e.y - l.y));
      c > a && (a = c, i = n);
    }
    return {
      index: i,
      separation: a
    };
  }
  function z(e, t, i, a) {
    let n = i.x * e.x + i.y * e.y - a,
      l = i.x * t.x + i.y * t.y - a;
    if (n <= 0 && l <= 0) return [e, t];
    if (n > 0 && l > 0) return null;
    let r = n / (n - l),
      o = {
        x: e.x + r * (t.x - e.x),
        y: e.y + r * (t.y - e.y)
      };
    return n <= 0 ? [e, o] : [o, t];
  }
  function Y(e, t, i, a, n) {
    let l = i.x * n.y - i.y * n.x,
      r = a.x * n.y - a.y * n.x,
      o = A(e) + A(t) + T(e) * l * l + T(t) * r * r;
    return o > 1e-12 ? 1 / o : 0;
  }
  function X(e) {
    return U(e, e.normal);
  }
  function U(e, t) {
    let {
        a: i,
        b: a,
        ra: n,
        rb: l
      } = e,
      r = i.velocity.x - i.angularVelocity * n.y,
      o = i.velocity.y + i.angularVelocity * n.x,
      s = a.velocity.x - a.angularVelocity * l.y,
      c = a.velocity.y + a.angularVelocity * l.x;
    return (s - r) * t.x + (c - o) * t.y;
  }
  function W(e, t, i, a, n) {
    let l = A(e),
      r = A(t);
    e.velocity.x -= n.x * l, e.velocity.y -= n.y * l, e.angularVelocity -= T(e) * (i.x * n.y - i.y * n.x), t.velocity.x += n.x * r, t.velocity.y += n.y * r, t.angularVelocity += T(t) * (a.x * n.y - a.y * n.x), Q(e), Q(t);
  }
  function $(e, t) {
    let i = Math.cos(t.angle),
      a = Math.sin(t.angle);
    return e.map(e => ({
      x: t.position.x + i * e.x - a * e.y,
      y: t.position.y + a * e.x + i * e.y
    }));
  }
  function q(e) {
    let t = 1 / 0,
      i = 1 / 0,
      a = -1 / 0,
      n = -1 / 0;
    for (let l of e) l.x < t && (t = l.x), l.y < i && (i = l.y), l.x > a && (a = l.x), l.y > n && (n = l.y);
    return {
      minX: t,
      minY: i,
      maxX: a,
      maxY: n
    };
  }
  function H(e) {
    let t = {
      minX: 1 / 0,
      minY: 1 / 0,
      maxX: -1 / 0,
      maxY: -1 / 0
    };
    for (let i of e) t.minX = Math.min(t.minX, i.minX), t.minY = Math.min(t.minY, i.minY), t.maxX = Math.max(t.maxX, i.maxX), t.maxY = Math.max(t.maxY, i.maxY);
    return t;
  }
  function K(e, t) {
    return e.minX <= t.maxX && e.maxX >= t.minX && e.minY <= t.maxY && e.maxY >= t.minY;
  }
  function G(e) {
    let t = Math.hypot(e.x, e.y);
    return t > 1e-12 ? {
      x: e.x / t,
      y: e.y / t
    } : {
      x: 0,
      y: 0
    };
  }
  function Q(e) {
    let t = Math.hypot(e.velocity.x, e.velocity.y);
    if (t > 24e3) {
      let i = 24e3 / t;
      e.velocity.x *= i, e.velocity.y *= i;
    }
    e.angularVelocity = Z(e.angularVelocity, -80, 80);
  }
  function Z(e, t, i) {
    return Math.max(t, Math.min(i, e));
  }
  class J {
    comp;
    project;
    fps;
    startFrame;
    endFrame;
    world;
    timeScale;
    tracked = [];
    frozenFieldPoses = new Map();
    frames = new Map();
    cursor;
    constructor(e) {
      this.comp = e.comp, this.project = e.project, this.fps = e.comp.fps, this.startFrame = Math.max(0, Math.round(e.workArea.start * this.fps)), this.endFrame = Math.max(this.startFrame, Math.round(e.workArea.end * this.fps) - 1), this.cursor = this.startFrame - 1;
      const t = (0, M.rigidBodyWorldOf)(e.comp);
      this.timeScale = t.simulationSpeed / 100;
      const i = t.gravityAngle * Math.PI / 180;
      this.world = new C({
        gravity: {
          x: Math.cos(i) * t.gravity,
          y: Math.sin(i) * t.gravity
        },
        damping: t.airResistance / 100 * 3,
        accuracy: t.accuracy,
        overlapImpulse: t.overlapImpulse / 100
      }), this.reset();
    }
    get physicsDtPerFrame() {
      return this.timeScale / this.fps;
    }
    physicsVelocity(e) {
      let t = this.physicsDtPerFrame;
      return t > 0 ? e / t : 0;
    }
    get cachedThrough() {
      return this.cursor;
    }
    get totalFrames() {
      return this.endFrame - this.startFrame + 1;
    }
    get cachedFrames() {
      return Math.max(0, this.cursor - this.startFrame + 1);
    }
    reset() {
      this.world.clear(), this.tracked = [], this.frames.clear(), this.cursor = this.startFrame - 1, this.frozenFieldPoses.clear();
      let e = (0, P.hasSolo)(this.comp.layers),
        t = new Set(this.comp.layers.filter(t => (0, M.canBeRigidBody)(t) && (0, M.rigidBodyOf)(t).enabled && t.visible && (!e || !!t.solo) && "active" === (0, M.rigidBodyOf)(t).type).map(e => e.id));
      for (let e of this.comp.layers) {
        if (!e.isNull || !ee(this.comp, e, t)) continue;
        let i = et(e, this.startFrame, this.endFrame, this.fps),
          a = (i ? i.inFrame : this.startFrame) / this.fps;
        this.frozenFieldPoses.set(e.id, (0, S.animatedPoseAt)(this.comp, e, a));
      }
      for (let i of this.comp.layers) {
        if (!(0, M.canBeRigidBody)(i)) continue;
        let a = (0, M.rigidBodyOf)(i);
        if (!a.enabled || !i.visible || e && !i.solo) continue;
        let n = et(i, this.startFrame, this.endFrame, this.fps);
        if (!n) continue;
        let l = n.inFrame / this.fps,
          r = (0, S.collisionShapeAt)(this.comp, this.project, i, l);
        if (!r) continue;
        let o = (0, S.animatedPoseAt)(this.comp, i, l),
          s = C.makeBody({
            id: i.id,
            kind: a.type,
            parts: r.parts,
            area: r.area,
            position: (0, S.layerPositionToPose)(o.position, o.rotation, r.com),
            angle: o.rotation,
            bounciness: a.bounciness,
            friction: a.friction,
            weight: a.weight,
            canRotate: a.canRotate,
            dormant: "active" === a.type && !!a.activateOnCollision,
            swing: a.swing
          }),
          c = {
            layer: i,
            settings: a,
            body: s,
            inFrame: n.inFrame,
            outFrame: n.outFrame,
            live: !1,
            cachedShape: (0, S.colliderIsStatic)(i) ? r : null,
            shape: r,
            lastPose: o,
            frozenPose: null,
            freeze: "passive" === a.type && ee(this.comp, i, t),
            wakeFrame: s.dormant ? null : this.startFrame - 1
          };
        n.inFrame <= this.startFrame ? this.enter(c, this.startFrame) : s.inert = !0, this.world.add(s), this.tracked.push(c);
      }
      this.addWalls(), this.frames.set(this.startFrame, this.poseSnapshot()), this.cursor = this.startFrame;
    }
    enter(e, t) {
      let i = t / this.fps,
        a = e.cachedShape ?? (0, S.collisionShapeAt)(this.comp, this.project, e.layer, i);
      if (e.shape = a, e.live = !0, e.body.inert = !a, !a) return;
      this.world.applyShape(e.body, a.parts, a.area, e.settings.weight);
      let n = (0, S.animatedPoseAt)(this.comp, e.layer, i);
      if (e.freeze && (e.frozenPose = n), e.body.position = (0, S.layerPositionToPose)(n.position, n.rotation, a.com), e.body.angle = n.rotation * Math.PI / 180, e.lastPose = n, e.body.dormant) e.body.velocity = {
        x: 0,
        y: 0
      }, e.body.angularVelocity = 0;else if ("active" === e.settings.type) {
        let i = (0, S.animatedPoseAt)(this.comp, e.layer, (t - 1) / this.fps);
        e.body.velocity = {
          x: this.physicsVelocity(n.position.x - i.position.x),
          y: this.physicsVelocity(n.position.y - i.position.y)
        }, e.body.angularVelocity = this.physicsVelocity(ei(i.rotation, n.rotation) * Math.PI / 180);
      } else e.body.velocity = {
        x: 0,
        y: 0
      }, e.body.angularVelocity = 0;
      this.world.queueSpawn(e.body);
    }
    addWalls() {
      let e = (0, M.rigidBodyWorldOf)(this.comp),
        t = this.comp.width,
        i = this.comp.height,
        a = Math.max(t, i),
        n = (e, t, i, a, n) => {
          let l = C.makeBody({
            id: e,
            kind: "wall",
            parts: [[{
              x: -a,
              y: -n
            }, {
              x: a,
              y: -n
            }, {
              x: a,
              y: n
            }, {
              x: -a,
              y: n
            }]],
            area: a * n * 4,
            position: {
              x: t,
              y: i
            },
            angle: 0,
            bounciness: 0,
            friction: 100
          });
          this.world.add(l);
        };
      e.walls.left && n("rb-wall-left", -a / 2, i / 2, a / 2, i / 2 + a), e.walls.right && n("rb-wall-right", t + a / 2, i / 2, a / 2, i / 2 + a), e.walls.top && n("rb-wall-top", t / 2, -a / 2, t / 2 + a, a / 2), e.walls.bottom && n("rb-wall-bottom", t / 2, i + a / 2, t / 2 + a, a / 2);
    }
    simulateTo(e, t = 12) {
      let i = Math.min(e, this.endFrame);
      if (i <= this.cursor) return this.cursor;
      let a = "u" > typeof performance ? performance.now() + t : 0;
      for (; this.cursor < i && (this.advance(), !(a && performance.now() > a)););
      return this.cursor;
    }
    advance() {
      if (this.cursor >= this.endFrame) return;
      let e = this.cursor + 1,
        t = e / this.fps,
        i = 1 / this.fps;
      for (let i of this.tracked) {
        if (!(e >= i.inFrame && e <= i.outFrame)) {
          i.body.inert = !0, i.live = !1, i.shape = null;
          continue;
        }
        if (!i.live) {
          this.enter(i, e);
          continue;
        }
        let a = i.cachedShape ?? (0, S.collisionShapeAt)(this.comp, this.project, i.layer, t);
        if (i.shape = a, !a) {
          i.body.inert = !0;
          continue;
        }
        if (i.body.inert = !1, this.world.applyShape(i.body, a.parts, a.area, i.settings.weight), "passive" === i.settings.type) {
          let e = i.frozenPose ?? (0, S.animatedPoseAt)(this.comp, i.layer, t),
            n = (0, S.layerPositionToPose)(e.position, e.rotation, a.com),
            l = i.lastPose;
          if (l) {
            let t = (0, S.layerPositionToPose)(l.position, l.rotation, a.com);
            i.body.velocity = {
              x: this.physicsVelocity(n.x - t.x),
              y: this.physicsVelocity(n.y - t.y)
            }, i.body.angularVelocity = this.physicsVelocity(ei(l.rotation, e.rotation) * Math.PI / 180);
          }
          i.body.position = n, i.body.angle = e.rotation * Math.PI / 180, i.lastPose = e;
        }
      }
      for (let a of (this.world.fields = this.resolveFrameFields(t), this.stepPhysics(t, i), this.tracked)) null !== a.wakeFrame || a.body.dormant || (a.wakeFrame = e);
      this.frames.set(e, this.poseSnapshot()), this.cursor = e;
    }
    stepPhysics(e, t) {
      let {
        count: i,
        physicsDt: a,
        docDt: n
      } = function (e, t) {
        if (!(t > 0) || !(e > 0)) return {
          count: 0,
          physicsDt: 0,
          docDt: 0
        };
        let i = Math.ceil(t);
        return {
          count: i,
          physicsDt: e * t / i,
          docDt: e / i
        };
      }(t, this.timeScale);
      for (let t = 0; t < i; t++) this.world.step(a, e + t * n, n);
    }
    resolveFrameFields(e, t) {
      return function (e, t, i, a) {
        let n = [];
        for (let l of e.layers) {
          if (!(0, M.isForceFieldLayer)(l) || !l.visible || t < l.inPoint || t >= l.outPoint) continue;
          let r = (0, M.forceFieldOf)(l, t);
          if ("none" === r.type && !a?.includeInert) continue;
          let o = i ? i(l, t) : (0, S.animatedPoseAt)(e, l, t),
            s = function (e, t, i, a, n) {
              let l = t.intensity / 100,
                r = l * n,
                o = "none" === t.type ? 0 : "wind" === t.type ? t.wind.reach : "vortex" === t.type ? t.vortex.radius : "turbulence" === t.type ? t.turbulence.radius : t.magnet.radius;
              return {
                layerId: e,
                settings: t,
                origin: i,
                rotation: a,
                opacity: n,
                intensity: l,
                strength: r,
                radius: o,
                sample: (e, n) => function (e, t, i, a, n, l) {
                  if (a <= 0) return F;
                  let r = 8e3 * a;
                  switch (e.type) {
                    case "wind":
                      return function (e, t, i, a, n, l, r) {
                        let o = e.wind,
                          s = l.x - t.x,
                          c = l.y - t.y,
                          u = Math.hypot(s, c),
                          d = 1;
                        if (o.reach > 0) {
                          if (u > o.reach) return F;
                          d = I(u, o.reach, o.falloff);
                        }
                        let h = (o.angle + i) * Math.PI / 180,
                          m = Math.cos(h),
                          p = Math.sin(h);
                        if (o.spread < 179.99 && u > 1e-6) {
                          let e = s / u * m + c / u * p,
                            t = Math.cos(o.spread * Math.PI / 180);
                          if (e < t) return F;
                          let i = Math.max(1e-6, 1 - t);
                          d *= Math.min(1, (e - t) / (.25 * i));
                        }
                        if (o.gust > 0 && o.gustRate > 0) {
                          let e = r * o.gustRate * Math.PI * 2 - .01 * u,
                            t = o.gust / 100;
                          d *= 1 - t + t * (.5 + .5 * Math.sin(e));
                        }
                        let f = a * d;
                        return {
                          ax: m * f,
                          ay: p * f,
                          damping: o.drag / 100 * 12 * d * Math.min(1, n),
                          torque: 0
                        };
                      }(e, t, i, r, a, n, l);
                    case "vortex":
                      return function (e, t, i, a, n) {
                        let l = e.vortex,
                          r = n.x - t.x,
                          o = n.y - t.y,
                          s = Math.hypot(r, o);
                        if (s > l.radius) return F;
                        let c = I(s, l.radius, l.falloff);
                        if (s < 1e-6) return {
                          ax: 0,
                          ay: 0,
                          damping: 0,
                          torque: (l.spin < 0 ? -1 : 1) * (l.twist / 100) * 48 * Math.min(1, a)
                        };
                        let u = r / s,
                          d = o / s,
                          h = l.spin / 100 * i * c,
                          m = -(l.pull / 100) * i * c;
                        return {
                          ax: -d * h + u * m,
                          ay: u * h + d * m,
                          damping: 0,
                          torque: (l.spin < 0 ? -1 : 1) * (l.twist / 100) * 48 * c * Math.min(1, a)
                        };
                      }(e, t, r, a, n);
                    case "turbulence":
                      return function (e, t, i, a, n, l) {
                        let r = e.turbulence,
                          o = n.x - t.x,
                          s = n.y - t.y,
                          c = Math.hypot(o, s);
                        if (c > r.radius) return F;
                        let u = I(c, r.radius, r.falloff),
                          d = l * r.evolution,
                          h = k(o / r.scale, s / r.scale, d, r.complexity),
                          m = k(o / r.scale + 31.7, s / r.scale - 17.3, d + 5.5, r.complexity),
                          p = i * u;
                        return {
                          ax: h * p,
                          ay: m * p,
                          damping: 0,
                          torque: k(o / r.scale - 9.1, s / r.scale + 44.2, d + 11.25, r.complexity) * (r.tumble / 100) * 48 * u * Math.min(1, a)
                        };
                      }(e, t, r, a, n, l);
                    case "magnet":
                      return function (e, t, i, a, n) {
                        let l = e.magnet,
                          r = n.x - t.x,
                          o = n.y - t.y,
                          s = Math.hypot(r, o);
                        if (s > l.radius) return F;
                        let c = i * function (e, t, i, a) {
                            if (t <= 0) return 0;
                            let n = Math.max(.001, Math.min(i, t)),
                              l = Math.max(n, Math.min(e, t));
                            if ("linear" === a) return t - n < 1e-6 ? 1 : Math.max(0, (t - l) / (t - n));
                            let r = "inverseSquare" === a ? 2 : 1,
                              o = Math.pow(n / l, r),
                              s = Math.pow(n / t, r);
                            return 1 - s < 1e-9 ? +(o >= 1) : Math.max(0, Math.min(1, (o - s) / (1 - s)));
                          }(s, l.radius, l.core, l.falloff) * ("repel" === l.polarity ? 1 : -1),
                          u = s <= l.core;
                        return s < 1e-6 ? {
                          ax: 0,
                          ay: 0,
                          damping: l.capture / 100 * 12 * Math.min(1, a),
                          torque: 0
                        } : {
                          ax: r / s * c,
                          ay: o / s * c,
                          damping: u ? l.capture / 100 * 12 * Math.min(1, a) : 0,
                          torque: 0
                        };
                      }(e, t, r, a, n);
                    default:
                      return F;
                  }
                }(t, i, a, r, e, n)
              };
            }(l.id, r, o.position, o.rotation, j(l, t));
          n.push(s);
        }
        return n;
      }({
        ...this.comp,
        layers: this.comp.layers.flatMap(layer => {
          let fields = layer.effects?.filter(f => f.enabled && f.effectId.startsWith("rigid-")) ?? [];
          return fields.length ? fields.map(f => ({
            ...layer,
            effects: [f]
          })) : [layer];
        })
      }, e, (e, t) => this.frozenFieldPoses.get(e.id) ?? (0, S.animatedPoseAt)(this.comp, e, t), t);
    }
    fieldsAt(e) {
      return this.resolveFrameFields(e / this.fps, {
        includeInert: !0
      });
    }
    poseSnapshot() {
      let e = new Map();
      for (let t of this.tracked) {
        if ("active" !== t.settings.type || !t.live || !t.shape) continue;
        let i = 180 * t.body.angle / Math.PI;
        e.set(t.layer.id, {
          position: (0, S.poseToLayerPosition)(t.body.position, i, t.shape.com),
          rotation: i
        });
      }
      return e;
    }
    posesAt(e) {
      return this.frames.get(e);
    }
    displayShapesAt(e) {
      let t = e / this.fps,
        i = this.frames.get(e),
        a = [];
      for (let n of this.tracked) {
        if (e < n.inFrame || e > n.outFrame) continue;
        let l = n.cachedShape ?? (0, S.collisionShapeAt)(this.comp, this.project, n.layer, t);
        if (!l) continue;
        let r = ("active" === n.settings.type ? i?.get(n.layer.id) : void 0) ?? n.frozenPose ?? (0, S.animatedPoseAt)(this.comp, n.layer, t),
          o = (0, S.layerPositionToPose)(r.position, r.rotation, l.com);
        a.push({
          layerId: n.layer.id,
          region: (0, S.regionToComp)(l.region, o, r.rotation),
          kind: n.settings.type,
          source: l.source,
          dormant: null === n.wakeFrame || e < n.wakeFrame
        });
      }
      return a;
    }
    previewShapeFor(e, t) {
      if ((0, M.isForceFieldLayer)(e)) return null;
      let i = t / this.fps,
        a = (0, S.collisionShapeAt)(this.comp, this.project, e, i);
      if (!a) return null;
      let n = (0, S.animatedPoseAt)(this.comp, e, i),
        l = (0, S.layerPositionToPose)(n.position, n.rotation, a.com);
      return {
        layerId: e.id,
        region: (0, S.regionToComp)(a.region, l, n.rotation),
        kind: (0, M.rigidBodyOf)(e).type,
        source: a.source,
        dormant: !1
      };
    }
  }
  if (globalThis.__ANIMOIA_VERIFY__) Object.assign(globalThis.__ANIMOIA_VERIFY__, {
    Simulator: J,
    World: C
  });
  function ee(e, t, i) {
    let a = new Set([t.id]),
      n = t.parentId;
    for (; n && !a.has(n);) {
      if (i.has(n)) return !0;
      a.add(n);
      let t = e.layers.find(e => e.id === n);
      if (!t) break;
      n = t.parentId;
    }
    return !1;
  }
  function et(e, t, i, a) {
    let n = Math.max(t, Math.round(e.inPoint * a)),
      l = Math.min(i, Math.ceil(e.outPoint * a) - 1);
    return l < n ? null : {
      inFrame: n,
      outFrame: l
    };
  }
  function ei(e, t) {
    let i = (t - e) % 360;
    return i > 180 && (i -= 360), i < -180 && (i += 360), i;
  }
  var ea = e.i(47163),
    en = e.i(49373),
    el = e.i(50637),
    er = e.i(73806),
    eo = e.i(3548),
    es = e.i(4110),
    ec = e.i(1522),
    eu = e.i(14832),
    ed = e.i(23370),
    eh = e.i(75814),
    em = e.i(63558),
    ep = e.i(52116),
    ef = e.i(26722),
    ey = e.i(96410);
  let ex = "#ffffff";
  function eb({
    comp: e,
    layers: a,
    shapes: n,
    fields: l,
    time: r,
    selectedIds: o,
    onSelect: s,
    onFitScale: c,
    zoom: u,
    onZoomChange: d,
    recenterTick: h
  }) {
    let m = (0, i.useRef)(null),
      p = (0, i.useRef)(null),
      [y, b] = (0, i.useState)({
        w: 0,
        h: 0
      }),
      [g, v] = (0, i.useState)({
        x: 0,
        y: 0
      }),
      w = (0, i.useRef)(null),
      S = (0, x.useSpaceHeld)(),
      [j, F] = (0, i.useState)(!1),
      [I, k] = (0, i.useState)(null),
      E = (0, i.useRef)(null),
      N = (0, i.useMemo)(() => {
        let e = new Map();
        for (let t of a) e.set(t.id, (0, f.layerTagColor)(t));
        return e;
      }, [a]),
      [P, R] = (0, i.useState)(ey.STAGE_FALLBACK);
    (0, i.useEffect)(() => {
      R((0, ey.readStageColor)());
    }, []), (0, i.useEffect)(() => {
      let e = m.current;
      if (!e) return;
      let t = () => b({
          w: e.clientWidth,
          h: e.clientHeight
        }),
        i = new ResizeObserver(t);
      return i.observe(e), t(), () => i.disconnect();
    }, []), (0, i.useEffect)(() => {
      v({
        x: 0,
        y: 0
      });
    }, [h]);
    let C = (0, i.useMemo)(() => y.w <= 0 || y.h <= 0 ? 1 : Math.min(y.w / e.width, y.h / e.height), [y, e.width, e.height]);
    (0, i.useEffect)(() => {
      c?.(C);
    }, [C, c]);
    let L = (0, i.useMemo)(() => {
        let t = u ?? C;
        return {
          scale: t,
          x: (y.w - e.width * t) / 2 + g.x,
          y: (y.h - e.height * t) / 2 + g.y
        };
      }, [u, C, y, e.width, e.height, g]),
      A = (0, ef.useMiddleDragZoom)(() => {
        if (w.current || E.current) return null;
        let e = L.scale;
        return {
          scale: e,
          update: t => {
            let i = t / e;
            v({
              x: g.x * i,
              y: g.y * i
            }), d(t);
          }
        };
      }),
      T = (0, i.useCallback)((e, t) => {
        let i = p.current;
        if (!i) return {
          x: 0,
          y: 0
        };
        let a = i.getBoundingClientRect();
        return {
          x: (e - a.left - L.x) / L.scale,
          y: (t - a.top - L.y) / L.scale
        };
      }, [L]);
    (0, i.useEffect)(() => {
      let t = p.current;
      if (!t || y.w <= 0 || y.h <= 0) return;
      let i = Math.min(2, window.devicePixelRatio || 1),
        a = Math.round(y.w * i),
        s = Math.round(y.h * i);
      t.width !== a && (t.width = a), t.height !== s && (t.height = s);
      let c = t.getContext("2d");
      if (!c) return;
      c.setTransform(i, 0, 0, i, 0, 0), c.clearRect(0, 0, y.w, y.h);
      let u = (0, M.rigidBodyWorldOf)(e),
        d = L.scale,
        h = L.x,
        m = L.y,
        f = e.width * d,
        x = e.height * d;
      c.fillStyle = P, c.fillRect(h, m, f, x), c.strokeStyle = ey.STAGE_HAIRLINE, c.lineWidth = 1, c.strokeRect(h + .5, m + .5, f - 1, x - 1);
      let b = new Set(o);
      for (let e of l) !function (e, t, i) {
        let {
            scale: a,
            ox: n,
            oy: l,
            cw: r,
            ch: o
          } = i,
          s = n + t.origin.x * a,
          c = l + t.origin.y * a,
          u = (i.selected ? .9 : .7) * Math.min(1, t.opacity / .2);
        if (u <= 0) return;
        let d = t.settings;
        if (e.save(), e.beginPath(), e.rect(n, l, r, o), e.clip(), "none" === d.type) {
          ev(e, s, c, u, i), e.restore();
          return;
        }
        let h = Math.max(1e-6, 8e3 * t.strength);
        e.globalAlpha = .85 * u, e.strokeStyle = i.color, e.lineWidth = i.selected ? 1.4 : 1, e.setLineDash([]);
        let m = s - 34 * Math.ceil((s - n) / 34),
          p = c - 34 * Math.ceil((c - l) / 34);
        for (let s = m; s <= n + r; s += 34) for (let r = p; r <= l + o; r += 34) {
          let o = {
              x: (s - n) / a,
              y: (r - l) / a
            },
            c = t.sample(o, i.time),
            u = Math.hypot(c.ax, c.ay);
          if (u < .02 * h) continue;
          let d = Math.max(3, Math.min(26.52, u / 8e3 * 26.52));
          ew(e, s, r, c.ax / u * d, c.ay / u * d);
        }
        if (e.globalAlpha = .75 * u, e.setLineDash([4, 4]), e.lineWidth = 1, "wind" === d.type) {
          if (d.wind.reach > 0 && eS(e, s, c, d.wind.reach * a), d.wind.spread < 179.99) {
            let i = (d.wind.angle + t.rotation) * Math.PI / 180,
              n = d.wind.spread * Math.PI / 180,
              l = d.wind.reach > 0 ? d.wind.reach * a : Math.hypot(r, o);
            for (let t of [-1, 1]) e.beginPath(), e.moveTo(s, c), e.lineTo(s + Math.cos(i + t * n) * l, c + Math.sin(i + t * n) * l), e.stroke();
          }
        } else "vortex" === d.type ? (eS(e, s, c, d.vortex.radius * a), function (e, t, i, a, n) {
          if (!(a > 6)) return;
          let l = -(.5 * Math.PI),
            r = l + (n ? 1 : -1) * Math.PI * 1.5;
          e.beginPath(), e.arc(t, i, a, l, r, !n), e.stroke();
          let o = t + Math.cos(r) * a,
            s = i + Math.sin(r) * a,
            c = n ? -Math.sin(r) : Math.sin(r),
            u = n ? Math.cos(r) : -Math.cos(r);
          e.setLineDash([]), ew(e, o - 7 * c, s - 7 * u, 7 * c, 7 * u), e.setLineDash([4, 4]);
        }(e, s, c, d.vortex.radius * a * .34, d.vortex.spin >= 0)) : "turbulence" === d.type ? eS(e, s, c, d.turbulence.radius * a) : "magnet" === d.type && (eS(e, s, c, d.magnet.radius * a), eS(e, s, c, d.magnet.core * a));
        ev(e, s, c, u, i), e.restore();
      }(c, e, {
        color: N.get(e.layerId) ?? "#7aa2f7",
        selected: b.has(e.layerId),
        time: r,
        scale: d,
        ox: h,
        oy: m,
        cw: f,
        ch: x
      });
      for (let e of [...n].sort((e, t) => Number(b.has(e.layerId)) - Number(b.has(t.layerId)))) {
        var g, v, w;
        let t = N.get(e.layerId) ?? "#7aa2f7",
          i = b.has(e.layerId),
          {
            path: a,
            box: n
          } = function (e, t, i, a) {
            let n = new Path2D(),
              l = {
                minX: 1 / 0,
                minY: 1 / 0,
                maxX: -1 / 0,
                maxY: -1 / 0
              };
            for (let r of e) for (let e of r) if (!(e.length < 3)) {
              for (let r = 0; r < e.length; r++) {
                let o = i + e[r][0] * t,
                  s = a + e[r][1] * t;
                0 === r ? n.moveTo(o, s) : n.lineTo(o, s), o < l.minX && (l.minX = o), s < l.minY && (l.minY = s), o > l.maxX && (l.maxX = o), s > l.maxY && (l.maxY = s);
              }
              n.closePath();
            }
            return {
              path: n,
              box: l
            };
          }(e.region, d, h, m);
        c.save();
        let l = "active" === e.kind;
        l ? (c.globalAlpha = i ? .78 : .6, c.fillStyle = t, c.fill(a, "evenodd")) : (c.globalAlpha = i ? .13 : .09, c.fillStyle = ex, c.fill(a, "evenodd"), function (e, t, i, a, n, l) {
          if (!(i.maxX > i.minX) || !(i.maxY > i.minY)) return;
          let r = 8 * Math.SQRT2,
            o = i.minX - i.maxY,
            s = i.maxX - i.minY,
            c = n - l;
          e.save(), e.clip(t, "evenodd"), e.globalAlpha = a, e.strokeStyle = ex, e.lineWidth = 1, e.setLineDash([]), e.beginPath();
          for (let t = c + Math.floor((o - c) / r) * r; t <= s; t += r) e.moveTo(t + i.minY, i.minY), e.lineTo(t + i.maxY, i.maxY);
          e.stroke(), e.restore();
        }(c, a, (g = n, v = y.w, w = y.h, {
          minX: Math.max(g.minX, 0),
          minY: Math.max(g.minY, 0),
          maxX: Math.min(g.maxX, v),
          maxY: Math.min(g.maxY, w)
        }), i ? .4 : .28, h, m)), c.globalAlpha = i ? .92 : .76, c.strokeStyle = l ? t : ex, c.lineWidth = i ? 2 : 1, e.dormant && c.setLineDash([5, 4]), l || (c.globalAlpha = i ? .68 : .48), c.stroke(a), c.restore();
      }
      c.save(), c.beginPath(), c.rect(h, m, f, x), c.clip(), c.fillStyle = "rgb(125,125,125)", u.walls.top && c.fillRect(h, m, f, 4), u.walls.bottom && c.fillRect(h, m + x - 4, f, 4), u.walls.left && c.fillRect(h, m, 4, x), u.walls.right && c.fillRect(h + f - 4, m, 4, x), c.restore();
    }, [y, L, e, n, l, r, o, N, P]);
    let V = (0, i.useCallback)((e, t) => {
        let i = eg / L.scale,
          a = null;
        for (let n of l) {
          if (!(n.opacity > 0)) continue;
          let l = n.origin.x - e,
            r = n.origin.y - t,
            o = l * l + r * r;
          o > i * i || (!a || o < a.d2) && (a = {
            layerId: n.layerId,
            d2: o
          });
        }
        if (a) return a.layerId;
        for (let i of n) if (function (e, t, i) {
          for (let a of e) {
            if (!a[0] || !ej(t, i, a[0])) continue;
            let e = !1;
            for (let n = 1; n < a.length; n++) if (ej(t, i, a[n])) {
              e = !0;
              break;
            }
            if (!e) return !0;
          }
          return !1;
        }(i.region, e, t)) return i.layerId;
        return null;
      }, [n, l, L.scale]),
      D = () => {
        w.current = null, F(!1);
        let e = E.current;
        E.current = null, k(null), !e || e.moved || e.additive || s([], !1);
      };
    return (0, i.useEffect)(() => {
      let t = p.current;
      if (!t) return;
      let i = i => {
        i.preventDefault();
        let a = t.getBoundingClientRect(),
          n = i.clientX - a.left,
          l = i.clientY - a.top,
          r = L.scale,
          o = Math.min(8, Math.max(.05, r * Math.exp(-(.0014 * i.deltaY))));
        if (o === r) return;
        let s = (n - L.x) / r,
          c = (l - L.y) / r,
          u = n - s * o,
          h = l - c * o;
        v({
          x: u - (y.w - e.width * o) / 2,
          y: h - (y.h - e.height * o) / 2
        }), d(o);
      };
      return t.addEventListener("wheel", i, {
        passive: !1
      }), () => t.removeEventListener("wheel", i);
    }, [L, y, e.width, e.height, d]), (0, t.jsxs)("div", {
      ref: m,
      onPointerDownCapture: A.onPointerDownCapture,
      className: `${ey.VIEWPORT_FRAME} ${A.zoomDragging ? "cursor-grabbing [&_*]:!cursor-grabbing" : ""}`,
      children: [(0, t.jsx)("canvas", {
        ref: p,
        className: "absolute inset-0 size-full touch-none select-none",
        style: {
          cursor: A.zoomDragging || j ? "grabbing" : S ? "grab" : "default"
        },
        onPointerDown: e => {
          let t = 1 === e.button;
          if (t || S && 0 === e.button) {
            t && e.preventDefault(), w.current = {
              startX: e.clientX,
              startY: e.clientY,
              origin: {
                ...g
              },
              moved: !1
            }, F(!0);
            try {
              e.currentTarget.setPointerCapture(e.pointerId);
            } catch {}
            return;
          }
          if (0 !== e.button || S) return;
          let i = T(e.clientX, e.clientY),
            a = e.shiftKey || e.metaKey || e.ctrlKey,
            n = V(i.x, i.y);
          if (n) return void s([n], a);
          E.current = {
            start: i,
            base: a ? [...o] : [],
            additive: a,
            moved: !1
          };
          try {
            e.currentTarget.setPointerCapture(e.pointerId);
          } catch {}
        },
        onPointerMove: e => {
          if (w.current) {
            let t = w.current,
              i = e.clientX - t.startX,
              a = e.clientY - t.startY;
            !t.moved && Math.hypot(i, a) > 3 && (t.moved = !0, x.spacePan.markPanned()), v({
              x: t.origin.x + i,
              y: t.origin.y + a
            });
            return;
          }
          let t = E.current;
          if (!t) return;
          let i = T(e.clientX, e.clientY);
          if (!t.moved && Math.hypot(i.x - t.start.x, i.y - t.start.y) * L.scale < 3) return;
          t.moved = !0;
          let r = {
              x: Math.min(t.start.x, i.x),
              y: Math.min(t.start.y, i.y)
            },
            o = {
              x: Math.max(t.start.x, i.x),
              y: Math.max(t.start.y, i.y)
            };
          k({
            x: r.x,
            y: r.y,
            w: o.x - r.x,
            h: o.y - r.y
          });
          let c = [];
          for (let e of l) {
            if (!(e.opacity > 0)) continue;
            let {
              x: t,
              y: i
            } = e.origin;
            t >= r.x && t <= o.x && i >= r.y && i <= o.y && c.push(e.layerId);
          }
          for (let e of n) (function (e, t, i) {
            for (let a of e) {
              let e = a[0];
              if (!e || e.length < 3 || !eM(e, t, i) && !ej(t.x, t.y, e)) continue;
              let n = !1;
              for (let e = 1; e < a.length; e++) {
                let l = a[e];
                if (!(l.length < 3) && !eM(l, t, i) && ej(t.x, t.y, l)) {
                  n = !0;
                  break;
                }
              }
              if (!n) return !0;
            }
            return !1;
          })(e.region, r, o) && c.push(e.layerId);
          let u = new Set([...t.base, ...c]);
          s(a.filter(e => u.has(e.id)).map(e => e.id), !1);
        },
        onPointerUp: D,
        onPointerCancel: D,
        "aria-label": "Collision shape viewport"
      }), I && (0, t.jsx)("div", {
        className: ey.MARQUEE_BOX,
        style: {
          left: L.x + I.x * L.scale,
          top: L.y + I.y * L.scale,
          width: I.w * L.scale,
          height: I.h * L.scale
        },
        "aria-hidden": !0
      }), 0 === n.length && l.every(e => "none" === e.settings.type) && (0, t.jsx)("div", {
        className: "pointer-events-none absolute inset-0 flex items-center justify-center",
        children: (0, t.jsx)("p", {
          className: "max-w-64 text-pretty text-center text-[11px] leading-relaxed text-muted-foreground",
          children: "No bodies yet. Select a layer on the left and turn on its Rigid Body switch. Nulls become force fields — pick a field type on the Field tab."
        })
      })]
    });
  }
  let eg = 9;
  function ev(e, t, i, a, n) {
    let l = +!!n.selected;
    e.setLineDash([]), e.globalAlpha = a, e.strokeStyle = n.color, e.lineWidth = n.selected ? 1.6 : 1, e.beginPath(), e.arc(t, i, 7 + l, 0, 2 * Math.PI), e.stroke(), e.fillStyle = n.color, e.beginPath(), e.arc(t, i, 2.5 + l, 0, 2 * Math.PI), e.fill();
  }
  function ew(e, t, i, a, n) {
    let l = Math.hypot(a, n);
    if (l < 1e-6) return;
    let r = a / l,
      o = n / l,
      s = t + a,
      c = i + n,
      u = Math.min(4.5, .45 * l);
    e.beginPath(), e.moveTo(t, i), e.lineTo(s, c), e.moveTo(s, c), e.lineTo(s - r * u - o * u * .55, c - o * u + r * u * .55), e.moveTo(s, c), e.lineTo(s - r * u + o * u * .55, c - o * u - r * u * .55), e.stroke();
  }
  function eS(e, t, i, a) {
    a > .5 && (e.beginPath(), e.arc(t, i, a, 0, 2 * Math.PI), e.stroke());
  }
  function eM(e, t, i) {
    for (let a = 0, n = e.length - 1; a < e.length; n = a++) {
      let l = e[a][0],
        r = e[a][1];
      if (l >= t.x && l <= i.x && r >= t.y && r <= i.y || function (e, t, i, a, n, l) {
        let r = i - e,
          o = a - t,
          s = 0,
          c = 1,
          u = (e, t) => {
            if (0 === e) return t >= 0;
            let i = t / e;
            if (e < 0) {
              if (i > c) return !1;
              i > s && (s = i);
            } else {
              if (i < s) return !1;
              i < c && (c = i);
            }
            return !0;
          };
        return u(-r, e - n.x) && u(r, l.x - e) && u(-o, t - n.y) && u(o, l.y - t);
      }(e[n][0], e[n][1], l, r, t, i)) return !0;
    }
    return !1;
  }
  function ej(e, t, i) {
    let a = !1;
    for (let n = 0, l = i.length - 1; n < i.length; l = n++) {
      let r = i[n][0],
        o = i[n][1],
        s = i[l][0],
        c = i[l][1];
      o > t != c > t && e < (s - r) * (t - o) / (c - o) + r && (a = !a);
    }
    return a;
  }
  let eF = [.125, .25, .5, .75, 1, 1.5, 2, 4],
    eI = [{
      value: "passive",
      label: "Passive"
    }, {
      value: "active",
      label: "Active"
    }],
    ek = [{
      value: "precise",
      label: "Precise"
    }, {
      value: "hull",
      label: "Convex Hull"
    }, {
      value: "box",
      label: "Rectangle"
    }],
    eE = {
      precise: "The layer's real geometry — fills, stroke bands, holes and masks all collide as drawn",
      hull: "The outline wrapped tight: one convex shape, so every concavity is filled in",
      box: "The outline's bounding box, rotating with the body"
    },
    eN = {
      precise: null,
      hull: "hull",
      box: "box"
    },
    eP = [{
      id: "body",
      label: "Body",
      icon: (0, t.jsx)(a.Boxes, {
        className: "size-3.5",
        "aria-hidden": !0
      })
    }, {
      id: "world",
      label: "World",
      icon: (0, t.jsx)(r, {
        className: "size-3.5",
        "aria-hidden": !0
      })
    }],
    eR = {
      left: 288,
      props: .5
    },
    eC = {
      left: {
        min: 240,
        max: 480
      },
      props: {
        min: .15,
        max: .85
      }
    };
  function eL({
    compId: e,
    layers: a,
    selection: n,
    onSelectionChange: l,
    switchesDisabled: r = !1
  }) {
    let o = (0, i.useRef)(null),
      s = (0, i.useRef)(null),
      [c, u] = (0, i.useState)(null),
      d = (0, i.useRef)(null),
      h = (0, i.useCallback)(e => {
        let t = new Set(e);
        return a.filter(e => t.has(e.id)).map(e => e.id);
      }, [a]),
      m = () => {
        d.current = null, u(null);
      };
    return (0, t.jsxs)("div", {
      ref: s,
      className: "editor-scroll relative min-h-0 flex-1 overflow-y-auto bg-panel",
      role: "listbox",
      "aria-multiselectable": "true",
      "aria-label": "Rigid body layers",
      onPointerDown: e => {
        if (0 !== e.button) return;
        let t = e.shiftKey || e.metaKey || e.ctrlKey;
        d.current = {
          baseline: t ? [...n] : [],
          x0: e.clientX,
          y0: e.clientY
        }, u({
          x0: e.clientX,
          y0: e.clientY,
          x1: e.clientX,
          y1: e.clientY
        }), t || l([]);
        try {
          e.currentTarget.setPointerCapture(e.pointerId);
        } catch {}
      },
      onPointerMove: e => {
        let t = d.current;
        if (!t) return;
        u({
          x0: t.x0,
          y0: t.y0,
          x1: e.clientX,
          y1: e.clientY
        });
        let i = Math.min(t.y0, e.clientY),
          a = Math.max(t.y0, e.clientY),
          n = [];
        for (let e of s.current?.querySelectorAll("[data-rb-row]") ?? []) {
          let t = e.getBoundingClientRect();
          if (t.bottom >= i && t.top <= a) {
            let t = e.dataset.rbRow;
            t && n.push(t);
          }
        }
        l(h([...t.baseline, ...n]));
      },
      onPointerUp: m,
      onPointerCancel: m,
      children: [0 === a.length ? (0, t.jsx)("div", {
        className: "px-3 py-2",
        children: (0, t.jsx)(ec.SectionNote, {
          children: "This composition has no shape, image, video, composition or null layers."
        })
      }) : a.map(i => (0, t.jsx)(eA, {
        compId: e,
        layer: i,
        selected: n.includes(i.id),
        switchDisabled: r,
        onPointerDownRow: e => ((e, t) => {
          if (0 !== t.button) return;
          t.stopPropagation();
          let i = t.metaKey || t.ctrlKey,
            r = o.current;
          if (t.shiftKey && r) {
            let t = a.findIndex(e => e.id === r),
              o = a.findIndex(t => t.id === e);
            if (t >= 0 && o >= 0) {
              let [e, r] = t <= o ? [t, o] : [o, t],
                s = a.slice(e, r + 1).map(e => e.id);
              l(h(i ? [...n, ...s] : s));
              return;
            }
          }
          if (i) {
            o.current = e, l(h(n.includes(e) ? n.filter(t => t !== e) : [...n, e]));
            return;
          }
          o.current = e, l([e]);
        })(i.id, e)
      }, i.id)), c && (0, t.jsx)("div", {
        className: "pointer-events-none fixed z-40 border border-primary/60 bg-primary/10",
        style: {
          left: Math.min(c.x0, c.x1),
          top: Math.min(c.y0, c.y1),
          width: Math.abs(c.x1 - c.x0),
          height: Math.abs(c.y1 - c.y0)
        },
        "aria-hidden": !0
      })]
    });
  }
  function eA({
    compId: e,
    layer: i,
    selected: a,
    switchDisabled: n = !1,
    onPointerDownRow: r
  }) {
    let s = (0, p.useEditor)(e => e.updateCompById),
      c = (0, M.rigidBodyOf)(i),
      u = (0, f.layerTagColor)(i),
      d = (0, M.isForceFieldLayer)(i) ? (0, M.forceFieldOf)(i) : null,
      h = d ? e_[d.type] : null,
      m = d ? null : eN[(0, M.requiresBoxCollider)(i) ? "box" : c.collider ?? "precise"];
    return (0, t.jsx)("div", {
      role: "option",
      "aria-selected": a,
      tabIndex: -1,
      "data-rb-row": i.id,
      onPointerDown: r,
      className: (0, ea.cn)(eh.STACK_ROW_CLASS, (0, eh.stackRowTone)(a), "cursor-default"),
      children: (0, t.jsxs)("div", {
        className: "flex min-w-0 flex-1 items-center gap-1 pl-1.5 pr-3",
        children: [(0, t.jsx)(em.SwitchButton, {
          on: i.visible,
          disabled: n,
          onClick: () => s(e, e => {
            let t = e.layers.find(e => e.id === i.id);
            t && (t.visible = !t.visible);
          }),
          label: i.visible ? `Hide ${i.name}` : `Show ${i.name}`,
          title: n ? "Locked while the simulation is running" : i.visible ? d ? "Visible — this null's force field is acting" : "Visible — takes part in the simulation" : d ? "Hidden — this null's force field is off" : "Hidden — excluded from the simulation",
          children: (0, t.jsx)(l.Eye, {
            className: "size-3"
          })
        }), (0, t.jsx)("span", {
          className: "ml-0.5 mr-1 size-3 shrink-0 rounded-[3px]",
          style: {
            backgroundColor: u
          },
          "aria-hidden": !0
        }), (0, t.jsx)(er.LayerTypeIcon, {
          layer: i
        }), (0, t.jsx)("span", {
          className: "min-w-0 flex-1 truncate text-xs text-foreground",
          children: i.name
        }), !d && c.enabled && m && (0, t.jsx)("span", {
          className: "shrink-0 rounded bg-secondary px-1 py-px font-mono text-[9px] uppercase text-muted-foreground",
          title: eE[(0, M.requiresBoxCollider)(i) ? "box" : c.collider ?? "precise"],
          children: m
        }), !d && c.enabled && (0, t.jsx)("span", {
          className: (0, ea.cn)("shrink-0 rounded px-1 py-px font-mono text-[9px] uppercase", "active" === c.type ? "bg-primary/20 text-primary" : "bg-secondary text-muted-foreground"),
          title: "active" === c.type ? "Active — driven by the simulation" : "Passive — driven by its own animation",
          children: "active" === c.type ? "act" : "pas"
        }), !d && c.enabled && "active" === c.type && c.activateOnCollision && (0, t.jsx)("span", {
          className: "shrink-0 rounded bg-secondary px-1 py-px font-mono text-[9px] uppercase text-muted-foreground",
          title: "Waits for its first collision before it starts simulating",
          children: "wait"
        }), h && (0, t.jsxs)("span", {
          className: "flex shrink-0 items-center gap-0.5 rounded bg-primary/15 px-1 py-px font-mono text-[9px] uppercase text-primary",
          title: ez[d.type],
          children: [(0, t.jsx)(o.Wind, {
            className: "size-2.5",
            "aria-hidden": !0
          }), h]
        })]
      })
    });
  }
  function eT({
    layers: e,
    time: i,
    onPatch: a,
    onPatchField: n
  }) {
    let l = e.filter(M.canBeRigidBody),
      r = e.filter(M.isForceFieldLayer);
    return 0 === e.length ? (0, t.jsx)("div", {
      className: "px-3 py-2",
      children: (0, t.jsx)(ec.SectionNote, {
        children: "Select one or more layers to edit their rigid body settings."
      })
    }) : (0, t.jsxs)(t.Fragment, {
      children: [l.length > 0 && (0, t.jsx)(eV, {
        layers: l,
        onPatch: a
      }), r.length > 0 && (0, t.jsxs)(t.Fragment, {
        children: ["none", "wind", "vortex", "turbulence", "magnet"].filter(t => r.some(e => (0, M.forceFieldOf)(e).type === t)).map(t => (0, t.jsx)(eY, {
          layers: r.filter(e => (0, M.forceFieldOf)(e).type === t),
          time: i,
          onPatch: n
        }, t))
      })]
    });
  }
  function eV({
    layers: e,
    onPatch: a
  }) {
    let [n, r] = (0, i.useState)({
        body: !0,
        motion: !0
      }),
      o = e => r(t => ({
        ...t,
        [e]: !t[e]
      })),
      s = e.map(M.rigidBodyOf),
      c = s[0],
      u = e => s.every(t => t[e] === c[e]),
      d = s.every(e => e.enabled),
      h = s.some(e => e.enabled),
      m = s.every(e => !1 !== e.canRotate),
      p = s.every(e => !!e.activateOnCollision),
      f = s.some(e => "active" === e.type),
      y = e.every(M.requiresBoxCollider),
      x = y ? "box" : c.collider ?? "precise",
      b = y || s.every(e => (e.collider ?? "precise") === (c.collider ?? "precise")),
      g = e.length > 1 ? `${e.length} Bodies` : "Rigid Body";
    return (0, t.jsxs)(t.Fragment, {
      children: [(0, t.jsx)(ec.PropertySection, {
        title: g,
        color: ec.FIXED_SECTION_COLOR,
        open: n.body,
        onToggle: () => o("body"),
        bodyClassName: ec.SECTION_BODY,
        dimmed: !h,
        headerExtra: (0, t.jsx)(em.SwitchButton, {
          on: d,
          onClick: () => a({
            enabled: !d
          }),
          label: d ? `Disable ${g}` : `Enable ${g}`,
          children: (0, t.jsx)(l.Eye, {
            className: "size-3"
          })
        }),
        children: (0, t.jsxs)("div", {
          className: (0, ea.cn)("flex flex-col gap-0.5", !h && "pointer-events-none opacity-60"),
          children: [(0, t.jsx)(ec.SectionRow, {
            label: "Type",
            title: "Passive keeps its own animation; Active is driven entirely by the simulation",
            children: (0, t.jsx)(ep.ThemedSelect, {
              value: u("type") ? c.type : "",
              buttonLabel: u("type") ? void 0 : "—",
              options: eI,
              onChange: e => a({
                type: e
              }),
              ariaLabel: "Body type",
              className: "w-32"
            })
          }), (0, t.jsx)(ec.SectionRow, {
            label: "Collision",
            title: y ? "This layer has no geometry to derive a collider from — add a mask to shape it" : b ? eE[x] : void 0,
            children: (0, t.jsx)(ep.ThemedSelect, {
              value: b ? x : "",
              buttonLabel: b ? void 0 : "—",
              options: y ? ek.filter(e => "box" === e.value) : ek,
              disabled: y,
              onChange: e => a({
                collider: e
              }),
              ariaLabel: "Collision shape",
              className: "w-32"
            })
          }), (0, t.jsx)(ec.SectionRow, {
            label: "Wait for Hit",
            disabled: !f,
            title: f ? "Stays completely still — no gravity, no fields — until another body hits it, then simulates normally" : "Active bodies only",
            children: (0, t.jsx)("button", {
              type: "button",
              role: "switch",
              "aria-checked": p,
              "aria-label": "Activate on first collision",
              onClick: () => a({
                activateOnCollision: !p
              }),
              children: (0, t.jsx)(en.ToggleSwitch, {
                checked: p
              })
            })
          }), (0, t.jsx)(ec.SectionRow, {
            label: "Can Spin",
            title: "Off keeps the body upright; it still slides and still spins whatever it hits",
            children: (0, t.jsx)("button", {
              type: "button",
              role: "switch",
              "aria-checked": m,
              "aria-label": "Allow the body to spin",
              onClick: () => a({
                canRotate: !m
              }),
              title: "Off keeps the body upright; it still slides and still spins whatever it hits",
              children: (0, t.jsx)(en.ToggleSwitch, {
                checked: m
              })
            })
          })]
        })
      }), (0, t.jsx)(ec.PropertySection, {
        title: "Motion",
        color: ec.FIXED_SECTION_COLOR,
        open: n.motion,
        onToggle: () => o("motion"),
        bodyClassName: ec.SECTION_BODY,
        dimmed: !h,
        children: (0, t.jsxs)("div", {
          className: (0, ea.cn)("flex flex-col gap-0.5", !h && "pointer-events-none opacity-60"),
          children: [(0, t.jsx)(ec.SectionRow, {
            label: "Bounciness",
            children: (0, t.jsx)(ed.ScrubInput, {
              value: c.bounciness,
              onChange: e => a({
                bounciness: eZ(e, 0, 100)
              }),
              label: "Bounciness",
              min: 0,
              max: 100,
              step: 1,
              precision: 0,
              unit: "%",
              className: ec.VALUE_FIELD,
              formatValue: u("bounciness") ? void 0 : () => "—"
            })
          }), (0, t.jsx)(ec.SectionRow, {
            label: "Friction",
            children: (0, t.jsx)(ed.ScrubInput, {
              value: c.friction,
              onChange: e => a({
                friction: eZ(e, 0, 100)
              }),
              label: "Friction",
              min: 0,
              max: 100,
              step: 1,
              precision: 0,
              unit: "%",
              className: ec.VALUE_FIELD,
              formatValue: u("friction") ? void 0 : () => "—"
            })
          }), (0, t.jsx)(ec.SectionRow, {
            label: "Weight",
            title: "Relative — 50 is neutral. A layer's size counts too, so a big shape is heavy at any setting.",
            children: (0, t.jsx)(ed.ScrubInput, {
              value: c.weight,
              onChange: e => a({
                weight: eZ(e, 0, 100)
              }),
              label: "Weight",
              min: 0,
              max: 100,
              step: 1,
              precision: 0,
              className: ec.VALUE_FIELD,
              formatValue: u("weight") ? void 0 : () => "—"
            })
          }), (0, t.jsx)(ec.SectionRow, {
            label: "Swing",
            title: "Pendulum constraint. Gravity and collisions swing the body around an anchor above it.",
            children: (0, t.jsx)("button", {
              type: "button",
              role: "switch",
              "aria-checked": c.swing.enabled,
              "aria-label": "Enable pendulum swing",
              onClick: () => a({
                swing: {
                  ...c.swing,
                  enabled: !c.swing.enabled
                }
              }),
              children: (0, t.jsx)(en.ToggleSwitch, {
                checked: c.swing.enabled
              })
            })
          }), c.swing.enabled && (0, t.jsxs)(t.Fragment, {
            children: [(0, t.jsx)(ec.SectionRow, {
              label: "Length",
              children: (0, t.jsx)(ed.ScrubInput, {
                value: c.swing.length,
                onChange: e => a({
                  swing: {
                    ...c.swing,
                    length: eZ(e, 10, 2e3)
                  }
                }),
                label: "Swing length",
                min: 10,
                max: 2e3,
                step: 5,
                precision: 0,
                unit: "px",
                className: ec.VALUE_FIELD
              })
            }), (0, t.jsx)(ec.SectionRow, {
              label: "Angle",
              title: "Initial angle from vertical",
              children: (0, t.jsx)(ed.ScrubInput, {
                value: c.swing.angle,
                onChange: e => a({
                  swing: {
                    ...c.swing,
                    angle: eZ(e, -180, 180)
                  }
                }),
                label: "Swing angle",
                min: -180,
                max: 180,
                step: 1,
                precision: 0,
                unit: "°",
                className: ec.VALUE_FIELD
              })
            }), (0, t.jsx)(ec.SectionRow, {
              label: "Damping",
              title: "How quickly the swing loses energy",
              children: (0, t.jsx)(ed.ScrubInput, {
                value: c.swing.damping,
                onChange: e => a({
                  swing: {
                    ...c.swing,
                    damping: eZ(e, 0, 100)
                  }
                }),
                label: "Swing damping",
                min: 0,
                max: 100,
                step: 1,
                precision: 0,
                unit: "%",
                className: ec.VALUE_FIELD
              })
            })]
          })]
        })
      })]
    });
  }
  let eD = [{
      value: "none",
      label: "None"
    }, {
      value: "wind",
      label: "Wind"
    }, {
      value: "vortex",
      label: "Vortex"
    }, {
      value: "turbulence",
      label: "Turbulence"
    }, {
      value: "magnet",
      label: "Magnet"
    }],
    eB = [{
      value: "attract",
      label: "Attract"
    }, {
      value: "repel",
      label: "Repel"
    }],
    eO = [{
      value: "linear",
      label: "Linear"
    }, {
      value: "inverse",
      label: "Inverse"
    }, {
      value: "inverseSquare",
      label: "Inverse Square"
    }],
    e_ = {
      none: null,
      wind: "wind",
      vortex: "vortex",
      turbulence: "turb",
      magnet: "magnet"
    },
    ez = {
      none: "This null does nothing in the simulation",
      wind: "A steady push in one direction, out of the null",
      vortex: "A swirl about the null, with an optional inward or outward pull",
      turbulence: "A smoothly varying random field that churns in place",
      magnet: "A point that attracts or repels everything in range"
    };
  function eY({
    layers: e,
    time: a,
    onPatch: n
  }) {
    let [l, r] = (0, i.useState)({
        field: !0,
        type: !0
      }),
      o = e => r(t => ({
        ...t,
        [e]: !t[e]
      })),
      s = e.map(e => (0, M.forceFieldOf)(e, a)),
      c = s[0],
      u = s.every(e => e.type === c.type),
      d = s.every(e => e.intensity === c.intensity),
      h = "none" !== c.type,
      m = e.length > 1 ? `${e.length} Force Fields` : "Force Field",
      p = Math.round(100 * j(e[0], a));
    return (0, t.jsxs)(t.Fragment, {
      children: [(0, t.jsxs)(ec.PropertySection, {
        title: m,
        color: ec.FIXED_SECTION_COLOR,
        open: l.field,
        onToggle: () => o("field"),
        bodyClassName: ec.SECTION_BODY,
        dimmed: !h,
        headerExtra: (0, t.jsxs)("span", {
          className: "shrink-0 pr-1 font-mono text-[10px] tabular-nums text-muted-foreground",
          title: "This null's opacity, which multiplies Intensity — animate the opacity to animate the field",
          children: [p, "%"]
        }),
        children: [(0, t.jsx)(ec.SectionRow, {
          label: "Type",
          title: u ? ez[c.type] : void 0,
          children: (0, t.jsx)(ep.ThemedSelect, {
            value: u ? c.type : "",
            buttonLabel: u ? void 0 : "—",
            options: eD,
            onChange: e => n({
              type: e
            }),
            ariaLabel: "Force field type",
            className: "w-32"
          })
        }), (0, t.jsx)(ec.SectionRow, {
          label: "Intensity",
          disabled: !h,
          title: "Multiplied by the null's opacity. 50 % at full opacity is about one gravity.",
          children: (0, t.jsx)(ed.ScrubInput, {
            value: c.intensity,
            onChange: e => n({
              intensity: eZ(e, 0, 500)
            }),
            label: "Field intensity",
            min: 0,
            max: 500,
            step: 1,
            precision: 0,
            unit: "%",
            className: ec.VALUE_FIELD,
            formatValue: d ? void 0 : () => "—"
          })
        })]
      }), h && u && (0, t.jsxs)(ec.PropertySection, {
        title: eD.find(e => e.value === c.type)?.label ?? "Field",
        color: ec.FIXED_SECTION_COLOR,
        open: l.type,
        onToggle: () => o("type"),
        bodyClassName: ec.SECTION_BODY,
        children: ["wind" === c.type && (0, t.jsx)(eU, {
          f: c,
          fields: s,
          onPatch: n
        }), "vortex" === c.type && (0, t.jsx)(eW, {
          f: c,
          fields: s,
          onPatch: n
        }), "turbulence" === c.type && (0, t.jsx)(e$, {
          f: c,
          fields: s,
          onPatch: n
        }), "magnet" === c.type && (0, t.jsx)(eq, {
          f: c,
          fields: s,
          onPatch: n
        })]
      })]
    });
  }
  function eX(e, t) {
    let i = t(e[0]);
    return e.every(e => t(e) === i) ? void 0 : () => "—";
  }
  function eU({
    f: e,
    fields: i,
    onPatch: a
  }) {
    let n = e.wind;
    return (0, t.jsxs)(t.Fragment, {
      children: [(0, t.jsx)(ec.SectionRow, {
        label: "Direction",
        title: "0° blows to the right, 90° downward. The null's own rotation adds to it.",
        children: (0, t.jsx)(ed.ScrubInput, {
          value: n.angle,
          onChange: e => a({
            wind: {
              angle: e
            }
          }),
          label: "Wind direction",
          min: -3600,
          max: 3600,
          step: 1,
          precision: 0,
          unit: "°",
          className: ec.VALUE_FIELD,
          formatValue: eX(i, e => e.wind.angle)
        })
      }), (0, t.jsx)(ec.SectionRow, {
        label: "Spread",
        title: "Half-angle of the cone it blows into. 180° reaches every direction.",
        children: (0, t.jsx)(ed.ScrubInput, {
          value: n.spread,
          onChange: e => a({
            wind: {
              spread: eZ(e, 0, 180)
            }
          }),
          label: "Wind spread",
          min: 0,
          max: 180,
          step: 1,
          precision: 0,
          unit: "°",
          className: ec.VALUE_FIELD,
          formatValue: eX(i, e => e.wind.spread)
        })
      }), (0, t.jsx)(ec.SectionRow, {
        label: "Reach",
        title: "0 reaches the whole composition",
        children: (0, t.jsx)(ed.ScrubInput, {
          value: n.reach,
          onChange: e => a({
            wind: {
              reach: eZ(e, 0, 2e4)
            }
          }),
          label: "Wind reach",
          min: 0,
          max: 4e3,
          step: 5,
          precision: 0,
          unit: "px",
          className: ec.VALUE_FIELD,
          formatValue: eX(i, e => e.wind.reach)
        })
      }), (0, t.jsx)(ec.SectionRow, {
        label: "Falloff",
        disabled: n.reach <= 0,
        title: n.reach <= 0 ? "Needs a Reach to fall off over" : void 0,
        children: (0, t.jsx)(ed.ScrubInput, {
          value: n.falloff,
          onChange: e => a({
            wind: {
              falloff: eZ(e, 0, 100)
            }
          }),
          label: "Wind falloff",
          min: 0,
          max: 100,
          step: 1,
          precision: 0,
          unit: "%",
          className: ec.VALUE_FIELD,
          formatValue: eX(i, e => e.wind.falloff)
        })
      }), (0, t.jsx)(ec.SectionRow, {
        label: "Gust",
        title: "Depth of the pulse. The gust travels downwind rather than pulsing everywhere at once.",
        children: (0, t.jsx)(ed.ScrubInput, {
          value: n.gust,
          onChange: e => a({
            wind: {
              gust: eZ(e, 0, 100)
            }
          }),
          label: "Gust depth",
          min: 0,
          max: 100,
          step: 1,
          precision: 0,
          unit: "%",
          className: ec.VALUE_FIELD,
          formatValue: eX(i, e => e.wind.gust)
        })
      }), (0, t.jsx)(ec.SectionRow, {
        label: "Gust Rate",
        disabled: n.gust <= 0,
        children: (0, t.jsx)(ed.ScrubInput, {
          value: n.gustRate,
          onChange: e => a({
            wind: {
              gustRate: eZ(e, 0, 30)
            }
          }),
          label: "Gusts per second",
          min: 0,
          max: 30,
          step: .1,
          precision: 2,
          className: ec.VALUE_FIELD,
          formatValue: eX(i, e => e.wind.gustRate)
        })
      }), (0, t.jsx)(ec.SectionRow, {
        label: "Drag",
        title: "How much the moving air carries bodies along rather than only shoving them",
        children: (0, t.jsx)(ed.ScrubInput, {
          value: n.drag,
          onChange: e => a({
            wind: {
              drag: eZ(e, 0, 100)
            }
          }),
          label: "Wind drag",
          min: 0,
          max: 100,
          step: 1,
          precision: 0,
          unit: "%",
          className: ec.VALUE_FIELD,
          formatValue: eX(i, e => e.wind.drag)
        })
      })]
    });
  }
  function eW({
    f: e,
    fields: i,
    onPatch: a
  }) {
    let n = e.vortex;
    return (0, t.jsxs)(t.Fragment, {
      children: [(0, t.jsx)(ec.SectionRow, {
        label: "Radius",
        children: (0, t.jsx)(ed.ScrubInput, {
          value: n.radius,
          onChange: e => a({
            vortex: {
              radius: eZ(e, 1, 2e4)
            }
          }),
          label: "Vortex radius",
          min: 1,
          max: 4e3,
          step: 5,
          precision: 0,
          unit: "px",
          className: ec.VALUE_FIELD,
          formatValue: eX(i, e => e.vortex.radius)
        })
      }), (0, t.jsx)(ec.SectionRow, {
        label: "Falloff",
        children: (0, t.jsx)(ed.ScrubInput, {
          value: n.falloff,
          onChange: e => a({
            vortex: {
              falloff: eZ(e, 0, 100)
            }
          }),
          label: "Vortex falloff",
          min: 0,
          max: 100,
          step: 1,
          precision: 0,
          unit: "%",
          className: ec.VALUE_FIELD,
          formatValue: eX(i, e => e.vortex.falloff)
        })
      }), (0, t.jsx)(ec.SectionRow, {
        label: "Spin",
        title: "Share of Intensity applied around the centre. Negative swirls the other way.",
        children: (0, t.jsx)(ed.ScrubInput, {
          value: n.spin,
          onChange: e => a({
            vortex: {
              spin: eZ(e, -100, 100)
            }
          }),
          label: "Vortex spin",
          min: -100,
          max: 100,
          step: 1,
          precision: 0,
          unit: "%",
          className: ec.VALUE_FIELD,
          formatValue: eX(i, e => e.vortex.spin)
        })
      }), (0, t.jsx)(ec.SectionRow, {
        label: "Pull",
        title: "Share applied toward the centre. Negative throws bodies outward.",
        children: (0, t.jsx)(ed.ScrubInput, {
          value: n.pull,
          onChange: e => a({
            vortex: {
              pull: eZ(e, -100, 100)
            }
          }),
          label: "Vortex pull",
          min: -100,
          max: 100,
          step: 1,
          precision: 0,
          unit: "%",
          className: ec.VALUE_FIELD,
          formatValue: eX(i, e => e.vortex.pull)
        })
      }), (0, t.jsx)(ec.SectionRow, {
        label: "Twist",
        title: "How much the swirl also spins each body about its own centre",
        children: (0, t.jsx)(ed.ScrubInput, {
          value: n.twist,
          onChange: e => a({
            vortex: {
              twist: eZ(e, 0, 100)
            }
          }),
          label: "Vortex twist",
          min: 0,
          max: 100,
          step: 1,
          precision: 0,
          unit: "%",
          className: ec.VALUE_FIELD,
          formatValue: eX(i, e => e.vortex.twist)
        })
      })]
    });
  }
  function e$({
    f: e,
    fields: i,
    onPatch: a
  }) {
    let n = e.turbulence;
    return (0, t.jsxs)(t.Fragment, {
      children: [(0, t.jsx)(ec.SectionRow, {
        label: "Radius",
        children: (0, t.jsx)(ed.ScrubInput, {
          value: n.radius,
          onChange: e => a({
            turbulence: {
              radius: eZ(e, 1, 2e4)
            }
          }),
          label: "Turbulence radius",
          min: 1,
          max: 4e3,
          step: 5,
          precision: 0,
          unit: "px",
          className: ec.VALUE_FIELD,
          formatValue: eX(i, e => e.turbulence.radius)
        })
      }), (0, t.jsx)(ec.SectionRow, {
        label: "Falloff",
        children: (0, t.jsx)(ed.ScrubInput, {
          value: n.falloff,
          onChange: e => a({
            turbulence: {
              falloff: eZ(e, 0, 100)
            }
          }),
          label: "Turbulence falloff",
          min: 0,
          max: 100,
          step: 1,
          precision: 0,
          unit: "%",
          className: ec.VALUE_FIELD,
          formatValue: eX(i, e => e.turbulence.falloff)
        })
      }), (0, t.jsx)(ec.SectionRow, {
        label: "Scale",
        title: "Cell size of the noise: small is choppy, large is broad drifting",
        children: (0, t.jsx)(ed.ScrubInput, {
          value: n.scale,
          onChange: e => a({
            turbulence: {
              scale: eZ(e, 4, 2e4)
            }
          }),
          label: "Turbulence scale",
          min: 4,
          max: 4e3,
          step: 5,
          precision: 0,
          unit: "px",
          className: ec.VALUE_FIELD,
          formatValue: eX(i, e => e.turbulence.scale)
        })
      }), (0, t.jsx)(ec.SectionRow, {
        label: "Evolution",
        title: "How fast the pattern churns. 0 freezes it in place.",
        children: (0, t.jsx)(ed.ScrubInput, {
          value: n.evolution,
          onChange: e => a({
            turbulence: {
              evolution: eZ(e, 0, 20)
            }
          }),
          label: "Turbulence evolution",
          min: 0,
          max: 20,
          step: .05,
          precision: 2,
          className: ec.VALUE_FIELD,
          formatValue: eX(i, e => e.turbulence.evolution)
        })
      }), (0, t.jsx)(ec.SectionRow, {
        label: "Complexity",
        title: "Octaves of detail",
        children: (0, t.jsx)(ed.ScrubInput, {
          value: n.complexity,
          onChange: e => a({
            turbulence: {
              complexity: eZ(Math.round(e), 1, 4)
            }
          }),
          label: "Turbulence complexity",
          min: 1,
          max: 4,
          step: 1,
          precision: 0,
          integer: !0,
          className: ec.VALUE_FIELD,
          formatValue: eX(i, e => e.turbulence.complexity)
        })
      }), (0, t.jsx)(ec.SectionRow, {
        label: "Tumble",
        title: "How much the noise also spins bodies about their own centres",
        children: (0, t.jsx)(ed.ScrubInput, {
          value: n.tumble,
          onChange: e => a({
            turbulence: {
              tumble: eZ(e, 0, 100)
            }
          }),
          label: "Turbulence tumble",
          min: 0,
          max: 100,
          step: 1,
          precision: 0,
          unit: "%",
          className: ec.VALUE_FIELD,
          formatValue: eX(i, e => e.turbulence.tumble)
        })
      })]
    });
  }
  function eq({
    f: e,
    fields: i,
    onPatch: a
  }) {
    let n = e.magnet,
      l = i.every(e => e.magnet.polarity === n.polarity),
      r = i.every(e => e.magnet.falloff === n.falloff);
    return (0, t.jsxs)(t.Fragment, {
      children: [(0, t.jsx)(ec.SectionRow, {
        label: "Radius",
        children: (0, t.jsx)(ed.ScrubInput, {
          value: n.radius,
          onChange: e => a({
            magnet: {
              radius: eZ(e, 1, 2e4)
            }
          }),
          label: "Magnet radius",
          min: 1,
          max: 4e3,
          step: 5,
          precision: 0,
          unit: "px",
          className: ec.VALUE_FIELD,
          formatValue: eX(i, e => e.magnet.radius)
        })
      }), (0, t.jsx)(ec.SectionRow, {
        label: "Polarity",
        children: (0, t.jsx)(ep.ThemedSelect, {
          value: l ? n.polarity : "",
          buttonLabel: l ? void 0 : "—",
          options: eB,
          onChange: e => a({
            magnet: {
              polarity: e
            }
          }),
          ariaLabel: "Magnet polarity",
          className: "w-32"
        })
      }), (0, t.jsx)(ec.SectionRow, {
        label: "Falloff",
        title: "How the pull varies with distance. All three reach zero at the rim.",
        children: (0, t.jsx)(ep.ThemedSelect, {
          value: r ? n.falloff : "",
          buttonLabel: r ? void 0 : "—",
          options: eO,
          onChange: e => a({
            magnet: {
              falloff: e
            }
          }),
          ariaLabel: "Magnet falloff",
          className: "w-32"
        })
      }), (0, t.jsx)(ec.SectionRow, {
        label: "Core",
        title: "Inside this radius the pull stops growing, so nothing is launched from the centre",
        children: (0, t.jsx)(ed.ScrubInput, {
          value: n.core,
          onChange: e => a({
            magnet: {
              core: eZ(e, 1, 2e4)
            }
          }),
          label: "Magnet core",
          min: 1,
          max: 2e3,
          step: 1,
          precision: 0,
          unit: "px",
          className: ec.VALUE_FIELD,
          formatValue: eX(i, e => e.magnet.core)
        })
      }), (0, t.jsx)(ec.SectionRow, {
        label: "Capture",
        title: "Damping inside the core, so bodies settle onto the magnet instead of oscillating through it",
        children: (0, t.jsx)(ed.ScrubInput, {
          value: n.capture,
          onChange: e => a({
            magnet: {
              capture: eZ(e, 0, 100)
            }
          }),
          label: "Magnet capture",
          min: 0,
          max: 100,
          step: 1,
          precision: 0,
          unit: "%",
          className: ec.VALUE_FIELD,
          formatValue: eX(i, e => e.magnet.capture)
        })
      })]
    });
  }
  function eH({
    compId: e
  }) {
    let a = (0, p.useEditor)(e => e.project),
      n = (0, p.useEditor)(e => e.setRigidBodyWorld),
      [l, r] = (0, i.useState)({
        world: !0,
        walls: !0
      }),
      o = e => r(t => ({
        ...t,
        [e]: !t[e]
      })),
      s = (0, p.getCompById)(a, e);
    if (!s) return null;
    let c = (0, M.rigidBodyWorldOf)(s);
    return (0, t.jsxs)(t.Fragment, {
      children: [(0, t.jsxs)(ec.PropertySection, {
        title: "World",
        color: ec.FIXED_SECTION_COLOR,
        open: l.world,
        onToggle: () => o("world"),
        bodyClassName: ec.SECTION_BODY,
        children: [(0, t.jsx)(ec.SectionRow, {
          label: "Gravity",
          children: (0, t.jsx)(ed.ScrubInput, {
            value: c.gravity,
            onChange: t => n(e, {
              gravity: eZ(t, 0, 2e4)
            }),
            label: "Gravity strength",
            min: 0,
            max: 2e4,
            step: 10,
            precision: 0,
            className: ec.VALUE_FIELD
          })
        }), (0, t.jsx)(ec.SectionRow, {
          label: "Direction",
          title: "90° pulls straight down, 0° to the right",
          children: (0, t.jsx)(ed.ScrubInput, {
            value: c.gravityAngle,
            onChange: t => n(e, {
              gravityAngle: t
            }),
            label: "Gravity direction",
            min: -3600,
            max: 3600,
            step: 1,
            precision: 0,
            unit: "°",
            className: ec.VALUE_FIELD
          })
        }), (0, t.jsx)(ec.SectionRow, {
          label: "Air Resistance",
          children: (0, t.jsx)(ed.ScrubInput, {
            value: c.airResistance,
            onChange: t => n(e, {
              airResistance: eZ(t, 0, 100)
            }),
            label: "Air resistance",
            min: 0,
            max: 100,
            step: 1,
            precision: 0,
            unit: "%",
            className: ec.VALUE_FIELD
          })
        }), (0, t.jsx)(ec.SectionRow, {
          label: "Overlap Impulse",
          title: "Overlap separation push; 0 disables only the push.",
          children: (0, t.jsx)(ed.ScrubInput, {
            value: c.overlapImpulse,
            onChange: t => n(e, {
              overlapImpulse: eZ(t, 0, 500)
            }),
            label: "Overlap impulse strength",
            min: 0,
            max: 500,
            step: 1,
            precision: 0,
            unit: "%",
            className: ec.VALUE_FIELD
          })
        }), (0, t.jsx)(ec.SectionRow, {
          label: "Simulation Speed",
          title: "How fast the physics runs: 100% is normal, 50% half, 200% double, 0% frozen. The timeline is untouched — in/out points, keyframes and force-field animation all keep their authored timing. Faster speeds take proportionally more solving, because the run takes more steps rather than longer ones.",
          children: (0, t.jsx)(ed.ScrubInput, {
            value: c.simulationSpeed,
            onChange: t => n(e, {
              simulationSpeed: eZ(t, 0, 500)
            }),
            label: "Simulation speed",
            min: 0,
            max: 500,
            step: 1,
            precision: 0,
            unit: "%",
            className: ec.VALUE_FIELD
          })
        }), (0, t.jsx)(ec.SectionRow, {
          label: "Accuracy",
          title: "Higher accuracy steadies tall stacks and fast impacts, and simulates more slowly",
          children: (0, t.jsx)(ed.ScrubInput, {
            value: c.accuracy,
            onChange: t => n(e, {
              accuracy: eZ(Math.round(t), 1, 10)
            }),
            label: "Simulation accuracy",
            min: 1,
            max: 10,
            step: 1,
            precision: 0,
            integer: !0,
            className: ec.VALUE_FIELD
          })
        })]
      }), (0, t.jsx)(ec.PropertySection, {
        title: "Walls",
        color: ec.FIXED_SECTION_COLOR,
        open: l.walls,
        onToggle: () => o("walls"),
        bodyClassName: ec.SECTION_BODY,
        children: ["top", "bottom", "left", "right"].map(i => (0, t.jsx)(ec.SectionRow, {
          label: i[0].toUpperCase() + i.slice(1),
          title: "A disabled edge is not a wall at all — bodies leave the frame through it",
          children: (0, t.jsx)("button", {
            type: "button",
            role: "switch",
            "aria-checked": c.walls[i],
            "aria-label": `${i} wall`,
            onClick: () => n(e, {
              walls: {
                ...c.walls,
                [i]: !c.walls[i]
              }
            }),
            children: (0, t.jsx)(en.ToggleSwitch, {
              checked: c.walls[i]
            })
          })
        }, i))
      })]
    });
  }
  function eK({
    label: e,
    onClick: i,
    disabled: a,
    children: n
  }) {
    return (0, t.jsx)("button", {
      type: "button",
      onClick: i,
      disabled: a,
      className: "flex size-7 items-center justify-center rounded text-muted-foreground hover:bg-accent hover:text-accent-foreground disabled:opacity-40",
      "aria-label": e,
      title: e,
      children: n
    });
  }
  function eG({
    label: e,
    solid: i,
    dashed: a
  }) {
    return (0, t.jsxs)("span", {
      className: "flex items-center gap-1",
      children: [(0, t.jsx)("span", {
        className: (0, ea.cn)("inline-block size-2.5 rounded-[2px] border", i ? "border-foreground/90 bg-foreground/65" : "border-foreground/80", a && "border-dashed"),
        style: i ? void 0 : {
          backgroundImage: "repeating-linear-gradient(135deg, rgb(0 0 0 / 24%) 0 2px, rgb(255 255 255 / 24%) 2px 4px)"
        },
        "aria-hidden": !0
      }), e]
    });
  }
  function eQ({
    zoom: e,
    fitScale: i,
    onPick: a
  }) {
    return (0, t.jsx)(ep.ThemedSelect, {
      value: null === e ? "fit" : String(e),
      onChange: e => a("fit" === e ? null : Number(e)),
      options: [{
        value: "fit",
        label: `Fit (${Math.round(100 * i)}%)`
      }, ...eF.map(e => ({
        value: String(e),
        label: `${Math.round(100 * e)}%`
      })), ...(null === e || eF.includes(e) ? [] : [{
        value: String(e),
        label: `${Math.round(100 * e)}%`
      }])],
      ariaLabel: "Viewport zoom level",
      className: "w-28 font-mono",
      optionClassName: "font-mono"
    });
  }
  function eZ(e, t, i) {
    return Number.isFinite(e) ? Math.max(t, Math.min(i, e)) : t;
  }
  e.s(["RigidBodyWindow", 0, function () {
    let e = (0, p.useEditor)(e => e.rigidBodyWindowCompId);
    (0, y.useModalShortcutGuard)(null !== e, {
      ownsPlayback: !0
    }), (0, b.useShortcutsVersion)(), (0, i.useEffect)(() => {
      if (null !== e) return (0, v.beginPreviewCacheSuspension)();
    }, [e]);
    let r = (0, p.useEditor)(e => e.project),
      o = (0, p.useEditor)(e => e.workAreas),
      f = (0, p.useEditor)(e => e.rigidBodySelection),
      w = (0, p.useEditor)(e => e.setRigidBodySelection),
      S = (0, p.useEditor)(e => e.setRigidBody),
      j = (0, p.useEditor)(e => e.setRigidBodyField),
      F = (0, p.useEditor)(e => e.closeRigidBodyWindow),
      I = (0, p.useEditor)(e => e.bakeRigidBodySimulation),
      k = e ? (0, p.getCompById)(r, e) : void 0,
      E = k?.fps ?? 30,
      N = (0, i.useMemo)(() => k ? o[k.id] ?? {
        start: 0,
        end: k.duration
      } : {
        start: 0,
        end: 0
      }, [k, o]),
      P = (0, i.useMemo)(() => k ? (0, M.rigidBodyCandidates)(k) : [], [k]),
      R = (0, i.useMemo)(() => k ? new J({
        comp: k,
        project: r,
        workArea: N
      }) : null, [k, r, N]);
    (0, i.useEffect)(() => {
      null === e || k || F();
    }, [e, k, F]);
    let [C, L] = (0, i.useState)(0),
      [A, T] = (0, i.useState)(!1),
      [V, D] = (0, i.useState)(0),
      B = (0, i.useRef)(C);
    B.current = C;
    let O = R?.startFrame ?? 0,
      _ = R?.endFrame ?? 0,
      z = Math.max(O, Math.min(_, R?.cachedThrough ?? O)),
      Y = (0, i.useCallback)(e => Math.max(O, Math.min(z, Math.round(e))), [O, z]);
    (0, i.useEffect)(() => {
      T(!1), L(R?.startFrame ?? 0), D(e => e + 1);
    }, [R]), (0, i.useEffect)(() => {
      if (!A || !R) return;
      let e = 0,
        t = "u" > typeof performance ? performance.now() : 0,
        i = 1e3 / E,
        a = n => {
          if (n - t >= i) {
            t = n;
            let e = B.current + 1;
            if (e > R.endFrame) return void T(!1);
            R.simulateTo(e, 1 / 0), L(e), D(e => e + 1);
          }
          e = requestAnimationFrame(a);
        };
      return e = requestAnimationFrame(a), () => cancelAnimationFrame(e);
    }, [A, R, E]), (0, i.useEffect)(() => {
      L(e => Math.max(O, Math.min(z, e)));
    }, [O, z]);
    let X = (0, i.useCallback)(() => {
        R && (L(R.startFrame), T(!0));
      }, [R]),
      [U, W] = (0, i.useState)(null),
      $ = null !== U,
      q = (0, i.useRef)(!1),
      H = (0, i.useRef)(!1);
    H.current = $;
    let K = (0, i.useCallback)(() => {
        q.current = !0, F();
      }, [F]),
      G = (0, i.useCallback)((e, t) => {
        if (!t) return void w(e);
        let i = new Set(f);
        for (let t of e) i.has(t) ? i.delete(t) : i.add(t);
        w(P.filter(e => i.has(e.id)).map(e => e.id));
      }, [f, w, P]),
      Q = (0, i.useRef)(!1),
      Z = (0, i.useEffectEvent)(e => {
        if (e.defaultPrevented) return;
        let t = e.target;
        if (t?.tagName === "INPUT" || t?.tagName === "TEXTAREA" || t?.isContentEditable) return;
        let i = (0, b.matchesShortcutIgnoringShift)(e, "playback.frameForward"),
          a = (0, b.matchesShortcutIgnoringShift)(e, "playback.frameBack");
        if ((0, b.matchesShortcut)(e, "edit.redo") || (0, b.matchesShortcut)(e, "edit.undo")) {
          e.preventDefault(), e.stopPropagation(), A || H.current || ((0, b.matchesShortcut)(e, "edit.redo") ? p.useEditor.getState().redo() : p.useEditor.getState().undo());
          return;
        }
        if ("Escape" === e.key) e.preventDefault(), H.current ? q.current = !0 : A ? T(!1) : p.useEditor.getState().rigidBodySelection.length > 0 ? p.useEditor.getState().setRigidBodySelection([]) : F();else if ((0, b.matchesShortcut)(e, "playback.toggle")) e.preventDefault(), e.repeat || x.spacePan.resetPanned(), Q.current = !0, x.spacePan.setHeld(!0);else if (H.current) return void e.stopPropagation();else if (i || a) {
          e.preventDefault(), T(!1);
          let t = (e.shiftKey ? 10 : 1) * (i ? 1 : -1);
          L(e => Y(e + t));
        } else (0, b.matchesShortcut)(e, "playback.start") ? (e.preventDefault(), T(!1), L(O)) : (0, b.matchesShortcut)(e, "playback.end") ? (e.preventDefault(), T(!1), L(z)) : (e.ctrlKey || e.metaKey) && "a" === e.key.toLowerCase() && (e.preventDefault(), w(P.map(e => e.id)));
        e.stopPropagation();
      }),
      ee = (0, i.useEffectEvent)(e => {
        !(0, b.matchesShortcut)(e, "playback.toggle") || !Q.current || (e.preventDefault(), e.stopPropagation(), Q.current = !1, x.spacePan.setHeld(!1), x.spacePan.panned || H.current || (A ? T(!1) : X()));
      });
    (0, i.useEffect)(() => {
      if (null === e) return;
      let t = e => Z(e),
        i = e => ee(e),
        a = () => {
          Q.current = !1, x.spacePan.setHeld(!1);
        };
      return window.addEventListener("keydown", t, !0), window.addEventListener("keyup", i, !0), window.addEventListener("blur", a), () => {
        window.removeEventListener("keydown", t, !0), window.removeEventListener("keyup", i, !0), window.removeEventListener("blur", a), Q.current && (Q.current = !1, x.spacePan.setHeld(!1));
      };
    }, [e]);
    let [et, ei] = (0, i.useState)(null),
      [en, er] = (0, i.useState)(1),
      [ec, ed] = (0, i.useState)(0),
      [em, ep] = (0, i.useState)("body");
    (0, i.useEffect)(() => {
      if (!e) return;
      try {
        let t = sessionStorage.getItem("animoia:rigid-bodies-tab");
        sessionStorage.removeItem("animoia:rigid-bodies-tab"), ("body" === t || "world" === t) && ep(t);
      } catch {}
    }, [e]);
    let {
        sizes: ef,
        setSize: ey,
        reset: ex
      } = (0, g.useResizableSizes)("motion.rigidBodyPanelSizes.v3", eR, eC),
      eg = (0, i.useRef)(null),
      ev = (0, i.useCallback)((e, t) => {
        let i = eg.current?.clientHeight ?? 0;
        i <= 0 || ey("props", t - e / i);
      }, [ey]),
      ew = (0, i.useMemo)(() => {
        if (!R || !k) return [];
        let e = R.displayShapesAt(C),
          t = new Set(e.map(e => e.layerId)),
          i = [];
        for (let e of P) {
          if (t.has(e.id) || !f.includes(e.id)) continue;
          let a = R.previewShapeFor(e, C);
          a && i.push(a);
        }
        return [...e, ...i];
      }, [R, k, C, V, P, f]),
      eS = (0, i.useMemo)(() => R ? R.fieldsAt(C) : [], [R, C, V]);
    if (!e || !k) return null;
    let eM = P.filter(e => f.includes(e.id)),
      ej = R?.cachedFrames ?? 0,
      eF = R?.totalFrames ?? 0,
      eI = A || $,
      ek = Math.max(O - 1, Math.min(_, R?.cachedThrough ?? O - 1)),
      eE = [];
    ek >= O && eE.push({
      from: O,
      to: ek,
      ok: !0
    }), ek < _ && eE.push({
      from: Math.max(O, ek + 1),
      to: _,
      ok: !1
    });
    let eN = e => {
      let t = (e => {
        let t = new Map();
        for (let i = e.startFrame; i <= e.cachedThrough; i++) {
          let a = e.posesAt(i);
          if (a) for (let [e, n] of a) {
            let a = t.get(e) ?? [];
            a.push({
              frame: i,
              position: {
                ...n.position
              },
              rotation: n.rotation
            }), t.set(e, a);
          }
        }
        return [...t].map(([e, t]) => ({
          layerId: e,
          poses: t
        }));
      })(e);
      t.length > 0 && I(k.id, t);
    };
    return (0, t.jsx)("div", {
      className: "fixed inset-0 z-50 flex items-center justify-center bg-background/80 p-4 backdrop-blur-sm modal-appear",
      role: "dialog",
      "aria-modal": "true",
      "aria-label": `Rigid Body Simulation: ${k.name}`,
      children: (0, t.jsxs)("div", {
        className: "flex h-full max-h-[900px] w-full max-w-[1800px] flex-col overflow-hidden rounded-xl border border-border bg-card shadow-2xl",
        children: [(0, t.jsxs)("div", {
          "data-window-header": !0,
          className: "flex h-10 shrink-0 items-center justify-between border-b border-border/60 bg-panel-deep/80 pl-4 pr-2",
          children: [(0, t.jsxs)("div", {
            className: "flex items-center gap-2",
            children: [(0, t.jsx)(a.Boxes, {
              className: "size-3.5 text-primary",
              "aria-hidden": !0
            }), (0, t.jsx)("span", {
              className: "text-xs font-medium text-foreground",
              children: "Rigid Body Simulation"
            }), (0, t.jsx)("span", {
              className: "max-w-52 truncate text-xs text-muted-foreground",
              children: k.name
            })]
          }), (0, t.jsx)("button", {
            type: "button",
            onClick: K,
            className: "flex size-7 items-center justify-center rounded text-muted-foreground hover:bg-accent hover:text-accent-foreground",
            "aria-label": "Close rigid body window",
            children: (0, t.jsx)(m.X, {
              className: "size-4",
              "aria-hidden": !0
            })
          })]
        }), (0, t.jsxs)("main", {
          className: (0, ea.cn)("flex min-h-0 min-w-0 flex-1", eo.PANEL_GUTTER),
          children: [(0, t.jsxs)("div", {
            ref: eg,
            className: "flex min-h-0 shrink-0 flex-col",
            style: {
              width: ef.left
            },
            children: [(0, t.jsxs)("div", {
              className: (0, ea.cn)("flex min-h-0 flex-1 flex-col bg-panel", eo.PANEL_FRAME),
              children: [(0, t.jsxs)("div", {
                className: eh.STACK_HEADER_CLASS,
                children: [(0, t.jsxs)("span", {
                  className: "flex size-[18px] shrink-0 items-center justify-center",
                  title: "Visible — takes part in the simulation",
                  children: [(0, t.jsx)(l.Eye, {
                    className: "size-3",
                    "aria-hidden": !0
                  }), (0, t.jsx)("span", {
                    className: "sr-only",
                    children: "Visible"
                  })]
                }), (0, t.jsx)("span", {
                  className: "ml-0.5 mr-1 size-3 shrink-0",
                  "aria-hidden": !0
                }), (0, t.jsx)("span", {
                  className: "ml-0.5 mr-[5px] w-4 shrink-0",
                  "aria-hidden": !0
                }), (0, t.jsx)("span", {
                  className: "min-w-0 flex-1 truncate",
                  children: "Name"
                })]
              }), (0, t.jsx)(eL, {
                compId: k.id,
                layers: P,
                selection: f,
                onSelectionChange: w,
                switchesDisabled: eI
              })]
            }), (0, t.jsx)(eu.ResizeHandle, {
              orientation: "horizontal",
              value: ef.props,
              onResize: ev,
              onDoubleClick: ex,
              "aria-label": "Resize rigid body properties"
            }), (0, t.jsxs)("div", {
              className: (0, ea.cn)("flex shrink-0 flex-col bg-panel", eo.PANEL_FRAME),
              style: {
                height: `${100 * ef.props}%`
              },
              children: [(0, t.jsx)(es.PanelTabs, {
                tabs: eP,
                value: em,
                onChange: ep,
                ariaLabel: "Rigid body properties tabs",
                labelFor: e => {
                  let t, i;
                  return "body" === e.id ? (t = eM.some(M.canBeRigidBody), (i = eM.some(M.isForceFieldLayer)) && !t ? "Field" : i && t ? "Body + Field" : "Body") : null;
                }
              }), (0, t.jsx)("div", {
                className: (0, ea.cn)("editor-scroll min-h-0 flex-1 overflow-y-auto bg-panel", eI && "pointer-events-none opacity-60"),
                role: "tabpanel",
                "aria-disabled": eI,
                "data-scope-neutral": !0,
                children: "body" === em ? (0, t.jsx)(eT, {
                  layers: eM,
                  time: C / E,
                  onPatch: e => S(f, e),
                  onPatchField: e => j(f, e)
                }) : (0, t.jsx)(eH, {
                  compId: k.id
                })
              })]
            })]
          }), (0, t.jsx)(eu.ResizeHandle, {
            orientation: "vertical",
            value: ef.left,
            onResize: (e, t) => ey("left", t + e),
            onDoubleClick: ex,
            "aria-label": "Resize rigid body layer panel"
          }), (0, t.jsxs)("div", {
            className: (0, ea.cn)("flex min-h-0 min-w-0 flex-1 flex-col gap-2 bg-panel p-3", eo.PANEL_FRAME),
            children: [(0, t.jsx)("div", {
              className: "relative min-h-0 flex-1",
              children: (0, t.jsx)(eb, {
                comp: k,
                layers: P,
                shapes: ew,
                fields: eS,
                time: C / E,
                selectedIds: f,
                onSelect: G,
                onFitScale: er,
                zoom: et,
                onZoomChange: ei,
                recenterTick: ec
              })
            }), (0, t.jsxs)("div", {
              className: "flex h-9 shrink-0 items-center justify-center gap-3 rounded-md border border-border/60 bg-panel-deep/40 px-3",
              children: [(0, t.jsx)(eQ, {
                zoom: et,
                fitScale: en,
                onPick: e => {
                  ed(e => e + 1), ei(e);
                }
              }), (0, t.jsx)("div", {
                className: "h-4 w-px shrink-0 bg-border",
                "aria-hidden": !0
              }), (0, t.jsxs)("span", {
                className: "text-[10px] tabular-nums text-muted-foreground",
                children: [ej, "/", eF, " frames simulated"]
              }), (0, t.jsx)("div", {
                className: "h-4 w-px shrink-0 bg-border",
                "aria-hidden": !0
              }), (0, t.jsxs)("div", {
                className: "flex items-center gap-2.5 text-[10px] text-muted-foreground",
                children: [(0, t.jsx)(eG, {
                  label: "Active",
                  solid: !0
                }), (0, t.jsx)(eG, {
                  label: "Passive"
                }), (0, t.jsx)(eG, {
                  label: "Waiting",
                  solid: !0,
                  dashed: !0
                })]
              })]
            }), (0, t.jsx)(el.FrameScrubber, {
              frame: C,
              start: O,
              end: _,
              segments: eE,
              disabled: $,
              ariaLabel: "Simulation frame",
              ariaValueText: `Frame ${C}, simulated through ${z} of ${_}`,
              segmentTitle: "Green = simulated, red = not simulated yet (press Play to solve these frames)",
              onScrub: e => {
                T(!1), L(Y(e));
              }
            }), (0, t.jsxs)("div", {
              className: "flex shrink-0 flex-wrap items-center justify-between gap-3",
              children: [(0, t.jsxs)("div", {
                className: "flex h-9 items-center gap-1 rounded-md border border-border/60 bg-panel-deep/40 px-2",
                children: [(0, t.jsx)(eK, {
                  label: `First frame of the work area (${(0, b.shortcutLabel)("playback.start")})`,
                  disabled: eI,
                  onClick: () => {
                    T(!1), L(O);
                  },
                  children: (0, t.jsx)(n.ChevronFirst, {
                    className: "size-3.5",
                    "aria-hidden": !0
                  })
                }), (0, t.jsx)(eK, {
                  label: `Previous frame (${(0, b.shortcutLabel)("playback.frameBack")})`,
                  disabled: eI,
                  onClick: () => {
                    T(!1), L(Y(C - 1));
                  },
                  children: (0, t.jsx)(d.StepBack, {
                    className: "size-3.5",
                    "aria-hidden": !0
                  })
                }), (0, t.jsx)(eK, {
                  label: A ? `Pause (${(0, b.shortcutLabel)("playback.toggle")})` : `Simulate from the start (${(0, b.shortcutLabel)("playback.toggle")})`,
                  disabled: $,
                  onClick: () => A ? T(!1) : X(),
                  children: A ? (0, t.jsx)(s.Pause, {
                    className: "size-3.5",
                    "aria-hidden": !0
                  }) : (0, t.jsx)(c.Play, {
                    className: "size-3.5",
                    "aria-hidden": !0
                  })
                }), (0, t.jsx)(eK, {
                  label: C >= z && z < _ ? "Next frame — press Play to simulate further" : `Next frame (${(0, b.shortcutLabel)("playback.frameForward")})`,
                  disabled: eI || C >= z,
                  onClick: () => {
                    T(!1), L(Y(C + 1));
                  },
                  children: (0, t.jsx)(h.StepForward, {
                    className: "size-3.5",
                    "aria-hidden": !0
                  })
                }), (0, t.jsx)("div", {
                  className: "mx-1 h-4 w-px shrink-0 bg-border",
                  "aria-hidden": !0
                }), (0, t.jsxs)("span", {
                  className: "min-w-24 px-1 font-mono text-[11px] tabular-nums text-muted-foreground",
                  children: [C, (0, t.jsxs)("span", {
                    className: "text-muted-foreground/60",
                    children: [" / ", z, z < _ ? ` (${_})` : ""]
                  })]
                })]
              }), (0, t.jsx)("div", {
                className: "flex items-center gap-2",
                children: $ ? (0, t.jsx)(t.Fragment, {
                  children: (0, t.jsxs)("button", {
                    type: "button",
                    onClick: () => {
                      q.current = !0;
                    },
                    className: "flex h-8 items-center gap-1.5 rounded bg-destructive px-3 text-xs font-medium text-destructive-foreground transition-colors hover:bg-destructive/90",
                    title: "Stop baking (Esc)",
                    children: [(0, t.jsx)(u.Square, {
                      className: "size-3 fill-current",
                      "aria-hidden": !0
                    }), "Stop"]
                  })
                }) : (0, t.jsxs)(t.Fragment, {
                  children: [(0, t.jsx)("button", {
                    type: "button",
                    onClick: () => {
                      R && !$ && 0 !== R.cachedFrames && (T(!1), eN(R));
                    },
                    disabled: 0 === ej,
                    title: 0 === ej ? "Nothing is solved yet — press Play, or bake the full range" : `Bake the ${ej} frame${1 === ej ? "" : "s"} already solved into a new, trimmed duplicate of this composition, without simulating any further`,
                    className: "flex h-8 items-center rounded border border-border bg-panel px-3 text-xs font-medium text-foreground transition-colors hover:bg-panel-deep disabled:opacity-60",
                    children: "Bake Solved Frames"
                  }), (0, t.jsx)("button", {
                    type: "button",
                    onClick: () => {
                      if (!R || $) return;
                      T(!1), q.current = !1, W(R.cachedThrough);
                      let e = () => {
                        if (q.current) return void W(null);
                        let t = R.cachedThrough,
                          i = R.simulateTo(R.endFrame, 24);
                        (W(i), D(e => e + 1), i < R.endFrame && i > t) ? requestAnimationFrame(e) : (L(i), W(null), eN(R));
                      };
                      requestAnimationFrame(e);
                    },
                    disabled: 0 === eF,
                    title: "Simulate the whole work area, then bake it into a new, trimmed duplicate of this composition",
                    className: "flex h-8 items-center rounded bg-primary px-3 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/85 disabled:opacity-60",
                    children: "Bake Full Range"
                  })]
                })
              })]
            })]
          })]
        })]
      })
    });
  }], 19831);
}
