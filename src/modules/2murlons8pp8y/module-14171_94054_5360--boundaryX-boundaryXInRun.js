// Recovered factory; IDs 14171, 94054, 5360. Original names not inferred.
// Bundle: out/_next/static/chunks/2murlons8pp8y.js
e => {
  "use strict";

  e.i(19480);
  var t = e.i(86772),
    r = e.i(95416),
    i = e.i(26672),
    n = e.i(18289),
    a = e.i(36873),
    o = e.i(68630),
    s = e.i(5605),
    l = e.i(11197),
    u = e.i(22447);
  let f = /[\u0590-\u08ff\ufb1d-\ufdff\ufe70-\ufefc\u200f]/,
    h = /\p{L}/u,
    c = /[0-9\u0660-\u0669\u06f0-\u06f9]/,
    d = /[\u0620-\u064a\u066e-\u06d3\u06d5\u06ee\u06ef\u06fa-\u06fc\u06ff\u0750-\u077f\u08a0-\u08ff\ufb50-\ufdff\ufe70-\ufefc\u0640\u200d]/;
  function p(e) {
    return c.test(e) ? null : f.test(e) ? "rtl" : h.test(e) || "‎" === e ? "ltr" : null;
  }
  function m(e, t = "ltr") {
    for (let t of e) {
      let e = p(t);
      if (e) return e;
    }
    return t;
  }
  function y(e, t, r = "ltr") {
    let i = 0,
      n = m(e, r);
    for (let r of e.split("\n")) {
      let e = m(r, n);
      if (t <= i + r.length) return e;
      n = e, i += r.length + 1;
    }
    return n;
  }
  function g(e, t, r) {
    let i = e.slice(t, r);
    return 0 === i.length || (t > 0 && d.test(e[t - 1]) && d.test(e[t]) && (i = "‍" + i), r < e.length && d.test(e[r]) && d.test(e[r - 1]) && (i += "‍")), i;
  }
  function b(e, t, r) {
    let i = (i, n, a = !1) => {
        if (n <= i) return 0;
        let o = g(e, i, n),
          s = +(o.length > n - i && "‍" === o[0]);
        return r(o, t + i - s, a);
      },
      n = (0, l.hasArabic)(e) ? (0, l.clustersOf)(e) : null;
    if (!n) return i;
    let a = (0, l.arabicRunFlags)(e),
      o = [];
    for (let e of n) {
      let t = a[e.start] ?? !1,
        r = o[o.length - 1];
      r && r.arabic === t ? (r.end = e.end, r.cl.push(e)) : o.push({
        start: e.start,
        end: e.end,
        arabic: t,
        cl: [e]
      });
    }
    let s = new Map(),
      u = e => {
        let i = s.get(e.start);
        if (void 0 !== i) return i;
        let n = r(e.glyph, t + e.start, !0);
        return s.set(e.start, n), n;
      };
    return (e, t) => {
      if (t <= e) return 0;
      let r = 0;
      for (let n of o) if (!(n.end <= e) && !(n.start >= t)) if (n.arabic) for (let i of n.cl) i.start >= e && i.start < t && (r += u(i));else r += i(Math.max(e, n.start), Math.min(t, n.end), !1);
      return r;
    };
  }
  function v(e, t, r, i) {
    let n = e.length;
    if (0 === n) return [{
      start: 0,
      end: 0,
      dir: t,
      x: 0,
      w: 0
    }];
    let a = +("rtl" === t),
      o = Array(n),
      s = !1;
    for (let t = 0; t < n; t++) {
      let r = e[t],
        n = i?.(t) ?? null ?? p(r);
      "rtl" === n ? (o[t] = "R", s = !0) : "ltr" === n ? o[t] = "L" : c.test(r) ? o[t] = "NUM" : o[t] = "N";
    }
    if (!s && "ltr" === t) return [{
      start: 0,
      end: n,
      dir: "ltr",
      x: 0,
      w: r(0, n)
    }];
    let l = 1 === a ? "R" : "L";
    for (let e = 0; e < n; e++) {
      let t = o[e];
      "L" === t || "R" === t ? l = t : "NUM" === t && "L" === l && (o[e] = "L");
    }
    let u = Array(n).fill(-1),
      f = 2 * (1 === a),
      h = a;
    for (let e = 0; e < n; e++) {
      let t = o[e];
      "L" === t ? (u[e] = f, h = f) : "R" === t ? (u[e] = 1, h = 1) : "NUM" === t && (u[e] = h >= 1 ? 2 : h);
    }
    let d = e => e < 0 || e >= n ? 1 === a : "L" !== o[e],
      m = 0;
    for (; m < n;) {
      if (-1 !== u[m]) {
        m++;
        continue;
      }
      let e = m;
      for (; e < n && -1 === u[e];) e++;
      let t = d(m - 1),
        r = d(e),
        i = t && r ? 1 : t || r ? a : f;
      for (let t = m; t < e; t++) u[t] = i;
      m = e;
    }
    let y = [];
    for (let e = 0; e < n; e++) {
      let t = y[y.length - 1];
      t && t.level === u[e] ? t.end = e + 1 : y.push({
        start: e,
        end: e + 1,
        level: u[e]
      });
    }
    let g = 0;
    for (let e of y) g = Math.max(g, e.level);
    let b = y.slice();
    for (let e = g; e >= 1; e--) {
      let t = 0;
      for (; t < b.length;) if (b[t].level >= e) {
        let r = t;
        for (; r < b.length && b[r].level >= e;) r++;
        let i = b.slice(t, r).reverse();
        b.splice(t, r - t, ...i), t = r;
      } else t++;
    }
    let v = 0;
    return b.map(e => {
      let t = r(e.start, e.end),
        i = {
          start: e.start,
          end: e.end,
          dir: e.level % 2 == 1 ? "rtl" : "ltr",
          x: v,
          w: t
        };
      return v += t, i;
    });
  }
  function x(e, t, r) {
    let i = Math.max(e.start, Math.min(t, e.end)),
      n = r(e.start, i),
      a = r(i, e.end),
      o = i <= e.start ? 0 : i >= e.end ? e.w : (n + (e.w - a)) / 2;
    return "ltr" === e.dir ? e.x + o : e.x + e.w - o;
  }
  function w(e, t, r) {
    let i = e.find(e => t > e.start && t <= e.end);
    return i || (i = e.find(e => t >= e.start && t < e.end)), i || (i = t <= 0 ? e.find(e => 0 === e.start) ?? e[0] : e[e.length - 1]), x(i, t, r);
  }
  e.s(["boundaryX", 0, w, "boundaryXInRun", 0, x, "isCharBoundary", 0, function (e, t) {
    if (t <= 0 || t >= e.length) return !0;
    let r = e.charCodeAt(t - 1),
      i = e.charCodeAt(t);
    return !(r >= 55296 && r <= 56319 && i >= 56320 && i <= 57343 || /\p{M}/u.test(e[t])) && "‍" !== e[t - 1] && "‍" !== e[t];
  }, "makeMeasureRange", 0, b, "paragraphDirAt", 0, y, "sliceShaped", 0, g, "visualRuns", 0, v], 94054);
  let _ = "/fonts/inter-variable-latin.woff2";
  if ("u" > typeof document && "fonts" in document) for (let e of ["Inter", "Geist"]) {
    try {
      let t = new FontFace(e, `url(${_})`, {
        weight: "100 900",
        style: "normal"
      });
      document.fonts.add(t), t.load().catch(() => {});
    } catch {}
    (0, t.registerFontData)(e, async () => {
      let e = await fetch(_);
      return e.ok ? await e.arrayBuffer() : null;
    }, {
      priority: t.FONT_DATA_PRIORITY.variableFile,
      continuous: !0
    });
  }
  function S(e) {
    return `rgba(${Math.round(255 * e.r)}, ${Math.round(255 * e.g)}, ${Math.round(255 * e.b)}, ${e.a})`;
  }
  function M(e, t, r) {
    let i = t ? (0, n.overridesAt)(t, r) : {};
    return {
      fontFamily: i.fontFamily ?? e.fontFamily,
      fontSize: i.fontSize ?? e.fontSize,
      fontWeight: i.fontWeight ?? e.fontWeight,
      fontAxes: i.fontAxes ?? e.fontAxes,
      bold: !!i.bold,
      italic: i.italic ?? !!e.italic,
      underline: !!i.underline,
      fill: i.fill ?? e.fill,
      fillPaint: i.fillPaint ?? null,
      strokeColor: i.strokeColor ?? {
        r: 1,
        g: 1,
        b: 1,
        a: 1
      },
      strokeWidth: i.strokeWidth ?? 0,
      strokePaint: i.strokePaint ?? null,
      strokePosition: i.strokePosition ?? "center",
      charWidth: i.charWidth ?? 1,
      leading: i.leading ?? e.lineHeight,
      tracking: i.tracking ?? e.letterSpacing,
      caps: i.caps ?? null,
      script: i.script ?? null,
      direction: i.direction ?? "ltr"
    };
  }
  function E(e) {
    return JSON.stringify([e.fontFamily, (0, r.fontAxisKey)(e.fontAxes), e.fontSize, e.fontWeight, e.bold, e.italic, e.charWidth, e.tracking, e.caps, e.script, e.direction]);
  }
  let A = e => {
      if (!e) return "";
      let t = e.codePointAt(e.length - 2);
      return void 0 !== t && t > 65535 ? e.slice(-2) : e.slice(-1);
    },
    T = e => e ? e.codePointAt(0) > 65535 ? e.slice(0, 2) : e.slice(0, 1) : "";
  function k(e) {
    let t = [],
      r = "";
    for (let i of e) {
      let e = E(i.style),
        n = t[t.length - 1];
      n && e === r ? n.text += i.text : (t.push({
        text: i.text,
        absStart: i.absStart,
        style: i.style
      }), r = e);
    }
    return t;
  }
  function P(e, t) {
    if (!e) return null;
    let r = null;
    for (let i of e) t >= i.start && t < i.end && i.direction && (r = i.direction);
    return r;
  }
  function R(e, t, r) {
    let i = 0;
    for (let n = t; n < r; n++) " " === e[n] && i++;
    return i;
  }
  let F = (e, t) => e.tracking + e.fontSize * t * .67,
    O = /[\u0600-\u06ff\u0750-\u077f\u08a0-\u08ff\ufb50-\ufdff\ufe70-\ufeff]/,
    C = /[\u0621-\u064a\u066e-\u06d3\u0750-\u077f\ufb50-\ufdff\ufe70-\ufefc]/;
  function I(e, t, r, i, n, a) {
    if (i.hyphen || !i.text) return 0;
    let o = a && a.length > 0 ? a[a.length - 1] : null;
    if ((o ? o.dir : n) !== "ltr") return 0;
    let s = (o ? o.end : i.text.length) - 1,
      l = i.text[s];
    if (void 0 === l || O.test(l)) return 0;
    let u = M(e, t, i.start + s);
    return F(u, r) * u.charWidth;
  }
  let B = new Map();
  function D(e, t, r, i, n = !1) {
    let a = t => {
        "letterSpacing" in e && (e.letterSpacing = `${t}px`);
      },
      o = r.tracking,
      s = F(r, i),
      u = [],
      f = function (e, t = !1) {
        let r = e.length,
          i = (0, l.arabicRunFlags)(e, t),
          n = [],
          a = 0;
        for (let t = 1; t <= r; t++) (t === r || i[t] !== i[a]) && (n.push({
          text: e.slice(a, t),
          arabic: i[a]
        }), a = t);
        return n;
      }(t, n);
    for (let t = 0; t < f.length; t++) {
      let n = f[t];
      if (!n.arabic) {
        a(s), u.push({
          text: n.text,
          arabic: !1,
          w: e.measureText(n.text).width * r.charWidth,
          units: null
        });
        continue;
      }
      if (n.text.includes("ـ") && function (e, t) {
        let r = `${e.font}|${t}`,
          i = B.get(r);
        if (void 0 !== i) return i;
        let n = e.measureText("ـ"),
          a = e.measureText("􏿿"),
          o = n.width > .01 && Math.abs(n.width - a.width) > .01;
        return B.set(r, o), o;
      }(e, r.fontFamily)) {
        let t = Array.from(n.text).filter(e => "ـ" === e).length * r.fontSize * i * r.charWidth;
        a(o);
        let s = e.measureText(n.text).width * r.charWidth + t;
        a(o);
        let l = function (e, t, r) {
            let i = [],
              n = 0;
            for (; n < t.length;) {
              let a = "ـ" === t[n],
                o = n + 1;
              for (; o < t.length && "ـ" === t[o] === a;) o++;
              let s = t.slice(n, o);
              a ? s = "‍" + s + "‍" : (n > 0 && (s = "‍" + s), o < t.length && (s += "‍")), i.push({
                text: s,
                tatweel: a,
                w: e.measureText(s).width * r
              }), n = o;
            }
            return i;
          }(e, n.text, r.charWidth),
          f = e.measureText(n.text).width * r.charWidth,
          h = l.reduce((e, t) => e + t.w, 0),
          c = h > 1e-6 ? f / h : 1,
          d = l.map(e => ({
            ...e,
            w: e.w * c
          })),
          p = d.reduce((e, t) => e + (t.tatweel ? t.w : 0), 0),
          m = function (e, t, r) {
            let i = r - e;
            if (t > 0) {
              let e = .05 * t;
              t + i < e && (i = e - t);
            }
            return e + i;
          }(f, p, s),
          y = m - f,
          g = d.map(e => ({
            ...e,
            drawnW: e.tatweel && p > 0 ? e.w + y * (e.w / p) : e.w
          }));
        u.push({
          text: n.text,
          arabic: !0,
          w: m,
          units: g
        });
      } else a(o), u.push({
        text: n.text,
        arabic: !0,
        w: e.measureText(n.text).width * r.charWidth,
        units: null
      });
    }
    return a(s), u;
  }
  function U(e) {
    return e.script ? .65 * e.fontSize : e.fontSize;
  }
  function L(e) {
    let t = e.fontAxes?.wght,
      r = Number.isFinite(t) ? t : e.fontWeight;
    return e.bold ? Math.max(700, Math.min(900, r + 200)) : r;
  }
  function N(e, t) {
    if (!(0, r.axisDeltaLive)(t)) return e;
    let i = (0, r.composeAxisValues)(e.fontFamily, e.fontAxes, L(e), t);
    return i ? {
      ...e,
      fontAxes: i,
      bold: !1
    } : e;
  }
  function z(e, n) {
    let a,
      o,
      s,
      l,
      u = function (e) {
        if (e.fontAxes && Object.keys(e.fontAxes).length > 0 || !e.italic && !0 === (0, t.isFontContinuous)(e.fontFamily)) return (0, r.composeAxisValues)(e.fontFamily, e.fontAxes, L(e));
      }(n);
    a = L(n), o = n.italic ? "italic " : "", s = "small" === n.caps ? "small-caps " : "", l = (0, i.variableFontFamily)(n.fontFamily, u), e.font = `${o}${s}${a} ${U(n)}px ${JSON.stringify(l)}, ${JSON.stringify(n.fontFamily)}, system-ui, sans-serif`;
    let f = (0, r.fontVariationSettings)(u);
    "fontVariationSettings" in e && (e.fontVariationSettings = f || "normal");
  }
  function j(e, t) {
    let r = "all" === t.caps ? e.toUpperCase() : e;
    return (0, l.hasArabic)(r) ? (0, l.toForms)(r) ?? r : r;
  }
  function G(e, t, r, i, n) {
    if (0 === e.length) return [{
      text: e,
      absStart: t,
      style: M(r, i, t)
    }];
    if ((!i || 0 === i.length) && !n) return [{
      text: e,
      absStart: t,
      style: M(r, null, 0)
    }];
    let a = [],
      o = null,
      s = "";
    for (let l = 0; l < e.length; l++) {
      let u = N(M(r, i, t + l), n?.(t + l)),
        f = JSON.stringify(u);
      o && s === f ? o.text += e[l] : (o = {
        text: e[l],
        absStart: t + l,
        style: u
      }, s = f, a.push(o));
    }
    return a;
  }
  function W(e, t, r, i = 0, n) {
    let a = t => {
        z(e, t), "letterSpacing" in e && (e.letterSpacing = `${F(t, i)}px`);
      },
      o = (t, r, i) => (a(t), e.measureText(r + i).width - e.measureText(r).width - e.measureText(i).width),
      s = n ? new Map() : null,
      u = (t, r) => {
        if (!s) return e.measureText(r).width * t.charWidth;
        let i = `${E(t)}\u0000${r}`,
          n = s.get(i);
        if (void 0 !== n) return n;
        let a = e.measureText(r).width * t.charWidth;
        return s.set(i, a), a;
      },
      f = new Map(),
      h = (e, t, r, i) => {
        if (!r || !i || e.fontSize !== t.fontSize || e.charWidth !== t.charWidth || e.tracking !== t.tracking || e.caps !== t.caps || e.script !== t.script || e.direction !== t.direction || O.test(r) || O.test(i)) return 0;
        let n = `${E(e)}\u0000${E(t)}\u0000${r}\u0000${i}`,
          a = f.get(n);
        if (void 0 !== a) return a;
        let s = (o(e, r, i) + o(t, r, i)) / 2 * e.charWidth,
          l = .5 * e.fontSize,
          u = Number.isFinite(s) ? Math.max(-l, Math.min(l, s)) : 0;
        return f.set(n, u), u;
      };
    return (o, s, f) => {
      if (!o) return 0;
      let c = s ?? 0,
        d = (0, l.hasArabic)(o) ? (0, l.clustersOf)(o) : null,
        p = 0,
        m = null;
      for (let s of k(G(o, c, t, r, n))) {
        let t = s.absStart - c,
          r = d ? (0, l.formsForRange)(d, t, t + s.text.length) : j(s.text, s.style);
        if (m && r && (p += h(m.style, s.style, m.ch, T(r))), r && (m = {
          style: s.style,
          ch: A(r)
        }), a(s.style), 0 !== i && (O.test(r) || !0 === f)) for (let t of D(e, r, s.style, i, !0 === f)) p += t.w;else p += u(s.style, r);
      }
      return p;
    };
  }
  function X(e, t, r) {
    let i = [],
      n = t.split("\n"),
      a = 0;
    for (let t of n) {
      if (void 0 === r || e(t, a) <= r) i.push({
        text: t,
        start: a,
        end: a + t.length
      });else {
        let n = 0,
          o = "",
          s = 0,
          l = (e = !1) => {
            i.push({
              text: o,
              start: a + n,
              end: a + n + o.length,
              ...(e ? {
                hyphen: !0
              } : {})
            });
          };
        for (; s < t.length;) {
          let i = s;
          for (; i < t.length && " " === t[i];) i++;
          let u = i;
          for (; u < t.length && " " !== t[u];) u++;
          let f = t.slice(s, u),
            h = o + f;
          for (o.length > 0 && e(h, a + n) > r ? (l(), n = i, o = t.slice(i, u)) : o = h; o.length > 1 && e(o, a + n) > r;) {
            let t = o.length - 1;
            for (; t > 1 && e(o.slice(0, t) + "-", a + n) > r;) t--;
            let i = o.slice(t);
            o = o.slice(0, t), l(!0), n += t, o = i;
          }
          s = u;
        }
        l();
      }
      a += t.length + 1;
    }
    return i;
  }
  function V(e, t, r) {
    if (!r || 0 === r.length || 0 === e.text.length) {
      let i = M(t, r, e.start);
      return i.fontSize * i.leading;
    }
    let i = 0;
    for (let n = e.start; n < Math.max(e.end, e.start + 1); n++) {
      let e = M(t, r, n);
      i = Math.max(i, e.fontSize * e.leading);
    }
    return i;
  }
  function $(e, t, r, i, n) {
    let a = X(e, i, n),
      o = a.map(e => V(e, t, r)),
      s = [],
      l = 0;
    for (let e of o) s.push(l), l += e;
    return {
      lines: a,
      heights: o,
      tops: s,
      totalHeight: l
    };
  }
  function H(e, t, r) {
    if ("top" === r) return e;
    let i = t - e.totalHeight;
    if (i <= 0) return e;
    let n = "center" === r ? i / 2 : i;
    return {
      ...e,
      tops: e.tops.map(e => e + n)
    };
  }
  function q(e, t) {
    let i,
      n,
      a,
      o,
      f,
      h = t.ctx,
      c = 1,
      d = h,
      p = e.styleRuns ?? null,
      m = {
        fontFamily: e.fontFamily,
        fontSize: e.fontSize,
        fontWeight: e.fontWeight,
        fontAxes: e.fontAxes,
        italic: e.italic,
        fill: e.fill,
        letterSpacing: e.letterSpacing,
        lineHeight: e.lineHeight
      },
      _ = e.trackingBoost ?? 0,
      A = e => {
        z(d, e), "letterSpacing" in d && (d.letterSpacing = `${F(e, _)}px`);
      },
      T = W(d, m, p),
      B = 0 !== _ ? W(d, m, p, _) : T,
      L = (() => {
        let t = e.charTransforms;
        if (!t) return null;
        let i = !1;
        for (let e of t) if (e && (0, r.axisDeltaLive)(e.axisDelta)) {
          i = !0;
          break;
        }
        return i ? e => t[e]?.axisDelta : null;
      })(),
      X = L ? W(d, m, p, _, L) : B,
      q = (e, t) => {
        let r = 0,
          i = 0,
          n = new Set();
        return e.lines.forEach((a, o) => {
          if (!a.text || et && e.tops[o] >= et.y) return;
          let s = (0, l.hasArabic)(a.text) ? (0, l.clustersOf)(a.text) : null,
            u = k(G(a.text, a.start, m, p)),
            f = u[0],
            h = u[u.length - 1],
            c = e.heights[o] / 2,
            y = e.tops[o];
          for (let e of u) {
            let o = e.absStart - a.start,
              u = s ? (0, l.formsForRange)(s, o, o + e.text.length) : j(e.text, e.style);
            if (!u) continue;
            let p = e === f || e === h,
              m = E(e.style),
              g = !n.has(m);
            if (!p && !g) continue;
            A(e.style);
            let b = d.measureText(u);
            if (p) {
              let t = e.style.charWidth;
              e === f && (r = Math.max(r, (b.actualBoundingBoxLeft ?? 0) * t)), e === h && (r = Math.max(r, ((b.actualBoundingBoxRight ?? 0) - b.width) * t));
            }
            g && n.add(m), i = Math.max(i = Math.max(i, (b.actualBoundingBoxAscent ?? 0) - c - y), y + c + (b.actualBoundingBoxDescent ?? 0) - t);
          }
        }), {
          x: Math.ceil(Math.max(0, r)),
          y: Math.ceil(Math.max(0, i))
        };
      },
      Y = 0;
    if (p) for (let t of p) {
      let r = t.strokeWidth ?? 0;
      if (r <= 0) continue;
      let i = t.strokePaint ?? e.strokePaint;
      if (i?.type === "none") continue;
      let n = t.strokePosition ?? "center";
      Y = Math.max(Y, "outside" === n ? r : "inside" === n ? 0 : r / 2);
    }
    Y = Math.ceil(Y);
    let Z = Math.ceil(Math.max(0, e.charXformBleed?.x ?? 0)),
      K = Math.ceil(Math.max(0, e.charXformBleed?.y ?? 0)),
      J = Y + Z,
      Q = Y + K,
      ee = null == e.cursorGap && null == e.cursorWidth ? 0 : Math.ceil(Math.max(0, 1 + e.fontSize * ((e.cursorGap ?? 0) + Math.max(0, e.cursorWidth ?? .08)))),
      et = e.textPath ? null : e.boxSize,
      er = e.textPath ? (0, u.textPathGuide)(e.textPath.path, !0 === e.textPath.flip) : null,
      ei = (() => {
        let t = e.textPath;
        if (!t || !er) return null;
        let r = 0,
          i = 0;
        for (let e of t.path.vertices) for (let t of [e.p, {
          x: e.p.x + e.in.x,
          y: e.p.y + e.in.y
        }, {
          x: e.p.x + e.out.x,
          y: e.p.y + e.out.y
        }]) r = Math.max(r, Math.abs(t.x)), i = Math.max(i, Math.abs(t.y));
        return {
          x: 2 * r,
          y: 2 * i
        };
      })();
    if (et) {
      let t = Math.max(2, Math.min(4096, Math.ceil(et.x))),
        r = Math.max(2, Math.min(4096, Math.ceil(et.y)));
      f = H(f = $(T, m, p, e.content, e.writingMode === "vertical" ? undefined : t), r, e.verticalAlign ?? "top");
      let s = 0;
      if (0 !== _) for (let e of f.lines) s = Math.max(s, B(e.text, e.start) - t);
      let l = Math.ceil(t * Math.max(0, e.charAxisSpread ?? 0)),
        u = q(f, r);
      a = Math.min(J + Math.max(u.x, ee) + Math.ceil(Math.max(0, s)) + l, Math.max(0, Math.floor((4096 - t) / 2))), o = Math.min(Q + u.y, Math.max(0, Math.floor((4096 - r) / 2))), i = t + 2 * a, n = r + 2 * o;
    } else {
      var en;
      let t, r;
      f = ei ? (r = V(t = {
        text: (en = e.content).split("\n").join(" "),
        start: 0,
        end: en.length
      }, m, p), {
        lines: [t],
        heights: [r],
        tops: [0],
        totalHeight: r
      }) : $(T, m, p, e.content);
      let s = 1;
      for (let e of f.lines) {
        let t = B(e.text || " ", e.start),
          r = T(e.text || " ", e.start);
        s = Math.max(s, _ < 0 ? Math.max(t, r) : t);
      }
      let l = Math.max(1, Math.min(4096, Math.ceil(ei ? ei.x : s))),
        u = Math.max(1, Math.min(4096, Math.ceil(ei ? Math.max(ei.y, f.totalHeight) : f.totalHeight))),
        h = q(f, u),
        c = Math.ceil(.35 * e.fontSize),
        d = Math.ceil(l * Math.max(0, e.charAxisSpread ?? 0)),
        y = 0;
      if (ei && er && e.textPath) {
        let t = er.closed ? 0 : Math.max(0, s - er.length) + er.length * Math.abs(e.textPath.offset);
        y = Math.ceil(f.totalHeight + t);
      }
      let g = Math.max(c, h.x, ee) + J + d + y,
        b = Math.max(c, h.y) + Q + y;
      a = Math.min(g, Math.max(0, Math.floor((4096 - l) / 2))), o = Math.min(b, Math.max(0, Math.floor((4096 - u) / 2))), i = Math.max(2, l + 2 * a), n = Math.max(2, u + 2 * o);
    }
    c = t.resize(i, n) || 1, d.clearRect(0, 0, i, n), d.textBaseline = "middle", d.textAlign = "left";
    let ea = et ? {
        x: a,
        y: o,
        w: Math.max(1e-4, et.x),
        h: Math.max(1e-4, et.y)
      } : {
        x: a,
        y: o,
        w: Math.max(1e-4, i - 2 * a),
        h: Math.max(1e-4, n - 2 * o)
      },
      eo = (0, s.paintToStyle)(d, e.fillPaint, e.fill, ea),
      es = e.strokePaint?.type === "none",
      el = (0, s.isGradientPaint)(e.strokePaint) ? (0, s.paintToStyle)(d, e.strokePaint, {
        r: 1,
        g: 1,
        b: 1,
        a: 1
      }, ea) : null,
      eu = new Map(),
      ef = (e, t) => {
        let r = eu.get(e);
        return void 0 === r && (r = (0, s.paintToStyle)(d, e, t, ea), eu.set(e, r)), "solid" === e.type ? S(t) : r;
      },
      eh = t => t.fillPaint ? "none" === t.fillPaint.type ? null : ef(t.fillPaint, t.fill) : t.fill !== e.fill ? S(t.fill) : eo,
      {
        lines: ec,
        heights: ed,
        tops: ep
      } = f,
      em = e.align.startsWith("justify"),
      ey = em ? "justify-center" === e.align ? "center" : "justify-right" === e.align ? "right" : "left" : e.align,
      eg = t => !!em && !!et && ("justify-all" === e.align || !(t.end >= e.content.length || "\n" === e.content[t.end])),
      eb = e => {
        if (!eg(e)) return 0;
        let t = (e.text.match(/ /g) ?? []).length;
        if (0 === t) return 0;
        let r = i - 2 * a - (X(e.text, e.start) + (e.hyphen ? B("-", e.end) : 0));
        return r <= 0 || r > (i - 2 * a) * .6 ? 0 : r / t;
      },
      ev = e => !!et && ep[e] >= et.y,
      ex = new Map(),
      ew = t => {
        var r;
        let n = ex.get(t);
        if (n) return n;
        let o = ec[t],
          s = y(e.content, o.start, "ltr"),
          l = eb(o),
          u = b(o.text, o.start, X),
          f = l > 0 ? (e, t) => u(e, t) + R(o.text, e, t) * l : u,
          h = v(o.text, s, f, e => P(p, o.start + e)),
          c = h[h.length - 1],
          d = c ? c.x + c.w : 0,
          g = o.hyphen ? B("-", o.end) : 0,
          x = (r = d + g - I(m, p, _, o, s, h), eg(o) || "left" === ey ? a : "right" === ey ? i - a - r : (i - r) / 2),
          w = "rtl" === s && o.hyphen ? x + g : x,
          S = "rtl" === s ? x : x + d,
          M = {
            baseDir: s,
            runs: h,
            mrX: f,
            textX: w,
            textW: d,
            hyphenX: S
          };
        return ex.set(t, M), M;
      },
      e_ = (() => {
        let t = e.textPath;
        if (!t || !er) return null;
        let r = Array(e.content.length).fill(null),
          a = i / 2,
          s = n / 2,
          l = er.length * t.offset,
          f = !1 !== t.orient,
          h = new Map(),
          c = e => {
            let t = E(e),
              r = h.get(t);
            if (void 0 !== r) return r;
            z(d, e);
            let i = d.textBaseline;
            d.textBaseline = "alphabetic";
            let n = d.measureText("Hxg");
            d.textBaseline = i;
            let a = n.fontBoundingBoxAscent,
              o = n.fontBoundingBoxDescent,
              s = "number" == typeof a && "number" == typeof o && (a > 0 || o > 0) ? (a - o) / 2 : .3 * U(e);
            return h.set(t, s), s;
          },
          y = (e, t) => eg(e) ? 0 : "right" === ey ? er.length - t.textW : "center" === ey ? (er.length - t.textW) / 2 : 0,
          g = 0;
        for (let t = 0; t < ec.length; t++) {
          if (ev(t)) continue;
          let i = ec[t],
            n = ew(t),
            h = o + ep[t] + ed[t] / 2,
            d = e => n.textX + w(n.runs, e, n.mrX),
            b = null,
            v = Math.min(i.text.length, r.length - i.start),
            x = y(i, n) + l,
            _ = d(0);
          for (let t = 0; t < v; t++) {
            let o = i.start + t,
              l = _,
              y = d(t + 1);
            if (_ = y, b && 1e-6 > Math.abs(y - l)) {
              r[o] = b;
              continue;
            }
            let v = e.charTransforms?.[o] ?? null,
              w = M(m, p, o),
              S = "sub" === w.script ? .18 * w.fontSize : "super" === w.script ? -.38 * w.fontSize : 0,
              E = (l + y) / 2,
              A = h + S + c(w),
              T = er.at(E - n.textX + x),
              k = f ? T : {
                ...T,
                angle: 0
              };
            b = (0, u.pathCharXform)(v, k, {
              x: a + k.x,
              y: s + k.y
            }, A, g), r[o] = b, g++;
          }
        }
        return r;
      })(),
      eS = "both",
      eM = (p ?? []).some(e => (e.strokeWidth ?? 0) > 0),
      eE = (a, s) => {
        if (e.selectionOnly || ev(s)) return;
        let u = ew(s),
          f = ed[s],
          y = o + ep[s] + f / 2,
          b = eb(a),
          v = G(a.text, a.start, m, p),
          x = (0, l.hasArabic)(a.text) ? (0, l.clustersOf)(a.text) : null,
          w = (e, t) => x ? (0, l.formsForRange)(x, e, t) : g(a.text, e, t),
          T = (o, s, f, p, m) => {
            let g = "rtl" === o.dir,
              v = m && m.a0 <= s && f <= m.b0 ? m : {
                a0: s,
                b0: f
              },
              x = e => e <= o.start || e >= o.end ? 0 : u.mrX(e - 1, e + 1) - u.mrX(e - 1, e) - u.mrX(e, e + 1),
              M = e => g ? u.textX + o.x + o.w - u.mrX(o.start, e) - x(e) : u.textX + o.x + u.mrX(o.start, e) + x(e),
              E = M(g ? f : s),
              T = Math.abs(M(f) - M(s)),
              k = j(w(s, f), p),
              P = y + ("sub" === p.script ? .18 * p.fontSize : "super" === p.script ? -.38 * p.fontSize : 0),
              I = 1 !== p.charWidth,
              B = e_ ?? e.charTransforms,
              L = e => B?.[e] ?? null,
              G = e => e && (void 0 !== e.pathTo || 0 !== e.tx || 0 !== e.ty || 1 !== e.sx || 1 !== e.sy || 0 !== e.rot || e.blur > 0 || (0, r.axisDeltaLive)(e.axisDelta) || (e.fillMix ?? 0) > 0) ? e : null,
              W = e => {
                (0, r.axisDeltaLive)(e?.axisDelta) && z(d, N(p, e.axisDelta));
              },
              X = null,
              V = (e, t, r, i) => {
                var n, a;
                let o,
                  s = Math.min(1, Math.max(0, e?.fillMix ?? 0));
                if (s <= 0 || !e?.fill) return void $(e, t, r, i);
                let l = X;
                X = s >= 1 ? e.fill : (n = p.fill, a = e.fill, o = Math.min(1, Math.max(0, s)), {
                  r: n.r + (a.r - n.r) * o,
                  g: n.g + (a.g - n.g) * o,
                  b: n.b + (a.b - n.b) * o,
                  a: n.a + (a.a - n.a) * o
                });
                try {
                  $(e, t, r, i);
                } finally {
                  X = l;
                }
              },
              $ = (e, t, r, i) => {
                let n, a, o;
                if (!e) return void r();
                let s = e.pivotY ?? (i ? (a = (n = d.measureText(i)).actualBoundingBoxAscent, o = n.actualBoundingBoxDescent, "number" == typeof a && "number" == typeof o && (a > 0 || o > 0) ? P - (a - o) / 2 : P - .26 * U(p)) : P - .26 * U(p)),
                  l = e.tx,
                  u = e.ty;
                e.pathTo && (l += e.pathTo.x - t, u += e.pathTo.y - s), d.save(), e.blur > 0 && "filter" in d && (d.filter = `blur(${(e.blur * c).toFixed(3)}px)`), W(e), d.translate(t + l, s + u), 0 !== e.rot && d.rotate(e.rot * Math.PI / 180), (1 !== e.sx || 1 !== e.sy) && d.scale(e.sx, e.sy), d.translate(-t, -s), r(), d.restore();
              },
              H = () => {
                A(p), d.direction = o.dir;
              },
              q = (t, r, i) => {
                var n;
                I && (d.save(), d.translate(r, 0), d.scale(p.charWidth, 1));
                let a = I ? 0 : r,
                  o = X ? S(X) : eh(p),
                  s = (n = p).strokeWidth <= 0 || !n.strokeColor ? null : n.strokePaint ? "none" === n.strokePaint.type ? null : ef(n.strokePaint, n.strokeColor) : es ? null : el ?? S(n.strokeColor),
                  l = !0 === e.strokeOverFill,
                  u = () => {
                    null !== o && (d.fillStyle = o, d.fillText(t, a, P));
                  },
                  f = () => {
                    null !== s && (d.strokeStyle = s, d.lineJoin = "round", d.miterLimit = 2, "inside" === p.strokePosition ? (d.save(), d.globalCompositeOperation = "source-atop", d.lineWidth = 2 * p.strokeWidth, d.strokeText(t, a, P), d.restore()) : (d.lineWidth = "outside" === p.strokePosition ? 2 * p.strokeWidth : p.strokeWidth, d.strokeText(t, a, P)));
                  },
                  h = null !== s && "inside" === p.strokePosition;
                if ("both" === eS ? l || h ? (u(), f()) : (f(), u()) : "fill" === eS ? (u(), h && !l && f()) : (!h || l) && f(), p.underline && null !== o && "stroke" !== eS) {
                  let e = P + .38 * U(p);
                  d.fillStyle = o, d.fillRect(Math.round(a), Math.round(e), Math.ceil(i / (I ? p.charWidth : 1)), Math.max(1, Math.round(U(p) / 14)));
                }
                I && d.restore();
              },
              Y = (e, t) => {
                let r = e => {
                    "letterSpacing" in d && (d.letterSpacing = `${e}px`);
                  },
                  i = D(d, e, p, _),
                  n = i.reduce((e, t) => e + t.w, 0),
                  a = g ? t + n : t;
                for (let e of i) {
                  let t = g ? a -= e.w : a;
                  if (e.arabic) {
                    if (e.units) {
                      r(p.tracking);
                      let i = g ? t + e.w : t;
                      for (let t of e.units) {
                        let e = t.drawnW,
                          r = g ? i -= e : i;
                        if (t.tatweel) {
                          if (.01 >= Math.abs(e - t.w)) q(t.text, r, t.w);else {
                            d.save(), d.beginPath(), d.rect(r - .5, 0, e + 1, d.canvas.height), d.clip();
                            let i = Math.max(.5 * t.w, 1);
                            for (let n = 0; n < e - t.w; n += i) q(t.text, r + n, t.w);
                            q(t.text, r + e - t.w, t.w), e < t.w && q(t.text, r, t.w), d.restore();
                          }
                        } else q(t.text, r, e);
                        g || (i += e);
                      }
                    } else r(p.tracking), q(e.text, t, e.w);
                  } else r(F(p, _)), q(e.text, t, e.w);
                  g || (a += e.w);
                }
                r(F(p, _));
              },
              Z = (e, r, a) => {
                let s = t.scratch(i, n);
                if (!s) return !1;
                let l = s.ctx,
                  f = j(w(e, r), p),
                  c = u.mrX(e, r),
                  m = g ? u.textX + o.x + o.w - u.mrX(o.start, r) : u.textX + o.x + u.mrX(o.start, e),
                  y = 0 !== _ && O.test(f),
                  b = t => t <= e || t >= r ? 0 : u.mrX(t - 1, t + 1) - u.mrX(t - 1, t) - u.mrX(t, t + 1),
                  v = t => g ? m + c - u.mrX(e, t) - b(t) : m + u.mrX(e, t) + b(t),
                  x = d.globalAlpha,
                  S = U(p) + c;
                for (let t of a) {
                  if (t.alpha <= .001) continue;
                  l.clearRect(0, 0, i, n), d = l;
                  try {
                    H(), W(t.xf ?? null), y ? Y(f, m) : q(f, m, c);
                  } finally {
                    d = h;
                  }
                  let a = v(t.ga),
                    o = v(t.gb),
                    u = Math.min(a, o),
                    p = Math.max(a, o),
                    b = g ? t.gb < r : t.ga > e,
                    w = g ? t.ga > e : t.gb < r,
                    _ = b ? u : u - S,
                    M = w ? p : p + S;
                  l.globalCompositeOperation = "destination-in", l.fillStyle = "#000", l.fillRect(_, 0, M - _, n), l.globalCompositeOperation = "source-over", d.globalAlpha = x * t.alpha, V(t.xf ?? null, (u + p) / 2, () => {
                    d.drawImage(s.image, 0, 0);
                  }), d.globalAlpha = x;
                }
                return !0;
              },
              K = (e, t, r, i, n) => {
                let s = a.text,
                  f = (0, l.clustersOf)(s);
                if (!f) return !1;
                let h = f.filter(r => r.start >= e && r.start < t);
                if (0 === h.length) return !1;
                let c = u.mrX(e, t),
                  p = g ? u.textX + o.x + o.w - u.mrX(o.start, t) : u.textX + o.x + u.mrX(o.start, e);
                H();
                let m = 0;
                for (let e of h) {
                  let t = d.measureText(e.glyph).width;
                  if (t <= 0 && C.test(e.glyph)) return !1;
                  m += t;
                }
                if (!(m > 0) || !isFinite(m)) return !1;
                let y = c - R(a.text, e, t) * b;
                if (Math.abs(y - m) > Math.max(3, .15 * y)) return !1;
                let v = d.globalAlpha;
                for (let t of h) {
                  let o = u.mrX(e, t.start),
                    s = u.mrX(e, t.end),
                    l = s - o,
                    f = g ? p + c - s : p + o;
                  if (t.start < r || t.start >= i) continue;
                  let h = n(t.start);
                  h <= .001 || (d.globalAlpha = v * h, V(G(L(a.start + t.start)), f + l / 2, () => {
                    q(t.glyph, f, l);
                  }, t.glyph), d.globalAlpha = v);
                }
                return !0;
              };
            if (e.charAlphas || B) {
              let t = e.charAlphas,
                r = e => Math.min(Math.max(t?.[e] ?? 1, 0), 1),
                i = (e, t, i) => {
                  let n = t - e;
                  if (n <= 0) return;
                  let o = Array(n + 1);
                  for (let t = 0; t <= n; t++) o[t] = u.mrX(e, e + t);
                  let s = o[n],
                    l = j(w(e, t), p),
                    f = t => t <= 0 || t >= n ? 0 : u.mrX(e + t - 1, e + t + 1) - u.mrX(e + t - 1, e + t) - u.mrX(e + t, e + t + 1),
                    h = [];
                  {
                    let i = e;
                    for (; i < t;) {
                      let e = r(a.start + i),
                        n = G(L(a.start + i)),
                        o = i + 1;
                      if (n) {
                        if (void 0 !== n.unit) for (; o < t && .001 > Math.abs(r(a.start + o) - e) && G(L(a.start + o))?.unit === n.unit;) o++;
                      } else for (; o < t && .001 > Math.abs(r(a.start + o) - e) && !G(L(a.start + o));) o++;
                      h.push({
                        ga: i,
                        gb: o,
                        alpha: e,
                        xf: n
                      }), i = o;
                    }
                  }
                  let c = O.test(l),
                    m = 0 !== _ && c,
                    y = d.globalAlpha,
                    x = c && (v.a0 < e || t < v.b0) && 0 === b;
                  if (1 === h.length && !x) {
                    let e = h[0].alpha;
                    if (e <= .001) return;
                    H(), d.globalAlpha = y * e, V(h[0].xf, i + s / 2, () => {
                      m ? Y(l, i) : q(l, i, s);
                    }, l), d.globalAlpha = y;
                    return;
                  }
                  if (c) {
                    let i = b > 0 ? e : Math.min(v.a0, e),
                      n = b > 0 ? t : Math.max(v.b0, t);
                    if (0 === _ && K(i, n, e, t, e => r(a.start + e)) || Z(i, n, h)) return;
                  }
                  for (let t of h) {
                    let r = t.ga - e,
                      n = t.gb - e;
                    if (t.alpha > .001) {
                      let e = j(w(t.ga, t.gb), p),
                        a = g ? i + s - o[n] - f(n) : i + o[r] + f(r),
                        l = o[n] - o[r];
                      H(), d.globalAlpha = y * t.alpha, V(t.xf, a + l / 2, () => {
                        m ? Y(e, a) : q(e, a, l);
                      }, e), d.globalAlpha = y;
                    }
                  }
                };
              if (b > 0 && a.text.slice(s, f).includes(" ")) {
                let e = s;
                for (let t = s; t <= f; t++) if (t === f || " " === a.text[t]) {
                  if (t > e) {
                    let r = g ? u.textX + o.x + o.w - u.mrX(o.start, t) : u.textX + o.x + u.mrX(o.start, e);
                    i(e, t, r);
                  }
                  e = t + 1;
                }
              } else i(s, f, E);
              return;
            }
            if (b > 0 && a.text.slice(s, f).includes(" ")) {
              let e = s;
              for (let t = s; t <= f; t++) if (t === f || " " === a.text[t]) {
                if (t > e) {
                  let r = g ? u.textX + o.x + o.w - u.mrX(o.start, t) : u.textX + o.x + u.mrX(o.start, e),
                    i = u.mrX(e, t),
                    n = j(w(e, t), p);
                  H(), q(n, r, i);
                }
                e = t + 1;
              }
              return;
            }
            (v.a0 < s || f < v.b0) && O.test(k) && (0 === _ && K(v.a0, v.b0, s, f, () => 1) || Z(v.a0, v.b0, [{
              ga: s,
              gb: f,
              alpha: 1
            }])) || ((H(), 0 !== _ && O.test(k)) ? Y(k, E) : q(k, E, T));
          },
          k = new Map();
        {
          let e = 0;
          for (; e < v.length;) {
            let t = E(v[e].style),
              r = e + 1;
            for (; r < v.length && E(v[r].style) === t;) r++;
            let i = v[e].absStart - a.start,
              n = v[r - 1],
              o = n.absStart - a.start + n.text.length;
            for (let t = e; t < r; t++) k.set(v[t], {
              a0: i,
              b0: o
            });
            e = r;
          }
        }
        for (let e of u.runs) for (let t of v) {
          let r = t.absStart - a.start,
            i = Math.max(e.start, r),
            n = Math.min(e.end, r + t.text.length);
          if (n <= i) continue;
          let o = k.get(t),
            s = o ? {
              a0: Math.max(o.a0, e.start),
              b0: Math.min(o.b0, e.end)
            } : void 0;
          T(e, i, n, t.style, s);
        }
        if (a.hyphen) {
          let t = v[v.length - 1]?.style ?? M(m, p, a.start);
          A(t), d.direction = "ltr";
          let r = eh(t),
            i = e.charAlphas ? Math.min(Math.max(e.charAlphas[Math.max(a.end - 1, a.start)] ?? 1, 0), 1) : 1;
          if (null !== r && i > .001 && "stroke" !== eS) {
            let e = d.globalAlpha;
            d.globalAlpha = e * i, d.fillStyle = r, d.fillText("-", u.hyphenX, y + ("sub" === t.script ? .18 * t.fontSize : "super" === t.script ? -.38 * t.fontSize : 0)), d.globalAlpha = e;
          }
        }
        d.direction = "ltr";
      };
    if (eM && !e.selectionOnly) {
      for (let t of !0 === e.strokeOverFill ? ["fill", "stroke"] : ["stroke", "fill"]) eS = t, ec.forEach(eE);
      eS = "both";
    } else ec.forEach(eE);
    let eA = e.cursorIndex;
    if (null != eA && !e.selectionOnly) for (let t = 0; t < ec.length; t++) {
      let r = ec[t];
      if (eA < r.start || eA > r.end) continue;
      if (ev(t)) break;
      let i = ew(t),
        n = M(m, p, Math.max(r.start, eA - 1)),
        a = i.textX + w(i.runs, eA - r.start, i.mrX),
        s = o + ep[t] + ed[t] / 2,
        l = +n.fontSize,
        u = Math.max(1, n.fontSize * Math.max(0, e.cursorWidth ?? .08)),
        f = 1 + n.fontSize * (e.cursorGap ?? 0),
        h = "rtl" === function (e, t) {
          let r = e.find(e => t > e.start && t <= e.end);
          return r || (r = e.find(e => t >= e.start && t < e.end)), r || (r = t <= 0 ? e.find(e => 0 === e.start) ?? e[0] : e[e.length - 1]), r?.dir ?? "ltr";
        }(i.runs, eA - r.start) ? Math.round(a) - f - u : Math.round(a) + f,
        c = eh(n);
      null !== c && (d.fillStyle = c, d.fillRect(h, s - l / 2, u, l));
      break;
    }
    let eT = e.selection;
    if (eT) {
      d.save();
      let t = eT.start === eT.end;
      d.fillStyle = t ? "rgba(239, 68, 68, 0.9)" : "rgba(239, 68, 68, 0.5)", t || (d.globalCompositeOperation = "destination-over"), ec.forEach((r, i) => {
        if (ev(i)) return;
        let n = ew(i),
          a = o + ep[i],
          s = ed[i];
        if (t) {
          if (eT.start >= r.start && eT.start <= r.end) {
            let e = n.textX + w(n.runs, eT.start - r.start, n.mrX);
            d.fillRect(Math.round(e), Math.round(a), 2, Math.round(s));
          }
          return;
        }
        if (eT.start > r.end || eT.end < r.start) return;
        let l = Math.max(eT.start, r.start) - r.start,
          u = Math.min(eT.end, r.end) - r.start;
        for (let e of n.runs) {
          let t = Math.max(l, e.start),
            r = Math.min(u, e.end);
          if (r <= t) continue;
          let i = n.textX + x(e, t, n.mrX),
            o = n.textX + x(e, r, n.mrX),
            f = Math.min(i, o),
            h = Math.max(i, o);
          h > f && d.fillRect(Math.round(f), Math.round(a), Math.round(h - f), Math.round(s));
        }
        if (eT.end > r.end && eT.start <= r.end) {
          let t = .3 * e.fontSize,
            r = "rtl" === n.baseDir ? n.textX - t : n.textX + n.textW;
          d.fillRect(Math.round(r), Math.round(a), Math.round(t), Math.round(s));
        }
      }), d.restore();
    }
    return {
      width: i,
      height: n
    };
  }
  class Y {
    gl;
    cache = new Map();
    canvas;
    scratch = null;
    scratchScale = 1;
    interactive = false;
    constructor(e) {
      this.gl = e, this.canvas = new OffscreenCanvas(1, 1);
    }
    scratchCtx(e, t) {
      let r = this.scratchScale,
        i = Math.max(1, Math.round(e * r)),
        n = Math.max(1, Math.round(t * r));
      this.scratch || (this.scratch = new OffscreenCanvas(i, n));
      let a = this.scratch;
      (a.width !== i || a.height !== n) && (a.width = i, a.height = n);
      let o = a.getContext("2d");
      return o ? (o.setTransform(1, 0, 0, 1, 0, 0), o.globalCompositeOperation = "source-over", o.globalAlpha = 1, o.clearRect(0, 0, i, n), o.setTransform(r, 0, 0, r, 0, 0), o.textBaseline = "middle", o.textAlign = "left", o) : null;
    }
    get(e, r, i = 1) {
      let n = (0, o.quantizeRasterScale)(i),
        modContentKey = `${(0, t.fontKnowledgeGeneration)()}|${JSON.stringify(r)}`,
        l = this.cache.get(e);
      if (this.interactive && l?.contentKey === modContentKey && l.scale > 0) {
        // Transform-only gestures reuse the glyph texture. Grow only when it
        // becomes too small; shrinking waits until pointerup.
        // A changed layout/style/selection always gets a fresh raster.
        if (n <= l.scale * 1.5) return l;
      }
      let s = `${modContentKey}|${n}`;
      if (l && l.key === s) return l;
      let u = this.canvas.getContext("2d", {
        willReadFrequently: !1
      });
      if (!u) return null;
      this.scratchScale = n;
      let {
          width: f,
          height: h
        } = q(r, {
          ctx: u,
          resize: (e, t) => (this.canvas.width = Math.max(1, Math.round(e * n)), this.canvas.height = Math.max(1, Math.round(t * n)), u.setTransform(n, 0, 0, n, 0, 0), n),
          scratch: (e, t) => {
            let r = this.scratchCtx(e, t);
            return r && this.scratch ? {
              ctx: r,
              image: this.scratch
            } : null;
          }
        }),
        c = l?.texture ?? (0, a.createSourceTexture)(this.gl);
      (0, a.uploadSource)(this.gl, c, this.canvas);
      let d = {
        texture: c,
        width: f,
        height: h,
        contentKey: modContentKey,
        scale: n,
        key: s
      };
      return this.cache.set(e, d), d;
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
  e.s(["TextSourceCache", 0, Y, "alignLayoutVertically", 0, H, "computeLayout", 0, $, "dirOverrideAt", 0, P, "drawTextRaster", 0, q, "layoutLines", 0, X, "lineTrailingTrim", 0, I, "makeStyledMeasure", 0, W], 14171);
  var Z = e.i(42889);
  e.s(["textStyleFor", 0, function (e, t, r = !1) {
    let {
      layer: i,
      values: n
    } = e;
    t && n.textVarMap && (t = (0, Z.displaySelectionFromRaw)(n.textVarMap, t));
    let a = e.textState ?? null;
    return {
      content: n.content,
      fontFamily: n.fontFamily,
      fontSize: n.fontSize,
      fontWeight: n.fontWeight,
      fontAxes: n.fontAxes,
      italic: 1 === n.italic,
      fill: n.fill,
      fillPaint: a ? a.fillPaint : "text" === i.props.type ? i.props.text.fillPaint : void 0,
      strokePaint: a ? a.strokePaint : "text" === i.props.type ? i.props.text.strokePaint : void 0,
      strokeOverFill: 1 === n.strokeOverFill,
      letterSpacing: n.letterSpacing,
      lineHeight: n.lineHeight,
      align: n.align,
      verticalAlign: n.verticalAlign,
      writingMode: n.writingMode ?? "horizontal",
      boxSize: n.boxSize ?? null,
      selection: t,
      selectionOnly: r,
      styleRuns: n.styleRuns ?? null
    };
  }], 5360);
}
