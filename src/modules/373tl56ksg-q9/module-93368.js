// Recovered factory; IDs 93368. Original names not inferred.
// Bundle: out/_next/static/chunks/373tl56ksg-q9.js
(e, t, r) => {
  var a = e.i(5815);
  e.e, t.exports = function () {
    "use strict";

    var e = function (e, t) {
      this.next = null, this.key = e, this.data = t, this.left = null, this.right = null;
    };
    function t(e, t) {
      return e > t ? 1 : e < t ? -1 : 0;
    }
    function r(t, r, a) {
      for (var i = new e(null, null), n = i, o = i;;) {
        var l = a(t, r.key);
        if (l < 0) {
          if (null === r.left) break;
          if (0 > a(t, r.left.key)) {
            var s = r.left;
            if (r.left = s.right, s.right = r, null === (r = s).left) break;
          }
          o.left = r, o = r, r = r.left;
        } else if (l > 0) {
          if (null === r.right) break;
          if (a(t, r.right.key) > 0) {
            var s = r.right;
            if (r.right = s.left, s.left = r, null === (r = s).right) break;
          }
          n.right = r, n = r, r = r.right;
        } else break;
      }
      return n.right = r.left, o.left = r.right, r.left = i.right, r.right = i.left, r;
    }
    function i(t, a, i, n) {
      var o = new e(t, a);
      if (null === i) return o.left = o.right = null, o;
      i = r(t, i, n);
      var l = n(t, i.key);
      return l < 0 ? (o.left = i.left, o.right = i, i.left = null) : l >= 0 && (o.right = i.right, o.left = i, i.right = null), o;
    }
    function n(e, t, a) {
      var i = null,
        n = null;
      if (t) {
        t = r(e, t, a);
        var o = a(t.key, e);
        0 === o ? (i = t.left, n = t.right) : o < 0 ? (n = t.right, t.right = null, i = t) : (i = t.left, t.left = null, n = t);
      }
      return {
        left: i,
        right: n
      };
    }
    var o = function () {
      function a(e) {
        void 0 === e && (e = t), this._root = null, this._size = 0, this._comparator = e;
      }
      return a.prototype.insert = function (e, t) {
        return this._size++, this._root = i(e, t, this._root, this._comparator);
      }, a.prototype.add = function (t, a) {
        var i = new e(t, a);
        null === this._root && (i.left = i.right = null, this._size++, this._root = i);
        var n = this._comparator,
          o = r(t, this._root, n),
          l = n(t, o.key);
        return 0 === l ? this._root = o : (l < 0 ? (i.left = o.left, i.right = o, o.left = null) : l > 0 && (i.right = o.right, i.left = o, o.right = null), this._size++, this._root = i), this._root;
      }, a.prototype.remove = function (e) {
        this._root = this._remove(e, this._root, this._comparator);
      }, a.prototype._remove = function (e, t, a) {
        var i;
        return null === t ? null : (t = r(e, t, a), 0 === a(e, t.key)) ? (null === t.left ? i = t.right : (i = r(e, t.left, a)).right = t.right, this._size--, i) : t;
      }, a.prototype.pop = function () {
        var e = this._root;
        if (e) {
          for (; e.left;) e = e.left;
          return this._root = r(e.key, this._root, this._comparator), this._root = this._remove(e.key, this._root, this._comparator), {
            key: e.key,
            data: e.data
          };
        }
        return null;
      }, a.prototype.findStatic = function (e) {
        for (var t = this._root, r = this._comparator; t;) {
          var a = r(e, t.key);
          if (0 === a) return t;
          t = a < 0 ? t.left : t.right;
        }
        return null;
      }, a.prototype.find = function (e) {
        return this._root && (this._root = r(e, this._root, this._comparator), 0 !== this._comparator(e, this._root.key)) ? null : this._root;
      }, a.prototype.contains = function (e) {
        for (var t = this._root, r = this._comparator; t;) {
          var a = r(e, t.key);
          if (0 === a) return !0;
          t = a < 0 ? t.left : t.right;
        }
        return !1;
      }, a.prototype.forEach = function (e, t) {
        for (var r = this._root, a = [], i = !1; !i;) null !== r ? (a.push(r), r = r.left) : 0 !== a.length ? (r = a.pop(), e.call(t, r), r = r.right) : i = !0;
        return this;
      }, a.prototype.range = function (e, t, r, a) {
        for (var i = [], n = this._comparator, o = this._root; 0 !== i.length || o;) if (o) i.push(o), o = o.left;else {
          if (n((o = i.pop()).key, t) > 0) break;
          if (n(o.key, e) >= 0 && r.call(a, o)) return this;
          o = o.right;
        }
        return this;
      }, a.prototype.keys = function () {
        var e = [];
        return this.forEach(function (t) {
          var r = t.key;
          return e.push(r);
        }), e;
      }, a.prototype.values = function () {
        var e = [];
        return this.forEach(function (t) {
          var r = t.data;
          return e.push(r);
        }), e;
      }, a.prototype.min = function () {
        return this._root ? this.minNode(this._root).key : null;
      }, a.prototype.max = function () {
        return this._root ? this.maxNode(this._root).key : null;
      }, a.prototype.minNode = function (e) {
        if (void 0 === e && (e = this._root), e) for (; e.left;) e = e.left;
        return e;
      }, a.prototype.maxNode = function (e) {
        if (void 0 === e && (e = this._root), e) for (; e.right;) e = e.right;
        return e;
      }, a.prototype.at = function (e) {
        for (var t = this._root, r = !1, a = 0, i = []; !r;) if (t) i.push(t), t = t.left;else if (i.length > 0) {
          if (t = i.pop(), a === e) return t;
          a++, t = t.right;
        } else r = !0;
        return null;
      }, a.prototype.next = function (e) {
        var t = this._root,
          r = null;
        if (e.right) {
          for (r = e.right; r.left;) r = r.left;
          return r;
        }
        for (var a = this._comparator; t;) {
          var i = a(e.key, t.key);
          if (0 === i) break;
          i < 0 ? (r = t, t = t.left) : t = t.right;
        }
        return r;
      }, a.prototype.prev = function (e) {
        var t = this._root,
          r = null;
        if (null !== e.left) {
          for (r = e.left; r.right;) r = r.right;
          return r;
        }
        for (var a = this._comparator; t;) {
          var i = a(e.key, t.key);
          if (0 === i) break;
          i < 0 ? t = t.left : (r = t, t = t.right);
        }
        return r;
      }, a.prototype.clear = function () {
        return this._root = null, this._size = 0, this;
      }, a.prototype.toList = function () {
        return function (t) {
          for (var r = t, a = [], i = !1, n = new e(null, null), o = n; !i;) r ? (a.push(r), r = r.left) : a.length > 0 ? r = (r = o = o.next = a.pop()).right : i = !0;
          return o.next = null, n.next;
        }(this._root);
      }, a.prototype.load = function (t, r, a) {
        void 0 === r && (r = []), void 0 === a && (a = !1);
        var i = t.length,
          n = this._comparator;
        if (a && function e(t, r, a, i, n) {
          if (!(a >= i)) {
            for (var o = t[a + i >> 1], l = a - 1, s = i + 1;;) {
              do l++; while (0 > n(t[l], o));
              do s--; while (n(t[s], o) > 0);
              if (l >= s) break;
              var p = t[l];
              t[l] = t[s], t[s] = p, p = r[l], r[l] = r[s], r[s] = p;
            }
            e(t, r, a, s, n), e(t, r, s + 1, i, n);
          }
        }(t, r, 0, i - 1, n), null === this._root) this._root = function t(r, a, i, n) {
          var o = n - i;
          if (o > 0) {
            var l = i + Math.floor(o / 2),
              s = new e(r[l], a[l]);
            return s.left = t(r, a, i, l), s.right = t(r, a, l + 1, n), s;
          }
          return null;
        }(t, r, 0, i), this._size = i;else {
          var o = function (t, r, a) {
            for (var i = new e(null, null), n = i, o = t, l = r; null !== o && null !== l;) 0 > a(o.key, l.key) ? (n.next = o, o = o.next) : (n.next = l, l = l.next), n = n.next;
            return null !== o ? n.next = o : null !== l && (n.next = l), i.next;
          }(this.toList(), function (t, r) {
            for (var a = new e(null, null), i = a, n = 0; n < t.length; n++) i = i.next = new e(t[n], r[n]);
            return i.next = null, a.next;
          }(t, r), n);
          i = this._size + i, this._root = function e(t, r, a) {
            var i = a - r;
            if (i > 0) {
              var n = r + Math.floor(i / 2),
                o = e(t, r, n),
                l = t.head;
              return l.left = o, t.head = t.head.next, l.right = e(t, n + 1, a), l;
            }
            return null;
          }({
            head: o
          }, 0, i);
        }
        return this;
      }, a.prototype.isEmpty = function () {
        return null === this._root;
      }, Object.defineProperty(a.prototype, "size", {
        get: function () {
          return this._size;
        },
        enumerable: !0,
        configurable: !0
      }), Object.defineProperty(a.prototype, "root", {
        get: function () {
          return this._root;
        },
        enumerable: !0,
        configurable: !0
      }), a.prototype.toString = function (e) {
        void 0 === e && (e = function (e) {
          return String(e.key);
        });
        var t = [];
        return !function e(t, r, a, i, n) {
          if (t) {
            i("" + r + (a ? "└── " : "├── ") + n(t) + "\n");
            var o = r + (a ? "    " : "│   ");
            t.left && e(t.left, o, !1, i, n), t.right && e(t.right, o, !0, i, n);
          }
        }(this._root, "", !0, function (e) {
          return t.push(e);
        }, e), t.join("");
      }, a.prototype.update = function (e, t, a) {
        var o,
          l,
          s = this._comparator,
          p = n(e, this._root, s),
          u = p.left,
          c = p.right;
        0 > s(e, t) ? c = i(t, a, c, s) : u = i(t, a, u, s), this._root = (o = u, null === (l = c) ? o : (null === o || ((l = r(o.key, l, s)).left = o), l));
      }, a.prototype.split = function (e) {
        return n(e, this._root, this._comparator);
      }, a.prototype[Symbol.iterator] = function () {
        var e, t, r;
        return function (e, t) {
          var r,
            a,
            i,
            n,
            o = {
              label: 0,
              sent: function () {
                if (1 & i[0]) throw i[1];
                return i[1];
              },
              trys: [],
              ops: []
            };
          return n = {
            next: l(0),
            throw: l(1),
            return: l(2)
          }, "function" == typeof Symbol && (n[Symbol.iterator] = function () {
            return this;
          }), n;
          function l(n) {
            return function (l) {
              var s = [n, l];
              if (r) throw TypeError("Generator is already executing.");
              for (; o;) try {
                if (r = 1, a && (i = 2 & s[0] ? a.return : s[0] ? a.throw || ((i = a.return) && i.call(a), 0) : a.next) && !(i = i.call(a, s[1])).done) return i;
                switch (a = 0, i && (s = [2 & s[0], i.value]), s[0]) {
                  case 0:
                  case 1:
                    i = s;
                    break;
                  case 4:
                    return o.label++, {
                      value: s[1],
                      done: !1
                    };
                  case 5:
                    o.label++, a = s[1], s = [0];
                    continue;
                  case 7:
                    s = o.ops.pop(), o.trys.pop();
                    continue;
                  default:
                    if (!(i = (i = o.trys).length > 0 && i[i.length - 1]) && (6 === s[0] || 2 === s[0])) {
                      o = 0;
                      continue;
                    }
                    if (3 === s[0] && (!i || s[1] > i[0] && s[1] < i[3])) {
                      o.label = s[1];
                      break;
                    }
                    if (6 === s[0] && o.label < i[1]) {
                      o.label = i[1], i = s;
                      break;
                    }
                    if (i && o.label < i[2]) {
                      o.label = i[2], o.ops.push(s);
                      break;
                    }
                    i[2] && o.ops.pop(), o.trys.pop();
                    continue;
                }
                s = t.call(e, o);
              } catch (e) {
                s = [6, e], a = 0;
              } finally {
                r = i = 0;
              }
              if (5 & s[0]) throw s[1];
              return {
                value: s[0] ? s[1] : void 0,
                done: !0
              };
            };
          }
        }(this, function (a) {
          switch (a.label) {
            case 0:
              e = this._root, t = [], r = !1, a.label = 1;
            case 1:
              if (r) return [3, 6];
              if (null === e) return [3, 2];
              return t.push(e), e = e.left, [3, 5];
            case 2:
              if (0 === t.length) return [3, 4];
              return [4, e = t.pop()];
            case 3:
              return a.sent(), e = e.right, [3, 5];
            case 4:
              r = !0, a.label = 5;
            case 5:
              return [3, 1];
            case 6:
              return [2];
          }
        });
      }, a;
    }();
    let l = (e, t) => e.ll.x <= t.x && t.x <= e.ur.x && e.ll.y <= t.y && t.y <= e.ur.y,
      s = (e, t) => {
        if (t.ur.x < e.ll.x || e.ur.x < t.ll.x || t.ur.y < e.ll.y || e.ur.y < t.ll.y) return null;
        let r = e.ll.x < t.ll.x ? t.ll.x : e.ll.x,
          a = e.ur.x < t.ur.x ? e.ur.x : t.ur.x;
        return {
          ll: {
            x: r,
            y: e.ll.y < t.ll.y ? t.ll.y : e.ll.y
          },
          ur: {
            x: a,
            y: e.ur.y < t.ur.y ? e.ur.y : t.ur.y
          }
        };
      },
      p = Number.EPSILON;
    void 0 === p && (p = 2220446049250313e-31);
    let u = p * p,
      c = (e, t) => {
        if (-p < e && e < p && -p < t && t < p) return 0;
        let r = e - t;
        return r * r < u * e * t ? 0 : e < t ? -1 : 1;
      };
    class d {
      constructor() {
        this.tree = new o(), this.round(0);
      }
      round(e) {
        let t = this.tree.add(e),
          r = this.tree.prev(t);
        if (null !== r && 0 === c(t.key, r.key)) return this.tree.remove(e), r.key;
        let a = this.tree.next(t);
        return null !== a && 0 === c(t.key, a.key) ? (this.tree.remove(e), a.key) : e;
      }
    }
    let f = new class {
        constructor() {
          this.reset();
        }
        reset() {
          this.xRounder = new d(), this.yRounder = new d();
        }
        round(e, t) {
          return {
            x: this.xRounder.round(e),
            y: this.yRounder.round(t)
          };
        }
      }(),
      m = (3 + 8881784197001252e-31) * 11102230246251565e-32;
    function h(e, t, r, a, i) {
      let n,
        o,
        l,
        s,
        p = t[0],
        u = a[0],
        c = 0,
        d = 0;
      u > p == u > -p ? (n = p, p = t[++c]) : (n = u, u = a[++d]);
      let f = 0;
      if (c < e && d < r) for (u > p == u > -p ? (o = p + n, l = n - (o - p), p = t[++c]) : (o = u + n, l = n - (o - u), u = a[++d]), n = o, 0 !== l && (i[f++] = l); c < e && d < r;) u > p == u > -p ? (s = (o = n + p) - n, l = n - (o - s) + (p - s), p = t[++c]) : (s = (o = n + u) - n, l = n - (o - s) + (u - s), u = a[++d]), n = o, 0 !== l && (i[f++] = l);
      for (; c < e;) s = (o = n + p) - n, l = n - (o - s) + (p - s), p = t[++c], n = o, 0 !== l && (i[f++] = l);
      for (; d < r;) s = (o = n + u) - n, l = n - (o - s) + (u - s), u = a[++d], n = o, 0 !== l && (i[f++] = l);
      return (0 !== n || 0 === f) && (i[f++] = n), f;
    }
    function y(e) {
      return new Float64Array(e);
    }
    let g = (3 + 17763568394002505e-31) * 11102230246251565e-32,
      x = (2 + 13322676295501878e-31) * 11102230246251565e-32,
      v = (9 + 7105427357601002e-30) * 11102230246251565e-32 * 11102230246251565e-32,
      b = y(4),
      S = y(8),
      P = y(12),
      M = y(16),
      A = y(4),
      w = (e, t) => e.x * t.y - e.y * t.x,
      _ = (e, t) => e.x * t.x + e.y * t.y,
      C = (e, t, r) => {
        var a, i, n, o, l, s;
        let p,
          u,
          c,
          d,
          f = (a = e.x, i = e.y, n = t.x, o = t.y, l = r.x, p = (i - (s = r.y)) * (n - l), c = p - (u = (a - l) * (o - s)), Math.abs(c) >= g * (d = Math.abs(p + u)) ? c : -function (e, t, r, a, i, n, o) {
            let l,
              s,
              p,
              u,
              c,
              d,
              f,
              y,
              g,
              w,
              _,
              C,
              k,
              R,
              I,
              T,
              L,
              E,
              O = e - i,
              U = r - i,
              z = t - n,
              N = a - n;
            R = O * N, f = (d = 0x8000001 * O) - (d - O), y = O - f, g = (d = 0x8000001 * N) - (d - N), I = y * (w = N - g) - (R - f * g - y * g - f * w), T = z * U, f = (d = 0x8000001 * z) - (d - z), y = z - f, g = (d = 0x8000001 * U) - (d - U), _ = I - (L = y * (w = U - g) - (T - f * g - y * g - f * w)), c = I - _, b[0] = I - (_ + c) + (c - L), c = (C = R + _) - R, _ = (k = R - (C - c) + (_ - c)) - T, c = k - _, b[1] = k - (_ + c) + (c - T), c = (E = C + _) - C, b[2] = C - (E - c) + (_ - c), b[3] = E;
            let B = function (e) {
                let t = e[0];
                for (let r = 1; r < 4; r++) t += e[r];
                return t;
              }(b),
              F = x * o;
            if (B >= F || -B >= F || (c = e - O, l = e - (O + c) + (c - i), c = r - U, p = r - (U + c) + (c - i), c = t - z, s = t - (z + c) + (c - n), c = a - N, u = a - (N + c) + (c - n), 0 === l && 0 === s && 0 === p && 0 === u) || (F = v * o + m * Math.abs(B), (B += O * u + N * l - (z * p + U * s)) >= F || -B >= F)) return B;
            R = l * N, f = (d = 0x8000001 * l) - (d - l), y = l - f, g = (d = 0x8000001 * N) - (d - N), I = y * (w = N - g) - (R - f * g - y * g - f * w), T = s * U, f = (d = 0x8000001 * s) - (d - s), y = s - f, g = (d = 0x8000001 * U) - (d - U), _ = I - (L = y * (w = U - g) - (T - f * g - y * g - f * w)), c = I - _, A[0] = I - (_ + c) + (c - L), c = (C = R + _) - R, _ = (k = R - (C - c) + (_ - c)) - T, c = k - _, A[1] = k - (_ + c) + (c - T), c = (E = C + _) - C, A[2] = C - (E - c) + (_ - c), A[3] = E;
            let D = h(4, b, 4, A, S);
            R = O * u, f = (d = 0x8000001 * O) - (d - O), y = O - f, g = (d = 0x8000001 * u) - (d - u), I = y * (w = u - g) - (R - f * g - y * g - f * w), T = z * p, f = (d = 0x8000001 * z) - (d - z), y = z - f, g = (d = 0x8000001 * p) - (d - p), _ = I - (L = y * (w = p - g) - (T - f * g - y * g - f * w)), c = I - _, A[0] = I - (_ + c) + (c - L), c = (C = R + _) - R, _ = (k = R - (C - c) + (_ - c)) - T, c = k - _, A[1] = k - (_ + c) + (c - T), c = (E = C + _) - C, A[2] = C - (E - c) + (_ - c), A[3] = E;
            let j = h(D, S, 4, A, P);
            R = l * u, f = (d = 0x8000001 * l) - (d - l), y = l - f, g = (d = 0x8000001 * u) - (d - u), I = y * (w = u - g) - (R - f * g - y * g - f * w), T = s * p, f = (d = 0x8000001 * s) - (d - s), y = s - f, g = (d = 0x8000001 * p) - (d - p), _ = I - (L = y * (w = p - g) - (T - f * g - y * g - f * w)), c = I - _, A[0] = I - (_ + c) + (c - L), c = (C = R + _) - R, _ = (k = R - (C - c) + (_ - c)) - T, c = k - _, A[1] = k - (_ + c) + (c - T), c = (E = C + _) - C, A[2] = C - (E - c) + (_ - c), A[3] = E;
            let X = h(j, P, 4, A, M);
            return M[X - 1];
          }(a, i, n, o, l, s, d));
        return f > 0 ? -1 : +(f < 0);
      },
      k = e => Math.sqrt(_(e, e)),
      R = (e, t, r) => 0 === t.y ? null : {
        x: e.x + t.x / t.y * (r - e.y),
        y: r
      },
      I = (e, t, r) => 0 === t.x ? null : {
        x: r,
        y: e.y + t.y / t.x * (r - e.x)
      };
    class T {
      static compare(e, t) {
        let r = T.comparePoints(e.point, t.point);
        return 0 !== r ? r : (e.point !== t.point && e.link(t), e.isLeft !== t.isLeft) ? e.isLeft ? 1 : -1 : E.compare(e.segment, t.segment);
      }
      static comparePoints(e, t) {
        return e.x < t.x ? -1 : e.x > t.x ? 1 : e.y < t.y ? -1 : +(e.y > t.y);
      }
      constructor(e, t) {
        void 0 === e.events ? e.events = [this] : e.events.push(this), this.point = e, this.isLeft = t;
      }
      link(e) {
        if (e.point === this.point) throw Error("Tried to link already linked events");
        let t = e.point.events;
        for (let e = 0, r = t.length; e < r; e++) {
          let r = t[e];
          this.point.events.push(r), r.point = this.point;
        }
        this.checkForConsuming();
      }
      checkForConsuming() {
        let e = this.point.events.length;
        for (let t = 0; t < e; t++) {
          let r = this.point.events[t];
          if (void 0 === r.segment.consumedBy) for (let a = t + 1; a < e; a++) {
            let e = this.point.events[a];
            void 0 === e.consumedBy && r.otherSE.point.events === e.otherSE.point.events && r.segment.consume(e.segment);
          }
        }
      }
      getAvailableLinkedEvents() {
        let e = [];
        for (let t = 0, r = this.point.events.length; t < r; t++) {
          let r = this.point.events[t];
          r !== this && !r.segment.ringOut && r.segment.isInResult() && e.push(r);
        }
        return e;
      }
      getLeftmostComparator(e) {
        let t = new Map(),
          r = r => {
            var a, i, n, o, l, s;
            let p,
              u,
              c,
              d,
              f = r.otherSE;
            t.set(r, {
              sine: (a = this.point, i = e.point, n = f.point, p = {
                x: i.x - a.x,
                y: i.y - a.y
              }, w(u = {
                x: n.x - a.x,
                y: n.y - a.y
              }, p) / k(u) / k(p)),
              cosine: (o = this.point, l = e.point, s = f.point, c = {
                x: l.x - o.x,
                y: l.y - o.y
              }, _(d = {
                x: s.x - o.x,
                y: s.y - o.y
              }, c) / k(d) / k(c))
            });
          };
        return (e, a) => {
          t.has(e) || r(e), t.has(a) || r(a);
          let {
              sine: i,
              cosine: n
            } = t.get(e),
            {
              sine: o,
              cosine: l
            } = t.get(a);
          return i >= 0 && o >= 0 ? n < l ? 1 : n > l ? -1 : 0 : i < 0 && o < 0 ? n < l ? -1 : +(n > l) : o < i ? -1 : +(o > i);
        };
      }
    }
    let L = 0;
    class E {
      static compare(e, t) {
        let r = e.leftSE.point.x,
          a = t.leftSE.point.x,
          i = e.rightSE.point.x,
          n = t.rightSE.point.x;
        if (n < r) return 1;
        if (i < a) return -1;
        let o = e.leftSE.point.y,
          l = t.leftSE.point.y,
          s = e.rightSE.point.y,
          p = t.rightSE.point.y;
        if (r < a) {
          if (l < o && l < s) return 1;
          if (l > o && l > s) return -1;
          let r = e.comparePoint(t.leftSE.point);
          if (r < 0) return 1;
          if (r > 0) return -1;
          let a = t.comparePoint(e.rightSE.point);
          return 0 !== a ? a : -1;
        }
        if (r > a) {
          if (o < l && o < p) return -1;
          if (o > l && o > p) return 1;
          let r = t.comparePoint(e.leftSE.point);
          if (0 !== r) return r;
          let a = e.comparePoint(t.rightSE.point);
          return a < 0 ? 1 : a > 0 ? -1 : 1;
        }
        if (o < l) return -1;
        if (o > l) return 1;
        if (i < n) {
          let r = t.comparePoint(e.rightSE.point);
          if (0 !== r) return r;
        }
        if (i > n) {
          let r = e.comparePoint(t.rightSE.point);
          if (r < 0) return 1;
          if (r > 0) return -1;
        }
        if (i !== n) {
          let e = s - o,
            t = i - r,
            u = p - l,
            c = n - a;
          if (e > t && u < c) return 1;
          if (e < t && u > c) return -1;
        }
        return i > n ? 1 : i < n || s < p ? -1 : s > p ? 1 : e.id < t.id ? -1 : +(e.id > t.id);
      }
      constructor(e, t, r, a) {
        this.id = ++L, this.leftSE = e, e.segment = this, e.otherSE = t, this.rightSE = t, t.segment = this, t.otherSE = e, this.rings = r, this.windings = a;
      }
      static fromRing(e, t, r) {
        let a,
          i,
          n,
          o = T.comparePoints(e, t);
        if (o < 0) a = e, i = t, n = 1;else if (o > 0) a = t, i = e, n = -1;else throw Error(`Tried to create degenerate segment at [${e.x}, ${e.y}]`);
        return new E(new T(a, !0), new T(i, !1), [r], [n]);
      }
      replaceRightSE(e) {
        this.rightSE = e, this.rightSE.segment = this, this.rightSE.otherSE = this.leftSE, this.leftSE.otherSE = this.rightSE;
      }
      bbox() {
        let e = this.leftSE.point.y,
          t = this.rightSE.point.y;
        return {
          ll: {
            x: this.leftSE.point.x,
            y: e < t ? e : t
          },
          ur: {
            x: this.rightSE.point.x,
            y: e > t ? e : t
          }
        };
      }
      vector() {
        return {
          x: this.rightSE.point.x - this.leftSE.point.x,
          y: this.rightSE.point.y - this.leftSE.point.y
        };
      }
      isAnEndpoint(e) {
        return e.x === this.leftSE.point.x && e.y === this.leftSE.point.y || e.x === this.rightSE.point.x && e.y === this.rightSE.point.y;
      }
      comparePoint(e) {
        if (this.isAnEndpoint(e)) return 0;
        let t = this.leftSE.point,
          r = this.rightSE.point,
          a = this.vector();
        if (t.x === r.x) return e.x === t.x ? 0 : e.x < t.x ? 1 : -1;
        let i = (e.y - t.y) / a.y,
          n = t.x + i * a.x;
        if (e.x === n) return 0;
        let o = (e.x - t.x) / a.x,
          l = t.y + o * a.y;
        return e.y === l ? 0 : e.y < l ? -1 : 1;
      }
      getIntersection(e) {
        let t = this.bbox(),
          r = e.bbox(),
          a = s(t, r);
        if (null === a) return null;
        let i = this.leftSE.point,
          n = this.rightSE.point,
          o = e.leftSE.point,
          p = e.rightSE.point,
          u = l(t, o) && 0 === this.comparePoint(o),
          c = l(r, i) && 0 === e.comparePoint(i),
          d = l(t, p) && 0 === this.comparePoint(p),
          m = l(r, n) && 0 === e.comparePoint(n);
        if (c && u) return m && !d ? n : !m && d ? p : null;
        if (c) return d && i.x === p.x && i.y === p.y ? null : i;
        if (u) return m && n.x === o.x && n.y === o.y ? null : o;
        if (m && d) return null;
        if (m) return n;
        if (d) return p;
        let h = ((e, t, r, a) => {
          if (0 === t.x) return I(r, a, e.x);
          if (0 === a.x) return I(e, t, r.x);
          if (0 === t.y) return R(r, a, e.y);
          if (0 === a.y) return R(e, t, r.y);
          let i = w(t, a);
          if (0 == i) return null;
          let n = {
              x: r.x - e.x,
              y: r.y - e.y
            },
            o = w(n, t) / i,
            l = w(n, a) / i;
          return {
            x: (e.x + l * t.x + (r.x + o * a.x)) / 2,
            y: (e.y + l * t.y + (r.y + o * a.y)) / 2
          };
        })(i, this.vector(), o, e.vector());
        return null !== h && l(a, h) ? f.round(h.x, h.y) : null;
      }
      split(e) {
        let t = [],
          r = void 0 !== e.events,
          a = new T(e, !0),
          i = new T(e, !1),
          n = this.rightSE;
        this.replaceRightSE(i), t.push(i), t.push(a);
        let o = new E(a, n, this.rings.slice(), this.windings.slice());
        return T.comparePoints(o.leftSE.point, o.rightSE.point) > 0 && o.swapEvents(), T.comparePoints(this.leftSE.point, this.rightSE.point) > 0 && this.swapEvents(), r && (a.checkForConsuming(), i.checkForConsuming()), t;
      }
      swapEvents() {
        let e = this.rightSE;
        this.rightSE = this.leftSE, this.leftSE = e, this.leftSE.isLeft = !0, this.rightSE.isLeft = !1;
        for (let e = 0, t = this.windings.length; e < t; e++) this.windings[e] *= -1;
      }
      consume(e) {
        let t = this,
          r = e;
        for (; t.consumedBy;) t = t.consumedBy;
        for (; r.consumedBy;) r = r.consumedBy;
        let a = E.compare(t, r);
        if (0 !== a) {
          if (a > 0) {
            let e = t;
            t = r, r = e;
          }
          if (t.prev === r) {
            let e = t;
            t = r, r = e;
          }
          for (let e = 0, a = r.rings.length; e < a; e++) {
            let a = r.rings[e],
              i = r.windings[e],
              n = t.rings.indexOf(a);
            -1 === n ? (t.rings.push(a), t.windings.push(i)) : t.windings[n] += i;
          }
          r.rings = null, r.windings = null, r.consumedBy = t, r.leftSE.consumedBy = t.leftSE, r.rightSE.consumedBy = t.rightSE;
        }
      }
      prevInResult() {
        return void 0 !== this._prevInResult || (this.prev ? this.prev.isInResult() ? this._prevInResult = this.prev : this._prevInResult = this.prev.prevInResult() : this._prevInResult = null), this._prevInResult;
      }
      beforeState() {
        if (void 0 !== this._beforeState) return this._beforeState;
        if (this.prev) {
          let e = this.prev.consumedBy || this.prev;
          this._beforeState = e.afterState();
        } else this._beforeState = {
          rings: [],
          windings: [],
          multiPolys: []
        };
        return this._beforeState;
      }
      afterState() {
        if (void 0 !== this._afterState) return this._afterState;
        let e = this.beforeState();
        this._afterState = {
          rings: e.rings.slice(0),
          windings: e.windings.slice(0),
          multiPolys: []
        };
        let t = this._afterState.rings,
          r = this._afterState.windings,
          a = this._afterState.multiPolys;
        for (let e = 0, a = this.rings.length; e < a; e++) {
          let a = this.rings[e],
            i = this.windings[e],
            n = t.indexOf(a);
          -1 === n ? (t.push(a), r.push(i)) : r[n] += i;
        }
        let i = [],
          n = [];
        for (let e = 0, a = t.length; e < a; e++) {
          if (0 === r[e]) continue;
          let a = t[e],
            o = a.poly;
          if (-1 === n.indexOf(o)) if (a.isExterior) i.push(o);else {
            -1 === n.indexOf(o) && n.push(o);
            let e = i.indexOf(a.poly);
            -1 !== e && i.splice(e, 1);
          }
        }
        for (let e = 0, t = i.length; e < t; e++) {
          let t = i[e].multiPoly;
          -1 === a.indexOf(t) && a.push(t);
        }
        return this._afterState;
      }
      isInResult() {
        if (this.consumedBy) return !1;
        if (void 0 !== this._isInResult) return this._isInResult;
        let e = this.beforeState().multiPolys,
          t = this.afterState().multiPolys;
        switch (W.type) {
          case "union":
            {
              let r = 0 === e.length,
                a = 0 === t.length;
              this._isInResult = r !== a;
              break;
            }
          case "intersection":
            {
              let r, a;
              e.length < t.length ? (r = e.length, a = t.length) : (r = t.length, a = e.length), this._isInResult = a === W.numMultiPolys && r < a;
              break;
            }
          case "xor":
            {
              let r = Math.abs(e.length - t.length);
              this._isInResult = r % 2 == 1;
              break;
            }
          case "difference":
            {
              let r = e => 1 === e.length && e[0].isSubject;
              this._isInResult = r(e) !== r(t);
              break;
            }
          default:
            throw Error(`Unrecognized operation type found ${W.type}`);
        }
        return this._isInResult;
      }
    }
    class O {
      constructor(e, t, r) {
        if (!Array.isArray(e) || 0 === e.length || (this.poly = t, this.isExterior = r, this.segments = [], "number" != typeof e[0][0] || "number" != typeof e[0][1])) throw Error("Input geometry is not a valid Polygon or MultiPolygon");
        const a = f.round(e[0][0], e[0][1]);
        this.bbox = {
          ll: {
            x: a.x,
            y: a.y
          },
          ur: {
            x: a.x,
            y: a.y
          }
        };
        let i = a;
        for (let t = 1, r = e.length; t < r; t++) {
          if ("number" != typeof e[t][0] || "number" != typeof e[t][1]) throw Error("Input geometry is not a valid Polygon or MultiPolygon");
          let r = f.round(e[t][0], e[t][1]);
          (r.x !== i.x || r.y !== i.y) && (this.segments.push(E.fromRing(i, r, this)), r.x < this.bbox.ll.x && (this.bbox.ll.x = r.x), r.y < this.bbox.ll.y && (this.bbox.ll.y = r.y), r.x > this.bbox.ur.x && (this.bbox.ur.x = r.x), r.y > this.bbox.ur.y && (this.bbox.ur.y = r.y), i = r);
        }
        (a.x !== i.x || a.y !== i.y) && this.segments.push(E.fromRing(i, a, this));
      }
      getSweepEvents() {
        let e = [];
        for (let t = 0, r = this.segments.length; t < r; t++) {
          let r = this.segments[t];
          e.push(r.leftSE), e.push(r.rightSE);
        }
        return e;
      }
    }
    class U {
      constructor(e, t) {
        if (!Array.isArray(e)) throw Error("Input geometry is not a valid Polygon or MultiPolygon");
        this.exteriorRing = new O(e[0], this, !0), this.bbox = {
          ll: {
            x: this.exteriorRing.bbox.ll.x,
            y: this.exteriorRing.bbox.ll.y
          },
          ur: {
            x: this.exteriorRing.bbox.ur.x,
            y: this.exteriorRing.bbox.ur.y
          }
        }, this.interiorRings = [];
        for (let t = 1, r = e.length; t < r; t++) {
          const r = new O(e[t], this, !1);
          r.bbox.ll.x < this.bbox.ll.x && (this.bbox.ll.x = r.bbox.ll.x), r.bbox.ll.y < this.bbox.ll.y && (this.bbox.ll.y = r.bbox.ll.y), r.bbox.ur.x > this.bbox.ur.x && (this.bbox.ur.x = r.bbox.ur.x), r.bbox.ur.y > this.bbox.ur.y && (this.bbox.ur.y = r.bbox.ur.y), this.interiorRings.push(r);
        }
        this.multiPoly = t;
      }
      getSweepEvents() {
        let e = this.exteriorRing.getSweepEvents();
        for (let t = 0, r = this.interiorRings.length; t < r; t++) {
          let r = this.interiorRings[t].getSweepEvents();
          for (let t = 0, a = r.length; t < a; t++) e.push(r[t]);
        }
        return e;
      }
    }
    class z {
      constructor(e, t) {
        if (!Array.isArray(e)) throw Error("Input geometry is not a valid Polygon or MultiPolygon");
        try {
          "number" == typeof e[0][0][0] && (e = [e]);
        } catch (e) {}
        this.polys = [], this.bbox = {
          ll: {
            x: 1 / 0,
            y: 1 / 0
          },
          ur: {
            x: -1 / 0,
            y: -1 / 0
          }
        };
        for (let t = 0, r = e.length; t < r; t++) {
          const r = new U(e[t], this);
          r.bbox.ll.x < this.bbox.ll.x && (this.bbox.ll.x = r.bbox.ll.x), r.bbox.ll.y < this.bbox.ll.y && (this.bbox.ll.y = r.bbox.ll.y), r.bbox.ur.x > this.bbox.ur.x && (this.bbox.ur.x = r.bbox.ur.x), r.bbox.ur.y > this.bbox.ur.y && (this.bbox.ur.y = r.bbox.ur.y), this.polys.push(r);
        }
        this.isSubject = t;
      }
      getSweepEvents() {
        let e = [];
        for (let t = 0, r = this.polys.length; t < r; t++) {
          let r = this.polys[t].getSweepEvents();
          for (let t = 0, a = r.length; t < a; t++) e.push(r[t]);
        }
        return e;
      }
    }
    class N {
      static factory(e) {
        let t = [];
        for (let r = 0, a = e.length; r < a; r++) {
          let a = e[r];
          if (!a.isInResult() || a.ringOut) continue;
          let i = null,
            n = a.leftSE,
            o = a.rightSE,
            l = [n],
            s = n.point,
            p = [];
          for (; i = n, n = o, l.push(n), n.point !== s;) for (;;) {
            let e = n.getAvailableLinkedEvents();
            if (0 === e.length) {
              let e = l[0].point,
                t = l[l.length - 1].point;
              throw Error(`Unable to complete output ring starting at [${e.x}, ${e.y}]. Last matching segment found ends at [${t.x}, ${t.y}].`);
            }
            if (1 === e.length) {
              o = e[0].otherSE;
              break;
            }
            let r = null;
            for (let e = 0, t = p.length; e < t; e++) if (p[e].point === n.point) {
              r = e;
              break;
            }
            if (null !== r) {
              let e = p.splice(r)[0],
                a = l.splice(e.index);
              a.unshift(a[0].otherSE), t.push(new N(a.reverse()));
              continue;
            }
            p.push({
              index: l.length,
              point: n.point
            });
            let a = n.getLeftmostComparator(i);
            o = e.sort(a)[0].otherSE;
            break;
          }
          t.push(new N(l));
        }
        return t;
      }
      constructor(e) {
        this.events = e;
        for (let t = 0, r = e.length; t < r; t++) e[t].segment.ringOut = this;
        this.poly = null;
      }
      getGeom() {
        let e = this.events[0].point,
          t = [e];
        for (let r = 1, a = this.events.length - 1; r < a; r++) {
          let a = this.events[r].point;
          0 !== C(a, e, this.events[r + 1].point) && (t.push(a), e = a);
        }
        if (1 === t.length) return null;
        0 === C(t[0], e, t[1]) && t.shift(), t.push(t[0]);
        let r = this.isExteriorRing() ? 1 : -1,
          a = this.isExteriorRing() ? 0 : t.length - 1,
          i = this.isExteriorRing() ? t.length : -1,
          n = [];
        for (let e = a; e != i; e += r) n.push([t[e].x, t[e].y]);
        return n;
      }
      isExteriorRing() {
        if (void 0 === this._isExteriorRing) {
          let e = this.enclosingRing();
          this._isExteriorRing = !e || !e.isExteriorRing();
        }
        return this._isExteriorRing;
      }
      enclosingRing() {
        return void 0 === this._enclosingRing && (this._enclosingRing = this._calcEnclosingRing()), this._enclosingRing;
      }
      _calcEnclosingRing() {
        let e = this.events[0];
        for (let t = 1, r = this.events.length; t < r; t++) {
          let r = this.events[t];
          T.compare(e, r) > 0 && (e = r);
        }
        let t = e.segment.prevInResult(),
          r = t ? t.prevInResult() : null;
        for (;;) {
          if (!t) return null;
          if (!r) return t.ringOut;
          if (r.ringOut !== t.ringOut) if (r.ringOut.enclosingRing() !== t.ringOut) return t.ringOut;else return t.ringOut.enclosingRing();
          r = (t = r.prevInResult()) ? t.prevInResult() : null;
        }
      }
    }
    class B {
      constructor(e) {
        this.exteriorRing = e, e.poly = this, this.interiorRings = [];
      }
      addInterior(e) {
        this.interiorRings.push(e), e.poly = this;
      }
      getGeom() {
        let e = [this.exteriorRing.getGeom()];
        if (null === e[0]) return null;
        for (let t = 0, r = this.interiorRings.length; t < r; t++) {
          let r = this.interiorRings[t].getGeom();
          null !== r && e.push(r);
        }
        return e;
      }
    }
    class F {
      constructor(e) {
        this.rings = e, this.polys = this._composePolys(e);
      }
      getGeom() {
        let e = [];
        for (let t = 0, r = this.polys.length; t < r; t++) {
          let r = this.polys[t].getGeom();
          null !== r && e.push(r);
        }
        return e;
      }
      _composePolys(e) {
        let t = [];
        for (let r = 0, a = e.length; r < a; r++) {
          let a = e[r];
          if (!a.poly) if (a.isExteriorRing()) t.push(new B(a));else {
            let e = a.enclosingRing();
            e.poly || t.push(new B(e)), e.poly.addInterior(a);
          }
        }
        return t;
      }
    }
    class D {
      constructor(e) {
        let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : E.compare;
        this.queue = e, this.tree = new o(t), this.segments = [];
      }
      process(e) {
        let t,
          r,
          a = e.segment,
          i = [];
        if (e.consumedBy) return e.isLeft ? this.queue.remove(e.otherSE) : this.tree.remove(a), i;
        let n = e.isLeft ? this.tree.add(a) : this.tree.find(a);
        if (!n) throw Error(`Unable to find segment #${a.id} [${a.leftSE.point.x}, ${a.leftSE.point.y}] -> [${a.rightSE.point.x}, ${a.rightSE.point.y}] in SweepLine tree.`);
        let o = n,
          l = n;
        for (; void 0 === t;) null === (o = this.tree.prev(o)) ? t = null : void 0 === o.key.consumedBy && (t = o.key);
        for (; void 0 === r;) null === (l = this.tree.next(l)) ? r = null : void 0 === l.key.consumedBy && (r = l.key);
        if (e.isLeft) {
          let n = null;
          if (t) {
            let e = t.getIntersection(a);
            if (null !== e && (a.isAnEndpoint(e) || (n = e), !t.isAnEndpoint(e))) {
              let r = this._splitSafely(t, e);
              for (let e = 0, t = r.length; e < t; e++) i.push(r[e]);
            }
          }
          let o = null;
          if (r) {
            let e = r.getIntersection(a);
            if (null !== e && (a.isAnEndpoint(e) || (o = e), !r.isAnEndpoint(e))) {
              let t = this._splitSafely(r, e);
              for (let e = 0, r = t.length; e < r; e++) i.push(t[e]);
            }
          }
          if (null !== n || null !== o) {
            let e = null;
            e = null === n ? o : null === o || 0 >= T.comparePoints(n, o) ? n : o, this.queue.remove(a.rightSE), i.push(a.rightSE);
            let t = a.split(e);
            for (let e = 0, r = t.length; e < r; e++) i.push(t[e]);
          }
          i.length > 0 ? (this.tree.remove(a), i.push(e)) : (this.segments.push(a), a.prev = t);
        } else {
          if (t && r) {
            let e = t.getIntersection(r);
            if (null !== e) {
              if (!t.isAnEndpoint(e)) {
                let r = this._splitSafely(t, e);
                for (let e = 0, t = r.length; e < t; e++) i.push(r[e]);
              }
              if (!r.isAnEndpoint(e)) {
                let t = this._splitSafely(r, e);
                for (let e = 0, r = t.length; e < r; e++) i.push(t[e]);
              }
            }
          }
          this.tree.remove(a);
        }
        return i;
      }
      _splitSafely(e, t) {
        this.tree.remove(e);
        let r = e.rightSE;
        this.queue.remove(r);
        let a = e.split(t);
        return a.push(r), void 0 === e.consumedBy && this.tree.add(e), a;
      }
    }
    let j = void 0 !== a.default && a.default.env.POLYGON_CLIPPING_MAX_QUEUE_SIZE || 1e6,
      X = void 0 !== a.default && a.default.env.POLYGON_CLIPPING_MAX_SWEEPLINE_SEGMENTS || 1e6,
      W = new class {
        run(e, t, r) {
          W.type = e, f.reset();
          let a = [new z(t, !0)];
          for (let e = 0, t = r.length; e < t; e++) a.push(new z(r[e], !1));
          if (W.numMultiPolys = a.length, "difference" === W.type) {
            let e = a[0],
              t = 1;
            for (; t < a.length;) null !== s(a[t].bbox, e.bbox) ? t++ : a.splice(t, 1);
          }
          if ("intersection" === W.type) for (let e = 0, t = a.length; e < t; e++) {
            let t = a[e];
            for (let r = e + 1, i = a.length; r < i; r++) if (null === s(t.bbox, a[r].bbox)) return [];
          }
          let i = new o(T.compare);
          for (let e = 0, t = a.length; e < t; e++) {
            let t = a[e].getSweepEvents();
            for (let e = 0, r = t.length; e < r; e++) if (i.insert(t[e]), i.size > j) throw Error("Infinite loop when putting segment endpoints in a priority queue (queue size too big).");
          }
          let n = new D(i),
            l = i.size,
            p = i.pop();
          for (; p;) {
            let e = p.key;
            if (i.size === l) {
              let t = e.segment;
              throw Error(`Unable to pop() ${e.isLeft ? "left" : "right"} SweepEvent [${e.point.x}, ${e.point.y}] from segment #${t.id} [${t.leftSE.point.x}, ${t.leftSE.point.y}] -> [${t.rightSE.point.x}, ${t.rightSE.point.y}] from queue.`);
            }
            if (i.size > j) throw Error("Infinite loop when passing sweep line over endpoints (queue size too big).");
            if (n.segments.length > X) throw Error("Infinite loop when passing sweep line over endpoints (too many sweep line segments).");
            let t = n.process(e);
            for (let e = 0, r = t.length; e < r; e++) {
              let r = t[e];
              void 0 === r.consumedBy && i.insert(r);
            }
            l = i.size, p = i.pop();
          }
          return f.reset(), new F(N.factory(n.segments)).getGeom();
        }
      }();
    return {
      union: function (e) {
        for (var t = arguments.length, r = Array(t > 1 ? t - 1 : 0), a = 1; a < t; a++) r[a - 1] = arguments[a];
        return W.run("union", e, r);
      },
      intersection: function (e) {
        for (var t = arguments.length, r = Array(t > 1 ? t - 1 : 0), a = 1; a < t; a++) r[a - 1] = arguments[a];
        return W.run("intersection", e, r);
      },
      xor: function (e) {
        for (var t = arguments.length, r = Array(t > 1 ? t - 1 : 0), a = 1; a < t; a++) r[a - 1] = arguments[a];
        return W.run("xor", e, r);
      },
      difference: function (e) {
        for (var t = arguments.length, r = Array(t > 1 ? t - 1 : 0), a = 1; a < t; a++) r[a - 1] = arguments[a];
        return W.run("difference", e, r);
      }
    };
  }();
}
