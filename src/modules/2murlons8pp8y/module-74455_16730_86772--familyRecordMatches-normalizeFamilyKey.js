// Recovered factory; IDs 74455, 16730, 86772, 95416, 26672, 19480. Original names not inferred.
// Bundle: out/_next/static/chunks/2murlons8pp8y.js
e => {
  "use strict";

  let t;
  var r = e.i(99987),
    i = e.i(18289);
  let n = {
      wght: "Weight",
      wdth: "Width",
      slnt: "Slant",
      ital: "Italic",
      opsz: "Optical size",
      GRAD: "Grade"
    },
    a = (e, t) => String.fromCharCode(e.getUint8(t), e.getUint8(t + 1), e.getUint8(t + 2), e.getUint8(t + 3)),
    o = (e, t) => e.getInt32(t, !1) / 65536,
    s = {
      axes: [],
      continuous: !1,
      familyNames: []
    };
  function l(e, t) {
    let r = function (e, t) {
        let r = new Map();
        if (t < 0 || t + 12 > e.byteLength) return r;
        let i = e.getUint16(t + 4, !1);
        for (let n = 0; n < i; n++) {
          let i = t + 12 + 16 * n;
          if (i + 16 > e.byteLength) break;
          let o = e.getUint32(i + 8, !1);
          if (o >= e.byteLength) continue;
          let s = e.getUint32(i + 12, !1);
          r.set(a(e, i), {
            offset: o,
            length: Math.min(s, e.byteLength - o),
            declared: s
          });
        }
        return r;
      }(e, t),
      i = new Map(),
      s = r.get("name");
    if (s) try {
      i = function (e, t, r) {
        let i = new Map();
        if (r < 6 || t < 0 || t + r > e.byteLength) return i;
        let n = e.getUint16(t + 2, !1),
          a = t + e.getUint16(t + 4, !1);
        for (let o = 0; o < n; o++) {
          let n = t + 6 + 12 * o;
          if (n + 12 > t + r) break;
          let s = e.getUint16(n, !1),
            l = e.getUint16(n + 4, !1),
            u = e.getUint16(n + 6, !1),
            f = e.getUint16(n + 8, !1),
            h = e.getUint16(n + 10, !1),
            c = function (e, t, r, i) {
              if (t < 0 || r < 0 || t + r > e.byteLength) return "";
              if (0 === i || 3 === i) {
                let i = "";
                for (let n = 0; n + 1 < r; n += 2) i += String.fromCharCode(e.getUint16(t + n, !1));
                return i.replaceAll("\0", "").trim();
              }
              let n = new Uint8Array(e.buffer, e.byteOffset + t, r);
              return new TextDecoder("latin1").decode(n).replaceAll("\0", "").trim();
            }(e, a + h, f, s);
          c && (i.has(u) && (3 !== s || 1033 !== l && 0 !== l) || i.set(u, c));
        }
        return i;
      }(e, s.offset, s.length);
    } catch {}
    let l = [...new Set([16, 1, 21].map(e => i.get(e)).filter(e => !!e))],
      u = r.has("gvar") || r.has("CFF2"),
      f = r.get("fvar");
    if (!f || f.declared < 16 || f.offset + 16 > e.byteLength) return {
      axes: [],
      continuous: !1,
      familyNames: l
    };
    let h = e.getUint16(f.offset + 4, !1),
      c = e.getUint16(f.offset + 8, !1),
      d = e.getUint16(f.offset + 10, !1);
    if (d < 20 || 0 === c || c > 64) return {
      axes: [],
      continuous: !1,
      familyNames: l
    };
    let p = [];
    for (let t = 0; t < c; t++) {
      let r = f.offset + h + t * d;
      if (r + 20 > e.byteLength) break;
      let s = a(e, r),
        l = o(e, r + 4),
        u = o(e, r + 8),
        c = o(e, r + 12),
        m = e.getUint16(r + 18, !1);
      /^[\x20-\x7e]{4}$/.test(s) && [l, u, c].every(Number.isFinite) && !(l > c) && p.push({
        tag: s,
        name: i.get(m) ?? n[s] ?? s,
        min: l,
        default: u,
        max: c
      });
    }
    return {
      axes: p,
      continuous: u && p.length > 0,
      familyNames: l
    };
  }
  function u(e) {
    try {
      let t = new DataView(e);
      if (t.byteLength < 12) return s;
      let r = a(t, 0);
      if ("wOFF" === r || "wOF2" === r) return s;
      if ("ttcf" === r) {
        let e = Math.min(t.getUint32(8, !1), 64),
          r = null;
        for (let i = 0; i < e; i++) {
          let e = 12 + 4 * i;
          if (e + 4 > t.byteLength) break;
          let n = l(t, t.getUint32(e, !1));
          if (n.axes.length) {
            if (n.continuous) return n;
            r ??= n;
          }
        }
        return r ?? s;
      }
      return l(t, 0);
    } catch {
      return s;
    }
  }
  let f = e => e.toLowerCase().replace(/[\s_-]+/g, " ").trim();
  function h(e, t) {
    let r = f(e),
      i = f(t);
    if (r === i) return !0;
    let [n, a] = r.length >= i.length ? [r, i] : [i, r];
    return a.length > 0 && n.startsWith(`${a} `);
  }
  e.s(["familyRecordMatches", 0, h, "normalizeFamilyKey", 0, f, "parseVariableFont", 0, u, "parseVariableFontAxes", 0, function (e) {
    return u(e).axes;
  }], 16730);
  let c = 0,
    d = new Map(),
    p = new Set(),
    m = !1;
  function y(e) {
    return d.get(e) ?? 0;
  }
  function g(e) {
    if (d.set(e, (d.get(e) ?? 0) + 1), m) return;
    m = !0;
    let t = () => {
      for (let e of (m = !1, c++, [...p])) e();
    };
    "function" == typeof requestAnimationFrame ? requestAnimationFrame(t) : "function" == typeof queueMicrotask ? queueMicrotask(t) : t();
  }
  function b(e) {
    g(e);
  }
  let v = new Map(),
    x = 0;
  function w(e, t) {
    if (!e || 0 === t.length) return;
    let r = v.get(e);
    r && r.length >= t.length || (v.set(e, [...t]), x++, g(e));
  }
  function _(e) {
    let t,
      r = v.get(e);
    if (r) return r;
    let i = 1 / 0;
    for (let [r, n] of v) {
      if (!h(r, e)) continue;
      let a = Math.abs(r.length - e.length);
      a < i && (t = n, i = a);
    }
    return t;
  }
  function S(e, t) {
    return A(e)?.byTag.get(t);
  }
  let M = new Map(),
    E = -1;
  function A(e) {
    if (E !== x) M.clear(), E = x;else if (M.has(e)) return M.get(e) ?? null;
    let t = v.get(e),
      r = t ?? _(e),
      i = r ? {
        byTag: new Map(r.map(e => [e.tag, e])),
        exact: !!t
      } : null;
    return M.set(e, i), i;
  }
  let T = {
      instanced: 1,
      variableFile: 3
    },
    k = new Map(),
    P = new Map(),
    R = new Map(),
    F = new Map();
  function O(e) {
    return R.get(e);
  }
  function C(e, t) {
    !t && R.has(e) || R.get(e) !== t && (R.set(e, t), g(e));
  }
  function I(e, t, r = {}) {
    let i = r.priority ?? T.instanced,
      n = r.continuous ?? !1,
      a = k.get(e);
    a && i <= a.priority || (k.set(e, {
      load: t,
      priority: i,
      continuous: n
    }), P.delete(e), F.delete(e), C(e, n), g(e));
  }
  function B(e, t) {
    if (!e.length) return 0;
    let r = f(t);
    return e.some(e => f(e) === r) ? 2 : +!!e.some(e => h(e, t));
  }
  function D(e, t, r = 2) {
    return e.axes.length ? 1e6 * !!e.continuous + 15e4 * r + 1e3 * e.axes.length + Math.min(t / 1024, 999) : -1;
  }
  let U = (e, t) => e ? t && t.score > e.score ? t : e : t,
    L = () => {
      let e = globalThis.animoia;
      return e && "function" == typeof e.listFontFiles && "function" == typeof e.readFontFile ? e : null;
    },
    N = null;
  async function z(e, t) {
    let r = await e.readFontFile(t).catch(() => null);
    return r ? r instanceof ArrayBuffer ? r : r.buffer.slice(r.byteOffset, r.byteOffset + r.byteLength) : null;
  }
  let j = e => N ??= e.listFontFiles().catch(() => []),
    G = e => e.toLowerCase().replace(/[^a-z0-9]/g, ""),
    W = e => e.split(/[/\\]/).pop() ?? e;
  function X(e, t) {
    let r = function (e) {
      let t = e.split(/[\s_-]+/).filter(Boolean),
        r = [];
      for (let e = t.length; e >= 1; e--) {
        let i = G(t.slice(0, e).join(""));
        i && !r.includes(i) && r.push(i);
      }
      return r;
    }(e);
    return r.length ? t.map(e => ({
      file: e,
      score: function (e, t) {
        let r = W(e).replace(/\.[^.]+$/, ""),
          i = G(r),
          n = t.findIndex(e => i.startsWith(e) || e.startsWith(i));
        if (n < 0) return -1;
        let a = t[n],
          o = i === a ? 100 : i.startsWith(a) ? 60 : 20;
        return o -= 10 * n, /\[[^\]]*\]/.test(r) && (o += 50), /variablefont|-vf$|variable/i.test(r) && (o += 40), /(italic|oblique)/i.test(r) && (o -= 5), /(thin|extralight|ultralight|light|regular|medium|semibold|demibold|bold|extrabold|ultrabold|black|heavy)$/i.test(r) && (o -= 25), o;
      }(e.path, r)
    })).filter(e => e.score >= 0).sort((e, t) => t.score - e.score || t.file.size - e.file.size).slice(0, 12).map(e => e.file) : [];
  }
  async function V(e) {
    let t = L();
    if (!t) return null;
    try {
      let r = X(e, await j(t)),
        i = null;
      for (let n of r) {
        let r = await z(t, n.path);
        if (!r) continue;
        let a = u(r);
        if (!a.axes.length) continue;
        let o = B(a.familyNames, e);
        if ((!a.familyNames.length || 0 !== o) && (i = U(i, {
          buffer: r,
          info: a,
          score: D(a, r.byteLength, o),
          exact: 2 === o
        }), i?.info.continuous && i.exact)) break;
      }
      return i;
    } catch {
      return null;
    }
  }
  async function $(e) {
    let t = globalThis.queryLocalFonts;
    if ("function" != typeof t) return null;
    try {
      let r = await t(),
        i = [...r.filter(t => t.family === e), ...r.filter(t => t.family !== e && h(t.family, e))],
        n = new Set(),
        a = null,
        o = 0;
      for (let t of i) {
        if (o >= 12) break;
        let r = await t.blob();
        if (n.has(r.size)) continue;
        n.add(r.size), o++;
        let i = await r.arrayBuffer(),
          s = u(i);
        if (!s.axes.length) continue;
        let l = B(s.familyNames, e);
        if (a = U(a, {
          buffer: i,
          info: s,
          score: D(s, i.byteLength, l),
          exact: 2 === l
        }), a?.info.continuous) break;
      }
      return a;
    } catch {}
    return null;
  }
  function H(e) {
    let t = P.get(e);
    if (t) return t;
    let r = k.get(e),
      i = (async () => {
        if (r?.continuous) {
          let e = await r.load().catch(() => null);
          if (e) return e;
        }
        let t = (await V(e)) ?? (await $(e));
        return t && (C(e, t.info.continuous), Z(t.info, async () => t.buffer, t.info.continuous ? T.variableFile : T.instanced, e), t.info.continuous || !r) ? t.buffer : r ? await r.load().catch(() => null) : t?.buffer ?? null;
      })();
    return P.set(e, i), i.then(t => {
      F.set(e, t), null === t && P.get(e) === i && P.delete(e), t && g(e);
    }, () => {
      F.set(e, null), P.get(e) === i && P.delete(e);
    }), i;
  }
  let q = new Set(),
    Y = new Map();
  function Z(e, t, r, i) {
    if (e.axes.length) for (let n of new Set(i ? [...e.familyNames, i] : e.familyNames)) {
      if (n) w(n, e.axes), n !== i && (I(n, t, {
        priority: r,
        continuous: e.continuous
      }), e.continuous && (q.add(n), i && !Y.has(i) && Y.set(i, n)));
    }
  }
  let K = null;
  async function J() {
    let e = globalThis.queryLocalFonts;
    if ("function" != typeof e) return [];
    try {
      let r = await e(),
        i = new Set(),
        n = new Set(),
        a = 0;
      for (let e of r) {
        var t;
        if (a >= 12) break;
        if (t = e.family, !/\s\d+\s?pt\b/i.test(t) || i.has(e.family)) continue;
        i.add(e.family), a++;
        let r = await (await e.blob()).arrayBuffer(),
          o = u(r);
        if (!o.axes.length) continue;
        let s = e.family;
        if (Z(o, async () => r, o.continuous ? T.variableFile : T.instanced, s), o.continuous) for (let e of o.familyNames) e !== s && n.add(e);
      }
      return [...n].sort();
    } catch {
      return [];
    }
  }
  async function Q(e) {
    return await H(e).catch(() => null), {
      axes: _(e) ?? [],
      continuous: O(e)
    };
  }
  function ee(e) {
    return F.get(e) ?? null;
  }
  function et(e) {
    return F.has(e);
  }
  let er = [{
    tag: "wght",
    name: "Weight",
    min: 100,
    default: 400,
    max: 900
  }];
  for (let e of ["Inter", "Geist"]) v.set(e, er);
  function ei(e, t) {
    return !e || !e.exact || e.byTag.has(t);
  }
  function en(e, t) {
    return Number.isFinite(e) ? t ? Math.min(t.max, Math.max(t.min, e)) : e : t?.default ?? 0;
  }
  function ea(e, t, r, i) {
    let n = A(e),
      a = n?.byTag,
      o = {};
    for (let [e, r] of Object.entries(t ?? {})) Number.isFinite(r) && ei(n, e) && (o[e] = en(r, a?.get(e)));
    let s = a?.get("wght"),
      l = n?.exact ? !!s : !!s || Object.keys(o).length > 0;
    if (Number.isFinite(r) && l && (o.wght = en(r, s)), i) for (let [e, t] of Object.entries(i)) {
      if (!Number.isFinite(t) || 0 === t || !ei(n, e)) continue;
      let r = a?.get(e),
        i = Number.isFinite(o[e]) ? o[e] : r?.default ?? 0;
      o[e] = en(i + t, r);
    }
    return Object.keys(o).length ? o : void 0;
  }
  function eo(e) {
    return e ? Object.entries(e).filter(([, e]) => Number.isFinite(e)).sort(([e], [t]) => e.localeCompare(t)).map(([e, t]) => `${e}=${t}`).join(",") : "";
  }
  function es(e) {
    return Object.entries(e ?? {}).filter(([e, t]) => 4 === e.length && Number.isFinite(t)).sort(([e], [t]) => e.localeCompare(t)).map(([e, t]) => `"${e}" ${t}`).join(", ");
  }
  function el(e, t) {
    let r = A(e),
      i = {};
    for (let [e, n] of Object.entries(t)) Number.isFinite(n) && ei(r, e) && (i[e] = function (e, t) {
      if (!Number.isFinite(e)) return e;
      if (!t) return Math.round(100 * e) / 100;
      let r = t.max - t.min;
      if (!(r > 0)) return t.min;
      let i = r / 200,
        n = en(e, t);
      return Math.round(1e4 * (t.min + Math.round((n - t.min) / i) * i)) / 1e4;
    }(n, r?.byTag.get(e)));
    return i;
  }
  function eu(e, t, r) {
    let i = 0;
    for (let n of new Set([...Object.keys(t), ...Object.keys(r)])) {
      let a = S(e, n),
        o = a ? Math.max(1e-6, a.max - a.min) : 1e3;
      i = Math.max(i, Math.abs((Number.isFinite(t[n]) ? t[n] : a?.default ?? 0) - (Number.isFinite(r[n]) ? r[n] : a?.default ?? 0)) / o);
    }
    return i;
  }
  x++, e.s(["FONT_DATA_PRIORITY", 0, T, "INTER_VARIABLE_AXES", 0, er, "cachedFontData", 0, ee, "discoverVariableFamilies", 0, function () {
    if (K) return K;
    let e = (async () => {
      let e = L();
      if (!e) return J();
      try {
        let t = (await j(e)).filter(e => {
            var t;
            let r;
            return t = e.path, r = W(t).replace(/\.[^.]+$/, ""), /\[[^\]]*\]/.test(r) || /variablefont|[-_ ]vf$|[-_ ]variable\b/i.test(r);
          }).slice(0, 24),
          r = new Set();
        for (let i of t) {
          let t = await z(e, i.path);
          if (!t) continue;
          let n = u(t);
          if (!n.axes.length) continue;
          let a = i.path;
          if (Z(n, () => z(e, a), T.variableFile), n.continuous) for (let e of n.familyNames) r.add(e);
        }
        return [...r].sort();
      } catch {
        return [];
      }
    })();
    return K = e, e.then(t => {
      0 === t.length && K === e && (K = null);
    }), e;
  }, "familyKnowledgeGeneration", 0, y, "fontDataFor", 0, H, "fontDataProbed", 0, et, "fontKnowledgeGeneration", 0, function () {
    return c;
  }, "isFontContinuous", 0, O, "knownFontAxes", 0, _, "knownFontAxis", 0, S, "knownFontAxisLookup", 0, A, "knownVariableFamilies", 0, function () {
    return [...q].sort();
  }, "noteFontAxes", 0, w, "noteFontContinuity", 0, C, "noteFontRenderChanged", 0, b, "noteTypographicFamilies", 0, Z, "onFontKnowledgeChanged", 0, function (e) {
    return p.add(e), () => p.delete(e);
  }, "probeFontFamily", 0, Q, "rankFontFiles", 0, X, "registerFontData", 0, I, "variableFamilyFor", 0, function (e) {
    return Y.get(e);
  }], 86772), e.s(["axisDeltaLive", 0, function (e) {
    if (!e) return !1;
    for (let t of Object.values(e)) if (Number.isFinite(t) && 0 !== t) return !0;
    return !1;
  }, "axisDistance", 0, eu, "clampFontAxes", 0, function (e, t) {
    if (!e) return;
    let r = {};
    for (let i of t) {
      let t = e[i.tag];
      if (!Number.isFinite(t)) continue;
      let n = en(t, i);
      Math.abs(n - i.default) > 1e-6 && (r[i.tag] = n);
    }
    return Object.keys(r).length ? r : void 0;
  }, "composeAxisValues", 0, ea, "fontAxisKey", 0, eo, "fontVariationSettings", 0, es, "quantizeAxisValues", 0, el], 95416);
  let ef = new Map(),
    eh = new Map(),
    ec = new Set(),
    ed = 0,
    ep = 0,
    em = 0,
    ey = () => "u" > typeof document && "u" > typeof FontFace && "fonts" in document;
  function eg() {
    if (!(ed >= 8) && 0 !== ec.size) for (let e of [...ec].map(e => ef.get(e)).filter(e => !!e).sort((e, t) => t.used - e.used)) {
      if (ed >= 8) break;
      ec.delete(e.key), ed++, eb(e).finally(() => {
        ed--, eg();
      });
    }
  }
  async function eb(e) {
    var t;
    let {
        family: r,
        key: i
      } = e,
      n = ee(r) ?? (await H(r).catch(() => null));
    if (ef.get(i) !== e) return;
    if (!n && et(r) && C(r, !1), t = O(r), null === n || !0 !== t) {
      e.state = "failed", e.revision = y(r);
      return;
    }
    let a = null;
    try {
      let t = {
          weight: "1 1000",
          stretch: "1% 1000%",
          style: "normal",
          variationSettings: e.settings
        },
        o = `animoia-vf-${function (e) {
          let t = 0x811c9dc5;
          for (let r = 0; r < e.length; r++) t ^= e.charCodeAt(r), t = Math.imul(t, 0x1000193);
          return (t >>> 0).toString(36);
        }(i)}-${++em}`,
        s = new FontFace(o, n, t);
      if (document.fonts.add(s), a = s, await s.load(), ef.get(i) !== e) {
        try {
          document.fonts.delete(s);
        } catch {}
        return;
      }
      e.face = s, e.alias = o, e.state = "ready", e.revision = y(r), b(r);
    } catch {
      if (a) try {
        document.fonts.delete(a);
      } catch {}
      e.state = "failed", e.revision = y(r);
    }
  }
  function ev(e, t) {
    if (!t || !ey() || et(e) && !0 !== O(e)) return {
      family: e,
      exact: !1
    };
    let r = el(e, t),
      i = es(r);
    if (!i) return {
      family: e,
      exact: !1
    };
    let n = function (e, t, r) {
      let i = JSON.stringify([e, eo(t)]),
        n = ef.get(i);
      if (n) return n.used = ++ep, "failed" === n.state && n.revision < y(e) && (n.state = "pending", ec.add(i), eg()), n;
      n = {
        key: i,
        family: e,
        values: t,
        settings: r,
        alias: null,
        face: null,
        state: "pending",
        revision: y(e),
        used: ++ep
      }, ef.set(i, n);
      let a = eh.get(e);
      return a || eh.set(e, a = new Set()), a.add(i), !function () {
        if (ef.size <= 256) return;
        let e = [...ef.values()].sort((e, t) => e.used - t.used),
          t = ep - 128,
          r = ef.size - 256;
        for (let i of e) {
          if (r <= 0 || i.used > t) break;
          !function (e) {
            ef.delete(e.key), ec.delete(e.key);
            let t = eh.get(e.family);
            if (t && (t.delete(e.key), 0 === t.size && eh.delete(e.family)), e.face) try {
              document.fonts.delete(e.face);
            } catch {}
          }(i), r--;
        }
      }(), ec.add(i), eg(), n;
    }(e, r, i);
    if ("ready" === n.state && n.alias) return {
      family: n.alias,
      exact: !0
    };
    let a = function (e, t) {
      let r = eh.get(e);
      if (!r) return null;
      let i = null,
        n = 1 / 0;
      for (let a of r) {
        let r = ef.get(a);
        if (!r || "ready" !== r.state || !r.alias) continue;
        let o = eu(e, t, r.values);
        o < n && (i = r, n = o);
      }
      return i;
    }(e, r);
    return a?.alias ? (a.used = ++ep, {
      family: a.alias,
      exact: !1
    }) : {
      family: e,
      exact: !1
    };
  }
  let ex = new Set();
  e.s(["fontInstanceStats", 0, function () {
    let e = 0,
      t = 0,
      r = 0;
    for (let i of ef.values()) "ready" === i.state ? e++ : "pending" === i.state ? t++ : r++;
    return {
      total: ef.size,
      ready: e,
      pending: t,
      failed: r,
      queued: ec.size,
      inFlight: ed
    };
  }, "prewarmFontFamily", 0, function (e, t) {
    ey() && !0 === O(e) && ev(e, t ?? function (e) {
      let t = _(e);
      if (!t?.length) return;
      let r = t.find(e => "wght" === e.tag);
      if (r) return ea(e, void 0, r.default);
      let i = {};
      for (let e of t) i[e.tag] = e.default;
      return i;
    }(e));
  }, "registerCssFamily", 0, function (e) {
    !e || !ey() || ex.has(e) || ex.size >= 24 || !0 === O(e) && (ex.add(e), (async () => {
      let t = ee(e) ?? (await H(e).catch(() => null));
      if (!t) return ex.delete(e);
      try {
        let r = new FontFace(e, t, {
          weight: "1 1000",
          stretch: "1% 1000%",
          style: "normal"
        });
        document.fonts.add(r), await r.load(), b(e);
      } catch {
        ex.delete(e);
      }
    })());
  }, "variableFontFamily", 0, function (e, t) {
    return ev(e, t).family;
  }], 26672), e.s([], 19480);
  var ew = e.i(10468),
    e_ = e.i(85727);
  let eS = new Set(["text-typewriter", "text-decode", "text-transform-letter", "text-transform-word", "text-random-letter", "text-random-word", "text-tracking", "text-path"]);
  function eM(e) {
    let t = 43758.5453123 * Math.sin(127.1 * e + 311.7);
    return t - Math.floor(t);
  }
  function eE(e, t) {
    let r = [];
    for (let n of (0, i.familiesInUse)(e.fontFamily, e.styleRuns)) {
      let e = {},
        i = 0;
      for (let r of (0, ew.axisTagsFor)(t, n)) {
        let a = S(n, r),
          o = a ? Math.max(1, a.max - a.min) : 800,
          s = eT(t[(0, ew.axisParamId)(n, r)], 0),
          l = a ? Math.max(-o, Math.min(o, s)) : s;
        0 !== l && (e[r] = l, i = Math.max(i, Math.min(1, Math.abs(l) / o)));
      }
      Object.keys(e).length && r.push({
        family: n,
        amounts: e,
        normalized: i
      });
    }
    return r;
  }
  let eA = ["!<>-_\\/[]{}=+*^?#$%&@~", "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789", "01", "0123456789ABCDEF"];
  function eT(e, t) {
    return "number" == typeof e && Number.isFinite(e) ? e : t;
  }
  function ek(e, t = {
    r: 1,
    g: 1,
    b: 1,
    a: 1
  }) {
    return e && "object" == typeof e ? {
      r: eT(e.r, t.r),
      g: eT(e.g, t.g),
      b: eT(e.b, t.b),
      a: eT(e.a, t.a)
    } : t;
  }
  function eP(e, t = {
    x: 0,
    y: 0
  }) {
    return e && "object" == typeof e ? {
      x: eT(e.x, t.x),
      y: eT(e.y, t.y)
    } : t;
  }
  function eR(e, t, r, i) {
    e.charAlphas || (e.charAlphas = Array(i).fill(1)), e.charAlphas[t] = (e.charAlphas[t] ?? 1) * r;
  }
  function eF(e, t, r, i) {
    e.charTransforms || (e.charTransforms = Array(i).fill(null));
    let n = e.charTransforms[t];
    e.charTransforms[t] = n ? function (e, t) {
      let r, i;
      if (e.axisDelta || t.axisDelta) for (let [i, n] of (r = {
        ...(e.axisDelta ?? {})
      }, Object.entries(t.axisDelta ?? {}))) r[i] = (r[i] ?? 0) + n;
      let n = Math.min(1, Math.max(0, e.fillMix ?? 0)),
        a = Math.min(1, Math.max(0, t.fillMix ?? 0)),
        o = 1 - (1 - n) * (1 - a);
      if (o > 1e-6) {
        let r = n * (1 - a) / o,
          s = a / o,
          l = e.fill ?? t.fill ?? {
            r: 0,
            g: 0,
            b: 0,
            a: 1
          },
          u = t.fill ?? l;
        i = {
          r: l.r * r + u.r * s,
          g: l.g * r + u.g * s,
          b: l.b * r + u.b * s,
          a: l.a * r + u.a * s
        };
      }
      return {
        tx: e.tx + t.tx,
        ty: e.ty + t.ty,
        sx: e.sx * t.sx,
        sy: e.sy * t.sy,
        rot: e.rot + t.rot,
        blur: e.blur + t.blur,
        axisDelta: r,
        fill: i,
        fillMix: o > 1e-6 ? o : void 0,
        unit: e.unit === t.unit ? e.unit : void 0
      };
    }(n, r) : r;
  }
  function eO(e, t, r) {
    if (t <= 0 && r <= 0) return;
    let i = e.charXformBleed;
    e.charXformBleed = {
      x: (i?.x ?? 0) + Math.max(0, t),
      y: (i?.y ?? 0) + Math.max(0, r)
    };
  }
  function eC(e, t) {
    t <= 0 || (e.charAxisSpread = Math.min(.5, (e.charAxisSpread ?? 0) + .5 * t));
  }
  function eI(e) {
    return " " === e || "\n" === e;
  }
  let eB = new Map();
  function eD(e) {
    let r = eB.get(e);
    if (r) return r;
    let i = [],
      n = function () {
        if (void 0 !== t) return t;
        try {
          t = new Intl.Segmenter(void 0, {
            granularity: "grapheme"
          });
        } catch {
          t = null;
        }
        return t;
      }();
    if (n) for (let {
      segment: t,
      index: r
    } of n.segment(e)) {
      if (eI(t[0])) continue;
      let e = [];
      for (let i = 0; i < t.length; i++) e.push(r + i);
      e.length > 0 && i.push(e);
    } else for (let t = 0; t < e.length; t++) eI(e[t]) || i.push([t]);
    if (eB.size >= 64) {
      let e = eB.keys().next().value;
      void 0 !== e && eB.delete(e);
    }
    return eB.set(e, i), i;
  }
  function eU(e) {
    let t = e.length,
      r = Array(t).fill(-1),
      i = 0;
    for (let n = 0; n < t; n++) eI(e[n]) || ((0 === n || eI(e[n - 1])) && i++, r[n] = i - 1);
    return {
      wordOf: r,
      total: i
    };
  }
  e.s(["applyTextAnimators", 0, function (e, t, n, a, o) {
    for (let a of t) {
      if (!eS.has(a.effectId)) continue;
      let t = a.params;
      switch (a.effectId) {
        case "text-path":
          {
            let r = "string" == typeof t.pathLayer ? t.pathLayer : "";
            if (!r || !o) break;
            let i = o(r, eT(t.pathOffset, 0));
            if (!i || i.vertices.length < 2) break;
            e.textPath = {
              path: i,
              offset: eT(t.offset, 0) / 100,
              flip: eT(t.flip, 0) > .5,
              orient: eT(t.orient, 1) > .5
            }, eO(e, 1.5 * e.fontSize, 1.5 * e.fontSize);
            break;
          }
        case "text-tracking":
          {
            let r = eT(t.amount, 0) / 100;
            if (0 === r) break;
            e.trackingBoost = (e.trackingBoost ?? 0) + r;
            break;
          }
        case "text-typewriter":
          {
            e.trackingReferenceContent ??= e.content;
            let r = e.content.length,
              i = eT(t.completion, 100) / 100,
              a = Math.min(r, Math.round(i * r));
            e.content = e.content.slice(0, a);
            let o = Math.round(eT(t.cursor, 1));
            if (o > 0 && (e.cursorGap = eT(t.cursorGap, 0) / 100, e.cursorWidth = Math.max(0, eT(t.cursorWidth, 8) / 100), i < 1)) {
              let r = Math.floor(n * eT(t.blinkRate, 2) * 2) % 2 == 0;
              (2 === o || r) && (e.cursorIndex = a);
            }
            break;
          }
        case "text-decode":
          {
            let r = e.content,
              i = r.length,
              a = eT(t.completion, 100) / 100,
              o = Math.max(0, Math.round(eT(t.offset, 6))),
              s = eA[Math.round(eT(t.charset, 0))] ?? eA[0],
              l = eT(t.rate, 15),
              u = a * (i + o),
              f = l > 0 ? Math.floor(n * l) : 0,
              h = "";
            for (let e = 0; e < i; e++) {
              let t = r[e];
              if (e >= u) break;
              e <= u - o || "\n" === t || " " === t ? h += t : h += s[Math.floor(eM(13.7 * e + 911.3 * f) * s.length)] ?? t;
            }
            e.content = h;
            break;
          }
        case "text-random-letter":
        case "text-random-word":
          {
            let r = "text-random-word" === a.effectId,
              n = e.content.length,
              o = eP(t.position),
              s = eT(t.uniformScale, 1) > .5,
              l = eP(t.scale, {
                x: 0,
                y: 0
              }),
              u = eT(t.rotation, 0),
              f = Math.min(100, Math.max(0, eT(t.opacity, 0))) / 100,
              h = Math.max(0, eT(t.blur, 0)),
              c = eT(t.colorize, 0) > .5,
              d = c ? ek(t.color) : null,
              p = Math.round(eT(t.seed, 0)),
              m = eE(e, t),
              y = new Map(m.map(e => [e.family, e])),
              g = eT(t.evolution, 0) / 360 * 1,
              b = Math.round(eT(t.mode, 0)),
              v = 1 === b,
              x = 2 === b,
              w = 3 === b,
              _ = x || w,
              S = !_ && eT(t.bidirectional, 0) > .5,
              M = Math.max(1, eT(t.waveWidth, r ? 3 : 6)),
              E = r ? eU(e.content) : null,
              A = r ? null : eD(e.content),
              T = E ? E.total : A?.length ?? 0,
              k = Math.min(1, Math.max(0, eT(t.progress, 50) / 100)),
              P = -.5 - M / 4,
              R = (P + (T - .5 + M / 4 - P) * k) / M,
              F = Math.min(1, Math.max(0, eT(t.pulseSmoothness, 100) / 100)),
              O = (e, t) => x ? 1 : w ? function (e, t = 1) {
                if (e <= -.25 || e >= .25) return 0;
                let r = Math.cos(2 * Math.PI * e);
                return 1 === t ? r : Math.pow(r, t);
              }(e / M - R, F) : v ? Math.sin(2 * Math.PI * (e / M - g)) : function (e, t) {
                var r;
                let i, n, a;
                return Math.max(-1, Math.min(1, (a = 1 / (1 + .3275911 * (n = Math.abs(r = (0, e_.wiggleNoise)(t + eM(7919.13 * e + .5), (i = Math.imul((i = Math.imul((i = 0 | Math.round(1e3 * e)) ^ i >>> 15, 0x85ebca77)) ^ i >>> 13, 0xc2b2ae3d)) ^ i >>> 16) / (.2304 * Math.SQRT2)))), (r < 0 ? -1 : 1) * (1 - ((((1.061405429 * a - 1.453152027) * a + 1.421413741) * a - .284496736) * a + .254829592) * a * Math.exp(-n * n)))));
              }((e + 104729 * p) * 8 + t, g),
              C = (e, t) => _ ? O(e, t) : (O(e, t) + 1) / 2,
              I = (e, t) => _ || S ? O(e, t) : C(e, t),
              B = e.fontSize,
              D = Math.max(0, Math.max(l.x, s ? l.x : l.y) / 100) * B * 1.2,
              U = 0 !== u ? .8 * B : 0,
              L = 3 * h,
              N = m.reduce((e, t) => Math.max(e, t.normalized), 0),
              z = N * B * .25;
            eO(e, Math.abs(o.x) + D + U + L + z, Math.abs(o.y) + D + U + L + z), eC(e, N);
            let j = new Map(),
              G = (t, a, p = !1) => {
                if (f > 0) {
                  let r = I(a, 6);
                  eR(e, t, Math.min(1, Math.max(0, S ? 1 + r * f : 1 - r * f)), n);
                }
                let m = j.get(a);
                if (!m) {
                  let n,
                    f = I(a, 1) * o.x,
                    g = I(a, 2) * o.y,
                    b = I(a, 3),
                    v = s ? b : I(a, 4),
                    x = Math.max(0, 1 + b * l.x / 100),
                    w = Math.max(0, 1 + v * (s ? l.x : l.y) / 100),
                    _ = I(a, 5) * u,
                    S = C(a, 7) * h,
                    M = c ? C(a, .01) : 0,
                    E = y.get((0, i.familyAt)(e.fontFamily, e.styleRuns, t));
                  if (E) for (let [e, t] of Object.entries(E.amounts)) {
                    let r = I(a, function (e) {
                      let t = 0x811c9dc5;
                      for (let r = 0; r < e.length; r++) t ^= e.charCodeAt(r), t = Math.imul(t, 0x1000193);
                      return .02 + (t >>> 0) % 961 / 1e3;
                    }(e)) * t;
                    0 !== r && (n || (n = {}), n[e] = r);
                  }
                  if (0 === f && 0 === g && 1 === x && 1 === w && 0 === _ && 0 === S && !n && M <= 0) return;
                  m = {
                    tx: f,
                    ty: g,
                    sx: x,
                    sy: w,
                    rot: _,
                    blur: S,
                    axisDelta: n,
                    fill: d ?? void 0,
                    fillMix: M > 0 ? M : void 0,
                    unit: r || p ? a : void 0
                  }, j.set(a, m);
                }
                eF(e, t, m, n);
              };
            if (E) {
              let {
                wordOf: e,
                total: t
              } = E;
              if (t > 0) for (let t = 0; t < n; t++) e[t] >= 0 && G(t, e[t]);
            } else if (A) for (let e = 0; e < A.length; e++) {
              let t = A[e];
              for (let r of t) G(r, e, t.length > 1);
            }
            break;
          }
        case "text-transform-letter":
        case "text-transform-word":
          {
            let n = "text-transform-word" === a.effectId,
              o = e.content.length,
              s = eP(t.position),
              l = eT(t.uniformScale, 1) > .5,
              u = eP(t.scale, {
                x: 100,
                y: 100
              }),
              f = u.x / 100,
              h = (l ? u.x : u.y) / 100,
              c = eT(t.rotation, 0),
              d = eT(t.opacity, 0) / 100,
              p = Math.max(0, eT(t.blur, 0)),
              m = eT(t.colorize, 0) > .5,
              y = m ? ek(t.color) : null,
              g = eE(e, t),
              b = new Map(g.map(e => [e.family, e])),
              v = Math.round(eT(t.easing, r.TEXT_EASING_DEFAULT)),
              x = Math.min(1, Math.max(0, eT(t.easingAmount, 100) / 100)),
              w = e.fontSize,
              _ = Math.max(0, Math.max(f, h) - 1) * w * 1.2,
              S = 0 !== c ? .8 * w : 0,
              M = 3 * p,
              E = 1 + (0, r.easingOvershoot)(v, x),
              A = g.reduce((e, t) => Math.max(e, t.normalized), 0),
              T = A * w * .25;
            eO(e, (Math.abs(s.x) + _ + S) * E + M + T, (Math.abs(s.y) + _ + S) * E + M + T), eC(e, A);
            let k = new Map(),
              P = (t, a, l, u = !1) => {
                if (a >= 1) return;
                let g = (0, r.applyTextEasing)(v, a, x),
                  w = 1 - g;
                d < 1 && eR(e, t, Math.min(1, Math.max(0, d + (1 - d) * g)), o);
                let _ = k.get(l);
                if (!_) {
                  let r,
                    a = s.x * w,
                    o = s.y * w,
                    d = 1 + (f - 1) * w,
                    g = 1 + (h - 1) * w,
                    v = c * w,
                    x = Math.max(0, p * w),
                    S = b.get((0, i.familyAt)(e.fontFamily, e.styleRuns, t));
                  if (S) for (let [e, t] of Object.entries(S.amounts)) {
                    let i = t * w;
                    0 !== i && (r || (r = {}), r[e] = i);
                  }
                  let M = m ? w : 0;
                  if (0 === a && 0 === o && 1 === d && 1 === g && 0 === v && 0 === x && !r && M <= 0) return;
                  _ = {
                    tx: a,
                    ty: o,
                    sx: d,
                    sy: g,
                    rot: v,
                    blur: x,
                    axisDelta: r,
                    fill: y ?? void 0,
                    fillMix: M > 0 ? M : void 0,
                    unit: n || u ? l : void 0
                  }, k.set(l, _);
                }
                eF(e, t, _, o);
              },
              R = eT(t.completion, 100),
              F = eT(t.softness, 30),
              O = 1 === Math.round(eT(t.order, 0)),
              C = Math.round(eT(t.seed, 0));
            n ? function (e, t, r, i, n, a) {
              let o = e.length,
                s = t / 100,
                l = Math.max(r / 100, 1e-4),
                {
                  wordOf: u,
                  total: f
                } = eU(e);
              if (f <= 0) return;
              let h = Array(f);
              for (let e = 0; e < f; e++) {
                let t = i ? eM(31.7 * e + 977.1 * n) : 1 === f ? 0 : e / (f - 1);
                h[e] = Math.min(1, Math.max(0, (s * (1 + l) - t) / l));
              }
              for (let e = 0; e < o; e++) {
                let t = u[e];
                t < 0 || a(e, h[t], t);
              }
            }(e.content, R, F, O, C, P) : function (e, t, r, i, n, a) {
              let o = t / 100,
                s = Math.max(r / 100, 1e-4),
                l = eD(e),
                u = l.length;
              if (!(u <= 0)) for (let e = 0; e < u; e++) {
                let t = l[e],
                  r = Math.min(1, Math.max(0, (o * (1 + s) - (i ? eM(31.7 * t[0] + 977.1 * n) : 1 === u ? 0 : e / (u - 1))) / s)),
                  f = t.length > 1;
                for (let i of t) a(i, r, e, f);
              }
            }(e.content, R, F, O, C, (e, t, r, i) => P(e, t, r, i));
          }
      }
    }
  }], 74455);
}
