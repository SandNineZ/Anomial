// Recovered factory; IDs 9900, 30340, 42506, 53315, 79702, 20540. Original names not inferred.
// Bundle: out/_next/static/chunks/2murlons8pp8y.js
e => {
  "use strict";

  let t = `#version 300 es
void main() {
  float x = float(int(uint(gl_VertexID) & 1u) * 4 - 1);
  float y = float(int(uint(gl_VertexID) >> 1u) * 4 - 1);
  gl_Position = vec4(x, y, 0.0, 1.0);
}
`;
  class r {
    gl;
    cache = new Map();
    vs;
    constructor(e) {
      this.gl = e, this.vs = this.compile(e.VERTEX_SHADER, t);
    }
    compile(e, t) {
      let r = this.gl,
        i = r.createShader(e);
      if (!i) throw Error("Failed to create shader");
      if (r.shaderSource(i, t), r.compileShader(i), !r.getShaderParameter(i, r.COMPILE_STATUS)) {
        let e = r.getShaderInfoLog(i);
        throw r.deleteShader(i), Error(`Shader compile failed: ${e}`);
      }
      return i;
    }
    get(e, t) {
      let r = this.cache.get(e);
      if (r) return r;
      let i = this.gl,
        n = this.compile(i.FRAGMENT_SHADER, t),
        a = i.createProgram();
      if (!a) throw Error("Failed to create program");
      if (i.attachShader(a, this.vs), i.attachShader(a, n), i.linkProgram(a), i.deleteShader(n), !i.getProgramParameter(a, i.LINK_STATUS)) {
        let t = i.getProgramInfoLog(a);
        throw i.deleteProgram(a), Error(`Program link failed [${e}]: ${t}`);
      }
      let o = {
        program: a,
        uBlock: i.getUniformLocation(a, "uBlock"),
        uTex0: i.getUniformLocation(a, "uTex0"),
        uTex1: i.getUniformLocation(a, "uTex1"),
        uTex2: i.getUniformLocation(a, "uTex2"),
        uFlipY: i.getUniformLocation(a, "uFlipY")
      };
      return this.cache.set(e, o), o;
    }
    destroy() {
      let e = this.gl;
      for (let {
        program: t
      } of this.cache.values()) e.deleteProgram(t);
      this.cache.clear(), e.deleteShader(this.vs);
    }
  }
  e.s(["ProgramCache", 0, r], 9900);
  var i = e.i(36873),
    n = e.i(83957),
    a = e.i(76958);
  async function o(e, t = !1) {
    let r = URL.createObjectURL(e);
    try {
      let e = new Image();
      e.src = r, await e.decode();
      let i = e.naturalWidth || e.width,
        n = e.naturalHeight || e.height,
        a = Math.max(1, Math.min(t ? 16 : 4, 4096 / Math.max(1, i, n))),
        o = document.createElement("canvas");
      o.width = Math.max(1, Math.round(i * a)), o.height = Math.max(1, Math.round(n * a));
      let s = o.getContext("2d");
      if (!s) throw Error("Failed to create 2d context for SVG rasterization");
      return s.drawImage(e, 0, 0, o.width, o.height), {
        canvas: o,
        width: Math.max(1, i),
        height: Math.max(1, n)
      };
    } finally {
      URL.revokeObjectURL(r);
    }
  }
  class s {
    gl;
    cache = new Map();
    pending = new Map();
    constructor(e) {
      this.gl = e;
    }
    key(e, t) {
      return t ? `${e}#hi` : e;
    }
    get(e, t, r, s = !1, l = !1) {
      let u = this.key(e, s),
        f = this.cache.get(u);
      if (f) return f;
      if (!t || this.pending.has(u)) return null;
      let h = (async () => {
        try {
          let e,
            f = l ? (0, a.takeImportedExr)(t) : void 0,
            h = f ? null : await (await fetch(t)).blob();
          if (l) {
            let t = await (f ?? (0, n.decodeExrOffThread)(h)),
              r = (0, i.createSourceTexture)(this.gl);
            try {
              (0, i.uploadFloatSource)(this.gl, r, t.width, t.height, t.data);
            } catch (e) {
              throw this.gl.deleteTexture(r), e;
            }
            e = {
              texture: r,
              width: t.width,
              height: t.height,
              linear: !0
            };
          } else if (h?.type === "image/svg+xml") {
            let {
                canvas: t,
                width: r,
                height: n
              } = await o(h, s),
              a = (0, i.createSourceTexture)(this.gl);
            (0, i.uploadSource)(this.gl, a, t), this.gl.bindTexture(this.gl.TEXTURE_2D, a), this.gl.generateMipmap(this.gl.TEXTURE_2D), e = {
              texture: a,
              width: r,
              height: n,
              mipmapped: !0
            };
          } else {
            let t = await createImageBitmap(h, {
                colorSpaceConversion: "default",
                premultiplyAlpha: "premultiply"
              }),
              r = (0, i.createSourceTexture)(this.gl);
            (0, i.uploadSource)(this.gl, r, t), e = {
              texture: r,
              width: t.width,
              height: t.height
            }, t.close();
          }
          return this.cache.set(u, e), r(), e;
        } catch (e) {
          return console.error("[engine] image decode failed", e), null;
        } finally {
          this.pending.delete(u);
        }
      })();
      return this.pending.set(u, h), null;
    }
    evict(e) {
      for (let t of [!1, !0]) {
        let r = this.key(e, t),
          i = this.cache.get(r);
        i && (this.gl.deleteTexture(i.texture), this.cache.delete(r));
      }
    }
    assetIds() {
      return [...new Set([...this.cache.keys()].map(e => e.replace(/#hi$/, "")))];
    }
    destroy() {
      for (let e of this.cache.values()) this.gl.deleteTexture(e.texture);
      this.cache.clear();
    }
  }
  e.s(["ImageSourceCache", 0, s], 30340);
  var l = e.i(68630),
    u = e.i(5605);
  function f(e) {
    let t = e.w / 2,
      r = e.h / 2,
      i = [];
    if ("ellipse" === e.kind) {
      for (let e = 0; e < 128; e++) {
        let n = -Math.PI / 2 + e / 128 * Math.PI * 2;
        i.push({
          x: Math.cos(n) * t,
          y: Math.sin(n) * r
        });
      }
      return i;
    }
    if ("rectangle" === e.kind) {
      let n = Math.max(0, Math.min(e.cornerRadius, Math.min(t, r)));
      if (n < .01) return [{
        x: 0,
        y: -r
      }, {
        x: t,
        y: -r
      }, {
        x: t,
        y: r
      }, {
        x: -t,
        y: r
      }, {
        x: -t,
        y: -r
      }];
      let a = (e, t, r, a) => {
        for (let o = 0; o <= 12; o++) {
          let s = r + (a - r) * o / 12;
          i.push({
            x: e + Math.cos(s) * n,
            y: t + Math.sin(s) * n
          });
        }
      };
      return i.push({
        x: 0,
        y: -r
      }), i.push({
        x: t - n,
        y: -r
      }), a(t - n, -r + n, -Math.PI / 2, 0), i.push({
        x: t,
        y: r - n
      }), a(t - n, r - n, 0, Math.PI / 2), i.push({
        x: -t + n,
        y: r
      }), a(-t + n, r - n, Math.PI / 2, Math.PI), i.push({
        x: -t,
        y: -r + n
      }), a(-t + n, -r + n, Math.PI, 1.5 * Math.PI), i;
    }
    let n = Math.max(3, Math.round(e.points)),
      a = e.phase * Math.PI / 180 - Math.PI / 2,
      o = Math.max(.01, Math.min(1, e.innerRadius)),
      s = 2 * Math.PI / n;
    for (let l = 0; l < n; l++) {
      let n = a + l * s;
      if (i.push({
        x: Math.cos(n) * t,
        y: Math.sin(n) * r
      }), "star" === e.kind) {
        let e = n + s / 2;
        i.push({
          x: Math.cos(e) * o * t,
          y: Math.sin(e) * o * r
        });
      }
    }
    return i;
  }
  class h {
    gl;
    cache = new Map();
    canvas;
    constructor(e) {
      this.gl = e, this.canvas = new OffscreenCanvas(1, 1);
    }
    get(e, t, r = 1) {
      let n = this.cache.get(e),
        a = f(t),
        o = (void 0 !== t.join ? "miter" === t.join : "round" !== t.cap && void 0 !== t.cap) ? (0, u.sharpMiterScale)(a, !0) : 1,
        s = Math.ceil(t.strokeWidth / 2 * o) + 2,
        h = Math.max(2, Math.ceil(t.w) + 2 * s),
        c = Math.max(2, Math.ceil(t.h) + 2 * s),
        d = Math.max(l.RASTER_SCALE_MIN, Math.min((0, l.quantizeRasterScale)(r), 4096 / h, 4096 / c)),
        p = `${JSON.stringify(t)}|${d}`;
      if (n && n.key === p) return n;
      let m = this.canvas.getContext("2d");
      if (!m) return null;
      this.canvas.width = Math.max(2, Math.min(4096, Math.round(h * d))), this.canvas.height = Math.max(2, Math.min(4096, Math.round(c * d))), m.setTransform(d, 0, 0, d, 0, 0), m.clearRect(0, 0, h, c), m.save(), m.translate(h / 2, c / 2);
      let y = function (e) {
          let t = new Path2D(),
            r = e.w / 2,
            i = e.h / 2;
          if ("rectangle" === e.kind) {
            let n = Math.max(0, Math.min(e.cornerRadius, Math.min(r, i)));
            return n > .01 ? t.roundRect(-r, -i, e.w, e.h, n) : t.rect(-r, -i, e.w, e.h), t;
          }
          if ("ellipse" === e.kind) return t.ellipse(0, 0, r, i, 0, 0, 2 * Math.PI), t;
          let n = Math.max(3, Math.round(e.points)),
            a = e.phase * Math.PI / 180 - Math.PI / 2,
            o = Math.max(.01, Math.min(1, e.innerRadius)),
            s = 2 * Math.PI / n,
            l = [];
          if ("polygon" === e.kind) for (let e = 0; e < n; e++) {
            let t = a + e * s;
            l.push({
              x: +Math.cos(t),
              y: +Math.sin(t)
            });
          } else for (let e = 0; e < n; e++) {
            let t = a + e * s;
            l.push({
              x: +Math.cos(t),
              y: +Math.sin(t)
            });
            let r = t + s / 2;
            l.push({
              x: Math.cos(r) * o,
              y: Math.sin(r) * o
            });
          }
          return l.forEach((e, n) => {
            let a = e.x * r,
              o = e.y * i;
            0 === n ? t.moveTo(a, o) : t.lineTo(a, o);
          }), t.closePath(), t;
        }(t),
        g = {
          x: -t.w / 2,
          y: -t.h / 2,
          w: Math.max(1e-4, t.w),
          h: Math.max(1e-4, t.h)
        },
        b = (0, u.paintToStyle)(m, t.fillPaint, t.fill, g);
      null !== b && ((0, u.isGradientPaint)(t.fillPaint) || t.fill.a > .001) && (m.fillStyle = b, m.fill(y));
      let v = t.extras,
        x = v && (0, u.trimIsActive)(v),
        w = v && (0, u.taperIsActive)(v),
        _ = "round" === t.cap || void 0 === t.cap ? "round" : "butt",
        S = void 0 !== t.join ? "round" === t.join ? "round" : "miter" : "round" === _ ? "round" : "miter";
      if (t.strokeWidth > .01 && w) {
        let e = f(t),
          r = x ? (0, u.trimPolylines)(e, !0, v) : [{
            points: e,
            start: 0,
            end: 1
          }],
          i = !x,
          n = r.flatMap(e => (0, u.dashIsActive)(v) ? (0, u.dashPolyline)(e.points, i, v).map(t => ({
            points: t.points,
            start: e.start + t.start * (e.end - e.start),
            end: e.start + t.end * (e.end - e.start),
            closed: !1,
            taperFrom: e.start,
            taperTo: e.end
          })) : [{
            points: e.points,
            start: e.start,
            end: e.end,
            closed: i,
            taperFrom: e.start,
            taperTo: e.end
          }]);
        if (t.strokePaint?.type === "path") {
          let e = t.strokePaint,
            r = (v?.gradientOffset ?? 0) / 360;
          for (let i of n) (0, u.strokeTaperedPolyline)(m, i.points, i.closed, t.strokeWidth, v, _, S, t => (0, u.sampleStops)(e.stops, (0, u.rampPos)(t, r)), i.start, i.end, i.taperFrom, i.taperTo);
        } else {
          let e = (0, u.paintToStyle)(m, t.strokePaint, t.stroke, g);
          if (null !== e && ((0, u.isGradientPaint)(t.strokePaint) || t.stroke.a > .001)) for (let r of (m.fillStyle = e, n)) (0, u.strokeTaperedPolyline)(m, r.points, r.closed, t.strokeWidth, v, _, S, void 0, r.start, r.end, r.taperFrom, r.taperTo);
        }
      } else if (t.strokeWidth > .01 && t.strokePaint?.type === "path") {
        let e = f(t),
          r = x ? (0, u.trimPolylines)(e, !0, v) : [{
            points: e,
            start: 0,
            end: 1
          }],
          i = !x;
        for (let e of r) for (let r of v && (0, u.dashIsActive)(v) ? (0, u.dashPolyline)(e.points, i, v).map(t => ({
          points: t.points,
          start: e.start + t.start * (e.end - e.start),
          end: e.start + t.end * (e.end - e.start),
          closed: !1
        })) : [{
          points: e.points,
          start: e.start,
          end: e.end,
          closed: i
        }]) (0, u.strokePathGradient)(m, r.points, r.closed, t.strokePaint, t.strokeWidth, _, S, r.start, r.end, (v?.gradientOffset ?? 0) / 360);
      } else {
        let e = (0, u.paintToStyle)(m, t.strokePaint, t.stroke, g);
        t.strokeWidth > .01 && null !== e && ((0, u.isGradientPaint)(t.strokePaint) || t.stroke.a > .001) && (m.strokeStyle = e, m.lineWidth = t.strokeWidth, m.lineJoin = S, m.miterLimit = 10, m.lineCap = _, v && (0, u.applyDash)(m, v, _), x ? (0, u.strokePolylines)(m, (0, u.trimPolylines)(f(t), !0, v).map(e => e.points)) : m.stroke(y), m.setLineDash([]), m.lineDashOffset = 0);
      }
      m.restore();
      let M = n?.texture ?? (0, i.createSourceTexture)(this.gl);
      (0, i.uploadSource)(this.gl, M, this.canvas);
      let E = {
        texture: M,
        width: h,
        height: c,
        key: p
      };
      return this.cache.set(e, E), E;
    }
    evict(e) {
      let t = this.cache.get(e);
      t && (this.gl.deleteTexture(t.texture), this.cache.delete(e));
    }
    destroy() {
      for (let e of this.cache.values()) this.gl.deleteTexture(e.texture);
      this.cache.clear();
    }
  }
  function c(e) {
    return `rgba(${Math.round(255 * e.r)},${Math.round(255 * e.g)},${Math.round(255 * e.b)},${e.a})`;
  }
  e.s(["GradientShapeCache", 0, h], 42506);
  class d {
    gl;
    cache = new Map();
    canvas;
    constructor(e) {
      this.gl = e, this.canvas = new OffscreenCanvas(1, 1);
    }
    get(e, t) {
      let r = JSON.stringify(t),
        n = this.cache.get(e);
      if (n && n.key === r) return n;
      let a = Math.max(2, Math.min(4096, Math.round(t.w))),
        o = Math.max(2, Math.min(4096, Math.round(t.h)));
      this.canvas.width !== a && (this.canvas.width = a), this.canvas.height !== o && (this.canvas.height = o);
      let s = this.canvas.getContext("2d");
      if (!s) return null;
      s.setTransform(1, 0, 0, 1, 0, 0), s.clearRect(0, 0, a, o);
      let l = t.mags.length;
      if (l > 0 && t.pathPts.length >= 2) {
        let a = function (e, t, r) {
          let i = [];
          if (e.length < 2) return i;
          let n = [0],
            a = 0,
            o = t ? e.length : e.length - 1;
          for (let t = 0; t < o; t++) {
            let r = e[t],
              i = e[(t + 1) % e.length];
            a += Math.hypot(i.x - r.x, i.y - r.y), n.push(a);
          }
          if (a < 1e-6) return i;
          let s = 0;
          for (let l = 0; l < r; l++) {
            let u = t ? l / r * a : r > 1 ? l / (r - 1) * a : 0;
            for (; s < o - 1 && n[s + 1] < u;) s++;
            let f = e[s],
              h = e[(s + 1) % e.length],
              c = Math.max(1e-6, n[s + 1] - n[s]),
              d = (u - n[s]) / c,
              p = (h.x - f.x) / c,
              m = (h.y - f.y) / c;
            i.push({
              x: f.x + (h.x - f.x) * d,
              y: f.y + (h.y - f.y) * d,
              nx: -m,
              ny: p
            });
          }
          return i;
        }(t.pathPts, t.closedPath, l);
        if (a.length === l) {
          s.globalCompositeOperation = t.blendOverlap ? "lighter" : "source-over", s.lineCap = "round";
          let o = Math.max(0, t.softness) / 100;
          if (s.filter = o > .01 ? `blur(${(o * Math.max(1, t.thickness) * .6).toFixed(2)}px)` : "none", t.style >= 1) {
            let o = [],
              u = [];
            for (let e = 0; e < l; e++) {
              let r = a[e],
                i = Math.max(0, Math.min(1, t.mags[e])) * t.maxHeight;
              o.push(2 === t.side ? {
                x: r.x,
                y: r.y
              } : {
                x: r.x + r.nx * i,
                y: r.y + r.ny * i
              }), u.push(1 === t.side ? {
                x: r.x,
                y: r.y
              } : {
                x: r.x - r.nx * i,
                y: r.y - r.ny * i
              });
            }
            let f = () => {
              s.beginPath(), s.moveTo(o[0].x, o[0].y);
              for (let e = 1; e < l; e++) s.lineTo(o[e].x, o[e].y);
              if (t.closedPath) {
                s.closePath(), s.moveTo(u[0].x, u[0].y);
                for (let e = 1; e < l; e++) s.lineTo(u[e].x, u[e].y);
                s.closePath();
              } else {
                for (let e = l - 1; e >= 0; e--) s.lineTo(u[e].x, u[e].y);
                s.closePath();
              }
            };
            if (2 === t.style) {
              let e = Math.max(.5, t.thickness);
              s.fillStyle = c(t.inside);
              for (let r = 0; r < l; r++) 2 !== t.side && (s.beginPath(), s.arc(o[r].x, o[r].y, e, 0, 2 * Math.PI), s.fill()), 1 !== t.side && (s.beginPath(), s.arc(u[r].x, u[r].y, e, 0, 2 * Math.PI), s.fill());
            } else 3 === t.style ? (f(), s.strokeStyle = c(t.inside), s.lineWidth = Math.max(.5, t.thickness), s.lineJoin = "round", s.stroke()) : (f(), s.fillStyle = c(t.inside), s.fill("evenodd"));
            s.filter = "none", s.globalCompositeOperation = "source-over";
            let h = n?.texture ?? (0, i.createSourceTexture)(this.gl);
            (0, i.uploadSource)(this.gl, h, this.canvas, !1);
            let d = {
              texture: h,
              key: r
            };
            return this.cache.set(e, d), d;
          }
          for (let e = 0; e < l; e++) {
            let r = a[e],
              i = Math.max(0, Math.min(1, t.mags[e])) * t.maxHeight;
            if (i < .5) continue;
            let n = r.x + r.nx * i,
              o = r.y + r.ny * i,
              l = r.x - r.nx * i,
              u = r.y - r.ny * i,
              f = 2 === t.side || 1 === t.side ? r.x : l,
              h = 2 === t.side || 1 === t.side ? r.y : u,
              d = 2 === t.side ? l : n,
              p = 2 === t.side ? u : o,
              m = 0 === t.side ? (() => {
                let e = s.createLinearGradient(l, u, n, o);
                return e.addColorStop(0, c(t.outside)), e.addColorStop(.5, c(t.inside)), e.addColorStop(1, c(t.outside)), e;
              })() : (() => {
                let e = s.createLinearGradient(f, h, d, p);
                return e.addColorStop(0, c(t.inside)), e.addColorStop(1, c(t.outside)), e;
              })();
            if (t.display >= 1) s.strokeStyle = m, s.lineWidth = Math.max(.5, t.thickness), s.beginPath(), s.moveTo(f, h), s.lineTo(d, p), s.stroke();else {
              let e = Math.max(2, 1.6 * t.thickness),
                r = d - f,
                i = p - h,
                n = Math.hypot(r, i),
                a = Math.max(1, Math.floor(n / e)),
                o = r / n,
                l = i / n;
              s.strokeStyle = m, s.lineWidth = Math.max(.5, t.thickness);
              for (let t = 0; t < a; t++) {
                let r = t * e,
                  i = Math.min(n, r + .62 * e);
                s.beginPath(), s.moveTo(f + o * r, h + l * r), s.lineTo(f + o * i, h + l * i), s.stroke();
              }
            }
          }
          s.filter = "none", s.globalCompositeOperation = "source-over";
        }
      }
      let u = n?.texture ?? (0, i.createSourceTexture)(this.gl);
      (0, i.uploadSource)(this.gl, u, this.canvas, !1);
      let f = {
        texture: u,
        key: r
      };
      return this.cache.set(e, f), f;
    }
    destroy() {
      for (let e of this.cache.values()) this.gl.deleteTexture(e.texture);
      this.cache.clear();
    }
  }
  e.s(["SpectrumRasterizer", 0, d, "accumulateBands", 0, function (e, t, r, i) {
    let n = i.length,
      a = Math.max(1, Math.min(t, r)),
      o = Math.max(1.0001 * a, Math.max(t, r)),
      {
        mags: s,
        binHz: l
      } = e;
    for (let e = 0; e < n; e++) {
      let t = a * Math.pow(o / a, e / n) / l,
        r = a * Math.pow(o / a, (e + 1) / n) / l,
        u = 0;
      if (r - t < 1) {
        let e = (t + r) / 2,
          i = Math.floor(e),
          n = e - i;
        u = (s[Math.min(i, s.length - 1)] ?? 0) * (1 - n) + (s[Math.min(i + 1, s.length - 1)] ?? 0) * n;
      } else for (let e = Math.floor(t); e <= Math.min(Math.ceil(r), s.length - 1); e++) s[e] > u && (u = s[e]);
      u > i[e] && (i[e] = u);
    }
  }], 53315);
  var p = e.i(5815);
  let m = 1 / 6,
    y = Number(p.default.env.PUPPET_ITERS ?? 10),
    g = Number(p.default.env.PUPPET_SWEEPS ?? 12),
    b = Number(p.default.env.PUPPET_SOFT ?? .05),
    v = new Map();
  e.s(["bindPins", 0, function (e, t, r = 50) {
    let i = e.verts.length / 2,
      n = t.length,
      a = {
        weights: new Float64Array(i * n),
        restCentroid: new Float64Array(2 * i),
        snap: new Int32Array(i).fill(-1),
        restPins: new Float64Array(2 * n),
        nPins: n,
        relax: (Math.max(0, Math.min(100, Number.isFinite(r) ? r : 50)) / 100) ** 2
      };
    for (let e = 0; e < n; e++) a.restPins[2 * e] = t[e].x, a.restPins[2 * e + 1] = t[e].y;
    if (0 === n || 0 === i) return a;
    let o = [];
    for (let r = 0; r < n; r++) {
      let n = -1,
        a = 1 / 0;
      for (let o = 0; o < i; o++) {
        let i = e.verts[2 * o] - t[r].x,
          s = e.verts[2 * o + 1] - t[r].y,
          l = i * i + s * s;
        l < a && (a = l, n = o);
      }
      let s = function (e, t) {
          let r = e.verts.length / 2,
            {
              verts: i,
              adj: n,
              adjStart: a,
              solid: o
            } = e,
            s = new Float64Array(r).fill(1 / 0),
            l = [],
            u = [],
            f = (e, t) => {
              let r = l.length;
              for (l.push(e), u.push(t); r > 0;) {
                let e = r - 1 >> 1;
                if (l[e] <= l[r]) break;
                [l[e], l[r]] = [l[r], l[e]], [u[e], u[r]] = [u[r], u[e]], r = e;
              }
            },
            h = () => {
              let e = l[0],
                t = u[0],
                r = l.pop(),
                i = u.pop();
              if (l.length > 0) {
                l[0] = r, u[0] = i;
                let e = 0;
                for (;;) {
                  let t = 2 * e + 1,
                    r = t + 1,
                    i = e;
                  if (t < l.length && l[t] < l[i] && (i = t), r < l.length && l[r] < l[i] && (i = r), i === e) break;
                  [l[i], l[e]] = [l[e], l[i]], [u[i], u[e]] = [u[e], u[i]], e = i;
                }
              }
              return {
                d: e,
                v: t
              };
            };
          for (s[t] = 0, f(0, t); l.length > 0;) {
            let {
              d: e,
              v: r
            } = h();
            if (e > s[r] || r !== t && !o[r]) continue;
            let l = a[r + 1];
            for (let t = a[r]; t < l; t++) {
              let a = n[t],
                o = e + Math.hypot(i[2 * a] - i[2 * r], i[2 * a + 1] - i[2 * r + 1]);
              o < s[a] && (s[a] = o, f(o, a));
            }
          }
          return s;
        }(e, n),
        l = Math.sqrt(a);
      if (l > 1e-6) for (let e = 0; e < i; e++) s[e] += l;
      o.push(s);
    }
    let s = new Float64Array(n);
    for (let r = 0; r < i; r++) {
      let i = e.verts[2 * r],
        l = e.verts[2 * r + 1],
        u = r * n,
        f = -1,
        h = 0,
        c = 0;
      for (let e = 0; e < n; e++) {
        let n = t[e].x - i,
          a = t[e].y - l;
        if (n * n + a * a < 1e-4) {
          f = e;
          break;
        }
        let u = o[e][r];
        Number.isFinite(u) && c++, s[e] = Number.isFinite(u) ? Math.pow(u * u, -1) : 0, h += s[e];
      }
      if (f < 0 && 0 === c) {
        h = 0;
        for (let e = 0; e < n; e++) {
          let r = t[e].x - i,
            n = t[e].y - l;
          s[e] = Math.pow(r * r + n * n, -1), h += s[e];
        }
      }
      if (f >= 0) {
        for (let e = 0; e < n; e++) a.weights[u + e] = +(e === f);
        a.snap[r] = f, a.restCentroid[2 * r] = t[f].x, a.restCentroid[2 * r + 1] = t[f].y;
        continue;
      }
      if (!(h > 0) || !Number.isFinite(h)) {
        let e = 1 / n;
        for (let t = 0; t < n; t++) s[t] = e;
        h = 1;
      }
      let d = 0,
        p = 0;
      for (let e = 0; e < n; e++) {
        let r = s[e] / h;
        a.weights[u + e] = r, d += r * t[e].x, p += r * t[e].y;
      }
      a.restCentroid[2 * r] = d, a.restCentroid[2 * r + 1] = p;
    }
    return a;
  }, "buildPuppetMesh", 0, function (e, t, r = [], i = () => !0, n = 0) {
    let {
      x: a,
      y: o,
      w: s,
      h: l
    } = e;
    if (!(s > .5) || !(l > .5)) return null;
    let u = Math.max(4, Math.min(2e3, t)) / 4,
      f = 0;
    for (let e = 0; e < 64; e++) for (let t = 0; t < 64; t++) i(a + (t + .5) / 64 * s, o + (e + .5) / 64 * l) && f++;
    let h = Math.sqrt((f > 0 ? f / 4096 * s * l : s * l) / u),
      c = Math.max(1, Math.min(96, Math.round(s / h))),
      d = Math.max(1, Math.min(96, Math.round(l / h))),
      p = s / c,
      y = l / d,
      g = new Uint8Array(c * d);
    for (let e = 0; e < d; e++) for (let t = 0; t < c; t++) {
      let r = !1;
      for (let n = 0; n < 3 && !r; n++) for (let s = 0; s < 3 && !r; s++) i(a + (t + (s + .5) / 3) * p, o + (e + (n + .5) / 3) * y) && (r = !0);
      r && (g[e * c + t] = 1);
    }
    let b = Math.max(n, 1.5),
      v = (e, t) => {
        if (t <= 0) return e.slice();
        let r = new Uint8Array(c * d);
        for (let i = 0; i < d; i++) for (let n = 0; n < c; n++) {
          let a = !1;
          for (let r = -t; r <= t && !a; r++) {
            let o = i + r;
            if (!(o < 0) && !(o >= d)) for (let r = -t; r <= t && !a; r++) {
              let t = n + r;
              t >= 0 && t < c && e[o * c + t] && (a = !0);
            }
          }
          a && (r[i * c + n] = 1);
        }
        return r;
      },
      x = v(g, Math.max(0, Math.round(b / Math.min(p, y)))),
      w = v(x, 1),
      _ = [];
    for (let e of r) {
      if (!Number.isFinite(e.x) || !Number.isFinite(e.y)) {
        _.push(-1);
        continue;
      }
      let t = Math.floor((e.x - a) / p),
        r = Math.floor((e.y - o) / y);
      if (t < 0 || r < 0 || t >= c || r >= d) {
        _.push(-1);
        continue;
      }
      let i = r * c + t;
      x[i] = 1, w[i] = 1, _.push(i);
    }
    let S = 0;
    for (let e = 0; e < w.length; e++) w[e] && S++;
    if (0 === S) return null;
    let M = new Int32Array((c + 1) * (d + 1)).fill(-1),
      E = new Int32Array(c * d).fill(-1),
      A = [],
      T = [],
      k = (e, t) => {
        let r = t * (c + 1) + e,
          i = M[r];
        return i < 0 && (i = A.length, M[r] = i, A.push(a + e * p), T.push(o + t * y)), i;
      };
    for (let e = 0; e < d; e++) for (let t = 0; t < c; t++) w[e * c + t] && (k(t, e), k(t + 1, e), k(t, e + 1), k(t + 1, e + 1), E[e * c + t] = A.length, A.push(a + (t + .5) * p), T.push(o + (e + .5) * y));
    let P = A.length;
    if (P < 3 || P > 65535) return null;
    let R = new Set();
    for (let e = 0; e < r.length; e++) {
      let t = _[e];
      if (t < 0) continue;
      let i = r[e],
        n = t % c,
        s = (t - n) / c,
        l = (i.x - a) / p - n,
        u = (i.y - o) / y - s,
        f = -1;
      if (l >= .15 && l <= .85 && u >= .15 && u <= .85) {
        let e = E[t];
        e >= 0 && !R.has(e) && (f = e);
      }
      if (f < 0) {
        let e = M[(u < .5 ? s : s + 1) * (c + 1) + (l < .5 ? n : n + 1)];
        e >= 0 && !R.has(e) && (f = e);
      }
      f < 0 || (R.add(f), A[f] = i.x, T[f] = i.y);
    }
    let F = new Uint16Array(12 * S),
      O = new Uint8Array(P),
      C = 0,
      I = (e, t) => {
        let r = M[t * (c + 1) + e],
          i = M[t * (c + 1) + e + 1],
          n = M[(t + 1) * (c + 1) + e],
          a = M[(t + 1) * (c + 1) + e + 1],
          o = E[t * c + e];
        return F[C++] = r, F[C++] = i, F[C++] = o, F[C++] = i, F[C++] = a, F[C++] = o, F[C++] = a, F[C++] = n, F[C++] = o, F[C++] = n, F[C++] = r, F[C++] = o, [r, i, n, a, o];
      };
    for (let e = 0; e < d; e++) for (let t = 0; t < c; t++) if (x[e * c + t]) for (let r of I(t, e)) O[r] = 1;
    let B = C;
    for (let e = 0; e < d; e++) for (let t = 0; t < c; t++) w[e * c + t] && !x[e * c + t] && I(t, e);
    !function (e, t, r, i, n, a, o, s, l) {
      let u = e.length,
        f = new Int32Array(u);
      for (let e = 0; e < r.length; e += 3) f[r[e]]++, f[r[e + 1]]++, f[r[e + 2]]++;
      let h = new Int32Array(u + 1);
      for (let e = 0; e < u; e++) h[e + 1] = h[e] + f[e];
      let c = h.slice(0, u),
        d = new Int32Array(h[u]);
      for (let e = 0; e < r.length; e += 3) d[c[r[e]]++] = e, d[c[r[e + 1]]++] = e, d[c[r[e + 2]]++] = e;
      let p = i => {
          let n = r[i],
            a = r[i + 1],
            o = r[i + 2];
          return (e[a] - e[n]) * (t[o] - t[n]) - (e[o] - e[n]) * (t[a] - t[n]);
        },
        y = Math.min(o, s),
        g = y * m,
        b = 2 * Math.max(o, s) + l,
        v = .9 * y + l;
      for (let r = 0; r < u; r++) {
        if (!n[r] || i.has(r)) continue;
        let o = e[r],
          s = t[r];
        if (a(o, s)) continue;
        let u = 1 / 0,
          f = 0,
          c = 0;
        for (let e = 0; e < 16; e++) {
          let t = e / 16 * Math.PI * 2,
            r = Math.cos(t),
            i = Math.sin(t),
            n = 0;
          for (let e = g; e <= b && !(e >= u); e += g) {
            if (a(o + r * e, s + i * e)) {
              let t = n,
                l = e;
              for (let e = 0; e < 6; e++) {
                let e = (t + l) / 2;
                a(o + r * e, s + i * e) ? l = e : t = e;
              }
              l < u && (u = l, f = o + r * l, c = s + i * l);
              break;
            }
            n = e;
          }
        }
        if (!Number.isFinite(u)) continue;
        let m = u > 1e-9 ? 1 / u : 0,
          y = (o - f) * m,
          x = (s - c) * m,
          w = f + y * l - o,
          _ = c + x * l - s,
          S = Math.hypot(w, _);
        if (S < 1e-6) continue;
        if (S > v) {
          let e = v / S;
          w *= e, _ *= e;
        }
        let M = [];
        for (let e = h[r]; e < h[r + 1]; e++) M.push(p(d[e]));
        let E = 1,
          A = !1;
        for (let i = 0; i < 4; i++) {
          e[r] = o + w * E, t[r] = s + _ * E, A = !0;
          for (let e = h[r], t = 0; e < h[r + 1]; e++, t++) {
            let r = p(d[e]);
            if (0 === r || Math.sign(r) !== Math.sign(M[t]) || Math.abs(r) < .18 * Math.abs(M[t])) {
              A = !1;
              break;
            }
          }
          if (A) break;
          E *= .5;
        }
        A || (e[r] = o, t[r] = s);
      }
    }(A, T, F, R, O, i, p, y, b);
    let D = Array.from({
      length: P
    }, () => new Set());
    for (let e = 0; e < F.length; e += 3) {
      let t = F[e],
        r = F[e + 1],
        i = F[e + 2];
      D[t].add(r).add(i), D[r].add(t).add(i), D[i].add(t).add(r);
    }
    let U = new Int32Array(P + 1);
    for (let e = 0; e < P; e++) U[e + 1] = U[e] + D[e].size;
    let L = new Int32Array(U[P]);
    for (let e = 0; e < P; e++) {
      let t = U[e];
      for (let r of D[e]) L[t++] = r;
    }
    let N = new Float32Array(2 * P),
      z = new Uint8Array(P);
    for (let e = 0; e < P; e++) N[2 * e] = A[e], N[2 * e + 1] = T[e], (R.has(e) || O[e] && i(A[e], T[e])) && (z[e] = 1);
    return {
      verts: N,
      tris: F,
      coreIndexCount: B,
      adj: L,
      adjStart: U,
      solid: z
    };
  }, "deformVerts", 0, function (e, t, r) {
    let {
        nPins: i,
        snap: n,
        relax: a
      } = t,
      o = function (e, t, r) {
        let i = new Float32Array(e.verts),
          {
            nPins: n,
            weights: a,
            restCentroid: o,
            restPins: s,
            snap: l
          } = t;
        if (0 === n) return i;
        let u = e.verts.length / 2;
        for (let t = 0; t < u; t++) {
          let u = l[t];
          if (u >= 0) {
            i[2 * t] = r[2 * u], i[2 * t + 1] = r[2 * u + 1];
            continue;
          }
          let f = t * n,
            h = o[2 * t],
            c = o[2 * t + 1],
            d = 0,
            p = 0;
          for (let e = 0; e < n; e++) {
            let t = a[f + e];
            d += t * r[2 * e], p += t * r[2 * e + 1];
          }
          let m = 0,
            y = 0,
            g = 0;
          for (let e = 0; e < n; e++) {
            let t = a[f + e];
            if (0 === t) continue;
            let i = s[2 * e] - h,
              n = s[2 * e + 1] - c,
              o = r[2 * e] - d,
              l = r[2 * e + 1] - p;
            m += t * (i * o + n * l), y += t * (i * l - n * o), g += t * (i * i + n * n + o * o + l * l) * .5;
          }
          let b = Math.hypot(m, y),
            v = b > 1e-9 * g && b > 0,
            x = v ? m / b : 1,
            w = v ? y / b : 0,
            _ = e.verts[2 * t] - h,
            S = e.verts[2 * t + 1] - c;
          i[2 * t] = d + x * _ - w * S, i[2 * t + 1] = p + w * _ + x * S;
        }
        return i;
      }(e, t, r);
    if (0 === i) return o;
    let s = e.verts.length / 2,
      {
        verts: l,
        adj: u,
        adjStart: f,
        solid: h
      } = e,
      c = new Float32Array(o),
      d = new Float64Array(s),
      m = new Float64Array(s),
      v = new Float64Array(u.length);
    for (let e = 0; e < s; e++) for (let t = f[e]; t < f[e + 1]; t++) v[t] = h[e] && h[u[t]] ? 1 : b;
    for (let e = 0; e < y; e++) {
      for (let e = 0; e < s; e++) {
        let t = 0,
          r = 0,
          i = f[e + 1];
        for (let n = f[e]; n < i; n++) {
          let i = u[n],
            a = v[n],
            o = l[2 * e] - l[2 * i],
            s = l[2 * e + 1] - l[2 * i + 1],
            f = c[2 * e] - c[2 * i],
            h = c[2 * e + 1] - c[2 * i + 1];
          t += a * (o * f + s * h), r += a * (o * h - s * f);
        }
        let n = Math.hypot(t, r);
        d[e] = n > 1e-12 ? t / n : 1, m[e] = n > 1e-12 ? r / n : 0;
      }
      for (let e = 0; e < g; e++) for (let e = 0; e < s; e++) {
        if (n[e] >= 0) continue;
        let t = f[e + 1];
        if (t === f[e]) continue;
        let r = 0,
          i = 0,
          a = 0;
        for (let n = f[e]; n < t; n++) {
          let t = u[n],
            o = v[n],
            s = l[2 * e] - l[2 * t],
            f = l[2 * e + 1] - l[2 * t + 1],
            h = (d[e] + d[t]) * .5,
            p = (m[e] + m[t]) * .5;
          r += o * (c[2 * t] + (h * s - p * f)), i += o * (c[2 * t + 1] + (p * s + h * f)), a += o;
        }
        let o = Number(p.default.env.PUPPET_OMEGA ?? 1);
        c[2 * e] += (r / a - c[2 * e]) * o, c[2 * e + 1] += (i / a - c[2 * e + 1]) * o;
      }
    }
    if (a > 0) for (let e = 0; e < c.length; e++) c[e] += (o[e] - c[e]) * a;
    return c;
  }, "deformedToRest", 0, function (e, t, r, i, n) {
    for (let a = 0; a < r.length; a += 3) {
      let o = r[a],
        s = r[a + 1],
        l = r[a + 2],
        u = t[2 * o],
        f = t[2 * o + 1],
        h = t[2 * s],
        c = t[2 * s + 1],
        d = t[2 * l],
        p = t[2 * l + 1],
        m = (c - p) * (u - d) + (d - h) * (f - p);
      if (1e-12 > Math.abs(m)) continue;
      let y = ((c - p) * (i - d) + (d - h) * (n - p)) / m,
        g = ((p - f) * (i - d) + (u - d) * (n - p)) / m,
        b = 1 - y - g;
      if (!(y < -1e-6) && !(g < -1e-6) && !(b < -1e-6)) return {
        x: y * e[2 * o] + g * e[2 * s] + b * e[2 * l],
        y: y * e[2 * o + 1] + g * e[2 * s + 1] + b * e[2 * l + 1]
      };
    }
    return null;
  }, "parseMeshData", 0, function (e) {
    return e && "object" == typeof e && Array.isArray(e.pins) ? e : {
      pins: []
    };
  }, "puppetDebugMeshes", 0, v, "puppetMeshEpoch", 0, {
    value: 0,
    bump() {
      this.value++;
    }
  }, "puppetMeshIsCurrent", 0, function (e, t, r) {
    return !!e && e.meshKey === t && e.frame === r;
  }, "puppetMeshSurvivesFrame", 0, function (e, t, r) {
    return !!e && e.meshKey === t && e.alphaSig === r;
  }], 79702);
  var x = e.i(44701);
  let w = [[[1, 0, 7 / 16], [-1, 1, 3 / 16], [0, 1, 5 / 16], [1, 1, 1 / 16]], [[1, 0, 1 / 8], [2, 0, 1 / 8], [-1, 1, 1 / 8], [0, 1, 1 / 8], [1, 1, 1 / 8], [0, 2, 1 / 8]], [[1, 0, 7 / 48], [2, 0, 5 / 48], [-2, 1, 3 / 48], [-1, 1, 5 / 48], [0, 1, 7 / 48], [1, 1, 5 / 48], [2, 1, 3 / 48], [-2, 2, 1 / 48], [-1, 2, 3 / 48], [0, 2, 5 / 48], [1, 2, 3 / 48], [2, 2, 1 / 48]], [[1, 0, 8 / 42], [2, 0, 4 / 42], [-2, 1, 2 / 42], [-1, 1, 4 / 42], [0, 1, 8 / 42], [1, 1, 4 / 42], [2, 1, 2 / 42], [-2, 2, 1 / 42], [-1, 2, 2 / 42], [0, 2, 4 / 42], [1, 2, 2 / 42], [2, 2, 1 / 42]], [[1, 0, .25], [2, 0, 4 / 32], [-2, 1, 2 / 32], [-1, 1, 4 / 32], [0, 1, .25], [1, 1, 4 / 32], [2, 1, 2 / 32]], [[1, 0, 5 / 32], [2, 0, 3 / 32], [-2, 1, 2 / 32], [-1, 1, 4 / 32], [0, 1, 5 / 32], [1, 1, 4 / 32], [2, 1, 2 / 32], [-1, 2, 2 / 32], [0, 2, 3 / 32], [1, 2, 2 / 32]], [[1, 0, .25], [2, 0, 3 / 16], [-2, 1, 1 / 16], [-1, 1, 2 / 16], [0, 1, 3 / 16], [1, 1, 2 / 16], [2, 1, 1 / 16]], [[1, 0, .5], [-1, 1, 1 / 4], [0, 1, 1 / 4]]],
    _ = `#version 300 es
${x.UNIFORM_GLSL}
uniform sampler2D uTex0;
out vec4 fragColor;
void main() {
  vec2 cell = floor(gl_FragCoord.xy);
  vec2 localC = U_PARAMS0.xy + (cell + 0.5) * U_PARAMS0.z;
  vec2 buf = vec2(
    U_M0.x * localC.x + U_M0.z * localC.y + U_M1.x,
    U_M0.y * localC.x + U_M0.w * localC.y + U_M1.y
  );
  vec2 uv = buf / vec2(textureSize(uTex0, 0));
  // cells outside the layer contribute nothing — transparent black keeps the
  // diffusion from bleeding invented colour inward from off-layer cells
  if (uv.x < 0.0 || uv.y < 0.0 || uv.x > 1.0 || uv.y > 1.0) {
    fragColor = vec4(0.0);
    return;
  }
  fragColor = texture(uTex0, uv);
}
`,
    S = `#version 300 es
${x.UNIFORM_GLSL}
${x.TO_LOCAL}
uniform sampler2D uTex0;
uniform sampler2D uTex1;
out vec4 fragColor;
void main() {
  vec2 dims = vec2(textureSize(uTex0, 0));
  vec4 orig = texture(uTex0, gl_FragCoord.xy / dims);
  // find this fragment's cell in the SAME local-space grid the diffusion ran
  // on, then read its center. uTex1 is NEAREST, so this is an exact lookup and
  // the whole block resolves to ONE color.
  vec2 lp = toLocal(gl_FragCoord.xy);
  vec2 cell = floor((lp - U_PARAMS0.yz) / max(U_PARAMS0.w, 0.0001));
  vec2 gridUV = clamp((cell + 0.5) / U_SIZE.xy, vec2(0.0), vec2(1.0));
  vec4 grid = texture(uTex1, gridUV);
  float amount = clamp(U_PARAMS0.x, 0.0, 1.0);
  // grid rgb is premultiplied by the BLOCK's alpha; renormalize to the
  // fragment's own alpha so the layer silhouette stays crisp
  vec3 gridC = grid.a > 0.0001 ? clamp(grid.rgb / grid.a, 0.0, 1.0) : vec3(0.0);
  fragColor = vec4(mix(orig.rgb, gridC * orig.a, amount * orig.a), orig.a);
}
`;
  e.s(["DITHER_APPLY_FRAG", 0, S, "DITHER_DIFFUSION_START", 0, 5, "DITHER_GRID_FRAG", 0, _, "runErrorDiffusion", 0, function (e, t, r, i, n, a) {
    let o = w[Math.min(Math.max(i - 5, 0), w.length - 1)],
      s = Math.max(n, 2) - 1,
      l = new Float32Array(t * r * 3);
    for (let i = 0, n = 0; i < t * r * 4; i += 4, n += 3) {
      let t = e[i + 3] / 255,
        r = t > .003 ? 1 / t : 0;
      if (a) {
        let t = (.299 * e[i] + .587 * e[i + 1] + .114 * e[i + 2]) / 255 * r;
        l[n] = l[n + 1] = l[n + 2] = t;
      } else l[n] = e[i] / 255 * r, l[n + 1] = e[i + 1] / 255 * r, l[n + 2] = e[i + 2] / 255 * r;
    }
    let u = a ? 1 : 3;
    for (let e = 0; e < r; e++) {
      let i = (1 & e) == 1;
      for (let n = 0; n < t; n++) {
        let f = i ? t - 1 - n : n,
          h = (e * t + f) * 3;
        for (let n = 0; n < u; n++) {
          let u = Math.min(Math.max(l[h + n], 0), 1),
            c = Math.round(u * s) / s,
            d = u - c;
          if (l[h + n] = c, a && (l[h + 1] = c, l[h + 2] = c), 0 !== d) for (let [s, u, h] of o) {
            let o = f + (i ? -s : s),
              c = e + u;
            if (o < 0 || o >= t || c >= r) continue;
            let p = (c * t + o) * 3;
            if (a) {
              let e = d * h;
              l[p] += e, l[p + 1] += e, l[p + 2] += e;
            } else l[p + n] += d * h;
          }
        }
      }
    }
    for (let i = 0, n = 0; i < t * r * 4; i += 4, n += 3) {
      let t = e[i + 3] / 255;
      e[i] = Math.round(Math.min(Math.max(l[n], 0), 1) * t * 255), e[i + 1] = Math.round(Math.min(Math.max(l[n + 1], 0), 1) * t * 255), e[i + 2] = Math.round(Math.min(Math.max(l[n + 2], 0), 1) * t * 255);
    }
  }], 20540);
}
