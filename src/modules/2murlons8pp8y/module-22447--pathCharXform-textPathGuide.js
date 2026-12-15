// Recovered factory; IDs 22447. Original names not inferred.
// Bundle: out/_next/static/chunks/2murlons8pp8y.js
e => {
  "use strict";

  var t = e.i(92826);
  let r = [],
    i = 0;
  e.s(["pathCharXform", 0, function (e, t, r, i, n) {
    let a = 180 * t.angle / Math.PI;
    if (!e) return {
      tx: 0,
      ty: 0,
      sx: 1,
      sy: 1,
      rot: a,
      blur: 0,
      pathTo: r,
      pivotY: i,
      unit: n
    };
    let o = Math.cos(t.angle),
      s = Math.sin(t.angle);
    return {
      ...e,
      tx: o * e.tx - s * e.ty,
      ty: s * e.tx + o * e.ty,
      rot: a + e.rot,
      pathTo: r,
      pivotY: i,
      unit: n
    };
  }, "textPathGuide", 0, function (e, n = !1) {
    if (!e || e.vertices.length < 2) return null;
    let a = !0 === e.closed;
    e: for (let t = r.length - 1; t >= 0; t--) {
      let i = r[t];
      if (i.closed === a && i.flip === n && i.vertices.length === 6 * e.vertices.length) {
        for (let t = 0; t < e.vertices.length; t++) {
          let r = e.vertices[t],
            n = 6 * t;
          if (i.vertices[n] !== r.p.x || i.vertices[n + 1] !== r.p.y || i.vertices[n + 2] !== r.in.x || i.vertices[n + 3] !== r.in.y || i.vertices[n + 4] !== r.out.x || i.vertices[n + 5] !== r.out.y) continue e;
        }
        return t !== r.length - 1 && (r.splice(t, 1), r.push(i)), i.guide;
      }
    }
    let o = (0, t.flattenBezier)(e, 32);
    if (o.length < 2) return null;
    n && o.reverse();
    let s = new Float64Array(o.length);
    for (let e = 1; e < o.length; e++) {
      let t = o[e].x - o[e - 1].x,
        r = o[e].y - o[e - 1].y;
      s[e] = s[e - 1] + Math.hypot(t, r);
    }
    let l = s[s.length - 1];
    if (!(l > 0)) return null;
    let u = new Float64Array(o.length).fill(NaN),
      f = e => {
        if (!Number.isNaN(u[e])) return u[e];
        let t = e - 1;
        for (; t > 0 && o[t].x === o[e].x && o[t].y === o[e].y;) t--;
        return u[e] = Math.atan2(o[e].y - o[t].y, o[e].x - o[t].x);
      },
      h = {
        length: l,
        closed: a,
        at(e) {
          let t = e;
          if (a) (t = e % l) < 0 && (t += l);else if (t < 0) {
            let e = f(1);
            return {
              x: o[0].x + Math.cos(e) * t,
              y: o[0].y + Math.sin(e) * t,
              angle: e
            };
          } else if (t > l) {
            let e = o.length - 1,
              r = f(e),
              i = t - l;
            return {
              x: o[e].x + Math.cos(r) * i,
              y: o[e].y + Math.sin(r) * i,
              angle: r
            };
          }
          let r = (e => {
            let t = 0,
              r = s.length - 1;
            for (; t < r;) {
              let i = t + r + 1 >> 1;
              s[i] <= e ? t = i : r = i - 1;
            }
            return t;
          })(t);
          if (r >= o.length - 1) {
            let e = o.length - 1;
            return {
              x: o[e].x,
              y: o[e].y,
              angle: f(e)
            };
          }
          let i = s[r + 1] - s[r],
            n = i > 0 ? (t - s[r]) / i : 0,
            u = o[r],
            h = o[r + 1];
          return {
            x: u.x + (h.x - u.x) * n,
            y: u.y + (h.y - u.y) * n,
            angle: f(r + 1)
          };
        }
      };
    if (o.length <= 32768) {
      for (; r.length >= 16 || i + o.length > 32768;) i -= r.shift().points;
      let t = new Float64Array(6 * e.vertices.length);
      for (let r = 0; r < e.vertices.length; r++) {
        let i = e.vertices[r],
          n = 6 * r;
        t[n] = i.p.x, t[n + 1] = i.p.y, t[n + 2] = i.in.x, t[n + 3] = i.in.y, t[n + 4] = i.out.x, t[n + 5] = i.out.y;
      }
      r.push({
        closed: a,
        flip: n,
        vertices: t,
        guide: h,
        points: o.length
      }), i += o.length;
    }
    return h;
  }]);
}
