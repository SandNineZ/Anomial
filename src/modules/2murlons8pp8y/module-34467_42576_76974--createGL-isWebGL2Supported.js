// Recovered factory; IDs 34467, 42576, 76974, 76737, 22295. Original names not inferred.
// Bundle: out/_next/static/chunks/2murlons8pp8y.js
e => {
  "use strict";

  e.s(["createGL", 0, function (e, t = {}) {
    let r = e.getContext("webgl2", {
      alpha: !0,
      premultipliedAlpha: !0,
      antialias: !1,
      depth: !1,
      stencil: !1,
      preserveDrawingBuffer: t.preserveDrawingBuffer ?? !1
    });
    return r ? (r.disable(r.DEPTH_TEST), r.disable(r.BLEND), r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !1), r) : null;
  }, "isWebGL2Supported", 0, function () {
    if ("u" < typeof document) return !1;
    try {
      let e = document.createElement("canvas");
      return null !== e.getContext("webgl2");
    } catch {
      return !1;
    }
  }], 34467);
  var t = e.i(11814),
    r = e.i(8439);
  function i(e, r, n = 1024) {
    let a = r => (0, t.stutterQuantizedTime)(e, r),
      o = a(r),
      s = e.find(e => "ghosts" === e.effectId);
    if (!s) return [{
      time: o,
      intensity: 1
    }];
    let l = Math.max(0, Math.min(32, Math.round(s.params.numEchoes ?? 1))),
      u = Math.max(1, Math.min(64, Math.round(s.params.substeps ?? 1))),
      f = l * u,
      h = Math.min(f, n),
      c = f > 0 ? f / h : 1,
      d = s.params.startingIntensity ?? 1,
      p = Math.max(0, s.params.decay ?? 1);
    return Array.from({
      length: h + 1
    }, (e, r) => {
      let i = r * c / u;
      return {
        time: a(o + i * (0, t.echoTimeSeconds)(s)),
        intensity: d * Math.pow(p, i)
      };
    }).filter(e => e.intensity > 1e-4);
  }
  function n(e, t) {
    return `${e}@${t.toFixed(6)}`;
  }
  e.s(["MAX_BACKDROP_SAMPLES", 0, 24, "compSeekTimes", 0, function (e, a) {
    let o = [],
      s = [a];
    for (let l of e.layers) {
      if ((l.adjustment && l.visible && a >= l.inPoint && a < l.outPoint ? (0, t.evaluateLayerAt)(e, l, a).effects : []).some(e => "ghosts" === e.effectId)) {
        let r = [...s];
        for (let n of s) for (let a of i((0, t.evaluateLayerAt)(e, l, n).effects, n, 24)) r.some(e => 1e-9 > Math.abs(e - a.time)) || r.push(a.time);
        s = r;
      } else {
        let r = function (e, r, i) {
          if (!r.adjustment || !r.visible || i < r.inPoint || i >= r.outPoint) return null;
          let n = (0, t.evaluateLayerAt)(e, r, i).effects;
          return n.some(e => "stutter" === e.effectId) ? e => (0, t.stutterQuantizedTime)(n, e) : null;
        }(e, l, a);
        r && (s = function (e, t) {
          let r = [...e];
          for (let i of e) {
            if (r.length >= 4) break;
            let e = t(i);
            r.some(t => 1e-9 > Math.abs(t - e)) || r.push(e);
          }
          return r;
        }(s, r));
      }
      if ("video" !== l.type && "precomp" !== l.type) continue;
      let u = 0,
        f = new Set();
      for (let a of s) {
        if (a < l.inPoint || a >= l.outPoint) continue;
        let {
            el: s,
            sourceTime: h
          } = function (e, i, n) {
            let a = (0, t.evaluateLayerAt)(e, i, n),
              o = (0, t.stutterQuantizedTime)(a.effects, n),
              s = "video" === a.layer.type ? a.values.startTime : a.values.timeOffset;
            return {
              el: a,
              sourceTime: (0, r.precompSourceTime)(a.layer, s ?? 0, o)
            };
          }(e, l, a),
          c = (0, t.stutterQuantizedTime)(s.effects, a);
        for (let d of (o.push({
          layer: l,
          el: s,
          sourceTime: h,
          renderTime: a,
          sampleTime: c,
          variant: u++
        }), f.add(n(l.id, c)), i(s.effects, a))) {
          let i = n(l.id, d.time);
          if (f.has(i)) continue;
          f.add(i);
          let a = (0, t.evaluateLayerAt)(e, l, d.time),
            s = "video" === l.type ? a.values.startTime : a.values.timeOffset;
          o.push({
            layer: l,
            el: a,
            renderTime: d.time,
            sampleTime: d.time,
            variant: u++,
            sourceTime: (0, r.precompSourceTime)(l, s ?? 0, d.time)
          });
        }
      }
    }
    return o;
  }, "seekVariantKey", 0, n, "timeEffectSamples", 0, i], 42576);
  var a = e.i(85727),
    o = e.i(74699),
    s = e.i(91451);
  (0, a.setParentPointRemapper)(s.remapParentPointValue), (0, a.setTrackerSourceResolver)(o.trackerSourceValueAt), e.s([], 76974);
  var l = e.i(80316);
  function u(e, t, r, i) {
    return !(0, l.isSplicedPrecomp)(e.layer, i) || t + 1 >= 12 ? null : r.get(e.values.compId) ?? null;
  }
  e.s(["MAX_PRECOMP_DEPTH", 0, 12, "childCompTime", 0, function (e, t, i, n, a) {
    return (0, r.quantizeNestedTime)((0, r.precompSourceTime)(e, n, a), t.fps, i.fps);
  }, "expandCollapsed", 0, function e(i, n, a, o, s) {
    if (!i.some(e => u(e, o, s, n))) return i;
    let l = [];
    for (let f of i) {
      let i = u(f, o, s, n);
      if (!i) {
        l.push(f);
        continue;
      }
      let h = f.values.timeOffset ?? 0,
        c = e => (0, r.precompSourceTime)(f.layer, h, e),
        d = e => (0, r.quantizeNestedTime)(c(e), i.fps, n.fps),
        p = d(a),
        m = e => (0, t.collapsedGroupMatrix)(e === a ? f.matrix : (0, t.evaluateLayerAt)(n, f.layer, e).matrix, i.width, i.height),
        y = m(a);
      for (let r of e((0, t.evaluate)(i, p).layers, i, p, o + 1, s)) {
        let e = r.spliced;
        l.push({
          ...r,
          matrix: (0, t.matMul)(y, r.matrix),
          opacity: r.opacity * f.opacity,
          spliced: {
            comp: e?.comp ?? i,
            remap: e ? t => e.remap(c(t)) : c,
            remapQ: e ? t => e.remapQ(d(t)) : d,
            groupAt: e ? r => (0, t.matMul)(m(r), e.groupAt(c(r))) : m,
            baseTime: a,
            opacityScale: (e?.opacityScale ?? 1) * f.opacity,
            blurGroup: !!f.layer.motionBlur || !!e?.blurGroup
          }
        });
      }
    }
    return l;
  }, "layerBlurEnabled", 0, function (e) {
    return !!(e.layer.motionBlur || e.spliced?.blurGroup);
  }], 76737);
  var f = e.i(36873),
    h = e.i(44701);
  let c = `#version 300 es
${h.UNIFORM_GLSL}
uniform sampler2D uTex0;
uniform sampler2D uTex1;
uniform sampler2D uTex2;
out vec4 fragColor;
vec3 toLinear(vec3 c) {
  return mix(c / 12.92, pow((c + 0.055) / 1.055, vec3(2.4)), step(vec3(0.04045), c));
}
vec3 toDisplay(vec3 c) {
  c = max(c, vec3(0.0));
  return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(vec3(0.0031308), c));
}
vec3 decodeEnergy(vec3 c) { return U_PARAMS2.w > 0.5 ? c * c : c; }
vec4 encodeEnergy(vec3 c) {
  return vec4(U_PARAMS2.w > 0.5 ? sqrt(max(c, vec3(0.0))) : c, 1.0);
}
vec3 readEnergy(sampler2D tex, vec2 uv) {
  // Transparent borders must not repeat bright edge texels into the halo.
  vec2 size = vec2(textureSize(tex, 0));
  vec2 edge = clamp(min(uv, 1.0 - uv) * size + 0.5, 0.0, 1.0);
  return decodeEnergy(texture(tex, uv).rgb) * edge.x * edge.y;
}
vec3 tent(sampler2D tex, vec2 uv) {
  vec2 d = 1.0 / vec2(textureSize(tex, 0));
  if (U_PARAMS0.z < 0.5) {
    return (readEnergy(tex, uv) * 4.0 + readEnergy(tex, uv + d) + readEnergy(tex, uv - d)
      + readEnergy(tex, uv + vec2(d.x, -d.y)) + readEnergy(tex, uv + vec2(-d.x, d.y))) / 8.0;
  }
  if (U_PARAMS0.z > 2.5) {
    vec3 sum = vec3(0.0);
    for (int y = -2; y <= 2; y++) {
      float wy = y == 0 ? 6.0 : (abs(y) == 1 ? 4.0 : 1.0);
      for (int x = -2; x <= 2; x++) {
        float wx = x == 0 ? 6.0 : (abs(x) == 1 ? 4.0 : 1.0);
        sum += readEnergy(tex, uv + vec2(float(x), float(y)) * d * 0.75) * wx * wy;
      }
    }
    return sum / 256.0;
  }
  vec3 c = readEnergy(tex, uv) * 4.0;
  c += 2.0 * (readEnergy(tex, uv + vec2(d.x, 0.0)) + readEnergy(tex, uv - vec2(d.x, 0.0))
    + readEnergy(tex, uv + vec2(0.0, d.y)) + readEnergy(tex, uv - vec2(0.0, d.y)));
  c += readEnergy(tex, uv + d) + readEnergy(tex, uv - d)
    + readEnergy(tex, uv + vec2(d.x, -d.y)) + readEnergy(tex, uv + vec2(-d.x, d.y));
  return c / 16.0;
}
`,
    d = `${c}
void main() {
  vec4 source = texture(uTex0, gl_FragCoord.xy / U_SIZE.xy);
  vec3 light = toLinear(max(source.rgb, vec3(0.0)));
  // Maximum channel keeps saturated neon highlights eligible, unlike luminance-only gating.
  float brightness = max(light.r, max(light.g, light.b));
  float threshold = toLinear(vec3(U_PARAMS0.x)).r;
  float knee = max(threshold * U_PARAMS0.y, 0.00001);
  float soft = clamp(brightness - threshold + knee, 0.0, 2.0 * knee);
  soft = soft * soft / (4.0 * knee);
  float contribution = max(brightness - threshold, soft) / max(brightness, 0.00001);
  // Alpha enters the radiance once, never again during filtering or compositing.
  fragColor = encodeEnergy(light * source.a * contribution);
}
`,
    p = `${c}
void main() {
  vec2 uv = gl_FragCoord.xy / U_SIZE.xy;
  vec2 d = 1.0 / vec2(textureSize(uTex0, 0));
  vec3 c = (readEnergy(uTex0, uv + d * vec2(-1.0, -1.0))
    + readEnergy(uTex0, uv + d * vec2(1.0, -1.0))
    + readEnergy(uTex0, uv + d * vec2(-1.0, 1.0))
    + readEnergy(uTex0, uv + d * vec2(1.0, 1.0))) * 0.25;
  if (U_PARAMS0.z > 1.5) {
    // Overlapping 13-tap low-pass suppresses crawling on subpixel highlights.
    c *= 0.5;
    c += readEnergy(uTex0, uv) * 0.125;
    c += (readEnergy(uTex0, uv + d * vec2(-2.0, -2.0))
      + readEnergy(uTex0, uv + d * vec2(2.0, -2.0))
      + readEnergy(uTex0, uv + d * vec2(-2.0, 2.0))
      + readEnergy(uTex0, uv + d * vec2(2.0, 2.0))) * 0.03125;
    c += (readEnergy(uTex0, uv + d * vec2(-2.0, 0.0))
      + readEnergy(uTex0, uv + d * vec2(2.0, 0.0))
      + readEnergy(uTex0, uv + d * vec2(0.0, -2.0))
      + readEnergy(uTex0, uv + d * vec2(0.0, 2.0))) * 0.0625;
  }
  fragColor = encodeEnergy(c);
}
`,
    m = `${c}
void main() {
  vec2 uv = gl_FragCoord.xy / U_SIZE.xy;
  vec3 wide = tent(uTex0, uv);
  vec3 fine = readEnergy(uTex1, uv);
  fragColor = encodeEnergy(mix(fine, wide, U_PARAMS0.w));
}
`,
    y = `${c}
void main() {
  vec2 uv = gl_FragCoord.xy / U_SIZE.xy;
  vec4 base = texture(uTex1, uv);
  vec3 wide = U_PARAMS2.z > 0.5 ? tent(uTex0, uv) : readEnergy(uTex0, uv);
  vec3 glow = mix(readEnergy(uTex2, uv), wide, U_PARAMS0.w);
  float luminance = dot(glow, vec3(0.2126, 0.7152, 0.0722));
  glow = max(mix(vec3(luminance), glow, U_PARAMS1.z), vec3(0.0));
  glow *= U_PARAMS1.x * exp2(U_PARAMS1.y);
  if (U_PARAMS1.w > 0.5) base = vec4(0.0);
  // The compositor is straight-alpha / display-referred. Convert only at this boundary.
  vec3 emission = clamp(toDisplay(glow), 0.0, 1.0);
  float glowAlpha = max(emission.r, max(emission.g, emission.b));
  float alpha = base.a + (1.0 - base.a) * glowAlpha;
  vec3 premultiplied = clamp(toDisplay(toLinear(base.rgb * base.a) + glow), 0.0, 1.0);
  fragColor = alpha > 0.000001 ? vec4(clamp(premultiplied / alpha, 0.0, 1.0), alpha) : vec4(0.0);
}
`,
    g = (e, t, r, i, n) => {
      let a = e[t];
      return "number" == typeof a && Number.isFinite(a) ? Math.min(n, Math.max(i, a)) : r;
    };
  function b(e) {
    return {
      radius: g(e, "radius", 24, 0, 2e3),
      threshold: g(e, "threshold", .5, 0, 1),
      knee: g(e, "softKnee", .5, 0, 1),
      intensity: g(e, "intensity", 1, 0, 50),
      exposure: g(e, "exposure", 0, -10, 20),
      falloff: g(e, "falloff", .5, .05, 1),
      saturation: g(e, "saturation", 100, 0, 200) / 100,
      glowOnly: g(e, "glowOnly", 0, 0, 1) >= .5,
      quality: Math.round(g(e, "quality", 2, 0, 3))
    };
  }
  e.s(["GlowRenderer", 0, class {
    gl;
    pools;
    hdr;
    uniforms;
    constructor(e) {
      this.gl = e, this.pools = [], this.uniforms = new Float32Array(32), this.hdr = !!e.getExtension("EXT_color_buffer_float");
    }
    render(e, t, r, i, n, a, o) {
      let s = b(n),
        l = function (e, t, r, i) {
          let n = Math.log2(Math.max(1, 2 * r)),
            a = Math.min(12, Math.ceil(n)),
            o = Math.max(1, r / 4),
            s = [];
          for (let r = 0; r <= a; r++) {
            let l = 2 ** r / o,
              u = l < 1 ? l * l : i ** Math.log2(l);
            if (r === a && a > 0 && (u *= Math.min(1, n - (a - 1))), s.push({
              width: e,
              height: t,
              weight: u
            }), 1 === e && 1 === t) break;
            e = Math.max(1, Math.ceil(e / 2)), t = Math.max(1, Math.ceil(t / 2));
          }
          return s;
        }(r, i, s.radius * a, s.falloff);
      for (; this.pools.length > l.length;) this.pools.pop().destroy();
      let u = this.uniforms;
      u.fill(0), u[20] = s.threshold, u[21] = s.knee, u[22] = s.quality, u[24] = s.intensity, u[25] = s.exposure, u[26] = s.saturation, u[27] = +!!s.glowOnly, u[31] = +!this.hdr;
      let h = (e, t, r, i, n) => {
          let a = l[n];
          u[8] = a.width, u[9] = a.height, o(e, t, r, u, i, a);
        },
        c = [];
      try {
        for (let t = 0; t < l.length; t++) {
          let r = this.pools[t] ?? (this.pools[t] = new f.TexturePool(this.gl, this.hdr ? "rgba16f" : "rgba8"));
          r.setSize(l[t].width, l[t].height);
          let i = r.acquire();
          c.push(i), h(i, 0 === t ? "glare-prefilter" : "glare-downsample", 0 === t ? d : p, [0 === t ? e.texture : c[t - 1].texture], t);
        }
        let r = c[c.length - 1],
          i = l[l.length - 1].weight;
        for (let e = l.length - 2; e >= 1; e--) {
          let t = i + l[e].weight;
          u[23] = i / t;
          let n = this.pools[e].acquire();
          h(n, "glare-upsample", m, [r.texture, c[e].texture], e), this.pools[e + 1].release(r), this.pools[e].release(c[e]), r = n, i = t;
        }
        u[23] = l.length > 1 ? i / (i + l[0].weight) : 0, u[30] = +(l.length > 1), h(t, "glare-composite", y, [r.texture, e.texture, c[0].texture], 0);
      } finally {
        for (let e of this.pools) e.releaseAll();
      }
    }
    destroy() {
      for (let e of this.pools) e.destroy();
      this.pools = [];
    }
  }, "glowSettings", 0, b], 22295);
}
