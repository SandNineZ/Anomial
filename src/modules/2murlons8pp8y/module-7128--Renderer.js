// Recovered factory; IDs 7128. Original names not inferred.
// Bundle: out/_next/static/chunks/2murlons8pp8y.js
e => {
  "use strict";

  var t = e.i(61320),
    r = e.i(11814),
    i = e.i(42576),
    n = e.i(85727);
  e.i(76974);
  var a = e.i(76737),
    o = e.i(8439),
    s = e.i(39205),
    l = e.i(22295),
    u = e.i(82501),
    f = e.i(38589),
    h = e.i(971),
    c = e.i(74455),
    d = e.i(9900),
    p = e.i(36873),
    m = e.i(44701),
    y = e.i(33399),
    g = e.i(30340),
    b = e.i(42506),
    v = e.i(92826),
    x = e.i(18143),
    w = e.i(46990),
    _ = e.i(78898),
    S = e.i(53315),
    M = e.i(79702),
    E = e.i(62766),
    A = e.i(20540),
    T = e.i(14139),
    k = e.i(14171),
    P = e.i(5360),
    R = e.i(68630),
    F = e.i(5605),
    O = e.i(47944);
  const interpolationSample = `
uniform sampler2D uTex1;
float flowLuma(vec3 rgb){return dot(rgb,vec3(.2126,.7152,.0722));}
// Two-scale local Lucas-Kanade estimate. Regularization suppresses motion in flat areas.
vec2 refineFlow(vec2 uv,vec2 motion,vec2 px,float scale){
  float xx=.0004,xy=0.0,yy=.0004;vec2 rhs=vec2(0);
  for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){
    vec2 p=uv+vec2(i,j)*px*scale, q=p+motion*px;
    float a=flowLuma(texture(uTex0,p).rgb), b=flowLuma(texture(uTex1,q).rgb);
    vec2 grad=vec2(flowLuma(texture(uTex1,q+vec2(px.x*scale,0)).rgb)-b,flowLuma(texture(uTex1,q+vec2(0,px.y*scale)).rgb)-b);
    xx+=grad.x*grad.x; xy+=grad.x*grad.y; yy+=grad.y*grad.y; rhs+=grad*(a-b);
  }
  float det=max(xx*yy-xy*xy,1e-8);
  return motion+scale*clamp(vec2(yy*rhs.x-xy*rhs.y,xx*rhs.y-xy*rhs.x)/det,vec2(-2),vec2(2));
}
vec4 interpolatedVideo(vec2 uv){
  float phase=U_PARAMS0.z;vec2 shift=vec2(0);
  #ifdef FLOW
  vec2 px=1.0/vec2(textureSize(uTex0,0));
  vec2 coarse=refineFlow(uv,vec2(0),px,4.0);
  shift=refineFlow(uv,coarse,px,1.0)*px;
  #endif
  return mix(texture(uTex0,clamp(uv-phase*shift,0.0,1.0)),texture(uTex1,clamp(uv+(1.0-phase)*shift,0.0,1.0)),phase);
}`;
  const blendVideoShader=m.VIDEO_FRAG.replace("out vec4 fragColor;",interpolationSample+"\nout vec4 fragColor;")
    .replace("texture(uTex0, clamp(uv, vec2(0.0), vec2(1.0)))","interpolatedVideo(uv)");
  const flowVideoShader=blendVideoShader.replace("#version 300 es","#version 300 es\n#define FLOW 1");
  let C = {
      normal: 0,
      multiply: 1,
      screen: 2,
      overlay: 3,
      add: 4,
      darken: 5,
      lighten: 6,
      "color-burn": 7,
      "linear-burn": 8,
      "color-dodge": 9,
      "soft-light": 10,
      "hard-light": 11,
      "vivid-light": 12,
      "linear-light": 13,
      "pin-light": 14,
      "hard-mix": 15,
      difference: 16,
      exclusion: 17,
      subtract: 18,
      divide: 19,
      "darker-color": 20,
      "lighter-color": 21,
      hue: 22,
      saturation: 23,
      color: 24,
      luminosity: 25,
      dissolve: 26
    },
    I = {
      rectangle: 0,
      ellipse: 1,
      polygon: 2,
      star: 3
    };
  function B(e) {
    let [t, r, i, n, a, o] = e,
      s = t * n - r * i,
      l = Math.abs(s) > 1e-12 ? 1 / s : 0,
      u = n * l,
      f = -r * l,
      h = -i * l,
      c = t * l;
    return [u, f, h, c, -(u * a + h * o), -(f * a + c * o)];
  }
  let D = a.MAX_PRECOMP_DEPTH;
  const modCompoundFonts = e.i(86772);
  class U {
    gl;
    programs;
    pools = new Map();
    activePool;
    glowRenderer = null;
    compsById = new Map();
    nestedTextures = [];
    compoundBakes = new Map();
    compoundBakeKinds = new Map();
    compoundBakeBytes = 0;
    compoundBakeSources = null;
    clearCompoundBakes() {
      for (const {texture, fbo} of this.compoundBakes.values()) {
        this.gl.deleteTexture(texture);
        this.gl.deleteFramebuffer(fbo);
      }
      this.compoundBakes.clear();
      this.compoundBakeKinds.clear();
      this.compoundBakeBytes = 0;
      this.compoundBakeSources = null;
    }
    compoundBakeKind(comp, assets, seen = new Set()) {
      if (seen.has(comp.id)) return "live";
      if (this.compoundBakeKinds.has(comp.id)) return this.compoundBakeKinds.get(comp.id);
      seen.add(comp.id);
      let kind = "static";
      const animated = value => value && typeof value === "object" &&
        (value.keyframes?.length > 0 || Object.values(value).some(animated));
      const externallyDriven = value => value && typeof value === "object" &&
        (value.modifiers?.length > 0 || Object.values(value).some(externallyDriven));
      for (const layer of comp.layers) {
        if (layer.props.type === "audio") continue;
        if (externallyDriven(layer.transform) || externallyDriven(layer.props) || externallyDriven(layer.effects) ||
            layer.effects.some(effect => effect.enabled && ["audio-spectrum", "puppet"].includes(effect.effectId))) {
          kind = "live";
          break;
        }
        if (layer.props.type === "precomp") {
          const child = this.compsById.get(layer.props.precomp.compId);
          if (!child || this.compoundBakeKind(child, assets, seen) === "live") {
            kind = "live";
            break;
          }
        }
        const type = layer.props.type;
        if (type === "video" || type === "precomp" ||
            type === "image" && assets.find(asset => asset.id === layer.props.image.assetId)?.sequence ||
            layer.inPoint > 1e-8 || layer.outPoint < comp.duration - 1e-8 ||
            animated(layer.transform) || animated(layer.props) || animated(layer.effects) ||
            layer.effects.some(effect => effect.enabled && (!s.EFFECTS_BY_ID.has(effect.effectId) || s.EFFECTS_BY_ID.get(effect.effectId).timeDriven))) {
          kind = "frame";
        }
      }
      seen.delete(comp.id);
      this.compoundBakeKinds.set(comp.id, kind);
      return kind;
    }
    textCache;
    imageCache;
    pathCache;
    gradientShapes;
    masks;
    spectrumFx;
    videos;
    videoTextures = new Map();
    interpolationPairs = new Map();
    videoSourceKeys = new Map();
    videoLiveSourceKeys = new Map();
    compositeTime = null;
    onSourceReady = null;
    getTextSelection = null;
    frameIncomplete = !1;
    frameMissingSources = !1;
    publishOverlayMeshes = !1;
    publishedMeshLayers = new Set();
    resScale = 1;
    hdrWorking = !1;
    scaledMatrix(e) {
      let t = this.resScale;
      return 1 === t ? e : [e[0] * t, e[1] * t, e[2] * t, e[3] * t, e[4] * t, e[5] * t];
    }
    padOffset = null;
    groupMatrix = null;
    bufferMatrix(e) {
      let t = this.groupMatrix ? (0, r.matMul)(this.groupMatrix, e) : e,
        i = this.scaledMatrix(t);
      return this.padOffset ? [i[0], i[1], i[2], i[3], i[4] + this.padOffset.x, i[5] + this.padOffset.y] : i;
    }
    effectSpaceMatrix(e, r) {
      return (0, t.effectsUseCompSpace)(e.layer) ? [1, 0, 0, 1, r.width / 2, r.height / 2] : e.matrix;
    }
    scaledSize(e, t) {
      return {
        w: Math.max(2, Math.round(e * this.resScale)),
        h: Math.max(2, Math.round(t * this.resScale))
      };
    }
    constructor(e) {
      this.gl = e, this.programs = new d.ProgramCache(e), this.textCache = new k.TextSourceCache(e), this.imageCache = new g.ImageSourceCache(e), this.pathCache = new v.PathSourceCache(e), this.gradientShapes = new b.GradientShapeCache(e), this.masks = new v.MaskRasterizer(e), this.spectrumFx = new S.SpectrumRasterizer(e), this.videos = new O.VideoSourceManager({
        renderExrPreview: !1
      });
    }
    activeBlurOverride = null;
    backdropDepth = 0;
    blurSettings(e) {
      return this.activeBlurOverride ?? e.motionBlur;
    }
    getPool(e, t, r, i = "") {
      let n = `${e}x${t}@${r}${i}`,
        a = this.pools.get(n);
      this.modUsedPools?.add(n);
      return a || ((a = new p.TexturePool(this.gl, this.hdrWorking ? "rgba32f" : "rgba8")).setSize(e, t), this.pools.set(n, a)), a;
    }
    pass(e, t, r, i, n, a = {}) {
      let o = this.gl,
        {
          width: s,
          height: l
        } = this.activePool.size,
        u = null,
        f = a.width ?? s,
        h = a.height ?? l;
      e && "fbo" in e && !("texture" in e) ? (u = e.fbo, f = e.width, h = e.height) : e && "texture" in e && (u = e.fbo), o.bindFramebuffer(o.FRAMEBUFFER, u), o.viewport(0, 0, f, h);
      let c = this.programs.get(t, r);
      o.useProgram(c.program), c.uBlock && o.uniform4fv(c.uBlock, i.subarray(0, 32)), c.uFlipY && o.uniform1f(c.uFlipY, +!!a.flipY), void 0 !== n[0] && c.uTex0 && (o.activeTexture(o.TEXTURE0), o.bindTexture(o.TEXTURE_2D, n[0]), o.uniform1i(c.uTex0, 0)), void 0 !== n[1] && c.uTex1 && (o.activeTexture(o.TEXTURE1), o.bindTexture(o.TEXTURE_2D, n[1]), o.uniform1i(c.uTex1, 1)), void 0 !== n[2] && c.uTex2 && (o.activeTexture(o.TEXTURE2), o.bindTexture(o.TEXTURE_2D, n[2]), o.uniform1i(c.uTex2, 2)), o.drawArrays(o.TRIANGLES, 0, 3);
    }
    clearTarget(e) {
      let t = this.gl,
        {
          width: r,
          height: i
        } = this.activePool.size;
      t.bindFramebuffer(t.FRAMEBUFFER, e.fbo), t.viewport(0, 0, r, i), t.clearColor(0, 0, 0, 0), t.clear(t.COLOR_BUFFER_BIT);
    }
    baseUniforms(e, t, r, i, n) {
      let a = new Float32Array(32);
      return a[0] = e[0], a[1] = e[1], a[2] = e[2], a[3] = e[3], a[4] = e[4], a[5] = e[5], a[6] = i, a[7] = n, a[8] = t, a[9] = r, a;
    }
    premultipliedSource(e) {
      return e[20] = 1, e;
    }
    applyFiltering(e, t, r = !1) {
      let i = this.gl,
        n = t ? i.NEAREST : i.LINEAR;
      i.bindTexture(i.TEXTURE_2D, e), i.texParameteri(i.TEXTURE_2D, i.TEXTURE_MIN_FILTER, r && !t ? i.LINEAR_MIPMAP_LINEAR : n), i.texParameteri(i.TEXTURE_2D, i.TEXTURE_MAG_FILTER, n);
    }
    videoUploadStamps = new Map();
    preparedVideoKeys = new Set();
    videoTexture(e, t, r = e) {
      let i = this.videoTextures.get(e),
        n = !1;
      i || (i = (0, p.createSourceTexture)(this.gl), this.videoTextures.set(e, i), n = !0);
      let a = this.videos.frameStampOf(r);
      if (n || null === a || this.videoUploadStamps.get(e) !== a) {
        let n = this.videos.hdrFrameOf(r);
        n ? (0, p.uploadFloatSource)(this.gl, i, n.width, n.height, n.data) : (0, p.uploadSource)(this.gl, i, t), null !== a && this.videoUploadStamps.set(e, a);
      }
      return i;
    }
    
    modCostEnter(layer,effect) {
      const token={layer,effect,start:performance.now(),child:0};this.modCostFrame.stack.push(token);return token;
    }
    modCostLeave(token) {
      const frame=this.modCostFrame;if(!frame)return;
      const elapsed=performance.now()-token.start,exclusive=Math.max(0,elapsed-token.child);
      frame.stack.pop();const parent=frame.stack.at(-1);if(parent)parent.child+=elapsed;
      const accumulate=(map,id,name)=>{const entry=map.get(id);if(entry)entry.ms+=exclusive;else map.set(id,{id,name,ms:exclusive})};
      accumulate(frame.layers,token.layer.id,token.layer.name);
      if(token.effect)accumulate(frame.effects,token.layer.id+':'+token.effect.instanceId,token.layer.name+' / '+(s.EFFECTS_BY_ID.get(token.effect.effectId)?.name??token.effect.effectId));
    }
    modCostPublish() {
      const frame=this.modCostFrame,now=performance.now();
      const window=this.modCostWindow??={compId:frame.compId,start:now,frames:0,layers:new Map(),effects:new Map()};
      window.frames++;
      for(const kind of ['layers','effects'])for(const [id,row] of frame[kind]){const current=window[kind].get(id);if(current)current.ms+=row.ms;else window[kind].set(id,{...row})}
      if(now-window.start<750&&window.frames<120)return;
      const rows=kind=>[...window[kind].values()].map(row=>({...row,ms:row.ms/window.frames})).sort((a,b)=>b.ms-a.ms);
      globalThis.AnimoiaPlayback?.update({costProfile:{compId:frame.compId,frames:window.frames,layers:rows('layers'),effects:rows('effects')}});
      this.modCostWindow=null;
    }
rasterize(e, n, a, o, l, u, f, h) {
      const modCostToken=this.modCostFrame?this.modCostEnter(n.layer):null;
      try {

      if (1e-9 > Math.abs(n.matrix[0] * n.matrix[3] - n.matrix[1] * n.matrix[2])) return !1;
      let d = B(this.bufferMatrix(n.matrix)),
        {
          layer: p,
          values: y
        } = n;
      switch (p.type) {
        case "shape":
        case "connector":
        case "convexHull":
          {
            let r = (0, t.isShapeLike)(p) ? p.props.shape : void 0,
              i = {
                trimStart: y.trimStart ?? 0,
                trimEnd: y.trimEnd ?? 100,
                trimOffset: y.trimOffset ?? 0,
                dash: y.dash ?? 0,
                dashGap: y.dashGap ?? 0,
                dashOffset: y.dashOffset ?? 0,
                taperStart: y.taperStart ?? 0,
                taperEnd: y.taperEnd ?? 0,
                taperStartWidth: y.taperStartWidth ?? 0,
                taperEndWidth: y.taperEndWidth ?? 0,
                taperStartEase: y.taperStartEase ?? 0,
                taperEndEase: y.taperEndEase ?? 0,
                gradientOffset: y.gradientOffset ?? 0
              },
              o = r?.strokePaint?.type === "path" && 0 !== i.gradientOffset,
              l = ((0, F.strokeExtrasActive)(i) || o) && y.strokeWidth > .01,
              u = n.effects.filter(e => s.EFFECTS_BY_ID.get(e.effectId)?.pathOnly),
              f = "path" === y.kind ? y.path : void 0;
            if (u.length > 0) {
              if (!f) {
                f = (0, _.shapeToBezierPath)(y.kind, {
                  x: 0,
                  y: 0
                }, y.size, {
                  points: Math.round(y.points),
                  innerRatio: y.innerRadius,
                  phaseDeg: y.phase || 0
                });
                let e = y.cornerRadius;
                "rectangle" === y.kind && e > 0 && (f = (0, w.roundCorners)(f, e));
              }
              for (let e of u) f = (0, w.applyPathEffect)(f, e.effectId, e.params);
            }
            if (f || "path" === y.kind) {
              let t = f;
              if (!t) return !1;
              let o = {
                  path: t,
                  fill: y.fill,
                  stroke: y.stroke,
                  strokeWidth: y.strokeWidth,
                  fillPaint: r?.fillPaint,
                  strokePaint: r?.strokePaint,
                  cap: r?.strokeCap,
                  join: r?.strokeJoin,
                  ...(l ? {
                    extras: i
                  } : {})
                },
                s = this.pathCache.get(p.id, o, (0, R.matrixScale)(this.bufferMatrix(n.matrix)));
              if (!s) return this.frameIncomplete = !0, !1;
              let u = [n.matrix[0], n.matrix[1], n.matrix[2], n.matrix[3], n.matrix[0] * s.cx + n.matrix[2] * s.cy + n.matrix[4], n.matrix[1] * s.cx + n.matrix[3] * s.cy + n.matrix[5]],
                h = this.baseUniforms(B(this.bufferMatrix(u)), s.width, s.height, a.width, a.height);
              return this.applyFiltering(s.texture, !1 === p.rasterize), this.pass(e, "textured", m.TEXTURED_FRAG, this.premultipliedSource(h), [s.texture]), !0;
            }
            let h = y.size,
              c = y.fill,
              g = y.stroke,
              b = y.strokeWidth > .01 && g.a > .001 && r?.strokePaint?.type !== "none";
            if ((0, F.isGradientPaint)(r?.fillPaint) || (0, F.isGradientPaint)(r?.strokePaint) || l || b && "ellipse" !== y.kind) {
              let t = {
                  kind: y.kind,
                  w: Math.max(1, h.x),
                  h: Math.max(1, h.y),
                  fill: c,
                  stroke: g,
                  strokeWidth: y.strokeWidth,
                  cornerRadius: y.cornerRadius,
                  points: Math.round(y.points),
                  innerRadius: y.innerRadius,
                  phase: y.phase || 0,
                  fillPaint: r?.fillPaint,
                  strokePaint: r?.strokePaint,
                  cap: r?.strokeCap,
                  join: r?.strokeJoin,
                  ...(l ? {
                    extras: i
                  } : {})
                },
                o = this.gradientShapes.get(p.id, t, (0, R.matrixScale)(this.bufferMatrix(n.matrix)));
              if (!o) return this.frameIncomplete = !0, !1;
              let s = this.baseUniforms(d, o.width, o.height, a.width, a.height);
              return this.applyFiltering(o.texture, !1 === p.rasterize), this.pass(e, "textured", m.TEXTURED_FRAG, this.premultipliedSource(s), [o.texture]), !0;
            }
            let v = r?.fillPaint?.type === "none",
              x = r?.strokePaint?.type === "none",
              S = this.baseUniforms(d, h.x, h.y, a.width, a.height);
            return S[10] = I[y.kind] ?? 0, S[12] = c.r, S[13] = c.g, S[14] = c.b, S[15] = v ? 0 : c.a, S[16] = g.r, S[17] = g.g, S[18] = g.b, S[19] = x ? 0 : g.a, S[20] = y.cornerRadius, S[21] = y.strokeWidth, S[22] = Math.round(y.points), S[23] = y.innerRadius, S[24] = (y.phase || 0) * Math.PI / 180, this.pass(e, "shape", m.SHAPE_FRAG, S, []), !0;
          }
        case "solid":
          {
            let t = y.color,
              r = "solid" === p.props.type ? p.props.solid : void 0,
              i = r?.colorPaint,
              n = r?.size?.x ?? a.width,
              o = r?.size?.y ?? a.height;
            if ((0, F.isGradientPaint)(i)) {
              let r = this.gradientShapes.get(p.id, {
                kind: "rectangle",
                w: n,
                h: o,
                fill: t,
                stroke: {
                  r: 0,
                  g: 0,
                  b: 0,
                  a: 0
                },
                strokeWidth: 0,
                cornerRadius: 0,
                points: 3,
                innerRadius: .5,
                phase: 0,
                fillPaint: i
              });
              if (!r) return this.frameIncomplete = !0, !1;
              let s = this.baseUniforms(d, r.width, r.height, a.width, a.height);
              return this.applyFiltering(r.texture, !1 === p.rasterize), this.pass(e, "textured", m.TEXTURED_FRAG, this.premultipliedSource(s), [r.texture]), !0;
            }
            let s = this.baseUniforms(d, n, o, a.width, a.height);
            return s[10] = 0, s[12] = t.r, s[13] = t.g, s[14] = t.b, s[15] = i?.type === "none" ? 0 : t.a, this.pass(e, "shape", m.SHAPE_FRAG, s, []), !0;
          }
        case "text":
          {
            let t = (0, P.textStyleFor)(n, n.effects.length > 0 ? null : this.getTextSelection?.(p.id) ?? null);
            n.effects.length > 0 && (0, c.applyTextAnimators)(t, n.effects, n.spliced ? n.spliced.remap(l) : l, (n.spliced?.comp ?? a).fps, this.textPathResolver(n, a, l));
            let r = this.textCache.get(p.id, t, (0, R.matrixScale)(this.bufferMatrix(n.matrix)));
            if (!r) return this.frameIncomplete = !0, !1;
            let i = this.baseUniforms(d, r.width, r.height, a.width, a.height);
            return this.applyFiltering(r.texture, !1 === p.rasterize), this.pass(e, "textured", m.TEXTURED_FRAG, this.premultipliedSource(i), [r.texture]), !0;
          }
        case "image":
          {
            let t = o.find(e => e.id === y.assetId);
            if (!t) return !1;
            let r = !!t.vector && !!p.continuousRaster,
              i = this.imageCache.get(t.id, t.objectUrl, () => this.onSourceReady?.(), r, t.hdr?.format === "exr");
            if (!i) return this.frameMissingSources = this.frameIncomplete = !0, !1;
            let n = this.baseUniforms(d, i.width, i.height, a.width, a.height);
            return this.applyFiltering(i.texture, !t.vector && !1 === p.rasterize, i.mipmapped), n[21] = +!!i.linear, this.pass(e, "textured", m.TEXTURED_FRAG, this.premultipliedSource(n), [i.texture]), !0;
          }
        case "video":
          {
            let t = o.find(e => e.id === y.assetId);
            if (!t) return !1;
            let r = h ?? this.compositeTime ?? l,
              s = n.spliced ? void 0 !== h ? n.spliced.remap(r) : n.spliced.remapQ(r) : r,
              u = this.videoSourceKeys.get((0, i.seekVariantKey)(p.id, s)) ?? this.videoLiveSourceKeys.get(p.id) ?? t.id,
              f = this.preparedVideoKeys.has(u) ? this.videoTextures.get(u) : void 0;
            if (!f) return this.frameMissingSources = this.frameIncomplete = !0, !1;
            let c = this.baseUniforms(d, t.width, t.height, a.width, a.height);
            if (n.stabilizeSample) {
              let e = B(n.stabilizeSample);
              c[24] = e[0], c[25] = e[1], c[26] = e[2], c[27] = e[3], c[28] = e[4], c[29] = e[5], c[30] = 1;
            }
            c[21] = +(t.hdr?.format === "exr");
            this.applyFiltering(f, !1 === p.rasterize);
            const pair=this.interpolationPairs.get(u), next=pair&&this.preparedVideoKeys.has(pair.key)&&this.videoTextures.get(pair.key);
            if(next){
              c[22]=pair.phase;this.applyFiltering(next,!1===p.rasterize);
              this.pass(e,pair.flow?"video-optical-flow":"video-frame-blend",pair.flow?flowVideoShader:blendVideoShader,this.premultipliedSource(c),[f,next]);
            }else this.pass(e,"video",m.VIDEO_FRAG,this.premultipliedSource(c),[f]);
            return true;
          }
        case "precomp":
          {
            let t = this.compsById.get(y.compId);
            if (!t || f >= D) return !1;
            let i = n.spliced ? n.spliced.remap(h ?? l) : h ?? l,
              s = this.childCompTime(p, t, n.spliced?.comp ?? a, y.timeOffset, i),
              c = this.blurSettings(a),
              g = c?.enabled && p.motionBlur && !t.motionBlur?.enabled ? c : null;
            if (p.continuousRaster) {
              let i,
                a = (0, r.collapsedGroupMatrix)(n.matrix, t.width, t.height),
                l = this.groupMatrix,
                h = this.activeBlurOverride;
              this.groupMatrix = l ? (0, r.matMul)(l, a) : a, this.activeBlurOverride = g ?? h;
              try {
                i = this.compositeCompInner(t, o, s, u, f + 1);
              } finally {
                this.groupMatrix = l, this.activeBlurOverride = h;
              }
              let c = new Float32Array(32),
                d = this.activePool.size;
              return c[8] = d.width, c[9] = d.height, this.pass(e, "group-copy", m.COPY_FRAG, c, [i.texture]), this.activePool.release(i), !0;
            }
            let b = this.renderNested(t, o, s, u, f + 1, g),
              v = this.baseUniforms(d, t.width, t.height, a.width, a.height);
            return this.applyFiltering(b, !1), this.pass(e, "textured", m.TEXTURED_FRAG, v, [b]), !0;
          }
        case "audio":
          return !1;
      }
    
      } finally {if(modCostToken)this.modCostLeave(modCostToken)}
}
    effectParamsAnimated(e) {
      for (let t of e.effects ?? []) if (t.enabled) {
        if (s.EFFECTS_BY_ID.get(t.effectId)?.timeDriven) return !0;
        for (let e of Object.keys(t.params)) {
          let r = t.params[e];
          if (r && ((r.keyframes?.length ?? 0) > 0 || (r.modifiers?.length ?? 0) > 0)) return !0;
        }
      }
      return !1;
    }
    runEffectsMotionBlur(e, t, r, i, n, a) {
      let o = this.blurSettings(r),
        l = 1 / (r.fps > 0 ? r.fps : 30),
        u = Math.max(2, Math.min(64, Math.round(o.samples ?? 16))),
        f = Math.max(0, o.shutterAngle ?? 180) / 360 * l,
        h = (o.shutterPhase ?? 0) / 360 * l,
        c = t.effects.filter(e => s.EFFECTS_BY_ID.get(e.effectId)?.postMotionBlur),
        d = t.effects.some(e => !s.EFFECTS_BY_ID.get(e.effectId)?.postMotionBlur),
        p = null,
        y = 0;
      if (d) for (let o = 0; o < u; o++) {
        let l = n + h + ((o + .5) / u - .5) * f,
          c = new Set(t.effects.map(e => e.instanceId)),
          d = this.reEval(t, r, l).effects.filter(e => c.has(e.instanceId) && !s.EFFECTS_BY_ID.get(e.effectId)?.postMotionBlur),
          g = {
            ...t,
            effects: d
          },
          b = this.runEffects(e, g, r, i, l, a);
        if (b === e) {
          p && this.activePool.release(p), p = null;
          break;
        }
        if (y++, null === p) p = b;else {
          let e = this.activePool.acquire(),
            t = new Float32Array(32);
          t[20] = 1 / y, this.pass(e, "mb-accum", m.MOTION_BLUR_ACCUM_FRAG, t, [b.texture, p.texture]), this.activePool.release(b), this.activePool.release(p), p = e;
        }
      }
      let g = p ?? e;
      if (c.length > 0) {
        let o = this.runEffects(g, {
          ...t,
          effects: c
        }, r, i, n, a);
        o !== g && (g !== e && this.activePool.release(g), g = o);
      }
      return g;
    }
    blurSweepMatters(e, t, r, i) {
      return !!this.effectParamsAnimated(e.layer) || !("precomp" === e.layer.type || e.spliced?.blurGroup && !e.layer.motionBlur) || this.transformSweeps(e, t, r, i);
    }
    transformSweeps(e, t, r, i) {
      let n = t.fps > 0 ? t.fps : 30,
        a = Math.max(0, i.shutterAngle ?? 180) / 360 / n,
        o = (i.shutterPhase ?? 0) / 360 / n,
        s = this.reEval(e, t, r + o - a / 2, r).matrix,
        l = this.reEval(e, t, r + o + a / 2, r).matrix;
      return s.some((e, t) => Math.abs(e - l[t]) > 1e-4);
    }
    adjustmentCoverage(e, t, r, i, n, a, o, s) {
      let l = 1 / (r.fps > 0 ? r.fps : 30),
        u = Math.max(2, Math.min(64, Math.round(s.samples ?? 16))),
        f = Math.max(0, s.shutterAngle ?? 180) / 360 * l,
        h = (s.shutterPhase ?? 0) / 360 * l,
        c = null,
        d = 0;
      for (let s = 0; s < u; s++) {
        let l = n + h + ((s + .5) / u - .5) * f,
          p = this.reEval(e, r, l, n);
        if (1e-9 > Math.abs(p.matrix[0] * p.matrix[3] - p.matrix[1] * p.matrix[2])) continue;
        let y = this.activePool.acquire();
        if (this.clearTarget(y), !this.rasterize(y, p, r, i, l, a, o)) {
          this.activePool.release(y);
          continue;
        }
        let g = y;
        if (t.length > 0) {
          let e = p.effects.filter(e => "mask" === e.effectId),
            t = e.length > 0 ? this.penMaskAlpha(p, e) : null;
          if (t) {
            let e = this.activePool.acquire(),
              r = new Float32Array(32);
            r[20] = 0, r[21] = 1, this.pass(e, "matte", m.MATTE_FRAG, r, [g.texture, t]), this.activePool.release(g), g = e;
          }
        }
        if (d++, null === c) c = g;else {
          let e = this.activePool.acquire(),
            t = new Float32Array(32);
          t[20] = 1 / d, this.pass(e, "mb-accum", m.MOTION_BLUR_ACCUM_FRAG, t, [g.texture, c.texture]), this.activePool.release(g), this.activePool.release(c), c = e;
        }
      }
      return c;
    }
    blurSubTimes(e, t, r) {
      let i = 1 / (t.fps > 0 ? t.fps : 30),
        n = Math.max(2, Math.min(64, Math.round(r.samples ?? 16))),
        a = Math.max(0, r.shutterAngle ?? 180) / 360 * i,
        o = (r.shutterPhase ?? 0) / 360 * i,
        s = [];
      for (let t = 0; t < n; t++) {
        let r = (t + .5) / n - .5;
        s.push(e + o + r * a);
      }
      return s;
    }
    blurAverage(e, t) {
      let r = null,
        i = 0;
      for (let n of e) {
        let e = t(n);
        if (!e) continue;
        if (i++, null === r) {
          r = e;
          continue;
        }
        let a = this.activePool.acquire(),
          o = new Float32Array(32);
        o[20] = 1 / i, this.pass(a, "mb-accum", m.MOTION_BLUR_ACCUM_FRAG, o, [e.texture, r.texture]), this.activePool.release(e), this.activePool.release(r), r = a;
      }
      return r;
    }
    rasterizeMotionBlur(e, t, r, i, n, a, o = !1) {
      let l = this.blurSettings(t),
        u = "precomp" === e.layer.type ? i : void 0,
        f = this.blurAverage(this.blurSubTimes(i, t, l), l => {
          let f = this.reEval(e, t, l, i),
            h = o ? this.centerInstanceLayer(f, t, r) : f;
          if (1e-9 > Math.abs(h.matrix[0] * h.matrix[3] - h.matrix[1] * h.matrix[2])) return null;
          let c = h.effects.filter(e => !s.EFFECTS_BY_ID.get(e.effectId)?.postMotionBlur),
            d = {
              ...h,
              effects: c
            };
          if (c.some(e => s.EFFECTS_BY_ID.get(e.effectId)?.padded)) return this.renderPadded(d, t, r, l, n, a, ":mbpad", u);
          let p = this.activePool.acquire();
          if (this.clearTarget(p), !this.rasterize(p, h, t, r, l, n, a, u)) return this.activePool.release(p), null;
          let m = this.runEffects(p, d, t, r, l, n);
          return m !== p && this.activePool.release(p), m;
        });
      if (f) {
        let a = e.effects.filter(e => s.EFFECTS_BY_ID.get(e.effectId)?.postMotionBlur);
        if (a.length > 0) {
          let o = this.runEffects(f, {
            ...e,
            effects: a
          }, t, r, i, n);
          o !== f && (this.activePool.release(f), f = o);
        }
      }
      return f;
    }
    rasterizeTimeFx(e, t, n, a, o, l, u) {
      let f = (0, r.stutterQuantizedTime)(e.effects, a),
        h = e => e.filter(e => !s.EFFECTS_BY_ID.get(e.effectId)?.timeEffect),
        c = (r, i, a = r) => {
          let u = this.reEval(e, t, r, a);
          if (1e-9 > Math.abs(u.matrix[0] * u.matrix[3] - u.matrix[1] * u.matrix[2])) return null;
          let f = new Set(i.map(e => e.instanceId)),
            h = u.effects.filter(e => f.has(e.instanceId)),
            c = {
              ...u,
              effects: h
            };
          if (h.some(e => s.EFFECTS_BY_ID.get(e.effectId)?.padded)) return this.renderPadded(c, t, n, r, o, l, ":timepad", a);
          let d = this.activePool.acquire();
          if (this.clearTarget(d), !this.rasterize(d, u, t, n, r, o, l, a)) return this.activePool.release(d), null;
          let p = this.runEffects(d, c, t, n, r, o);
          return p !== d && this.activePool.release(d), p;
        },
        d = (r, i) => {
          if (!u) return c(r, i);
          let a = this.reEval(e, t, r);
          if (!this.blurSweepMatters(a, t, r, u)) return c(r, i);
          let l = i.filter(e => !s.EFFECTS_BY_ID.get(e.effectId)?.postMotionBlur),
            f = i.filter(e => s.EFFECTS_BY_ID.get(e.effectId)?.postMotionBlur),
            h = this.blurAverage(this.blurSubTimes(r, t, u), e => c(e, l, r));
          if (h && f.length > 0) {
            let e = new Set(f.map(e => e.instanceId)),
              i = a.effects.filter(t => e.has(t.instanceId)),
              s = this.runEffects(h, {
                ...a,
                effects: i
              }, t, n, r, o);
            s !== h && (this.activePool.release(h), h = s);
          }
          return h;
        },
        p = e.effects.findIndex(e => "ghosts" === e.effectId);
      if (p < 0) return d(f, h(e.effects));
      let y = e.effects[p],
        g = h(e.effects.slice(0, p)),
        b = h(e.effects.slice(p + 1)),
        v = y.params.operator ?? 0,
        x = null,
        w = 0;
      for (let {
        time: t,
        intensity: r
      } of (0, i.timeEffectSamples)(e.effects, a)) {
        let e = d(t, g);
        if (e) {
          w++;
          let t = new Float32Array(32);
          if (null === x) {
            let i = this.activePool.acquire();
            this.clearTarget(i), x = this.activePool.acquire(), t[20] = 0, t[21] = r, this.pass(x, "echo-combine", m.ECHO_COMBINE_FRAG, t, [e.texture, i.texture]), this.activePool.release(i);
          } else {
            let i = this.activePool.acquire();
            t[20] = v, t[21] = r, t[22] = 1 / w, this.pass(i, "echo-combine", m.ECHO_COMBINE_FRAG, t, [e.texture, x.texture]), this.activePool.release(x), x = i;
          }
          this.activePool.release(e);
        }
      }
      if (!x) return null;
      if (b.length > 0) {
        let r = this.reEval(e, t, f),
          i = new Set(b.map(e => e.instanceId)),
          a = r.effects.filter(e => i.has(e.instanceId)),
          s = this.runEffects(x, {
            ...r,
            effects: a
          }, t, n, f, o);
        s !== x && (this.activePool.release(x), x = s);
      }
      return x;
    }
    mapLayerStack = new Set();
    centerInstanceLayer(e, t, r) {
      let {
          center: i
        } = this.localContentRect(e, t, r),
        {
          width: n,
          height: a
        } = this.activePool.size,
        o = B(this.bufferMatrix([1, 0, 0, 1, 0, 0])),
        s = o[0] * n / 2 + o[2] * a / 2 + o[4],
        l = o[1] * n / 2 + o[3] * a / 2 + o[5],
        [u, f, h, c] = e.matrix;
      return {
        ...e,
        matrix: [u, f, h, c, s - u * i.x - h * i.y, l - f * i.x - c * i.y]
      };
    }
    rasterizeMapLayer(e, t, r, i, n, o, l, u = !1) {
      if (!e || e === t.layer.id || this.mapLayerStack.has(e)) return null;
      let f = t.spliced,
        h = (f?.comp ?? r).layers.find(t => t.id === e);
      if (!h) return null;
      let c = f ? f.remap(n) : n;
      if (c < h.inPoint || c >= h.outPoint) return null;
      this.mapLayerStack.add(e);
      try {
        let e = this.evalSpliced(h, f, r, n),
          c = u ? this.centerInstanceLayer(e, r, i) : e;
        if (l) {
          let e = f?.opacityScale ?? 1;
          if (l.opacity = e > 0 ? c.opacity / e : 0, l.rect) {
            let e = this.localContentRect(c, r, i),
              t = this.bufferMatrix(c.matrix),
              n = e.size.x / 2,
              a = e.size.y / 2,
              o = 1 / 0,
              s = 1 / 0,
              u = -1 / 0,
              f = -1 / 0;
            for (let [r, i] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
              let l = e.center.x + r * n,
                h = e.center.y + i * a,
                c = t[0] * l + t[2] * h + t[4],
                d = t[1] * l + t[3] * h + t[5];
              c < o && (o = c), c > u && (u = c), d < s && (s = d), d > f && (f = d);
            }
            let {
                width: h,
                height: d
              } = this.activePool.size,
              p = Math.max(0, Math.min(o, h)),
              m = Math.max(0, Math.min(s, d)),
              y = Math.max(0, Math.min(u, h)),
              g = Math.max(0, Math.min(f, d));
            l.rect = {
              x: p,
              y: m,
              w: Math.max(0, y - p),
              h: Math.max(0, g - m)
            };
          }
        }
        if (c.effects.some(e => "mask" !== e.effectId && s.EFFECTS_BY_ID.get(e.effectId)?.padded)) return this.renderPadded(c, r, i, n, o, this.mapLayerStack.size, ":mappad");
        if (this.blurSettings(r)?.enabled && (0, a.layerBlurEnabled)(c) && !(0, a.layerBlurEnabled)(t)) return this.rasterizeMotionBlur(c, r, i, n, o, this.mapLayerStack.size, u);
        let d = this.activePool.acquire();
        if (this.clearTarget(d), !this.rasterize(d, c, r, i, n, o, 0)) return this.activePool.release(d), null;
        let p = this.runEffects(d, c, r, i, n, o);
        return p !== d && this.activePool.release(d), p;
      } finally {
        this.mapLayerStack.delete(e);
      }
    }
    runEffects(e, r, i, n, a = 0, o = "scrub", f) {
      const modCostToken=this.modCostFrame?this.modCostEnter(r.layer):null;
      try {

      let h = e,
        c = !1;
      for (let d = 0; d < r.effects.length; d++) {
        const modEffectToken=this.modCostFrame?this.modCostEnter(r.layer,r.effects[d]):null;
        try {

        let p,
          y = r.effects[d];
        if (f?.effectIndex === d && (p = B(this.bufferMatrix(this.effectSpaceMatrix(r, i))), this.padOffset = f.outputPad), "mask" === y.effectId) {
          if (c) continue;
          c = !0;
          let t = [],
            i = `${r.layer.id}:${y.instanceId}`;
          for (let e of r.effects) {
            if ("mask" !== e.effectId) continue;
            let r = e.params;
            t.push({
              path: r.path ?? {
                closed: !1,
                vertices: []
              },
              emptyIsTransparent: 1 === r.emptyIsTransparent,
              position: r.position,
              scale: r.scale,
              lineMode: r.lineMode,
              rotation: r.rotation,
              mode: r.mode ?? 0,
              feather: r.feather ?? 0,
              opacity: r.opacity ?? 100,
              expansion: r.expansion ?? 0,
              inverted: r.inverted ?? 0
            });
          }
          let {
              width: n,
              height: a
            } = this.activePool.size,
            o = this.masks.get(i, t, this.bufferMatrix(r.matrix), n, a);
          if (!o) continue;
          let s = this.activePool.acquire(),
            l = new Float32Array(32);
          l[20] = 0, l[21] = 1, this.pass(s, "matte", m.MATTE_FRAG, l, [h.texture, o.texture]), h !== e && this.activePool.release(h), h = s;
          continue;
        }
        if ("audio-spectrum" === y.effectId) {
          let t = this.runAudioSpectrum(y, r, i, n, a, h);
          t && (h !== e && this.activePool.release(h), h = t);
          continue;
        }
        if ("puppet" === y.effectId) {
          let t = this.runPuppet(y, r, i, n, a, h);
          t && (h !== e && this.activePool.release(h), h = t);
          continue;
        }
        if ("mesh-warp" === y.effectId) {
          let t = this.runMeshWarp(y, r, i, n, h);
          t && (h !== e && this.activePool.release(h), h = t);
          continue;
        }
        if ("dither" === y.effectId && y.params.type >= A.DITHER_DIFFUSION_START) {
          let t = this.runDitherDiffusion(y, r, h);
          t && (h !== e && this.activePool.release(h), h = t);
          continue;
        }
        if ("sand" === y.effectId && 1 === Math.round(Number(y.params.mode)) && !y.params._instanceCount) {
          let t = (0, u.particleSourceIds)(y.params).filter(e => e !== r.layer.id && i.layers.some(t => t.id === e && "audio" !== t.props.type));
          if (t.length > 0) {
            let s = null;
            for (let [e, l] of t.entries()) {
              let u = {
                  ...y,
                  params: {
                    ...y.params,
                    instanceLayer: l,
                    _instanceIndex: e,
                    _instanceCount: t.length
                  }
                },
                f = this.runEffects(h, {
                  ...r,
                  effects: [u]
                }, i, n, a, o);
              if (s) {
                let e = this.activePool.acquire();
                this.composite(s, f, e, 1, "normal"), this.activePool.release(s), f !== h && this.activePool.release(f), s = e;
              } else s = f;
            }
            s && s !== h && (h !== e && this.activePool.release(h), h = s);
            continue;
          }
        }
        if ("glow" === y.effectId) {
          let t = (0, l.glowSettings)(y.params);
          if (0 === t.intensity && !t.glowOnly) continue;
          let r = this.activePool.acquire(),
            {
              width: i,
              height: n
            } = this.activePool.size;
          this.glowRenderer ??= new l.GlowRenderer(this.gl);
          try {
            this.glowRenderer.render(h, r, i, n, y.params, this.resScale, (e, t, r, i, n, a) => this.pass(e, t, r, i, n, a));
          } catch (e) {
            throw this.activePool.release(r), e;
          }
          h !== e && this.activePool.release(h), h = r;
          continue;
        }
        let g = s.EFFECTS_BY_ID.get(y.effectId);
        if (!g) continue;
        let b = y.params,
          v = h;
        for (let l of g.passes) {
          const cube=l.cubeLut&&this.cubeLut(b.cube);
          if(l.cubeLut&&!cube)continue;
          let u = null,
            f = {
              opacity: 1
            };
          if (void 0 !== l.mapLayerRectSlot && (f.rect = {
            x: 0,
            y: 0,
            w: 0,
            h: 0
          }), l.mapLayerParam) {
            let e = l.mapLayerGate,
              t = e ? y.params[e.param] : void 0,
              h = e ? g.params.find(t => t.id === e.param)?.default ?? 0 : 0,
              c = !!e && Math.round("number" == typeof t ? t : h) !== e.equals,
              d = y.params[l.mapLayerParam];
            if (!(u = c || "string" != typeof d ? null : this.rasterizeMapLayer(d, r, i, n, a, o, f, l.mapLayerPositionIndependent)) && !l.mapLayerOptional) continue;
            if (u && l.mapDilateParam) {
              let e = y.params[l.mapDilateParam];
              if ("number" == typeof e && e > 0) for (let t = 0; t < 2; t++) {
                let r = this.activePool.acquire(),
                  i = new Float32Array(32);
                i[11] = this.resScale, i[20] = 0, i[21] = e, i[22] = 2, i[23] = 0, i[24] = 0, i[25] = t, this.pass(r, "fx-map-dilate", s.MINIMAX_GLSL, i, [u.texture]), this.activePool.release(u), u = r;
              }
            }
          }
          let c = this.activePool.acquire(),
            {
              width: d,
              height: m
            } = this.activePool.size,
            x = l.uniforms(b, d, m, a),
            w = null,
            _ = l.secondaryMapLayer;
          if (_) {
            let e = b[_.gate.param] ?? g.params.find(e => e.id === _.gate.param)?.default,
              t = b[_.param];
            "number" == typeof e && Math.round(e) === _.gate.equals && "string" == typeof t && t && (w = this.rasterizeMapLayer(t, r, i, n, a, o)), x[_.flagsSlot] = x[_.flagsSlot] & ~_.availableBit | (w ? _.availableBit : 0);
          }
          if (x[11] = this.resScale, void 0 !== l.mapLayerOpacitySlot && u && (x[l.mapLayerOpacitySlot] = f.opacity), void 0 !== l.mapLayerRectSlot) {
            let e = u && f.rect ? f.rect : {
              x: 0,
              y: 0,
              w: 0,
              h: 0
            };
            l.mapLayerTightRect && u && e.w > 0 && e.h > 0 && (e = this.tightenAlphaRect(u, e));
            let t = l.mapLayerRectSlot;
            x[t] = e.x, x[t + 1] = e.y, x[t + 2] = e.w, x[t + 3] = e.h;
          }
          let S = null;
          if (l.pathPlacementParam) {
            let e = b[l.pathPlacementParam];
            S = this.pathPlacementTable("string" == typeof e ? e : "", b, r, i, a), void 0 !== l.pathPlacementFlagSlot && (x[l.pathPlacementFlagSlot] = +!!S);
          }
          if (l.layerSpace || l.contentSpace) {
            let e = B(this.bufferMatrix(this.effectSpaceMatrix(r, i)));
            if (l.contentSpace) {
              let a = (0, t.effectsUseCompSpace)(r.layer) ? {
                center: {
                  x: 0,
                  y: 0
                },
                size: {
                  x: i.width,
                  y: i.height
                }
              } : this.localContentRect(r, i, n);
              e[4] -= a.center.x, e[5] -= a.center.y, x[6] = a.size.x, x[7] = a.size.y;
            } else {
              let e = (0, t.effectsUseCompSpace)(r.layer) ? {
                x: i.width,
                y: i.height
              } : this.localContentSize(r, i, n);
              x[6] = e.x, x[7] = e.y;
            }
            x[0] = e[0], x[1] = e[1], x[2] = e[2], x[3] = e[3], x[4] = e[4], x[5] = e[5];
          }
          p && (x[12] = p[4], x[13] = p[5], x[14] = 1);
          let M = [h.texture];
          l.needsLayerOriginal ? M.push(e.texture) : l.needsOriginal && M.push(v.texture), u ? M.push(u.texture) : l.mapLayerOptional && l.mapLayerParam ? M.push(h.texture) : l.pathPlacementParam && M.push(S ?? h.texture), _ && (M.length < 2 && M.push(h.texture), M[2] = w?.texture ?? h.texture);
          if(cube){M.push(cube.tex);x[21]=cube.size;x[22]=cube.grid;x.set(cube.min,24);x.set(cube.max,28)}
          let E = this.hdrWorking ? l.hdrGlsl : void 0;
          this.pass(c, `fx-${l.key}${E ? "-hdr" : ""}`, E ?? l.glsl, x, M), w && this.activePool.release(w), u && this.activePool.release(u), h !== e && h !== v && this.activePool.release(h), h = c;
        }
        if (!(0, t.effectsUseCompSpace)(r.layer) && ("function" == typeof g.clipToContent ? g.clipToContent(y.params) : !0 === g.clipToContent)) {
          let t = this.activePool.acquire(),
            a = new Float32Array(32),
            o = B(this.bufferMatrix(r.matrix));
          a[0] = o[0], a[1] = o[1], a[2] = o[2], a[3] = o[3], a[4] = o[4], a[5] = o[5];
          let s = this.localContentRect(r, i, n);
          a[20] = s.center.x, a[21] = s.center.y, a[22] = s.size.x, a[23] = s.size.y, this.pass(t, "fx-clip-rect", m.CLIP_RECT_FRAG, a, [h.texture]), h !== e && h !== v && this.activePool.release(h), h = t;
        }
        v !== e && v !== h && this.activePool.release(v);
      
        } finally {if(modEffectToken)this.modCostLeave(modEffectToken)}
}
      return h;
    
      } finally {if(modCostToken)this.modCostLeave(modCostToken)}
}
    runAudioSpectrum(e, t, r, i, n, a) {
      let s = e.params,
        l = (e, t) => "number" == typeof s[e] ? s[e] : t,
        u = (e, t) => {
          let r = s[e];
          return r && "object" == typeof r && "r" in r ? r : t;
        },
        f = Math.max(1, Math.min(512, Math.round(l("frequencyBands", 64)))),
        h = Array(f).fill(0),
        c = "string" == typeof s.audioLayer ? s.audioLayer : "",
        d = t.spliced,
        p = d ? d.remap(n) : n,
        y = c ? (d?.comp ?? r).layers.find(e => e.id === c) : void 0;
      if (y) {
        let e = y.props,
          t = "audio" === e.type ? e.audio : "video" === e.type ? e.video : null,
          r = t ? i.find(e => e.id === t.assetId) : void 0,
          n = t && r?.objectUrl ? (0, T.audioTapLevel)(y, p) : null;
        if (t && r?.objectUrl && null !== n && n > 0) {
          var g;
          let e,
            i = ((0, o.remappedSourceTime)(y, p) ?? p - y.inPoint + t.startTime) + l("audioOffset", 0) / 1e3,
            a = (g = {
              x: 20,
              y: 2e3
            }, (e = s.frequency) && "object" == typeof e && "x" in e ? e : g),
            u = Math.min(a.x, a.y),
            c = Math.max(a.x, a.y),
            d = l("durationAveraging", 0) >= .5 ? [-.045, 0, .045] : [0],
            m = (0, T.averagingOffsets)(Math.max(0, l("averageTime", 0)) / 1e3, T.SPECTRUM_AVG_GRID_S),
            b = m.length > 1 ? Array(f).fill(0) : h;
          for (let e of m) {
            for (let t of (m.length > 1 && b.fill(0), d)) {
              let n = (0, T.sampleSpectrum)(r.id, r.objectUrl, i + e + t);
              n && (0, S.accumulateBands)(n, u, c, b);
            }
            if (m.length > 1) for (let e = 0; e < f; e++) h[e] += b[e] / m.length;
          }
          if (1 !== n) for (let e = 0; e < h.length; e++) h[e] = Math.min(1, h[e] * n);
          (0, T.sampleSpectrum)(r.id, r.objectUrl, i) || (this.frameIncomplete = !0);
        }
      }
      let b = this.resScale,
        {
          width: x,
          height: w
        } = this.activePool.size,
        _ = null,
        M = !1,
        E = "string" == typeof s.path ? s.path : "";
      if (E) {
        let e = t.effects.find(e => "mask" === e.effectId && e.instanceId === E),
          r = e?.params.path;
        if (r && r.vertices.length >= 2) {
          let e = this.bufferMatrix(t.matrix);
          _ = (0, v.flattenBezier)(r, 16).map(t => ({
            x: e[0] * t.x + e[2] * t.y + e[4],
            y: e[1] * t.x + e[3] * t.y + e[5]
          })), M = r.closed;
        }
      }
      if (!_) return null;
      let A = {
          w: x,
          h: w,
          pathPts: _,
          closedPath: M,
          mags: h.map(e => Math.round(1e3 * e) / 1e3),
          maxHeight: l("maximumHeight", 480) * b * .5,
          thickness: Math.max(.001, l("thickness", 3) * b),
          softness: 0,
          inside: u("color", {
            r: 1,
            g: 0,
            b: 1,
            a: 1
          }),
          outside: u("color", {
            r: 1,
            g: 0,
            b: 1,
            a: 1
          }),
          blendOverlap: !1,
          display: 1,
          side: Math.round(l("sideOptions", 0)),
          style: Math.round(l("displayStyle", 0))
        },
        k = this.spectrumFx.get(`${t.layer.id}:${e.instanceId}`, A);
      if (!k) return null;
      let P = this.activePool.acquire(),
        R = new Float32Array(32);
      if (R[20] = 1, R[21] = C.normal, l("compositeOnOriginal", 0) >= .5) this.pass(P, "composite", m.COMPOSITE_FRAG, R, [k.texture, a.texture]);else {
        let e = this.activePool.acquire();
        this.clearTarget(e), this.pass(P, "composite", m.COMPOSITE_FRAG, R, [k.texture, e.texture]), this.activePool.release(e);
      }
      return P;
    }
    puppetCache = new Map();
    puppetGL = null;
    puppetAlphaRT = null;
    alphaBoundsRT = null;
    tightenAlphaRect(e, t) {
      if (t.w < 1 || t.h < 1) return t;
      let r = this.gl,
        {
          width: i,
          height: n
        } = this.activePool.size,
        a = Math.max(Math.ceil(t.w / m.ALPHA_BOUNDS_GRID), Math.ceil(t.h / m.ALPHA_BOUNDS_GRID), 1);
      if (a > 254) return t;
      let o = Math.ceil(t.w / a),
        s = Math.ceil(t.h / a),
        l = this.alphaBoundsRT;
      if (!l || l.w < o || l.h < s) {
        l && (r.deleteTexture(l.tex), r.deleteFramebuffer(l.fbo));
        let e = r.createTexture(),
          i = r.createFramebuffer();
        if (!e || !i) return t;
        let n = m.ALPHA_BOUNDS_GRID;
        r.bindTexture(r.TEXTURE_2D, e), r.texImage2D(r.TEXTURE_2D, 0, r.RGBA, n, n, 0, r.RGBA, r.UNSIGNED_BYTE, null), r.texParameteri(r.TEXTURE_2D, r.TEXTURE_MIN_FILTER, r.NEAREST), r.texParameteri(r.TEXTURE_2D, r.TEXTURE_MAG_FILTER, r.NEAREST), r.texParameteri(r.TEXTURE_2D, r.TEXTURE_WRAP_S, r.CLAMP_TO_EDGE), r.texParameteri(r.TEXTURE_2D, r.TEXTURE_WRAP_T, r.CLAMP_TO_EDGE), r.bindFramebuffer(r.FRAMEBUFFER, i), r.framebufferTexture2D(r.FRAMEBUFFER, r.COLOR_ATTACHMENT0, r.TEXTURE_2D, e, 0), l = {
          tex: e,
          fbo: i,
          w: n,
          h: n
        }, this.alphaBoundsRT = l;
      }
      let u = new Float32Array(32);
      u[8] = i, u[9] = n, u[20] = Math.floor(t.x), u[21] = Math.floor(t.y), u[22] = Math.ceil(t.x + t.w), u[23] = Math.ceil(t.y + t.h), u[24] = a, this.pass({
        fbo: l.fbo,
        width: o,
        height: s,
        flipY: !1
      }, "alpha-bounds", m.ALPHA_BOUNDS_FRAG, u, [e.texture]);
      let f = new Uint8Array(o * s * 4);
      r.bindFramebuffer(r.FRAMEBUFFER, l.fbo), r.readPixels(0, 0, o, s, r.RGBA, r.UNSIGNED_BYTE, f);
      let h = 1 / 0,
        c = 1 / 0,
        d = -1 / 0,
        p = -1 / 0;
      for (let e = 0; e < s; e++) for (let t = 0; t < o; t++) {
        let r = (e * o + t) * 4;
        if (0 === f[r + 3]) continue;
        let i = u[20] + t * a,
          n = u[21] + e * a;
        h = Math.min(h, i + f[r]), c = Math.min(c, n + f[r + 1]), d = Math.max(d, i + f[r + 2] + 1), p = Math.max(p, n + f[r + 3]);
      }
      return h === 1 / 0 ? t : {
        x: h,
        y: c,
        w: d - h,
        h: p - c
      };
    }
    ditherRT = null;
    runDitherDiffusion(e, t, r) {
      let i = this.gl,
        n = e.params,
        a = "number" == typeof n.type ? n.type : A.DITHER_DIFFUSION_START,
        o = "number" == typeof n.levels ? n.levels : 4,
        s = Math.max("number" == typeof n.pixelSize ? n.pixelSize : 1, 1),
        l = ("number" == typeof n.monochrome ? n.monochrome : 0) > .5,
        u = ("number" == typeof n.amount ? n.amount : 100) / 100;
      if (u <= 0) return null;
      let {
          width: f,
          height: h
        } = this.activePool.size,
        c = this.bufferMatrix(t.matrix),
        d = B(c),
        p = (e, t) => ({
          x: d[0] * e + d[2] * t + d[4],
          y: d[1] * e + d[3] * t + d[5]
        }),
        m = [p(0, 0), p(f, 0), p(0, h), p(f, h)],
        y = Math.min(...m.map(e => e.x)),
        g = Math.min(...m.map(e => e.y)),
        b = Math.max(...m.map(e => e.x)),
        v = Math.max(...m.map(e => e.y)),
        x = Math.floor(y / s) * s,
        w = Math.floor(g / s) * s,
        _ = Math.min(4096, Math.max(1, Math.ceil((b - x) / s) + 1)),
        S = Math.min(4096, Math.max(1, Math.ceil((v - w) / s) + 1)),
        M = this.ditherRT;
      if (!M || M.w !== _ || M.h !== S) {
        M && (i.deleteTexture(M.tex), i.deleteFramebuffer(M.fbo));
        let e = i.createTexture(),
          t = i.createFramebuffer();
        if (!e || !t) return null;
        i.bindTexture(i.TEXTURE_2D, e), i.texImage2D(i.TEXTURE_2D, 0, i.RGBA, _, S, 0, i.RGBA, i.UNSIGNED_BYTE, null), i.texParameteri(i.TEXTURE_2D, i.TEXTURE_MIN_FILTER, i.NEAREST), i.texParameteri(i.TEXTURE_2D, i.TEXTURE_MAG_FILTER, i.NEAREST), i.texParameteri(i.TEXTURE_2D, i.TEXTURE_WRAP_S, i.CLAMP_TO_EDGE), i.texParameteri(i.TEXTURE_2D, i.TEXTURE_WRAP_T, i.CLAMP_TO_EDGE), i.bindFramebuffer(i.FRAMEBUFFER, t), i.framebufferTexture2D(i.FRAMEBUFFER, i.COLOR_ATTACHMENT0, i.TEXTURE_2D, e, 0), M = {
          tex: e,
          fbo: t,
          w: _,
          h: S
        }, this.ditherRT = M;
      }
      let E = new Float32Array(32);
      E[0] = c[0], E[1] = c[1], E[2] = c[2], E[3] = c[3], E[4] = c[4], E[5] = c[5], E[8] = _, E[9] = S, E[20] = x, E[21] = w, E[22] = s, this.pass({
        fbo: M.fbo,
        width: _,
        height: S,
        flipY: !1
      }, "dither-grid", A.DITHER_GRID_FRAG, E, [r.texture]);
      let T = new Uint8ClampedArray(_ * S * 4);
      i.bindFramebuffer(i.FRAMEBUFFER, M.fbo), i.readPixels(0, 0, _, S, i.RGBA, i.UNSIGNED_BYTE, T), (0, A.runErrorDiffusion)(T, _, S, a, o, l), i.bindTexture(i.TEXTURE_2D, M.tex), i.texImage2D(i.TEXTURE_2D, 0, i.RGBA, _, S, 0, i.RGBA, i.UNSIGNED_BYTE, T);
      let k = this.activePool.acquire(),
        P = new Float32Array(32);
      return P[0] = d[0], P[1] = d[1], P[2] = d[2], P[3] = d[3], P[4] = d[4], P[5] = d[5], P[8] = _, P[9] = S, P[20] = u, P[21] = x, P[22] = w, P[23] = s, this.pass(k, "dither-apply", A.DITHER_APPLY_FRAG, P, [r.texture, M.tex]), k;
    }
    ensurePuppetGL() {
      if (this.puppetGL) return this.puppetGL;
      let e = this.gl,
        t = `#version 300 es
in vec2 aRest;     // buffer px �� where to SAMPLE the layer
in vec2 aDeformed; // buffer px — where to DRAW
uniform vec2 uSize;
out vec2 vUV;
void main() {
  vUV = aRest / uSize;
  gl_Position = vec4(aDeformed / uSize * 2.0 - 1.0, 0.0, 1.0);
}
`,
        r = `#version 300 es
precision highp float;
uniform sampler2D uTex0;
uniform float uErase; // 1 = punch a transparent hole (rest footprint pass)
in vec2 vUV;
out vec4 fragColor;
void main() {
  fragColor = uErase > 0.5 ? vec4(0.0) : texture(uTex0, vUV);
}
`,
        i = (t, r) => {
          let i = e.createShader(t);
          if (!i) throw Error("puppet: createShader failed");
          if (e.shaderSource(i, r), e.compileShader(i), !e.getShaderParameter(i, e.COMPILE_STATUS)) {
            let t = e.getShaderInfoLog(i);
            throw e.deleteShader(i), Error(`puppet shader: ${t}`);
          }
          return i;
        },
        n = i(e.VERTEX_SHADER, t),
        a = i(e.FRAGMENT_SHADER, r),
        o = e.createProgram();
      if (!o) throw Error("puppet: createProgram failed");
      if (e.attachShader(o, n), e.attachShader(o, a), e.bindAttribLocation(o, 0, "aRest"), e.bindAttribLocation(o, 1, "aDeformed"), e.linkProgram(o), e.deleteShader(n), e.deleteShader(a), !e.getProgramParameter(o, e.LINK_STATUS)) throw Error(`puppet link: ${e.getProgramInfoLog(o)}`);
      let s = e.createVertexArray(),
        l = e.createBuffer(),
        u = e.createBuffer(),
        f = e.createBuffer();
      if (!s || !l || !u || !f) throw Error("puppet: buffer alloc failed");
      return e.bindVertexArray(s), e.bindBuffer(e.ARRAY_BUFFER, l), e.enableVertexAttribArray(0), e.vertexAttribPointer(0, 2, e.FLOAT, !1, 0, 0), e.bindBuffer(e.ARRAY_BUFFER, u), e.enableVertexAttribArray(1), e.vertexAttribPointer(1, 2, e.FLOAT, !1, 0, 0), e.bindBuffer(e.ELEMENT_ARRAY_BUFFER, f), e.bindVertexArray(null), e.bindBuffer(e.ELEMENT_ARRAY_BUFFER, null), this.puppetGL = {
        program: o,
        uSize: e.getUniformLocation(o, "uSize"),
        uTex: e.getUniformLocation(o, "uTex0"),
        uErase: e.getUniformLocation(o, "uErase"),
        vao: s,
        restBuf: l,
        defBuf: u,
        idxBuf: f
      }, this.puppetGL;
    }
    readPuppetAlpha(e) {
      let t = this.gl,
        {
          width: r,
          height: i
        } = this.activePool.size,
        n = Math.max(8, Math.min(256, Math.round(128 * i / r))),
        a = this.puppetAlphaRT;
      if (!a || 128 !== a.w || a.h !== n) {
        a && (t.deleteTexture(a.tex), t.deleteFramebuffer(a.fbo));
        let e = t.createTexture(),
          r = t.createFramebuffer();
        if (!e || !r) throw Error("puppet: alpha RT alloc failed");
        t.bindTexture(t.TEXTURE_2D, e), t.texImage2D(t.TEXTURE_2D, 0, t.RGBA, 128, n, 0, t.RGBA, t.UNSIGNED_BYTE, null), t.texParameteri(t.TEXTURE_2D, t.TEXTURE_MIN_FILTER, t.LINEAR), t.texParameteri(t.TEXTURE_2D, t.TEXTURE_MAG_FILTER, t.LINEAR), t.texParameteri(t.TEXTURE_2D, t.TEXTURE_WRAP_S, t.CLAMP_TO_EDGE), t.texParameteri(t.TEXTURE_2D, t.TEXTURE_WRAP_T, t.CLAMP_TO_EDGE), t.bindFramebuffer(t.FRAMEBUFFER, r), t.framebufferTexture2D(t.FRAMEBUFFER, t.COLOR_ATTACHMENT0, t.TEXTURE_2D, e, 0), a = {
          tex: e,
          fbo: r,
          w: 128,
          h: n
        }, this.puppetAlphaRT = a;
      }
      let o = new Float32Array(32);
      o[8] = 128, o[9] = n, this.pass({
        fbo: a.fbo,
        width: 128,
        height: n,
        flipY: !1
      }, "copy", m.COPY_FRAG, o, [e.texture]);
      let s = new Uint8Array(128 * n * 4);
      return t.bindFramebuffer(t.FRAMEBUFFER, a.fbo), t.readPixels(0, 0, 128, n, t.RGBA, t.UNSIGNED_BYTE, s), {
        data: s,
        w: 128,
        h: n
      };
    }
    runPuppet(e, t, r, i, n, a) {
      let o = e.params,
        s = (0, M.parseMeshData)(o.meshData);
      if (0 === s.pins.length) return M.puppetDebugMeshes.delete(t.layer.id) && M.puppetMeshEpoch.bump(), null;
      let l = "number" == typeof o.expansion ? o.expansion : 3,
        u = "number" == typeof o.triangles ? o.triangles : 800,
        f = "number" == typeof o.smoothness ? o.smoothness : 50,
        h = this.localContentRect(t, r, i),
        c = {
          x: h.center.x - h.size.x / 2 - l,
          y: h.center.y - h.size.y / 2 - l,
          w: h.size.x + 2 * l,
          h: h.size.y + 2 * l
        },
        d = s.pins.map(e => ({
          x: e.restX,
          y: e.restY
        })),
        p = `${t.layer.id}:${e.instanceId}`,
        m = Math.round(n * r.fps),
        y = JSON.stringify([l, u, f, d]),
        g = this.puppetCache.get(p);
      if ((0, M.puppetMeshIsCurrent)(g, y, m)) return this.drawPuppet(e, t, s, g.mesh, g.binding, a);
      let b = this.readPuppetAlpha(a),
        v = this.bufferMatrix(t.matrix),
        {
          width: x,
          height: w
        } = this.activePool.size,
        _ = (e, t) => {
          let r = v[0] * e + v[2] * t + v[4],
            i = v[1] * e + v[3] * t + v[5],
            n = Math.floor(r / x * b.w),
            a = Math.floor(i / w * b.h);
          return !(n < 0) && !(a < 0) && !(n >= b.w) && !(a >= b.h) && b.data[(a * b.w + n) * 4 + 3] > 8;
        },
        S = 0x811c9dc5;
      for (let e = 0; e < 48; e++) for (let t = 0; t < 48; t++) S ^= !!_(c.x + (t + .5) / 48 * c.w, c.y + (e + .5) / 48 * c.h), S = Math.imul(S, 0x1000193) >>> 0;
      if ((0, M.puppetMeshSurvivesFrame)(g, y, S)) return g.frame = m, this.drawPuppet(e, t, s, g.mesh, g.binding, a);
      let E = c;
      E = c;
      {
        let e = b.w,
          t = b.h,
          r = -1,
          i = -1;
        for (let n = 0; n < b.h; n++) for (let a = 0; a < b.w; a++) b.data[(n * b.w + a) * 4 + 3] > 8 && (a < e && (e = a), a > r && (r = a), n < t && (t = n), n > i && (i = n));
        if (r >= 0) {
          let n = B(v),
            a = x / b.w,
            o = w / b.h,
            s = (e - 1) * a,
            l = (t - 1) * o,
            u = (r + 2) * a,
            f = (i + 2) * o,
            h = 1 / 0,
            d = 1 / 0,
            p = -1 / 0,
            m = -1 / 0;
          for (let [e, t] of [[s, l], [u, l], [s, f], [u, f]]) {
            let r = n[0] * e + n[2] * t + n[4],
              i = n[1] * e + n[3] * t + n[5];
            r < h && (h = r), i < d && (d = i), r > p && (p = r), i > m && (m = i);
          }
          let y = 16 * Math.floor(Math.min(c.x, h) / 16),
            g = 16 * Math.floor(Math.min(c.y, d) / 16);
          E = {
            x: y,
            y: g,
            w: 16 * Math.ceil(Math.max(c.x + c.w, p) / 16) - y,
            h: 16 * Math.ceil(Math.max(c.y + c.h, m) / 16) - g
          };
        }
      }
      let A = (0, M.buildPuppetMesh)(E, u, d, _, l);
      if (!A) return null;
      let T = (0, M.bindPins)(A, d, f);
      return this.puppetCache.set(p, {
        meshKey: y,
        frame: m,
        alphaSig: S,
        mesh: A,
        binding: T
      }), this.drawPuppet(e, t, s, A, T, a);
    }
    drawPuppet(e, t, r, i, n, a) {
      let o = e.params,
        s = new Float32Array(2 * r.pins.length);
      for (let e = 0; e < r.pins.length; e++) {
        let t = r.pins[e],
          i = o[t.id];
        s[2 * e] = i && "number" == typeof i.x ? i.x : t.restX, s[2 * e + 1] = i && "number" == typeof i.y ? i.y : t.restY;
      }
      let l = (0, M.deformVerts)(i, n, s);
      this.publishOverlayMeshes && (M.puppetDebugMeshes.set(t.layer.id, {
        verts: l,
        rest: i.verts,
        tris: i.tris.subarray(0, i.coreIndexCount)
      }), this.publishedMeshLayers.add(t.layer.id), M.puppetMeshEpoch.bump());
      let u = this.bufferMatrix(t.matrix),
        f = i.verts.length / 2,
        h = new Float32Array(2 * f),
        c = new Float32Array(2 * f);
      for (let e = 0; e < f; e++) {
        let t = i.verts[2 * e],
          r = i.verts[2 * e + 1];
        h[2 * e] = u[0] * t + u[2] * r + u[4], h[2 * e + 1] = u[1] * t + u[3] * r + u[5];
        let n = l[2 * e],
          a = l[2 * e + 1];
        c[2 * e] = u[0] * n + u[2] * a + u[4], c[2 * e + 1] = u[1] * n + u[3] * a + u[5];
      }
      return this.drawDeformedMesh(a, h, c, i.tris);
    }
    drawDeformedMesh(e, t, r, i, n = !1) {
      let a = this.gl,
        o = this.ensurePuppetGL(),
        s = this.activePool.acquire(),
        {
          width: l,
          height: u
        } = this.activePool.size;
      if (n) a.bindFramebuffer(a.FRAMEBUFFER, s.fbo), a.viewport(0, 0, l, u), a.clearColor(0, 0, 0, 0), a.clear(a.COLOR_BUFFER_BIT);else {
        let t = new Float32Array(32);
        t[8] = l, t[9] = u, this.pass({
          fbo: s.fbo,
          width: l,
          height: u,
          flipY: !1
        }, "copy", m.COPY_FRAG, t, [e.texture]);
      }
      return a.bindFramebuffer(a.FRAMEBUFFER, s.fbo), a.viewport(0, 0, l, u), a.useProgram(o.program), o.uSize && a.uniform2f(o.uSize, l, u), a.activeTexture(a.TEXTURE0), a.bindTexture(a.TEXTURE_2D, e.texture), o.uTex && a.uniform1i(o.uTex, 0), a.bindVertexArray(o.vao), a.bindBuffer(a.ARRAY_BUFFER, o.restBuf), a.bufferData(a.ARRAY_BUFFER, t, a.DYNAMIC_DRAW), a.bindBuffer(a.ELEMENT_ARRAY_BUFFER, o.idxBuf), a.bufferData(a.ELEMENT_ARRAY_BUFFER, i, a.DYNAMIC_DRAW), n || (a.bindBuffer(a.ARRAY_BUFFER, o.defBuf), a.bufferData(a.ARRAY_BUFFER, t, a.DYNAMIC_DRAW), o.uErase && a.uniform1f(o.uErase, 1), a.drawElements(a.TRIANGLES, i.length, a.UNSIGNED_SHORT, 0)), a.bindBuffer(a.ARRAY_BUFFER, o.defBuf), a.bufferData(a.ARRAY_BUFFER, r, a.DYNAMIC_DRAW), o.uErase && a.uniform1f(o.uErase, 0), a.enable(a.BLEND), a.blendFuncSeparate(a.SRC_ALPHA, a.ONE_MINUS_SRC_ALPHA, a.ONE, a.ONE_MINUS_SRC_ALPHA), a.drawElements(a.TRIANGLES, i.length, a.UNSIGNED_SHORT, 0), a.disable(a.BLEND), a.bindVertexArray(null), s;
    }
    runMeshWarp(e, t, r, i, n) {
      let a = e.params,
        o = this.localContentRect(t, r, i),
        s = (0, E.resolveMeshWarp)(a, {
          x: o.center.x - o.size.x / 2,
          y: o.center.y - o.size.y / 2,
          w: o.size.x,
          h: o.size.y
        });
      if (!s) return null;
      let l = e => a[e];
      if (!(0, E.isMeshPosed)(s, l)) return null;
      let u = ("number" == typeof a.distortion ? a.distortion : 100) / 100;
      if (0 === u) return null;
      let f = "number" == typeof a.quality ? a.quality : 4,
        h = (0, E.buildMeshWarpMesh)(s, (0, E.makeSampler)(s, l), f, u),
        c = this.bufferMatrix(t.matrix),
        d = h.rest.length / 2,
        p = new Float32Array(2 * d),
        m = new Float32Array(2 * d);
      for (let e = 0; e < d; e++) {
        let t = h.rest[2 * e],
          r = h.rest[2 * e + 1];
        p[2 * e] = c[0] * t + c[2] * r + c[4], p[2 * e + 1] = c[1] * t + c[3] * r + c[5];
        let i = h.verts[2 * e],
          n = h.verts[2 * e + 1];
        m[2 * e] = c[0] * i + c[2] * n + c[4], m[2 * e + 1] = c[1] * i + c[3] * n + c[5];
      }
      return this.drawDeformedMesh(n, p, m, h.tris, !0);
    }
    textPathResolver(e, t, i) {
      let n = e.spliced;
      if (!n) return (n, a) => (0, r.textLayoutPathAt)(t, n, i, e.matrix, a);
      let a = (0, r.matInv)(n.groupAt(i));
      if (!a) return () => void 0;
      let o = (0, r.matMul)(a, e.matrix),
        s = n.remap(i);
      return (e, t) => (0, r.textLayoutPathAt)(n.comp, e, s, o, t);
    }
    pathPlacementTex = null;
    pathPlacementTable(e, i, n, a, o) {
      if (!e) return null;
      let s = (0, h.pathArraySpacing)(i),
        l = "number" == typeof i.pathOffset ? i.pathOffset : 0,
        u = (0, t.effectsUseCompSpace)(n.layer) ? (0, r.textLayoutPathAt)(a, e, o, this.effectSpaceMatrix(n, a), l) : this.textPathResolver(n, a, o)(e, l),
        f = (0, h.pathArrayPlacements)(u, s);
      if (!f) return null;
      let c = this.gl,
        d = this.pathPlacementTex;
      if (d) c.bindTexture(c.TEXTURE_2D, d);else {
        if (!(d = c.createTexture())) return null;
        c.bindTexture(c.TEXTURE_2D, d), c.texParameteri(c.TEXTURE_2D, c.TEXTURE_MIN_FILTER, c.NEAREST), c.texParameteri(c.TEXTURE_2D, c.TEXTURE_MAG_FILTER, c.NEAREST), c.texParameteri(c.TEXTURE_2D, c.TEXTURE_WRAP_S, c.CLAMP_TO_EDGE), c.texParameteri(c.TEXTURE_2D, c.TEXTURE_WRAP_T, c.CLAMP_TO_EDGE), this.pathPlacementTex = d;
      }
      let p = new Float32Array(h.PATH_ARRAY_MAX_COPIES * h.PATH_ARRAY_STRIDE);
      return p.set(f.subarray(0, Math.min(f.length, p.length))), c.pixelStorei(c.UNPACK_ALIGNMENT, 4), c.texImage2D(c.TEXTURE_2D, 0, c.RGBA32F, h.PATH_ARRAY_MAX_COPIES, 1, 0, c.RGBA, c.FLOAT, p), d;
    }
    overlayTextSelection(e, t, r, i) {
      let {
        layer: n
      } = t;
      if ("text" !== n.type || 0 === t.effects.length) return e;
      let a = this.getTextSelection?.(n.id) ?? null;
      if (!a) return e;
      let o = (0, P.textStyleFor)(t, a, !0);
      (0, c.applyTextAnimators)(o, t.effects, i, r.fps, this.textPathResolver(t, r, i)), o.charTransforms = null, o.charAlphas = null, o.textPath = null;
      let s = this.textCache.get(`${n.id}::selection`, o);
      if (!s) return this.frameIncomplete = !0, e;
      let l = this.activePool.acquire();
      this.clearTarget(l);
      let u = B(this.scaledMatrix(t.matrix)),
        f = this.baseUniforms(u, s.width, s.height, r.width, r.height);
      this.pass(l, "textured", m.TEXTURED_FRAG, this.premultipliedSource(f), [s.texture]);
      let h = this.activePool.acquire();
      return a.start === a.end ? this.composite(l, e, h, 1, "normal") : this.composite(e, l, h, 1, "normal"), this.activePool.release(l), this.activePool.release(e), h;
    }
    localContentSize(e, t, r) {
      let {
        layer: i,
        values: n
      } = e;
      switch (i.type) {
        case "shape":
          {
            if ("path" === n.kind) {
              let e = n.path;
              if (e && (0, x.flatVertexCount)(e) > 0) {
                let t = (0, v.pathVisualBounds)(e, n.strokeWidth ?? 0, n.strokeCap, n.strokeJoin);
                if (t) return {
                  x: Math.max(2, t.maxX - t.minX),
                  y: Math.max(2, t.maxY - t.minY)
                };
              }
              return {
                x: t.width,
                y: t.height
              };
            }
            let e = n.size ?? {
                x: t.width,
                y: t.height
              },
              r = (0, y.sdfStrokeOutset)(n.strokeWidth);
            return {
              x: e.x + 2 * r,
              y: e.y + 2 * r
            };
          }
        case "solid":
          {
            let e = "solid" === i.props.type ? i.props.solid.size : void 0;
            return e ? {
              x: e.x,
              y: e.y
            } : {
              x: t.width,
              y: t.height
            };
          }
        case "image":
        case "video":
          {
            let e = r.find(e => e.id === n.assetId);
            return e ? {
              x: e.width,
              y: e.height
            } : {
              x: t.width,
              y: t.height
            };
          }
        case "precomp":
          {
            let e = this.compsById.get(n.compId);
            return e ? {
              x: e.width,
              y: e.height
            } : {
              x: t.width,
              y: t.height
            };
          }
        default:
          return {
            x: t.width,
            y: t.height
          };
      }
    }
    localContentRect(e, r, i) {
      let {
        layer: n,
        values: a
      } = e;
      if ((0, t.isShapeLike)(n)) {
        let e = a.kind;
        if ("polygon" === e || "star" === e) {
          let t = a.size ?? {
              x: r.width,
              y: r.height
            },
            i = "star" === e ? a.innerRadius : void 0,
            n = (0, y.regularShapeVisualBounds)(t.x, t.y, Math.round(a.points) || 3, i, a.phase || 0, a.strokeWidth);
          return {
            center: {
              x: (n.min.x + n.max.x) / 2,
              y: (n.min.y + n.max.y) / 2
            },
            size: {
              x: Math.max(2, n.max.x - n.min.x),
              y: Math.max(2, n.max.y - n.min.y)
            }
          };
        }
        if ("path" === e) {
          let e = a.path;
          if (e && (0, x.flatVertexCount)(e) > 0) {
            let t = (0, v.pathVisualBounds)(e, a.strokeWidth ?? 0, a.strokeCap, a.strokeJoin);
            if (t) return {
              center: {
                x: (t.minX + t.maxX) / 2,
                y: (t.minY + t.maxY) / 2
              },
              size: {
                x: Math.max(2, t.maxX - t.minX),
                y: Math.max(2, t.maxY - t.minY)
              }
            };
          }
        }
      }
      return {
        center: {
          x: 0,
          y: 0
        },
        size: this.localContentSize(e, r, i)
      };
    }
    maxTexSide = 0;
    padGeometry(e) {
      let {
          width: t,
          height: r
        } = this.activePool.size,
        i = .5 * t,
        n = .5 * t,
        a = .5 * r,
        o = .5 * r;
      e && Number.isFinite(e.minX) && Number.isFinite(e.minY) && Number.isFinite(e.maxX) && Number.isFinite(e.maxY) && (i = Math.max(i, -e.minX), n = Math.max(n, e.maxX - t), a = Math.max(a, -e.minY), o = Math.max(o, e.maxY - r)), this.maxTexSide || (this.maxTexSide = this.gl.getParameter(this.gl.MAX_TEXTURE_SIZE));
      let s = Math.min(this.maxTexSide, 4 * t),
        l = Math.min(this.maxTexSide, 4 * r);
      if (t + i + n > s) {
        let e = (s - t) / (i + n);
        i *= e, n *= e;
      }
      if (r + a + o > l) {
        let e = (l - r) / (a + o);
        a *= e, o *= e;
      }
      return i = Math.ceil(i), n = Math.ceil(n), {
        padL: i,
        padT: a = Math.ceil(a),
        pw: t + i + n,
        ph: r + a + (o = Math.ceil(o))
      };
    }
    bufferFootprint(e, t, r) {
      let i = this.localContentRect(e, t, r),
        n = this.scaledMatrix(e.matrix),
        a = 1 / 0,
        o = 1 / 0,
        s = -1 / 0,
        l = -1 / 0;
      for (let [e, t] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
        let r = i.center.x + i.size.x / 2 * e,
          u = i.center.y + i.size.y / 2 * t,
          f = n[0] * r + n[2] * u + n[4],
          h = n[1] * r + n[3] * u + n[5];
        f < a && (a = f), f > s && (s = f), h < o && (o = h), h > l && (l = h);
      }
      return {
        minX: a,
        minY: o,
        maxX: s,
        maxY: l
      };
    }
    renderPadded(e, r, i, n, a, o, l = ":pad", u) {
      let h = this.activePool,
        c = this.bufferFootprint(e, r, i),
        {
          padL: d,
          padT: p,
          pw: y,
          ph: g
        } = this.padGeometry(c),
        b = {
          x: (this.padOffset?.x ?? 0) + d,
          y: (this.padOffset?.y ?? 0) + p
        },
        v = (0, f.arraySourceEffectIndex)(e.effects),
        x = e.effects.some(e => s.EFFECTS_BY_ID.get(e.effectId)?.passes.some(e => e.needsLayerOriginal)),
        w = !(v >= 0) || x || (0, t.effectsUseCompSpace)(e.layer) ? null : (0, f.arraySourcePad)(c, y, g, b),
        _ = this.getPool(y, g, o, l);
      _.releaseAll();
      let S = this.padOffset;
      this.activePool = _, this.padOffset = w ?? b;
      try {
        let t = _.acquire();
        if (this.clearTarget(t), !this.rasterize(t, e, r, i, n, a, o, u)) return _.release(t), null;
        let s = this.runEffects(t, e, r, i, n, a, w ? {
          effectIndex: v,
          sourcePad: w,
          outputPad: b
        } : void 0);
        s !== t && _.release(t), this.activePool = h, this.padOffset = S;
        let l = h.acquire(),
          f = new Float32Array(32);
        return f[8] = y, f[9] = g, f[20] = d, f[21] = p, this.pass(l, "pad-crop", m.CROP_FRAG, f, [s.texture]), _.release(s), l;
      } finally {
        this.activePool = h, this.padOffset = S;
      }
    }
    applyMatte(e, t, r, i, n, a, o, s) {
      if (!t.layer.matteLayerId) return e;
      let l = r.get(t.layer.matteLayerId),
        u = +!!t.layer.matteInverted,
        f = null;
      if (l) if (i.motionBlur?.enabled && l.layer.motionBlur) f = this.rasterizeMotionBlur(l, i, n, a, o, s);else {
        let e = this.activePool.acquire();
        this.clearTarget(e), this.rasterize(e, l, i, n, a, o, s) ? (f = this.runEffects(e, l, i, n, a, o)) !== e && this.activePool.release(e) : this.activePool.release(e);
      }
      if (f) {
        let r = this.activePool.acquire(),
          i = new Float32Array(32);
        i[20] = u;
        let n = l?.spliced?.opacityScale ?? 1;
        return i[21] = l && n > 0 ? l.opacity / n : 0, i[22] = +("luma" === t.layer.matteSource), this.pass(r, "matte", m.MATTE_FRAG, i, [e.texture, f.texture]), this.activePool.release(f), this.activePool.release(e), r;
      }
      return u ? e : (this.activePool.release(e), null);
    }
    composite(e, t, r, i, n) {
      let a = new Float32Array(32);
      a[20] = i, a[21] = C[n], this.pass(r, "composite", m.COMPOSITE_FRAG, a, [e.texture, t.texture]);
    }
    collectVideoSeeks(e, t, r, n, a, o, s = "") {
      if (!(n >= D)) for (let {
        el: l,
        sourceTime: u,
        renderTime: f,
        sampleTime: h,
        variant: c
      } of (0, i.compSeekTimes)(e, r)) {
        let r = s ? `${s}.${c}` : `${c}`,
          d = r.split(".").every(e => "0" === e);
        if ("video" === l.layer.type) {
          let e = t.find(e => e.id === l.values.assetId);
          if (e) {
            let t = d ? o.has(e.id) ? `${e.id}::${l.layer.id}` : e.id : `${e.id}::${l.layer.id}::v${r}`;
            this.videoSourceKeys.set((0, i.seekVariantKey)(l.layer.id, f), t), this.videoSourceKeys.set((0, i.seekVariantKey)(l.layer.id, h), t), d && this.videoLiveSourceKeys.set(l.layer.id, t), o.set(t, {
              decoderKey: e.id,
              objectUrl: e.objectUrl,
              mediaTime: u,
              sequence: e.sequence, interpolation:l.layer.props.video.interpolation, fps:e.fps??e.sequence?.fps, duration:e.duration, compFps:l.spliced?.comp?.fps
            });
          }
        } else if ("precomp" === l.layer.type) {
          let i = this.compsById.get(l.values.compId),
            s = `${i?.id}@${r}`;
          if (i && !a.has(s)) {
            a.add(s);
            let l = u,
              f = Math.min(i.fps > 0 ? i.fps : 1 / 0, e.fps > 0 ? e.fps : 1 / 0);
            Number.isFinite(f) && (l = Math.floor(l * f + 1e-6) / f), this.collectVideoSeeks(i, t, l, n + 1, a, o, r), a.delete(s);
          }
        }
      }
    }
    async seekVideos(e, t, r, i, n) {
      let a = new Map();
      this.videoSourceKeys.clear();this.videoLiveSourceKeys.clear();this.collectVideoSeeks(e,t,r,i,n,a);this.preparedVideoKeys.clear();
      this.interpolationPairs.clear();
      for(const [key,request] of a){
        const mode=request.interpolation;
        if(mode!=="Frame Blending"&&mode!=="Optical Flow")continue;
        const entry=this.videos.ensure(request.decoderKey,request.objectUrl,request.sequence);
        if(entry.kind==="video"&&!entry.frameTimes&&entry.reader===undefined)await this.videos.probeReader(entry,request.objectUrl);
        const times=entry.frameTimes,time=request.mediaTime;
        let first,next;
        if(times?.length){
          let low=0,high=times.length-1;
          while(low<high){const mid=(low+high+1)>>1;if(times[mid]<=time+1e-7)low=mid;else high=mid-1}
          first=times[low];next=times[low+1];
        }else{
          const fps=request.fps||request.compFps||e.fps;
          first=Math.floor(time*fps+1e-7)/fps;next=first+1/fps;
        }
        if(!(next>first)||next>=(request.duration??Infinity)-1e-7)continue;
        const phase=Math.max(0,Math.min(1,(time-first)/(next-first)));
        if(phase<.0001)continue;
        const second=key+"::next";
        request.mediaTime=first;request.exactPair=true;
        a.set(second,{...request,mediaTime:next,interpolation:null});
        this.interpolationPairs.set(key,{key:second,phase,flow:mode==="Optical Flow"});
      }
      for(const [key,texture] of this.videoTextures)if(!a.has(key)){this.gl.deleteTexture(texture);this.videoTextures.delete(key);this.videoUploadStamps.delete(key)}
      let o = new Map();
      for (let e of a) {
        let t = e[1].decoderKey,
          r = o.get(t) ?? [];
        r.push(e), o.set(t, r);
      }
      this.videos.modBeginFrame?.(new Set(o.keys()));
      await Promise.all([...o].map(async ([e, t]) => {
        for (let [r, i] of (t.sort((e, t) => e[1].mediaTime - t[1].mediaTime), t)) {
          await this.videos.seekExact(e, i.objectUrl, i.mediaTime, i.sequence, i.exactPair);
          let t = this.videos.get(e, i.objectUrl, i.sequence);
          t && (this.videoTexture(r, t, e), this.preparedVideoKeys.add(r));
        }
      }));
      if (this.videos.modApproximate) this.frameIncomplete = true;
    }
    compositeComp(e, t, r, i, n, a = null) {
      let o = this.activeBlurOverride;
      this.activeBlurOverride = a;
      try {
        return this.compositeCompInner(e, t, r, i, n);
      } finally {
        this.activeBlurOverride = o;
      }
    }
    compositeCompInner(e, t, i, n, a) {
      let o = (0, r.evaluate)(e, i),
        l = {
          ...o,
          layers: this.expandCollapsed(o.layers, e, i, a)
        };
      if (!l.layers.some(e => !e.isMatteSource && e.layer.adjustment && e.effects.some(e => "mask" !== e.effectId && s.EFFECTS_BY_ID.get(e.effectId)?.padded))) return this.compositeFrame(l, e, t, i, n, a);
      let u = this.activePool,
        {
          padL: f,
          padT: h,
          pw: c,
          ph: d
        } = this.padGeometry(),
        p = this.getPool(c, d, a, ":ovs");
      p.releaseAll();
      let y = this.padOffset;
      this.activePool = p, this.padOffset = {
        x: (y?.x ?? 0) + f,
        y: (y?.y ?? 0) + h
      };
      try {
        let r = this.compositeFrame(l, e, t, i, n, a);
        this.activePool = u, this.padOffset = y;
        let o = u.acquire(),
          s = new Float32Array(32);
        return s[8] = c, s[9] = d, s[20] = f, s[21] = h, this.pass(o, "pad-crop", m.CROP_FRAG, s, [r.texture]), p.release(r), o;
      } finally {
        this.activePool = u, this.padOffset = y;
      }
    }
    penMaskAlpha(e, t) {
      if (0 === t.length) return null;
      let r = t.map(e => {
          let t = e.params;
          return {
            path: t.path ?? {
              closed: !1,
              vertices: []
            },
            emptyIsTransparent: 1 === t.emptyIsTransparent,
            position: t.position,
            scale: t.scale,
            lineMode: t.lineMode,
            rotation: t.rotation,
            mode: t.mode ?? 0,
            feather: t.feather ?? 0,
            opacity: t.opacity ?? 100,
            expansion: t.expansion ?? 0,
            inverted: t.inverted ?? 0
          };
        }),
        {
          width: i,
          height: n
        } = this.activePool.size,
        a = `${e.layer.id}:${t[0].instanceId}`;
      return this.masks.get(a, r, this.bufferMatrix(e.matrix), i, n)?.texture ?? null;
    }
    childCompTime(e, t, r, i, n) {
      return (0, a.childCompTime)(e, t, r, i, n);
    }
    expandCollapsed(e, t, r, i) {
      return (0, a.expandCollapsed)(e, t, r, i, this.compsById);
    }
    reEval(e, t, r, i) {
      return this.evalSpliced(e.layer, e.spliced, t, r, e.isMatteSource, i);
    }
    evalSpliced(e, t, i, n, a, o) {
      if (!t) return (0, r.evaluateLayerAt)(i, e, n, a, o);
      let s = t.blurGroup ? n : t.baseTime,
        l = (0, r.evaluateLayerAt)(t.comp, e, t.remap(n), a, void 0 === o ? void 0 : t.remap(o));
      return {
        ...l,
        matrix: (0, r.matMul)(t.groupAt(s), l.matrix),
        opacity: l.opacity * t.opacityScale,
        spliced: t
      };
    }
    backdropAt(e, t, r, i, n, a, o) {
      let s = e.layers.indexOf(t);
      if (s <= 0 || this.backdropDepth >= 3) return null;
      let l = e.layers.filter((e, t) => {
        let r;
        return t < s && (r = e.spliced ? e.spliced.remap(n) : n) >= e.layer.inPoint && r < e.layer.outPoint;
      }).map(e => this.reEval(e, r, n));
      if (0 === l.length) return null;
      this.backdropDepth++;
      try {
        return this.compositeFrame({
          ...e,
          time: n,
          layers: l
        }, r, i, n, a, o);
      } finally {
        this.backdropDepth--;
      }
    }
    timeFxBackdrop(e, t, n, a, o, s, l, u) {
      let f = n.find(e => "stutter" === e.effectId),
        h = n.find(e => "ghosts" === e.effectId);
      if (!f && !h) return null;
      let c = (0, r.stutterQuantizedTime)(n, s);
      if (!h) return this.backdropAt(e, t, a, o, c, l, u);
      let d = h.params.operator ?? 0,
        p = null,
        y = 0;
      for (let {
        time: r,
        intensity: f
      } of (0, i.timeEffectSamples)(n, s, i.MAX_BACKDROP_SAMPLES)) {
        let i = this.backdropAt(e, t, a, o, r, l, u);
        if (!i) continue;
        y++;
        let n = new Float32Array(32);
        if (null === p) {
          let e = this.activePool.acquire();
          this.clearTarget(e), p = this.activePool.acquire(), n[20] = 0, n[21] = f, this.pass(p, "echo-combine", m.ECHO_COMBINE_FRAG, n, [i.texture, e.texture]), this.activePool.release(e);
        } else {
          let e = this.activePool.acquire();
          n[20] = d, n[21] = f, n[22] = 1 / y, this.pass(e, "echo-combine", m.ECHO_COMBINE_FRAG, n, [i.texture, p.texture]), this.activePool.release(p), p = e;
        }
        this.activePool.release(i);
      }
      return p;
    }
    compositeFrame(e, t, r, i, n, a) {
      let o = this.compositeTime;
      this.compositeTime = i;
      try {
        return this.compositeFrameInner(e, t, r, i, n, a);
      } finally {
        this.compositeTime = o;
      }
    }
    compositeFrameInner(e, t, r, i, n, o) {
      let l = new Map();
      for (let t of e.layers) l.set(t.layer.id, t);
      let u = this.activePool.acquire(),
        f = this.activePool.acquire();
      for (let h of (this.clearTarget(u), e.layers)) {
        let c;
        if (h.isMatteSource) continue;
        if (h.layer.adjustment) {
          let s,
            c = h.effects.filter(e => "mask" === e.effectId),
            d = h.effects.filter(e => "stencil" === e.effectId),
            p = h.effects.filter(e => "mask" !== e.effectId && "stencil" !== e.effectId);
          if (0 === p.length) continue;
          let y = this.blurSettings(t);
          if (y?.enabled && (0, a.layerBlurEnabled)(h) && this.transformSweeps(h, t, i, y)) {
            let e = this.adjustmentCoverage(h, c, t, r, i, n, o, y);
            if (!e) continue;
            s = e;
          } else {
            if (s = this.activePool.acquire(), this.clearTarget(s), !this.rasterize(s, h, t, r, i, n, o)) {
              this.activePool.release(s);
              continue;
            }
            if (c.length > 0) {
              let e = this.penMaskAlpha(h, c);
              if (e) {
                let t = this.activePool.acquire(),
                  r = new Float32Array(32);
                r[20] = 0, r[21] = 1, this.pass(t, "matte", m.MATTE_FRAG, r, [s.texture, e]), this.activePool.release(s), s = t;
              }
            }
          }
          if (d.length > 0) {
            let e = {
                ...h,
                effects: d
              },
              a = this.runEffects(s, e, t, r, i, n);
            a !== s && (this.activePool.release(s), s = a);
          }
          let g = this.applyMatte(s, h, l, t, r, i, n, o);
          if (!g) continue;
          let b = !!this.blurSettings(t)?.enabled && (0, a.layerBlurEnabled)(h) && this.effectParamsAnimated(h.layer),
            v = {
              ...h,
              effects: p
            },
            x = this.timeFxBackdrop(e, h, p, t, r, i, n, o),
            w = x ?? u,
            _ = b ? this.runEffectsMotionBlur(w, v, t, r, i, n) : this.runEffects(w, v, t, r, i, n);
          if (x && _ !== x && this.activePool.release(x), _ === u) {
            this.activePool.release(g);
            continue;
          }
          let S = new Float32Array(32);
          S[20] = h.opacity, S[21] = C[h.blendMode], this.pass(f, "adjustment-mix", m.ADJUSTMENT_MIX_FRAG, S, [_.texture, u.texture, g.texture]), this.activePool.release(g), this.activePool.release(u), _ !== f && this.activePool.release(_), u = f, f = this.activePool.acquire();
          continue;
        }
        let d = this.blurSettings(t),
          p = !!d?.enabled && (0, a.layerBlurEnabled)(h);
        if (h.effects.some(e => s.EFFECTS_BY_ID.get(e.effectId)?.timeEffect)) {
          let e = this.rasterizeTimeFx(h, t, r, i, n, o, p ? d : null);
          if (!e) continue;
          c = e;
        } else if (p && this.blurSweepMatters(h, t, i, d)) {
          let e = this.rasterizeMotionBlur(h, t, r, i, n, o);
          if (!e) continue;
          c = e;
        } else if (h.effects.some(e => s.EFFECTS_BY_ID.get(e.effectId)?.padded)) {
          let e = this.renderPadded(h, t, r, i, n, o);
          if (!e) continue;
          c = e;
        } else {
          let e = this.activePool.acquire();
          if (this.clearTarget(e), !this.rasterize(e, h, t, r, i, n, o)) {
            this.activePool.release(e);
            continue;
          }
          (c = this.runEffects(e, h, t, r, i, n)) !== e && this.activePool.release(e);
        }
        let y = this.applyMatte(c, h, l, t, r, i, n, o);
        y && (c = y, c = this.overlayTextSelection(c, h, t, i), this.composite(c, u, f, h.opacity, h.blendMode), this.activePool.release(c), this.activePool.release(u), u = f, f = this.activePool.acquire());
      }
      return this.activePool.release(f), u;
    }
    renderNested(e, t, r, i, depth, a = null) {
      let o = this.activePool,
        {
          w: s,
          h: l
        } = this.scaledSize(e.width, e.height),
        bakeKind = e.modCompound && this.compoundBakeSources && !this.groupMatrix && !this.textCache.interactive
          ? this.compoundBakeKind(e, t) : "live",
        bakeKey = bakeKind === "live" ? null : JSON.stringify([e.id, bakeKind === "static" && r >= 0 && r < e.duration ? null : r, i, depth, this.resScale, a]),
        cached = this.compoundBakes.get(bakeKey);
      if (cached) {
        this.compoundBakes.delete(bakeKey);
        this.compoundBakes.set(bakeKey, cached);
        return cached.texture;
      }
      const u = this.getPool(s, l, depth);
      this.activePool = u, u.releaseAll();
      let f = this.padOffset;
      this.padOffset = null;
      let h = this.compositeComp(e, t, r, i, depth, a),
        c = this.acquireNested(s, l),
        d = this.gl;
      d.bindFramebuffer(d.FRAMEBUFFER, c.fbo), d.viewport(0, 0, s, l), d.clearColor(0, 0, 0, 0), d.clear(d.COLOR_BUFFER_BIT);
      let p = new Float32Array(32);
      p[8] = s, p[9] = l, this.pass({
        texture: c.texture,
        fbo: c.fbo
      }, "copy", m.COPY_FRAG, p, [h.texture], {
        width: s,
        height: l
      }), u.release(h), this.activePool = o, this.padOffset = f;
      const bytes = s * l * (this.hdrWorking ? 16 : 4), budget = 64 * 1024 * 1024;
      if (bakeKey && bytes <= budget && !this.frameIncomplete && !this.frameMissingSources && !n.modEvalStatus?.pendingAudio) {
        while (this.compoundBakeBytes + bytes > budget) {
          const [key, entry] = this.compoundBakes.entries().next().value;
          this.gl.deleteTexture(entry.texture);
          this.gl.deleteFramebuffer(entry.fbo);
          this.compoundBakes.delete(key);
          this.compoundBakeBytes -= entry.bytes;
        }
        this.nestedTextures.pop();
        this.compoundBakes.set(bakeKey, {...c, bytes});
        this.compoundBakeBytes += bytes;
      }
      return c.texture;
    }
    acquireNested(e, t) {
      let r = this.gl,
        i = (0, p.createSourceTexture)(r);
      r.bindTexture(r.TEXTURE_2D, i), r.texImage2D(r.TEXTURE_2D, 0, this.hdrWorking ? r.RGBA32F : r.RGBA, e, t, 0, r.RGBA, this.hdrWorking ? r.FLOAT : r.UNSIGNED_BYTE, null);
      let n = r.createFramebuffer();
      if (!n) throw Error("Failed to create framebuffer");
      r.bindFramebuffer(r.FRAMEBUFFER, n), r.framebufferTexture2D(r.FRAMEBUFFER, r.COLOR_ATTACHMENT0, r.TEXTURE_2D, i, 0), r.bindFramebuffer(r.FRAMEBUFFER, null);
      let a = {
        texture: i,
        fbo: n
      };
      return this.nestedTextures.push(a), a;
    }
    async render(e, t, r, i, a = "scrub", o = !1, s = [e]) {
      this.textCache.interactive = !!(this.videos.modPreview && this.modTextInteraction && a !== "export");
      const modProfileEnabled=!!(this.videos.modPreview&&globalThis.AnimoiaPlayback?.get().profileCosts);
      if(!modProfileEnabled){this.modCostWindow=null;this.modCostFrame=null}
      else {this.modCostFrame={compId:e.id,layers:new Map(),effects:new Map(),stack:[]};if(this.modCostWindow?.compId!==e.id)this.modCostWindow=null}
      let modProfileSuccess=false;
      try {

      this.modUsedPools = this.videos.modPreview ? new Set() : null;
      const modScale = i.width / e.width,
        modTrimPools = this.videos.modPreview && (this.modPreviousScale !== modScale || globalThis.AnimoiaPlayback?.lowMemory());
      this.modPreviousScale = modScale;
      let l = t.some(e => e.hdr?.format === "exr");
      const canBake = this.videos.modPreview && a === "scrub" && !globalThis.AnimoiaPlayback?.lowMemory() &&
        globalThis.document?.fonts?.status !== "loading" && s.some(comp => comp.modCompound),
        fontGeneration = canBake ? modCompoundFonts.fontKnowledgeGeneration() : 0;
      if (this.compoundBakeSources && (!canBake || this.compoundBakeSources.assets !== t || this.compoundBakeSources.comps !== s ||
          this.compoundBakeSources.fontGeneration !== fontGeneration || this.hdrWorking !== l)) {
        this.clearCompoundBakes();
      }
      if (canBake && !this.compoundBakeSources) this.compoundBakeSources = {assets: t, comps: s, fontGeneration};
      if (l && (0, p.requireHdrRendering)(this.gl), l !== this.hdrWorking) {
        for (let e of this.pools.values()) e.destroy();
        this.pools.clear(), this.hdrWorking = l;
      }
      for (let e of (this.compsById.clear(), s)) this.compsById.set(e.id, e);
      this.frameMissingSources = this.frameIncomplete = !1, (0, n.setModEvalAssets)(t), (0, n.setModEvalCompositions)(s), n.modEvalStatus.pendingAudio = !1, await this.seekVideos(e, t, r, 0, new Set([e.id])), this.resScale = Math.min(1, Math.max(.01, i.width / e.width));
      let {
        w: u,
        h: f
      } = this.scaledSize(e.width, e.height);
      this.activePool = this.getPool(u, f, 0), this.activePool.releaseAll(), this.publishOverlayMeshes && this.publishedMeshLayers.clear();
      let h = this.compositeComp(e, t, r, a, 0);
      if (this.publishOverlayMeshes) {
        let e = !1;
        for (let t of M.puppetDebugMeshes.keys()) this.publishedMeshLayers.has(t) || (M.puppetDebugMeshes.delete(t), e = !0);
        e && M.puppetMeshEpoch.bump();
      }
      {
        let t = new Float32Array(32);
        t[8] = i.width, t[9] = i.height;
        let r = o ? {
          r: 0,
          g: 0,
          b: 0,
          a: 0
        } : e.bgColor;
        t[12] = r.r, t[13] = r.g, t[14] = r.b, t[15] = r.a, this.pass(i, "blit", m.BLIT_FRAG, t, [h.texture], {
          flipY: i.flipY,
          width: i.width,
          height: i.height
        });
      }
      for (let e of (this.activePool.release(h), this.gl.bindFramebuffer(this.gl.FRAMEBUFFER, null), n.modEvalStatus.pendingAudio && (this.frameIncomplete = !0), this.nestedTextures)) this.gl.deleteTexture(e.texture), this.gl.deleteFramebuffer(e.fbo);
      this.nestedTextures = [];
      if (modTrimPools) for (const [key, pool] of this.pools) if (!this.modUsedPools?.has(key)) {
        pool.destroy();
        this.pools.delete(key);
      }
    
      modProfileSuccess=true;
      } finally {if(modProfileSuccess&&this.modCostFrame)this.modCostPublish();this.modCostFrame=null}
}
    presentTexture(e, t) {
      let r = new Float32Array(32);
      r[8] = t.width, r[9] = t.height, this.pass(t, "blit-premultiplied", m.BLIT_PREMULTIPLIED_FRAG, r, [e], {
        flipY: t.flipY,
        width: t.width,
        height: t.height
      }), this.gl.bindFramebuffer(this.gl.FRAMEBUFFER, null);
    }
    cubeLut(text){
      if(!text)return null;
      const cache=this.cubeTextures??=new Map();
      if(cache.has(text))return cache.get(text);
      let lut;
      try{lut=s.parseCube(text)}catch{return null}
      const gl=this.gl,tex=gl.createTexture(),side=lut.grid*lut.size;
      gl.bindTexture(gl.TEXTURE_2D,tex);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.NEAREST);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.NEAREST);
      gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA32F,side,side,0,gl.RGBA,gl.FLOAT,lut.atlas);
      const result={tex,size:lut.size,grid:lut.grid,min:lut.min,max:lut.max};
      cache.set(text,result);
      if(cache.size>8){const key=cache.keys().next().value;gl.deleteTexture(cache.get(key).tex);cache.delete(key)}
      return result;
    }
    releaseDocumentCaches(e) {
      this.clearCompoundBakes();
      if(this.cubeTextures){for(const lut of this.cubeTextures.values())this.gl.deleteTexture(lut.tex);this.cubeTextures.clear()}
      for (let e of (this.glowRenderer?.destroy(), this.glowRenderer = null, this.pools.values())) e.destroy();
      for (let e of (this.pools.clear(), this.nestedTextures)) this.gl.deleteTexture(e.texture), this.gl.deleteFramebuffer(e.fbo);
      if (this.nestedTextures = [], this.textCache.destroy(), this.pathCache.destroy(), this.gradientShapes.destroy(), this.masks.destroy(), this.spectrumFx.destroy(), this.puppetCache.clear(), e) {
        for (let t of this.imageCache.assetIds()) e.has(t) || this.imageCache.evict(t);
        for (let t of this.videos.assetIds()) e.has(t) || this.videos.evict(t);
        for (let [t, r] of [...this.videoTextures]) {
          let i = t.includes("::") ? t.slice(0, t.indexOf("::")) : t;
          e.has(i) || (this.gl.deleteTexture(r), this.videoTextures.delete(t));
        }
      } else {
        for (let e of (this.imageCache.destroy(), this.videos.destroy(), this.videoTextures.values())) this.gl.deleteTexture(e);
        this.videoTextures.clear();
      }
      this.videoUploadStamps.clear(), this.preparedVideoKeys.clear(), this.videoSourceKeys.clear(), this.videoLiveSourceKeys.clear(), this.compsById.clear();
    }
    destroy() {
      this.releaseDocumentCaches(), this.puppetGL && (this.gl.deleteProgram(this.puppetGL.program), this.gl.deleteVertexArray(this.puppetGL.vao), this.gl.deleteBuffer(this.puppetGL.restBuf), this.gl.deleteBuffer(this.puppetGL.defBuf), this.gl.deleteBuffer(this.puppetGL.idxBuf), this.puppetGL = null), this.puppetAlphaRT && (this.gl.deleteTexture(this.puppetAlphaRT.tex), this.gl.deleteFramebuffer(this.puppetAlphaRT.fbo), this.puppetAlphaRT = null), this.alphaBoundsRT && (this.gl.deleteTexture(this.alphaBoundsRT.tex), this.gl.deleteFramebuffer(this.alphaBoundsRT.fbo), this.alphaBoundsRT = null), this.ditherRT && (this.gl.deleteTexture(this.ditherRT.tex), this.gl.deleteFramebuffer(this.ditherRT.fbo), this.ditherRT = null), this.pathPlacementTex && (this.gl.deleteTexture(this.pathPlacementTex), this.pathPlacementTex = null), this.programs.destroy();
    }
  }
  e.s(["Renderer", 0, U]);
}
