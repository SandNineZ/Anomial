// Recovered factory; IDs 45991. Original names not inferred.
// Bundle: out/_next/static/chunks/0vrco6t_a2cl6.js
e => {
  "use strict";

  var t = e.i(88752),
    r = e.i(35356),
    a = e.i(25194),
    a = a,
    n = e.i(73429),
    i = e.i(31065),
    s = e.i(96908),
    l = e.i(61161),
    o = e.i(27027),
    c = e.i(83603),
    d = e.i(4204),
    u = e.i(71969),
    h = e.i(12029),
    m = e.i(83819);
  let f = (0, e.i(6927).default)("scan-search", [["path", {
    d: "M3 7V5a2 2 0 0 1 2-2h2",
    key: "aa7l1z"
  }], ["path", {
    d: "M17 3h2a2 2 0 0 1 2 2v2",
    key: "4qcy5o"
  }], ["path", {
    d: "M21 17v2a2 2 0 0 1-2 2h-2",
    key: "6vwrx8"
  }], ["path", {
    d: "M7 21H5a2 2 0 0 1-2-2v-2",
    key: "ioqczr"
  }], ["circle", {
    cx: "12",
    cy: "12",
    r: "3",
    key: "1v7zrd"
  }], ["path", {
    d: "m16 16-1.9-1.9",
    key: "1dq9hf"
  }]]);
  var x = e.i(44501),
    p = e.i(86635),
    g = e.i(87271),
    y = e.i(61387),
    b = e.i(75442),
    k = e.i(62749),
    v = e.i(87163),
    w = e.i(78502),
    S = e.i(60910),
    M = e.i(55836),
    j = e.i(34581),
    N = e.i(47206),
    C = e.i(74699),
    E = e.i(62772),
    T = e.i(47944);
  let R = "tracking-sequence";
  class P {
    fps;
    video;
    canvas;
    ctx;
    readyPromise;
    currentFrame;
    destroyed;
    seq;
    width;
    height;
    duration;
    constructor(e, t, r) {
      if (this.fps = r, this.video = null, this.currentFrame = -1, this.destroyed = !1, this.seq = null, this.width = 0, this.height = 0, this.duration = 0, !Number.isFinite(r) || r <= 0 || t && t.fps !== r) throw Error("Tracking reader requires the source frame rate");
      const a = document.createElement("canvas");
      this.canvas = a;
      const n = a.getContext("2d", {
        willReadFrequently: !0
      });
      if (!n) throw Error("2D canvas unavailable");
      if (this.ctx = n, t) {
        const r = new T.VideoSourceManager();
        this.seq = {
          mgr: r,
          meta: t,
          url: e
        }, this.duration = t.sizes.length / t.fps, this.readyPromise = (async () => {
          r.seekExact(R, e, 0, t);
          let n = performance.now() + 2e4;
          for (; performance.now() < n;) {
            if (this.destroyed) throw Error("Reader destroyed");
            let n = r.get(R, e, t),
              i = n ? (0, T.drawableSize)(n) : null;
            if (i && i.width > 0 && i.height > 0) {
              this.width = i.width, this.height = i.height, a.width = this.width, a.height = this.height;
              return;
            }
            await new Promise(e => setTimeout(e, 60));
          }
          throw Error("Image sequence failed to load");
        })();
        return;
      }
      const i = document.createElement("video");
      i.muted = !0, i.playsInline = !0, i.preload = "auto", i.crossOrigin = "anonymous", i.src = e, this.video = i, this.readyPromise = new Promise((e, t) => {
        i.addEventListener("loadedmetadata", () => {
          this.width = i.videoWidth, this.height = i.videoHeight, this.duration = i.duration, this.canvas.width = this.width, this.canvas.height = this.height, e();
        }, {
          once: !0
        }), i.addEventListener("error", () => t(Error("Video failed to load")), {
          once: !0
        });
      });
    }
    get isSequence() {
      return null !== this.seq;
    }
    async drawSequenceAt(e) {
      let t = this.seq;
      if (!t) return;
      let r = await t.mgr.seekExact(R, t.url, e, t.meta);
      if (!r || this.destroyed) return;
      let a = t.mgr.get(R, t.url, t.meta) ?? r;
      this.ctx.drawImage(a, 0, 0, this.width, this.height);
    }
    ready() {
      return this.readyPromise;
    }
    get frameIndex() {
      return this.currentFrame;
    }
    currentCanvas() {
      return this.canvas;
    }
    async playRange(e, t, r, a, n = !0) {
      if (t !== this.fps) throw Error("Tracking frame rate does not match the source");
      if (await this.readyPromise, this.destroyed) throw Error("Reader destroyed");
      if (this.currentFrame >= e) return this.currentFrame;
      if (this.seq) {
        let i = Math.max(0, this.currentFrame + 1),
          s = performance.now();
        for (let l = i; l <= e; l++) {
          if (!n) {
            let e = s + (l - i + 1) / t * 1e3 - performance.now();
            e > 0 && (await new Promise(t => setTimeout(t, e)));
          }
          if (this.destroyed || a?.()) break;
          await this.seekFrame(l, t);
          try {
            r(l);
          } catch {
            break;
          }
        }
        return this.currentFrame;
      }
      let i = this.video;
      if (!i) throw Error("Reader destroyed");
      return new Promise((s, l) => {
        let o = !1,
          c = 0,
          d = () => {
            o || (o = !0, i.pause(), i.playbackRate = 1, i.removeEventListener("ended", u), s(this.currentFrame));
          },
          u = () => d(),
          h = (s, l) => {
            if (o) return;
            if (this.destroyed || a?.()) return d();
            let u = Math.floor(l.mediaTime * t + 1e-4);
            if (u > e) return d();
            if (u > this.currentFrame) {
              n && (u > this.currentFrame + 1 ? (i.playbackRate = Math.max(.25, i.playbackRate / 2), c = 0) : ++c >= 30 && i.playbackRate < 1 && (i.playbackRate = Math.min(1, 2 * i.playbackRate), c = 0)), this.ctx.drawImage(i, 0, 0, this.width, this.height), this.currentFrame = u;
              try {
                r(u);
              } catch {
                return d();
              }
            }
            if (u >= e) return d();
            i.requestVideoFrameCallback(h);
          };
        i.requestVideoFrameCallback(h), i.addEventListener("ended", u, {
          once: !0
        }), i.play().catch(e => {
          o || (o = !0, i.removeEventListener("ended", u), l(e));
        });
      });
    }
    async seekFrame(e, t) {
      if (t !== this.fps) throw Error("Tracking frame rate does not match the source");
      if (await this.readyPromise, this.destroyed) throw Error("Reader destroyed");
      if (e !== this.currentFrame) {
        let r = Math.min(Math.max(0, (e + .5) / t), Math.max(0, this.duration - .001));
        if (this.seq) {
          if (await this.drawSequenceAt(r), this.destroyed) throw Error("Reader destroyed");
          return this.currentFrame = e, this.canvas;
        }
        let a = this.video;
        if (!a) throw Error("Reader destroyed");
        await new Promise((e, t) => {
          let n = () => {
              a.removeEventListener("error", i), e();
            },
            i = () => {
              a.removeEventListener("seeked", n), t(Error("Seek failed"));
            };
          a.addEventListener("seeked", n, {
            once: !0
          }), a.addEventListener("error", i, {
            once: !0
          }), a.currentTime = r;
        }), this.ctx.drawImage(a, 0, 0, this.width, this.height), this.currentFrame = e;
      }
      return this.canvas;
    }
    getGrayPatch(e, t, r) {
      let a = Math.round(e.x - t / 2),
        n = Math.round(e.y - r / 2),
        i = new Float32Array(t * r),
        s = Math.max(0, a),
        l = Math.max(0, n),
        o = Math.min(this.width, a + t),
        c = Math.min(this.height, n + r);
      if (o > s && c > l) {
        let e = this.ctx.getImageData(s, l, o - s, c - l).data;
        for (let r = l; r < c; r++) for (let c = s; c < o; c++) {
          let d = ((r - l) * (o - s) + (c - s)) * 4;
          i[(r - n) * t + (c - a)] = .299 * e[d] + .587 * e[d + 1] + .114 * e[d + 2];
        }
      }
      return {
        data: i,
        x0: a,
        y0: n
      };
    }
    destroy() {
      if (this.destroyed = !0, this.seq) {
        this.seq.mgr.destroy(), this.seq = null;
        return;
      }
      this.video && (this.video.removeAttribute("src"), this.video.load());
    }
  }
  let z = {
    low: 3,
    medium: 2,
    high: 1
  };
  function F() {
    return new Promise(e => {
      "u" > typeof document && document.hidden ? setTimeout(e, 0) : requestAnimationFrame(() => e());
    });
  }
  class I {
    canceled = !1;
    running = !1;
    cancel() {
      this.canceled = !0;
    }
    async run(e) {
      let {
        reader: t,
        fps: r,
        startFrame: a,
        endFrame: n,
        direction: i,
        onFlush: s,
        onProgress: l,
        onDone: o,
        onError: c
      } = e;
      this.running = !0, this.canceled = !1;
      let d = Math.abs(n - a);
      if (0 === d || 0 === e.trackers.length) {
        this.running = !1, o(!1);
        return;
      }
      try {
        await t.ready(), await t.seekFrame(a, r);
        let c = e.trackers.map(e => {
          let t = e.samples[a],
            r = t?.ok ? {
              x: t.x,
              y: t.y
            } : {
              ...e.point
            };
          return {
            tracker: e,
            pos: r,
            tpl: null,
            pending: {},
            dirty: !!t?.m
          };
        });
        for (let e of c) {
          let r = Math.max(8, Math.round(e.tracker.trackSize));
          e.tpl = t.getGrayPatch(e.pos, r, r).data;
          let n = e.tracker.samples[a]?.m;
          e.pending[a] = {
            x: e.pos.x,
            y: e.pos.y,
            ok: !0,
            c: 1,
            ...(n ? {
              m: 1
            } : {})
          };
        }
        let u = performance.now(),
          h = 0,
          m = a,
          f = e => {
            let r = new Map(c.map(e => [e.tracker.id, {
              ...e.pos
            }]));
            for (let r of c) {
              let a = r.tracker,
                n = (a.samplesRev ?? 0) === (a.rev ?? 0),
                i = a.samples[e];
              if (i?.m) {
                r.pos = {
                  x: i.x,
                  y: i.y
                };
                let n = Math.max(8, Math.round(a.trackSize));
                r.tpl = t.getGrayPatch(r.pos, n, n).data, r.pending[e] = i, r.dirty = !0;
                continue;
              }
              if (n && !r.dirty && i?.ok && !(e in r.pending)) {
                r.pos = {
                  x: i.x,
                  y: i.y
                };
                let e = Math.max(8, Math.round(a.trackSize));
                r.tpl = t.getGrayPatch(r.pos, e, e).data;
                continue;
              }
              let s = Math.max(8, Math.round(a.trackSize)),
                l = Math.max(s + 4, Math.round(a.searchSize.x)),
                o = Math.max(s + 4, Math.round(a.searchSize.y)),
                c = t.getGrayPatch(r.pos, l, o);
              r.tpl || (r.tpl = t.getGrayPatch(r.pos, s, s).data);
              let d = function (e, t, r, a, n, i, s) {
                  let l = 0;
                  for (let t = 0; t < e.length; t++) l += e[t];
                  l /= e.length;
                  let o = new Float32Array(e.length),
                    c = 0;
                  for (let t = 0; t < e.length; t++) o[t] = e[t] - l, c += o[t] * o[t];
                  c = Math.sqrt(c);
                  let d = n - t,
                    u = i - r,
                    h = {
                      ox: 0,
                      oy: 0,
                      score: -2
                    },
                    m = new Map(),
                    f = (e, i) => {
                      let s = `${e},${i}`,
                        l = m.get(s);
                      if (void 0 !== l) return l;
                      let d = 0;
                      for (let s = 0; s < r; s++) {
                        let r = (i + s) * n + e;
                        for (let e = 0; e < t; e++) d += a[r + e];
                      }
                      let u = d / (t * r),
                        h = 0,
                        f = 0;
                      for (let s = 0; s < r; s++) {
                        let r = (i + s) * n + e,
                          l = s * t;
                        for (let e = 0; e < t; e++) {
                          let t = a[r + e] - u;
                          h += t * o[l + e], f += t * t;
                        }
                      }
                      let x = c * Math.sqrt(f),
                        p = x > 1e-6 ? h / x : -1;
                      return m.set(s, p), p;
                    };
                  for (let e = 0; e <= u; e += s) for (let t = 0; t <= d; t += s) {
                    let r = f(t, e);
                    r > h.score && (h = {
                      ox: t,
                      oy: e,
                      score: r
                    });
                  }
                  if (s > 1) for (let e = Math.max(0, h.oy - s); e <= Math.min(u, h.oy + s); e++) for (let t = Math.max(0, h.ox - s); t <= Math.min(d, h.ox + s); t++) {
                    let r = f(t, e);
                    r > h.score && (h = {
                      ox: t,
                      oy: e,
                      score: r
                    });
                  }
                  for (let [e, t] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) {
                    let r = h.ox + e,
                      a = h.oy + t;
                    r >= 0 && r <= d && a >= 0 && a <= u && f(r, a);
                  }
                  return {
                    ...h,
                    scores: m
                  };
                }(r.tpl, s, s, c.data, l, o, z[a.quality]),
                u = "low" === a.quality ? {
                  dx: 0,
                  dy: 0
                } : function (e) {
                  let t = (t, r) => e.scores.get(`${t},${r}`),
                    r = e.score,
                    a = t(e.ox - 1, e.oy),
                    n = t(e.ox + 1, e.oy),
                    i = t(e.ox, e.oy - 1),
                    s = t(e.ox, e.oy + 1),
                    l = 0,
                    o = 0;
                  if (void 0 !== a && void 0 !== n) {
                    let e = a - 2 * r + n;
                    Math.abs(e) > 1e-9 && (l = Math.max(-.5, Math.min(.5, .5 * (a - n) / e)));
                  }
                  if (void 0 !== i && void 0 !== s) {
                    let e = i - 2 * r + s;
                    Math.abs(e) > 1e-9 && (o = Math.max(-.5, Math.min(.5, .5 * (i - s) / e)));
                  }
                  return {
                    dx: l,
                    dy: o
                  };
                }(d),
                h = c.x0 + d.ox + u.dx + s / 2,
                m = c.y0 + d.oy + u.dy + s / 2,
                f = d.score >= a.confidence;
              r.pending[e] = {
                x: h,
                y: m,
                ok: f,
                c: Math.max(0, Math.min(1, d.score))
              }, f && (r.pos = {
                x: h,
                y: m
              }, "high" === a.quality && (r.tpl = t.getGrayPatch(r.pos, s, s).data));
            }
            if (i > 0 && e > m + 1) for (let t of c) {
              let a = r.get(t.tracker.id),
                n = t.pending[e];
              if (!a || !n) continue;
              let i = e - m;
              for (let r = m + 1; r < e; r++) {
                let e = (r - m) / i;
                t.pending[r] = {
                  x: a.x + (n.x - a.x) * e,
                  y: a.y + (n.y - a.y) * e,
                  ok: n.ok,
                  c: n.c
                };
              }
            }
            for (let t of (m = e, h++, c)) Object.keys(t.pending).length > 0 && (s(t.tracker.id, t.pending), t.pending = {});
            let a = (performance.now() - u) / 1e3,
              n = h >= 3 ? a / h * (d - h) : null;
            l({
              processed: h,
              total: d,
              etaSeconds: n,
              frame: e
            });
          };
        if (i > 0 && d > 4) {
          await t.playRange(n, r, f, () => this.canceled);
          for (let e = Math.max(t.frameIndex + 1, a + 1); e <= n && !this.canceled; e++) await t.seekFrame(e, r), f(e), await F();
        } else for (let e = a + i; (i > 0 ? e <= n : e >= n) && !this.canceled; e += i) await t.seekFrame(e, r), f(e), await F();
        for (let e of c) Object.keys(e.pending).length > 0 && s(e.tracker.id, e.pending);
        this.running = !1, o(this.canceled);
      } catch (e) {
        this.running = !1, c(e instanceof Error ? e.message : "Tracking failed");
      }
    }
  }
  function L(e, t, r) {
    let a = t + 1,
      n = new Float64Array((t + 1) * (r + 1));
    for (let i = 1; i <= r; i++) {
      let r = 0;
      for (let s = 1; s <= t; s++) r += e[(i - 1) * t + (s - 1)], n[i * a + s] = n[(i - 1) * a + s] + r;
    }
    return n;
  }
  function A(e, t, r, a, n) {
    let i = t + 1,
      s = r - n,
      l = a - n,
      o = r + n + 1,
      c = a + n + 1;
    return e[c * i + o] - e[l * i + o] - e[c * i + s] + e[l * i + s];
  }
  function O(e, t, r) {
    let a = e - 2 * t + r;
    return a >= 0 ? 0 : Math.max(-.5, Math.min(.5, .5 * (e - r) / a));
  }
  function D(e) {
    var t;
    let r;
    return r = (t = [...e].sort((e, t) => e - t)).length >> 1, 0 === t.length ? 0 : t.length % 2 ? t[r] : (t[r - 1] + t[r]) / 2;
  }
  function _(e) {
    return {
      x: D(e.map(e => e.x)),
      y: D(e.map(e => e.y))
    };
  }
  function q(e, t) {
    return Math.hypot(e.x - t.x, e.y - t.y);
  }
  function H(e, t) {
    return 1.4826 * D(e.map(e => q(e, t)));
  }
  function $(e) {
    return !!e?.ok && Number.isFinite(e.x) && Number.isFinite(e.y);
  }
  function W(e) {
    return !!e && Number.isSafeInteger(e.start) && Number.isSafeInteger(e.end) && e.start >= 0 && e.end >= e.start && Number.isSafeInteger(e.end - e.start + 1);
  }
  function K(e, t) {
    let r = 0,
      a = e.length;
    for (; r < a;) {
      let n = r + a >> 1;
      e[n] < t ? r = n + 1 : a = n;
    }
    let n = e.length - 1,
      i = t => e[t >= r ? t + 1 : t],
      s = n >> 1;
    return n % 2 ? i(s) : (i(s - 1) + i(s)) / 2;
  }
  var B = e.i(86100),
    G = e.i(47163),
    U = e.i(69133),
    X = e.i(50637),
    V = e.i(3548),
    Y = e.i(4110),
    J = e.i(96410),
    Z = e.i(1522),
    Q = e.i(14832),
    ee = e.i(23370),
    et = e.i(75814),
    er = e.i(52116),
    ea = e.i(5596),
    en = e.i(26722);
  function ei({
    reader: e,
    frame: a,
    fps: n,
    trackers: i,
    selectedIds: s,
    onSelect: l,
    onMoveTracker: o,
    onResizeTrack: c,
    onResizeSearch: d,
    disabled: u,
    playing: h,
    zoom: m,
    recenterTick: f,
    onZoomChange: x,
    onFitScale: p,
    pathVisible: g,
    pathWindow: y
  }) {
    let b = (0, r.useRef)(null),
      w = (0, r.useRef)(null),
      M = (0, r.useRef)(null),
      j = (0, r.useRef)(!1),
      N = (0, r.useRef)({
        scale: 1,
        ox: 0,
        oy: 0
      }),
      T = (0, r.useRef)(0),
      R = (0, r.useRef)(null),
      P = (0, r.useRef)(0),
      z = (0, S.useSpaceHeld)(),
      [F, I] = (0, r.useState)(null),
      [L, A] = (0, r.useState)(J.STAGE_FALLBACK);
    (0, r.useEffect)(() => {
      A((0, J.readStageColor)());
    }, []), (0, r.useEffect)(() => {
      R.current = null;
    }, [f]);
    let O = (0, r.useCallback)((e, t) => (0, C.trackerDisplayPoint)(e, t ?? a), [a]),
      D = (0, r.useRef)(m);
    (0, r.useEffect)(() => {
      D.current = m;
    }, [m]);
    let _ = (0, r.useRef)(-2),
      q = (0, r.useRef)(!1),
      H = (0, r.useCallback)(t => {
        let r = b.current,
          n = w.current;
        if (!r || !n || !e) return;
        let l = window.devicePixelRatio || 1,
          o = n.clientWidth,
          c = n.clientHeight;
        if (0 === o || 0 === c) return;
        let d = Math.round(o * l),
          m = Math.round(c * l);
        r.width !== d && (r.width = d), r.height !== m && (r.height = m);
        let f = `${o}px`,
          x = `${c}px`;
        r.style.width !== f && (r.style.width = f), r.style.height !== x && (r.style.height = x);
        let k = r.getContext("2d");
        if (!k) return;
        k.setTransform(l, 0, 0, l, 0, 0), k.clearRect(0, 0, o, c);
        let S = Math.min(o / e.width, c / e.height);
        S !== P.current && (P.current = S, p(S));
        let j = D.current,
          C = "fit" === j ? S : "fit100" === j ? Math.min(S, 1) : j,
          T = R.current ?? {
            x: e.width / 2,
            y: e.height / 2
          },
          z = o / 2 - T.x * C,
          F = c / 2 - T.y * C;
        N.current = {
          scale: C,
          ox: z,
          oy: F
        };
        let I = e.width * C,
          A = e.height * C;
        k.fillStyle = L, k.fillRect(z, F, I, A), k.imageSmoothingQuality = M.current?.kind === "pan" ? "low" : "high", k.drawImage(t, z, F, I, A), _.current = e.frameIndex, q.current = !1, k.strokeStyle = J.STAGE_HAIRLINE, k.lineWidth = 1, k.strokeRect(z + .5, F + .5, I - 1, A - 1);
        let H = (u || h) && e.frameIndex >= 0 ? e.frameIndex : a;
        for (let e of i) {
          let t = s.includes(e.id),
            r = !t,
            a = O(e, H),
            n = z + a.x * C,
            i = F + a.y * C,
            l = e.trackSize / 2 * C,
            o = e.searchSize.x / 2 * C,
            c = e.searchSize.y / 2 * C,
            d = (0, v.trackerTagColor)(e);
          k.globalAlpha = t ? 1 : r ? .5 : .7;
          let u = e => {
            k.setLineDash(e), k.beginPath(), k.rect(n - o, i - c, 2 * o, 2 * c), k.strokeStyle = J.CONTROL_HALO, k.lineWidth = J.CONTROL_HALO_WIDTH, k.stroke(), k.strokeStyle = d, k.lineWidth = J.CONTROL_STROKE_WIDTH, k.stroke(), k.setLineDash([]);
          };
          if (r || u([4, 3]), k.beginPath(), k.rect(n - l, i - l, 2 * l, 2 * l), k.moveTo(n - 6, i), k.lineTo(n + 6, i), k.moveTo(n, i - 6), k.lineTo(n, i + 6), k.strokeStyle = J.CONTROL_HALO, k.lineWidth = J.CONTROL_HALO_WIDTH, k.stroke(), k.strokeStyle = d, k.lineWidth = J.CONTROL_STROKE_WIDTH, k.stroke(), t) for (let [e, t] of (k.fillStyle = d, k.strokeStyle = J.CONTROL_HANDLE_OUTLINE, k.lineWidth = J.CONTROL_STROKE_WIDTH, [[n + l, i + l], [n + o, i + c]])) k.fillRect(e - 3.5, t - 3.5, 7, 7), k.strokeRect(e - 3.5, t - 3.5, 7, 7);
          r || (k.font = "10px sans-serif", k.lineJoin = "round", k.strokeStyle = J.CONTROL_HALO, k.lineWidth = J.CONTROL_HALO_WIDTH, k.strokeText(e.name, n - o, i - c - 4), k.fillStyle = d, k.fillText(e.name, n - o, i - c - 4)), k.globalAlpha = 1;
        }
        if (g && s.length > 0) {
          let e = H - y,
            t = H + y;
          for (let r of i) {
            if (!s.includes(r.id)) continue;
            let a = (0, E.effectiveSamples)(r),
              n = Object.keys(a).map(Number).filter(r => r >= e && r <= t && a[r].ok).sort((e, t) => e - t);
            if (n.length < 2) continue;
            for (let [r, i, s] of [[e, H, "rgba(255, 0, 0, 0.9)"], [H, t, "rgba(0, 80, 255, 0.9)"]]) {
              let e = n.filter(e => e >= r && e <= i);
              e.length < 2 || (k.strokeStyle = s, k.lineWidth = 1.5, k.beginPath(), e.forEach((e, t) => {
                let r = a[e],
                  n = z + r.x * C,
                  i = F + r.y * C;
                0 === t ? k.moveTo(n, i) : k.lineTo(n, i);
              }), k.stroke());
            }
            for (let e of n) {
              if (e === H) continue;
              let t = a[e];
              k.fillStyle = e < H ? "rgba(255, 0, 0, 0.9)" : "rgba(0, 80, 255, 0.9)", k.beginPath(), k.arc(z + t.x * C, F + t.y * C, 1.5, 0, 2 * Math.PI), k.fill();
            }
            let i = a[H];
            if (i?.ok) {
              let e = z + i.x * C,
                t = F + i.y * C;
              k.fillStyle = "#ffffff", k.beginPath(), k.arc(e, t, 3, 0, 2 * Math.PI), k.fill(), k.strokeStyle = "rgba(0,0,0,0.8)", k.lineWidth = 1, k.beginPath(), k.arc(e, t, 3.5, 0, 2 * Math.PI), k.stroke();
            }
          }
        }
      }, [e, a, i, s, O, u, h, m, g, y, p, f, L]),
      $ = (0, r.useCallback)(async () => {
        let t;
        if (!e) return;
        let r = ++T.current;
        if (u || h || e.frameIndex === a) t = e.currentCanvas();else {
          try {
            t = await e.seekFrame(a, n);
          } catch {
            return;
          }
          if (r !== T.current) return;
        }
        H(t);
      }, [e, a, n, u, h, H]);
    (0, r.useEffect)(() => {
      if (u || h) {
        q.current = !0;
        return;
      }
      $();
    }, [$, u, h]);
    let W = (0, r.useRef)($);
    W.current = $;
    let K = (0, r.useRef)(0),
      B = (0, r.useCallback)(() => {
        K.current || (K.current = requestAnimationFrame(() => {
          K.current = 0, W.current();
        }));
      }, []);
    (0, r.useEffect)(() => () => cancelAnimationFrame(K.current), []), (0, r.useEffect)(() => {
      if (!u && !h) return;
      q.current = !0;
      let t = 0,
        r = () => {
          e && (q.current || e.frameIndex !== _.current) && W.current(), t = requestAnimationFrame(r);
        };
      return t = requestAnimationFrame(r), () => cancelAnimationFrame(t);
    }, [u, h, e]), (0, r.useEffect)(() => {
      let e = w.current;
      if (!e) return;
      let t = new ResizeObserver(() => B());
      return t.observe(e), () => t.disconnect();
    }, [B]), (0, r.useEffect)(() => {
      let t = w.current;
      if (!t) return;
      let r = r => {
        if (r.preventDefault(), !e) return;
        let {
            scale: a,
            ox: n,
            oy: i
          } = N.current,
          s = t.getBoundingClientRect(),
          l = r.clientX - s.left,
          o = r.clientY - s.top,
          c = Math.min(8, Math.max(.05, a * Math.exp(-(.0014 * r.deltaY))));
        c === a || (R.current = {
          x: Math.max(0, Math.min(e.width, (l - n) / a + (s.width / 2 - l) / c)),
          y: Math.max(0, Math.min(e.height, (o - i) / a + (s.height / 2 - o) / c))
        }, D.current = c, B(), x(c));
      };
      return t.addEventListener("wheel", r, {
        passive: !1
      }), () => t.removeEventListener("wheel", r);
    }, [e, x, B]);
    let G = (0, en.useMiddleDragZoom)(() => {
        if (!e || M.current) return null;
        let t = R.current ?? {
          x: e.width / 2,
          y: e.height / 2
        };
        return {
          scale: N.current.scale,
          update: e => {
            R.current = t, D.current = e, B(), x(e);
          }
        };
      }),
      U = e => {
        let t = b.current.getBoundingClientRect(),
          {
            scale: r,
            ox: a,
            oy: n
          } = N.current;
        return {
          x: (e.clientX - t.left - a) / r,
          y: (e.clientY - t.top - n) / r
        };
      },
      X = t => {
        let r = M.current,
          n = r?.kind === "pan";
        M.current = null, I(null), r?.kind === "marquee" && t?.type !== "pointercancel" && (r.moved ? l(((t, r) => {
          let {
              scale: n,
              ox: s,
              oy: l
            } = N.current,
            o = Math.min(t.x, r.x),
            c = Math.max(t.x, r.x),
            d = Math.min(t.y, r.y),
            m = Math.max(t.y, r.y),
            f = (u || h) && e && e.frameIndex >= 0 ? e.frameIndex : a;
          return i.filter(e => {
            let t = O(e, f),
              r = s + t.x * n,
              a = l + t.y * n;
            return r >= o && r <= c && a >= d && a <= m;
          }).map(e => e.id);
        })(r.start, r.current), r.additive ? "add" : "replace") : r.additive || l([], "replace")), n && B(), j.current && (j.current = !1, (0, k.endHistoryGesture)());
      };
    return (0, r.useEffect)(() => () => {
      j.current && (j.current = !1, (0, k.endHistoryGesture)());
    }, []), (0, t.jsxs)("div", {
      ref: w,
      className: `${J.VIEWPORT_FRAME} ${G.zoomDragging ? "[&_*]:!cursor-grabbing" : ""}`,
      onPointerDownCapture: G.onPointerDownCapture,
      style: {
        cursor: G.zoomDragging ? "grabbing" : void 0
      },
      children: [(0, t.jsx)("canvas", {
        ref: b,
        className: "absolute inset-0 touch-none",
        onPointerDown: t => {
          let r = 1 === t.button;
          if ((r || z && 0 === t.button) && e) {
            r && t.preventDefault();
            let a = R.current ?? {
              x: e.width / 2,
              y: e.height / 2
            };
            M.current = {
              kind: "pan",
              start: {
                x: t.clientX,
                y: t.clientY
              },
              origCenter: a,
              moved: !1
            };
            try {
              t.target.setPointerCapture(t.pointerId);
            } catch {}
            return;
          }
          if (z || u || !e || 0 !== t.button) return;
          let a = U(t),
            {
              scale: n
            } = N.current,
            o = 7 / n,
            c = null,
            d = null;
          for (let e of [...i].reverse().sort((e, t) => Number(s.includes(t.id)) - Number(s.includes(e.id)))) {
            let t = s.includes(e.id),
              r = !t,
              n = O(e),
              i = e.trackSize / 2,
              l = e.searchSize.x / 2,
              u = e.searchSize.y / 2;
            if (t && Math.abs(a.x - (n.x + i)) < o && Math.abs(a.y - (n.y + i)) < o) {
              c = {
                kind: "track",
                trackerId: e.id,
                start: a,
                orig: e.trackSize,
                center: n
              };
              break;
            }
            if (t && Math.abs(a.x - (n.x + l)) < o && Math.abs(a.y - (n.y + u)) < o) {
              c = {
                kind: "search",
                trackerId: e.id,
                start: a,
                orig: {
                  ...e.searchSize
                },
                center: n
              };
              break;
            }
            if (Math.hypot(a.x - n.x, a.y - n.y) < 1.6 * o || Math.abs(a.x - n.x) < i && Math.abs(a.y - n.y) < i) {
              c = {
                kind: "point",
                trackerId: e.id,
                start: a,
                orig: {
                  ...n
                }
              }, d = e.id;
              break;
            }
            !r && Math.abs(a.x - n.x) < l && Math.abs(a.y - n.y) < u && (d = e.id);
          }
          let h = t.shiftKey || t.metaKey || t.ctrlKey;
          if (c) {
            s.includes(c.trackerId) || l([c.trackerId], h ? "toggle" : "replace"), M.current = c, (0, k.beginHistoryGesture)(), j.current = !0;
            try {
              t.target.setPointerCapture(t.pointerId);
            } catch {}
          } else if (d) l([d], h ? "toggle" : "replace");else {
            let e = b.current.getBoundingClientRect(),
              r = {
                x: t.clientX - e.left,
                y: t.clientY - e.top
              };
            M.current = {
              kind: "marquee",
              start: r,
              current: r,
              additive: h,
              moved: !1
            };
            try {
              t.target.setPointerCapture(t.pointerId);
            } catch {}
          }
        },
        onPointerMove: t => {
          let r = M.current;
          if (!r || !e) return;
          if ("pan" === r.kind) {
            let {
                scale: a
              } = N.current,
              n = t.clientX - r.start.x,
              i = t.clientY - r.start.y;
            !r.moved && Math.hypot(n, i) > 3 && (r.moved = !0, S.spacePan.markPanned()), R.current = {
              x: Math.max(0, Math.min(e.width, r.origCenter.x - n / a)),
              y: Math.max(0, Math.min(e.height, r.origCenter.y - i / a))
            }, B();
            return;
          }
          if ("marquee" === r.kind) {
            let e = b.current.getBoundingClientRect();
            r.current = {
              x: t.clientX - e.left,
              y: t.clientY - e.top
            }, !r.moved && Math.hypot(r.current.x - r.start.x, r.current.y - r.start.y) > 3 && (r.moved = !0), r.moved && I({
              x: Math.min(r.start.x, r.current.x),
              y: Math.min(r.start.y, r.current.y),
              w: Math.abs(r.current.x - r.start.x),
              h: Math.abs(r.current.y - r.start.y)
            });
            return;
          }
          let a = U(t),
            n = a.x - r.start.x,
            s = a.y - r.start.y;
          if ("point" === r.kind) o(r.trackerId, {
            x: Math.max(0, Math.min(e.width, r.orig.x + n)),
            y: Math.max(0, Math.min(e.height, r.orig.y + s))
          });else if ("track" === r.kind) {
            let e = Math.max(Math.abs(a.x - r.center.x), Math.abs(a.y - r.center.y));
            c(r.trackerId, Math.max(10, Math.min(200, Math.round(2 * e))));
          } else {
            let e = Math.max(20, i.find(e => e.id === r.trackerId)?.trackSize ?? 20);
            d(r.trackerId, {
              x: Math.max(e, Math.min(600, Math.round(2 * Math.abs(a.x - r.center.x)))),
              y: Math.max(e, Math.min(600, Math.round(2 * Math.abs(a.y - r.center.y))))
            });
          }
        },
        onPointerUp: X,
        onPointerCancel: X,
        role: "img",
        "aria-label": "Video frame with tracker controls"
      }), F && (0, t.jsx)("div", {
        className: J.MARQUEE_BOX,
        style: {
          left: F.x,
          top: F.y,
          width: F.w,
          height: F.h
        },
        "aria-hidden": !0
      })]
    });
  }
  function es({
    reader: e,
    frame: a,
    fps: n,
    tracker: i,
    running: s,
    onMove: l
  }) {
    let o = (0, r.useRef)(null),
      c = (0, r.useRef)(null),
      d = (0, r.useRef)(0),
      u = (0, r.useRef)(null),
      h = (0, r.useRef)(!1),
      m = (0, r.useRef)(1),
      [f, x] = (0, r.useState)({
        w: 0,
        h: 0
      });
    (0, r.useEffect)(() => {
      let e = c.current;
      if (!e) return;
      let t = () => {
          let t = e.getBoundingClientRect();
          x({
            w: t.width,
            h: t.height
          });
        },
        r = new ResizeObserver(t);
      return r.observe(e), t(), () => r.disconnect();
    }, []), (0, r.useEffect)(() => {
      let t = !0,
        r = ++d.current;
      async function l() {
        let l,
          c = o.current;
        if (!c) return;
        if (!e || !i) {
          let e = c.getContext("2d");
          e && (e.fillStyle = "#000", e.fillRect(0, 0, c.width, c.height));
          return;
        }
        if (s) l = e.currentCanvas();else {
          try {
            l = await e.seekFrame(a, n);
          } catch {
            return;
          }
          if (!t || r !== d.current) return;
        }
        let u = c.getContext("2d");
        if (!u) return;
        let h = c.width,
          f = s && e.frameIndex >= 0 ? e.frameIndex : a,
          x = (0, C.trackerDisplayPoint)(i, f),
          p = Math.max(16, 2 * i.trackSize);
        m.current = p / (c.getBoundingClientRect().width || h), u.imageSmoothingEnabled = !1, u.fillStyle = "#000", u.fillRect(0, 0, h, h), u.drawImage(l, x.x - p / 2, x.y - p / 2, p, p, 0, 0, h, h);
        let g = h / p,
          y = i.trackSize / 2 * g;
        u.beginPath(), u.rect(h / 2 - y, h / 2 - y, 2 * y, 2 * y), u.moveTo(h / 2 - 10, h / 2), u.lineTo(h / 2 + 10, h / 2), u.moveTo(h / 2, h / 2 - 10), u.lineTo(h / 2, h / 2 + 10), u.strokeStyle = J.CONTROL_HALO, u.lineWidth = J.CONTROL_HALO_WIDTH, u.stroke(), u.strokeStyle = (0, v.trackerTagColor)(i), u.lineWidth = J.CONTROL_STROKE_WIDTH, u.stroke();
      }
      l();
      let c = 0;
      if (s) {
        let e = () => {
          l(), c = requestAnimationFrame(e);
        };
        c = requestAnimationFrame(e);
      }
      return () => {
        t = !1, cancelAnimationFrame(c);
      };
    }, [e, a, n, i, s]);
    let p = Math.max(0, Math.floor(Math.min(f.w, f.h))),
      g = !!l && !!e && !!i && !s,
      y = () => {
        u.current = null, h.current && (h.current = !1, (0, k.endHistoryGesture)());
      };
    return (0, r.useEffect)(() => () => {
      h.current && (h.current = !1, (0, k.endHistoryGesture)());
    }, []), (0, t.jsx)("div", {
      ref: c,
      className: "relative flex size-full min-h-0 min-w-0 items-center justify-center",
      children: (0, t.jsx)("canvas", {
        ref: o,
        width: 220,
        height: 220,
        className: "touch-none rounded border border-border bg-black",
        style: {
          width: p,
          height: p
        },
        onPointerDown: e => {
          if (!g || 0 !== e.button) return;
          let t = i ? (0, C.trackerDisplayPoint)(i, a) : null;
          if (t) {
            e.preventDefault(), u.current = {
              startX: e.clientX,
              startY: e.clientY,
              orig: t
            }, (0, k.beginHistoryGesture)(), h.current = !0;
            try {
              e.target.setPointerCapture(e.pointerId);
            } catch {}
          }
        },
        onPointerMove: t => {
          let r = u.current;
          if (!r || !e || !l) return;
          let a = .1 * m.current;
          l({
            x: Math.max(0, Math.min(e.width, r.orig.x + (t.clientX - r.startX) * a)),
            y: Math.max(0, Math.min(e.height, r.orig.y + (t.clientY - r.startY) * a))
          });
        },
        onPointerUp: y,
        onPointerCancel: y,
        role: "img",
        "aria-label": g ? "Zoomed tracker preview — drag to fine-tune the tracker position" : "Zoomed tracker preview",
        title: g ? "Drag to nudge the tracker with fine precision" : void 0
      })
    });
  }
  var el = e.i(34207);
  let eo = [{
      id: "tracker",
      label: "Tracker",
      icon: (0, t.jsx)(o.Crosshair, {
        className: "size-3.5",
        "aria-hidden": !0
      })
    }, {
      id: "clean",
      label: "Clean",
      icon: (0, t.jsx)(a.default, {
        className: "size-3.5",
        "aria-hidden": !0
      })
    }],
    ec = [];
  function ed({
    label: e,
    hint: r,
    count: a,
    disabled: n,
    onSelect: i,
    onRemove: s
  }) {
    return (0, t.jsxs)(t.Fragment, {
      children: [(0, t.jsx)("button", {
        type: "button",
        onClick: e => {
          e.stopPropagation(), i();
        },
        disabled: n || 0 === a,
        className: "flex size-6 items-center justify-center rounded-sm text-muted-foreground transition-colors hover:bg-accent hover:text-foreground disabled:opacity-30",
        "aria-label": `Select ${e} (${a})`,
        title: `Select \xb7 ${r}`,
        children: (0, t.jsx)(o.Crosshair, {
          className: "size-3.5",
          "aria-hidden": !0
        })
      }), (0, t.jsx)("button", {
        type: "button",
        onClick: e => {
          e.stopPropagation(), s();
        },
        disabled: n || 0 === a,
        className: "flex size-6 items-center justify-center rounded-sm text-muted-foreground transition-colors hover:bg-accent hover:text-destructive disabled:opacity-30",
        "aria-label": `Remove ${e} (${a})`,
        title: `Remove \xb7 ${r}`,
        children: (0, t.jsx)(y.Trash2, {
          className: "size-3.5",
          "aria-hidden": !0
        })
      })]
    });
  }
  let eu = [{
      value: "low",
      label: "Low (fast)"
    }, {
      value: "medium",
      label: "Medium"
    }, {
      value: "high",
      label: "High (adaptive)"
    }],
    eh = [.125, .25, .5, .75, 1, 1.5, 2, 4],
    em = {
      side: 288,
      details: 2 / 3
    },
    ef = {
      side: {
        min: 224,
        max: 460
      },
      details: {
        min: .15,
        max: .85
      }
    };
  function ex({
    label: e,
    onClick: r,
    disabled: a,
    children: n
  }) {
    return (0, t.jsx)("button", {
      type: "button",
      onClick: r,
      disabled: a,
      className: "flex size-7 items-center justify-center rounded text-muted-foreground hover:bg-accent hover:text-accent-foreground disabled:opacity-40",
      "aria-label": e,
      title: e,
      children: n
    });
  }
  function ep({
    tracker: e,
    selected: a,
    disabled: n,
    renameDraft: i,
    renameFocus: s,
    onSelect: l,
    onRenameStart: c,
    onRenameChange: d,
    onRenameEnd: u,
    onColorPick: h
  }) {
    let [m, f] = (0, r.useState)(null),
      x = void 0 !== i,
      p = (0, C.trackedFrames)(e).length,
      g = (e.samplesRev ?? 0) !== (e.rev ?? 0) && Object.keys(e.samples).length > 0,
      y = (0, v.trackerTagColor)(e);
    return (0, t.jsx)("div", {
      className: (0, G.cn)(et.STACK_ROW_CLASS, (0, et.stackRowTone)(a)),
      onClick: e => {
        !n && (!a || e.shiftKey || e.ctrlKey || e.metaKey) && l(e);
      },
      onDoubleClick: e => {
        e.stopPropagation(), n || c();
      },
      role: "option",
      "aria-selected": a,
      tabIndex: 0,
      onKeyDown: e => {
        "Enter" !== e.key || x || l({
          shiftKey: !1,
          metaKey: !1,
          ctrlKey: !1
        });
      },
      "aria-label": `Tracker ${e.name}, ${p} frames tracked`,
      children: (0, t.jsxs)("div", {
        className: "flex min-w-0 flex-1 items-center gap-1 pl-1.5 pr-3",
        children: [(0, t.jsx)("button", {
          type: "button",
          className: "ml-0.5 size-3 shrink-0 rounded-[3px] disabled:opacity-40",
          style: {
            backgroundColor: y
          },
          disabled: n,
          "aria-label": `Color tag for ${e.name}`,
          "aria-haspopup": "menu",
          "aria-expanded": !!m,
          onPointerDown: e => e.stopPropagation(),
          onDoubleClick: e => e.stopPropagation(),
          onClick: e => {
            e.stopPropagation(), f(e.currentTarget.getBoundingClientRect());
          }
        }), m && !n && (0, t.jsx)(ea.LabelColorPopup, {
          layerId: e.id,
          current: y,
          anchor: m,
          onClose: () => f(null),
          onPick: h
        }), (0, t.jsxs)("span", {
          className: "mr-[5px] flex w-4 shrink-0 items-center justify-center",
          title: "Tracker",
          children: [(0, t.jsx)(o.Crosshair, {
            className: "size-3",
            style: {
              color: y
            },
            "aria-hidden": !0
          }), (0, t.jsx)("span", {
            className: "sr-only",
            children: "Tracker"
          })]
        }), x ? (0, t.jsx)("input", {
          autoFocus: s,
          "data-tracker-rename": !0,
          value: i,
          maxLength: 64,
          onChange: e => d(e.target.value),
          onFocus: e => e.currentTarget.select(),
          onClick: e => e.stopPropagation(),
          onDoubleClick: e => e.stopPropagation(),
          onBlur: e => {
            e.relatedTarget instanceof HTMLElement && e.relatedTarget.hasAttribute("data-tracker-rename") || u(!0);
          },
          onKeyDown: e => {
            e.stopPropagation(), e.nativeEvent.isComposing || 229 === e.keyCode || ("Enter" === e.key || "Escape" === e.key) && (e.preventDefault(), u("Enter" === e.key));
          },
          className: "allow-select min-w-0 flex-1 truncate rounded bg-input px-1 text-xs text-foreground outline-none",
          "aria-label": "Tracker name"
        }) : (0, t.jsx)("span", {
          className: "min-w-0 flex-1 truncate text-xs text-foreground",
          children: e.name
        }), (0, t.jsx)("span", {
          className: (0, G.cn)("shrink-0 font-mono text-[10px] tabular-nums", g ? "text-destructive" : "text-muted-foreground"),
          title: g ? "Tracked data is stale — the region changed since it was analyzed" : "Frames tracked",
          children: g ? "stale" : p > 0 ? `${p}f` : "—"
        })]
      })
    });
  }
  e.s(["TrackingWindow", 0, function () {
    var e;
    let T = (0, k.useEditor)(e => e.trackingWindowLayerId);
    (0, w.useModalShortcutGuard)(null !== T, {
      ownsPlayback: !0
    }), (0, M.useShortcutsVersion)(), (0, r.useEffect)(() => {
      if (null !== T) return (0, j.beginPreviewCacheSuspension)();
    }, [T]);
    let R = (0, k.useEditor)(e => e.project),
      z = (0, k.useEditor)(e => e.closeTrackingWindow),
      F = (0, k.getActiveComp)(R),
      D = T ? (0, k.findLayer)(F, T) : void 0,
      ea = D?.props.type === "video" ? D.props.video : void 0,
      en = ea ? R.assets.find(e => e.id === ea.assetId) : void 0,
      eg = (0, U.useSourceFrameRate)(en),
      ey = eg.fps ?? 1,
      eb = !!eg.fps && ea?.tracking?.fps === ey && "source" === ea.tracking.timebase;
    (0, r.useEffect)(() => {
      T && eg.fps && !eb && k.useEditor.getState().prepareTracking(T, eg.fps);
    }, [T, eg.fps, eb]);
    let ek = (0, r.useMemo)(() => ea?.tracking?.trackers ?? [], [ea?.tracking?.trackers]),
      [ev, ew] = (0, r.useState)(null),
      [eS, eM] = (0, r.useState)(null);
    (0, r.useEffect)(() => {
      if (!en?.objectUrl || !eg.fps) {
        ew(null), eM(eg.error?.message ?? (en && !en.objectUrl ? "Video data unavailable" : null));
        return;
      }
      let e = new P(en.objectUrl, en.sequence, eg.fps),
        t = !0;
      return eM(null), e.ready().then(() => t && ew(e)).catch(() => t && eM(en.sequence ? "Image sequence failed to load" : "Video failed to load")), () => {
        t = !1, e.destroy(), ew(null);
      };
    }, [en?.objectUrl, en?.sequence, eg.fps, eg.error]);
    let ej = (0, r.useMemo)(() => {
        if (!D || !ea || !ev) return {
          start: 0,
          end: 0
        };
        let e = Math.max(0, Math.floor(ev.duration * ey) - 1),
          t = Math.max(0, D.inPoint),
          r = Math.min(D.outPoint, F.duration);
        if (r <= t) return {
          start: 0,
          end: 0
        };
        let a = 1 / 0,
          n = -1 / 0,
          i = Math.floor(t * F.fps),
          s = Math.ceil(r * F.fps);
        for (let e = i; e <= s; e++) {
          let i = Math.min(r, Math.max(t, e / F.fps)),
            s = (0, C.videoSourceTime)(D, i);
          s < a && (a = s), s > n && (n = s);
        }
        let l = Math.min(e, Math.max(0, Math.floor(a * ey))),
          o = Math.min(e, Math.max(l, Math.ceil(n * ey)));
        return {
          start: l,
          end: o
        };
      }, [D, ea, ev, ey, F.fps, F.duration]),
      [eN, eC] = (0, r.useState)(0),
      eE = (0, r.useRef)("");
    (0, r.useEffect)(() => {
      let e = `${T}:${ey}`;
      if (eE.current === e || !D || !ev || ev.fps !== ey) return;
      eE.current = e;
      let t = k.useEditor.getState().currentTime,
        r = Math.round((0, C.videoSourceTime)(D, t) * ey);
      eC(Math.max(ej.start, Math.min(ej.end, r)));
    }, [T, D, ev, ey, ej]);
    let eT = (0, r.useCallback)(e => Math.max(ej.start, Math.min(ej.end, Math.round(e))), [ej]),
      [eR, eP] = (0, r.useState)([]),
      ez = (0, r.useRef)(eR);
    ez.current = eR, (0, r.useEffect)(() => (0, N.registerEscapeScope)("tracking", {
      hasSelection: () => ez.current.length > 0,
      clearSelection: () => eP([])
    }), []);
    let eF = (0, r.useMemo)(() => eR.filter(e => ek.some(t => t.id === e)), [eR, ek]),
      eI = ek.find(e => e.id === eF[0]) ?? null,
      eL = (0, r.useCallback)((e, t) => {
        (0, N.setSelectScope)("tracking"), "replace" === t && 1 === e.length && (eA.current = e[0]), eP(r => {
          if ("replace" === t) return e;
          let a = new Set(r);
          for (let r of e) "add" === t ? a.add(r) : a.has(r) ? a.delete(r) : a.add(r);
          return [...a];
        });
      }, []),
      eA = (0, r.useRef)(null),
      eO = (0, r.useCallback)((e, t) => {
        if (t.shiftKey && eA.current) {
          let t = ek.findIndex(e => e.id === eA.current),
            r = ek.findIndex(t => t.id === e);
          if (-1 !== t && -1 !== r) {
            let [e, a] = t < r ? [t, r] : [r, t];
            eL(ek.slice(e, a + 1).map(e => e.id), "replace");
            return;
          }
        }
        eA.current = e, eL([e], t.metaKey || t.ctrlKey ? "toggle" : "replace");
      }, [ek, eL]),
      eD = (0, r.useRef)(null),
      [e_, eq] = (0, r.useState)(null),
      [eH, e$] = (0, r.useState)(!1),
      [eW, eK] = (0, r.useState)("fit"),
      [eB, eG] = (0, r.useState)(1),
      [eU, eX] = (0, r.useState)(0),
      [eV, eY] = (0, r.useState)(!1),
      [eJ, eZ] = (0, r.useState)(15),
      {
        sizes: eQ,
        setSize: e0,
        reset: e1
      } = (0, B.useResizableSizes)("motion.trackingPanelSizes.v4", em, ef),
      e2 = (0, r.useRef)(null),
      e5 = (0, r.useCallback)((e, t) => {
        let r = e2.current?.clientHeight ?? 0;
        r <= 0 || e0("details", t - e / r);
      }, [e0]),
      [e3, e4] = (0, r.useState)({
        tracker: !0,
        search: !0,
        preview: !0,
        incomplete: !0,
        unstable: !0,
        stuck: !0
      }),
      e6 = (0, r.useCallback)(e => e4(t => ({
        ...t,
        [e]: !t[e]
      })), []),
      e7 = (0, r.useCallback)(e => {
        eX(e => e + 1), eK(e);
      }, []),
      e9 = (0, r.useRef)(eN);
    e9.current = eN;
    let [e8, te] = (0, r.useState)(!1);
    (0, r.useEffect)(() => {
      if (!e8) return;
      if (!ev) return void te(!1);
      let e = !0,
        t = -1,
        r = 0,
        a = 0,
        n = () => {
          a = 0, e && !(t < 0) && (r = performance.now(), eC(t), t = -1);
        };
      return (async () => {
        try {
          await ev.seekFrame(e9.current, ey), await ev.playRange(ej.end, ey, i => {
            if (!e) return;
            t = Math.min(ej.end, Math.max(ej.start, i));
            let s = performance.now() - r;
            s >= 100 ? n() : a || (a = window.setTimeout(n, 100 - s));
          }, () => !e, !1);
        } catch {}
        e && (a && clearTimeout(a), a = 0, n(), te(!1));
      })(), () => {
        e = !1, a && clearTimeout(a);
      };
    }, [e8, ev, ey, ej.end, ej.start]);
    let tt = (0, r.useCallback)(() => {
        eD.current?.cancel();
      }, []),
      tr = (0, r.useCallback)((e, t) => {
        if (!ev || !T || eH || !eb) return;
        let r = eF.length > 0 ? ek.filter(e => eF.includes(e.id)) : ek;
        if (0 === r.length) return;
        let a = e > 0 ? ej.end : ej.start;
        if (void 0 !== t && (a = eT(eN + e * t)), eN === a) return;
        te(!1), k.useEditor.getState().snapshotBeforeTrackingRun();
        let n = new I();
        eD.current = n, e$(!0), eq({
          processed: 0,
          total: Math.abs(a - eN),
          etaSeconds: null,
          frame: eN
        }), n.run({
          reader: ev,
          fps: ey,
          trackers: r.map(e => JSON.parse(JSON.stringify(e))),
          startFrame: eN,
          endFrame: a,
          direction: e,
          onFlush: (e, t) => {
            k.useEditor.getState().writeTrackerSamples(T, e, t);
          },
          onProgress: e => {
            eq(e), eC(e.frame);
          },
          onDone: () => {
            e$(!1), eq(null), eD.current = null;
          },
          onError: e => {
            e$(!1), eq(null), eD.current = null, eM(e);
          }
        });
      }, [ev, T, eH, eF, ek, ej, eN, ey, eT, eb]);
    (0, r.useEffect)(() => () => eD.current?.cancel(), []);
    let ta = (0, r.useCallback)(() => {
        if (!T || 0 === eF.length) return;
        let e = ek.filter(e => !eF.includes(e.id)),
          t = Math.max(...eF.map(e => ek.findIndex(t => t.id === e))),
          r = ek.slice(t + 1).find(e => !eF.includes(e.id)) ?? e[e.length - 1] ?? null;
        k.useEditor.getState().removeTrackers(T, eF), eP(r ? [r.id] : []);
      }, [T, eF, ek]),
      tn = (0, r.useCallback)((e = !1) => {
        (0, N.setSelectScope)("tracking");
        let t = ek.filter(t => !e || !eF.includes(t.id)).map(e => e.id);
        eA.current = t[0] ?? null, eP(t);
      }, [ek, eF]),
      ti = (0, r.useCallback)(e => {
        0 !== e.length && (eA.current = e[0], eP(e));
      }, []),
      ts = (0, r.useCallback)(() => {
        0 !== eF.length && (ec = ek.filter(e => eF.includes(e.id)).map(e => JSON.parse(JSON.stringify(e))));
      }, [eF, ek]),
      tl = (0, r.useCallback)(() => {
        0 !== eF.length && (ts(), ta());
      }, [eF, ts, ta]),
      to = (0, r.useCallback)(() => {
        T && 0 !== ec.length && ti(k.useEditor.getState().cloneTrackers(T, ec));
      }, [T, ti]),
      tc = (0, r.useCallback)(() => {
        if (!T || 0 === eF.length) return;
        let e = ek.filter(e => eF.includes(e.id));
        ti(k.useEditor.getState().cloneTrackers(T, e));
      }, [T, eF, ek, ti]),
      [td, tu] = (0, r.useState)(null),
      th = (0, r.useRef)(td),
      tm = (0, r.useCallback)(e => {
        if (eH) return;
        let t = ek.find(t => t.id === e);
        if (!t) return;
        let r = {
          ids: [...(eF.includes(e) ? eF : [e])],
          focusId: e,
          draft: t.name
        };
        th.current = r, tu(r);
      }, [eH, ek, eF]),
      tf = e => {
        let t = th.current;
        t && (th.current = {
          ...t,
          draft: e
        }, tu(th.current));
      },
      tx = e => {
        let t = th.current;
        th.current = null, tu(null), e && t && T && !eH && k.useEditor.getState().renameTrackers(T, t.ids, t.draft);
      };
    (0, r.useEffect)(() => {
      null === T || D && "video" === D.props.type || z();
    }, [T, D, z]);
    let tp = (0, r.useRef)(!1);
    (0, r.useEffect)(() => {
      let e = e => {
          if (e.defaultPrevented || document.querySelector("[data-label-color-popup]")) return;
          let t = e.target;
          if ("INPUT" === t.tagName || "TEXTAREA" === t.tagName || t.isContentEditable) return;
          let r = "ArrowLeft" === e.key || "ArrowRight" === e.key || "ArrowUp" === e.key || "ArrowDown" === e.key,
            a = (0, M.matchesShortcutIgnoringShift)(e, "playback.frameForward"),
            n = (0, M.matchesShortcutIgnoringShift)(e, "playback.frameBack");
          if ((0, M.matchesShortcut)(e, "edit.redo") || (0, M.matchesShortcut)(e, "edit.undo")) {
            e.preventDefault(), e.stopPropagation(), eH || (te(!1), (0, M.matchesShortcut)(e, "edit.redo") ? k.useEditor.getState().redo() : k.useEditor.getState().undo());
            return;
          }
          if ((0, M.matchesShortcut)(e, "edit.delete")) {
            e.preventDefault(), e.stopPropagation(), eH || ta();
            return;
          }
          if ((0, M.matchesShortcut)(e, "edit.selectAll") || (0, M.matchesShortcut)(e, "edit.selectInverse")) {
            e.preventDefault(), e.stopPropagation(), tn((0, M.matchesShortcut)(e, "edit.selectInverse"));
            return;
          }
          if ((0, M.matchesShortcut)(e, "edit.copy")) {
            e.preventDefault(), e.stopPropagation(), ts();
            return;
          }
          if ((0, M.matchesShortcut)(e, "edit.cut")) {
            e.preventDefault(), e.stopPropagation(), eH || tl();
            return;
          }
          if ((0, M.matchesShortcut)(e, "edit.paste")) {
            e.preventDefault(), e.stopPropagation(), !eH && eb && to();
            return;
          }
          if ((0, M.matchesShortcut)(e, "edit.duplicate")) {
            e.preventDefault(), e.stopPropagation(), !eH && eb && tc();
            return;
          }
          if ((0, M.matchesShortcut)(e, "edit.rename")) {
            if (t.closest?.("button, [role='combobox'], [role='menu'], [role='tab'], [role='slider']")) return;
            e.preventDefault(), e.stopPropagation(), !eH && eF.length > 0 && tm(eF[0]);
            return;
          }
          if ("Escape" === e.key) e.preventDefault(), eH ? tt() : e8 ? te(!1) : z();else if (ev && eb) {
            if ((0, M.matchesShortcut)(e, "playback.toggle")) e.preventDefault(), e.repeat || S.spacePan.resetPanned(), tp.current = !0, S.spacePan.setHeld(!0);else if (a || n) {
              if (e.preventDefault(), te(!1), !eH) {
                let t = (e.shiftKey ? 10 : 1) * (a ? 1 : -1);
                eC(e => eT(e + t));
              }
            } else if (!r || e.metaKey || e.ctrlKey || e.altKey) (0, M.matchesShortcut)(e, "playback.start") ? (e.preventDefault(), te(!1), eH || eC(ej.start)) : (0, M.matchesShortcut)(e, "playback.end") && (e.preventDefault(), te(!1), eH || eC(ej.end));else if (e.preventDefault(), !eH && T && eF.length > 0) {
              let t = e.shiftKey ? 10 : 1,
                r = "ArrowLeft" === e.key ? -t : "ArrowRight" === e.key ? t : 0,
                a = "ArrowUp" === e.key ? -t : "ArrowDown" === e.key ? t : 0,
                n = k.useEditor.getState(),
                i = e9.current,
                s = (0, k.findLayer)((0, k.getActiveComp)(n.project), T),
                l = s?.props.type === "video" ? s.props.video.tracking?.trackers ?? [] : [];
              for (let e of eF) {
                let t = l.find(t => t.id === e);
                if (!t) continue;
                let s = (0, C.trackerDisplayPoint)(t, i);
                n.placeTrackerAtFrame(T, e, i, {
                  x: s.x + r,
                  y: s.y + a
                });
              }
            }
          } else e.preventDefault();
          e.stopPropagation();
        },
        t = e => {
          (0, M.matchesShortcut)(e, "playback.toggle") && tp.current && (e.preventDefault(), e.stopPropagation(), tp.current = !1, S.spacePan.setHeld(!1), !S.spacePan.panned && !eH && ev && eb && te(e => (!e && e9.current >= ej.end && eC(ej.start), !e)));
        },
        r = () => S.spacePan.setHeld(!1);
      return window.addEventListener("keydown", e, !0), window.addEventListener("keyup", t, !0), window.addEventListener("blur", r), () => {
        window.removeEventListener("keydown", e, !0), window.removeEventListener("keyup", t, !0), window.removeEventListener("blur", r), tp.current && (tp.current = !1, S.spacePan.setHeld(!1));
      };
    }, [eT, z, eH, tt, e8, ej.start, ej.end, T, eF, ek, ev, eb, ta, tn, ts, tl, to, tc, tm]);
    let [tg, ty] = (0, r.useState)(!1),
      [tb, tk] = (0, r.useState)("tracker"),
      tv = async () => {
        if (T && ev && eb && !eH && !tg) {
          ty(!0);
          try {
            let e = e8 || ev.frameIndex === eN ? ev.currentCanvas() : await ev.seekFrame(eN, ey),
              t = ek.map(e => (0, C.trackerDisplayPoint)(e, eN)),
              r = function (e, t, r, a = {}) {
                let {
                  maxCount: n = 24,
                  minDistance: i = 60,
                  avoid: s = [],
                  qualityLevel: l = .02,
                  margin: o = 30
                } = a;
                if (t <= 0 || r <= 0) return [];
                let c = Math.min(1, 640 / Math.max(t, r)),
                  d = Math.max(8, Math.round(t * c)),
                  u = Math.max(8, Math.round(r * c)),
                  h = document.createElement("canvas");
                h.width = d, h.height = u;
                let m = h.getContext("2d", {
                  willReadFrequently: !0
                });
                if (!m) return [];
                m.imageSmoothingQuality = "high", m.drawImage(e, 0, 0, d, u);
                let f = m.getImageData(0, 0, d, u).data,
                  x = new Float32Array(d * u);
                for (let e = 0, t = 0; e < x.length; e++, t += 4) x[e] = .299 * f[t] + .587 * f[t + 1] + .114 * f[t + 2];
                let p = new Float32Array(d * u),
                  g = new Float32Array(d * u),
                  y = new Float32Array(d * u);
                for (let e = 1; e < u - 1; e++) for (let t = 1; t < d - 1; t++) {
                  let r = e * d + t,
                    a = -x[r - d - 1] + x[r - d + 1] - 2 * x[r - 1] + 2 * x[r + 1] - x[r + d - 1] + x[r + d + 1],
                    n = -x[r - d - 1] - 2 * x[r - d] - x[r - d + 1] + x[r + d - 1] + 2 * x[r + d] + x[r + d + 1];
                  p[r] = a * a, g[r] = n * n, y[r] = a * n;
                }
                let b = L(p, d, u),
                  k = L(g, d, u),
                  v = L(y, d, u),
                  w = new Float32Array(d * u),
                  S = 0,
                  M = Math.max(3, Math.round(o * c));
                for (let e = M; e < u - M; e++) for (let t = M; t < d - M; t++) {
                  let r = A(b, d, t, e, 2),
                    a = A(k, d, t, e, 2),
                    n = A(v, d, t, e, 2),
                    i = r + a,
                    s = Math.sqrt(Math.max(0, i * i / 4 - (r * a - n * n))),
                    l = i / 2 - s;
                  w[e * d + t] = l, l > S && (S = l);
                }
                if (S <= 0) return [];
                let j = S * l,
                  N = [];
                for (let e = M; e < u - M; e++) for (let t = M; t < d - M; t++) {
                  let r = e * d + t,
                    a = w[r];
                  !(a < j) && (a < w[r - 1] || a < w[r + 1] || a < w[r - d] || a < w[r + d] || a < w[r - d - 1] || a < w[r - d + 1] || a < w[r + d - 1] || a < w[r + d + 1] || N.push({
                    x: t,
                    y: e,
                    r: a
                  }));
                }
                N.sort((e, t) => t.r - e.r);
                let C = i * i,
                  E = s.map(e => ({
                    x: e.x,
                    y: e.y
                  })),
                  T = [];
                for (let e of N) {
                  if (T.length >= n) break;
                  let t = function (e, t, r, a) {
                      let n = a * t + r,
                        i = e[n],
                        s = O(e[n - 1], i, e[n + 1]);
                      return {
                        x: r + .5 + s,
                        y: a + .5 + O(e[n - t], i, e[n + t])
                      };
                    }(w, d, e.x, e.y),
                    r = {
                      x: t.x / c,
                      y: t.y / c
                    },
                    a = !0;
                  for (let e of E) {
                    let t = r.x - e.x,
                      n = r.y - e.y;
                    if (t * t + n * n < C) {
                      a = !1;
                      break;
                    }
                  }
                  a && (E.push(r), T.push(r));
                }
                return T;
              }(e, ev.width, ev.height, {
                maxCount: 16,
                minDistance: Math.max(40, Math.min(ev.width, ev.height) / 12),
                avoid: t
              });
            if (0 === r.length) return;
            let a = k.useEditor.getState(),
              n = (0, k.withHistoryGesture)(() => r.map(e => a.addTracker(T, e)).filter(Boolean));
            n.length > 0 && (eA.current = n[0], eP(n));
          } catch {} finally {
            ty(!1);
          }
        }
      },
      tw = ea?.tracking?.sourceSize?.x ?? en?.width,
      tS = ea?.tracking?.sourceSize?.y ?? en?.height,
      tM = !!ev && ev.fps === ey && eb && !!D && Math.min(D.outPoint, F.duration) > Math.max(0, D.inPoint) && Number.isSafeInteger(ej.start) && Number.isSafeInteger(ej.end) && ej.end >= ej.start,
      tj = eH || !tM,
      tN = (0, r.useMemo)(() => function (e, t, r) {
        let a = {
            untracked: [],
            lost: [],
            gaps: [],
            jumpy: [],
            outliers: [],
            edge: []
          },
          n = new Map(),
          i = 1 / 0,
          s = -1 / 0;
        for (let t of e) {
          let e = Object.keys(t.samples).filter(e => String(Number(e)) === e).map(Number).filter(e => Number.isSafeInteger(e) && e >= 0).sort((e, t) => e - t);
          n.set(t.id, e), e.length && (i = Math.min(i, e[0]), s = Math.max(s, e[e.length - 1]));
        }
        let l = {
            start: i,
            end: s
          },
          o = W(r) ? r : W(l) ? l : void 0,
          c = new Map(),
          d = new Map();
        for (let t of e) {
          if (0 === Object.keys(t.samples).length) {
            a.untracked.push(t.id), c.set(t.id, []);
            continue;
          }
          let e = n.get(t.id).filter(e => !o || e >= o.start && e <= o.end);
          n.set(t.id, e);
          let r = e.filter(e => $(t.samples[e])),
            i = o ? o.end - o.start + 1 : e.length,
            s = i - r.length;
          (s > 0 || !i) && a.gaps.push(t.id), (!i || s / i > .2) && a.lost.push(t.id);
          let l = [];
          for (let e = 1; e < r.length; e++) {
            let a = r[e - 1],
              n = r[e],
              i = n - a,
              s = t.samples[a],
              o = t.samples[n],
              c = {
                start: a,
                end: n,
                dt: i,
                mid: (a + n) / 2,
                key: `${a}:${n}`,
                x: (o.x - s.x) / i,
                y: (o.y - s.y) / i
              };
            if (!Number.isFinite(c.x) || !Number.isFinite(c.y)) continue;
            l.push(c);
            let u = d.get(c.key) ?? [];
            u.push(c), d.set(c.key, u);
          }
          c.set(t.id, l);
        }
        let u = new Map();
        for (let [e, t] of d) {
          if (t.length < 3) continue;
          let r = _(t);
          u.set(e, {
            xs: t.map(e => e.x).sort((e, t) => e - t),
            ys: t.map(e => e.y).sort((e, t) => e - t),
            noise: H(t, r)
          });
        }
        for (let r of e) {
          let e = n.get(r.id),
            i = c.get(r.id),
            s = Number.isFinite(r.trackSize) && r.trackSize > 0 ? r.trackSize : 20,
            l = Math.max(2, Math.min(5, .08 * s)),
            o = !1,
            d = 0,
            h = 0;
          for (let e = 0; e < i.length; e++) {
            let t = i[e],
              r = u.get(t.key),
              a = function (e, t, r, a) {
                let n = e[t],
                  i = e.slice(Math.max(0, t - 4), t + 4 + 1).filter(e => e !== n);
                if (i.length < 3) {
                  if (i.length < 2 || 0 === t || t === e.length - 1) return !1;
                  let s = _(i);
                  return q(i[0], i[1]) < r && q(n, s) * n.dt > Math.max(2 * r, .4 * a) * Math.sqrt(n.dt);
                }
                let s = [];
                for (let e = 1; e < i.length; e++) {
                  let t = i[e - 1],
                    r = i[e];
                  s.push({
                    x: (r.x - t.x) / (r.mid - t.mid),
                    y: (r.y - t.y) / (r.mid - t.mid)
                  });
                }
                let l = _(s),
                  o = i.map(e => ({
                    x: e.x + l.x * (n.mid - e.mid),
                    y: e.y + l.y * (n.mid - e.mid)
                  })),
                  c = _(o),
                  d = Math.max(r * Math.sqrt(n.dt), 4 * H(o, c) * n.dt);
                if (q(n, c) * n.dt > d) return !0;
                if (0 === t) return !1;
                let u = e[t - 1],
                  h = {
                    x: (n.x - u.x) / (n.mid - u.mid),
                    y: (n.y - u.y) / (n.mid - u.mid)
                  },
                  m = [];
                for (let r = Math.max(1, t - 4); r <= Math.min(e.length - 1, t + 4); r++) {
                  if (r === t || r === t + 1) continue;
                  let a = e[r - 1],
                    n = e[r];
                  m.push({
                    x: (n.x - a.x) / (n.mid - a.mid),
                    y: (n.y - a.y) / (n.mid - a.mid)
                  });
                }
                if (m.length < 3) return !1;
                let f = _(m);
                return q(h, f) > Math.max(1.5 * r, 4 * H(m, f));
              }(i, e, l, s);
            if (!r) {
              o ||= a;
              continue;
            }
            let n = {
                x: K(r.xs, t.x),
                y: K(r.ys, t.y)
              },
              c = q(t, n),
              m = Math.max(l / Math.sqrt(t.dt), 4 * r.noise),
              f = 4 * r.noise <= Math.max(l, .1 * Math.hypot(n.x, n.y));
            d++, c > Math.max(3, .25 * s, 4 * r.noise) && h++, (f ? c > m && (a || i.length < 4) : a) && (o = !0);
          }
          if (o && a.jumpy.push(r.id), d >= 5 && h / d > .1 && a.outliers.push(r.id), t && Number.isFinite(t.x) && Number.isFinite(t.y) && t.x > 0 && t.y > 0) {
            let n = s / 2 + 1,
              i = 0,
              l = 0,
              o = 0,
              c = -1 / 0;
            for (let a of e) {
              let e = r.samples[a];
              $(e) && (e.x <= n || e.y <= n || e.x >= t.x - n || e.y >= t.y - n) ? (i++, l = Math.max(l, o = a === c + 1 ? o + 1 : 1)) : o = 0, c = a;
            }
            l >= 3 && i >= .1 * e.length && a.edge.push(r.id);
          }
        }
        return a;
      }(tM ? ek : [], tw && tS ? {
        x: tw,
        y: tS
      } : void 0, tM ? ej : void 0), [ek, tw, tS, tM, ej]),
      tC = (0, r.useMemo)(() => {
        let e;
        return [(e = (e, t, r, a) => ({
          key: e,
          label: t,
          hint: r,
          members: a,
          ids: [...new Set(a.flatMap(e => e.ids))]
        }))("incomplete", "Incomplete", "Missing or failed frames anywhere in the full tracking range", [{
          key: "untracked",
          label: "Not analysed",
          hint: "Placed but never tracked",
          ids: tN.untracked
        }, {
          key: "lost",
          label: "Lost tracking",
          hint: "More than 20% of the full tracking range is missing or failed",
          ids: tN.lost
        }, {
          key: "gaps",
          label: "Missing frames",
          hint: "At least one missing, failed or invalid frame, including the start and end",
          ids: tN.gaps
        }]), e("unstable", "Unstable", "The path moves in ways the footage does not", [{
          key: "jumpy",
          label: "Snaps",
          hint: "Aggressive detection of abrupt jumps, reversals and re-acquisition offsets; review genuine sudden motion",
          ids: tN.jumpy
        }, {
          key: "outliers",
          label: "Drifting",
          hint: "Moves against the motion the other trackers agree on",
          ids: tN.outliers
        }]), e("stuck", "Stuck", "The path pins itself to the picture, not the subject", [{
          key: "edge",
          label: "Stuck to a side",
          hint: "Sits against a border of the frame for consecutive source frames",
          ids: tN.edge
        }])];
      }, [tN]),
      tE = (0, r.useMemo)(() => [...new Set([...tN.lost, ...tN.gaps, ...tN.jumpy, ...tN.outliers, ...tN.edge])], [tN]),
      tT = e => {
        T && !tj && 0 !== e.length && (k.useEditor.getState().removeTrackers(T, e), eP(t => t.filter(t => !e.includes(t))));
      },
      tR = (e, t) => {
        if (!T) return;
        let r = k.useEditor.getState(),
          a = eF.includes(e) && eF.length > 1 ? eF : [e];
        (0, k.withHistoryGesture)(() => {
          for (let e of a) {
            let a = ek.find(t => t.id === e);
            a && r.updateTracker(T, e, "function" == typeof t ? t(a) : t);
          }
        });
      };
    if (!T || !D || !ea) return null;
    let tP = eI ?? ek[0] ?? null,
      tz = eF.length,
      tF = eH || e8 || !ev || !eb;
    return (0, t.jsx)("div", {
      className: "fixed inset-0 z-50 flex items-center justify-center bg-background/80 p-4 backdrop-blur-sm modal-appear",
      role: "dialog",
      "aria-modal": "true",
      "aria-label": `Track Motion: ${D.name}`,
      children: (0, t.jsxs)("div", {
        className: "flex h-full max-h-[860px] w-full max-w-[1800px] flex-col overflow-hidden rounded-xl border border-border bg-card shadow-2xl",
        children: [(0, t.jsxs)("div", {
          "data-window-header": !0,
          className: "flex h-10 shrink-0 items-center justify-between border-b border-border/60 bg-panel-deep/80 pl-4 pr-2",
          children: [(0, t.jsxs)("div", {
            className: "flex items-center gap-2",
            children: [(0, t.jsx)(o.Crosshair, {
              className: "size-3.5 text-primary",
              "aria-hidden": !0
            }), (0, t.jsx)("span", {
              className: "text-xs font-medium text-foreground",
              children: "Track Motion"
            }), (0, t.jsx)("span", {
              className: "max-w-52 truncate text-xs text-muted-foreground",
              children: D.name
            }), (0, t.jsx)("span", {
              className: "text-xs text-muted-foreground",
              "aria-label": "Source frame rate",
              children: eg.fps ? `${Number(ey.toFixed(3))} fps \xb7 source` : "Reading source timing…"
            })]
          }), (0, t.jsx)("button", {
            type: "button",
            onClick: () => {
              tt(), z();
            },
            className: "flex size-7 items-center justify-center rounded text-muted-foreground hover:bg-accent hover:text-accent-foreground",
            "aria-label": "Close tracking window",
            children: (0, t.jsx)(b.X, {
              className: "size-4",
              "aria-hidden": !0
            })
          })]
        }), (0, t.jsxs)("main", {
          className: (0, G.cn)("flex min-h-0 min-w-0 flex-1", V.PANEL_GUTTER),
          children: [(0, t.jsxs)("aside", {
            ref: e2,
            className: "flex min-h-0 shrink-0 flex-col",
            style: {
              width: eQ.side
            },
            children: [(0, t.jsxs)("div", {
              className: (0, G.cn)("flex min-h-0 flex-1 flex-col bg-panel", V.PANEL_FRAME),
              children: [(0, t.jsxs)("div", {
                className: et.STACK_HEADER_CLASS,
                children: [(0, t.jsx)("span", {
                  className: "ml-0.5 mr-[5px] w-4 shrink-0",
                  "aria-hidden": !0
                }), (0, t.jsx)("span", {
                  className: "min-w-0 flex-1 truncate",
                  children: "Trackers"
                }), (0, t.jsx)("button", {
                  type: "button",
                  onClick: () => {
                    if (!T || !ev || !eb) return;
                    let e = k.useEditor.getState().addTracker(T);
                    e && (eA.current = e, eP([e]));
                  },
                  disabled: eH || !ev || !eb,
                  className: "flex size-5 shrink-0 items-center justify-center rounded-sm text-muted-foreground transition-colors hover:bg-accent hover:text-foreground disabled:opacity-30",
                  "aria-label": "Add tracker",
                  title: "Add tracker",
                  children: (0, t.jsx)(h.Plus, {
                    className: "size-3.5",
                    "aria-hidden": !0
                  })
                }), (0, t.jsx)("button", {
                  type: "button",
                  onClick: () => void tv(),
                  disabled: eH || e8 || tg || !ev || !eb,
                  className: "flex size-5 shrink-0 items-center justify-center rounded-sm text-muted-foreground transition-colors hover:bg-accent hover:text-foreground disabled:opacity-30",
                  "aria-label": "Detect features and add trackers",
                  title: "Detect features: add trackers on high-contrast points in this frame",
                  children: (0, t.jsx)(f, {
                    className: "size-3.5",
                    "aria-hidden": !0
                  })
                }), (0, t.jsx)("button", {
                  type: "button",
                  onClick: ta,
                  disabled: eH || 0 === eF.length,
                  className: "flex size-5 shrink-0 items-center justify-center rounded-sm text-muted-foreground transition-colors hover:bg-accent hover:text-destructive disabled:opacity-30",
                  "aria-label": "Delete selected trackers",
                  title: "Delete selected trackers",
                  children: (0, t.jsx)(y.Trash2, {
                    className: "size-3.5",
                    "aria-hidden": !0
                  })
                })]
              }), (0, t.jsxs)("div", {
                className: (0, G.cn)("editor-scroll min-h-0 flex-1 overflow-y-auto bg-panel", eH && "pointer-events-none opacity-60"),
                role: "listbox",
                "aria-multiselectable": "true",
                "aria-disabled": eH || !ev || !eb,
                "aria-label": "Trackers",
                children: [0 === ek.length && (0, t.jsx)("div", {
                  className: "px-3 py-2",
                  children: (0, t.jsx)(Z.SectionNote, {
                    children: "No trackers yet. Add one and drag it onto a high-contrast feature."
                  })
                }), ek.map(e => (0, t.jsx)(ep, {
                  tracker: e,
                  selected: eF.includes(e.id),
                  disabled: eH || !ev || !eb,
                  renameDraft: td?.ids.includes(e.id) ? td.draft : void 0,
                  renameFocus: td?.focusId === e.id,
                  onSelect: t => eO(e.id, t),
                  onRenameStart: () => tm(e.id),
                  onRenameChange: tf,
                  onRenameEnd: tx,
                  onColorPick: t => {
                    if (!T || eH) return;
                    let r = eF.includes(e.id) ? eF : [e.id];
                    k.useEditor.getState().setTrackerLabelColor(T, r, t);
                  }
                }, e.id))]
              })]
            }), (0, t.jsx)(Q.ResizeHandle, {
              orientation: "horizontal",
              value: eQ.details,
              onResize: e5,
              onDoubleClick: e1,
              "aria-label": "Resize tracker details"
            }), (0, t.jsxs)("div", {
              className: (0, G.cn)("flex shrink-0 flex-col bg-panel", V.PANEL_FRAME),
              style: {
                height: `${100 * eQ.details}%`
              },
              children: [(0, t.jsx)(Y.PanelTabs, {
                tabs: eo,
                value: tb,
                onChange: tk,
                ariaLabel: "Tracker details tabs"
              }), "clean" === tb ? (0, t.jsxs)(t.Fragment, {
                children: [(0, t.jsx)("div", {
                  className: (0, G.cn)("editor-scroll flex min-h-0 flex-1 flex-col overflow-y-auto bg-panel", eH && "pointer-events-none opacity-60"),
                  role: "tabpanel",
                  "aria-disabled": tj,
                  "data-scope-neutral": !0,
                  children: tM ? 0 === ek.length ? (0, t.jsx)("div", {
                    className: "px-3 py-2",
                    children: (0, t.jsx)(Z.SectionNote, {
                      children: "Add and analyse trackers first. Faulty ones show up here for review or removal."
                    })
                  }) : (0, t.jsx)(t.Fragment, {
                    children: tC.map(e => (0, t.jsx)(Z.PropertySection, {
                      title: e.label,
                      color: Z.FIXED_SECTION_COLOR,
                      open: e3[e.key] ?? !0,
                      onToggle: () => e6(e.key),
                      bodyClassName: Z.SECTION_BODY,
                      headerExtra: (0, t.jsxs)("span", {
                        className: "flex shrink-0 items-center gap-0.5",
                        title: e.hint,
                        children: [(0, t.jsx)("span", {
                          className: (0, G.cn)("w-5 text-right font-mono text-[10px] tabular-nums", e.ids.length > 0 ? "text-foreground" : "text-muted-foreground"),
                          children: e.ids.length
                        }), (0, t.jsx)(ed, {
                          label: `all ${e.label.toLowerCase()}`,
                          hint: e.hint,
                          count: e.ids.length,
                          disabled: tj,
                          onSelect: () => ti(e.ids),
                          onRemove: () => tT(e.ids)
                        })]
                      }),
                      children: e.members.map(e => (0, t.jsxs)(Z.SectionRow, {
                        label: e.label,
                        title: e.hint,
                        children: [(0, t.jsx)("span", {
                          className: (0, G.cn)("w-5 shrink-0 text-right font-mono text-[10px] tabular-nums", e.ids.length > 0 ? "text-foreground" : "text-muted-foreground"),
                          children: e.ids.length
                        }), (0, t.jsx)(ed, {
                          label: e.label.toLowerCase(),
                          hint: e.hint,
                          count: e.ids.length,
                          disabled: tj,
                          onSelect: () => ti(e.ids),
                          onRemove: () => tT(e.ids)
                        })]
                      }, e.key))
                    }, e.key))
                  }) : (0, t.jsx)("div", {
                    className: "px-3 py-2",
                    children: (0, t.jsx)(Z.SectionNote, {
                      children: "Cleanup is available once the video and its full tracking range are ready."
                    })
                  })
                }), (0, t.jsx)("div", {
                  role: "toolbar",
                  "aria-label": "Clean tools",
                  className: "flex h-9 shrink-0 items-center justify-center gap-1 border-t border-border bg-panel-deep px-3",
                  children: (0, t.jsxs)("button", {
                    type: "button",
                    onClick: () => tT(tE),
                    disabled: tj || 0 === tE.length,
                    title: `Remove all faulty trackers (${tE.length})`,
                    "aria-label": "Remove all faulty trackers",
                    className: "flex h-6 items-center gap-1.5 rounded-sm px-2 text-[11px] text-muted-foreground transition-colors hover:bg-accent hover:text-destructive disabled:opacity-30",
                    children: [(0, t.jsx)(a.default, {
                      className: "size-3.5",
                      "aria-hidden": !0
                    }), "Remove all faulty"]
                  })
                })]
              }) : (0, t.jsxs)(t.Fragment, {
                children: [(0, t.jsx)("div", {
                  className: "editor-scroll flex min-h-0 flex-1 flex-col overflow-y-auto bg-panel",
                  role: "tabpanel",
                  "data-scope-neutral": !0,
                  children: eI ? (0, t.jsxs)(t.Fragment, {
                    children: [(0, t.jsxs)("div", {
                      className: (0, G.cn)("shrink-0", tF && "pointer-events-none opacity-60"),
                      "aria-disabled": tF,
                      children: [(0, t.jsxs)(Z.PropertySection, {
                        title: tz > 1 ? `${tz} trackers` : eI.name,
                        color: Z.FIXED_SECTION_COLOR,
                        colorStyle: tz > 1 ? void 0 : (0, v.trackerTagColor)(eI),
                        open: e3.tracker,
                        onToggle: () => e6("tracker"),
                        bodyClassName: Z.SECTION_BODY,
                        headerExtra: (0, t.jsx)("span", {
                          className: "shrink-0 pr-1 font-mono text-[10px] tabular-nums text-muted-foreground",
                          title: tz > 1 ? "Edits apply to every selected tracker" : void 0,
                          children: tz > 1 ? "batch" : `${(0, C.trackedFrames)(eI).length}f`
                        }),
                        children: [(0, t.jsx)(Z.SectionRow, {
                          label: "Track Size",
                          children: (0, t.jsx)(ee.ScrubInput, {
                            value: eI.trackSize,
                            onChange: e => tR(eI.id, {
                              trackSize: Math.round(e)
                            }),
                            label: "Tracking region size (pixels)",
                            min: 10,
                            max: 200,
                            step: 2,
                            precision: 0,
                            unit: "px",
                            className: Z.VALUE_FIELD
                          })
                        }), (0, t.jsx)(Z.SectionRow, {
                          label: "Confidence",
                          children: (0, t.jsx)(ee.ScrubInput, {
                            value: 100 * eI.confidence,
                            onChange: e => tR(eI.id, {
                              confidence: Math.max(0, Math.min(1, e / 100))
                            }),
                            label: "Minimum match confidence (percent)",
                            min: 0,
                            max: 100,
                            step: 1,
                            precision: 0,
                            unit: "%",
                            className: Z.VALUE_FIELD
                          })
                        }), (0, t.jsx)(Z.SectionRow, {
                          label: "Quality",
                          children: (0, t.jsx)(er.ThemedSelect, {
                            value: eI.quality,
                            options: eu,
                            onChange: e => tR(eI.id, {
                              quality: e
                            }),
                            ariaLabel: "Tracking quality",
                            className: "w-32"
                          })
                        }), (0, t.jsx)(Z.SectionRow, {
                          label: "Smooth",
                          children: (0, t.jsx)(ee.ScrubInput, {
                            value: eI.smooth ?? 0,
                            onChange: e => tR(eI.id, {
                              smooth: Math.max(0, Math.min(E.SMOOTH_MAX, Math.round(e)))
                            }),
                            label: "Corrective smooth iterations (0 = off; start and end points stay pinned)",
                            min: 0,
                            max: E.SMOOTH_MAX,
                            step: 1,
                            precision: 0,
                            className: Z.VALUE_FIELD
                          })
                        })]
                      }), (0, t.jsxs)(Z.PropertySection, {
                        title: "Search Region",
                        color: Z.FIXED_SECTION_COLOR,
                        open: e3.search,
                        onToggle: () => e6("search"),
                        bodyClassName: Z.SECTION_BODY,
                        children: [(0, t.jsx)(Z.SectionRow, {
                          label: "Width",
                          children: (0, t.jsx)(ee.ScrubInput, {
                            value: eI.searchSize.x,
                            onChange: e => tR(eI.id, t => ({
                              searchSize: {
                                x: Math.round(e),
                                y: t.searchSize.y
                              }
                            })),
                            label: "Search region width (pixels)",
                            min: Math.max(20, eI.trackSize),
                            max: 600,
                            step: 4,
                            precision: 0,
                            unit: "px",
                            className: Z.VALUE_FIELD
                          })
                        }), (0, t.jsx)(Z.SectionRow, {
                          label: "Height",
                          children: (0, t.jsx)(ee.ScrubInput, {
                            value: eI.searchSize.y,
                            onChange: e => tR(eI.id, t => ({
                              searchSize: {
                                x: t.searchSize.x,
                                y: Math.round(e)
                              }
                            })),
                            label: "Search region height (pixels)",
                            min: Math.max(20, eI.trackSize),
                            max: 600,
                            step: 4,
                            precision: 0,
                            unit: "px",
                            className: Z.VALUE_FIELD
                          })
                        })]
                      })]
                    }), (0, t.jsx)(Z.PropertySection, {
                      title: "Zoom Preview",
                      color: Z.FIXED_SECTION_COLOR,
                      open: e3.preview,
                      onToggle: () => e6("preview"),
                      className: (0, G.cn)("flex flex-col", e3.preview ? "min-h-24 flex-1" : "shrink-0"),
                      bodyClassName: "min-h-0 flex-1 flex-row items-center justify-center py-1.5 pl-4 pr-3",
                      children: (0, t.jsx)(es, {
                        reader: ev,
                        frame: eN,
                        fps: ey,
                        tracker: eI,
                        running: eH || e8,
                        onMove: e => T && eI && k.useEditor.getState().placeTrackerAtFrame(T, eI.id, eN, e)
                      })
                    })]
                  }) : (0, t.jsx)("div", {
                    className: "px-3 py-2",
                    children: (0, t.jsx)(Z.SectionNote, {
                      children: "Select a tracker to edit its region, confidence and quality."
                    })
                  })
                }), (0, t.jsx)("div", {
                  role: "toolbar",
                  "aria-label": "Tracker tools",
                  className: "flex h-9 shrink-0 items-center justify-center gap-1 border-t border-border bg-panel-deep px-3",
                  children: (0, t.jsx)("button", {
                    type: "button",
                    onClick: () => eI && T && k.useEditor.getState().clearTrackerSamples(T, eF),
                    disabled: tF || !eI || !ek.some(e => eF.includes(e.id) && (0, C.trackedFrames)(e).length > 0),
                    title: tz > 1 ? "Clear the selected trackers' tracked data" : "Clear this tracker's tracked data",
                    "aria-label": "Clear tracked data",
                    className: "flex size-6 items-center justify-center rounded-sm text-muted-foreground transition-colors hover:bg-accent hover:text-destructive disabled:opacity-30",
                    children: (0, t.jsx)(y.Trash2, {
                      className: "size-3.5",
                      "aria-hidden": !0
                    })
                  })
                })]
              })]
            })]
          }), (0, t.jsx)(Q.ResizeHandle, {
            orientation: "vertical",
            value: eQ.side,
            onResize: (e, t) => e0("side", t + e),
            onDoubleClick: e1,
            "aria-label": "Resize tracker panel"
          }), (0, t.jsxs)("div", {
            className: (0, G.cn)("flex min-h-0 min-w-0 flex-1 flex-col gap-2 bg-panel p-3", V.PANEL_FRAME),
            children: [(0, t.jsxs)("div", {
              className: "relative min-h-0 flex-1",
              onContextMenu: e => {
                (0, el.openContextMenu)(e, [{
                  label: `Fit (${Math.round(100 * eB)}%)`,
                  icon: (0, t.jsx)(c.Maximize, {}),
                  onSelect: () => e7("fit")
                }]);
              },
              children: [eS ? (0, t.jsx)("div", {
                className: (0, G.cn)(J.VIEWPORT_FRAME, "flex items-center justify-center text-xs text-muted-foreground"),
                children: eS
              }) : (0, t.jsx)(ei, {
                reader: ev,
                frame: eN,
                fps: ey,
                trackers: ek,
                selectedIds: eF,
                onSelect: eL,
                onMoveTracker: (e, t) => T && k.useEditor.getState().placeTrackerAtFrame(T, e, eN, t),
                onResizeTrack: (e, t) => tR(e, {
                  trackSize: t
                }),
                onResizeSearch: (e, t) => tR(e, {
                  searchSize: t
                }),
                disabled: eH || !ev || !eb,
                playing: e8,
                zoom: eW,
                recenterTick: eU,
                onZoomChange: eK,
                onFitScale: eG,
                pathVisible: eV,
                pathWindow: eJ
              }), eH && e_ && (0, t.jsxs)("div", {
                className: "absolute inset-x-3 bottom-3 rounded-md border border-border bg-panel/95 p-2 shadow-lg",
                children: [(0, t.jsxs)("div", {
                  className: "mb-1.5 flex items-center justify-between text-[11px]",
                  children: [(0, t.jsxs)("span", {
                    className: "text-foreground",
                    children: ["Analyzing… frame ", e_.frame, " · ", e_.processed, "/", e_.total]
                  }), (0, t.jsx)("span", {
                    className: "text-muted-foreground",
                    children: null === (e = e_.etaSeconds) ? "estimating…" : e < 1 ? "<1s left" : e < 60 ? `${Math.round(e)}s left` : `${Math.floor(e / 60)}m ${Math.round(e % 60)}s left`
                  })]
                }), (0, t.jsx)("div", {
                  className: "h-1.5 overflow-hidden rounded-full bg-secondary",
                  role: "progressbar",
                  "aria-valuemin": 0,
                  "aria-valuemax": e_.total,
                  "aria-valuenow": e_.processed,
                  "aria-label": "Tracking progress",
                  children: (0, t.jsx)("div", {
                    className: "h-full rounded-full bg-primary transition-[width]",
                    style: {
                      width: `${e_.processed / Math.max(1, e_.total) * 100}%`
                    }
                  })
                })]
              })]
            }), (0, t.jsxs)("div", {
              className: "flex h-9 shrink-0 items-center justify-center gap-3 rounded-md border border-border/60 bg-panel-deep/40 px-3",
              children: [(0, t.jsx)(er.ThemedSelect, {
                value: "fit" === eW ? "fit" : "fit100" === eW ? "fit100" : String(eW),
                onChange: e => e7("fit" === e ? "fit" : "fit100" === e ? "fit100" : Number(e)),
                options: [{
                  value: "fit",
                  label: `Fit (${Math.round(100 * eB)}%)`
                }, {
                  value: "fit100",
                  label: "Fit ≤ 100%"
                }, ...eh.map(e => ({
                  value: String(e),
                  label: `${Math.round(100 * e)}%`
                })), ...("number" != typeof eW || eh.includes(eW) ? [] : [{
                  value: String(eW),
                  label: `${Math.round(100 * eW)}%`
                }])],
                ariaLabel: "Preview zoom level",
                className: "w-28 font-mono",
                optionClassName: "font-mono"
              }), (0, t.jsx)("div", {
                className: "h-4 w-px shrink-0 bg-border",
                "aria-hidden": !0
              }), (0, t.jsx)("button", {
                type: "button",
                onClick: () => eY(e => !e),
                "aria-pressed": eV,
                "aria-label": "Show motion path of the selected tracker",
                title: "Show motion path of the selected tracker",
                className: (0, G.cn)("flex size-6 shrink-0 items-center justify-center rounded transition-colors", eV ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"),
                children: (0, t.jsx)(m.Route, {
                  className: "size-3.5",
                  "aria-hidden": !0
                })
              }), (0, t.jsxs)("div", {
                className: (0, G.cn)("flex items-center gap-1.5", !eV && "pointer-events-none opacity-40"),
                children: [(0, t.jsx)("span", {
                  className: "text-[10px] text-muted-foreground",
                  children: "±"
                }), (0, t.jsx)(ee.ScrubInput, {
                  value: eJ,
                  onChange: e => eZ(Math.max(1, Math.min(500, Math.round(e)))),
                  label: "Motion path window (frames before and after the current frame)",
                  min: 1,
                  max: 500,
                  step: 1,
                  precision: 0,
                  unit: "f"
                })]
              })]
            }), (0, t.jsx)(X.FrameScrubber, {
              frame: eN,
              start: ej.start,
              end: ej.end,
              segments: function (e, t, r) {
                if (!e) return [];
                let a = Object.keys(e.samples).map(Number).filter(e => e >= t && e <= r).sort((e, t) => e - t),
                  n = [];
                for (let t of a) {
                  let r = e.samples[t].ok,
                    a = n[n.length - 1];
                  a && a.ok === r && t === a.to + 1 ? a.to = t : n.push({
                    from: t,
                    to: t,
                    ok: r
                  });
                }
                return n;
              }(tP, ej.start, ej.end),
              disabled: eH || !ev || !eb,
              ariaLabel: "Frame scrubber",
              segmentTitle: "Green = tracked, red = low confidence",
              onScrub: e => {
                eH || (te(!1), eC(eT(e)));
              }
            }), (0, t.jsxs)("div", {
              className: "flex shrink-0 flex-wrap items-center justify-between gap-3",
              children: [(0, t.jsxs)("div", {
                className: "flex h-9 items-center gap-1 rounded-md border border-border/60 bg-panel-deep/40 px-2",
                children: [(0, t.jsx)(ex, {
                  label: `First frame (${(0, M.shortcutLabel)("playback.start")})`,
                  onClick: () => eC(ej.start),
                  disabled: eH || !ev || !eb,
                  children: (0, t.jsx)(n.ChevronFirst, {
                    className: "size-3.5",
                    "aria-hidden": !0
                  })
                }), (0, t.jsx)(ex, {
                  label: `Previous frame (${(0, M.shortcutLabel)("playback.frameBack")})`,
                  onClick: () => eC(e => eT(e - 1)),
                  disabled: eH || !ev || !eb,
                  children: (0, t.jsx)(s.ChevronLeft, {
                    className: "size-3.5",
                    "aria-hidden": !0
                  })
                }), (0, t.jsx)(ex, {
                  label: `${e8 ? "Pause" : "Play"} (${(0, M.shortcutLabel)("playback.toggle")})`,
                  onClick: () => {
                    eH || te(e => (!e && e9.current >= ej.end && eC(ej.start), !e));
                  },
                  disabled: eH || !ev || !eb,
                  children: e8 ? (0, t.jsx)(d.Pause, {
                    className: "size-3.5",
                    "aria-hidden": !0
                  }) : (0, t.jsx)(u.Play, {
                    className: "size-3.5",
                    "aria-hidden": !0
                  })
                }), (0, t.jsx)(ex, {
                  label: `Next frame (${(0, M.shortcutLabel)("playback.frameForward")})`,
                  onClick: () => eC(e => eT(e + 1)),
                  disabled: eH || !ev || !eb,
                  children: (0, t.jsx)(l.ChevronRight, {
                    className: "size-3.5",
                    "aria-hidden": !0
                  })
                }), (0, t.jsx)(ex, {
                  label: `Last frame (${(0, M.shortcutLabel)("playback.end")})`,
                  onClick: () => eC(ej.end),
                  disabled: eH || !ev || !eb,
                  children: (0, t.jsx)(i.ChevronLast, {
                    className: "size-3.5",
                    "aria-hidden": !0
                  })
                }), (0, t.jsxs)("span", {
                  className: "ml-1 w-24 text-center font-mono text-xs tabular-nums text-foreground",
                  children: [eN, (0, t.jsxs)("span", {
                    className: "text-muted-foreground",
                    children: [" / ", ej.end]
                  })]
                })]
              }), (0, t.jsxs)("div", {
                className: "flex h-9 items-center gap-1 rounded-md border border-border/60 bg-panel-deep/40 px-2",
                children: [(0, t.jsx)("span", {
                  className: "mr-1 text-[10px] font-medium uppercase tracking-wide text-muted-foreground",
                  children: "Track"
                }), (0, t.jsx)("span", {
                  className: "mr-1 h-4 w-px bg-border",
                  "aria-hidden": !0
                }), eH ? (0, t.jsxs)("button", {
                  type: "button",
                  onClick: tt,
                  className: "flex h-7 items-center gap-1.5 rounded-md bg-destructive px-3 text-xs font-medium text-destructive-foreground hover:bg-destructive/90",
                  title: "Stop tracking (Esc)",
                  children: [(0, t.jsx)(x.Square, {
                    className: "size-3 fill-current",
                    "aria-hidden": !0
                  }), "Stop"]
                }) : (0, t.jsxs)(t.Fragment, {
                  children: [(0, t.jsx)(ex, {
                    label: "Track one frame backward",
                    onClick: () => tr(-1, 1),
                    disabled: !ev || 0 === ek.length || eN <= ej.start,
                    children: (0, t.jsx)(p.StepBack, {
                      className: "size-3.5",
                      "aria-hidden": !0
                    })
                  }), (0, t.jsx)(ex, {
                    label: "Track backward from the current frame",
                    onClick: () => tr(-1),
                    disabled: !ev || 0 === ek.length || eN <= ej.start,
                    children: (0, t.jsx)(u.Play, {
                      className: "size-3.5 -scale-x-100",
                      "aria-hidden": !0
                    })
                  }), (0, t.jsx)("button", {
                    type: "button",
                    onClick: () => tr(1),
                    disabled: !ev || 0 === ek.length || eN >= ej.end,
                    className: "flex size-7 items-center justify-center rounded-md bg-primary text-primary-foreground hover:bg-primary/90 disabled:pointer-events-none disabled:opacity-40",
                    title: "Track forward from the current frame",
                    "aria-label": "Track forward from the current frame",
                    children: (0, t.jsx)(u.Play, {
                      className: "size-3.5",
                      "aria-hidden": !0
                    })
                  }), (0, t.jsx)(ex, {
                    label: "Track one frame forward",
                    onClick: () => tr(1, 1),
                    disabled: !ev || 0 === ek.length || eN >= ej.end,
                    children: (0, t.jsx)(g.StepForward, {
                      className: "size-3.5",
                      "aria-hidden": !0
                    })
                  })]
                })]
              })]
            })]
          })]
        })]
      })
    });
  }], 45991);
}
