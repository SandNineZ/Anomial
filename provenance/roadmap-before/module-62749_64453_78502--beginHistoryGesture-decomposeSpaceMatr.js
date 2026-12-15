// Recovered factory; IDs 62749, 64453, 78502, 47206, 12658, 22283, 61320, 8719, 71468, 82052, 46702, 18143, 4601, 31505, 94948, 14139, 85727, 93930, 71174, 22270, 17946, 66047, 66618, 37226, 42889, 8439, 62772, 74699, 78898, 46990, 68630, 36873, 5605, 92826, 44701, 99987, 33541, 39205, 3970, 51303, 11814, 33399, 80316, 68311, 91451, 33186, 87559, 87163, 95410, 32821, 57782, 70626, 18289, 52185, 62766, 10468, 26895, 57860, 97579, 84334, 37764, 72073. Original names not inferred.
// Bundle: out/_next/static/chunks/373tl56ksg-q9.js
e => {
  "use strict";

  globalThis.AnimoiaMod ??= (() => {
    const defaults = {
      seekSelected: true,
      followDragged: false,
      emptyAnimation: true,
      timelineHeight: 28,
      autoProperties: true
    };
    const key = "animoia:workflow-mod-v1";
    let prefs = {
      ...defaults
    };
    try {
      Object.assign(prefs, JSON.parse(localStorage.getItem(key) || "{}"));
    } catch {}
    delete prefs.sameTrackSplit;
    delete prefs.lockFrameZero;
    try {
      localStorage.setItem(key, JSON.stringify(prefs));
    } catch {}
    prefs.timelineHeight = Math.max(24, Math.min(96, Number(prefs.timelineHeight) || 28));
    return {
      get: name => prefs[name] ?? defaults[name],
      set(name, value) {
        if (!(name in defaults)) return;
        if (name === "timelineHeight") value = Math.max(24, Math.min(96, Number(value) || 28));
        prefs = {
          ...prefs,
          [name]: value
        };
        try {
          localStorage.setItem(key, JSON.stringify(prefs));
          window.dispatchEvent(new Event("animoia:workflow-change"));
        } catch {}
      },
      animated: prop => !!prop && (prop.animationEnabled ?? prop.keyframes?.length > 0),
      syncFieldEffect(layer, patch) {
        const fx = layer.effects?.find(f => f.enabled && f.effectId.startsWith("rigid-"));
        if (!fx) return;
        const type = patch.type ?? fx.effectId.slice(6);
        if (type === "none") {
          fx.enabled = false;
          return;
        }
        if (type !== fx.effectId.slice(6)) {
          const templates = {
            wind: {
              angle: 0,
              spread: 180,
              reach: 400,
              falloff: 0,
              gust: 0,
              gustRate: 1,
              drag: 0
            },
            vortex: {
              radius: 400,
              falloff: 60,
              spin: 100,
              pull: 20,
              twist: 40
            },
            turbulence: {
              radius: 400,
              falloff: 40,
              scale: 200,
              evolution: .5,
              complexity: 2,
              tumble: 30
            },
            magnet: {
              radius: 400,
              polarity: 0,
              falloff: 0,
              core: 40,
              capture: 30
            }
          };
          if (!templates[type]) return;
          fx.effectId = "rigid-" + type;
          fx.params = Object.fromEntries(Object.entries({
            intensity: fx.params.intensity?.value ?? 50,
            ...templates[type]
          }).map(([id, value]) => [id, {
            value,
            keyframes: []
          }]));
        }
        const values = {
          ...patch,
          ...patch[type]
        };
        for (let [id, value] of Object.entries(values)) {
          if (!fx.params[id] || value == null || typeof value === "object") continue;
          if (id === "polarity") value = value === "repel" ? 1 : 0;
          if (id === "falloff" && type === "magnet") value = ["inverse", "linear", "inverseSquare"].indexOf(value);
          fx.params[id].value = value;
          fx.params[id].keyframes = [];
          fx.params[id].animationEnabled = false;
        }
      }
    };
  })();
  let t, r, a;
  e.s(["beginHistoryGesture", () => dM, "collectLayerKeyframeRefs", () => c2, "collectLayerKeyframeTimes", () => c3, "decomposeSpaceMatrix", () => c7, "defaultValueForPath", () => dm, "endHistoryGesture", () => dA, "findLayer", () => cK, "getActiveComp", () => cY, "getClipboardContent", () => df, "getCompById", () => cH, "getToolSnapTargets", () => dG, "hasRatioLock", () => dY, "isHoverPreviewActive", () => dO, "isRatioLinked", () => dq, "parentSpaceMatrixAt", () => de, "resolveProperty", () => c5, "shiftLayerInTime", () => dy, "useEditor", () => dJ, "withHistoryGesture", () => dw, "wouldCreateCycle", () => cZ, "wouldCreateMatteCycle", () => c0, "wouldCreateParentCycle", () => c1, "writeTextContent", () => c4], 62749), e.s(["ensureContextualEscape", () => k, "ensureSelectScopeTracker", () => R, "getSelectScope", () => w, "isGraphSelectScope", () => b, "registerEscapeScope", () => C, "setSelectScope", () => _], 47206), e.s(["mainPlaybackBlocked", () => h, "modalShortcutsBlocked", () => m, "useMainPlaybackBlocked", () => y, "useModalShortcutGuard", () => g], 78502), e.s(["batchAddModifier", () => cr, "batchApplyGradientPaint", () => cS, "batchDuplicateEffects", () => cp, "batchMergeGradient", () => cx, "batchPasteModifier", () => ci, "batchRemoveEffect", () => cl, "batchRemoveModifier", () => ca, "batchRenameEffect", () => cc, "batchReorderEffects", () => cf, "batchResetEffects", () => cu, "batchReverseGradient", () => cv, "batchSetGradientEndpoints", () => cb, "batchSetLayerPaint", () => cy, "batchSetLayerRefParam", () => ce, "batchSetPaintColor", () => cP, "batchSetParentSource", () => co, "batchSetPropertyValue", () => u7, "batchSetTextRangeStyle", () => cA, "batchTargetIds", () => u5, "batchTextTargetIds", () => cM, "batchToggleEffect", () => cm, "batchToggleEffectLock", () => cd, "batchToggleStopwatch", () => ct, "batchToggleTextStyle", () => cw, "batchUpdateModifier", () => cn, "batchUpdateTextLayers", () => c_, "translateColorEditorSession", () => u8], 57860);
  var i,
    n = e.i(35356);
  let o = e => {
      let t,
        r = new Set(),
        a = (e, a) => {
          let i = "function" == typeof e ? e(t) : e;
          if (!Object.is(i, t)) {
            let e = t;
            t = (null != a ? a : "object" != typeof i || null === i) ? i : Object.assign({}, t, i), r.forEach(r => r(t, e));
          }
        },
        i = () => t,
        n = {
          setState: a,
          getState: i,
          getInitialState: () => o,
          subscribe: e => (r.add(e), () => r.delete(e))
        },
        o = t = e(a, i, n);
      return n;
    },
    l = e => {
      let t = e ? o(e) : o,
        r = e => function (e, t = e => e) {
          let r = n.default.useSyncExternalStore(e.subscribe, n.default.useCallback(() => t(e.getState()), [e, t]), n.default.useCallback(() => t(e.getInitialState()), [e, t]));
          return n.default.useDebugValue(r), r;
        }(t, e);
      return Object.assign(r, t), r;
    },
    s = e => e ? l(e) : l;
  e.s(["create", 0, s], 64453);
  let p = 0,
    u = 0,
    c = new Set();
  function d() {
    for (let e of c) e();
  }
  function f(e) {
    return c.add(e), () => {
      c.delete(e);
    };
  }
  function m() {
    return p > 0;
  }
  function h() {
    return u > 0;
  }
  function y() {
    return (0, n.useSyncExternalStore)(f, h, () => !1);
  }
  function g(e = !0, {
    ownsPlayback: t = !1
  } = {}) {
    (0, n.useEffect)(() => {
      if (!e) return;
      p++, !t && u++, d();
      let r = dJ.getState();
      return r.isPlaying && r.setPlaying(!1), () => {
        p--, !t && u--, d();
      };
    }, [e, t]);
  }
  let x = "layers",
    v = "timeline";
  function b() {
    return "keyframes" === x && "graph" === v;
  }
  let S = !1,
    P = !1,
    M = !1,
    A = new Map();
  function w() {
    return x;
  }
  function _(e, t = "timeline") {
    x = e, v = t, M = !1;
  }
  function C(e, t) {
    return A.set(e, t), () => {
      A.get(e) === t && A.delete(e);
    };
  }
  function k() {
    P || (P = !0, window.addEventListener("keydown", e => {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && "a" === e.key.toLowerCase()) {
        e.preventDefault(), e.stopImmediatePropagation(), (e.target instanceof EventTarget ? e.target : window).dispatchEvent(new KeyboardEvent("keydown", {
          key: "Escape",
          code: "Escape",
          bubbles: !0,
          cancelable: !0,
          composed: !0
        }));
        return;
      }
      if ("Escape" !== e.key || e.defaultPrevented || m() && "tracking" !== x) return;
      let t = dJ.getState();
      if (t.propPickTarget) {
        t.cancelPropPick(), e.preventDefault(), e.stopPropagation();
        return;
      }
      let r = e.target;
      if (r?.matches?.("input, textarea, select") || r?.isContentEditable || t.penDrawing) return;
      let a = A.get("layers"),
        i = A.get(x);
      if (M) {
        M = !1, a?.hasSelection() && (a.clearSelection(), e.preventDefault(), e.stopPropagation());
        return;
      }
      if (i?.hasSelection()) {
        i.clearSelection(), M = "layers" !== x, e.preventDefault(), e.stopPropagation();
        return;
      }
      "layers" !== x && a?.hasSelection() && (a.clearSelection(), e.preventDefault(), e.stopPropagation());
    }, {
      capture: !0
    }));
  }
  function R() {
    S || (S = !0, window.addEventListener("pointerdown", e => {
      if (e.target?.closest?.("[data-scope-neutral]")) return;
      let t = e.target?.closest?.("[data-select-scope]"),
        r = t?.getAttribute("data-select-scope");
      ("layers" === r || "keyframes" === r || "effects" === r || "files" === r || "puppet" === r || "points" === r || "mesh" === r || "tracking" === r) && _(r, t?.closest("[data-graph-editor]") ? "graph" : "timeline");
    }, {
      capture: !0
    }));
  }
  function I(e, t) {
    return e.layerId === t.layerId && e.path === t.path;
  }
  let T = null;
  function L(e) {
    return Array.from(e.querySelectorAll("[data-property-row][data-prop-selectable]"));
  }
  function E(e) {
    return JSON.stringify([e.layerId, e.path, e.kfId]);
  }
  function O(e) {
    return "number" == typeof e && Number.isFinite(e) && e > 0;
  }
  function U(e) {
    return Math.min(1e-5, .25 * e);
  }
  function z(e, t) {
    return O(t) && Number.isFinite(e) ? Math.max(0, Math.floor((e + U(1 / t)) * t)) : 0;
  }
  function N(e) {
    let t = e?.sequence?.fps ?? e?.fps;
    return O(t) ? t : void 0;
  }
  async function B(t) {
    let {
        Input: r,
        UrlSource: a,
        ALL_FORMATS: i
      } = await e.A(16576),
      n = new r({
        source: new a(t),
        formats: i
      });
    try {
      let e = await n.getPrimaryVideoTrack();
      if (!e) throw Error("No video track found");
      let {
        averagePacketRate: t
      } = await e.computePacketStats(240);
      if (!O(t)) throw Error("Unable to determine source frame rate");
      return t;
    } finally {
      n.dispose();
    }
  }
  function F(e, t) {
    if (!O(t)) throw Error("Invalid source frame rate");
    if (!O(e.fps)) throw Error("Invalid tracking frame rate");
    if (e.fps !== t) {
      let r = t / e.fps;
      for (let t of e.trackers) {
        let e = {},
          a = Object.keys(t.samples).map(Number).sort((e, t) => e - t);
        for (let i = 1; i < a.length; i++) {
          let n = a[i - 1],
            o = a[i],
            l = t.samples[n],
            s = t.samples[o];
          if (o === n + 1 && l.ok && s.ok) for (let t = Math.ceil(n * r); t <= Math.floor(o * r); t++) {
            let a = (t / r - n) / (o - n);
            e[t] = {
              x: l.x + (s.x - l.x) * a,
              y: l.y + (s.y - l.y) * a,
              ok: !0,
              c: Math.min(l.c, s.c)
            };
          }
        }
        let i = new Map();
        for (let n of a) {
          let a = Math.round(n * r),
            o = t.samples[n],
            l = i.get(a);
          if (void 0 !== l) {
            let e = t.samples[l];
            if (e.m && !o.m || !!e.m == !!o.m && Math.abs(l * r - a) <= Math.abs(n * r - a)) continue;
          }
          e[a] = {
            ...o
          }, i.set(a, n);
        }
        t.samples = e;
      }
      e.stabilize && (e.stabilize.referenceFrame *= r), e.fps = t;
    }
    e.timebase = "source";
  }
  e.s(["getPropertyRowAnchor", 0, function () {
    return T;
  }, "keyframeRefKey", 0, E, "mergeKeyframeRefs", 0, function (e, t) {
    let r = new Set(e.map(E)),
      a = [...e];
    for (let e of t) {
      let t = E(e);
      r.has(t) || (r.add(t), a.push(e));
    }
    return a;
  }, "mergePropertyRefs", 0, function (e, t) {
    let r = [...e];
    for (let e of t) r.some(t => I(t, e)) || r.push(e);
    return r;
  }, "propertyRowKey", 0, function (e, t) {
    return `${e}\u0000${t}`;
  }, "propertyRowRange", 0, function (e, t, r) {
    let a = L(e),
      i = a.findIndex(e => e.dataset.propKey === t),
      n = a.findIndex(e => e.dataset.propKey === r);
    if (i < 0 || n < 0) return null;
    let [o, l] = i < n ? [i, n] : [n, i];
    return a.slice(o, l + 1);
  }, "propertyRowsSelection", 0, function (e) {
    let t = [],
      r = [];
    for (let a of e) {
      let e = function (e) {
        let t = [];
        return e.querySelectorAll("[data-kf-id]").forEach(e => {
          t.push({
            layerId: e.dataset.kfLayer,
            path: e.dataset.kfPath,
            kfId: e.dataset.kfId
          });
        }), t;
      }(a);
      e.length > 0 ? t.push(...e) : a.dataset.propKey && r.push(function (e) {
        let t = e.indexOf("\0");
        return {
          layerId: e.slice(0, t),
          path: e.slice(t + 1)
        };
      }(a.dataset.propKey));
    }
    return {
      keyframes: t,
      rows: r
    };
  }, "samePropertyRef", 0, I, "selectablePropertyRows", 0, L, "setPropertyRowAnchor", 0, function (e) {
    T = e;
  }], 12658), e.s(["probeSourceFrameRate", 0, B, "sourceFrameBoundaryTolerance", 0, U, "sourceFrameIndex", 0, z, "sourceFrameRate", 0, N, "validFrameRate", 0, O], 22283);
  var D = Symbol.for("immer-nothing"),
    j = Symbol.for("immer-draftable"),
    X = Symbol.for("immer-state");
  function W(e) {
    throw Error(`[Immer] minified error nr: ${e}. Full error at: https://bit.ly/3cXEKWf`);
  }
  var Y = Object,
    H = Y.getPrototypeOf,
    q = "constructor",
    G = "prototype",
    $ = "configurable",
    J = "enumerable",
    V = "writable",
    Z = "value",
    K = e => !!e && !!e[X];
  function Q(e) {
    return !!e && (er(e) || es(e) || !!e[j] || !!e[q]?.[j] || ep(e) || eu(e));
  }
  var ee = Y[G][q].toString(),
    et = new WeakMap();
  function er(e) {
    if (!e || !ec(e)) return !1;
    let t = H(e);
    if (null === t || t === Y[G]) return !0;
    let r = Y.hasOwnProperty.call(t, q) && t[q];
    if (r === Object) return !0;
    if (!ed(r)) return !1;
    let a = et.get(r);
    return void 0 === a && (a = Function.toString.call(r), et.set(r, a)), a === ee;
  }
  function ea(e, t, r = !0) {
    0 === ei(e) ? (r ? Reflect.ownKeys(e) : Y.keys(e)).forEach(r => {
      t(r, e[r], e);
    }) : e.forEach((r, a) => t(a, r, e));
  }
  function ei(e) {
    let t = e[X];
    return t ? t.type_ : es(e) ? 1 : ep(e) ? 2 : 3 * !!eu(e);
  }
  var en = (e, t, r = ei(e)) => 2 === r ? e.has(t) : Y[G].hasOwnProperty.call(e, t),
    eo = (e, t, r = ei(e)) => 2 === r ? e.get(t) : e[t],
    el = (e, t, r, a = ei(e)) => {
      2 === a ? e.set(t, r) : 3 === a ? e.add(r) : e[t] = r;
    },
    es = Array.isArray,
    ep = e => e instanceof Map,
    eu = e => e instanceof Set,
    ec = e => "object" == typeof e,
    ed = e => "function" == typeof e,
    ef = e => e.modified_ ? e.copy_ : e.base_;
  function em(e, t) {
    if (ep(e)) return new Map(e);
    if (eu(e)) return new Set(e);
    if (es(e)) return Array[G].slice.call(e);
    let r = er(e);
    if (!0 !== t && ("class_only" !== t || r)) {
      let t = H(e);
      if (null !== t && r) return {
        ...e
      };
      let a = Y.create(t);
      return Y.assign(a, e);
    }
    {
      let t = Y.getOwnPropertyDescriptors(e);
      delete t[X];
      let r = Reflect.ownKeys(t);
      for (let a = 0; a < r.length; a++) {
        let i = r[a],
          n = t[i];
        !1 === n[V] && (n[V] = !0, n[$] = !0), (n.get || n.set) && (t[i] = {
          [$]: !0,
          [V]: !0,
          [J]: n[J],
          [Z]: e[i]
        });
      }
      return Y.create(H(e), t);
    }
  }
  function eh(e, t = !1) {
    return eg(e) || K(e) || !Q(e) || (ei(e) > 1 && Y.defineProperties(e, {
      set: ey,
      add: ey,
      clear: ey,
      delete: ey
    }), Y.freeze(e), t && ea(e, (e, t) => {
      eh(t, !0);
    }, !1)), e;
  }
  var ey = {
    [Z]: function () {
      W(2);
    }
  };
  function eg(e) {
    return !(null !== e && ec(e)) || Y.isFrozen(e);
  }
  var ex = "MapSet",
    ev = "Patches",
    eb = "ArrayMethods",
    eS = {};
  function eP(e) {
    let t = eS[e];
    return t || W(0), t;
  }
  var eM = e => !!eS[e];
  function eA(e, t) {
    t && (e.patchPlugin_ = eP(ev), e.patches_ = [], e.inversePatches_ = [], e.patchListener_ = t);
  }
  function ew(e) {
    e_(e), e.drafts_.forEach(ek), e.drafts_ = null;
  }
  function e_(e) {
    e === i && (i = e.parent_);
  }
  var eC = e => i = {
    drafts_: [],
    parent_: i,
    immer_: e,
    canAutoFreeze_: !0,
    unfinalizedDrafts_: 0,
    handledSet_: new Set(),
    processedForPatches_: new Set(),
    mapSetPlugin_: eM(ex) ? eP(ex) : void 0,
    arrayMethodsPlugin_: eM(eb) ? eP(eb) : void 0
  };
  function ek(e) {
    let t = e[X];
    0 === t.type_ || 1 === t.type_ ? t.revoke_() : t.revoked_ = !0;
  }
  function eR(e, t) {
    t.unfinalizedDrafts_ = t.drafts_.length;
    let r = t.drafts_[0];
    if (void 0 !== e && e !== r) {
      r[X].modified_ && (ew(t), W(4)), Q(e) && (e = eI(t, e));
      let {
        patchPlugin_: a
      } = t;
      a && a.generateReplacementPatches_(r[X].base_, e, t);
    } else e = eI(t, r);
    return function (e, t, r = !1) {
      !e.parent_ && e.immer_.autoFreeze_ && e.canAutoFreeze_ && eh(t, r);
    }(t, e, !0), ew(t), t.patches_ && t.patchListener_(t.patches_, t.inversePatches_), e !== D ? e : void 0;
  }
  function eI(e, t) {
    if (eg(t)) return t;
    let r = t[X];
    if (!r) return ez(t, e.handledSet_, e);
    if (!eL(r, e)) return t;
    if (!r.modified_) return r.base_;
    if (!r.finalized_) {
      let {
        callbacks_: t
      } = r;
      if (t) for (; t.length > 0;) t.pop()(e);
      eU(r, e);
    }
    return r.copy_;
  }
  function eT(e) {
    e.finalized_ = !0, e.scope_.unfinalizedDrafts_--;
  }
  var eL = (e, t) => e.scope_ === t,
    eE = [];
  function eO(e, t, r, a) {
    let i = e.copy_ || e.base_,
      n = e.type_;
    if (void 0 !== a && eo(i, a, n) === t) return void el(i, a, r, n);
    if (!e.draftLocations_) {
      let t = e.draftLocations_ = new Map();
      ea(i, (e, r) => {
        if (K(r)) {
          let a = t.get(r) || [];
          a.push(e), t.set(r, a);
        }
      });
    }
    for (let a of e.draftLocations_.get(t) ?? eE) el(i, a, r, n);
  }
  function eU(e, t) {
    if (e.modified_ && !e.finalized_ && (3 === e.type_ || 1 === e.type_ && e.allIndicesReassigned_ || (e.assigned_?.size ?? 0) > 0)) {
      let {
        patchPlugin_: r
      } = t;
      if (r) {
        let a = r.getPath(e);
        a && r.generatePatches_(e, a, t);
      }
      eT(e);
    }
  }
  function ez(e, t, r) {
    return !r.immer_.autoFreeze_ && r.unfinalizedDrafts_ < 1 || K(e) || t.has(e) || !Q(e) || eg(e) || (t.add(e), ea(e, (a, i) => {
      if (K(i)) {
        let t = i[X];
        eL(t, r) && (el(e, a, ef(t), e.type_), eT(t));
      } else Q(i) && ez(i, t, r);
    })), e;
  }
  var eN = {
      get(e, t) {
        var r, a, i, n;
        let o;
        if (t === X) return e;
        let l = e.scope_.arrayMethodsPlugin_,
          s = 1 === e.type_ && "string" == typeof t;
        if (s && l?.isArrayOperationMethod(t)) return l.createMethodInterceptor(e, t);
        let p = e.copy_ || e.base_;
        if (!en(p, t, e.type_)) {
          let a;
          return r = e, (a = eD(p, t)) ? Z in a ? a[Z] : a.get?.call(r.draft_) : void 0;
        }
        let u = p[t];
        if (e.finalized_ || !Q(u) || s && e.operationMethod && l?.isMutatingArrayMethod(e.operationMethod) && Number.isInteger(o = +t) && String(o) === t) return u;
        if (u === eF(e.base_, t) || (a = e, i = t, n = u, !(1 !== a.type_ || !a.allIndicesReassigned_ || a.assigned_?.get(i)) && Q(n) && !n[X] && a.baseRefs_.has(n))) {
          eX(e);
          let r = 1 === e.type_ ? +t : t,
            a = eW(e.scope_, u, e, r);
          return e.copy_[r] = a;
        }
        return u;
      },
      has: (e, t) => t in (e.copy_ || e.base_),
      ownKeys: e => Reflect.ownKeys(e.copy_ || e.base_),
      set(e, t, r) {
        let a = eD(e.copy_ || e.base_, t);
        if (a?.set) return a.set.call(e.draft_, r), !0;
        if (!e.modified_) {
          let a = eF(e.copy_ || e.base_, t),
            i = a?.[X];
          if (i && i.base_ === r) return e.copy_[t] = r, e.assigned_.set(t, !1), !0;
          if ((r === a ? 0 !== r || 1 / r == 1 / a : r != r && a != a) && (void 0 !== r || en(e.base_, t, e.type_))) return !0;
          eX(e), ej(e);
        }
        return !!(e.copy_[t] === r && (void 0 !== r || en(e.copy_, t, e.type_)) || Number.isNaN(r) && Number.isNaN(e.copy_[t])) || (e.copy_[t] = r, e.assigned_.set(t, !0), !function (e, t, r) {
          let {
            scope_: a
          } = e;
          if (K(r)) {
            let i = r[X];
            eL(i, a) && i.callbacks_.push(function () {
              eX(e), eO(e, r, ef(i), t);
            });
          } else Q(r) && e.callbacks_.push(function () {
            let i = e.copy_ || e.base_;
            3 === e.type_ ? i.has(r) && ez(r, a.handledSet_, a) : eo(i, t, e.type_) === r && a.drafts_.length > 1 && (e.assigned_.get(t) ?? !1) === !0 && e.copy_ && ez(eo(e.copy_, t, e.type_), a.handledSet_, a);
          });
        }(e, t, r), !0);
      },
      deleteProperty: (e, t) => (eX(e), void 0 !== eF(e.base_, t) || t in e.base_ ? (e.assigned_.set(t, !1), ej(e)) : e.assigned_.delete(t), e.copy_ && delete e.copy_[t], !0),
      getOwnPropertyDescriptor(e, t) {
        let r = e.copy_ || e.base_,
          a = Reflect.getOwnPropertyDescriptor(r, t);
        return a ? {
          [V]: !0,
          [$]: 1 !== e.type_ || "length" !== t,
          [J]: a[J],
          [Z]: r[t]
        } : a;
      },
      defineProperty() {
        W(11);
      },
      getPrototypeOf: e => H(e.base_),
      setPrototypeOf() {
        W(12);
      }
    },
    eB = {};
  for (let e in eN) {
    let t = eN[e];
    eB[e] = function () {
      let e = arguments;
      return e[0] = e[0][0], t.apply(this, e);
    };
  }
  function eF(e, t) {
    let r = e[X];
    return (r ? r.copy_ || r.base_ : e)[t];
  }
  function eD(e, t) {
    if (!(t in e)) return;
    let r = H(e);
    for (; r;) {
      let e = Object.getOwnPropertyDescriptor(r, t);
      if (e) return e;
      r = H(r);
    }
  }
  function ej(e) {
    !e.modified_ && (e.modified_ = !0, e.parent_ && ej(e.parent_));
  }
  function eX(e) {
    e.copy_ || (e.assigned_ = new Map(), e.copy_ = em(e.base_, e.scope_.immer_.useStrictShallowCopy_));
  }
  function eW(e, t, r, a) {
    let [n, o] = ep(t) ? eP(ex).proxyMap_(t, r) : eu(t) ? eP(ex).proxySet_(t, r) : function (e, t) {
      let r = es(e),
        a = {
          type_: +!!r,
          scope_: t ? t.scope_ : i,
          modified_: !1,
          finalized_: !1,
          assigned_: void 0,
          parent_: t,
          base_: e,
          draft_: null,
          copy_: null,
          revoke_: null,
          isManual_: !1,
          callbacks_: void 0
        },
        n = a,
        o = eN;
      r && (n = [a], o = eB);
      let {
        revoke: l,
        proxy: s
      } = Proxy.revocable(n, o);
      return a.draft_ = s, a.revoke_ = l, [s, a];
    }(t, r);
    if ((r?.scope_ ?? i).drafts_.push(n), o.callbacks_ = r?.callbacks_ ?? [], o.key_ = a, r && void 0 !== a) r.callbacks_.push(function (e) {
      if (!o || !eL(o, e)) return;
      e.mapSetPlugin_?.fixSetContents(o);
      let t = ef(o);
      eO(r, o.draft_ ?? o, t, a), eU(o, e);
    });else o.callbacks_.push(function (e) {
      e.mapSetPlugin_?.fixSetContents(o);
      let {
        patchPlugin_: t
      } = e;
      o.modified_ && t && t.generatePatches_(o, [], e);
    });
    return n;
  }
  eB.deleteProperty = function (e, t) {
    return eB.set.call(this, e, t, void 0);
  }, eB.set = function (e, t, r) {
    return eN.set.call(this, e[0], t, r, e[0]);
  };
  var eY = new class {
    constructor(e) {
      this.autoFreeze_ = !0, this.useStrictShallowCopy_ = !1, this.useStrictIteration_ = !1, this.produce = (e, t, r) => {
        let a;
        if (ed(e) && !ed(t)) {
          let r = t;
          t = e;
          let a = this;
          return function (e = r, ...i) {
            return a.produce(e, e => t.call(this, e, ...i));
          };
        }
        if (ed(t) || W(6), void 0 === r || ed(r) || W(7), Q(e)) {
          let i = eC(this),
            n = eW(i, e, void 0),
            o = !0;
          try {
            a = t(n), o = !1;
          } finally {
            o ? ew(i) : e_(i);
          }
          return eA(i, r), eR(a, i);
        }
        if (e && ec(e)) W(1);else {
          if (void 0 === (a = t(e)) && (a = e), a === D && (a = void 0), this.autoFreeze_ && eh(a, !0), r) {
            let t = [],
              i = [];
            eP(ev).generateReplacementPatches_(e, a, {
              patches_: t,
              inversePatches_: i
            }), r(t, i);
          }
          return a;
        }
      }, this.produceWithPatches = (e, t) => {
        let r, a;
        return ed(e) ? (t, ...r) => this.produceWithPatches(t, t => e(t, ...r)) : [this.produce(e, t, (e, t) => {
          r = e, a = t;
        }), r, a];
      }, (e => "boolean" == typeof e)(e?.autoFreeze) && this.setAutoFreeze(e.autoFreeze), (e => "boolean" == typeof e)(e?.useStrictShallowCopy) && this.setUseStrictShallowCopy(e.useStrictShallowCopy), (e => "boolean" == typeof e)(e?.useStrictIteration) && this.setUseStrictIteration(e.useStrictIteration);
    }
    createDraft(e) {
      var t;
      Q(e) || W(8), K(e) && (K(t = e) || W(10), e = function e(t) {
        let r;
        if (!Q(t) || eg(t)) return t;
        let a = t[X],
          i = !0;
        if (a) {
          if (!a.modified_) return a.base_;
          a.finalized_ = !0, r = em(t, a.scope_.immer_.useStrictShallowCopy_), i = a.scope_.immer_.shouldUseStrictIteration();
        } else r = em(t, !0);
        return ea(r, (t, a) => {
          el(r, t, e(a));
        }, i), a && (a.finalized_ = !1), r;
      }(t));
      let r = eC(this),
        a = eW(r, e, void 0);
      return a[X].isManual_ = !0, e_(r), a;
    }
    finishDraft(e, t) {
      let r = e && e[X];
      r && r.isManual_ || W(9);
      let {
        scope_: a
      } = r;
      return eA(a, t), eR(void 0, a);
    }
    setAutoFreeze(e) {
      this.autoFreeze_ = e;
    }
    setUseStrictShallowCopy(e) {
      this.useStrictShallowCopy_ = e;
    }
    setUseStrictIteration(e) {
      this.useStrictIteration_ = e;
    }
    shouldUseStrictIteration() {
      return this.useStrictIteration_;
    }
    applyPatches(e, t) {
      let r;
      for (r = t.length - 1; r >= 0; r--) {
        let a = t[r];
        if (0 === a.path.length && "replace" === a.op) {
          e = a.value;
          break;
        }
      }
      r > -1 && (t = t.slice(r + 1));
      let a = eP(ev).applyPatches_;
      return K(e) ? a(e, t) : this.produce(e, e => a(e, t));
    }
  }().produce;
  let eH = ["wiggle", "time", "parent"];
  function eq(e) {
    return eH.includes(e);
  }
  function eG(e) {
    return !eq(e) && "textvar" !== e && "framedrop" !== e;
  }
  function e$(e) {
    let t = e.findIndex(e => "framedrop" === e.type);
    if (-1 === t || t === e.length - 1) return;
    let [r] = e.splice(t, 1);
    e.push(r);
  }
  function eJ(e) {
    return e.bornAdjustment ?? !!e.adjustment;
  }
  function eV(e) {
    return !!e.adjustment && (!!eK(e) || !e.parentEffectsToTransform);
  }
  function eZ(e) {
    return "shape" === e.props.type || "connector" === e.props.type || "convexHull" === e.props.type;
  }
  function eK(e) {
    return "connector" === e.props.type || "convexHull" === e.props.type;
  }
  function eQ(e) {
    return eZ(e) ? e.props.shape : null;
  }
  function e0(e) {
    return eK(e);
  }
  function e1(e) {
    return "object" == typeof e && null !== e && "x" in e && "y" in e && !("r" in e);
  }
  function e2(e) {
    return "object" == typeof e && null !== e && "r" in e && "g" in e && "b" in e;
  }
  function e3(e) {
    return "object" == typeof e && null !== e && "vertices" in e && "closed" in e;
  }
  e.s(["canBeAdjustment", 0, function (e) {
    return !e.isNull && ("shape" === e.type || "connector" === e.type || "convexHull" === e.type || "precomp" === e.type || "image" === e.type || "video" === e.type || "text" === e.type);
  }, "effectsUseCompSpace", 0, eV, "hasGeneratedGeometry", 0, eK, "isAnchorLocked", 0, e0, "isBezierPath", 0, e3, "isDedicatedAdjustment", 0, eJ, "isMainModifier", 0, eG, "isRGBA", 0, e2, "isShapeLike", 0, eZ, "isStackableModifier", 0, eq, "isVec2", 0, e1, "pinFrameDropLast", 0, e$, "shapeLikeProps", 0, eQ], 61320);
  let e5 = {
      x: .33,
      y: 0
    },
    e4 = {
      x: .67,
      y: 1
    };
  function e6(e, t) {
    return "v" === t ? e : e[t];
  }
  function e9(e, t, r) {
    let a = "v" === t ? void 0 : e.channelHandles?.[t]?.[r];
    return a || ("bezier" !== e.easing ? null : e[r] ?? ("inHandle" === r ? e4 : e5));
  }
  function e8(e, t, r) {
    let a = e[t],
      i = ("v" === r ? void 0 : a.channelHandleModes?.[r]) ?? a.handleMode;
    if (i) return i;
    let n = e[t - 1],
      o = e[t + 1],
      l = e9(a, r, "inHandle"),
      s = e9(a, r, "outHandle");
    if (!n || !o || "hold" === n.easing || !l || !s) return "broken";
    let p = (l.x - 1) * (a.time - n.time),
      u = (l.y - 1) * (e6(a.value, r) - e6(n.value, r)),
      c = s.x * (o.time - a.time),
      d = s.y * (e6(o.value, r) - e6(a.value, r)),
      f = Math.hypot(p, u) * Math.hypot(c, d);
    return p * c + u * d < 0 && Math.abs(p * d - u * c) <= 1e-5 * f ? "aligned" : "broken";
  }
  let e7 = (e, t) => 1e-9 > Math.abs(e.x - t.x) && 1e-9 > Math.abs(e.y - t.y);
  function te(e, t, r, a, i, n) {
    let o = e.dt / r,
      l = null !== e.flatY ? e.flatY - t : 1e-9 > Math.abs(a) ? i.y - t : e.dv / a;
    if ("aligned" !== e.mode) return {
      x: Math.max(0, Math.min(1, t + o)),
      y: t + l
    };
    let s = Math.max(0, Math.min(1, o > 0 ? (1 - t) / o : o < 0 ? -t / o : 1 / 0));
    return {
      x: t + o * s,
      y: t + (n ? 0 : l) * s
    };
  }
  function tt(e, t) {
    let r = e.keyframes,
      a = !1;
    for (let e of t) {
      let t = r.findIndex(t => t.id === e.aId);
      if (t < 0 || r[t + 1]?.id !== e.bId) continue;
      let i = r[t],
        n = r[t + 1],
        o = n.time - i.time;
      if ("hold" === i.easing || o <= 0) continue;
      let l = new Map(),
        s = new Map();
      for (let a of e.channels) {
        let e = e6(n.value, a.key) - e6(i.value, a.key),
          p = 1e-9 > Math.abs(e);
        if (a.out) {
          let n = e9(i, a.key, "outHandle") ?? e5,
            s = r[t - 1],
            u = p || !!s && 1e-9 > Math.abs(e6(i.value, a.key) - e6(s.value, a.key));
          l.set(a.key, te(a.out, 0, o, e, n, u));
        }
        if (a.inn) {
          let i = e9(n, a.key, "inHandle") ?? e4,
            l = r[t + 2],
            u = p || !!l && 1e-9 > Math.abs(e6(l.value, a.key) - e6(n.value, a.key));
          s.set(a.key, te(a.inn, 1, o, e, i, u));
        }
      }
      for (let [t, r, o, p] of [[i, "outHandle", l, "out"], [n, "inHandle", s, "inn"]]) if (function (e, t, r) {
        if (0 === r.size) return !1;
        let a = [...r.values()],
          i = a[0],
          n = a.every(e => e7(e, i)),
          o = !1,
          l = r.has("v");
        if (n && (l || "bezier" === e.easing)) {
          if ("bezier" !== e.easing || e[t] && e7(e[t], i) || (e[t] = {
            ...i
          }, o = !0), e.channelHandles) {
            for (let a of r.keys()) {
              if ("v" === a) continue;
              let r = e.channelHandles[a];
              r?.[t] && (delete r[t], o = !0, r.inHandle || r.outHandle || delete e.channelHandles[a]);
            }
            0 === Object.keys(e.channelHandles).length && delete e.channelHandles;
          }
          return o;
        }
        if ("bezier" === e.easing) {
          let r = e[t] ?? ("inHandle" === t ? e4 : e5);
          Math.abs(r.x - i.x) > 1e-9 && (e[t] = {
            x: i.x,
            y: r.y
          }, o = !0);
        }
        for (let [a, i] of r) {
          if ("v" === a) continue;
          e.channelHandles ??= {};
          let r = e.channelHandles[a] ??= {};
          r[t] && e7(r[t], i) || (r[t] = {
            ...i
          }, o = !0);
        }
        return o;
      }(t, r, o)) {
        for (let r of (t.customEase = !0, e.channels)) {
          let e = r[p];
          e && ("v" === r.key ? t.handleMode = e.mode : (t.channelHandleModes ??= {}, t.channelHandleModes[r.key] = e.mode));
        }
        a = !0;
      }
    }
    return a;
  }
  e.s(["captureHandleAnchors", 0, function (e, t) {
    let r,
      a = e.keyframes,
      i = e1(r = e.keyframes[0]?.value ?? e.value) ? ["x", "y"] : e2(r) ? ["r", "g", "b", "a"] : ["v"],
      n = [];
    for (let e = 0; e < a.length - 1; e++) {
      let r = a[e],
        o = a[e + 1];
      if (!t.has(r.id) && !t.has(o.id)) continue;
      let l = o.time - r.time;
      if ("hold" === r.easing || l <= 0) continue;
      let s = [];
      for (let t of i) {
        let i = e6(o.value, t) - e6(r.value, t),
          n = 1e-9 > Math.abs(i),
          p = e9(r, t, "outHandle"),
          u = e9(o, t, "inHandle");
        (p || u) && s.push({
          key: t,
          out: p ? {
            dt: p.x * l,
            dv: n ? 0 : p.y * i,
            flatY: n ? p.y : null,
            mode: e8(a, e, t)
          } : null,
          inn: u ? {
            dt: (u.x - 1) * l,
            dv: n ? 0 : (u.y - 1) * i,
            flatY: n ? u.y : null,
            mode: e8(a, e + 1, t)
          } : null
        });
      }
      s.length > 0 && n.push({
        aId: r.id,
        bId: o.id,
        channels: s
      });
    }
    return n;
  }, "restoreHandleAnchors", 0, tt], 8719);
  let tr = ".mod.";
  function ta(e) {
    let t = e.indexOf(tr);
    if (-1 === t) return null;
    let r = e.slice(t + tr.length),
      a = r.indexOf(".");
    return -1 === a ? null : {
      basePath: e.slice(0, t),
      modifierId: r.slice(0, a),
      param: r.slice(a + 1)
    };
  }
  function ti(e, t, r) {
    return `${e}${tr}${t}.${r}`;
  }
  function tn(e) {
    if (!e.startsWith("effects.")) return null;
    let t = e.slice(8),
      r = t.indexOf(".");
    if (-1 === r) return null;
    let a = t.slice(0, r),
      i = t.slice(r + 1),
      n = ta(e),
      o = n ? n.basePath.slice(8 + a.length + 1) : i;
    return {
      fxId: a,
      paramId: o,
      tail: i,
      modifier: n
    };
  }
  function to(e, t) {
    let r = tn(e);
    return r ? `effects.${t}.${r.tail}` : e;
  }
  function tl(e, t) {
    if ("audio" !== e.type && e.visible) return !0;
    if (!1 === e.audio) return !1;
    if ("audio" === e.props.type || "precomp" === e.props.type) return !0;
    if ("video" === e.props.type) {
      let r = e.props.video.assetId;
      return t.find(e => e.id === r)?.hasAudio !== !1;
    }
    return !1;
  }
  function ts(e) {
    return e.some(e => e.solo);
  }
  function tp(e, t) {
    return !!t && !e.solo && !!ts(t) && t.some(t => t.id === e.id);
  }
  function tu(e, t) {
    return !!e.locked || tp(e, t);
  }
  function tc(e, t) {
    return tu(e, t?.layers);
  }
  function td(e) {
    if (e.solo) {
      if (e.preSolo) return;
      let t = {};
      if (e.visible || (t.visible = e.visible), !1 === e.audio && (t.audio = e.audio), void 0 === t.visible && void 0 === t.audio) return;
      e.preSolo = t, void 0 !== t.visible && (e.visible = !0), void 0 !== t.audio && (e.audio = !0);
      return;
    }
    let t = e.preSolo;
    t && (delete e.preSolo, void 0 !== t.visible && !0 === e.visible && (e.visible = t.visible), void 0 !== t.audio && !0 === e.audio && (e.audio = t.audio));
  }
  e.s(["joinModifierPath", 0, ti, "splitEffectPath", 0, tn, "splitModifierPath", 0, ta, "withEffectId", 0, to], 71468), e.s(["applySoloAVOverride", 0, td, "canEnableSolo", 0, tl, "hasSolo", 0, ts, "isLayerLocked", 0, tu, "isLayerLockedIn", 0, tc, "isSoloSuppressed", 0, tp, "soloLocksAV", 0, function (e) {
    return !!e && ts(e);
  }], 82052);
  let tf = ["shape", "image", "video", "precomp", "text", "solid", "connector", "convexHull"];
  function tm(e) {
    return !!e.isNull || !!e.rigidBodyField || !!e.effects?.some(e => e.enabled && e.effectId.startsWith("rigid-"));
  }
  function th(e) {
    return ty(e) || tm(e);
  }
  function ty(e) {
    return !e.isNull && !e.bornAdjustment && tf.includes(e.type);
  }
  let tg = {
      enabled: !0,
      type: "passive",
      bounciness: 20,
      friction: 40,
      weight: 50,
      canRotate: !0,
      activateOnCollision: !1,
      collider: "precise",
      swing: {
        enabled: !1,
        length: 160,
        angle: 0,
        damping: 8
      }
    },
    tx = {
      gravity: 1e3,
      gravityAngle: 90,
      airResistance: 2,
      overlapImpulse: 100,
      simulationSpeed: 100,
      accuracy: 5,
      walls: {
        top: !1,
        bottom: !0,
        left: !1,
        right: !1
      }
    };
  function tv(e) {
    let t = e.rigidBody;
    return t ? {
      enabled: t.enabled ?? tg.enabled,
      type: t.type ?? tg.type,
      bounciness: tA(t.bounciness ?? tg.bounciness, 0, 100),
      friction: tA(t.friction ?? tg.friction, 0, 100),
      weight: tA(t.weight ?? tg.weight, 0, 100),
      canRotate: t.canRotate ?? !0,
      activateOnCollision: t.activateOnCollision ?? !1,
      collider: t.collider ?? tg.collider,
      swing: {
        enabled: t.swing?.enabled ?? tg.swing.enabled,
        length: tA(t.swing?.length ?? tg.swing.length, 10, 2e3),
        angle: tA(t.swing?.angle ?? tg.swing.angle, -180, 180),
        damping: tA(t.swing?.damping ?? tg.swing.damping, 0, 100)
      }
    } : {
      ...tg
    };
  }
  let tb = {
    type: "none",
    intensity: 50,
    wind: {
      angle: 0,
      spread: 180,
      reach: 400,
      falloff: 0,
      gust: 0,
      gustRate: 1,
      drag: 0
    },
    vortex: {
      radius: 400,
      falloff: 60,
      spin: 100,
      pull: 20,
      twist: 40
    },
    turbulence: {
      radius: 400,
      falloff: 40,
      scale: 200,
      evolution: .5,
      complexity: 2,
      tumble: 30
    },
    magnet: {
      radius: 400,
      polarity: "attract",
      falloff: "inverse",
      core: 40,
      capture: 30
    }
  };
  function tS(e, r = 0) {
    let q = e.effects?.find(e => e.enabled && e.effectId.startsWith("rigid-")),
      p = q?.params ?? {},
      v = e => p[e] ? tJ(p[e], r) : void 0,
      t = q ? {
        type: q.effectId.slice(6),
        intensity: v("intensity"),
        wind: {
          angle: v("angle"),
          spread: v("spread"),
          reach: v("reach"),
          falloff: v("falloff"),
          gust: v("gust"),
          gustRate: v("gustRate"),
          drag: v("drag")
        },
        vortex: {
          radius: v("radius"),
          falloff: v("falloff"),
          spin: v("spin"),
          pull: v("pull"),
          twist: v("twist")
        },
        turbulence: {
          radius: v("radius"),
          falloff: v("falloff"),
          scale: v("scale"),
          evolution: v("evolution"),
          complexity: v("complexity"),
          tumble: v("tumble")
        },
        magnet: {
          radius: v("radius"),
          polarity: v("polarity") === 1 ? "repel" : "attract",
          falloff: ["inverse", "linear", "inverseSquare"][v("falloff")] ?? "inverse",
          core: v("core"),
          capture: v("capture")
        }
      } : e.rigidBodyField;
    return t ? {
      type: t.type ?? tb.type,
      intensity: tA(t.intensity ?? tb.intensity, 0, 500),
      wind: {
        angle: tP(t.wind?.angle, tb.wind.angle),
        spread: tA(tP(t.wind?.spread, tb.wind.spread), 0, 180),
        reach: tA(tP(t.wind?.reach, tb.wind.reach), 0, 2e4),
        falloff: tA(tP(t.wind?.falloff, tb.wind.falloff), 0, 100),
        gust: tA(tP(t.wind?.gust, tb.wind.gust), 0, 100),
        gustRate: tA(tP(t.wind?.gustRate, tb.wind.gustRate), 0, 30),
        drag: tA(tP(t.wind?.drag, tb.wind.drag), 0, 100)
      },
      vortex: {
        radius: tA(tP(t.vortex?.radius, tb.vortex.radius), 1, 2e4),
        falloff: tA(tP(t.vortex?.falloff, tb.vortex.falloff), 0, 100),
        spin: tA(tP(t.vortex?.spin, tb.vortex.spin), -100, 100),
        pull: tA(tP(t.vortex?.pull, tb.vortex.pull), -100, 100),
        twist: tA(tP(t.vortex?.twist, tb.vortex.twist), 0, 100)
      },
      turbulence: {
        radius: tA(tP(t.turbulence?.radius, tb.turbulence.radius), 1, 2e4),
        falloff: tA(tP(t.turbulence?.falloff, tb.turbulence.falloff), 0, 100),
        scale: tA(tP(t.turbulence?.scale, tb.turbulence.scale), 4, 2e4),
        evolution: tA(tP(t.turbulence?.evolution, tb.turbulence.evolution), 0, 20),
        complexity: tA(Math.round(tP(t.turbulence?.complexity, tb.turbulence.complexity)), 1, 4),
        tumble: tA(tP(t.turbulence?.tumble, tb.turbulence.tumble), 0, 100)
      },
      magnet: {
        radius: tA(tP(t.magnet?.radius, tb.magnet.radius), 1, 2e4),
        polarity: t.magnet?.polarity === "repel" ? "repel" : "attract",
        falloff: t.magnet?.falloff === "linear" || t.magnet?.falloff === "inverseSquare" ? t.magnet.falloff : "inverse",
        core: tA(tP(t.magnet?.core, tb.magnet.core), 1, 2e4),
        capture: tA(tP(t.magnet?.capture, tb.magnet.capture), 0, 100)
      }
    } : {
      ...tb,
      wind: {
        ...tb.wind
      },
      vortex: {
        ...tb.vortex
      },
      turbulence: {
        ...tb.turbulence
      },
      magnet: {
        ...tb.magnet
      }
    };
  }
  function tP(e, t) {
    return "number" == typeof e && Number.isFinite(e) ? e : t;
  }
  function tM(e) {
    let t = e.rigidBodyWorld;
    return t ? {
      gravity: tA(t.gravity ?? tx.gravity, 0, 2e4),
      gravityAngle: Number.isFinite(t.gravityAngle) ? t.gravityAngle : tx.gravityAngle,
      airResistance: tA(t.airResistance ?? tx.airResistance, 0, 100),
      overlapImpulse: tA(tP(t.overlapImpulse, tx.overlapImpulse), 0, 500),
      simulationSpeed: tA(tP(t.simulationSpeed, tx.simulationSpeed), 0, 500),
      accuracy: tA(Math.round(t.accuracy ?? tx.accuracy), 1, 10),
      walls: {
        top: !!t.walls?.top,
        bottom: !!t.walls?.bottom,
        left: !!t.walls?.left,
        right: !!t.walls?.right
      }
    } : {
      ...tx,
      walls: {
        ...tx.walls
      }
    };
  }
  function tA(e, t, r) {
    return Number.isFinite(e) ? Math.max(t, Math.min(r, e)) : t;
  }
  function tw(e) {
    let t = {
      closed: e.closed,
      vertices: e.vertices
    };
    return e.subpaths?.length ? [t, ...e.subpaths] : [t];
  }
  function t_(e, t) {
    let r = t.filter(e => e.vertices.length > 0),
      [a, ...i] = r.length > 0 ? r : [{
        closed: e.closed,
        vertices: []
      }],
      n = {
        closed: a.closed,
        vertices: a.vertices
      };
    return i.length > 0 && (n.subpaths = i), e.fillRule && (n.fillRule = e.fillRule), n;
  }
  function tC(e) {
    let t = e.vertices.length;
    for (let r of e.subpaths ?? []) t += r.vertices.length;
    return t;
  }
  function tk(e, t) {
    if (t < 0) return null;
    let r = tw(e),
      a = 0;
    for (let e = 0; e < r.length; e++) {
      let i = r[e].vertices.length;
      if (t < a + i) return {
        contour: e,
        local: t - a
      };
      a += i;
    }
    return null;
  }
  function tR(e, t) {
    let r = 0,
      a = tw(e).map(e => ({
        closed: e.closed,
        vertices: e.vertices.map(e => t(e, r++))
      }));
    return t_(e, a);
  }
  function tI(e, t) {
    let r = tw(e),
      a = tw(t);
    if (r.length !== a.length) return !1;
    for (let e = 0; e < r.length; e++) if (r[e].vertices.length !== a[e].vertices.length || r[e].closed !== a[e].closed) return !1;
    return !0;
  }
  function tT(e) {
    if (!e.parentId || !e.parentTrackerId) return null;
    let t = e.parentTrackerMode ?? "position",
      r = e.parentTrackerId2 ?? null;
    return "position" !== t && r && r !== e.parentTrackerId ? {
      trackerId: e.parentTrackerId,
      mode: t,
      secondaryTrackerId: r
    } : {
      trackerId: e.parentTrackerId,
      mode: "position",
      secondaryTrackerId: null
    };
  }
  function tL(e, t) {
    if (!e || !t) return e === t;
    let r = e.mode ?? "position",
      a = t.mode ?? "position";
    return e.trackerId === t.trackerId && r === a && ("position" === r || (e.secondaryTrackerId ?? null) === (t.secondaryTrackerId ?? null));
  }
  function tE(e) {
    if ("video" !== e.props.type) return;
    let t = e.props.video.tracking;
    return t && t.trackers.length > 0 ? t : void 0;
  }
  function tO(e) {
    return Object.keys(e.samples).map(Number).filter(t => e.samples[t]?.ok).sort((e, t) => e - t);
  }
  function tU(e) {
    return tE(e)?.trackers ?? [];
  }
  function tz(e) {
    return `tracking.${e}.point`;
  }
  e.s(["DEFAULT_RIGID_BODY_FIELD", 0, tb, "canBeRigidBody", 0, ty, "forceFieldOf", 0, tS, "isForceFieldLayer", 0, tm, "isRigidBodyListable", 0, th, "requiresBoxCollider", 0, function (e) {
    return !!ty(e) && "shape" !== e.props.type && !e.effects.some(e => "mask" === e.effectId && e.enabled);
  }, "rigidBodyCandidates", 0, function (e) {
    return e.layers.filter(th);
  }, "rigidBodyOf", 0, tv, "rigidBodyWorldOf", 0, tM], 46702), e.s(["contourVertexBase", 0, function (e, t) {
    let r = tw(e),
      a = 0;
    for (let e = 0; e < t && e < r.length; e++) a += r[e].vertices.length;
    return a;
  }, "contours", 0, tw, "flatVertexCount", 0, tC, "flatVertices", 0, function (e) {
    let t = [];
    for (let r of tw(e)) t.push(...r.vertices);
    return t;
  }, "locateFlat", 0, tk, "locateSegment", 0, function (e, t) {
    if (t < 0) return null;
    let r = tw(e),
      a = 0;
    for (let e = 0; e < r.length; e++) {
      let i = r[e].vertices.length,
        n = Math.max(0, r[e].closed ? i : i - 1);
      if (n > 0 && t < a + n) return {
        contour: e,
        local: t - a
      };
      a += n;
    }
    return null;
  }, "mapVertices", 0, tR, "mutableSlot", 0, function (e, t) {
    let r = tk(e, t);
    if (!r) return null;
    let a = 0 === r.contour ? e.vertices : e.subpaths?.[r.contour - 1]?.vertices;
    if (!a) return null;
    let i = 0 === r.contour ? e.closed : e.subpaths?.[r.contour - 1]?.closed ?? !1;
    return {
      arr: a,
      i: r.local,
      closed: i,
      count: a.length
    };
  }, "sameTopology", 0, tI, "segments", 0, function (e) {
    let t = [],
      r = 0;
    for (let a of tw(e)) {
      let e = a.vertices.length,
        i = a.closed ? e : e - 1;
      for (let a = 0; a < i; a++) t.push({
        a: r + a,
        b: r + (a + 1) % e
      });
      r += e;
    }
    return t;
  }, "vertexAt", 0, function (e, t) {
    let r = tk(e, t);
    return r ? tw(e)[r.contour].vertices[r.local] ?? null : null;
  }, "withContours", 0, t_], 18143);
  let tN = "__layer",
    tB = `tracking.${tN}.point`;
  function tF(e) {
    return e === tB;
  }
  function tD(e) {
    return tF(e) || null !== tj(e);
  }
  function tj(e) {
    let t = e.split(".");
    return 3 !== t.length || "tracking" !== t[0] || "point" !== t[2] || t[1] === tN ? null : t[1] || null;
  }
  function tX(e, t) {
    let r = tj(t);
    return r ? tE(e)?.trackers.find(e => e.id === r) ?? null : null;
  }
  function tW(e, t, r, a) {
    if ("hold" === e.easing) return 0;
    let i = a ? e.channelHandles?.[a]?.outHandle : void 0,
      n = a ? t.channelHandles?.[a]?.inHandle : void 0;
    if (!i && !n && "bezier" !== e.easing && "bezier" !== t.easing) return r;
    let o = i ?? ("bezier" === e.easing ? e.outHandle ?? {
        x: .33,
        y: 0
      } : {
        x: .333,
        y: .333
      }),
      l = n ?? ("bezier" === t.easing ? t.inHandle ?? {
        x: .67,
        y: 1
      } : {
        x: .667,
        y: .667
      });
    return function (e, t, r, a, i) {
      if (i <= 0) return 0;
      if (i >= 1) return 1;
      let n = i;
      for (let t = 0; t < 8; t++) {
        let t = 3 * e,
          a = 3 * (r - e) - t,
          o = 1 - t - a,
          l = ((o * n + a) * n + t) * n,
          s = (3 * o * n + 2 * a) * n + t;
        if (1e-6 > Math.abs(s)) break;
        n -= (l - i) / s, n = Math.max(0, Math.min(1, n));
      }
      let o = 3 * t,
        l = 3 * (a - t) - o;
      return (((1 - o - l) * n + l) * n + o) * n;
    }(o.x, o.y, l.x, l.y, r);
  }
  e.s(["isStabilizedLayerSourcePath", 0, tF, "isTrackingSourcePath", 0, tD, "parseTrackerSourcePath", 0, tj, "pickableTrackers", 0, tU, "sameTrackerParentBinding", 0, tL, "solvedFrames", 0, tO, "trackerForSourcePath", 0, tX, "trackerParentBindingOf", 0, tT, "trackerSourcePath", 0, tz, "trackingDataOf", 0, tE], 4601);
  let tY = e => !!e && (Math.abs(e.x) > 1e-6 || Math.abs(e.y) > 1e-6),
    tH = new WeakMap();
  function tq(e, t, r, a, i) {
    let n = 1 - i,
      o = n * n * n,
      l = 3 * n * n * i,
      s = 3 * n * i * i,
      p = i * i * i;
    return {
      x: o * e.x + l * t.x + s * r.x + p * a.x,
      y: o * e.y + l * t.y + s * r.y + p * a.y
    };
  }
  function tG(e, t, r) {
    let a = e.value,
      i = t.value,
      n = e.spatialOut,
      o = t.spatialIn;
    if (!tY(n) && !tY(o)) return {
      x: a.x + (i.x - a.x) * r,
      y: a.y + (i.y - a.y) * r
    };
    let l = {
        x: a.x + (n?.x ?? 0),
        y: a.y + (n?.y ?? 0)
      },
      s = {
        x: i.x + (o?.x ?? 0),
        y: i.y + (o?.y ?? 0)
      };
    return r < 0 || r > 1 ? tq(a, l, s, i, r) : tq(a, l, s, i, function (e, t) {
      let r = 0,
        a = e.length - 1;
      for (; a - r > 1;) {
        let i = r + a >> 1;
        e[i] <= t ? r = i : a = i;
      }
      let i = e[a] - e[r],
        n = i > 1e-12 ? (t - e[r]) / i : 0;
      return (r + n) / (e.length - 1);
    }(function (e, t, r, a, i) {
      let n = tH.get(e);
      if (n && n.x0 === t.x && n.y0 === t.y && n.x1 === r.x && n.y1 === r.y && n.x2 === a.x && n.y2 === a.y && n.x3 === i.x && n.y3 === i.y) return n.cum;
      let o = [0],
        l = t,
        s = 0;
      for (let e = 1; e <= 32; e++) {
        let n = tq(t, r, a, i, e / 32);
        s += Math.hypot(n.x - l.x, n.y - l.y), o.push(s), l = n;
      }
      if (s > 1e-9) for (let e = 0; e < o.length; e++) o[e] /= s;else for (let e = 0; e < o.length; e++) o[e] = e / 32;
      return tH.set(e, {
        x0: t.x,
        y0: t.y,
        x1: r.x,
        y1: r.y,
        x2: a.x,
        y2: a.y,
        x3: i.x,
        y3: i.y,
        cum: o
      }), o;
    }(e, a, l, s, i), r));
  }
  function t$(e, t, r) {
    if (e1(e.value) && e1(t.value)) {
      let a = e.spatialOut,
        i = t.spatialIn;
      if (tY(a) || tY(i)) return tG(e, t, r);
    }
    return function (e, t, r) {
      var a, i, n, o, l, s;
      if ("number" == typeof e && "number" == typeof t) return e + (t - e) * r;
      if (e2(e) && e2(t)) return {
        r: (a = e.r, a + (t.r - a) * r),
        g: (i = e.g, i + (t.g - i) * r),
        b: (n = e.b, n + (t.b - n) * r),
        a: (o = e.a, o + (t.a - o) * r)
      };
      if (e1(e) && e1(t)) return {
        x: (l = e.x, l + (t.x - l) * r),
        y: (s = e.y, s + (t.y - s) * r)
      };
      if (e3(e) && e3(t) && tI(e, t)) {
        let a = tw(t),
          i = tw(e).map((e, t) => ({
            closed: e.closed,
            vertices: e.vertices.map((e, i) => {
              var n, o, l, s, p, u;
              let c = a[t].vertices[i];
              return {
                p: {
                  x: (n = e.p.x, n + (c.p.x - n) * r),
                  y: (o = e.p.y, o + (c.p.y - o) * r)
                },
                in: {
                  x: (l = e.in.x, l + (c.in.x - l) * r),
                  y: (s = e.in.y, s + (c.in.y - s) * r)
                },
                out: {
                  x: (p = e.out.x, p + (c.out.x - p) * r),
                  y: (u = e.out.y, u + (c.out.y - u) * r)
                }
              };
            })
          }));
        return t_(e, i);
      }
      return r < 1 ? e : t;
    }(e.value, t.value, r);
  }
  function tJ(e, t) {
    let r = e.keyframes;
    if (0 === r.length) return e.value;
    if (1 === r.length || t <= r[0].time) return r[0].value;
    let a = r[r.length - 1];
    if (t >= a.time) return a.value;
    let i = 0;
    for (; i < r.length - 1 && r[i + 1].time <= t;) i++;
    let n = r[i],
      o = r[i + 1],
      l = o.time - n.time,
      s = l > 1e-9 ? (t - n.time) / l : 1,
      p = tW(n, o, s),
      u = t$(n, o, p);
    if (!n.channelHandles && !o.channelHandles) return u;
    let c = e1(u) ? ["x", "y"] : e2(u) ? ["r", "g", "b", "a"] : null;
    if (!c) return u;
    let d = {
      ...u
    };
    for (let e of c) {
      if (!n.channelHandles?.[e] && !o.channelHandles?.[e]) continue;
      let t = tW(n, o, s, e),
        r = t$(n, o, t);
      d[e] = r[e];
    }
    return d;
  }
  e.s(["easedFraction", 0, tW, "evalProperty", 0, tJ, "spatialSegmentPoint", 0, tG], 31505);
  let tV = s(() => ({
      tasks: []
    })),
    tZ = 1;
  function tK(e, t = null, r = {}) {
    let a = tZ++;
    return tV.setState(i => ({
      tasks: [...i.tasks, {
        id: a,
        label: e,
        progress: t,
        ...(r.blocking ? {
          blocking: !0
        } : {})
      }]
    })), {
      update(e, t) {
        tV.setState(r => ({
          tasks: r.tasks.map(r => r.id === a ? {
            ...r,
            progress: Math.max(0, Math.min(1, e)),
            ...(void 0 === t ? {} : {
              detail: t
            })
          } : r)
        }));
      },
      done() {
        tV.setState(e => ({
          tasks: e.tasks.filter(e => e.id !== a)
        }));
      }
    };
  }
  async function tQ(e, t) {
    let r = tK(e);
    try {
      return await t();
    } finally {
      r.done();
    }
  }
  function t0(e, t) {
    if (t < e.inPoint || t >= e.outPoint) return null;
    let r = e.props,
      a = "audio" === r.type ? r.audio.volume : "video" === r.type ? r.video.volume : void 0;
    if (!a) return 1;
    let i = tJ(a, t);
    return i <= -60 ? 0 : Math.pow(10, i / 20);
  }
  e.s(["beginBackgroundTask", 0, tK, "useBackgroundTasks", 0, tV, "withBackgroundTask", 0, tQ], 94948);
  let t1 = 1 / 30,
    t2 = new Map(),
    t3 = new Set();
  function t5(e, t, r) {
    return `${e}|${Math.round(t)}|${Math.round(r)}`;
  }
  async function t4(e, t, r) {
    let a = await fetch(e).then(e => e.arrayBuffer()),
      i = new OfflineAudioContext(1, 1, 44100),
      n = await i.decodeAudioData(a),
      o = new OfflineAudioContext(1, n.length, n.sampleRate),
      l = o.createBufferSource();
    l.buffer = n;
    let s = l;
    for (let [e, a] of [["highpass", t], ["highpass", t], ["lowpass", r], ["lowpass", r]]) {
      if ("highpass" === e && a <= 20 || "lowpass" === e && a >= n.sampleRate / 2) continue;
      let t = o.createBiquadFilter();
      t.type = e, t.frequency.value = a, s.connect(t), s = t;
    }
    s.connect(o.destination), l.start();
    let p = (await o.startRendering()).getChannelData(0),
      u = Math.max(1, Math.ceil(n.length / n.sampleRate * 240)),
      c = Math.max(1, Math.round(t1 * n.sampleRate)),
      d = new Float32Array(u),
      f = 0;
    for (let e = 0; e < u; e++) {
      let t = Math.max(0, Math.round(e / 240 * n.sampleRate) - (c >> 1)),
        r = Math.min(p.length, t + c),
        a = 0;
      for (let e = t; e < r; e++) a += p[e] * p[e];
      let i = r > t ? Math.sqrt(a / (r - t)) : 0;
      f = i > f ? i : f + (i - f) * .12, d[e] = f;
    }
    let m = 0;
    for (let e = 0; e < u; e++) m = Math.max(m, d[e]);
    if (m > 1e-6) for (let e = 0; e < u; e++) d[e] /= m;
    return d;
  }
  function t6(e, t, r, a, i) {
    let n = t5(e, r, a),
      o = t2.get(n);
    if (!o) return t2.set(n, {
      state: "pending"
    }), t ? tQ("Analyzing audio", () => t4(t, r, a)).then(e => {
      for (let t of (t2.set(n, {
        state: "ready",
        data: e
      }), t3)) t();
    }).catch(() => t2.set(n, {
      state: "failed"
    })) : t2.set(n, {
      state: "failed"
    }), 0;
    if ("ready" !== o.state) return 0;
    let l = 240 * i;
    if (l <= 0) return o.data[0] ?? 0;
    let s = Math.floor(l);
    if (s >= o.data.length - 1) return o.data[o.data.length - 1] ?? 0;
    let p = l - s;
    return o.data[s] * (1 - p) + o.data[s + 1] * p;
  }
  function t9(e, t) {
    if (!(e > 0)) return [0];
    let r = Math.max(2, Math.min(33, Math.round(e / t) + 1)),
      a = Array(r);
    for (let t = 0; t < r; t++) a[t] = -e / 2 + e * t / (r - 1);
    return a;
  }
  function t8(e, t, r, a, i, n) {
    let o = t9(n, .004166666666666667);
    if (1 === o.length) return t6(e, t, r, a, i);
    let l = 0;
    for (let n of o) l += t6(e, t, r, a, i + n);
    return l / o.length;
  }
  function t7(e, t, r) {
    let a = t2.get(t5(e, t, r));
    return void 0 !== a && "pending" !== a.state;
  }
  let re = new Map();
  async function rt(e) {
    let t = await fetch(e).then(e => e.arrayBuffer()),
      r = new OfflineAudioContext(1, 1, 44100),
      a = await r.decodeAudioData(t),
      i = new Float32Array(a.length);
    for (let e = 0; e < a.numberOfChannels; e++) {
      let t = a.getChannelData(e);
      for (let e = 0; e < i.length; e++) i[e] += t[e] / a.numberOfChannels;
    }
    return {
      pcm: i,
      sampleRate: a.sampleRate
    };
  }
  let rr = new Map();
  async function ra(e, t) {
    let r = re.get(e);
    if (!r || "pending" === r.state) {
      if (!r) {
        if (re.set(e, {
          state: "pending"
        }), !t) return void re.set(e, {
          state: "failed"
        });
        try {
          let {
            pcm: r,
            sampleRate: a
          } = await rt(t);
          for (let t of (re.set(e, {
            state: "ready",
            pcm: r,
            sampleRate: a
          }), t3)) t();
        } catch {
          re.set(e, {
            state: "failed"
          });
        }
        return;
      }
      await new Promise(t => {
        let r = setInterval(() => {
          let a = re.get(e);
          a && "pending" === a.state || (clearInterval(r), t());
        }, 100);
      });
    }
  }
  let ri = new Float32Array(2048),
    rn = new Float32Array(2048),
    ro = new Float32Array(1024);
  e.s(["SPECTRUM_AVG_GRID_S", 0, .01, "audioTapLevel", 0, t0, "averagingOffsets", 0, t9, "envelopeSettled", 0, t7, "getWaveformPeaks", 0, function (e, t) {
    let r = re.get(e);
    if (!r) return re.set(e, {
      state: "pending"
    }), t ? tQ("Generating audio waveform", () => rt(t)).then(({
      pcm: t,
      sampleRate: r
    }) => {
      for (let a of (re.set(e, {
        state: "ready",
        pcm: t,
        sampleRate: r
      }), t3)) a();
    }).catch(() => re.set(e, {
      state: "failed"
    })) : re.set(e, {
      state: "failed"
    }), null;
    if ("ready" !== r.state) return null;
    let a = rr.get(e);
    if (!a) {
      let {
          pcm: t,
          sampleRate: i
        } = r,
        n = Math.max(1, Math.round(i / 1e3)),
        o = Math.max(1, Math.ceil(t.length / n));
      a = new Float32Array(o);
      let l = 0;
      for (let e = 0; e < o; e++) {
        let r = e * n,
          i = Math.min(t.length, r + n),
          o = 0;
        for (let e = r; e < i; e++) {
          let r = Math.abs(t[e]);
          r > o && (o = r);
        }
        a[e] = o, o > l && (l = o);
      }
      if (l > 1e-6) for (let e = 0; e < o; e++) a[e] /= l;
      rr.set(e, a);
    }
    return {
      peaks: a,
      hz: 1e3
    };
  }, "onEnvelopeReady", 0, function (e) {
    return t3.add(e), () => t3.delete(e);
  }, "preloadWaveformPeaks", 0, ra, "releaseAudioAnalysis", 0, function (e) {
    for (let t of [...re.keys()]) e.has(t) || (re.delete(t), rr.delete(t));
    for (let t of [...t2.keys()]) {
      let r = t.slice(0, t.indexOf("|"));
      e.has(r) || t2.delete(t);
    }
  }, "sampleEnvelopeAveraged", 0, t8, "sampleSpectrum", 0, function (e, t, r) {
    let a = re.get(e);
    if (!a) return re.set(e, {
      state: "pending"
    }), t ? tQ("Decoding audio", () => rt(t)).then(({
      pcm: t,
      sampleRate: r
    }) => {
      for (let a of (re.set(e, {
        state: "ready",
        pcm: t,
        sampleRate: r
      }), t3)) a();
    }).catch(() => re.set(e, {
      state: "failed"
    })) : re.set(e, {
      state: "failed"
    }), null;
    if ("ready" !== a.state) return null;
    let {
        pcm: i,
        sampleRate: n
      } = a,
      o = Math.round(r * n) - 1024;
    for (let e = 0; e < 2048; e++) {
      let t = o + e,
        r = t >= 0 && t < i.length ? i[t] : 0,
        a = .5 - .5 * Math.cos(2 * Math.PI * e / 2047);
      ri[e] = r * a, rn[e] = 0;
    }
    !function (e, t) {
      let r = e.length;
      for (let a = 1, i = 0; a < r; a++) {
        let n = r >> 1;
        for (; i & n; n >>= 1) i ^= n;
        if (a < (i ^= n)) {
          let r = e[a];
          e[a] = e[i], e[i] = r;
          let n = t[a];
          t[a] = t[i], t[i] = n;
        }
      }
      for (let a = 2; a <= r; a <<= 1) {
        let i = -2 * Math.PI / a,
          n = Math.cos(i),
          o = Math.sin(i);
        for (let i = 0; i < r; i += a) {
          let r = 1,
            l = 0;
          for (let s = 0; s < a / 2; s++) {
            let p = e[i + s],
              u = t[i + s],
              c = e[i + s + a / 2] * r - t[i + s + a / 2] * l,
              d = e[i + s + a / 2] * l + t[i + s + a / 2] * r;
            e[i + s] = p + c, t[i + s] = u + d, e[i + s + a / 2] = p - c, t[i + s + a / 2] = u - d;
            let f = r * n - l * o;
            l = r * o + l * n, r = f;
          }
        }
      }
    }(ri, rn);
    for (let e = 0; e < 1024; e++) {
      let t = 20 * Math.log10(Math.hypot(ri[e], rn[e]) / 512 + 1e-6);
      ro[e] = Math.max(0, Math.min(1, (t + 60) / 60));
    }
    return {
      mags: ro,
      binHz: n / 2048
    };
  }], 14139);
  let rl = null,
    rs = null;
  function rp(e, t, r, a, i, n) {
    if (!e.comp || !rs || !rl) return null;
    let o = e.comp.layers.find(e => e.id === r);
    if (!o) return null;
    let l = tz(a),
      s = rs(o, l, t);
    return s ? rl({
      comp: e.comp,
      compositions: e.compositions ?? [e.comp],
      assets: e.assets ?? [],
      t,
      sourceLayerId: r,
      sourcePath: l,
      targetLayer: i,
      targetPath: n,
      raw: s
    }) : null;
  }
  let ru = {
      pendingAudio: !1
    },
    rc = {};
  function rd(e) {
    rc.comp = e;
  }
  function rf(e, t, r) {
    return {
      ...rc,
      comp: e,
      targetLayer: t,
      targetPath: r
    };
  }
  function rm(e, t) {
    rc.targetLayer = e, rc.targetPath = t;
  }
  function rh(e, t) {
    let r = 0x165667b1 * e + 0x27d4eb2f * t | 0;
    return r ^= r >> 13, r = Math.imul(r, 0x4bf19f61), (0xfffffff & (r ^= r >> 16)) / 0x8000000 - 1;
  }
  function ry(e, t) {
    let r = Math.floor(e),
      a = e - r,
      i = rh(r, t),
      n = rh(r + 1, t),
      o = a * a * a * (a * (6 * a - 15) + 10);
    return i * a * (1 - o) + n * (a - 1) * o;
  }
  function rg(e, t) {
    return (ry(e, t) + .5 * ry(2.1 * e + 100, t)) / 1.5 * 2.2;
  }
  function rx(e, t) {
    let r = t;
    for (let t = 0; t < e.length; t++) r = Math.imul(r, 31) + e.charCodeAt(t) | 0;
    return r;
  }
  function rv(e, t, r) {
    if (!tI(e, t)) return e;
    let a = tw(t),
      i = tw(e).map((e, t) => ({
        closed: e.closed,
        vertices: e.vertices.map((e, i) => {
          let n = a[t].vertices[i];
          return {
            p: {
              x: r(e.p.x, n.p.x),
              y: r(e.p.y, n.p.y)
            },
            in: {
              x: r(e.in.x, n.in.x),
              y: r(e.in.y, n.in.y)
            },
            out: {
              x: r(e.out.x, n.out.x),
              y: r(e.out.y, n.out.y)
            }
          };
        })
      }));
    return t_(e, i);
  }
  function rb(e, t) {
    return "number" == typeof e && "number" == typeof t ? e + t : e1(e) && e1(t) ? {
      x: e.x + t.x,
      y: e.y + t.y
    } : e2(e) && e2(t) ? {
      r: e.r + t.r,
      g: e.g + t.g,
      b: e.b + t.b,
      a: e.a + t.a
    } : e3(e) && e3(t) ? rv(e, t, (e, t) => e + t) : e;
  }
  function rS(e, t) {
    return "number" == typeof e && "number" == typeof t ? e - t : e1(e) && e1(t) ? {
      x: e.x - t.x,
      y: e.y - t.y
    } : e2(e) && e2(t) ? {
      r: e.r - t.r,
      g: e.g - t.g,
      b: e.b - t.b,
      a: e.a - t.a
    } : e3(e) && e3(t) ? rv(e, t, (e, t) => e - t) : e;
  }
  function rP(e, t) {
    return "number" == typeof e ? e * t : e1(e) ? {
      x: e.x * t,
      y: e.y * t
    } : e2(e) ? {
      r: e.r * t,
      g: e.g * t,
      b: e.b * t,
      a: e.a * t
    } : e3(e) ? tR(e, e => ({
      p: {
        x: e.p.x * t,
        y: e.p.y * t
      },
      in: {
        x: e.in.x * t,
        y: e.in.y * t
      },
      out: {
        x: e.out.x * t,
        y: e.out.y * t
      }
    })) : e;
  }
  function rM(e, t, r) {
    let a = e.keyframes;
    if (a.length < 2) return tJ(e, t);
    let i = a[0],
      n = a[a.length - 1],
      o = n.time - i.time;
    if (o < 1e-9) return tJ(e, t);
    let l = t < i.time,
      s = t > n.time;
    if (!l && !s || l && "out" === r.direction || s && "in" === r.direction) return tJ(e, t);
    let p = t - i.time,
      u = Math.floor(p / o),
      c = p - u * o;
    switch (r.loopType) {
      case "cycle":
        return tJ(e, i.time + c);
      case "pingpong":
        return (u % 2 + 2) % 2 == 1 && (c = o - c), tJ(e, i.time + c);
      case "offset":
        return rb(tJ(e, i.time + c), rP(rS(n.value, i.value), u));
      case "continue":
        {
          let r = Math.min(1 / 240, o / 8);
          if (s) {
            let a = tJ(e, n.time),
              i = rP(rS(a, tJ(e, n.time - r)), 1 / r);
            return rb(a, rP(i, t - n.time));
          }
          let a = tJ(e, i.time),
            l = rP(rS(tJ(e, i.time + r), a), 1 / r);
          return rb(a, rP(l, t - i.time));
        }
    }
  }
  function rA(e, t) {
    if (t.includes(".mod.")) return;
    let r = t.split(".");
    if ("transform" === r[0]) return e.transform[r[1]];
    if ("props" === r[0]) {
      let t = e.props[r[1]];
      if (!t) return;
      for (let e = 2; e < r.length; e++) if (!(t = t?.[r[e]])) return;
      return t && "object" == typeof t && "keyframes" in t ? t : void 0;
    }
    if ("effects" === r[0]) {
      let t = e.effects.find(e => e.id === r[1]);
      return t?.params[r[2]];
    }
  }
  function rw(e) {
    return "number" == typeof e ? "number" : "boolean" == typeof e ? "boolean" : "string" == typeof e ? "string" : e1(e) ? "vec2" : e2(e) ? "color" : e3(e) ? "path" : "unsupported";
  }
  function r_(e) {
    return "number" === e || "vec2" === e;
  }
  function rC(e, t, r) {
    return r ? "x" === e || "y" === e ? e : t ? "unlinked" : e : "linked";
  }
  function rk(e, t, r) {
    if (r.path.includes(".mod.")) return !1;
    let a = e.find(e => e.id === t.layerId),
      i = e.find(e => e.id === r.layerId),
      n = a ? rA(a, t.path) : void 0;
    if (!n) return !1;
    let o = rw(n.value);
    if (i ? tX(i, r.path) : null) return r_(o);
    if (tF(r.path)) return !!i && !!tE(i) && r_(o);
    if (tD(r.path)) return !1;
    let l = i ? rA(i, r.path) : void 0;
    if (!l) return !1;
    let s = rw(l.value);
    return !!(r_(o) && r_(s) || "unsupported" !== o && o === s) && !function (e, t, r) {
      let a = e => `${e.layerId}\u0000${e.path}`,
        i = a(t),
        n = new Set(),
        o = [r];
      for (; o.length > 0;) {
        let t = o.shift(),
          r = a(t);
        if (r === i) return !0;
        if (n.has(r)) continue;
        n.add(r);
        let l = e.find(e => e.id === t.layerId);
        if (!l) continue;
        let s = rA(l, t.path);
        if (s) for (let e of s.modifiers ?? []) "parent" === e.type && e.source && o.push(e.source);
      }
      return !1;
    }(e, t, r);
  }
  function rR(e, t, r, a) {
    let i;
    if (!r.source || !a?.comp) return e;
    let n = a.comp.layers.find(e => e.id === r.source.layerId);
    if (!n) return e;
    if (tD(r.source.path)) {
      let a = rs?.(n, r.source.path, t) ?? null;
      if (null === a) return e;
      i = a;
    } else {
      let a = rA(n, r.source.path);
      if (!a) return e;
      i = tJ(a, t);
    }
    let o = tJ(r.multiplier, t),
      l = r.shift ? tJ(r.shift, t) : 0,
      s = rC(r.axis, e1(i), e1(e));
    if ("number" == typeof e) {
      let t = r.sourceAxis ?? "x",
        a = "number" == typeof i ? i : e1(i) ? i[t] : null;
      return null === a ? e : a * o + l;
    }
    if (e1(e)) {
      var p;
      let n = e1(p = i) && rl && a?.comp && a.targetLayer && a.targetPath && r.source ? rl({
          comp: a.comp,
          compositions: a.compositions ?? [a.comp],
          assets: a.assets ?? [],
          t: t,
          sourceLayerId: r.source.layerId,
          sourcePath: r.source.path,
          targetLayer: a.targetLayer,
          targetPath: a.targetPath,
          raw: p
        }) : null,
        u = "number" == typeof i ? i : n ? n.x : e1(i) ? i.x : null,
        c = "number" == typeof i ? i : n ? n.y : e1(i) ? i.y : null;
      if (null === u || null === c) return e;
      let d = "unlinked" === s,
        f = d ? tJ(r.multiplierY ?? r.multiplier, t) : o,
        m = d ? r.shiftY ? tJ(r.shiftY, t) : 0 : l;
      return {
        x: "y" === s ? e.x : u * o + l,
        y: "x" === s ? e.y : "linked" === s ? u * o + l : c * f + m
      };
    }
    return e2(e) ? e2(i) ? i : e : "boolean" == typeof e ? "boolean" == typeof i ? i : e : e3(e) && e3(i) ? i : e;
  }
  function rI(e, t) {
    let r = -1;
    for (let a = 0; a < e.length; a++) if (e[a] <= t) r = a;else break;
    return r;
  }
  function rT(e, t, r) {
    return rP(rS(e(t - 5e-4), e(t - 5e-4 - r)), 1 / r);
  }
  function rL(e, t, r, a) {
    let i = new Set();
    for (let t of e.keyframes) i.add(t.time);
    for (let t of r) {
      if (!function (e, t) {
        if ("number" == typeof t || e1(t) || e3(t)) {
          let t = e => e.keyframes.length > 0 || Math.abs(e.value) > 1e-9,
            r = "unlinked" === e.axis ? e.multiplierY ?? e.multiplier : e.multiplier;
          return t(e.multiplier) || t(r);
        }
        return !0;
      }(t, e.value)) continue;
      let r = function (e, t) {
        if (!e.source || !t?.comp) return;
        let r = t.comp.layers.find(t => t.id === e.source.layerId);
        if (r) return rA(r, e.source.path);
      }(t, a);
      if (r) for (let e of r.keyframes) i.add(e.time);
    }
    let n = t.filter(e => "loop" === e.type);
    return {
      keyTimes: [...i].sort((e, t) => e - t),
      sample: t => {
        let i;
        for (let r of n) i = rM(e, t, r);
        for (let n of (void 0 === i && (i = tJ(e, t)), r)) i = rR(i, t, n, a);
        return i;
      }
    };
  }
  function rE(e, t) {
    let r = e.modifiers?.find(e => "framedrop" === e.type);
    if (!r) return t;
    let a = tJ(r.frameRate, t);
    return a > 1e-9 ? Math.floor(t * a + 1e-6) / a : t;
  }
  function rO(e, t, r = rc) {
    let a,
      i = e.modifiers;
    if (!i || 0 === i.length) return tJ(e, t);
    let n = rE(e, t);
    for (let t of i) "loop" === t.type && (a = rM(e, n, t));
    void 0 === a && (a = tJ(e, n));
    let o = [],
      l = new Map(),
      s = () => {
        let t = l.get(o.length);
        if (t) return t;
        let a = rL(e, i, o, r);
        if (0 === a.keyTimes.length) {
          let t = i.filter(e => "parent" === e.type);
          t.length > o.length && (a = rL(e, i, t, r));
        }
        return l.set(o.length, a), a;
      };
    for (let e of i) "wiggle" === e.type ? a = function (e, t, r) {
      let a = Math.max(0, tJ(r.frequency, t)),
        i = tJ(r.amplitude, t);
      if (a < 1e-9 || 1e-9 > Math.abs(i)) return e;
      let n = r.phase ? tJ(r.phase, t) : 0,
        o = (t + n) * a;
      if ("number" == typeof e) return e + i * rg(o, rx(r.id, 1));
      if (e1(e)) {
        let t = i * rg(o, rx(r.id, 1)),
          a = "linked" === r.axis ? t : i * rg(o, rx(r.id, 2)),
          n = "y" === r.axis ? 0 : t,
          l = "x" === r.axis ? 0 : a;
        return {
          x: e.x + n,
          y: e.y + l
        };
      }
      if (e2(e)) {
        let t = e => Math.max(0, Math.min(1, e));
        return {
          r: t(e.r + i * rg(o, rx(r.id, 1))),
          g: t(e.g + i * rg(o, rx(r.id, 2))),
          b: t(e.b + i * rg(o, rx(r.id, 3))),
          a: e.a
        };
      }
      return e;
    }(a, n, e) : "bounce" === e.type ? a = function (e, t, r, a, i) {
      let n = rI(e.keyTimes, r);
      if (n < 0) return t;
      let o = Math.max(0, tJ(a.amplitude, r)),
        l = Math.max(0, tJ(a.decay, r)),
        s = Math.max(0, Math.round(tJ(a.maxBounces, r)));
      if (o < 1e-6 || 0 === s) return t;
      let p = e.keyTimes[n],
        u = r - p;
      if (u <= 0) return t;
      let c = i?.comp ? 1 / (10 * i.comp.fps) : 1 / 600,
        d = rP(rT(e.sample, p, c), -(o / 100 * 6)),
        f = function (e) {
          if ("number" == typeof e) return Math.abs(e);
          if (e1(e)) return Math.hypot(e.x, e.y);
          if (e2(e)) return Math.hypot(e.r, e.g, e.b, e.a);
          if (e3(e)) {
            let t = 0;
            for (let r of tw(e)) for (let e of r.vertices) t += e.p.x ** 2 + e.p.y ** 2 + (e.in.x ** 2 + e.in.y ** 2) + (e.out.x ** 2 + e.out.y ** 2);
            return Math.sqrt(t);
          }
          return 0;
        }(d);
      if (f < 1e-9) return t;
      let m = rP(d, 1 / f),
        h = 2 * f / .4,
        y = Math.exp(-l / 8),
        g = 0,
        x = .4,
        v = .4,
        b = 1;
      for (; v < u && b <= s;) f *= y, x *= y, g = v, v += x, b++;
      if (b > s) return t;
      let S = u - g;
      return rb(t, rP(m, S * (f - h * S / 2)));
    }(s(), a, n, e, r) : "overshoot" === e.type ? a = function (e, t, r, a, i) {
      let n = rI(e.keyTimes, r);
      if (n < 0) return t;
      let o = r - e.keyTimes[n];
      if (o <= 0) return t;
      let l = tJ(a.amplitude, r),
        s = tJ(a.frequency, r),
        p = tJ(a.decay, r);
      if (1e-9 > Math.abs(l) || 1e-9 > Math.abs(s) || p * o > 8) return t;
      let u = i?.comp ? 1 / i.comp.fps / 10 : 1 / 600;
      return rb(t, rP(rT(e.sample, e.keyTimes[n], u), l / 100 * Math.sin(s * o * 2 * Math.PI) / Math.exp(p * o)));
    }(s(), a, n, e, r) : "audio" === e.type ? a = function (e, t, r, a) {
      let i = function (e, t, r) {
        let a, i;
        if (!e.layerId || !r?.comp || !r.assets) return null;
        let n = r.comp.layers.find(t => t.id === e.layerId);
        if (!n) return null;
        let o = n.props,
          l = 0;
        if ("audio" === o.type ? (a = o.audio.assetId, l = o.audio.startTime, i = o.audio.timeRemap) : "video" === o.type && (a = o.video.assetId, l = o.video.startTime, i = o.video.timeRemap), !a) return null;
        let s = r.assets.find(e => e.id === a);
        if (!s) return null;
        let p = t0(n, t);
        return null === p ? null : {
          asset: s,
          mediaT: i ? Math.max(0, tJ(i, t)) : t - n.inPoint + l,
          level: p
        };
      }(r, t, a);
      if (!i) return e;
      let n = Math.min(r.freqLow, r.freqHigh),
        o = Math.max(r.freqLow, r.freqHigh),
        l = Math.max(0, r.averageTime ? tJ(r.averageTime, t) : 0) / 1e3,
        s = Math.min(1, t8(i.asset.id, i.asset.objectUrl, n, o, i.mediaT, l) * i.level);
      t7(i.asset.id, n, o) || (ru.pendingAudio = !0);
      let p = s * tJ(r.multiplier, t);
      if ("number" == typeof e) return e + p;
      if (e1(e)) {
        let a = "unlinked" === r.axis ? s * tJ(r.multiplierY ?? r.multiplier, t) : p;
        return {
          x: "y" === r.axis ? e.x : e.x + p,
          y: "x" === r.axis ? e.y : e.y + a
        };
      }
      if (1e-9 > Math.abs(p)) return e;
      if (e2(e)) {
        let t = e => Math.max(0, Math.min(1, e));
        return {
          r: t(e.r + p),
          g: t(e.g + p),
          b: t(e.b + p),
          a: e.a
        };
      }
      return e;
    }(a, n, e, r) : "time" === e.type ? a = function (e, t, r) {
      let a = r.multiplier.value;
      if ("number" == typeof e) return e + a * t;
      if (e1(e)) {
        let i = a * t,
          n = "unlinked" === r.axis ? (r.multiplierY ?? r.multiplier).value * t : i;
        return {
          x: "y" === r.axis ? e.x : e.x + i,
          y: "x" === r.axis ? e.y : e.y + n
        };
      }
      if (e2(e)) {
        let r = a * t,
          i = e => Math.max(0, Math.min(1, e));
        return {
          r: i(e.r + r),
          g: i(e.g + r),
          b: i(e.b + r),
          a: e.a
        };
      }
      return e;
    }(a, n, e) : "parent" === e.type && (a = rR(a, n, e, r), o.push(e));
    return a;
  }
  e.s(["canBeParentSource", 0, rk, "effectiveParentAxis", 0, rC, "evalPropertyMod", 0, rO, "frameDropTime", 0, rE, "isNumericValueType", 0, r_, "modCtxForComp", 0, rf, "modEvalStatus", 0, ru, "propertyValueType", 0, rw, "resolvePropertyPath", 0, rA, "setModEvalAssets", 0, function (e) {
    rc.assets = e;
  }, "setModEvalComp", 0, rd, "setModEvalCompositions", 0, function (e) {
    rc.compositions = e;
  }, "setModEvalTarget", 0, rm, "setParentPointRemapper", 0, function (e) {
    rl = e;
  }, "setTrackerSourceResolver", 0, function (e) {
    rs = e;
  }, "trackedCornerOffset", 0, rp, "wiggleNoise", 0, rg], 85727);
  let rU = null;
  function rz(e) {
    let t = e.trim();
    if (!t || "transparent" === t || "none" === t || "u" < typeof document) return null;
    let r = document.createElement("canvas");
    r.width = 1, r.height = 1;
    let a = r.getContext("2d", {
      willReadFrequently: !0
    });
    if (!a || (a.fillStyle = "#010203", a.fillStyle = t, "#010203" === a.fillStyle && !/^#0*10*20*3$/i.test(t))) return null;
    a.clearRect(0, 0, 1, 1), a.fillRect(0, 0, 1, 1);
    let i = a.getImageData(0, 0, 1, 1).data,
      n = i[3] / 255;
    return 0 === n ? null : {
      r: i[0] / 255,
      g: i[1] / 255,
      b: i[2] / 255,
      a: n
    };
  }
  function rN(e) {
    return Math.max(0, Math.min(1, e));
  }
  function rB(e, t, r) {
    let a = rF(e, t, r).map(e => Math.round(255 * rN(e <= .0031308 ? 12.92 * e : 1.055 * Math.max(0, e) ** (1 / 2.4) - .055)).toString(16).padStart(2, "0")).join("");
    return `#${a}`;
  }
  function rF(e, t, r) {
    let a = r * Math.PI / 180,
      i = t * Math.cos(a),
      n = t * Math.sin(a),
      o = (e + .3963377774 * i + .2158037573 * n) ** 3,
      l = (e - .1055613458 * i - .0638541728 * n) ** 3,
      s = (e - .0894841775 * i - 1.291485548 * n) ** 3;
    return [4.0767416621 * o - 3.3077115913 * l + .2309699292 * s, -1.2684380046 * o + 2.6097574011 * l - .3413193965 * s, -.0041960863 * o - .7034186147 * l + 1.707614701 * s];
  }
  function rD(e, t, r) {
    let a = t => rF(e, t, r).every(e => e >= -1e-4 && e <= 1.0001);
    if (a(t)) return rB(e, t, r);
    let i = 0,
      n = t;
    for (let e = 0; e < 20; e++) {
      let e = (i + n) / 2;
      a(e) ? i = e : n = e;
    }
    return rB(e, i, r);
  }
  e.s(["getViewportColorSampler", 0, function () {
    return rU;
  }, "parseCssColor", 0, rz, "sampleDomColorAt", 0, function (e, t) {
    if ("u" < typeof document) return null;
    let r = document.elementsFromPoint(e, t).filter(e => !e.hasAttribute("data-color-eyedropper-overlay")),
      a = [];
    for (let e of r) {
      let t = rz(getComputedStyle(e).backgroundColor);
      if (t && (a.push(t), t.a >= .999)) break;
    }
    if (0 === a.length) return null;
    let i = a[a.length - 1];
    for (let e = a.length - 2; e >= 0; e--) {
      let t = a[e],
        r = t.a + i.a * (1 - t.a);
      r <= 0 || (i = {
        r: (t.r * t.a + i.r * i.a * (1 - t.a)) / r,
        g: (t.g * t.a + i.g * i.a * (1 - t.a)) / r,
        b: (t.b * t.a + i.b * i.a * (1 - t.a)) / r,
        a: r
      });
    }
    return {
      r: i.r,
      g: i.g,
      b: i.b
    };
  }, "setViewportColorSampler", 0, function (e) {
    rU = e;
  }], 93930), e.s(["clamp01", 0, rN, "cssColor", 0, function (e) {
    return `rgba(${Math.round(255 * e.r)}, ${Math.round(255 * e.g)}, ${Math.round(255 * e.b)}, ${e.a})`;
  }, "hexToRgb", 0, function (e) {
    let t = e.trim().replace(/^#/, "");
    if (/^[0-9a-fA-F]{3}$/.test(t) && (t = t.split("").map(e => e + e).join("")), !/^[0-9a-fA-F]{6}$/.test(t)) return null;
    let r = Number.parseInt(t, 16);
    return {
      r: (r >> 16 & 255) / 255,
      g: (r >> 8 & 255) / 255,
      b: (255 & r) / 255
    };
  }, "hsbToRgb", 0, function (e, t, r) {
    let a = r * t,
      i = (e % 360 + 360) % 360 / 60,
      n = a * (1 - Math.abs(i % 2 - 1)),
      o = 0,
      l = 0,
      s = 0;
    i < 1 ? [o, l, s] = [a, n, 0] : i < 2 ? [o, l, s] = [n, a, 0] : i < 3 ? [o, l, s] = [0, a, n] : i < 4 ? [o, l, s] = [0, n, a] : i < 5 ? [o, l, s] = [n, 0, a] : [o, l, s] = [a, 0, n];
    let p = r - a;
    return {
      r: o + p,
      g: l + p,
      b: s + p
    };
  }, "oklchToHexPreservingHue", 0, rD, "resolveColorWrite", 0, function (e, t) {
    return {
      r: rN(e.r),
      g: rN(e.g),
      b: rN(e.b),
      a: rN(e.a ?? t)
    };
  }, "rgbToHsb", 0, function (e, t, r) {
    let a = Math.max(e, t, r),
      i = a - Math.min(e, t, r),
      n = 0;
    return i > 1e-9 && (n = a === e ? (t - r) / i % 6 * 60 : a === t ? 60 * ((r - e) / i + 2) : 60 * ((e - t) / i + 4)), n < 0 && (n += 360), {
      h: n,
      s: a < 1e-9 ? 0 : i / a,
      b: a
    };
  }, "rgbaToHex", 0, function (e) {
    let t = e => Math.round(255 * Math.max(0, Math.min(1, e))).toString(16).padStart(2, "0").toUpperCase();
    return `${t(e.r)}${t(e.g)}${t(e.b)}`;
  }], 71174);
  let rj = "blurple",
    rX = [{
      id: "crimson",
      label: "Crimson",
      l: .58,
      c: .21,
      h: 0
    }, {
      id: "pink",
      label: "Sakura",
      l: .5971,
      c: .2079,
      h: 14.2
    }, {
      id: "red",
      label: "Ruby",
      l: .5845,
      c: .2161,
      h: 23.1
    }, {
      id: "ember",
      label: "Ember",
      l: .6534,
      c: .1906,
      h: 43.8
    }, {
      id: "beige",
      label: "Sand",
      l: .6801,
      c: .0882,
      h: 49.2
    }, {
      id: "amber",
      label: "Amber",
      l: .72,
      c: .17,
      h: 65
    }, {
      id: "gold",
      label: "Gold",
      l: .78,
      c: .16,
      h: 85
    }, {
      id: "lime",
      label: "Lime",
      l: .72,
      c: .19,
      h: 105
    }, {
      id: "grass",
      label: "Grass",
      l: .62,
      c: .18,
      h: 125
    }, {
      id: "green",
      label: "Forest",
      l: .5819,
      c: .1647,
      h: 148.9
    }, {
      id: "emerald",
      label: "Emerald",
      l: .6,
      c: .15,
      h: 165
    }, {
      id: "teal",
      label: "Jade",
      l: .5833,
      c: .1044,
      h: 182.1
    }, {
      id: "sky",
      label: "Sky",
      l: .58,
      c: .13,
      h: 200
    }, {
      id: "azure",
      label: "Azure",
      l: .55,
      c: .14,
      h: 220
    }, {
      id: "cyan",
      label: "Tide",
      l: .4899,
      c: .1122,
      h: 240
    }, {
      id: "slate",
      label: "Slate",
      l: .5355,
      c: .0505,
      h: 249.8
    }, {
      id: "indigo",
      label: "Indigo",
      l: .52,
      c: .18,
      h: 260
    }, {
      id: "blurple",
      label: "Aurora",
      l: .5679,
      c: .1998,
      h: 271.1
    }, {
      id: "violet",
      label: "Violet",
      l: .53,
      c: .21,
      h: 285
    }, {
      id: "galaxy",
      label: "Galaxy",
      l: .4824,
      c: .2392,
      h: 308.1
    }, {
      id: "magenta",
      label: "Magenta",
      l: .56,
      c: .23,
      h: 322
    }, {
      id: "fuchsia",
      label: "Fuchsia",
      l: .58,
      c: .22,
      h: 335
    }, {
      id: "rose",
      label: "Rose",
      l: .6,
      c: .21,
      h: 350
    }],
    rW = e => rX.find(t => t.id === e) ?? rX.find(e => e.id === rj) ?? rX[0],
    rY = new Set(["--border", "--input", "--sidebar-border"]),
    rH = new Set(["--panel-gutter"]),
    rq = e => Number.isFinite(e) ? Math.min(100, Math.max(-100, Math.round(e))) : 0,
    rG = e => Number.isFinite(e) ? Math.min(100, Math.max(-100, Math.round(e))) : 0,
    r$ = [["--background", .13, .004], ["--foreground", .93, .005], ["--card", .17, .005], ["--card-foreground", .93, .005], ["--popover", .19, .005], ["--popover-foreground", .93, .005], ["--primary-foreground", .98, .005], ["--secondary", .22, .006], ["--secondary-foreground", .93, .005], ["--muted", .2, .005], ["--muted-foreground", .64, .01], ["--accent", .25, .007], ["--accent-foreground", .96, .005], ["--border", .235, .004], ["--input", .27, .004], ["--sidebar", .15, .004], ["--sidebar-foreground", .93, .005], ["--sidebar-accent", .22, .006], ["--sidebar-accent-foreground", .93, .005], ["--sidebar-border", .235, .004], ["--panel", .155, .004], ["--panel-deep", .09, .003], ["--viewport-bg", .09, .003], ["--panel-gutter", .13, .004]],
    rJ = [["--primary", null, null], ["--ring", null, null], ["--sidebar-primary", null, null], ["--sidebar-ring", null, null], ["--playhead", null, null]],
    rV = [{
      key: "normal",
      label: "Normal",
      token: "--prop-value"
    }, {
      key: "animated",
      label: "Animated",
      token: "--prop-value-animated"
    }, {
      key: "animatedModified",
      label: "Animated and modified",
      token: "--prop-value-animated-modified"
    }, {
      key: "modified",
      label: "Modified",
      token: "--prop-value-modified"
    }],
    rZ = {
      normal: {
        dL: -.058337,
        dC: -.02345
      },
      animated: {
        dL: .037493,
        dC: .013717
      },
      animatedModified: {
        dL: .064163,
        dC: -.006658
      },
      modified: {
        dL: .096692,
        dC: .024832
      }
    },
    rK = {
      normal: .509563,
      animated: .605393,
      animatedModified: .632063,
      modified: .664592
    },
    rQ = e => "string" == typeof e && /^#[0-9a-fA-F]{6}$/.test(e);
  function r0(e) {
    let t = {};
    if (!e || "object" != typeof e) return t;
    for (let {
      key: r
    } of rV) {
      let a = e[r];
      rQ(a) && (t[r] = a.toLowerCase());
    }
    return t;
  }
  function r1(e, t) {
    let r,
      a,
      i,
      n,
      o,
      l,
      s = (n = Math.max(Math.min(.736004 * Math.abs(i = Math.abs(r = (((25 - (a = rW(e)).h) % 360 + 540) % 360 - 180) * .929171) >= 60 ? r : (r < 0 ? -1 : 1) * 60), Math.abs(i) - 27.94), 0), o = {
        normal: -.2437,
        animated: -.5097,
        animatedModified: Math.sign(i) * n,
        modified: i
      }, {
        normal: (l = e => {
          let {
            dL: t,
            dC: r
          } = rZ[e];
          return rD(Math.max(a.l + t, rK[e]), Math.max(a.c + r, .08), ((a.h + o[e]) % 360 + 360) % 360);
        })("normal"),
        animated: l("animated"),
        animatedModified: l("animatedModified"),
        modified: l("modified")
      });
    for (let {
      key: e
    } of rV) {
      let r = t[e];
      r && (s[e] = r);
    }
    return s;
  }
  let r2 = "animoia-theme",
    r3 = (t = r$.filter(([e, t]) => {
      let r;
      return r = e, !(t >= .5) && !rY.has(r) && !rH.has(r);
    })).reduce((e, [, t]) => e + t, 0) / t.length;
  function r5(e) {
    let t,
      r,
      a = rq(e.contrast);
    return {
      ...{
        hue: (t = rG(e.neutral)) < 0 ? 70 : 285,
        chromaScale: Math.abs(t) / 50
      },
      shift: rq(e.brightness) / 100 * .15,
      spread: 1 + a / 100 * (a < 0 ? 1 : .55),
      contrast: a,
      borderShift: rq(e.borders) / 100 * .18,
      gutterShift: rq(e.gutter ?? 0) / 100 * .24,
      textT: ((r = rq(e.text)) >= 0 ? 40 + r / 100 * 60 : 40 + r / 100 * 140) / 100 * .8
    };
  }
  function r4(e, t, r, a) {
    let i = t;
    return t >= .5 ? (i += .25 * Math.max(0, a.shift), a.textT > 0 ? i += (.98 - i) * a.textT : a.textT < 0 && (i -= -((i - .5) * a.textT))) : rH.has(e) ? i += a.shift + a.gutterShift : rY.has(e) ? i += a.shift + a.borderShift : (0 !== a.contrast && (i = r3 + (t - r3) * a.spread), i += a.shift), i = Math.min(.98, Math.max(.04, i)), `oklch(${i.toFixed(4)} ${(r * a.chromaScale).toFixed(4)} ${a.hue})`;
  }
  function r6(e) {
    let t = r$.find(([t]) => t === e);
    return t ? r4(t[0], t[1], t[2], r5(r7())) : null;
  }
  function r9(e, t = 0, r = 0, a = 0, i = 0, n = 0, o = {}, {
    persist: l = !0,
    gutter: s = 0
  } = {}) {
    let p = rW(e),
      u = rG(t),
      c = rq(r),
      d = rq(a),
      f = rq(i),
      m = rq(n),
      h = rq(s),
      y = r5({
        neutral: u,
        brightness: c,
        contrast: d,
        borders: f,
        text: m,
        gutter: h
      }),
      g = document.documentElement;
    for (let [e, t, r] of r$) g.style.setProperty(e, r4(e, t, r, y));
    for (let [e, t, r] of rJ) g.style.setProperty(e, `oklch(${t ?? p.l} ${r ?? p.c} ${p.h})`);
    let x = r0(o),
      v = r1(p.id, x);
    for (let {
      key: e,
      token: t
    } of rV) g.style.setProperty(t, v[e]);
    if (g.style.setProperty("--keyframe", v.animated), l) try {
      localStorage.setItem(r2, JSON.stringify({
        accent: p.id,
        neutral: u,
        brightness: c,
        contrast: d,
        borders: f,
        text: m,
        gutter: h,
        propColors: x
      }));
    } catch {}
  }
  let r8 = {
    accent: rj,
    neutral: 0,
    brightness: 0,
    contrast: 0,
    borders: 0,
    text: 0,
    gutter: 0,
    propColors: {}
  };
  function r7() {
    try {
      let e = localStorage.getItem(r2);
      if (e) {
        let t = JSON.parse(e),
          r = t.brightness ?? 0;
        return {
          accent: t.accent ?? r8.accent,
          neutral: rG(t.neutral ?? 0),
          brightness: rq(r),
          contrast: rq(t.contrast ?? 0),
          borders: rq(t.borders ?? 0),
          text: rq(t.text ?? 0),
          gutter: rq(t.gutter ?? 0),
          propColors: r0(t.propColors)
        };
      }
    } catch {}
    return {
      ...r8
    };
  }
  e.s(["ACCENT_PRESETS", 0, rX, "MAX_BORDERS", 0, 100, "MAX_BRIGHTNESS", 0, 100, "MAX_CONTRAST", 0, 100, "MAX_GUTTER", 0, 100, "MAX_NEUTRAL", 0, 100, "MAX_TEXT", 0, 100, "MIN_BORDERS", 0, -100, "MIN_BRIGHTNESS", 0, -100, "MIN_CONTRAST", 0, -100, "MIN_GUTTER", 0, -100, "MIN_NEUTRAL", 0, -100, "MIN_TEXT", 0, -100, "PROP_STATES", 0, rV, "THEME_DEFAULTS", 0, r8, "accentSwatch", 0, function (e) {
    return `oklch(${e.l} ${e.c} ${e.h})`;
  }, "applyTheme", 0, r9, "clampBorders", 0, rq, "clampBrightness", 0, rq, "clampContrast", 0, rq, "clampGutter", 0, rq, "clampNeutral", 0, rG, "clampText", 0, rq, "getSavedTheme", 0, r7, "initTheme", 0, function () {
    let e = r7();
    r9(e.accent, e.neutral, e.brightness, e.contrast, e.borders, e.text, e.propColors, {
      persist: !1,
      gutter: e.gutter
    });
  }, "resolveAccent", 0, rW, "resolvePropStateColors", 0, r1, "themedTokenCss", 0, r6], 22270);
  let ae = 0;
  function at(e = "id") {
    return ae = (ae + 1) % 65535, `${e}_${Date.now().toString(36)}${ae.toString(36)}${Math.random().toString(36).slice(2, 6)}`;
  }
  function ar(e) {
    return {
      value: e,
      keyframes: []
    };
  }
  function aa(e, t = e) {
    return {
      x: e,
      y: t
    };
  }
  function ai(e, t, r, a = 1) {
    return {
      r: e,
      g: t,
      b: r,
      a
    };
  }
  function an() {
    return {
      closed: !1,
      vertices: []
    };
  }
  function ao() {
    return {
      id: at("fx"),
      effectId: "mask",
      enabled: !0,
      params: {
        path: ar(an()),
        mode: ar(0),
        feather: ar(0),
        opacity: ar(100),
        expansion: ar(0),
        inverted: ar(0)
      }
    };
  }
  function al() {
    return {
      volume: ar(0),
      bass: ar(0),
      treble: ar(0)
    };
  }
  function as(e) {
    return {
      position: ar({
        ...e
      }),
      scale: ar(aa(100, 100)),
      rotation: ar(0),
      opacity: ar(100),
      anchor: ar(aa(0, 0))
    };
  }
  function ap(e, t, r = {}) {
    let a = aa(t.width / 2, t.height / 2),
      i = {
        id: at("layer"),
        inPoint: 0,
        outPoint: t.duration,
        visible: !0,
        locked: !1,
        solo: !1,
        blendMode: "normal",
        parentId: null,
        motionBlur: !1,
        transform: as(a),
        effects: []
      };
    switch (e) {
      case "shape":
        {
          let a = r.shapeKind ?? "rectangle",
            n = r.adjustment ?? !1,
            o = r.nullLayer ?? !1,
            l = "path" === a,
            s = {
              ...i,
              name: r.name ?? (o ? "Null" : n ? "Adjustment Layer" : l ? "Path" : a.charAt(0).toUpperCase() + a.slice(1)),
              type: e,
              adjustment: n,
              bornAdjustment: n,
              isNull: o,
              props: {
                type: "shape",
                shape: {
                  kind: a,
                  size: ar(o ? aa(100, 100) : n ? aa(t.width, t.height) : r.shapeSize ? aa(r.shapeSize.x, r.shapeSize.y) : aa(400, 400)),
                  fill: ar(o ? ai(1, 0, 0, 0) : n ? ai(1, 1, 1, 1) : r.defaultFill ? {
                    ...r.defaultFill
                  } : ai(.55, .36, 1, 1)),
                  stroke: ar(o || n ? ai(1, 1, 1, 1) : r.defaultStroke ? {
                    ...r.defaultStroke
                  } : ai(1, 1, 1, 1)),
                  strokeWidth: ar(o || n || "number" != typeof r.defaultStrokeWidth ? 0 : r.defaultStrokeWidth),
                  cornerRadius: ar(0),
                  points: ar(5),
                  innerRadius: ar(.5),
                  trimStart: ar(0),
                  trimEnd: ar(100),
                  trimOffset: ar(0),
                  gradientOffset: ar(0),
                  dash: ar(0),
                  dashGap: ar(0),
                  dashOffset: ar(0),
                  taperStart: ar(0),
                  taperEnd: ar(0),
                  taperStartWidth: ar(0),
                  taperEndWidth: ar(0),
                  taperStartEase: ar(0),
                  taperEndEase: ar(0),
                  ...(l ? {
                    path: ar(an())
                  } : {}),
                  ...(!o && !n && r.defaultFillPaint ? {
                    fillPaint: JSON.parse(JSON.stringify(r.defaultFillPaint))
                  } : {}),
                  ...(!o && !n && r.defaultStrokePaint ? {
                    strokePaint: JSON.parse(JSON.stringify(r.defaultStrokePaint))
                  } : {})
                }
              }
            };
          return l && (s.transform = {
            position: ar(aa(0, 0)),
            scale: ar(aa(100, 100)),
            rotation: ar(0),
            opacity: ar(100),
            anchor: ar(aa(0, 0))
          }), s;
        }
      case "connector":
        return {
          ...i,
          name: r.name ?? "Connector",
          type: e,
          props: {
            type: "connector",
            shape: {
              kind: "path",
              layerIds: [],
              size: ar(aa(100, 100)),
              cornerRadius: ar(0),
              points: ar(5),
              innerRadius: ar(.5),
              phase: 0,
              fill: ar(r.defaultFill ? {
                ...r.defaultFill
              } : ai(.55, .36, 1, 1)),
              stroke: ar(r.defaultStroke ? {
                ...r.defaultStroke
              } : ai(1, 1, 1, 1)),
              strokeWidth: ar("number" == typeof r.defaultStrokeWidth && r.defaultStrokeWidth > .01 ? r.defaultStrokeWidth : 15),
              trimStart: ar(0),
              trimEnd: ar(100),
              trimOffset: ar(0),
              gradientOffset: ar(0),
              dash: ar(0),
              dashGap: ar(0),
              dashOffset: ar(0),
              taperStart: ar(0),
              taperEnd: ar(0),
              taperStartWidth: ar(0),
              taperEndWidth: ar(0),
              taperStartEase: ar(0),
              taperEndEase: ar(0),
              fillPaint: {
                type: "none"
              },
              ...(r.defaultStrokePaint ? {
                strokePaint: JSON.parse(JSON.stringify(r.defaultStrokePaint))
              } : {})
            }
          },
          transform: as(a)
        };
      case "convexHull":
        return {
          ...i,
          name: r.name ?? "Convex Hull",
          type: e,
          props: {
            type: "convexHull",
            shape: {
              kind: "path",
              layerIds: [],
              size: ar(aa(100, 100)),
              cornerRadius: ar(0),
              points: ar(5),
              innerRadius: ar(.5),
              phase: 0,
              fill: ar(r.defaultFill ? {
                ...r.defaultFill
              } : ai(.55, .36, 1, 1)),
              stroke: ar(r.defaultStroke ? {
                ...r.defaultStroke
              } : ai(1, 1, 1, 1)),
              strokeWidth: ar("number" == typeof r.defaultStrokeWidth && r.defaultStrokeWidth > .01 ? r.defaultStrokeWidth : 15),
              trimStart: ar(0),
              trimEnd: ar(100),
              trimOffset: ar(0),
              gradientOffset: ar(0),
              dash: ar(0),
              dashGap: ar(0),
              dashOffset: ar(0),
              taperStart: ar(0),
              taperEnd: ar(0),
              taperStartWidth: ar(0),
              taperEndWidth: ar(0),
              taperStartEase: ar(0),
              taperEndEase: ar(0),
              fillPaint: {
                type: "none"
              },
              ...(r.defaultStrokePaint ? {
                strokePaint: JSON.parse(JSON.stringify(r.defaultStrokePaint))
              } : {})
            }
          },
          transform: as(a)
        };
      case "solid":
        return {
          ...i,
          name: r.name ?? "Solid",
          type: e,
          props: {
            type: "solid",
            solid: {
              color: ar(r.defaultFill ? {
                ...r.defaultFill
              } : ai(.1, .1, .12, 1)),
              ...(r.defaultFillPaint ? {
                colorPaint: JSON.parse(JSON.stringify(r.defaultFillPaint))
              } : {})
            }
          },
          transform: {
            ...as(a)
          }
        };
      case "text":
        {
          let t = r.defaultTextStyle ?? {};
          return {
            ...i,
            name: r.name ?? "Text",
            type: e,
            props: {
              type: "text",
              text: {
                content: ar(""),
                fontFamily: t.fontFamily ?? "Inter",
                fontSize: ar(t.fontSize ?? 96),
                fontWeight: t.fontWeight ?? 600,
                ...(t.fontAxes ? {
                  fontAxes: {
                    ...t.fontAxes
                  }
                } : {}),
                ...(t.italic ? {
                  italic: !0
                } : {}),
                fill: ar(r.defaultFill ? {
                  ...r.defaultFill
                } : ai(1, 1, 1, 1)),
                ...(r.defaultFillPaint ? {
                  fillPaint: JSON.parse(JSON.stringify(r.defaultFillPaint))
                } : {}),
                ...(r.defaultStrokePaint && "path" !== r.defaultStrokePaint.type ? {
                  strokePaint: JSON.parse(JSON.stringify(r.defaultStrokePaint))
                } : {}),
                letterSpacing: ar(t.letterSpacing ?? 0),
                lineHeight: t.lineHeight ?? 1.2,
                align: t.align ?? "center",
                ...(t.verticalAlign ? {
                  verticalAlign: t.verticalAlign
                } : {}),
                ...(t.strokeOverFill ? {
                  strokeOverFill: !0
                } : {})
              }
            }
          };
        }
      case "image":
        return {
          ...i,
          name: r.name ?? "Image",
          type: e,
          props: {
            type: "image",
            image: {
              assetId: r.assetId ?? ""
            }
          }
        };
      case "video":
        return {
          ...i,
          name: r.name ?? "Video",
          type: e,
          outPoint: r.assetDuration ?? t.duration,
          props: {
            type: "video",
            video: {
              assetId: r.assetId ?? "",
              startTime: 0,
              muted: !0,
              ...al()
            }
          }
        };
      case "precomp":
        return {
          ...i,
          name: r.name ?? "Precomp",
          type: e,
          props: {
            type: "precomp",
            precomp: {
              compId: r.compId ?? "",
              timeOffset: 0,
              ...al()
            }
          }
        };
      case "audio":
        return {
          ...i,
          name: r.name ?? "Audio",
          type: e,
          outPoint: r.assetDuration ?? t.duration,
          props: {
            type: "audio",
            audio: {
              assetId: r.assetId ?? "",
              startTime: 0,
              ...al()
            }
          }
        };
    }
  }
  function au() {
    let e = r6("--panel"),
      t = e ? rz(e) : null;
    return t ? ai(t.r, t.g, t.b, 1) : ai(.047, .047, .047, 1);
  }
  function ac(e = {}) {
    return {
      id: at("comp"),
      name: e.name ?? "Comp 1",
      width: e.width ?? 1920,
      height: e.height ?? 1080,
      fps: e.fps ?? 30,
      duration: e.duration ?? 10,
      bgColor: e.bgColor ?? au(),
      motionBlur: e.motionBlur ?? {
        enabled: !0,
        shutterAngle: 180,
        shutterPhase: 0,
        samples: 16
      },
      layers: []
    };
  }
  function ad() {
    let e = ac({
      name: "Comp 1",
      duration: 10
    });
    return {
      id: at("proj"),
      name: "Untitled Project",
      compositions: [e],
      assets: [],
      activeCompId: e.id
    };
  }
  function af(e) {
    return JSON.parse(JSON.stringify(e));
  }
  function am(e, t) {
    let r = e.content.keyframes;
    if (0 === r.length) return null;
    let a = null;
    for (let e of r) if (e.time <= t + 1e-4) a = e;else break;
    return a ?? r[0];
  }
  function ah(e) {
    return {
      styleRuns: e.styleRuns ? af(e.styleRuns) : void 0,
      fontFamily: e.fontFamily,
      fontWeight: e.fontWeight,
      fontAxes: e.fontAxes ? {
        ...e.fontAxes
      } : void 0,
      italic: e.italic,
      fontSize: e.fontSize.value,
      fill: {
        ...e.fill.value
      },
      letterSpacing: e.letterSpacing.value,
      lineHeight: e.lineHeight,
      align: e.align,
      verticalAlign: e.verticalAlign,
      strokeOverFill: e.strokeOverFill,
      fillPaint: e.fillPaint ? af(e.fillPaint) : void 0,
      strokePaint: e.strokePaint ? af(e.strokePaint) : void 0
    };
  }
  function ay(e, t) {
    let r = am(e, t);
    return r ? e.styleStates?.[r.id] ?? null : null;
  }
  function ag(e, t) {
    let r = ay(e, t);
    r && (e.styleRuns = r.styleRuns ? af(r.styleRuns) : void 0, e.fontFamily = r.fontFamily, e.fontWeight = r.fontWeight, e.fontAxes = r.fontAxes ? {
      ...r.fontAxes
    } : void 0, e.italic = r.italic, e.fontSize.value = r.fontSize, e.fill.value = {
      ...r.fill
    }, e.letterSpacing.value = r.letterSpacing, e.lineHeight = r.lineHeight, e.align = r.align, e.verticalAlign = r.verticalAlign, e.strokeOverFill = r.strokeOverFill, e.fillPaint = r.fillPaint ? af(r.fillPaint) : void 0, e.strokePaint = r.strokePaint ? af(r.strokePaint) : void 0);
  }
  function ax(e, t) {
    let r = e.content.keyframes;
    if (0 === r.length) return;
    let a = r.find(e => 1e-4 > Math.abs(e.time - t));
    if (!a) {
      let i = am(e, t);
      a = {
        id: at("kf"),
        time: t,
        value: i.value,
        easing: "hold"
      }, r.push(a), r.sort((e, t) => e.time - t.time);
    }
    e.styleStates ??= {}, e.styleStates[a.id] = ah(e);
  }
  function av(e, t, r) {
    let a = e.content.keyframes.length > 0;
    a && ag(e, t), r(), a && ax(e, t);
  }
  function ab(e) {
    if (!e.styleStates) return;
    let t = new Set(e.content.keyframes.map(e => e.id));
    for (let r of Object.keys(e.styleStates)) t.has(r) || delete e.styleStates[r];
    0 === Object.keys(e.styleStates).length && (e.styleStates = void 0);
  }
  e.s(["createComposition", 0, ac, "createEmptyProject", 0, ad, "createLayer", 0, ap, "createMaskEffect", 0, ao, "defaultAudioFx", 0, al, "defaultCompBg", 0, au, "defaultTransform", 0, as, "prop", 0, ar, "uid", 0, at, "vec2", 0, aa], 17946), e.s(["captureTextState", 0, ax, "checkoutTextState", 0, ag, "cloneState", 0, af, "pruneTextStates", 0, ab, "resolveTextState", 0, ay, "snapshotTextState", 0, ah, "syncTextMutation", 0, av], 66047);
  let aS = "pinned:";
  function aP(e) {
    return `${aS}${e}`;
  }
  function aM(e) {
    return e.startsWith(aS);
  }
  function aA(e) {
    if (!aM(e)) return null;
    let t = e.slice(aS.length);
    return aR.some(e => e.id === t) ? t : null;
  }
  let aw = ["rename", "cut", "copy", "paste", "duplicate", "reset", "delete"],
    a_ = ["copy", "paste", "reset"];
  function aC(e) {
    let t = aA(e);
    if (!t) return aw;
    let r = aI(t),
      a = new Set();
    return r?.resettable === !1 && a.add("reset"), r?.transferable === !1 && (a.add("copy"), a.add("paste")), 0 === a.size ? a_ : a_.filter(e => !a.has(e));
  }
  function ak(e) {
    let t = e.props.type;
    return "audio" === t || "video" === t || "precomp" === t ? t : null;
  }
  let aR = [{
    id: "transform",
    keys: ["anchor", "position", "scale", "rotation", "opacity"],
    pathFor: (e, t) => "audio" === e.props.type ? null : `transform.${t}`
  }, {
    id: "shape",
    keys: ["path", "fill", "stroke", "strokeWidth", "gradientOffset", "cornerRadius", "points", "innerRadius", "trimStart", "trimEnd", "trimOffset", "dash", "dashGap", "dashOffset", "taperStart", "taperEnd", "taperStartWidth", "taperEndWidth", "taperStartEase", "taperEndEase"],
    geometryKeys: ["path", "points", "innerRadius", "cornerRadius"],
    pathFor: (e, t) => eZ(e) ? `props.shape.${t}` : null,
    paintKeys: ["fillPaint", "strokePaint"],
    paintOwner: e => eQ(e)
  }, {
    id: "solid",
    keys: ["color"],
    pathFor: (e, t) => "solid" === e.props.type ? `props.solid.${t}` : null,
    paintKeys: ["colorPaint"],
    paintOwner: e => "solid" === e.props.type ? e.props.solid : null
  }, {
    id: "text",
    keys: ["content", "boxSize"],
    transferable: !1,
    pathFor: (e, t) => "text" === e.props.type ? `props.text.${t}` : null,
    paintKeys: ["fillPaint", "strokePaint"],
    paintOwner: e => "text" === e.props.type ? e.props.text : null
  }, {
    id: "retime",
    keys: ["timeRemap"],
    resettable: !1,
    pathFor: (e, t) => {
      let r = ak(e);
      return r ? `props.${r}.${t}` : null;
    }
  }, {
    id: "stabilization",
    keys: ["strength"],
    resettable: !1,
    pathFor: (e, t) => "video" === e.props.type ? `props.video.tracking.stabilize.${t}` : null
  }, {
    id: "audio",
    keys: ["volume", "bass", "treble"],
    pathFor: (e, t) => {
      let r = ak(e);
      return r ? `props.${r}.${t}` : null;
    }
  }];
  function aI(e) {
    return aR.find(t => t.id === e);
  }
  function aT(e, t) {
    let r = aI(t);
    return r ? r.keys.filter(t => {
      let a = r.pathFor(e, t);
      return !!a && !!rA(e, a);
    }) : [];
  }
  function aL(e, t) {
    return aT(e, t).length > 0;
  }
  function aE(e, t) {
    let r,
      a = aI(t);
    if (!a || !1 === a.transferable) return null;
    let i = {};
    for (let r of aT(e, t)) {
      if (a.geometryKeys?.includes(r)) continue;
      let t = a.pathFor(e, r);
      if (!t) continue;
      let n = rA(e, t);
      n && (i[r] = JSON.parse(JSON.stringify(n)));
    }
    let n = a.paintOwner?.(e);
    if (n && a.paintKeys) for (let e of (r = {}, a.paintKeys)) {
      let t = n[e];
      r[e] = void 0 === t ? null : JSON.parse(JSON.stringify(t));
    }
    return Object.keys(i).length > 0 ? {
      id: t,
      props: i,
      ...(r ? {
        paints: r
      } : {})
    } : null;
  }
  function aO(e, t) {
    let r = aI(t.id);
    if (!r || !1 === r.transferable || e.locked) return 0;
    let a = 0;
    for (let [i, n] of Object.entries(t.props)) {
      if (r.geometryKeys?.includes(i)) continue;
      let t = r.pathFor(e, i);
      if (!t) continue;
      let o = rA(e, t);
      if (!o) continue;
      let l = JSON.parse(JSON.stringify(n));
      o.value = l.value, o.keyframes = l.keyframes ?? [], l.modifiers ? o.modifiers = l.modifiers : delete o.modifiers, a++;
    }
    let i = r.paintOwner?.(e);
    if (i && t.paints) for (let [e, r] of Object.entries(t.paints)) null === r ? delete i[e] : i[e] = JSON.parse(JSON.stringify(r)), a++;
    return "text" === t.id && "text" === e.props.type && a > 0 && ab(e.props.text), a;
  }
  function aU(e, t, r) {
    let a = aI(r);
    if (!a || e.locked) return 0;
    let i = 0;
    for (let n of aT(e, r)) {
      if (a.geometryKeys?.includes(n)) continue;
      let r = a.pathFor(e, n);
      if (!r) continue;
      let o = rA(e, r),
        l = a.pathFor(t, n),
        s = l ? rA(t, l) : void 0;
      o && s && (o.value = JSON.parse(JSON.stringify(s.value)), o.keyframes = [], delete o.modifiers, i++);
    }
    let n = a.paintOwner?.(e),
      o = a.paintOwner?.(t);
    if (n && a.paintKeys) for (let e of a.paintKeys) {
      let t = o?.[e];
      void 0 === t ? (void 0 !== n[e] && i++, delete n[e]) : (n[e] = JSON.parse(JSON.stringify(t)), i++);
    }
    return i;
  }
  e.s(["copyPinnedEffect", 0, aE, "hasPinnedEffect", 0, aL, "intersectCapabilities", 0, function (e) {
    if (0 === e.length) return new Set();
    let t = [...aC(e[0])];
    for (let r of e.slice(1)) {
      let e = new Set(aC(r));
      t = t.filter(t => e.has(t));
    }
    return new Set(t);
  }, "isPinnedSelectionId", 0, aM, "pastePinnedEffect", 0, aO, "pinnedIdFromSelectionId", 0, aA, "pinnedSelectionId", 0, aP, "pinnedSelectionIdsFor", 0, function (e) {
    return aR.filter(t => aL(e, t.id)).map(e => aP(e.id));
  }, "resetPinnedEffect", 0, aU], 66618);
  let az = "corner-pin";
  function aN(e) {
    return e.cornerPinMode ?? "manual";
  }
  let aB = [{
      id: "upperLeft",
      name: "Upper Left"
    }, {
      id: "upperRight",
      name: "Upper Right"
    }, {
      id: "lowerLeft",
      name: "Lower Left"
    }, {
      id: "lowerRight",
      name: "Lower Right"
    }],
    aF = {
      layerId: null,
      corners: {}
    };
  function aD(e) {
    return e.cornerPinTracking ?? aF;
  }
  function aj(e) {
    return !!e && tU(e).length === aB.length;
  }
  function aX(e) {
    let t = e.modifiers;
    return t && 0 !== t.length ? t.filter(e => "textvar" === e.type) : [];
  }
  e.s(["CORNER_PIN_CORNERS", 0, aB, "CORNER_PIN_EFFECT_ID", 0, az, "CORNER_PIN_MODES", 0, [{
    value: "manual",
    label: "Manual"
  }, {
    value: "tracker",
    label: "Video Tracker"
  }], "autoDetectCornerMapping", 0, function (e) {
    if (!aj(e)) return null;
    let t = tU(e),
      r = t.reduce((e, t) => e + t.point.x, 0) / t.length,
      a = t.reduce((e, t) => e + t.point.y, 0) / t.length,
      i = e => {
        let t = e.point.x < r,
          i = e.point.x > r,
          n = e.point.y < a,
          o = e.point.y > a;
        return n && t ? "upperLeft" : n && i ? "upperRight" : o && t ? "lowerLeft" : o && i ? "lowerRight" : null;
      },
      n = {},
      o = !0;
    for (let e of t) {
      let t = i(e);
      if (!t || n[t]) {
        o = !1;
        break;
      }
      n[t] = e.id;
    }
    if (o && aB.every(e => n[e.id])) return n;
    let l = [...t].sort((e, t) => e.point.y - t.point.y || e.point.x - t.point.x || e.id.localeCompare(t.id)),
      s = (e, t) => e.point.x - t.point.x || e.id.localeCompare(t.id),
      [p, u] = l.slice(0, 2).sort(s),
      [c, d] = l.slice(2).sort(s);
    return {
      upperLeft: p.id,
      upperRight: u.id,
      lowerLeft: c.id,
      lowerRight: d.id
    };
  }, "canAutoDetectCornerMapping", 0, aj, "cornerPinMode", 0, aN, "cornerPinTrackerLayerCandidates", 0, function (e, t) {
    return e.layers.filter(e => e.id !== t && void 0 !== tE(e));
  }, "cornerPinTrackerLayerId", 0, function (e) {
    return aD(e).layerId;
  }, "cornerPinTracking", 0, aD, "cornerTrackerBinding", 0, function (e, t) {
    let r = aD(e),
      a = r.corners[t];
    return r.layerId && a ? {
      layerId: r.layerId,
      trackerId: a
    } : null;
  }, "cornerTrackerOptionsFor", 0, function (e, t, r) {
    let {
        corners: a
      } = aD(t),
      i = new Set();
    for (let e of aB) {
      let t = a[e.id];
      e.id !== r && t && i.add(t);
    }
    return tU(e).filter(e => !i.has(e.id));
  }, "trackedCornerCount", 0, function (e) {
    let {
      layerId: t,
      corners: r
    } = aD(e);
    return t ? aB.filter(e => !!r[e.id]).length : 0;
  }], 37226);
  let aW = e => String(e).padStart(2, "0");
  function aY(e) {
    return {
      segments: [{
        rawStart: 0,
        rawEnd: e,
        dispStart: 0,
        dispEnd: e,
        atomic: !1
      }],
      rawLength: e,
      displayLength: e,
      atomicRanges: []
    };
  }
  function aH(e, t, r, a, i) {
    let n;
    if (0 === r.length || -1 === e.indexOf("<")) return {
      text: e,
      styleRuns: t,
      map: aY(e.length)
    };
    let o = new Map();
    for (let e of r) e.varName && o.set(e.varName, e);
    if (0 === o.size) return {
      text: e,
      styleRuns: t,
      map: aY(e.length)
    };
    let l = [],
      s = [],
      p = "",
      u = 0,
      c = /<([a-z]+)>/g;
    for (; null !== (n = c.exec(e));) {
      let t = o.get(n[1]);
      if (!t) continue;
      let r = n.index,
        c = r + n[0].length;
      r > u && (l.push({
        rawStart: u,
        rawEnd: r,
        dispStart: p.length,
        dispEnd: p.length + (r - u),
        atomic: !1
      }), p += e.slice(u, r));
      let d = function (e, t, r) {
        switch (e.mode) {
          case "time":
            {
              let r = tJ(e.timeOffset, t),
                a = Math.max(0, t + r);
              switch (e.timeFormat ?? "mm:ss") {
                case "hh:mm:ss":
                  {
                    let e = Math.floor(a);
                    return `${aW(Math.floor(e / 3600))}:${aW(Math.floor(e % 3600 / 60))}:${aW(e % 60)}`;
                  }
                case "ss":
                  return String(Math.floor(a));
                case "ss.d":
                  return `${Math.floor(a)}.${aW(Math.floor(a % 1 * 100))}`;
                default:
                  {
                    let e = Math.floor(a);
                    return `${aW(Math.floor(e / 60))}:${aW(e % 60)}`;
                  }
              }
            }
          case "counter":
            {
              let r = tJ(e.counterValue, t),
                a = Math.max(0, Math.min(6, e.decimals ?? 0)),
                i = r.toFixed(a);
              if (!e.separator) return i;
              let n = i.startsWith("-"),
                [o, l] = (n ? i.slice(1) : i).split(".");
              return (n ? "-" : "") + o.replace(/\B(?=(\d{3})+(?!\d))/g, ",") + (void 0 !== l ? "." + l : "");
            }
          case "frames":
            {
              let a = tJ(e.frameOffset, t),
                i = Math.max(0, Math.round(t * r + a)),
                n = Math.max(0, Math.min(10, e.padding ?? 0));
              return n > 0 ? String(i).padStart(n, "0") : String(i);
            }
        }
      }(t, a, i);
      l.push({
        rawStart: r,
        rawEnd: c,
        dispStart: p.length,
        dispEnd: p.length + d.length,
        atomic: !0
      }), s.push({
        start: p.length,
        end: p.length + d.length
      }), p += d, u = c;
    }
    if (0 === u) return {
      text: e,
      styleRuns: t,
      map: aY(e.length)
    };
    u < e.length && (l.push({
      rawStart: u,
      rawEnd: e.length,
      dispStart: p.length,
      dispEnd: p.length + (e.length - u),
      atomic: !1
    }), p += e.slice(u));
    let d = {
      segments: l,
      rawLength: e.length,
      displayLength: p.length,
      atomicRanges: s
    };
    return {
      text: p,
      styleRuns: function (e, t) {
        if (!e || 0 === e.length) return e;
        let r = [];
        for (let a of e) {
          let e = aq(t, a.start),
            i = aG(t, a.end);
          i > e && r.push({
            ...a,
            start: e,
            end: i
          });
        }
        return r;
      }(t, d),
      map: d
    };
  }
  function aq(e, t) {
    for (let r of e.segments) if (t < r.rawEnd || r.rawEnd === e.rawLength) {
      if (t <= r.rawStart) return r.dispStart;
      if (r.atomic) return t >= r.rawEnd ? r.dispEnd : r.dispStart;
      return Math.min(r.dispStart + (t - r.rawStart), r.dispEnd);
    }
    return e.displayLength;
  }
  function aG(e, t) {
    for (let r of e.segments) if (t <= r.rawEnd || r.rawEnd === e.rawLength) {
      if (t <= r.rawStart) return r.dispStart;
      if (r.atomic) return r.dispEnd;
      return Math.min(r.dispStart + (t - r.rawStart), r.dispEnd);
    }
    return e.displayLength;
  }
  function a$(e, t, r = !1) {
    for (let a of e.segments) if (t < a.dispEnd || a.dispEnd === e.displayLength) {
      if (t <= a.dispStart) return a.rawStart;
      if (a.atomic) {
        if (t >= a.dispEnd) return a.rawEnd;
        return r ? a.rawEnd : a.rawStart;
      }
      return Math.min(a.rawStart + (t - a.dispStart), a.rawEnd);
    }
    return e.rawLength;
  }
  function aJ(e) {
    let t = e.props;
    return "video" === t.type ? t.video.timeRemap : "audio" === t.type ? t.audio.timeRemap : "precomp" === t.type ? t.precomp.timeRemap : void 0;
  }
  function aV(e, t) {
    let r = aJ(e);
    return r ? Math.max(0, rO(r, t)) : null;
  }
  e.s(["displaySelectionFromRaw", 0, function (e, t) {
    return {
      start: aq(e, t.start),
      end: aG(e, t.end)
    };
  }, "displayToRaw", 0, a$, "expandTextVariables", 0, aH, "rawSelectionFromDisplay", 0, function (e, t) {
    let r = function (e, t, r) {
      let a = Math.min(t, r),
        i = Math.max(t, r);
      for (let t of e.atomicRanges) a > t.start && a < t.end && (a = t.start), i > t.start && i < t.end && (i = t.end);
      return {
        start: a,
        end: i
      };
    }(e, t.start, t.end);
    return {
      start: a$(e, r.start, !1),
      end: a$(e, r.end, !0)
    };
  }, "snapDisplayCaret", 0, function (e, t, r = 0) {
    let a = function (e, t) {
      for (let r of e.atomicRanges) if (t > r.start && t < r.end) return r;
      return null;
    }(e, t);
    return a ? r > 0 ? a.end : r < 0 || t - a.start <= a.end - t ? a.start : a.end : t;
  }, "snapRawCaret", 0, function (e, t, r = 0) {
    let a = function (e, t) {
      for (let r of e.segments) if (r.atomic && t > r.rawStart && t < r.rawEnd) return {
        start: r.rawStart,
        end: r.rawEnd
      };
      return null;
    }(e, t);
    return a ? r > 0 ? a.end : r < 0 || t - a.start <= a.end - t ? a.start : a.end : t;
  }, "snapRawSelection", 0, function (e, t, r) {
    let a = Math.min(t, r),
      i = Math.max(t, r);
    for (let t of e.segments) t.atomic && (a > t.rawStart && a < t.rawEnd && (a = t.rawStart), i > t.rawStart && i < t.rawEnd && (i = t.rawEnd));
    return {
      start: a,
      end: i
    };
  }, "variablesOf", 0, aX], 42889), e.s(["precompSourceTime", 0, function (e, t, r) {
    return aV(e, r) ?? r - e.inPoint + t;
  }, "quantizeNestedTime", 0, function (e, t, r) {
    let a = Math.min(t > 0 ? t : 1 / 0, r > 0 ? r : 1 / 0);
    return Number.isFinite(a) ? Math.floor(e * a + 1e-6) / a : e;
  }, "remappedSourceSpeed", 0, function (e, t) {
    let r = aJ(e);
    if (!r) return null;
    let a = 1 / 120,
      i = rO(r, t - 1 / 120);
    return (rO(r, t + a) - i) / (2 * a);
  }, "remappedSourceTime", 0, aV, "timeRemapOf", 0, aJ], 8439);
  let aZ = new WeakMap();
  function aK(e) {
    let t = Math.max(0, Math.min(100, Math.round(e.smooth ?? 0)));
    if (0 === t) return e.samples;
    let r = aZ.get(e.samples);
    if (r && r.smooth === t) return r.result;
    let a = function (e, t, r = .5) {
      let a = {
        ...e
      };
      if (t <= 0 || r <= 0) return a;
      let i = Object.keys(e).map(Number).filter(t => e[t]?.ok).sort((e, t) => e - t),
        n = [];
      for (let e of i) {
        let t = n[n.length - 1];
        t && e === t[t.length - 1] + 1 ? t.push(e) : n.push([e]);
      }
      for (let i of n) {
        let n = i.length;
        if (n < 3) continue;
        let o = i.map(t => e[t].x),
          l = i.map(t => e[t].y),
          s = i.map((t, r) => 0 === r || r === n - 1 || 1 === e[t].m);
        if (s.every(Boolean)) continue;
        let p = o,
          u = l;
        for (let e = 0; e < t; e++) {
          let e = p.slice(),
            t = u.slice();
          for (let a = 1; a < n - 1; a++) s[a] || (e[a] = p[a] + r * ((p[a - 1] + p[a + 1]) * .5 - p[a]), t[a] = u[a] + r * ((u[a - 1] + u[a + 1]) * .5 - u[a]));
          p = e, u = t;
        }
        for (let t = 0; t < n; t++) {
          if (s[t]) continue;
          let r = i[t];
          a[r] = {
            ...e[r],
            x: p[t],
            y: u[t]
          };
        }
      }
      return a;
    }(e.samples, t, .5);
    return aZ.set(e.samples, {
      smooth: t,
      result: a
    }), a;
  }
  e.s(["SMOOTH_MAX", 0, 100, "effectiveSamples", 0, aK], 62772);
  let aQ = [1, 0, 0, 1, 0, 0];
  function a0(e, t) {
    if ("video" !== e.props.type) return 0;
    let r = aV(e, t);
    return null !== r ? r : t - e.inPoint + e.props.video.startTime;
  }
  function a1(e) {
    return tO(e);
  }
  function a2(e, t, r) {
    let a = aK(e),
      i = Math.floor(t),
      n = Math.ceil(t),
      o = a[i],
      l = a[n];
    if (o?.ok && l?.ok) {
      let e = t - i;
      return {
        x: o.x + (l.x - o.x) * e,
        y: o.y + (l.y - o.y) * e
      };
    }
    if (o?.ok) return {
      x: o.x,
      y: o.y
    };
    if (l?.ok) return {
      x: l.x,
      y: l.y
    };
    let s = r ?? a1(e);
    if (0 === s.length) return {
      ...e.point
    };
    let p = s[0];
    for (let e of s) {
      if (e > t) break;
      p = e;
    }
    let u = a[p];
    return {
      x: u.x,
      y: u.y
    };
  }
  function a3(e, t, r) {
    return z(a0(e, r), t.fps);
  }
  function a5(e, t) {
    return [1, 0, 0, 1, e, t];
  }
  function a4(e, t) {
    let r = e.sourceSize;
    return r ? {
      x: t.x - r.x / 2,
      y: t.y - r.y / 2
    } : t;
  }
  function a6(e, t) {
    let r = tE(e),
      a = r?.stabilize;
    if (!r || !a || !a.enabled) return null;
    let i = r.trackers.find(e => e.id === a.positionTrackerId);
    return i && 0 !== a1(i).length ? a9(r, a, i, a3(e, r, t)) : null;
  }
  function a9(e, t, r, a, i) {
    let n = e => i?.get(e.id) ?? a1(e),
      o = t.referenceFrame,
      l = a2(r, a, i?.get(r.id)),
      s = a2(r, o, i?.get(r.id)),
      p = t.axes ?? "both",
      u = (e, t) => ["vertical" === p ? 0 : e, "horizontal" === p ? 0 : t];
    if ("position" === t.type) {
      let [e, t] = u(s.x - l.x, s.y - l.y);
      return a5(e, t);
    }
    let c = e.trackers.find(e => e.id === t.rotationTrackerId),
      d = "position-rotation-scale" === t.type ? e.trackers.find(e => e.id === t.scaleTrackerId) ?? c : null,
      f = 0;
    if (c && c.id !== r.id && n(c).length > 0) {
      let e = a2(c, a, i?.get(c.id)),
        t = a2(c, o, i?.get(c.id)),
        r = {
          x: e.x - l.x,
          y: e.y - l.y
        },
        n = {
          x: t.x - s.x,
          y: t.y - s.y
        };
      Math.hypot(r.x, r.y) > 1e-6 && Math.hypot(n.x, n.y) > 1e-6 && (f = Math.atan2(n.y, n.x) - Math.atan2(r.y, r.x));
    }
    let m = 1;
    if (d && d.id !== r.id && n(d).length > 0) {
      let e = a2(d, a, i?.get(d.id)),
        t = a2(d, o, i?.get(d.id)),
        r = Math.hypot(e.x - l.x, e.y - l.y),
        n = Math.hypot(t.x - s.x, t.y - s.y);
      r > 1e-6 && n > 1e-6 && (m = n / r);
    }
    let h = a4(e, l),
      y = a4(e, s),
      g = Math.cos(f) * m,
      x = Math.sin(f) * m,
      [v, b] = u(y.x - (g * h.x - x * h.y), y.y - (x * h.x + g * h.y));
    return [g, x, -x, g, v, b];
  }
  function a8(e) {
    let t = tE(e)?.stabilize;
    return !!t?.enabled && !!t.scaleToFit;
  }
  let a7 = {
      scale: 1,
      center: {
        x: 0,
        y: 0
      }
    },
    ie = new WeakMap();
  function it(e, t = 1) {
    let r = tE(e),
      a = r?.stabilize;
    if (!r || !a?.enabled || !a.scaleToFit) return a7;
    let i = Number.isFinite(t) ? Math.max(0, Math.min(1, t)) : 0;
    if (i <= 0) return a7;
    let n = ie.get(r);
    n || (n = new Map(), ie.set(r, n));
    let o = n.get(i);
    if (o) return o;
    let l = function (e, t, r) {
      var a;
      let i,
        n,
        o,
        l = e.sourceSize,
        s = e.trackers.find(e => e.id === t.positionTrackerId);
      if (!l || !Number.isFinite(l.x) || !Number.isFinite(l.y) || l.x <= 0 || l.y <= 0 || !s) return a7;
      let p = {
          scale: 8,
          center: {
            x: 0,
            y: 0
          }
        },
        u = new Map(),
        c = [s];
      if ("position" !== t.type) {
        let r = e.trackers.find(e => e.id === t.rotationTrackerId);
        if (r && c.push(r), "position-rotation-scale" === t.type) {
          let r = e.trackers.find(e => e.id === t.scaleTrackerId);
          r && c.push(r);
        }
      }
      let d = 1 / 0,
        f = -1 / 0;
      for (let e of c) {
        let t = a1(e);
        u.set(e.id, t), t.length > 0 && (d = Math.min(d, t[0]), f = Math.max(f, t[t.length - 1]));
      }
      if ((u.get(s.id)?.length ?? 0) === 0 || !Number.isFinite(d)) return a7;
      let m = l.x / 2,
        h = l.y / 2,
        y = [{
          x: -m,
          y: -h
        }, {
          x: m,
          y: -h
        }, {
          x: m,
          y: h
        }, {
          x: -m,
          y: h
        }];
      for (let a = d; a <= f; a++) {
        let n = a9(e, t, s, a, u),
          [o, l, c, d, f, g] = r >= 1 ? n : n.map((e, t) => aQ[t] + (e - aQ[t]) * r);
        if (![o, l, c, d, f, g].every(Number.isFinite) || o * d - l * c < 1e-9) return p;
        let x = y.map(e => ({
          x: (o * e.x + c * e.y + f) / m,
          y: (l * e.x + d * e.y + g) / h
        }));
        if (i) for (let e of ir(x)) i = ia(i, e);else i = x;
        if (i.length < 3) return p;
      }
      if (!i) return a7;
      let g = ir(i),
        x = e => {
          let t = i;
          for (let r of g) if (!(t = ia(t, {
            ...r,
            limit: r.limit - e * (Math.abs(r.x) + Math.abs(r.y))
          })).length) break;
          return t;
        },
        v = 0,
        b = 1,
        S = x(1);
      if (S.length) v = b;else {
        S = i;
        for (let e = 0; e < 40; e++) {
          let e = (v + b) / 2,
            t = x(e);
          t.length ? (v = e, S = t) : b = e;
        }
      }
      let P = (n = (a = S).map(e => e.x), {
        x: (Math.min(...n) + Math.max(...n)) / 2,
        y: (Math.min(...(o = a.map(e => e.y))) + Math.max(...o)) / 2
      });
      return g.some(e => e.x * P.x + e.y * P.y + v * (Math.abs(e.x) + Math.abs(e.y)) > e.limit + 1e-10) && (P = S.reduce((e, t) => ({
        x: e.x + t.x / S.length,
        y: e.y + t.y / S.length
      }), {
        x: 0,
        y: 0
      })), {
        scale: Math.min(8, 1 / Math.max(v, 1e-12)),
        center: {
          x: P.x * m,
          y: P.y * h
        }
      };
    }(r, a, i);
    return n.size >= 32 && n.delete(n.keys().next().value), n.set(i, l), l;
  }
  function ir(e) {
    let t = [];
    for (let r = 0; r < e.length; r++) {
      let a = e[r],
        i = e[(r + 1) % e.length],
        n = Math.hypot(i.x - a.x, i.y - a.y);
      if (n < 1e-12) continue;
      let o = (i.y - a.y) / n,
        l = (a.x - i.x) / n;
      t.push({
        x: o,
        y: l,
        limit: o * a.x + l * a.y
      });
    }
    return t;
  }
  function ia(e, t) {
    let r = [];
    for (let a = 0; a < e.length; a++) {
      let i = e[a],
        n = e[(a + 1) % e.length],
        o = t.x * i.x + t.y * i.y - t.limit,
        l = t.x * n.x + t.y * n.y - t.limit;
      if (o <= 0 && r.push(i), o <= 0 != l <= 0) {
        let e = o / (o - l);
        r.push({
          x: i.x + (n.x - i.x) * e,
          y: i.y + (n.y - i.y) * e
        });
      }
    }
    return r;
  }
  function ii(e, t, r) {
    let a = "string" == typeof t ? {
        trackerId: t
      } : t,
      i = tE(e),
      n = i?.trackers.find(e => e.id === a.trackerId);
    if (!i || !n) return aQ;
    let o = a3(e, i, r),
      l = a2(n, o),
      s = a4(i, l),
      p = a.mode ?? "position",
      u = "position" !== p && a.secondaryTrackerId && a.secondaryTrackerId !== a.trackerId ? i.trackers.find(e => e.id === a.secondaryTrackerId) : void 0;
    if (!u) return a5(s.x, s.y);
    let c = function (e, t) {
      let r = new Set(a1(t));
      for (let t of a1(e)) if (r.has(t)) return t;
      return null;
    }(n, u);
    if (null === c) return a5(s.x, s.y);
    let d = a2(n, c),
      f = a2(u, c),
      m = a2(u, o),
      h = {
        x: f.x - d.x,
        y: f.y - d.y
      },
      y = {
        x: m.x - l.x,
        y: m.y - l.y
      },
      g = Math.hypot(h.x, h.y),
      x = Math.hypot(y.x, y.y);
    if (g < 1e-6 || x < 1e-6) return a5(s.x, s.y);
    let v = Math.atan2(y.y, y.x) - Math.atan2(h.y, h.x),
      b = "position-rotation-scale" === p ? x / g : 1,
      S = Math.cos(v) * b,
      P = Math.sin(v) * b;
    return [S, P, -P, S, s.x, s.y];
  }
  e.s(["stabilizationFit", 0, it, "stabilizationMatrixAt", 0, a6, "stabilizationScalesToFit", 0, a8, "trackedFrames", 0, a1, "trackerDisplayPoint", 0, function (e, t) {
    let r = aK(e)[t];
    return r?.ok ? {
      x: r.x,
      y: r.y
    } : Object.keys(e.samples).length > 0 ? a2(e, t) : {
      ...e.point
    };
  }, "trackerParentMatrixAt", 0, ii, "trackerSourceValueAt", 0, function (e, t, r) {
    let a = tE(e);
    if (!a) return null;
    if (tF(t)) return {
      x: 0,
      y: 0
    };
    let i = tX(e, t);
    return i ? a2(i, a3(e, a, r)) : null;
  }, "videoSourceTime", 0, a0], 74699);
  let io = (e, t) => ({
    p: {
      x: e,
      y: t
    },
    in: {
      x: 0,
      y: 0
    },
    out: {
      x: 0,
      y: 0
    }
  });
  function il(e, t, r, a = {}) {
    let i = Math.max(2, r.x),
      n = Math.max(2, r.y),
      o = i / 2,
      l = n / 2;
    switch (e) {
      case "rectangle":
        return {
          closed: !0,
          vertices: [io(t.x - o, t.y - l), io(t.x + o, t.y - l), io(t.x + o, t.y + l), io(t.x - o, t.y + l)]
        };
      case "ellipse":
        {
          let e = t.x,
            r = t.y,
            a = .5522847498307936 * o,
            i = .5522847498307936 * l;
          return {
            closed: !0,
            vertices: [{
              p: {
                x: e,
                y: r - l
              },
              in: {
                x: -a,
                y: 0
              },
              out: {
                x: a,
                y: 0
              }
            }, {
              p: {
                x: e + o,
                y: r
              },
              in: {
                x: 0,
                y: -i
              },
              out: {
                x: 0,
                y: i
              }
            }, {
              p: {
                x: e,
                y: r + l
              },
              in: {
                x: a,
                y: 0
              },
              out: {
                x: -a,
                y: 0
              }
            }, {
              p: {
                x: e - o,
                y: r
              },
              in: {
                x: 0,
                y: i
              },
              out: {
                x: 0,
                y: -i
              }
            }]
          };
        }
      case "polygon":
      case "star":
        {
          let r = Math.min(o, l),
            i = Math.max(3, Math.round(a.points ?? 5)),
            n = 2 * Math.PI / i,
            s = (a.phaseDeg ?? 0) * Math.PI / 180,
            p = [],
            u = r * Math.min(.95, Math.max(.05, a.innerRatio ?? .5));
          for (let a = 0; a < i; a++) {
            let i = -Math.PI / 2 + s + a * n;
            if (p.push(io(t.x + r * Math.cos(i), t.y + r * Math.sin(i))), "star" === e) {
              let e = i + n / 2;
              p.push(io(t.x + u * Math.cos(e), t.y + u * Math.sin(e)));
            }
          }
          return {
            closed: !0,
            vertices: p
          };
        }
    }
  }
  e.s(["shapeToBezierPath", 0, il], 78898);
  var is = e.i(93368),
    ip = e.i(35848);
  function iu(e, t, r) {
    let a = (e, t = 0) => {
      let a = r[e];
      return "number" == typeof a && Number.isFinite(a) ? a : t;
    };
    switch (t) {
      case "inflate":
        return function (e, t) {
          let r = t / 100;
          if (1e-6 > Math.abs(r)) return e;
          let a = Math.max(0, 1 - Math.abs(r)),
            i = iA(e);
          return iM(e, (e, t, n) => {
            if (e.length < 2) return e;
            let o = function (e) {
                let t = 0,
                  r = 0;
                for (let a of e) t += a.p.x, r += a.p.y;
                return {
                  x: t / e.length,
                  y: r / e.length
                };
              }(e),
              l = i.has(n) ? -r : r;
            return e.map(e => {
              let t = im(id(e.p, o), l);
              return ib({
                ...e.p
              }, ic(im(e.in, a), t), ic(im(e.out, a), t));
            });
          });
        }(e, a("amount"));
      case "offset-path":
        return function e(t, r, a = 4, i = 1, n = 0, o = !0) {
          let l = Math.max(1, Math.round(i)),
            s = Math.round(n);
          if (1e-6 > Math.abs(r)) return t;
          if (l > 1 || 0 !== s) {
            let i = [];
            for (let n = 1; n <= l; n++) {
              let l = n + s;
              for (let n of tw(0 === l ? t : e(t, r * l, a, 1, 0, o))) i.push({
                closed: n.closed,
                vertices: n.vertices
              });
            }
            return t_(t, i);
          }
          if (o && tw(t).filter(e => e.closed && e.vertices.length >= 3).length > 1) return function (t, r, a) {
            let i = tw(t),
              n = i.filter(e => e.closed && e.vertices.length >= 3),
              o = n.map(e => iU(e.vertices)),
              l = {
                x: Math.min(...o.map(e => e.minX)),
                y: Math.min(...o.map(e => e.minY))
              },
              s = Math.max(1, Math.abs(r), Math.max(...o.map(e => e.maxX)) - l.x, Math.max(...o.map(e => e.maxY)) - l.y),
              p = Math.max(1e-7, 1e-9 * s),
              u = Math.max(.001, Math.min(.1, s / 1e4, Math.abs(r) / 50)),
              c = 1e8 / s,
              d = n.map(e => iz(e.vertices, u, p).map(({
                p: e
              }) => ({
                X: Math.round((e.x - l.x) * c),
                Y: Math.round((e.y - l.y) * c)
              }))),
              f = "evenodd" === t.fillRule ? ip.default.PolyFillType.pftEvenOdd : ip.default.PolyFillType.pftNonZero,
              m = new ip.default.Clipper();
            m.AddPaths(d, ip.default.PolyType.ptSubject, !0);
            let h = [];
            m.Execute(ip.default.ClipType.ctUnion, h, f, f);
            let y = new ip.default.ClipperOffset(Math.max(1, a), u * c);
            y.AddPaths(h, ip.default.JoinType.jtMiter, ip.default.EndType.etClosedPolygon);
            let g = [];
            y.Execute(g, r * c);
            let x = [];
            if (g.length) {
              let e = iA(t);
              for (let [t, n] of i.entries()) {
                if (!n.closed || n.vertices.length < 3) continue;
                let i = iw(n.vertices, !0, e.has(t) ? -r : r, a, iP(n.vertices) > 0 ? -1 : 1),
                  o = iP(n.vertices) > 0 === e.has(t);
                x.push({
                  closed: !0,
                  vertices: o ? [...i].reverse().map(e => ({
                    p: e.p,
                    in: e.out,
                    out: e.in
                  })) : i
                });
              }
            }
            let v = 2 * u + Math.max(.02, Math.min(1, .01 * Math.abs(r))),
              b = g.flatMap(e => {
                let t = iF(e.map(e => ({
                  x: e.X / c + l.x,
                  y: e.Y / c + l.y
                })), p);
                return t.length < 3 || Math.abs(iD(t)) <= p * p ? [] : [{
                  closed: !0,
                  vertices: iX(t, x, {
                    tolerance: v,
                    epsilon: p
                  })
                }];
              });
            for (let t of i) (!t.closed || t.vertices.length < 3) && b.push(...tw(e(t, r, a, 1, 0, !0)));
            return t_(t, b);
          }(t, r, a);
          let p = [],
            u = iA(t);
          for (let [e, i] of tw(t).entries()) {
            let t = i.vertices,
              n = i.closed;
            if (t.length < 2) {
              p.push({
                closed: n,
                vertices: t
              });
              continue;
            }
            let l = n && iP(t) > 0 ? -1 : 1,
              s = u.has(e) ? -r : r,
              c = iw(t, n, s, a, l);
            if (!(c.length < (n ? 3 : 2))) for (let e of o ? n ? function (e, t, r, a) {
              let i;
              if (e.length < 3) return [e];
              let n = iU(e),
                o = Math.max(1, n.maxX - n.minX, n.maxY - n.minY),
                l = Math.max(1e-5, 1e-7 * o),
                s = Math.max(.05, Math.min(.75, o / 1400)),
                p = iz(e, s, l);
              if (p.length < 3) return [e];
              let u = iP(t),
                c = u > 0 ? 1 : -1,
                d = null,
                f = () => (d || (d = iz(t, s, l)), d),
                m = null,
                h = () => (null === m && (m = Math.abs(u) > o * o * 1e-6 && !iB(f(), l)), m),
                y = iB(p, l);
              if (r < 0 && h()) {
                let t = f().map(e => e.p),
                  i = 2 * s + Math.max(.02, Math.min(1, .01 * Math.abs(r)));
                if (y || p.some(({
                  p: e
                }) => !iT(e, t) || function (e, t) {
                  let r = 1 / 0;
                  for (let a = 0; a < t.length; a++) {
                    let i = t[a],
                      n = id(t[(a + 1) % t.length], i),
                      o = n.x * n.x + n.y * n.y,
                      l = o < 1e-12 ? 0 : Math.max(0, Math.min(1, iy(id(e, i), n) / o));
                    r = Math.min(r, iG(e, ic(i, im(n, l))));
                  }
                  return r;
                }(e, t) < Math.abs(r) - i)) return function (e, t, r, a, i, n) {
                  let o = e[0],
                    l = Math.max(1, Math.abs(r), ...e.map(e => iG(e, o))),
                    s = 1e7 / l,
                    p = e.map(e => ({
                      X: Math.round((e.x - o.x) * s),
                      Y: Math.round((e.y - o.y) * s)
                    })),
                    u = new ip.default.ClipperOffset(Math.max(1, a), i * s);
                  u.AddPath(p, ip.default.JoinType.jtMiter, ip.default.EndType.etClosedPolygon);
                  let c = [];
                  return u.Execute(c, r * s), c.flatMap(r => {
                    let a = iF(r.map(e => ({
                      x: e.X / s + o.x,
                      y: e.Y / s + o.y
                    })), n);
                    if (a.length < 3 || iO(a, l)) return [];
                    0 > iD(e) && a.reverse();
                    let p = ij(a, t, i, n);
                    return p.length >= 3 ? [p] : [];
                  });
                }(t, e, r, a, s, l);
              }
              if (!y) return (iD(p.map(e => e.p)) > 0 ? 1 : -1) !== c && h() ? [] : [e];
              let g = iF(p.map(e => e.p), l);
              if (g.length < 3) return [];
              try {
                let e = [];
                for (let t of h() ? function (e, t) {
                  let r = e.length,
                    a = Array.from({
                      length: r
                    }, () => []);
                  for (let i = 0; i < r; i++) {
                    let n = e[i].p,
                      o = e[(i + 1) % r].p;
                    for (let l = i + 1; l < r; l++) {
                      if (l === i + 1 || 0 === i && l === r - 1) continue;
                      let s = iE(n, o, e[l].p, e[(l + 1) % r].p, t);
                      s && (a[i].push({
                        t: s.t,
                        p: s.p
                      }), a[l].push({
                        t: s.u,
                        p: s.p
                      }));
                    }
                  }
                  let i = [];
                  for (let t = 0; t < r; t++) for (let r of (i.push(e[t].p), a[t].sort((e, t) => e.t - t.t), a[t])) i.push(r.p);
                  let n = Math.max(t, 1e-9),
                    o = e => `${Math.round(e.x / n)}:${Math.round(e.y / n)}`,
                    l = [],
                    s = [],
                    p = new Map();
                  for (let e of i) {
                    let t = o(e),
                      r = p.get(t);
                    if (void 0 === r) {
                      p.set(t, s.length), s.push(e);
                      continue;
                    }
                    let a = s.slice(r);
                    for (let e = r; e < s.length; e++) p.delete(o(s[e]));
                    s.length = r, p.set(t, r), s.push(e), a.length >= 3 && l.push(a);
                  }
                  return s.length >= 3 && l.push(s), l;
                }(p, l) : []) {
                  let r = iF(t, l);
                  if (r.length < 3 || iO(r, o)) continue;
                  let a = function (e) {
                    let t = e.length;
                    for (let r = 0; r < t; r++) {
                      let a = e[(r - 1 + t) % t],
                        i = e[(r + 1) % t],
                        n = {
                          x: (e[r].x + (a.x + i.x) / 2) / 2,
                          y: (e[r].y + (a.y + i.y) / 2) / 2
                        };
                      if (iT(n, e)) return n;
                    }
                    return null;
                  }(r);
                  a && e.push({
                    points: r,
                    inside: a,
                    sign: iD(r) > 0 ? 1 : -1
                  });
                }
                if (e.some(e => e.sign !== c)) {
                  let t = function (e, t) {
                    let r = e.map((t, r) => e.map((e, a) => r !== a && iT(e.inside, t.points))),
                      a = e.map((e, t) => r.reduce((e, r) => e + +!!r[t], 0)),
                      i = [];
                    for (let n = 0; n < e.length; n++) {
                      let o = e[n].sign * t;
                      for (let a = 0; a < e.length; a++) a !== n && r[a][n] && (o += e[a].sign * t);
                      if (o <= 0) continue;
                      let l = e.map((e, t) => ({
                          loop: e,
                          j: t
                        })).filter(({
                          j: e
                        }) => e !== n && r[n][e] && a[e] === a[n] + 1),
                        s = [[iL(e[n].points)]];
                      l.length && (s = is.default.difference(s, ...l.map(({
                        loop: e
                      }) => [iL(e.points)]))), s.length && i.push(s);
                    }
                    return i;
                  }(e, c);
                  if (!t.length) return [];
                  i = is.default.union(t[0], ...t.slice(1));
                } else i = is.default.union([iL(g)]);
              } catch {
                return [e];
              }
              let x = [];
              for (let t of i) {
                let r = !1;
                for (let [a, i] of t.entries()) {
                  let t = iF(i.map(([e, t]) => ({
                    x: e,
                    y: t
                  })), l);
                  if (t.length < 3 || iO(t, o)) {
                    0 === a && (r = !0);
                    continue;
                  }
                  if (a > 0 && r) continue;
                  let n = ij(t, e, s, l);
                  n.length >= 3 && x.push(n);
                }
              }
              return x;
            }(c, t, s, a) : function (e, t) {
              if (e.length < 3) return [e];
              let r = iU(e),
                a = Math.max(1, r.maxX - r.minX, r.maxY - r.minY),
                i = Math.max(1e-5, 1e-7 * a),
                n = Math.max(.05, Math.min(.75, a / 1400)),
                o = iz(e, n, i, !1);
              if (o.length < 4 || !iB(o, i, !1) || iB(iz(t, n, i, !1), i, !1)) return [e];
              let l = function (e, t) {
                let r = e;
                for (let e = 0; e < 64; e++) {
                  let e = function (e, t) {
                    let r = e.length - 2;
                    for (let o = 0; o <= r; o++) {
                      let l = e[o].p,
                        s = e[o + 1].p;
                      for (let p = r; p >= o + 2; p--) {
                        let r = iE(l, s, e[p].p, e[p + 1].p, t);
                        if (r) {
                          var a, i, n;
                          return {
                            i: o,
                            j: p,
                            at: (a = e[o], i = e[o + 1], n = r.t, {
                              p: r.p,
                              seg: a.seg,
                              t: a.seg === i.seg ? a.t + (i.t - a.t) * n : a.t
                            })
                          };
                        }
                      }
                    }
                    return null;
                  }(r, t);
                  if (!e) break;
                  let a = r.slice(0, e.i + 1);
                  a.push(e.at);
                  for (let t = e.j + 1; t < r.length; t++) a.push(r[t]);
                  if (a.length >= r.length) break;
                  r = a;
                }
                return r;
              }(o, i);
              if (l.length < 2) return [];
              let s = iF(l.map(e => e.p), i, !1);
              if (s.length < 2) return [];
              let p = ij(s, e, n, i, !1);
              return p.length >= 2 ? [p] : [];
            }(c, t) : [c]) e.length >= (n ? 3 : 2) && p.push({
              closed: n,
              vertices: e
            });
          }
          return t_(t, p);
        }(e, a("amount"), a("miterLimit", 4), a("copies", 1), a("copyOffset", 0), a("union", 1) > .5);
      case "swiggle":
        return function (e, t) {
          let {
            amount: r,
            detail: a,
            phase: i,
            seed: n,
            corner: o
          } = t;
          if (1e-6 > Math.abs(r)) return e;
          let l = Math.max(.05, a),
            s = i / 360,
            p = tw(e).map((e, t) => {
              let a = e.vertices;
              if (a.length < 2) return {
                closed: e.closed,
                vertices: a
              };
              let i = a.length,
                p = e.closed ? i : i - 1,
                u = [],
                c = 0;
              for (let e = 0; e < p; e++) {
                let t = iS(a[e], a[(e + 1) % i]),
                  r = ih(id(t[3], t[0])) + ih(id(t[1], t[0])) + ih(id(t[3], t[2]));
                u.push(r), c += r;
              }
              let d = Math.max(.5, 100 / l / 6),
                f = c / d;
              f > 8e3 && (d *= f / 8e3);
              let m = [];
              for (let e = 0; e < p; e++) {
                let t = iS(a[e], a[(e + 1) % i]),
                  r = Math.max(3, Math.ceil(u[e] / d));
                for (let e = 0; e < r; e++) m.push(iZ(t, e / r));
              }
              if (e.closed || m.push({
                ...a[i - 1].p
              }), m.length < 3) return {
                closed: e.closed,
                vertices: a
              };
              let h = [0];
              for (let e = 1; e < m.length; e++) h.push(h[e - 1] + ih(id(m[e], m[e - 1])));
              let y = h[h.length - 1];
              if (e.closed && (y += ih(id(m[0], m[m.length - 1]))), y < 1e-6) return {
                closed: e.closed,
                vertices: a
              };
              let g = y / 100 * l,
                x = e.closed ? Math.max(1, Math.round(g)) : Math.max(.001, g),
                v = 65537 * Math.round(n) + 9176 * t | 0,
                b = m.map((t, a) => {
                  var i, n;
                  let o = e.closed || a > 0 ? m[(a - 1 + m.length) % m.length] : t,
                    l = ig(ix(id(e.closed || a < m.length - 1 ? m[(a + 1) % m.length] : t, o)));
                  return ic(t, im(l, r * ((iK(i = h[a] / y, x, s, v, n = e.closed) + .5 * iK(i, 2 * x, 1.7 * s + 13, v + 7919, n)) / 1.5)));
                });
              if (o) return {
                closed: e.closed,
                vertices: b.map(e => ib(e, {
                  x: 0,
                  y: 0
                }, {
                  x: 0,
                  y: 0
                }))
              };
              let S = b.length;
              return {
                closed: e.closed,
                vertices: b.map((t, r) => {
                  let a = e.closed || r > 0,
                    i = e.closed || r < S - 1,
                    n = a ? b[(r - 1 + S) % S] : t,
                    o = im(id(i ? b[(r + 1) % S] : t, n), 1 / 6);
                  return ib(t, im(o, -1), o);
                })
              };
            });
          return t_(e, p);
        }(e, {
          amount: a("amount"),
          detail: a("detail", 3),
          phase: a("phase"),
          seed: a("seed"),
          corner: a("points") > .5
        });
      case "wave-path":
        return function (e, t) {
          let {
            amount: r,
            wavelength: a,
            shape: i,
            phase: n,
            corner: o
          } = t;
          if (1e-6 > Math.abs(r)) return e;
          let l = Math.max(1, a),
            s = n / 360,
            p = function (e) {
              let t = tw(e),
                r = t.map(() => 1),
                a = t.flatMap((e, t) => e.closed && e.vertices.length >= 3 ? [t] : []);
              if (a.length < 2) return r;
              let i = iA(e),
                n = e => iP(t[e].vertices) > 0 !== i.has(e),
                o = n(a.find(e => !i.has(e)) ?? a[0]);
              for (let e of a) r[e] = n(e) === o ? 1 : -1;
              return r;
            }(e),
            u = tw(e).map((e, t) => {
              var a, n;
              let u,
                c = e.vertices;
              if (c.length < 2) return {
                closed: e.closed,
                vertices: c
              };
              let d = r * p[t],
                f = function (e, t) {
                  let r = e.length,
                    a = t ? r : r - 1,
                    i = [];
                  for (let t = 0; t < a; t++) {
                    let a = iS(e[t], e[(t + 1) % r]),
                      n = Math.max(8, Math.min(256, Math.ceil((ih(id(a[1], a[0])) + ih(id(a[2], a[1])) + ih(id(a[3], a[2]))) / 2)));
                    for (let e = 0; e < n; e++) i.push(iZ(a, e / n));
                  }
                  if (t || i.push({
                    ...e[r - 1].p
                  }), i.length < 2) return null;
                  let n = [0];
                  for (let e = 1; e < i.length; e++) n.push(n[e - 1] + ih(id(i[e], i[e - 1])));
                  let o = n[n.length - 1];
                  return (t && (o += ih(id(i[0], i[i.length - 1]))), o < 1e-6) ? null : {
                    pts: i,
                    cum: n,
                    total: o,
                    closed: t
                  };
                }(c, e.closed);
              if (!f) return {
                closed: e.closed,
                vertices: c
              };
              let {
                  total: m
                } = f,
                h = Math.min(e.closed ? Math.max(1, Math.round(m / l)) : Math.max(.001, m / l), 1e3),
                y = function (e, t, r, a, i) {
                  let n = Math.max(4, Math.min(16, 4 * Math.floor(8e3 / Math.max(1, t) / 4))),
                    o = 1 / Math.max(1e-6, t * n),
                    l = [],
                    s = Math.ceil(a * n),
                    p = Math.ceil((t + a) * n);
                  for (let e = s; e < p; e++) {
                    let r = (e / n - a) / t;
                    r < -1e-12 || r > 1 + 1e-12 || l.push(Math.min(1, Math.max(0, r)));
                  }
                  if (i || l.push(0, 1), 1 === r || 3 === r) {
                    let e = 1 === r ? .5 : 1,
                      i = Math.floor(a / e) - 1,
                      n = Math.ceil((t + a) / e) + 1,
                      s = 1e-4 * o;
                    for (let r = i; r <= n; r++) {
                      let i = (r * e - a) / t;
                      i <= 1e-9 || i >= 1 - 1e-9 || l.push(i - s, i + s);
                    }
                  }
                  l.sort((e, t) => e - t);
                  let u = 1e-6 * o;
                  return l.filter((e, t) => 0 === t || e - l[t - 1] > u).map(t => {
                    let r = function (e, t) {
                      let {
                          pts: r,
                          cum: a,
                          total: i,
                          closed: n
                        } = e,
                        o = Math.max(0, Math.min(1, t)) * i,
                        l = r.length - 1,
                        s = 0,
                        p = l;
                      for (; s < p;) {
                        let e = s + p + 1 >> 1;
                        a[e] <= o ? s = e : p = e - 1;
                      }
                      let u = s,
                        c = r[u],
                        d = u < l ? r[u + 1] : n ? r[0] : r[l],
                        f = a[u],
                        m = u < l ? a[u + 1] - f : Math.max(0, i - f),
                        h = id(d, c),
                        y = ih(h) > 1e-9 ? ix(h) : ix(id(r[Math.min(u + 1, l)], r[Math.max(u - 1, 0)]));
                      return {
                        p: ic(c, im(h, m < 1e-9 ? 0 : (o - f) / m)),
                        tangent: y
                      };
                    }(e, t);
                    return {
                      u: t,
                      p: r.p,
                      tangent: r.tangent
                    };
                  });
                }(f, h, i, s, e.closed);
              if (y.length < 2) return {
                closed: e.closed,
                vertices: c
              };
              let g = y.map(({
                u: e,
                p: t,
                tangent: r
              }) => ic(t, im(ig(r), d * function (e, t) {
                let r = e - Math.floor(e);
                switch (t) {
                  case 1:
                    return r < .5 ? 1 : -1;
                  case 2:
                    return 1 - 4 * Math.abs(r - .5);
                  case 3:
                    return 2 * r - 1;
                  default:
                    return Math.sin(e * Math.PI * 2);
                }
              }(e * h + s, i))));
              return o || 0 !== i ? {
                closed: e.closed,
                vertices: g.map(e => ib(e, {
                  x: 0,
                  y: 0
                }, {
                  x: 0,
                  y: 0
                }))
              } : {
                closed: e.closed,
                vertices: (a = g, n = e.closed, u = a.length, a.map((e, t) => {
                  let r = n || t > 0 ? a[(t - 1 + u) % u] : e,
                    i = im(id(n || t < u - 1 ? a[(t + 1) % u] : e, r), 1 / 6);
                  return ib(e, im(i, -1), i);
                }))
              };
            });
          return t_(e, u);
        }(e, {
          amount: a("amount"),
          wavelength: a("wavelength", 40),
          shape: Math.round(a("shape")),
          phase: a("phase"),
          corner: a("points") > .5
        });
      case "twist":
        {
          let t = r.center,
            i = t && "object" == typeof t && "number" == typeof t.x ? t : {
              x: 0,
              y: 0
            };
          return function (e, t, r) {
            if (1e-6 > Math.abs(t)) return e;
            let a = {
                ...r
              },
              i = function (e, t) {
                let r = 1e-4;
                for (let a of tw(e)) for (let e of a.vertices) for (let a of [e.p, ic(e.p, e.in), ic(e.p, e.out)]) r = Math.max(r, Math.hypot(a.x - t.x, a.y - t.y));
                return r;
              }(e, a),
              n = t * Math.PI / 180,
              o = Math.min(16, Math.max(4, Math.ceil(Math.abs(t) / 30) + 3)),
              l = (e, t) => {
                let r = id(e, a),
                  o = ih(r),
                  l = o / i * n,
                  s = Math.cos(l),
                  p = Math.sin(l),
                  u = iv(t, s, p);
                if (o < 1e-9) return u;
                let c = im(r, 1 / o);
                return ic(u, im(ig(iv(r, s, p)), n / i * iy(c, t)));
              };
            return iM(e, (e, t) => {
              if (e.length < 2) return e;
              let r = e.length,
                s = t ? r : r - 1,
                p = [];
              for (let t = 0; t < s; t++) {
                let a = iS(e[t], e[(t + 1) % r]);
                for (let e = 0; e < o; e++) {
                  let t = i1(a, e / o, (e + 1) / o),
                    r = p[p.length - 1];
                  r ? r.out = id(t[1], t[0]) : p.push({
                    p: t[0],
                    in: {
                      x: 0,
                      y: 0
                    },
                    out: id(t[1], t[0])
                  }), p.push({
                    p: t[3],
                    in: id(t[2], t[3]),
                    out: {
                      x: 0,
                      y: 0
                    }
                  });
                }
              }
              if (t && p.length > 1) {
                let e = p.pop();
                e && (p[0].in = e.in);
              }
              return p.map(e => {
                let t, r;
                return ib((r = ih(t = id(e.p, a)) / i * n, ic(a, iv(t, Math.cos(r), Math.sin(r)))), l(e.p, e.in), l(e.p, e.out));
              });
            });
          }(e, a("angle"), i);
        }
      case "round-corners":
        return i4(e, a("radius"));
      default:
        return e;
    }
  }
  let ic = (e, t) => ({
      x: e.x + t.x,
      y: e.y + t.y
    }),
    id = (e, t) => ({
      x: e.x - t.x,
      y: e.y - t.y
    }),
    im = (e, t) => ({
      x: e.x * t,
      y: e.y * t
    }),
    ih = e => Math.hypot(e.x, e.y),
    iy = (e, t) => e.x * t.x + e.y * t.y,
    ig = e => ({
      x: -e.y,
      y: e.x
    });
  function ix(e) {
    let t = Math.hypot(e.x, e.y);
    return t < 1e-9 ? {
      x: 0,
      y: 0
    } : {
      x: e.x / t,
      y: e.y / t
    };
  }
  function iv(e, t, r) {
    return {
      x: e.x * t - e.y * r,
      y: e.x * r + e.y * t
    };
  }
  let ib = (e, t, r) => ({
    p: e,
    in: t,
    out: r
  });
  function iS(e, t) {
    return [e.p, ic(e.p, e.out), ic(t.p, t.in), t.p];
  }
  function iP(e) {
    let t = 0;
    for (let r = 0; r < e.length; r++) {
      let a = e[r].p,
        i = e[(r + 1) % e.length].p;
      t += a.x * i.y - i.x * a.y;
    }
    return t / 2;
  }
  function iM(e, t) {
    return t_(e, tw(e).map((e, r) => ({
      closed: e.closed,
      vertices: t(e.vertices, e.closed, r)
    })));
  }
  function iA(e) {
    let t = new Set(),
      r = tw(e),
      a = r.flatMap((e, t) => e.closed && e.vertices.length >= 3 ? [t] : []);
    if (a.length < 2) return t;
    let i = 1 / 0,
      n = 1 / 0,
      o = -1 / 0,
      l = -1 / 0;
    for (let e of a) {
      let t = iU(r[e].vertices);
      i = Math.min(i, t.minX), n = Math.min(n, t.minY), o = Math.max(o, t.maxX), l = Math.max(l, t.maxY);
    }
    let s = Math.max(1, o - i, l - n),
      p = Math.max(1e-5, 1e-7 * s),
      u = Math.max(.05, Math.min(.75, s / 1400)),
      c = new Map();
    for (let e of a) {
      let t = iz(r[e].vertices, u, p).map(e => e.p);
      t.length >= 3 && c.set(e, t);
    }
    if (c.size < 2) return t;
    let d = "evenodd" === e.fillRule,
      f = e => {
        let t = 0,
          r = 0;
        for (let a of c.values()) {
          let i = function (e, t) {
            let r = 0;
            for (let a = 0, i = t.length - 1; a < t.length; i = a++) {
              let n = t[i],
                o = t[a];
              n.y <= e.y ? o.y > e.y && i$(id(o, n), id(e, n)) > 0 && r++ : o.y <= e.y && 0 > i$(id(o, n), id(e, n)) && r--;
            }
            return r;
          }(e, a);
          t += i, r += Math.abs(i);
        }
        return d ? r % 2 == 1 : 0 !== t;
      },
      m = Math.max(.001, 1e-4 * s);
    for (let [e, r] of c) {
      let a = -1,
        i = 0;
      for (let e = 0; e < r.length; e++) {
        let t = iG(r[e], r[(e + 1) % r.length]);
        t > a && (a = t, i = e);
      }
      if (a <= p) continue;
      let n = r[i],
        o = r[(i + 1) % r.length],
        l = im(ic(n, o), .5),
        s = im(ig(ix(id(o, n))), iD(r) > 0 ? -1 : 1),
        u = f(id(l, im(s, m))),
        c = f(ic(l, im(s, m)));
      !u && c && t.add(e);
    }
    return t;
  }
  function iw(e, t, r, a, i) {
    let n = e.length,
      o = t ? n : n - 1,
      l = Math.max(.02, Math.min(1, .01 * Math.abs(r))),
      s = [];
    for (let t = 0; t < o; t++) {
      let a = iS(e[t], e[(t + 1) % n]);
      if (ih(id(a[1], a[0])) + ih(id(a[2], a[1])) + ih(id(a[3], a[2])) < 1e-6) continue;
      let o = [];
      (function e(t, r, a, i, n, o) {
        let l = function (e, t, r) {
          let [a, i, n, o] = e,
            l = i_(e),
            s = iC(e),
            p = im(im(ig(l), r), t),
            u = im(im(ig(s), r), t),
            c = ic(a, p),
            d = ic(o, u),
            f = ih(id(i, a)) > 1e-9 ? id(i, a) : id(o, a),
            m = ih(id(n, i)) > 1e-9 ? id(n, i) : id(o, a),
            h = ih(id(o, n)) > 1e-9 ? id(o, n) : id(o, a),
            y = im(im(ig(ix(f)), r), t),
            g = im(im(ig(ix(m)), r), t),
            x = im(im(ig(ix(h)), r), t);
          return [c, iR(ic(a, y), f, ic(i, g), m) ?? ic(i, y), iR(ic(n, g), m, ic(o, x), h) ?? ic(n, x), d];
        }(t, r, a);
        if (n >= 16 || function (e, t, r, a) {
          let i = 0;
          for (let n of [.25, .5, .75]) i = Math.max(i, iG(iZ(t, n), ic(iZ(e, n), im(im(ig(ik(e, n)), a), r))));
          return i;
        }(t, l, r, a) <= i) return void o.push(l);
        let [s, p] = iN(t);
        e(s, r, a, i, n + 1, o), e(p, r, a, i, n + 1, o);
      })(a, r, i, l, 0, o), o.length && s.push({
        pieces: o,
        endCorner: e[(t + 1) % n].p
      });
    }
    if (!s.length) return [];
    let p = [],
      u = t ? s.length : s.length - 1;
    for (let e = 0; e < s.length; e++) {
      if (p.push(...s[e].pieces), e >= u) continue;
      let t = e + 1 === s.length,
        i = s[(e + 1) % s.length].pieces,
        n = p.length - 1,
        o = p[n],
        l = t ? p[0] : i[0],
        c = -1e-9 > iy(id(l[0], o[3]), iC(o)) ? function (e, t) {
          let r = Array.from({
              length: 25
            }, (t, r) => iZ(e, r / 24)),
            a = Array.from({
              length: 25
            }, (e, r) => iZ(t, r / 24));
          for (let i = 23; i >= 0; i--) {
            let n = r[i],
              o = id(r[i + 1], n);
            for (let r = 0; r < 24; r++) {
              let l = a[r],
                s = id(a[r + 1], l),
                p = i$(o, s);
              if (1e-12 > Math.abs(p)) continue;
              let u = id(l, n),
                c = i$(u, s) / p,
                d = i$(u, o) / p;
              if (c < -1e-9 || c > 1 + 1e-9 || d < -1e-9 || d > 1 + 1e-9) continue;
              let f = (i + c) / 24,
                m = (r + d) / 24;
              if (!(f < .001) && !(m > .999)) return function (e, t, r, a) {
                let i = (e, t) => {
                  let r = 1 - t;
                  return ic(ic(im(id(e[1], e[0]), 3 * r * r), im(id(e[2], e[1]), 6 * r * t)), im(id(e[3], e[2]), 3 * t * t));
                };
                for (let n = 0; n < 8; n++) {
                  let n = id(iZ(e, r), iZ(t, a));
                  if (1e-9 > ih(n)) break;
                  let o = i(e, r),
                    l = i(t, a),
                    s = i$(o, im(l, -1));
                  if (1e-12 > Math.abs(s)) break;
                  let p = i$(im(n, -1), im(l, -1)) / s,
                    u = i$(o, im(n, -1)) / s;
                  r = Math.min(1, Math.max(0, r + p)), a = Math.min(1, Math.max(0, a + u));
                }
                return {
                  ta: r,
                  tb: a
                };
              }(e, t, f, m);
            }
          }
          return null;
        }(o, l) : null;
      if (c) {
        p[n] = i1(o, 0, c.ta);
        let e = i1(l, c.tb, 1);
        t ? p[0] = e : i[0] = e;
        continue;
      }
      p.push(...function (e, t, r, a, i, n, o) {
        let l = iG(e, r);
        if (l <= Math.max(1e-6, .001 * Math.abs(n))) return [];
        let s = (e, t) => [e, e, t, t],
          p = iR(e, t, r, a);
        if (p) {
          let a = iy(id(p, e), t) > -1e-9,
            l = iG(p, i) <= Math.max(1, o) * Math.abs(n) + 1e-6;
          if (a && l) return [s(e, p), s(p, r)];
          if (!a) return iI(i, e, t, r);
        }
        return l <= 2 * Math.abs(n) + 1e-6 ? [s(e, r)] : iI(i, e, t, r);
      }(o[3], iC(o), l[0], i_(l), s[e].endCorner, r, a));
    }
    return function (e, t) {
      if (!e.length) return [];
      let r = [];
      for (let a = 0; a < e.length; a++) {
        let i = e[a],
          n = r[r.length - 1];
        n && 1e-6 > iG(i[0], n.p) ? n.out = id(i[1], i[0]) : r.push(ib(i[0], {
          x: 0,
          y: 0
        }, id(i[1], i[0])));
        let o = id(i[2], i[3]);
        a === e.length - 1 && t && 1e-6 > iG(i[3], r[0].p) ? r[0].in = o : r.push(ib(i[3], o, {
          x: 0,
          y: 0
        }));
      }
      return r;
    }(p, t);
  }
  function i_(e) {
    for (let t of [e[1], e[2], e[3]]) {
      let r = id(t, e[0]);
      if (ih(r) > 1e-9) return ix(r);
    }
    return {
      x: 1,
      y: 0
    };
  }
  function iC(e) {
    for (let t of [e[2], e[1], e[0]]) {
      let r = id(e[3], t);
      if (ih(r) > 1e-9) return ix(r);
    }
    return {
      x: 1,
      y: 0
    };
  }
  function ik(e, t) {
    for (let r of [t, Math.min(1, t + 1e-4), Math.max(0, t - 1e-4)]) {
      let t = 1 - r,
        a = ic(ic(im(id(e[1], e[0]), 3 * t * t), im(id(e[2], e[1]), 6 * t * r)), im(id(e[3], e[2]), 3 * r * r));
      if (ih(a) > 1e-9) return ix(a);
    }
    return ix(id(e[3], e[0]));
  }
  function iR(e, t, r, a) {
    let i = i$(t, a),
      n = Math.max(ih(t), ih(a), 1e-9);
    if (Math.abs(i) < 1e-7 * n * n) return null;
    let o = i$(id(r, e), a) / i;
    return ic(e, im(t, o));
  }
  function iI(e, t, r, a) {
    let i = id(t, e),
      n = id(a, e),
      o = (ih(i) + ih(n)) / 2;
    if (o < 1e-9) return [[t, t, a, a]];
    let l = Math.atan2(i.y, i.x),
      s = Math.atan2(n.y, n.x) - l,
      p = Math.atan2(Math.sin(s), Math.cos(s));
    Math.PI - Math.abs(p) < 1e-9 && (p = (i$(i, r) >= 0 ? 1 : -1) * Math.PI);
    let u = Math.abs(p);
    if (u < 1e-9) return [[t, t, a, a]];
    let c = Math.max(1, Math.ceil(u / (Math.PI / 2))),
      d = u / c * (p >= 0 ? 1 : -1),
      f = [];
    for (let r = 0; r < c; r++) {
      let i = l + d * r,
        n = i + d,
        s = 4 / 3 * Math.tan(d / 4) * o,
        p = 0 === r ? t : ic(e, im({
          x: Math.cos(i),
          y: Math.sin(i)
        }, o)),
        u = r === c - 1 ? a : ic(e, im({
          x: Math.cos(n),
          y: Math.sin(n)
        }, o)),
        m = {
          x: -Math.sin(i),
          y: Math.cos(i)
        },
        h = {
          x: -Math.sin(n),
          y: Math.cos(n)
        };
      f.push([p, ic(p, im(m, s)), id(u, im(h, s)), u]);
    }
    return f;
  }
  function iT(e, t) {
    let r = !1;
    for (let a = 0, i = t.length - 1; a < t.length; i = a++) {
      let n = t[a],
        o = t[i];
      n.y > e.y != o.y > e.y && e.x < (o.x - n.x) * (e.y - n.y) / (o.y - n.y) + n.x && (r = !r);
    }
    return r;
  }
  function iL(e) {
    let t = e.map(e => [e.x, e.y]);
    return t.push([...t[0]]), t;
  }
  function iE(e, t, r, a, i) {
    let n = id(t, e),
      o = id(a, r),
      l = i$(n, o),
      s = Math.max(1, ih(n), ih(o));
    if (Math.abs(l) <= i * s) return null;
    let p = id(r, e),
      u = i$(p, o) / l,
      c = i$(p, n) / l,
      d = i / s;
    return u <= d || u >= 1 - d || c <= d || c >= 1 - d ? null : {
      t: u,
      u: c,
      p: ic(e, im(n, u))
    };
  }
  function iO(e, t) {
    let r = 1 / 0,
      a = 1 / 0,
      i = -1 / 0,
      n = -1 / 0,
      o = 0;
    for (let t = 0; t < e.length; t++) {
      let l = e[t];
      r = Math.min(r, l.x), a = Math.min(a, l.y), i = Math.max(i, l.x), n = Math.max(n, l.y), o += iG(l, e[(t + 1) % e.length]);
    }
    return Math.max(i - r, n - a) <= Math.max(.01, .001 * t) || o <= 1e-9 || 2 * Math.abs(iD(e)) / o <= Math.max(.005, 5e-4 * t);
  }
  function iU(e) {
    let t = 1 / 0,
      r = 1 / 0,
      a = -1 / 0,
      i = -1 / 0;
    for (let n of e) for (let e of [n.p, ic(n.p, n.in), ic(n.p, n.out)]) Number.isFinite(e.x) && Number.isFinite(e.y) && (t = Math.min(t, e.x), r = Math.min(r, e.y), a = Math.max(a, e.x), i = Math.max(i, e.y));
    return Number.isFinite(t) ? {
      minX: t,
      minY: r,
      maxX: a,
      maxY: i
    } : {
      minX: 0,
      minY: 0,
      maxX: 1,
      maxY: 1
    };
  }
  function iz(e, t, r, a = !0) {
    let i = [],
      n = e.length,
      o = a ? n : n - 1;
    for (let a = 0; a < o; a++) {
      let o = iS(e[a], e[(a + 1) % n]);
      0 === i.length && i.push({
        p: o[0],
        seg: a,
        t: 0
      }), function e(t, r, a, i, n, o, l, s) {
        let p = Math.max(iq(t[1], t[0], t[3]), iq(t[2], t[0], t[3]));
        if (l >= 14 || p <= n || iG(t[0], t[3]) <= o) return void s.push({
          p: t[3],
          seg: r,
          t: i
        });
        let [u, c] = iN(t),
          d = (a + i) / 2;
        e(u, r, a, d, n, o, l + 1, s), e(c, r, d, i, n, o, l + 1, s);
      }(o, a, 0, 1, t, r, 0, i);
    }
    return a && i.length > 1 && iG(i[0].p, i[i.length - 1].p) <= r && i.pop(), i;
  }
  function iN([e, t, r, a]) {
    let i = iV(e, t, .5),
      n = iV(t, r, .5),
      o = iV(r, a, .5),
      l = iV(i, n, .5),
      s = iV(n, o, .5),
      p = iV(l, s, .5);
    return [[e, i, l, p], [p, s, o, a]];
  }
  function iB(e, t, r = !0) {
    let a = e.length,
      i = e.slice(0, r ? a : a - 1).map((t, r) => {
        let i = e[(r + 1) % a].p;
        return {
          i: r,
          a: t.p,
          b: i,
          minX: Math.min(t.p.x, i.x),
          maxX: Math.max(t.p.x, i.x),
          minY: Math.min(t.p.y, i.y),
          maxY: Math.max(t.p.y, i.y)
        };
      });
    i.sort((e, t) => e.minX - t.minX || e.minY - t.minY);
    let n = [];
    for (let e of i) {
      for (let r = n.length - 1; r >= 0; r--) n[r].maxX < e.minX - t && n.splice(r, 1);
      if (iG(e.a, e.b) > t) for (let i of n) {
        let n = Math.abs(e.i - i.i);
        if (1 !== n && (!r || n !== a - 1) && !(i.maxY < e.minY - t) && !(e.maxY < i.minY - t) && function (e, t, r, a, i) {
          let n = id(t, e),
            o = id(a, r),
            l = i$(n, o),
            s = Math.max(1, ih(n), ih(o));
          if (Math.abs(l) <= i * s) return !1;
          let p = id(r, e),
            u = i$(p, o) / l,
            c = i$(p, n) / l,
            d = i / s;
          return u > d && u < 1 - d && c > d && c < 1 - d;
        }(e.a, e.b, i.a, i.b, t)) return !0;
      }
      n.push(e);
    }
    return !1;
  }
  function iF(e, t, r = !0) {
    let a = [];
    for (let r of e) Number.isFinite(r.x) && Number.isFinite(r.y) && (!a.length || iG(r, a[a.length - 1]) > t) && a.push({
      x: r.x,
      y: r.y
    });
    r && a.length > 1 && iG(a[0], a[a.length - 1]) <= t && a.pop();
    let i = !0;
    for (; i && a.length >= 3;) {
      i = !1;
      let e = +!r,
        n = r ? a.length : a.length - 1;
      for (let r = e; r < n; r++) {
        let e = a[(r - 1 + a.length) % a.length],
          n = a[r],
          o = a[(r + 1) % a.length];
        if (iq(n, e, o) <= t && iy(id(n, e), id(o, n)) >= 0) {
          a.splice(r, 1), i = !0;
          break;
        }
      }
    }
    return a;
  }
  function iD(e) {
    let t = 0;
    for (let r = 0; r < e.length; r++) t += i$(e[r], e[(r + 1) % e.length]);
    return t / 2;
  }
  function ij(e, t, r, a, i = !0) {
    let n = iz(t, r, a, i),
      o = e.map(e => ib(e, {
        x: 0,
        y: 0
      }, {
        x: 0,
        y: 0
      })),
      l = i ? e.length : e.length - 1;
    for (let a = 0; a < l; a++) {
      let i = (a + 1) % e.length,
        l = iH(e[a], n, 1.5 * r),
        s = iH(e[i], n, 1.5 * r);
      if (!l || !s || l.seg !== s.seg || s.t <= l.t + 1e-7) continue;
      let p = iJ(iS(t[l.seg], t[(l.seg + 1) % t.length]), l.t, s.t);
      iG(iZ(p, .5), iV(e[a], e[i], .5)) > 2 * r || (o[a].out = id(p[1], p[0]), o[i].in = id(p[2], p[3]));
    }
    return o;
  }
  function iX(e, t, r = {}) {
    let a = r.closed ?? !0,
      i = t.filter(e => e.vertices.length >= 2),
      n = () => e.map(e => ib(e, {
        x: 0,
        y: 0
      }, {
        x: 0,
        y: 0
      }));
    if (e.length < 3 || 0 === i.length) return n();
    let o = iU(n()),
      l = Math.max(1, o.maxX - o.minX, o.maxY - o.minY),
      s = r.epsilon ?? Math.max(1e-5, 1e-7 * l),
      p = r.tolerance ?? Math.max(.05, Math.min(.75, l / 1400)),
      u = [];
    i.forEach((e, t) => {
      for (let r of iz(e.vertices, p, s, e.closed)) u.push({
        ...r,
        src: t
      });
    });
    let c = e.map(e => function (e, t, r, a) {
        let i = iH(e, r, 1 / 0);
        if (!i) return null;
        let n = t[i.src],
          o = n.vertices.length,
          l = n.closed ? o : o - 1,
          s = null;
        for (let t of [-1, 0, 1]) {
          let r = n.closed ? (i.seg + t + l) % l : i.seg + t;
          if (r < 0 || r >= l) continue;
          let a = iS(n.vertices[r], n.vertices[(r + 1) % o]),
            p = function (e, t) {
              let r = 0,
                a = 1 / 0;
              for (let i = 0; i <= 24; i++) {
                let n = i / 24,
                  o = iG(iZ(e, n), t);
                o < a && (a = o, r = n);
              }
              let i = Math.max(0, r - .041666666666666664),
                n = Math.min(1, r + .041666666666666664);
              for (let r = 0; r < 40 && n - i > 1e-12; r++) {
                let r = i + (n - i) / 3,
                  a = n - (n - i) / 3;
                iG(iZ(e, r), t) <= iG(iZ(e, a), t) ? n = a : i = r;
              }
              return (i + n) / 2;
            }(a, e),
            u = iG(iZ(a, p), e);
          (!s || u < s.d) && (s = {
            src: i.src,
            seg: r,
            t: p,
            d: u
          });
        }
        return s && s.d <= a ? s : null;
      }(e, i, u, p)),
      d = a ? e.length : e.length - 1,
      f = t => e[t % e.length],
      m = t => {
        let r = c[t % e.length],
          a = c[(t + 1) % e.length];
        return !!r && !!a && r.src === a.src && null !== iW(r, a, i[r.src]);
      },
      h = [],
      y = (e, t) => [e, e, t, t],
      g = 0;
    for (; g < d;) {
      if (!m(g)) {
        h.push(y(f(g), f(g + 1))), g++;
        continue;
      }
      let t = c[g].src,
        r = 1;
      for (; g + r < d && r < d - !!a && m(g + r) && c[(g + r) % e.length].src === t;) r++;
      let n = !1;
      for (let a = r; a >= 1 && !n; a--) {
        var x, v, b;
        let r = c[g],
          o = c[(g + a) % e.length];
        if (null === iW(r, o, i[t])) continue;
        let l = (x = i[t], v = r, b = o, !x.closed && b.seg < v.seg ? [] : function (e, t, r) {
          let a = e.length,
            i = t => iS(e[t], e[(t + 1) % a]);
          if (t.seg === r.seg) return r.t > t.t ? [iJ(i(t.seg), t.t, r.t)] : [];
          let n = [iJ(i(t.seg), t.t, 1)];
          for (let e = (t.seg + 1) % a; e !== r.seg; e = (e + 1) % a) n.push(i(e));
          return r.t > 1e-6 && n.push(iJ(i(r.seg), 0, r.t)), n;
        }(x.vertices, v, b));
        0 !== l.length && function (e, t, r, a, i) {
          let n = [];
          for (let e = 0; e <= a; e++) n.push(t[(r + e) % t.length]);
          let o = 2 * i;
          for (let t of e) for (let e of [.25, .5, .75]) if (function (e, t, r) {
            let a = 1 / 0,
              i = t.length,
              n = r ? i : i - 1;
            for (let r = 0; r < n; r++) {
              let n = t[r],
                o = t[(r + 1) % i],
                l = o.x - n.x,
                s = o.y - n.y,
                p = l * l + s * s,
                u = 0;
              p > 1e-12 && (u = Math.max(0, Math.min(1, ((e.x - n.x) * l + (e.y - n.y) * s) / p)));
              let c = Math.hypot(e.x - (n.x + l * u), e.y - (n.y + s * u));
              c < a && (a = c);
            }
            return a;
          }(iZ(t, e), n, !1) > o) return !1;
          return !0;
        }(l, e, g, a, p) && (h.push(...l), g += a, n = !0);
      }
      !n && (h.push(y(f(g), f(g + 1))), g++);
    }
    if (0 === h.length) return n();
    let S = h.map(iY),
      P = a ? function (e) {
        let t = [];
        for (let r = 0; r < e.length; r++) {
          let a = e[r],
            i = e[(r - 1 + e.length) % e.length],
            n = t[t.length - 1];
          if (n && 1e-6 > Math.hypot(a[0].x - n.p.x, a[0].y - n.p.y) && r > 0) {
            n.out = id(a[1], a[0]);
            continue;
          }
          t.push(ib(a[0], id(i[2], a[0]), id(a[1], a[0])));
        }
        return t.length >= 3 ? t : [];
      }(S) : function (e) {
        let t = [];
        for (let r = 0; r < e.length; r++) {
          let a = e[r],
            i = r > 0 ? e[r - 1] : null;
          t.push(ib(a[0], i ? id(i[2], a[0]) : {
            x: 0,
            y: 0
          }, id(a[1], a[0])));
        }
        let r = e[e.length - 1];
        return t.push(ib(r[3], id(r[2], r[3]), {
          x: 0,
          y: 0
        })), t;
      }(S);
    if (P.length < (a ? 3 : 2)) return n();
    let M = 1e-6 * l;
    for (let e of P) Math.hypot(e.in.x, e.in.y) <= M && (e.in = {
      x: 0,
      y: 0
    }), Math.hypot(e.out.x, e.out.y) <= M && (e.out = {
      x: 0,
      y: 0
    });
    return P;
  }
  function iW(e, t, r) {
    let a = r.closed ? r.vertices.length : r.vertices.length - 1,
      i = t.seg + t.t - (e.seg + e.t),
      n = r.closed ? (i % a + a) % a : i;
    return !(n > 1e-9) || r.closed && n > a / 2 ? null : n;
  }
  function iY(e) {
    let t = Math.max(1e-9, 1e-9 * iG(e[0], e[3]));
    return iq(e[1], e[0], e[3]) > t || iq(e[2], e[0], e[3]) > t ? e : [e[0], e[0], e[3], e[3]];
  }
  function iH(e, t, r) {
    let a = null,
      i = r;
    for (let r of t) {
      let t = iG(e, r.p);
      t < i && (i = t, a = r);
    }
    return a;
  }
  function iq(e, t, r) {
    let a = id(r, t),
      i = iy(a, a);
    if (i <= 1e-18) return iG(e, t);
    let n = Math.max(0, Math.min(1, iy(id(e, t), a) / i));
    return iG(e, ic(t, im(a, n)));
  }
  let iG = (e, t) => Math.hypot(e.x - t.x, e.y - t.y),
    i$ = (e, t) => e.x * t.y - e.y * t.x;
  function iJ(e, t, r) {
    let a = function (e, t) {
      if (t <= 1e-9) return e;
      let [r, a, i, n] = e,
        o = iV(r, a, t),
        l = iV(a, i, t),
        s = iV(i, n, t),
        p = iV(o, l, t),
        u = iV(l, s, t);
      return [iV(p, u, t), u, s, n];
    }(e, t);
    return r >= 1 - 1e-9 ? a : function (e, t) {
      if (t >= 1 - 1e-9) return e;
      let [r, a, i, n] = e,
        o = iV(r, a, t),
        l = iV(a, i, t),
        s = iV(i, n, t),
        p = iV(o, l, t),
        u = iV(l, s, t);
      return [r, o, p, iV(p, u, t)];
    }(a, (r - t) / (1 - t));
  }
  let iV = (e, t, r) => ({
    x: e.x + (t.x - e.x) * r,
    y: e.y + (t.y - e.y) * r
  });
  function iZ([e, t, r, a], i) {
    let n = 1 - i,
      o = n * n * n,
      l = 3 * n * n * i,
      s = 3 * n * i * i,
      p = i * i * i;
    return {
      x: o * e.x + l * t.x + s * r.x + p * a.x,
      y: o * e.y + l * t.y + s * r.y + p * a.y
    };
  }
  function iK(e, t, r, a, i) {
    let n = e * t,
      o = Math.floor(n),
      l = n - o,
      s = l * l * l * (l * (6 * l - 15) + 10),
      p = e => {
        let n = i ? (e % t + t) % t : e,
          o = Math.floor(r),
          l = r - o,
          s = l * l * l * (l * (6 * l - 15) + 10);
        return iQ(n, o, a) * (1 - s) + iQ(n, o + 1, a) * s;
      };
    return p(o) * (1 - s) + p(o + 1) * s;
  }
  function iQ(e, t, r) {
    let a = 0x165667b1 * e + 0x27d4eb2f * t + 0x7fffffff * r | 0;
    return a ^= a >> 13, a = Math.imul(a, 0x4bf19f61), (0xfffffff & (a ^= a >> 16)) / 0x8000000 - 1;
  }
  let i0 = (e, t, r) => ({
    x: e.x + (t.x - e.x) * r,
    y: e.y + (t.y - e.y) * r
  });
  function i1([e, t, r, a], i, n) {
    let o = i0(e, t, n),
      l = i0(t, r, n),
      s = i0(r, a, n),
      p = i0(o, l, n),
      u = i0(l, s, n),
      c = [e, o, p, i0(p, u, n)];
    if (i <= 0) return c;
    let d = i / n,
      [f, m, h, y] = c,
      g = i0(f, m, d),
      x = i0(m, h, d),
      v = i0(h, y, d),
      b = i0(g, x, d),
      S = i0(x, v, d);
    return [i0(b, S, d), S, v, y];
  }
  let i2 = [[.1834346424956498, .362683783378362], [.525532409916329, .3137066458778873], [.7966664774136267, .2223810344533745], [.9602898564975363, .1012285362903763]];
  function i3(e, t = 1) {
    let r = t / 2,
      a = 0;
    for (let [t, i] of i2) for (let n of [-1, 1]) {
      let o = r * (1 + n * t),
        l = 1 - o;
      a += i * Math.hypot(3 * (l * l * (e[1].x - e[0].x) + 2 * l * o * (e[2].x - e[1].x) + o * o * (e[3].x - e[2].x)), 3 * (l * l * (e[1].y - e[0].y) + 2 * l * o * (e[2].y - e[1].y) + o * o * (e[3].y - e[2].y)));
    }
    return r * a;
  }
  function i5(e, t, r) {
    if (t <= 0) return 0;
    if (t >= r) return 1;
    let a = 0,
      i = 1;
    for (let r = 0; r < 30; r++) {
      let r = (a + i) / 2;
      i3(e, r) < t ? a = r : i = r;
    }
    return (a + i) / 2;
  }
  function i4(e, t) {
    return !Number.isFinite(t) || t < 1e-6 ? e : iM(e, (e, r) => {
      if (e.length < 3) return e;
      let a = e.length,
        i = Array.from({
          length: r ? a : a - 1
        }, (t, r) => iS(e[r], e[(r + 1) % a])),
        n = i.map(e => i3(e)),
        o = e.map((e, o) => {
          if (!r && (0 === o || o === a - 1)) return 0;
          let l = (o - 1 + a) % a;
          if (n[l] < 1e-6 || n[o] < 1e-6) return 0;
          let s = -iy(iC(i[l]), i_(i[o]));
          if (s < -.9999 || s > .9999) return 0;
          let p = Math.min(t / Math.max(.001, Math.tan(Math.acos(Math.max(-1, Math.min(1, s))) / 2)), n[l] / 2, n[o] / 2);
          return p < 1e-6 ? 0 : p;
        });
      if (o.every(e => 0 === e)) return e;
      let l = e.map(e => ib({
          ...e.p
        }, {
          ...e.in
        }, {
          ...e.out
        })),
        s = l.map((e, t) => o[t] > 0 ? ib({
          ...e.p
        }, {
          ...e.in
        }, {
          ...e.out
        }) : e),
        p = i.map(e => i_(e)),
        u = i.map(e => iC(e));
      for (let e = 0; e < i.length; e++) {
        let t = (e + 1) % a;
        if (0 === o[e] && 0 === o[t]) continue;
        let r = i5(i[e], o[e], n[e]),
          c = Math.max(r, i5(i[e], n[e] - o[t], n[e])),
          d = i1(i[e], r, c);
        o[e] > 0 && (s[e].p = d[0]), o[t] > 0 && (l[t].p = d[3]), s[e].out = id(d[1], d[0]), l[t].in = id(d[2], d[3]), p[e] = ik(i[e], r), u[e] = ik(i[e], c);
      }
      let c = [];
      for (let e = 0; e < a; e++) {
        if (c.push(l[e]), 0 === o[e]) continue;
        let t = u[(e - 1 + a) % a],
          r = p[e],
          i = Math.acos(Math.max(-1, Math.min(1, iy(t, r)))),
          n = ih(id(s[e].p, l[e].p)) / (3 * Math.cos(i / 4) ** 2);
        l[e].out = im(t, n), s[e].in = im(r, -n), c.push(s[e]);
      }
      return c;
    });
  }
  function i6(e) {
    if (!Number.isFinite(e) || e <= 0) return 1;
    let t = Math.ceil(Math.log(Math.max(.125, Math.min(16, e))) / Math.log(1.2) - 1e-9);
    return Math.max(.125, Math.min(16, 1.2 ** t));
  }
  function i9(e) {
    let t = e.createTexture();
    if (!t) throw Error("Failed to create texture");
    return e.bindTexture(e.TEXTURE_2D, t), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_MIN_FILTER, e.LINEAR), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_MAG_FILTER, e.LINEAR), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_WRAP_S, e.CLAMP_TO_EDGE), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_WRAP_T, e.CLAMP_TO_EDGE), t;
  }
  function i8(e, t, r, a = !0) {
    e.bindTexture(e.TEXTURE_2D, t), e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL, a), e.texImage2D(e.TEXTURE_2D, 0, e.RGBA, e.RGBA, e.UNSIGNED_BYTE, r), e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !1);
  }
  function i7(e) {
    if (!e.getExtension("EXT_color_buffer_float") || !e.getExtension("OES_texture_float_linear")) throw Error("HDR EXR requires floating-point render targets and float texture filtering on this GPU. No 8-bit fallback is used.");
  }
  function ne(e) {
    return `rgba(${Math.round(255 * e.r)}, ${Math.round(255 * e.g)}, ${Math.round(255 * e.b)}, ${e.a})`;
  }
  function nt(e) {
    return e?.type === "linear" || e?.type === "radial" || e?.type === "path";
  }
  function nr(e, t, r, a) {
    let i;
    if (!t || "solid" === t.type) return ne(r);
    if ("none" === t.type) return null;
    if ("path" === t.type) return ne(t.stops[0]?.color ?? r);
    let n = a.x + t.start.x * a.w,
      o = a.y + t.start.y * a.h,
      l = a.x + t.end.x * a.w,
      s = a.y + t.end.y * a.h;
    if ("linear" === t.type) i = e.createLinearGradient(n, o, l, s);else {
      let t = Math.max(1e-4, Math.hypot(l - n, s - o));
      i = e.createRadialGradient(n, o, 0, n, o, t);
    }
    for (let e of [...t.stops].sort((e, t) => e.pos - t.pos)) i.addColorStop(Math.max(0, Math.min(1, e.pos)), ne(e.color));
    return i;
  }
  function na(e, t) {
    if (0 === e.length) return {
      r: 0,
      g: 0,
      b: 0,
      a: 1
    };
    let r = [...e].sort((e, t) => e.pos - t.pos),
      a = Math.max(0, Math.min(1, t));
    if (a <= r[0].pos) return r[0].color;
    if (a >= r[r.length - 1].pos) return r[r.length - 1].color;
    for (let e = 0; e < r.length - 1; e++) {
      let t = r[e],
        i = r[e + 1];
      if (a >= t.pos && a <= i.pos) {
        let e = i.pos - t.pos < 1e-6 ? 0 : (a - t.pos) / (i.pos - t.pos);
        return {
          r: t.color.r + (i.color.r - t.color.r) * e,
          g: t.color.g + (i.color.g - t.color.g) * e,
          b: t.color.b + (i.color.b - t.color.b) * e,
          a: t.color.a + (i.color.a - t.color.a) * e
        };
      }
    }
    return r[r.length - 1].color;
  }
  function ni(e, t) {
    return ((e - t) % 1 + 1) % 1;
  }
  function nn(e, t, r, a, i, n = "round", o = "round" === n ? "round" : "miter", l = 0, s = 1, p = 0) {
    if (t.length < 2) return;
    let u = r ? [...t, t[0]] : t,
      c = [0];
    for (let e = 1; e < u.length; e++) c.push(c[e - 1] + Math.hypot(u[e].x - u[e - 1].x, u[e].y - u[e - 1].y));
    let d = c[c.length - 1];
    if (d < 1e-6) return;
    let f = e => {
        let t = e / d;
        return na(a.stops, ni(l + t * (s - l), p));
      },
      m = () => i / 2;
    if ("round" !== o) {
      r || nu(e, u, d, m, f, n, "start"), ns(e, nl(u, r, c, d, m, "miter"), d, e => f(e * d)), r || nu(e, u, d, m, f, n, "end");
      return;
    }
    r || nu(e, u, d, m, f, n, "start"), ns(e, nl(u, r, c, d, m, "round"), d, e => f(e * d), np(e, u, r, c, m, f)), r || nu(e, u, d, m, f, n, "end");
  }
  function no(e, t) {
    if (e.length < 3) return 1;
    let r = 1,
      a = e.length - 1;
    for (let i = +!t; i < (t ? e.length : a); i++) {
      let t = e[0 === i ? a : i - 1],
        n = e[i],
        o = e[i === a ? 0 : i + 1],
        l = Math.hypot(n.x - t.x, n.y - t.y),
        s = Math.hypot(o.x - n.x, o.y - n.y);
      if (l < 1e-9 || s < 1e-9) continue;
      let p = -(n.y - t.y) / l,
        u = (n.x - t.x) / l,
        c = -(o.y - n.y) / s,
        d = (o.x - n.x) / s,
        f = Math.hypot(p + c, u + d);
      f < 1e-6 || (r = Math.max(r, 1 / Math.max((p + c) / f * p + (u + d) / f * u, 1 / 64)));
    }
    return r;
  }
  function nl(e, t, r, a, i, n, o = 3) {
    let l = [{
      x: e[0].x,
      y: e[0].y,
      len: 0
    }];
    for (let t = 1; t < e.length; t++) {
      let a = e[t - 1],
        i = e[t],
        n = r[t] - r[t - 1];
      if (n < 1e-6) continue;
      let s = Math.max(1, Math.ceil(n / o));
      for (let e = 1; e <= s; e++) {
        let o = e / s;
        l.push({
          x: a.x + (i.x - a.x) * o,
          y: a.y + (i.y - a.y) * o,
          len: r[t - 1] + n * o
        });
      }
    }
    if (l.length < 2) return [];
    let s = [],
      p = [];
    for (let e = 0; e < l.length - 1; e++) {
      let t = l[e + 1].x - l[e].x,
        r = l[e + 1].y - l[e].y,
        a = Math.hypot(t, r) || 1;
      s.push(t / a), p.push(r / a);
    }
    let u = [],
      c = l.length - 1;
    for (let e = 0; e <= c; e++) {
      let r = 0 === e ? t ? c - 1 : 0 : e - 1,
        a = e === c ? t ? 0 : c - 1 : e,
        o = -p[r],
        d = s[r],
        f = -p[a],
        m = s[a],
        h = o + f,
        y = d + m,
        g = Math.hypot(h, y),
        x = 1;
      g < 1e-6 ? (h = o, y = d) : (h /= g, y /= g, "miter" === n && (x = 1 / Math.max(h * o + y * d, 1 / 64)));
      let v = i(l[e].len),
        b = "miter" === n ? x : 1,
        S = b;
      if ("miter" === n && e > 0 && e < c) {
        let e = s[r] * p[a] - p[r] * s[a];
        e > 1e-6 ? b = 1 : e < -1e-6 && (S = 1);
      }
      u.push({
        x: l[e].x,
        y: l[e].y,
        len: l[e].len,
        lx: h * v * b,
        ly: y * v * b,
        rx: h * v * S,
        ry: y * v * S
      });
    }
    return u;
  }
  function ns(e, t, r, a, i = []) {
    let n = [...i].sort((e, t) => e.len - t.len),
      o = 0;
    for (let i = 1; i < t.length; i++) {
      let l = t[i - 1],
        s = t[i],
        p = s.x - l.x,
        u = s.y - l.y,
        c = Math.hypot(p, u) || 1,
        d = p / c * .5,
        f = u / c * .5;
      for (e.fillStyle = ne(a((l.len + s.len) / 2 / r)), e.beginPath(), e.moveTo(l.x + l.lx - d, l.y + l.ly - f), e.lineTo(s.x + s.lx + d, s.y + s.ly + f), e.lineTo(s.x - s.rx + d, s.y - s.ry + f), e.lineTo(l.x - l.rx - d, l.y - l.ry - f), e.closePath(), e.fill(); o < n.length && n[o].len <= s.len;) n[o++].draw();
    }
    for (; o < n.length;) n[o++].draw();
  }
  function np(e, t, r, a, i, n) {
    let o = t.length,
      l = [],
      s = (r, o, s) => {
        let p = i(a[r]);
        if (p <= .01) return;
        let u = t[r].x - t[o].x,
          c = t[r].y - t[o].y,
          d = t[s].x - t[r].x,
          f = t[s].y - t[r].y,
          m = Math.hypot(u, c),
          h = Math.hypot(d, f);
        if (m < 1e-9 || h < 1e-9) return;
        let y = u / m,
          g = c / m,
          x = d / h,
          v = f / h,
          b = Math.max(-1, Math.min(1, y * x + g * v)),
          S = y * v - g * x,
          P = ne(n(a[r]));
        if (1e-9 > Math.abs(S)) {
          if (b > 0) return;
          l.push({
            len: a[r],
            draw: () => {
              e.fillStyle = P, e.beginPath(), e.arc(t[r].x, t[r].y, p, 0, 2 * Math.PI), e.fill();
            }
          });
          return;
        }
        if (p * (1 - Math.sqrt(Math.max(0, (1 + b) / 2))) < .02) return;
        let M = S > 0 ? -1 : 1,
          A = Math.atan2(y * M, -g * M),
          w = Math.atan2(x * M, -v * M) - A;
        for (; w > Math.PI;) w -= 2 * Math.PI;
        for (; w < -Math.PI;) w += 2 * Math.PI;
        let _ = Math.min(.2, .5 / p) * Math.sign(w),
          C = w;
        l.push({
          len: a[r],
          draw: () => {
            e.fillStyle = P, e.beginPath(), e.moveTo(t[r].x, t[r].y), e.arc(t[r].x, t[r].y, p, A - _, A + C + _, C < 0), e.closePath(), e.fill();
          }
        });
      };
    for (let e = 1; e < o - 1; e++) s(e, e - 1, e + 1);
    return r && o > 2 && s(0, o - 2, 1), l;
  }
  function nu(e, t, r, a, i, n, o) {
    if ("butt" === n) return;
    let l = t.length - 1;
    for (let {
      p: s,
      q: p,
      len: u
    } of "start" === o ? [{
      p: t[0],
      q: t[1],
      len: 0
    }] : [{
      p: t[l],
      q: t[l - 1],
      len: r
    }]) {
      let t = a(u);
      if (t <= .01) continue;
      let l = Math.min(.01, 1e-6 * r);
      e.fillStyle = ne(i("start" === o ? u + l : u - l));
      let c = s.x - p.x,
        d = s.y - p.y,
        f = Math.hypot(c, d);
      if (f < 1e-9) continue;
      let m = c / f,
        h = d / f,
        y = -h * t,
        g = m * t;
      if ("round" === n) {
        let r = Math.atan2(m, -h),
          a = Math.min(.2, .5 / t);
        e.beginPath(), e.moveTo(s.x + y, s.y + g), e.arc(s.x, s.y, t, r + a, r - Math.PI - a, !0), e.closePath(), e.fill();
        continue;
      }
      e.beginPath(), e.moveTo(s.x + y, s.y + g), e.lineTo(s.x + y + m * t, s.y + g + h * t), e.lineTo(s.x - y + m * t, s.y - g + h * t), e.lineTo(s.x - y, s.y - g), e.closePath(), e.fill();
    }
  }
  function nc(e) {
    return e.trimStart > .005 || e.trimEnd < 99.995;
  }
  function nd(e) {
    return e.dash > .01;
  }
  function nf(e) {
    return e.taperStart > .005 || e.taperEnd > .005;
  }
  function nm(e, t) {
    let r = e >= 0 && e <= 1 ? e : (e % 1 + 1) % 1 || 1,
      a = Math.max(0, Math.min(1, t.taperStart / 100)),
      i = Math.max(0, Math.min(1, t.taperEnd / 100)),
      n = a + i;
    n > 1 && (a /= n, i /= n);
    let o = 1;
    if (a > 1e-6 && r < a) {
      let e = Math.max(0, Math.min(1, t.taperStartWidth / 100));
      o = Math.min(o, e + (1 - e) * Math.pow(r / a, 1 / (1 + Math.max(0, Math.min(100, t.taperStartEase)) / 33.4)));
    }
    if (i > 1e-6 && r > 1 - i) {
      let e = Math.max(0, Math.min(1, t.taperEndWidth / 100));
      o = Math.min(o, e + (1 - e) * Math.pow((1 - r) / i, 1 / (1 + Math.max(0, Math.min(100, t.taperEndEase)) / 33.4)));
    }
    return o;
  }
  function nh(e, t, r, a, i, n = "round", o = "round" === n ? "round" : "miter", l, s = 0, p = 1, u = 0, c = 1) {
    let d = r ? [...t, t[0]] : t;
    if (d.length < 2 || a <= .01) return;
    let f = [0];
    for (let e = 1; e < d.length; e++) f.push(f[e - 1] + Math.hypot(d[e].x - d[e - 1].x, d[e].y - d[e - 1].y));
    let m = f[f.length - 1];
    if (m < 1e-6) return;
    let h = e => s + e * (p - s),
      y = e => {
        var t;
        let r;
        return a / 2 * nm((t = e / m, 1e-9 > Math.abs(r = c - u) ? 0 : (s + t * (p - s) - u) / r), i);
      };
    if (l) {
      let t = e => l(h(e / m));
      if ("round" !== o) {
        r || nu(e, d, m, y, t, n, "start"), ns(e, nl(d, r, f, m, y, "miter"), m, e => l(h(e))), r || nu(e, d, m, y, t, n, "end");
        return;
      }
      r || nu(e, d, m, y, t, n, "start"), ns(e, nl(d, r, f, m, y, "round"), m, e => l(h(e)), np(e, d, r, f, y, t)), r || nu(e, d, m, y, t, n, "end");
      return;
    }
    let g = nl(d, r, f, m, y, "round" === o ? "round" : "miter");
    if (g.length < 2) return;
    let x = g[0],
      v = g[g.length - 1],
      b = Math.hypot(x.lx, x.ly),
      S = Math.hypot(v.lx, v.ly),
      P = new Path2D(),
      M = +("square" === n),
      A = x.ly / (b || 1),
      w = -x.lx / (b || 1),
      _ = v.ly / (S || 1),
      C = -v.lx / (S || 1);
    P.moveTo(x.x + x.lx - A * b * M, x.y + x.ly - w * b * M);
    for (let e = 1; e < g.length; e++) {
      let t = e === g.length - 1;
      P.lineTo(g[e].x + g[e].lx + (t ? _ * S * M : 0), g[e].y + g[e].ly + (t ? C * S * M : 0));
    }
    if ("round" === n && S > .01) {
      let e = Math.atan2(v.ly, v.lx);
      P.arc(v.x, v.y, S, e, e + Math.PI, !0);
    } else P.lineTo(v.x - v.rx + _ * S * M, v.y - v.ry + C * S * M);
    for (let e = g.length - 2; e >= 1; e--) P.lineTo(g[e].x - g[e].rx, g[e].y - g[e].ry);
    if (P.lineTo(x.x - x.rx - A * b * M, x.y - x.ry - w * b * M), "round" === n && b > .01) {
      let e = Math.atan2(-x.ry, -x.rx);
      P.arc(x.x, x.y, b, e, e + Math.PI, !0);
    }
    if (P.closePath(), "round" === o) {
      let e = d.length - 1,
        t = 0,
        a = [...g.map(e => ({
          x: e.x + e.lx,
          y: e.y + e.ly
        })), ...[...g].reverse().map(e => ({
          x: e.x - e.rx,
          y: e.y - e.ry
        }))];
      for (let e = 0; e < a.length; e++) {
        let r = a[e],
          i = a[(e + 1) % a.length];
        t += r.x * i.y - i.x * r.y;
      }
      let i = t < 0;
      for (let t = +!r; t < e; t++) {
        let r = d[0 === t ? e - 1 : t - 1],
          a = d[t],
          n = d[t + 1],
          o = Math.hypot(a.x - r.x, a.y - r.y),
          l = Math.hypot(n.x - a.x, n.y - a.y);
        if (o < 1e-9 || l < 1e-9 || (a.x - r.x) / o * ((n.x - a.x) / l) + (a.y - r.y) / o * ((n.y - a.y) / l) > .985) continue;
        let s = y(f[t]);
        s <= .01 || (P.moveTo(a.x + s, a.y), P.arc(a.x, a.y, s, 0, 2 * Math.PI, i));
      }
    }
    e.fill(P);
  }
  function ny(e, t, r = "butt") {
    if (!nd(t)) return;
    let a = t.dashGap > .01 ? t.dashGap : t.dash;
    e.setLineDash([t.dash, a]), e.lineDashOffset = -t.dashOffset, e.lineCap = r;
  }
  function ng(e, t, r) {
    let a = t ? [...e, e[0]] : e;
    if (a.length < 2) return [];
    let i = [0];
    for (let e = 1; e < a.length; e++) i.push(i[e - 1] + Math.hypot(a[e].x - a[e - 1].x, a[e].y - a[e - 1].y));
    let n = i[i.length - 1];
    if (n < 1e-6) return [];
    let o = Math.min(r.trimStart, r.trimEnd) / 100,
      l = Math.max(r.trimStart, r.trimEnd) / 100;
    if (l - o <= 1e-4) return [];
    if (l - o >= .9999) return [{
      points: a,
      start: 0,
      end: 1
    }];
    let s = r.trimOffset / 360;
    o += s, l += s;
    let p = Math.floor(o),
      u = e => {
        if (e <= 0) return a[0];
        if (e >= n) return a[a.length - 1];
        let t = 1;
        for (; t < i.length - 1 && i[t] < e;) t++;
        let r = i[t] - i[t - 1],
          o = r < 1e-9 ? 0 : (e - i[t - 1]) / r;
        return {
          x: a[t - 1].x + (a[t].x - a[t - 1].x) * o,
          y: a[t - 1].y + (a[t].y - a[t - 1].y) * o
        };
      },
      c = (e, t) => {
        let r = [u(e)];
        for (let n = 0; n < a.length; n++) i[n] > e + 1e-6 && i[n] < t - 1e-6 && r.push(a[n]);
        return r.push(u(t)), r;
      },
      d = (o -= p) * n,
      f = (l -= p) * n;
    if (f <= n + 1e-6) return [{
      points: c(d, Math.min(f, n)),
      start: o,
      end: Math.min(l, 1)
    }];
    if (t) return [{
      points: [...c(d, n), ...c(0, f - n).slice(1)],
      start: o,
      end: l
    }];
    let m = [];
    return n - d > 1e-6 && m.push({
      points: c(d, n),
      start: o,
      end: 1
    }), f - n > 1e-6 && m.push({
      points: c(0, f - n),
      start: 0,
      end: l - 1
    }), m;
  }
  function nx(e, t, r) {
    let a = t ? [...e, e[0]] : e;
    if (a.length < 2) return [];
    let i = [0];
    for (let e = 1; e < a.length; e++) i.push(i[e - 1] + Math.hypot(a[e].x - a[e - 1].x, a[e].y - a[e - 1].y));
    let n = i[i.length - 1];
    if (n < 1e-6) return [];
    if (!nd(r)) return [{
      points: a,
      start: 0,
      end: 1
    }];
    let o = Math.max(.01, r.dash),
      l = r.dashGap > .01 ? r.dashGap : o,
      s = o + l,
      p = e => {
        if (e <= 0) return a[0];
        if (e >= n) return a[a.length - 1];
        let t = 1;
        for (; t < i.length - 1 && i[t] < e;) t++;
        let r = (e - i[t - 1]) / Math.max(1e-9, i[t] - i[t - 1]);
        return {
          x: a[t - 1].x + (a[t].x - a[t - 1].x) * r,
          y: a[t - 1].y + (a[t].y - a[t - 1].y) * r
        };
      },
      u = (e, t) => {
        let r = [p(e)];
        for (let n = 1; n < a.length - 1; n++) i[n] > e + 1e-6 && i[n] < t - 1e-6 && r.push(a[n]);
        return r.push(p(t)), r;
      },
      c = [],
      d = (r.dashOffset % s + s) % s,
      f = Math.floor((-d - o) / s);
    for (;;) {
      let e = f * s + d,
        t = e + o;
      if (e >= n) break;
      let r = Math.max(0, e),
        a = Math.min(n, t);
      a - r > 1e-4 && c.push({
        points: u(r, a),
        start: r / n,
        end: a / n
      }), f++;
    }
    return c;
  }
  function nv(e, t) {
    for (let r of t) if (!(r.length < 2)) {
      e.beginPath(), e.moveTo(r[0].x, r[0].y);
      for (let t = 1; t < r.length; t++) e.lineTo(r[t].x, r[t].y);
      e.stroke();
    }
  }
  function nb(e) {
    let t = new Path2D();
    for (let r of tw(e)) {
      let e = r.vertices;
      if (0 === e.length) continue;
      t.moveTo(e[0].p.x, e[0].p.y);
      let a = r.closed ? e.length : e.length - 1;
      for (let r = 0; r < a; r++) {
        let a = e[r],
          i = e[(r + 1) % e.length];
        t.bezierCurveTo(a.p.x + a.out.x, a.p.y + a.out.y, i.p.x + i.in.x, i.p.y + i.in.y, i.p.x, i.p.y);
      }
      r.closed && t.closePath();
    }
    return t;
  }
  function nS(e) {
    return "evenodd" === e.fillRule ? "evenodd" : "nonzero";
  }
  function nP(e, t, r, a) {
    let i = 3 * (a - 3 * r + 3 * t - e),
      n = 6 * (r - 2 * t + e),
      o = 3 * (t - e),
      l = [];
    if (1e-9 > Math.abs(i)) {
      if (Math.abs(n) > 1e-9) {
        let e = -o / n;
        e > 0 && e < 1 && l.push(e);
      }
      return l;
    }
    let s = n * n - 4 * i * o;
    if (s < 0) return l;
    let p = Math.sqrt(s);
    for (let e of [(-n + p) / (2 * i), (-n - p) / (2 * i)]) e > 0 && e < 1 && l.push(e);
    return l;
  }
  function nM(e, t, r, a, i) {
    let n = 1 - i;
    return n * n * n * e + 3 * n * n * i * t + 3 * n * i * i * r + i * i * i * a;
  }
  function nA(e) {
    let t = 1 / 0,
      r = 1 / 0,
      a = -1 / 0,
      i = -1 / 0,
      n = !1,
      o = (e, n) => {
        e < t && (t = e), n < r && (r = n), e > a && (a = e), n > i && (i = n);
      };
    for (let t of tw(e)) {
      let e = t.vertices;
      if (0 === e.length) continue;
      for (let t of (n = !0, e)) o(t.p.x, t.p.y);
      let r = t.closed ? e.length : e.length - 1;
      for (let t = 0; t < r; t++) {
        let r = e[t],
          a = e[(t + 1) % e.length],
          i = [r.p.x, r.p.x + r.out.x, a.p.x + a.in.x, a.p.x],
          n = [r.p.y, r.p.y + r.out.y, a.p.y + a.in.y, a.p.y];
        for (let e of nP(i[0], i[1], i[2], i[3])) o(nM(i[0], i[1], i[2], i[3], e), r.p.y);
        for (let e of nP(n[0], n[1], n[2], n[3])) o(r.p.x, nM(n[0], n[1], n[2], n[3], e));
      }
    }
    return n ? {
      minX: t,
      minY: r,
      maxX: a,
      maxY: i
    } : null;
  }
  function nw(e, t, r, a) {
    let i = nA(e);
    if (!i) return null;
    let n = function (e, t, r, a) {
      if (!(t > .01)) return 0;
      let i = 1;
      if (void 0 !== a ? "miter" === a : "round" !== r && void 0 !== r) for (let t of nC(e)) {
        let e = t.points;
        t.closed && e.length > 1 && e.pop(), i = Math.max(i, no(e, t.closed));
      }
      return t / 2 * i;
    }(e, t, r, a);
    return 0 === n ? i : {
      minX: i.minX - n,
      minY: i.minY - n,
      maxX: i.maxX + n,
      maxY: i.maxY + n
    };
  }
  function n_(e, t) {
    let r = e.vertices;
    if (0 === r.length) return [];
    let a = [{
        x: r[0].p.x,
        y: r[0].p.y
      }],
      i = e.closed ? r.length : r.length - 1;
    for (let e = 0; e < i; e++) {
      let i = r[e],
        n = r[(e + 1) % r.length],
        o = i.p.x + i.out.x,
        l = i.p.y + i.out.y,
        s = n.p.x + n.in.x,
        p = n.p.y + n.in.y;
      for (let e = 1; e <= t; e++) {
        let r = e / t;
        a.push({
          x: nM(i.p.x, o, s, n.p.x, r),
          y: nM(i.p.y, l, p, n.p.y, r)
        });
      }
    }
    return a;
  }
  function nC(e, t = 24) {
    return tw(e).map(e => ({
      points: n_(e, t),
      closed: e.closed
    })).filter(e => e.points.length > 0);
  }
  e.s(["applyPathEffect", 0, iu, "flattenPathAdaptive", 0, function (e, t) {
    let r = [];
    for (let a of tw(e)) {
      if (a.vertices.length < 2) continue;
      let e = iU(a.vertices),
        i = Math.max(1, e.maxX - e.minX, e.maxY - e.minY),
        n = Math.max(1e-5, 1e-7 * i),
        o = t ?? Math.max(.05, Math.min(.75, i / 1400));
      r.push({
        points: iz(a.vertices, o, n, a.closed).map(e => e.p),
        closed: a.closed
      });
    }
    return r;
  }, "refitContourToSources", 0, iX, "roundCorners", 0, i4], 46990), e.s(["RASTER_SCALE_MIN", 0, .125, "matrixScale", 0, function (e) {
    return (Math.hypot(e[0], e[1]) + Math.hypot(e[2], e[3])) / 2;
  }, "quantizeRasterScale", 0, i6], 68630), e.s(["TexturePool", 0, class {
    format;
    gl;
    free;
    used;
    width;
    height;
    constructor(e, t = "rgba8") {
      this.format = t, this.free = [], this.used = [], this.width = 0, this.height = 0, this.gl = e;
    }
    setSize(e, t) {
      (e !== this.width || t !== this.height) && (this.destroy(), this.width = e, this.height = t);
    }
    get size() {
      return {
        width: this.width,
        height: this.height
      };
    }
    acquire() {
      let e = this.free.pop();
      if (e) {
        this.used.push(e);
        let t = this.gl;
        return t.bindFramebuffer(t.FRAMEBUFFER, e.fbo), t.viewport(0, 0, this.width, this.height), t.clearColor(0, 0, 0, 0), t.clear(t.COLOR_BUFFER_BIT), e;
      }
      let t = this.gl,
        r = i9(t);
      t.bindTexture(t.TEXTURE_2D, r), t.texImage2D(t.TEXTURE_2D, 0, "rgba32f" === this.format ? t.RGBA32F : "rgba16f" === this.format ? t.RGBA16F : t.RGBA, this.width, this.height, 0, t.RGBA, "rgba32f" === this.format ? t.FLOAT : "rgba16f" === this.format ? t.HALF_FLOAT : t.UNSIGNED_BYTE, null);
      let a = t.createFramebuffer();
      if (!a) throw Error("Failed to create framebuffer");
      t.bindFramebuffer(t.FRAMEBUFFER, a), t.framebufferTexture2D(t.FRAMEBUFFER, t.COLOR_ATTACHMENT0, t.TEXTURE_2D, r, 0), t.bindFramebuffer(t.FRAMEBUFFER, null);
      let i = {
        texture: r,
        fbo: a
      };
      return this.used.push(i), i;
    }
    release(e) {
      let t = this.used.indexOf(e);
      -1 !== t && (this.used.splice(t, 1), this.free.push(e));
    }
    releaseAll() {
      this.free.push(...this.used), this.used = [];
    }
    destroy() {
      let e = this.gl;
      for (let t of [...this.free, ...this.used]) e.deleteTexture(t.texture), e.deleteFramebuffer(t.fbo);
      this.free = [], this.used = [];
    }
  }, "createSourceTexture", 0, i9, "requireHdrRendering", 0, i7, "uploadFloatSource", 0, function (e, t, r, a, i) {
    if (i7(e), Math.max(r, a) > e.getParameter(e.MAX_TEXTURE_SIZE)) throw Error("EXR exceeds this GPU's maximum texture size.");
    e.bindTexture(e.TEXTURE_2D, t), e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !1), e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL, !1), e.texImage2D(e.TEXTURE_2D, 0, e.RGBA32F, r, a, 0, e.RGBA, e.FLOAT, i);
  }, "uploadSource", 0, i8], 36873), e.s(["applyDash", 0, ny, "cssColor", 0, ne, "dashIsActive", 0, nd, "dashPolyline", 0, nx, "isGradientPaint", 0, nt, "paintToStyle", 0, nr, "rampPos", 0, ni, "sampleStops", 0, na, "sharpMiterScale", 0, no, "strokeExtrasActive", 0, function (e) {
    return nc(e) || nd(e) || nf(e);
  }, "strokePathGradient", 0, nn, "strokePolylines", 0, nv, "strokeTaperedPolyline", 0, nh, "taperIsActive", 0, nf, "taperWidthAt", 0, nm, "trimIsActive", 0, nc, "trimPolylines", 0, ng], 5605);
  class nk {
    gl;
    cache = new Map();
    canvas;
    constructor(e) {
      this.gl = e, this.canvas = new OffscreenCanvas(1, 1);
    }
    get(e, t, r = 1) {
      let a = this.cache.get(e),
        i = nA(t.path);
      if (!i || 2 > tC(t.path)) return null;
      let n = nC(t.path).map(e => {
          let t = e.points;
          return e.closed && t.length > 1 && t.pop(), {
            pts: t,
            closed: e.closed
          };
        }),
        o = (void 0 !== t.join ? "miter" === t.join : "round" !== t.cap && void 0 !== t.cap) ? Math.max(1, ...n.map(e => no(e.pts, e.closed))) : 1,
        l = Math.ceil(t.strokeWidth / 2 * o) + 2,
        s = Math.max(2, Math.ceil(i.maxX - i.minX) + 2 * l),
        p = Math.max(2, Math.ceil(i.maxY - i.minY) + 2 * l),
        u = Math.max(.125, Math.min(i6(r), 4096 / s, 4096 / p)),
        c = `${JSON.stringify(t)}|${u}`;
      if (a && a.key === c) return a;
      let d = Math.max(2, Math.min(4096, Math.round(s * u))),
        f = Math.max(2, Math.min(4096, Math.round(p * u))),
        m = this.canvas.getContext("2d");
      if (!m) return null;
      this.canvas.width = d, this.canvas.height = f, m.setTransform(u, 0, 0, u, 0, 0), m.clearRect(0, 0, s, p), m.save(), m.translate(l - i.minX, l - i.minY);
      let h = nb(t.path),
        y = {
          x: i.minX,
          y: i.minY,
          w: Math.max(1e-4, i.maxX - i.minX),
          h: Math.max(1e-4, i.maxY - i.minY)
        },
        g = nr(m, t.fillPaint, t.fill, y);
      null !== g && (nt(t.fillPaint) || t.fill.a > .001) && tC(t.path) >= 2 && (m.fillStyle = g, m.fill(h, nS(t.path)));
      let x = t.extras,
        v = x && nc(x),
        b = x && nf(x),
        S = "round" === t.cap || void 0 === t.cap ? "round" : "butt",
        P = void 0 !== t.join ? "round" === t.join ? "round" : "miter" : "round" === S ? "round" : "miter";
      if (t.strokeWidth > .01 && b) for (let e of n) {
        let r = e.pts,
          a = v ? ng(r, e.closed, x) : [{
            points: r,
            start: 0,
            end: 1
          }],
          i = !v && e.closed,
          n = a.flatMap(e => nd(x) ? nx(e.points, i, x).map(t => ({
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
            r = (x?.gradientOffset ?? 0) / 360;
          for (let a of n) nh(m, a.points, a.closed, t.strokeWidth, x, S, P, t => na(e.stops, ni(t, r)), a.start, a.end, a.taperFrom, a.taperTo);
        } else {
          let e = nr(m, t.strokePaint, t.stroke, y);
          if (null !== e && (nt(t.strokePaint) || t.stroke.a > .001)) for (let r of (m.fillStyle = e, n)) nh(m, r.points, r.closed, t.strokeWidth, x, S, P, void 0, r.start, r.end, r.taperFrom, r.taperTo);
        }
      } else if (t.strokeWidth > .01 && t.strokePaint?.type === "path") for (let e of n) {
        let r = v ? ng(e.pts, e.closed, x) : [{
            points: e.pts,
            start: 0,
            end: 1
          }],
          a = !v && e.closed;
        for (let e of r) for (let r of x && nd(x) ? nx(e.points, a, x).map(t => ({
          points: t.points,
          start: e.start + t.start * (e.end - e.start),
          end: e.start + t.end * (e.end - e.start),
          closed: !1
        })) : [{
          points: e.points,
          start: e.start,
          end: e.end,
          closed: a
        }]) nn(m, r.points, r.closed, t.strokePaint, t.strokeWidth, S, P, r.start, r.end, (x?.gradientOffset ?? 0) / 360);
      } else {
        let e = nr(m, t.strokePaint, t.stroke, y);
        t.strokeWidth > .01 && null !== e && (nt(t.strokePaint) || t.stroke.a > .001) && (m.strokeStyle = e, m.lineWidth = t.strokeWidth, m.lineJoin = P, m.miterLimit = 10, m.lineCap = S, x && ny(m, x, S), v ? nv(m, n.flatMap(e => ng(e.pts, e.closed, x).map(e => e.points))) : m.stroke(h), m.setLineDash([]), m.lineDashOffset = 0);
      }
      m.restore();
      let M = a?.texture ?? i9(this.gl);
      i8(this.gl, M, this.canvas);
      let A = {
        texture: M,
        width: s,
        height: p,
        cx: i.minX - l + s / 2,
        cy: i.minY - l + p / 2,
        key: c
      };
      return this.cache.set(e, A), A;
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
  function nR(e, t) {
    for (let r of (e.lineCap = "round", e.lineJoin = "round", tw(t))) !function (e, t) {
      let r = t.vertices,
        a = t.closed ? r.length : r.length - 1;
      for (let t = 0; t < a; t++) {
        let a = r[t],
          i = r[(t + 1) % r.length],
          n = a.p.x,
          o = a.p.y,
          l = a.p.x + a.out.x,
          s = a.p.y + a.out.y,
          p = i.p.x + i.in.x,
          u = i.p.y + i.in.y,
          c = i.p.x,
          d = i.p.y,
          f = (n + l) / 2,
          m = (o + s) / 2,
          h = (l + p) / 2,
          y = (s + u) / 2,
          g = (p + c) / 2,
          x = (u + d) / 2,
          v = (f + h) / 2,
          b = (m + y) / 2,
          S = (h + g) / 2,
          P = (y + x) / 2,
          M = (v + S) / 2,
          A = (b + P) / 2;
        e.beginPath(), e.moveTo(n, o), e.bezierCurveTo(f, m, v, b, M, A), e.stroke(), e.beginPath(), e.moveTo(M, A), e.bezierCurveTo(S, P, g, x, c, d), e.stroke();
      }
    }(e, r);
  }
  class nI {
    gl;
    cache = new Map();
    combined;
    shape;
    scratch;
    constructor(e) {
      this.gl = e, this.combined = new OffscreenCanvas(1, 1), this.shape = new OffscreenCanvas(1, 1), this.scratch = new OffscreenCanvas(1, 1);
    }
    get(e, t, r, a, i) {
      let n = t.filter(e => 2 !== e.mode && (e.emptyIsTransparent || tw(e.path).some(e => {
        let t = e.vertices;
        return t.length >= 3 || 2 === t.length && t.some(e => Math.abs(e.in.x) > 1e-6 || Math.abs(e.in.y) > 1e-6 || Math.abs(e.out.x) > 1e-6 || Math.abs(e.out.y) > 1e-6);
      })));
      if (0 === n.length) return null;
      let o = Math.min(1, 4096 / Math.max(a, i)),
        l = Math.max(2, Math.round(a * o)),
        s = Math.max(2, Math.round(i * o)),
        p = [r[0] * o, r[1] * o, r[2] * o, r[3] * o, r[4] * o, r[5] * o],
        u = JSON.stringify({
          m: n,
          x: r,
          w: a,
          h: i
        }),
        c = this.cache.get(e);
      if (c && c.key === u) return c;
      let d = Math.min(512, Math.ceil(Math.max(0, ...n.map(e => (e.feather + Math.max(0, e.expansion)) * o))) + 4),
        f = Math.min(4096, l + 2 * d),
        m = Math.min(4096, s + 2 * d),
        h = Math.max(0, ...n.map(e => e.feather)),
        y = h > 24 ? .25 : h > 2 ? .5 : 1,
        g = Math.max(2, Math.round(f * y)),
        x = Math.max(2, Math.round(m * y));
      for (let e of (this.combined.width !== l && (this.combined.width = l), this.combined.height !== s && (this.combined.height = s), [this.shape, this.scratch])) e.width !== g && (e.width = g), e.height !== x && (e.height = x);
      let v = this.combined.getContext("2d"),
        b = this.shape.getContext("2d"),
        S = this.scratch.getContext("2d");
      if (!v || !b || !S) return null;
      for (let e of (v.setTransform(1, 0, 0, 1, 0, 0), v.clearRect(0, 0, l, s), 1 === n[0].mode && (v.fillStyle = "#fff", v.fillRect(0, 0, l, s)), n)) {
        if (e.feather <= .01 && e.inverted < .5 && e.expansion >= -.01) {
          v.globalAlpha = Math.max(0, Math.min(1, e.opacity / 100)), v.globalCompositeOperation = 1 === e.mode ? "destination-out" : "lighter", v.setTransform(p[0], p[1], p[2], p[3], p[4], p[5]);
          let t = nb(e.path);
          v.fillStyle = "#fff", v.fill(t, nS(e.path)), e.expansion > .01 && (v.lineWidth = 2 * e.expansion, v.strokeStyle = "#fff", nR(v, e.path)), v.setTransform(1, 0, 0, 1, 0, 0);
          continue;
        }
        b.setTransform(1, 0, 0, 1, 0, 0), b.clearRect(0, 0, g, x), b.setTransform(p[0] * y, p[1] * y, p[2] * y, p[3] * y, (p[4] + d) * y, (p[5] + d) * y);
        let t = nb(e.path);
        b.fillStyle = "#fff", b.fill(t, nS(e.path)), Math.abs(e.expansion) > .01 && (b.lineWidth = 2 * Math.abs(e.expansion), b.strokeStyle = "#fff", b.globalCompositeOperation = e.expansion > 0 ? "source-over" : "destination-out", nR(b, e.path), b.globalCompositeOperation = "source-over"), S.setTransform(1, 0, 0, 1, 0, 0), S.clearRect(0, 0, g, x), S.globalCompositeOperation = "source-over", S.filter = e.feather > .01 ? `blur(${e.feather / 2 * o * y}px)` : "none", S.drawImage(this.shape, 0, 0), S.filter = "none", e.inverted >= .5 && (S.globalCompositeOperation = "source-out", S.fillStyle = "#fff", S.fillRect(0, 0, g, x), S.globalCompositeOperation = "source-over"), v.globalAlpha = Math.max(0, Math.min(1, e.opacity / 100)), v.globalCompositeOperation = 1 === e.mode ? "destination-out" : "lighter", v.imageSmoothingEnabled = !0, v.drawImage(this.scratch, d * y, d * y, l * y, s * y, 0, 0, l, s);
      }
      v.globalAlpha = 1, v.globalCompositeOperation = "source-over";
      let P = c?.texture ?? i9(this.gl);
      i8(this.gl, P, this.combined, !1);
      let M = {
        texture: P,
        key: u
      };
      return this.cache.set(e, M), M;
    }
    destroy() {
      for (let e of this.cache.values()) this.gl.deleteTexture(e.texture);
      this.cache.clear();
    }
  }
  e.s(["MaskRasterizer", 0, nI, "PathSourceCache", 0, nk, "bezierBounds", 0, nA, "flattenBezier", 0, function (e, t = 24) {
    return n_({
      closed: e.closed,
      vertices: e.vertices
    }, t);
  }, "flattenBezierContours", 0, nC, "pathVisualBounds", 0, nw], 92826);
  let nT = `
precision highp float;
// Float EXR texture reads must not inherit the sampler's default low precision.
precision highp sampler2D;
uniform vec4 uBlock[8];
#define U_M0      uBlock[0]
#define U_M1      uBlock[1]
#define U_SIZE    uBlock[2]
#define U_COLOR1  uBlock[3]
#define U_COLOR2  uBlock[4]
#define U_PARAMS0 uBlock[5]
#define U_PARAMS1 uBlock[6]
#define U_PARAMS2 uBlock[7]
`,
    nL = `
vec2 toLocal(vec2 fragXY) {
  return vec2(
    U_M0.x * fragXY.x + U_M0.z * fragXY.y + U_M1.x,
    U_M0.y * fragXY.x + U_M0.w * fragXY.y + U_M1.y
  );
}
`,
    nE = `
vec2 fromLocal(vec2 localXY) {
  vec2 q = localXY - U_M1.xy;
  float det = U_M0.x * U_M0.w - U_M0.z * U_M0.y;
  if (abs(det) < 1e-12) return vec2(-1.0e6);
  return vec2(U_M0.w * q.x - U_M0.z * q.y, U_M0.x * q.y - U_M0.y * q.x) / det;
}
`,
    nO = `#version 300 es
${nT}
${nL}
out vec4 fragColor;

const float PI = 3.14159265359;

float sdRoundRect(vec2 p, vec2 half_, float r) {
  float rr = min(r, min(half_.x, half_.y));
  vec2 q = abs(p) - half_ + vec2(rr);
  return length(max(q, vec2(0.0))) + min(max(q.x, q.y), 0.0) - rr;
}

float sdEllipse(vec2 p, vec2 ab) {
  float k0 = length(p / ab);
  float k1 = length(p / (ab * ab));
  return k1 < 1e-5 ? -min(ab.x, ab.y) : k0 * (k0 - 1.0) / max(k1, 1e-5);
}

float sdPolygon(vec2 p, float r, float n) {
  float an = PI / n;
  float angle = atan(p.y, p.x) + PI * 0.5;
  float bn = an * 2.0;
  float a = abs(mod(mod(angle, bn) + bn, bn) - an);
  return length(p) * cos(a) - r * cos(an);
}

float sdStar(vec2 p, float r, float n, float innerRatio) {
  float an = PI / n;
  // extra +an aligns an OUTER tip straight up (-y), matching sdPolygon's
  // vertex convention and the editor's bounding-box math
  float angle = atan(p.y, p.x) + PI * 0.5 + an;
  float bn = an * 2.0;
  float a = abs(mod(mod(angle, bn) + bn, bn) - an);
  float len = length(p);
  vec2 q = len * vec2(cos(a), sin(a));
  float r2 = r * innerRatio;
  vec2 p1 = vec2(r, 0.0);
  vec2 p2 = vec2(cos(an), sin(an)) * r2;
  vec2 e = p2 - p1;
  vec2 w = q - p1;
  float proj = clamp(dot(w, e) / dot(e, e), 0.0, 1.0);
  float d = length(w - e * proj);
  // cross(e, w) is positive inside the star sector; SDF must be negative inside
  float s = sign(e.y * w.x - e.x * w.y);
  return d * s;
}

void main() {
  vec2 local = toLocal(gl_FragCoord.xy);
  vec2 half_ = U_SIZE.xy * 0.5;
  float kind = U_SIZE.z;
  float d;
  if (kind < 0.5) {
    d = sdRoundRect(local, half_, U_PARAMS0.x);
  } else if (kind < 1.5) {
    d = sdEllipse(local, half_);
  } else {
    // rotate the sample point by -phase so the shape appears rotated by +phase
    float ph = U_PARAMS1.x;
    float cph = cos(ph);
    float sph = sin(ph);
    vec2 pl = vec2(cph * local.x + sph * local.y, -sph * local.x + cph * local.y);
    if (kind < 2.5) {
      d = sdPolygon(pl, min(half_.x, half_.y), max(3.0, U_PARAMS0.z));
    } else {
      d = sdStar(pl, min(half_.x, half_.y), max(3.0, U_PARAMS0.z), clamp(U_PARAMS0.w, 0.05, 0.95));
    }
  }
  // Convert the SDF from layer-local units into SCREEN pixels before deriving
  // coverage, by dividing out the local gradient magnitude at this fragment.
  //
  // fwidth(d) alone (an isotropic |dFdx| + |dFdy|) breaks badly under extreme
  // anisotropic scale: at scale.x = 0.5% one screen pixel spans ~200 local units
  // in X but ~1 in Y, so fwidth returns ~200 everywhere and the edge gets
  // smoothstepped across ~200 local units in EVERY direction — the shape bleeds
  // far past its bounds along the *un*-squashed axis. Normalizing by the
  // gradient instead measures the true perpendicular distance to the edge in
  // pixels, so the ramp stays ~1px wide no matter how the layer is scaled.
  float grad = max(length(vec2(dFdx(d), dFdy(d))), 1e-6);
  float strokeW = U_PARAMS0.y;
  float fillA = U_COLOR1.a * clamp(0.5 - d / grad, 0.0, 1.0);
  vec4 color = vec4(U_COLOR1.rgb, fillA);
  if (strokeW > 0.01 && U_COLOR2.a > 0.001) {
    // abs() leaves the gradient magnitude unchanged, so the same divisor holds
    float sd = abs(d) - strokeW * 0.5;
    float strokeA = U_COLOR2.a * clamp(0.5 - sd / grad, 0.0, 1.0);
    float outA = strokeA + color.a * (1.0 - strokeA);
    vec3 outRGB = outA < 1e-5
      ? vec3(0.0)
      : (U_COLOR2.rgb * strokeA + color.rgb * color.a * (1.0 - strokeA)) / max(outA, 1e-5);
    color = vec4(outRGB, outA);
  }
  fragColor = color;
}
`,
    nU = `
// Undo a premultiplied upload, restoring the straight-alpha convention the rest
// of the pipeline works in. Sampling had to happen in premultiplied space so
// LINEAR filtering across an antialiased edge doesn't drag rgb toward black (the
// dark fringe on strokes); this converts back once, after filtering.
vec4 unpremultiplyIf(vec4 c, float flag) {
  return (flag > 0.5 && c.a > 1e-5) ? vec4(c.rgb / c.a, c.a) : c;
}
`,
    nz = `#version 300 es
${nT}
${nL}
${nU}
uniform sampler2D uTex0;
out vec4 fragColor;

void main() {
  vec2 local = toLocal(gl_FragCoord.xy);
  vec2 uv = (local + U_SIZE.xy * 0.5) / U_SIZE.xy;
  vec4 c = unpremultiplyIf(texture(uTex0, clamp(uv, vec2(0.0), vec2(1.0))), U_PARAMS0.x);
  // EXR stays linear in its source texture. Match the legacy gamma-2.2
  // working space used by Exposure, extended to signed values above white.
  if (U_PARAMS0.y > 0.5) c.rgb = sign(c.rgb) * pow(abs(c.rgb), vec3(1.0 / 2.2));
  float inside = step(0.0, uv.x) * step(uv.x, 1.0) * step(0.0, uv.y) * step(uv.y, 1.0);
  fragColor = c * inside;
}
`,
    nN = `#version 300 es
${nT}
${nL}
${nU}
uniform sampler2D uTex0;
out vec4 fragColor;

void main() {
  vec2 local = toLocal(gl_FragCoord.xy);
  vec2 src = U_PARAMS2.z > 0.5
    ? vec2(U_PARAMS1.x * local.x + U_PARAMS1.z * local.y + U_PARAMS2.x,
           U_PARAMS1.y * local.x + U_PARAMS1.w * local.y + U_PARAMS2.y)
    : local;
  vec2 uv = (src + U_SIZE.xy * 0.5) / U_SIZE.xy;
  vec4 c = unpremultiplyIf(texture(uTex0, clamp(uv, vec2(0.0), vec2(1.0))), U_PARAMS0.x);
  if (U_PARAMS0.y > 0.5) c.rgb = sign(c.rgb) * pow(abs(c.rgb), vec3(1.0 / 2.2));
  // Analytic edge coverage instead of a hard step: a stabilized (rotated or
  // sub-pixel shifted) frame otherwise shows a stair-stepped border that
  // crawls from frame to frame. Signed distance to each edge in layer-local
  // px, converted to SCREEN px via the local-space footprint of one fragment
  // (same normalization SHAPE_FRAG uses), gives a ~1px ramp at any scale. An
  // unrotated, pixel-aligned frame lands on exactly 0/1 like the step did.
  vec2 edge = U_SIZE.xy * 0.5 - abs(local);
  vec2 footprint = vec2(
    length(vec2(dFdx(local.x), dFdy(local.x))),
    length(vec2(dFdx(local.y), dFdy(local.y)))
  );
  vec2 cov = clamp(edge / max(footprint, vec2(1e-6)) + 0.5, 0.0, 1.0);
  float inside = cov.x * cov.y;
  // straight alpha: coverage scales alpha only; rgb is zeroed once fully
  // outside so the border stays black-transparent as before
  fragColor = vec4(c.rgb * step(1e-6, inside), c.a * inside);
}
`,
    nB = `
float blendChannel(float s, float d, float mode) {
  if (mode < 0.5) return s;
  if (mode < 1.5) return s * d;
  if (mode < 2.5) return 1.0 - (1.0 - s) * (1.0 - d);
  if (mode < 3.5) return d < 0.5 ? 2.0 * s * d : 1.0 - 2.0 * (1.0 - s) * (1.0 - d);
  if (mode < 4.5) return min(s + d, 1.0);
  if (mode < 5.5) return min(s, d);
  if (mode < 6.5) return max(s, d);
  if (mode < 7.5) return s >= 1.0 ? 1.0 : 1.0 - min(1.0, (1.0 - d) / max(s, 1e-5)); // color burn
  if (mode < 8.5) return max(s + d - 1.0, 0.0);                                     // linear burn
  if (mode < 9.5) return s <= 0.0 ? 0.0 : min(1.0, d / max(1.0 - s, 1e-5));         // color dodge
  if (mode < 10.5) {                                                                // soft light (W3C)
    if (s <= 0.5) return d - (1.0 - 2.0 * s) * d * (1.0 - d);
    float g = d <= 0.25 ? ((16.0 * d - 12.0) * d + 4.0) * d : sqrt(d);
    return d + (2.0 * s - 1.0) * (g - d);
  }
  if (mode < 11.5) return s < 0.5 ? 2.0 * s * d : 1.0 - 2.0 * (1.0 - s) * (1.0 - d); // hard light
  if (mode < 12.5) {                                                                 // vivid light
    if (s <= 0.5) return 1.0 - min(1.0, (1.0 - d) / max(2.0 * s, 1e-5));
    return min(1.0, d / max(2.0 * (1.0 - s), 1e-5));
  }
  if (mode < 13.5) return clamp(d + 2.0 * s - 1.0, 0.0, 1.0);                        // linear light
  if (mode < 14.5) return s < 0.5 ? min(d, 2.0 * s) : max(d, 2.0 * s - 1.0);         // pin light
  if (mode < 15.5) return (s + d) >= 1.0 ? 1.0 : 0.0;                                // hard mix
  if (mode < 16.5) return abs(s - d);                                                // difference
  if (mode < 17.5) return s + d - 2.0 * s * d;                                       // exclusion
  if (mode < 18.5) return max(d - s, 0.0);                                           // subtract
  return s <= 0.0 ? 1.0 : min(1.0, d / max(s, 1e-5));                                // divide
}

float lumOf(vec3 c) { return dot(c, vec3(0.3, 0.59, 0.11)); }

vec3 clipColor(vec3 c) {
  float l = lumOf(c);
  float n = min(min(c.r, c.g), c.b);
  float x = max(max(c.r, c.g), c.b);
  if (n < 0.0) c = l + (c - l) * l / max(l - n, 1e-5);
  if (x > 1.0) c = l + (c - l) * (1.0 - l) / max(x - l, 1e-5);
  return c;
}

vec3 setLum(vec3 c, float l) { return clipColor(c + (l - lumOf(c))); }

float satOf(vec3 c) { return max(max(c.r, c.g), c.b) - min(min(c.r, c.g), c.b); }

vec3 setSat(vec3 c, float s) {
  float mn = min(min(c.r, c.g), c.b);
  float mx = max(max(c.r, c.g), c.b);
  return mx > mn ? (c - mn) * s / (mx - mn) : vec3(0.0);
}

// non-separable modes operating on whole RGB triples (mode >= 19.5)
vec3 blendNonSeparable(vec3 s, vec3 d, float mode) {
  if (mode < 20.5) return lumOf(s) < lumOf(d) ? s : d;           // darker color
  if (mode < 21.5) return lumOf(s) > lumOf(d) ? s : d;           // lighter color
  if (mode < 22.5) return setLum(setSat(s, satOf(d)), lumOf(d)); // hue
  if (mode < 23.5) return setLum(setSat(d, satOf(s)), lumOf(d)); // saturation
  if (mode < 24.5) return setLum(s, lumOf(d));                   // color
  return setLum(d, lumOf(s));                                    // luminosity
}

// pseudo-random per-pixel hash for Dissolve
float dissolveHash(vec2 p) {
  return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453);
}
`,
    nF = `#version 300 es
${nT}
uniform sampler2D uTex0; // src (layer)
uniform sampler2D uTex1; // dst (accumulation)
out vec4 fragColor;
${nB}
void main() {
  vec2 dims = vec2(textureSize(uTex0, 0));
  vec2 uv = gl_FragCoord.xy / dims;
  vec4 src = texture(uTex0, uv);
  vec4 dst = texture(uTex1, uv);
  float opacity = U_PARAMS0.x;
  float mode = U_PARAMS0.y;
  src.a = src.a * opacity;

  // Dissolve: opacity becomes a per-pixel stochastic keep/discard — kept
  // pixels render fully opaque in normal mode (AE behavior)
  if (mode > 25.5) {
    src.a = src.a > dissolveHash(gl_FragCoord.xy) ? texture(uTex0, uv).a : 0.0;
    mode = 0.0;
  }

  vec3 blended = mode > 19.5
    ? blendNonSeparable(clamp(src.rgb, 0.0, 1.0), clamp(dst.rgb, 0.0, 1.0), mode)
    : vec3(
        blendChannel(src.r, dst.r, mode),
        blendChannel(src.g, dst.g, mode),
        blendChannel(src.b, dst.b, mode)
      );
  // A blend result is only meaningful against a backdrop, so it is weighted by
  // how much has actually accumulated below. Where nothing is beneath
  // (dst.a == 0) this lands on src.rgb, so the layer stays VISIBLE and renders
  // exactly as if its mode were Normal instead of vanishing -- then eases into
  // the true blend as a backdrop fills in underneath it.
  vec3 srcRGB = mix(src.rgb, blended, dst.a);

  float outA = src.a + dst.a * (1.0 - src.a);
  vec3 outRGB = outA > 1e-5
    ? (srcRGB * src.a + dst.rgb * dst.a * (1.0 - src.a)) / outA
    : vec3(0.0);
  fragColor = vec4(outRGB, outA);
}
`,
    nD = `#version 300 es
${nT}
${nL}
uniform sampler2D uTex0;
out vec4 fragColor;

void main() {
  vec2 dims = vec2(textureSize(uTex0, 0));
  vec4 c = texture(uTex0, gl_FragCoord.xy / dims);
  vec2 lp = toLocal(gl_FragCoord.xy) - U_PARAMS0.xy;
  vec2 e = U_PARAMS0.zw * 0.5 - abs(lp);
  float edge = min(e.x, e.y);
  // Gradient-normalized rather than fwidth-based, for the same reason as the
  // shape rasterizer: an isotropic width is dominated by whichever axis is
  // squashed hardest, which would fade coverage across hundreds of local units
  // on the other axis and let the layer bleed past the very bounds this pass
  // exists to enforce.
  float grad = max(length(vec2(dFdx(edge), dFdy(edge))), 1e-6);
  fragColor = c * clamp(edge / grad, 0.0, 1.0);
}
`,
    nj = `#version 300 es
${nT}
uniform sampler2D uTex0; // layer (straight alpha)
uniform sampler2D uTex1; // matte source (straight alpha)
out vec4 fragColor;

void main() {
  vec2 dims = vec2(textureSize(uTex0, 0));
  vec2 uv = gl_FragCoord.xy / dims;
  vec4 src = texture(uTex0, uv);
  vec4 matte = texture(uTex1, uv);
  float luma = clamp(dot(matte.rgb, vec3(0.2126, 0.7152, 0.0722)), 0.0, 1.0);
  float ma = matte.a * mix(1.0, luma, U_PARAMS0.z) * U_PARAMS0.y;
  ma = mix(ma, 1.0 - ma, U_PARAMS0.x);
  fragColor = vec4(src.rgb, src.a * ma);
}
`,
    nX = `#version 300 es
${nT}
uniform sampler2D uTex0; // processed accumulation
uniform sampler2D uTex1; // original accumulation
uniform sampler2D uTex2; // adjustment layer raster (straight alpha mask)
out vec4 fragColor;
${nB}
void main() {
  vec2 dims = vec2(textureSize(uTex0, 0));
  vec2 uv = gl_FragCoord.xy / dims;
  vec4 processed = texture(uTex0, uv);
  vec4 original = texture(uTex1, uv);
  float mask = texture(uTex2, uv).a;
  float w = clamp(U_PARAMS0.x * mask, 0.0, 1.0);
  float mode = U_PARAMS0.y;

  if (mode < 0.5) {
    fragColor = mix(original, processed, w);
    return;
  }

  vec4 src = processed;
  vec4 dst = original;
  // src coverage = processed alpha * adjustment opacity/mask, and (like the
  // compositor) non-normal modes only appear where a backdrop exists
  src.a = src.a * w * dst.a;

  // Dissolve: stochastic per-pixel keep/discard, then normal compositing
  if (mode > 25.5) {
    src.a = src.a > dissolveHash(gl_FragCoord.xy) ? processed.a * dst.a : 0.0;
    vec3 nRGB0 = src.rgb;
    float nA0 = src.a + dst.a * (1.0 - src.a);
    vec3 nOut = nA0 > 1e-5 ? (nRGB0 * src.a + dst.rgb * dst.a * (1.0 - src.a)) / nA0 : vec3(0.0);
    fragColor = vec4(nOut, nA0);
    return;
  }

  vec3 blended = mode > 19.5
    ? blendNonSeparable(clamp(src.rgb, 0.0, 1.0), clamp(dst.rgb, 0.0, 1.0), mode)
    : vec3(
        blendChannel(src.r, dst.r, mode),
        blendChannel(src.g, dst.g, mode),
        blendChannel(src.b, dst.b, mode)
      );
  vec3 srcRGB = mix(src.rgb, blended, dst.a);

  float outA = src.a + dst.a * (1.0 - src.a);
  vec3 outRGB = outA > 1e-5
    ? (srcRGB * src.a + dst.rgb * dst.a * (1.0 - src.a)) / outA
    : vec3(0.0);
  fragColor = vec4(outRGB, outA);
}
`,
    nW = `#version 300 es
${nT}
uniform sampler2D uTex0; // new sample
uniform sampler2D uTex1; // accumulator
out vec4 fragColor;

void main() {
  vec2 dims = vec2(textureSize(uTex0, 0));
  vec2 uv = gl_FragCoord.xy / dims;
  vec4 sample0 = texture(uTex0, uv);
  vec4 acc = texture(uTex1, uv);
  float w = U_PARAMS0.x;

  vec3 accP = acc.rgb * acc.a;
  vec3 sampleP = sample0.rgb * sample0.a;
  vec3 outP = mix(accP, sampleP, w);
  float outA = mix(acc.a, sample0.a, w);

  fragColor = outA > 1e-5 ? vec4(outP / outA, outA) : vec4(0.0);
}
`,
    nY = `#version 300 es
${nT}
uniform sampler2D uTex0; // new echo sample
uniform sampler2D uTex1; // accumulator
out vec4 fragColor;

void main() {
  vec2 dims = vec2(textureSize(uTex0, 0));
  vec2 uv = gl_FragCoord.xy / dims;
  float op = U_PARAMS0.x;
  float intensity = U_PARAMS0.y;
  float blendW = U_PARAMS0.z;
  vec4 s = texture(uTex0, uv);
  vec4 a = texture(uTex1, uv);
  // premultiplied, intensity-scaled echo + premultiplied accumulator
  vec3 ePM = s.rgb * s.a * intensity;
  float eA = s.a * clamp(intensity, 0.0, 1.0);
  vec3 aPM = a.rgb * a.a;
  vec3 oPM;
  float oA;
  if (op < 0.5) {            // Add
    oPM = aPM + ePM;
    oA = min(a.a + eA, 1.0);
  } else if (op < 1.5) {     // Maximum
    oPM = max(aPM, ePM);
    oA = max(a.a, eA);
  } else if (op < 2.5) {     // Minimum (only where both echoes have coverage)
    oPM = min(aPM, ePM);
    oA = min(a.a, eA);
  } else if (op < 3.5) {     // Screen (premultiplied screen = additive-ish)
    oPM = 1.0 - (1.0 - aPM) * (1.0 - clamp(ePM, 0.0, 1.0));
    oA = a.a + eA * (1.0 - a.a);
  } else if (op < 4.5) {     // Composite in Back: echo stacks BEHIND acc
    oPM = aPM + ePM * (1.0 - a.a);
    oA = a.a + eA * (1.0 - a.a);
  } else if (op < 5.5) {     // Composite in Front: echo stacks ON TOP
    oPM = ePM + aPM * (1.0 - eA);
    oA = eA + a.a * (1.0 - eA);
  } else {                   // Blend: running average of all echoes
    oPM = mix(aPM, ePM, blendW);
    oA = mix(a.a, eA, blendW);
  }
  fragColor = oA > 1e-5 ? vec4(clamp(oPM / oA, 0.0, 1.0), oA) : vec4(0.0);
}
`,
    nH = `#version 300 es
${nT}
uniform sampler2D uTex0;
out vec4 fragColor;

void main() {
  vec2 uv = (gl_FragCoord.xy + U_PARAMS0.xy) / U_SIZE.xy;
  fragColor = texture(uTex0, uv);
}
`,
    nq = `#version 300 es
${nT}
uniform sampler2D uTex0;
out vec4 fragColor;

void main() {
  vec2 uv = gl_FragCoord.xy / U_SIZE.xy;
  fragColor = texture(uTex0, uv);
}
`,
    nG = `#version 300 es
${nT}
uniform sampler2D uTex0;
out vec4 fragColor;

void main() {
  ivec2 origin = ivec2(U_PARAMS0.xy);
  ivec2 limit = ivec2(U_PARAMS0.zw);
  int block = int(U_PARAMS1.x);
  ivec2 tile = origin + ivec2(gl_FragCoord.xy) * block;
  ivec2 tileEnd = min(tile + ivec2(block), limit);
  ivec2 lo = ivec2(block);
  ivec2 hi = ivec2(-1);
  for (int y = tile.y; y < tileEnd.y; y++) {
    for (int x = tile.x; x < tileEnd.x; x++) {
      if (texelFetch(uTex0, ivec2(x, y), 0).a <= 0.0) continue;
      ivec2 o = ivec2(x, y) - tile;
      lo = min(lo, o);
      hi = max(hi, o);
    }
  }
  if (hi.x < 0) { fragColor = vec4(0.0); return; }
  fragColor = vec4(float(lo.x), float(lo.y), float(hi.x), float(hi.y) + 1.0) / 255.0;
}
`,
    n$ = `#version 300 es
${nT}
uniform sampler2D uTex0;
uniform float uFlipY;
out vec4 fragColor;

void main() {
  vec2 dims = U_SIZE.xy;
  vec2 uv = gl_FragCoord.xy / dims;
  uv.y = mix(uv.y, 1.0 - uv.y, uFlipY);
  vec4 c = texture(uTex0, uv);
  vec4 bg = U_COLOR1;
  float outA = c.a + bg.a * (1.0 - c.a);
  vec3 outRGB = outA > 1e-5
    ? (c.rgb * c.a + bg.rgb * bg.a * (1.0 - c.a)) / outA
    : vec3(0.0);
  fragColor = vec4(outRGB * outA, outA);
}
`,
    nJ = `#version 300 es
${nT}
uniform sampler2D uTex0;
uniform float uFlipY;
out vec4 fragColor;

void main() {
  vec2 uv = gl_FragCoord.xy / U_SIZE.xy;
  uv.y = mix(uv.y, 1.0 - uv.y, uFlipY);
  fragColor = texture(uTex0, uv);
}
`;
  e.s(["ADJUSTMENT_MIX_FRAG", 0, nX, "ALPHA_BOUNDS_FRAG", 0, nG, "ALPHA_BOUNDS_GRID", 0, 128, "BLEND_HELPERS_GLSL", 0, nB, "BLIT_FRAG", 0, n$, "BLIT_PREMULTIPLIED_FRAG", 0, nJ, "CLIP_RECT_FRAG", 0, nD, "COMPOSITE_FRAG", 0, nF, "COPY_FRAG", 0, nq, "CROP_FRAG", 0, nH, "ECHO_COMBINE_FRAG", 0, nY, "FROM_LOCAL", 0, nE, "MATTE_FRAG", 0, nj, "MOTION_BLUR_ACCUM_FRAG", 0, nW, "SHAPE_FRAG", 0, nO, "TEXTURED_FRAG", 0, nz, "TO_LOCAL", 0, nL, "UNIFORM_GLSL", 0, nT, "VIDEO_FRAG", 0, nN], 44701);
  let nV = ["Linear", "Ease In", "Ease Out", "Ease In Out", "Back Out", "Elastic Out", "Bounce Out"],
    nZ = [0, 0, 0, 0, .1, .25, 0];
  e.s(["TEXT_EASING_DEFAULT", 0, 0, "TEXT_EASING_OPTIONS", 0, nV, "applyTextEasing", 0, function (e, t, r = 1) {
    let a = t <= 0 ? 0 : t >= 1 ? 1 : t;
    if (0 === a || 1 === a) return a;
    let i = r >= 1 ? 1 : r <= 0 ? 0 : r;
    if (0 === i) return a;
    let n = function (e, t) {
      switch (Math.round(e)) {
        case 1:
          return t * t * t;
        case 2:
          return 1 - Math.pow(1 - t, 3);
        case 3:
          return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
        case 4:
          return 1 + 2.70158 * Math.pow(t - 1, 3) + 1.70158 * Math.pow(t - 1, 2);
        case 5:
          return Math.pow(2, -10 * t) * Math.sin(2 * Math.PI / 3 * (10 * t - .75)) + 1;
        case 6:
          {
            let e = t;
            if (e < .36363636363636365) return 7.5625 * e * e;
            if (e < .7272727272727273) return 7.5625 * (e -= .5454545454545454) * e + .75;
            if (e < .9090909090909091) return 7.5625 * (e -= .8181818181818182) * e + .9375;
            return 7.5625 * (e -= .9545454545454546) * e + .984375;
          }
        default:
          return t;
      }
    }(e, a);
    return 1 === i ? n : a + (n - a) * i;
  }, "easingOvershoot", 0, function (e, t = 1) {
    return (nZ[Math.round(e)] ?? 0) * Math.min(1, Math.max(0, t));
  }], 99987);
  let nK = {
      blur: 0,
      exposure: 0,
      scaleX: 1,
      scaleY: 1,
      slideX: 0,
      slideY: 0,
      rotation: 0,
      splitX: 0,
      splitY: 0,
      splitSpin: 0,
      splitZoomX: 0,
      splitZoomY: 0,
      opacity: 1
    },
    nQ = {
      slideX: 0,
      slideY: 0,
      rotation: 0,
      scaleX: 1,
      scaleY: 1
    };
  function n0(e, t) {
    return "number" == typeof e && Number.isFinite(e) ? Math.min(t, Math.max(0, e)) : 0;
  }
  function n1(e, t) {
    let r = Math.imul(0 | e, 0x165667b1) ^ Math.imul(t, 0x27d4eb2f);
    return (((r = Math.imul(r ^ r >>> 13, 0x4bf19f61)) ^ r >>> 16) >>> 0) / 0xffffffff;
  }
  function n2(e, t, r) {
    let a = Math.floor(e),
      i = r > 0 ? Math.min(1, (e - a) / r) : 1,
      n = i * i * (3 - 2 * i),
      o = n1(a, t),
      l = n1(a + 1, t);
    return {
      value: o * (1 - n) + l * n,
      derivative: r > 0 && i < 1 ? (l - o) * 6 * i * (1 - i) / r : 0
    };
  }
  function n3(e) {
    return !("number" == typeof e && Number.isFinite(e)) || e > .5;
  }
  function n5(e, t, r, a) {
    return "number" == typeof e && Number.isFinite(e) ? Math.min(a, Math.max(r, e)) : t;
  }
  function n4(e) {
    var t;
    let r = e.slide && "object" == typeof e.slide ? e.slide : {},
      a = e.scale && "object" == typeof e.scale ? e.scale : {
        x: e.scale,
        y: e.scale
      },
      i = "number" != typeof e.uniformScale || e.uniformScale > .5,
      n = n0(a.x, 400);
    return {
      master: n0(e.amplitude, 1e3) / 100,
      frequency: n0(e.frequency, 120),
      blur: n0(e.blur, 1e3),
      exposure: "number" == typeof (t = e.exposure) && Number.isFinite(t) ? Math.min(400, Math.max(-400, t)) : 0,
      uniform: i,
      scaleX: n,
      scaleY: i ? n : n0(a.y, 400),
      slideX: n0(r.x, 4e3),
      slideY: n0(r.y, 4e3),
      rotation: n0(e.rotation, 720),
      rgbSplit: n0(e.rgbSplit, 1e3),
      opacity: n0(e.opacity, 100)
    };
  }
  let n6 = {
    slideX: 0,
    slideY: 0,
    rotation: 0,
    scaleX: 0,
    scaleY: 0
  };
  function n9(e, t = 0) {
    return function (e, t) {
      let r = n4(e),
        a = () => ({
          sample: {
            ...nK
          },
          velocity: {
            ...n6
          }
        });
      if (0 === r.frequency || 0 === r.master || !Number.isFinite(t)) return a();
      let i = t * r.frequency;
      if (!Number.isFinite(i)) return a();
      let n = Math.round(n5(e.seed, 0, 0, 999999)),
        o = n5(e.mode, 0, 0, 1) >= .5,
        l = o ? function (e, t, r) {
          let a = n5(t.probability, 65, 0, 100) / 100,
            i = n5(t.burstLength, 35, 0, 100) / 100;
          if (0 === i || n1(Math.floor(e), r + 503) >= a) return {
            value: 0,
            derivative: 0
          };
          let n = (e - Math.floor(e)) / i;
          if (n >= 1) return {
            value: 0,
            derivative: 0
          };
          let o = n < .025 ? n / .025 : n > .6 ? (1 - n) / .4 : 1;
          return {
            value: o * o * (3 - 2 * o),
            derivative: 6 * o * (1 - o) * (n < .025 ? 40 : n > .6 ? -2.5 : 0) / i
          };
        }(i, e, n) : {
          value: 1,
          derivative: 0
        };
      if (0 === l.value) return a();
      let s = n5(e.smoothness, 100, 0, 100) / 100,
        p = e => {
          if (o) {
            let t = n1(Math.floor(i), e + n),
              r = n2(i, e + n, 1);
            return {
              value: t * (1 - s) + r.value * s,
              derivative: r.derivative * s
            };
          }
          let t = n2(i + .137 * e, e + n, s),
            r = n2(1.731 * i + .319 * e, e + n + 101, s);
          return {
            value: .7 * t.value + .3 * r.value,
            derivative: .7 * t.derivative + .3 * r.derivative * 1.731
          };
        },
        u = r.master * l.value,
        c = (e, t, a) => {
          let i = p(e),
            n = a ? 2 * i.value - 1 : i.value,
            o = a ? 2 * i.derivative : i.derivative;
          return {
            value: n * t * u || 0,
            derivative: t * r.master * r.frequency * (o * l.value + n * l.derivative) || 0
          };
        },
        d = c(37, r.scaleX / 100, !1),
        f = r.uniform ? d : c(43, r.scaleY / 100, !1),
        m = c(53, r.slideX, !0),
        h = c(71, r.slideY, !0),
        y = c(89, r.rotation * Math.PI / 180, !0),
        g = {
          slideX: m.derivative,
          slideY: h.derivative,
          rotation: y.derivative,
          scaleX: d.derivative,
          scaleY: f.derivative
        },
        x = n3(e.splitOnSlide) ? g.slideX : 0,
        v = n3(e.splitOnSlide) ? g.slideY : 0,
        b = n3(e.splitOnRotation) ? g.rotation : 0,
        S = n3(e.splitOnScale) ? g.scaleX : 0,
        P = n3(e.splitOnScale) ? g.scaleY : 0,
        M = Math.hypot(x, v, 100 * b, 100 * S, 100 * P),
        A = r.rgbSplit * r.master * (M / (240 * r.master + M)),
        w = M > 0 ? A / M : 0,
        _ = Math.round(n5(e.exposureMode, 0, 0, 2)),
        C = p(23).value;
      return {
        velocity: g,
        sample: {
          blur: p(11).value * r.blur * u,
          exposure: (0 === _ ? 2 * C - 1 : C * (1 === _ ? 1 : -1)) * r.exposure * u / 100 || 0,
          scaleX: 1 + d.value,
          scaleY: 1 + f.value,
          slideX: m.value,
          slideY: h.value,
          rotation: y.value,
          splitX: x * w || 0,
          splitY: v * w || 0,
          splitSpin: b * w || 0,
          splitZoomX: S * w || 0,
          splitZoomY: P * w || 0,
          opacity: 1 - Math.min(1, p(157).value * r.opacity * u / 100)
        }
      };
    }(e, t).sample;
  }
  function n8(e) {
    return "number" == typeof e.scaleToFit && e.scaleToFit > .5;
  }
  function n7(e, t) {
    let r = "number" == typeof e && Number.isFinite(e) ? e : 0;
    return 0 === t || 1 === t ? r % (0 === t ? 100 : 200) / 100 : Math.max(-1, Math.min(1, r / 100));
  }
  let oe = [{
    id: "hueVsHue",
    name: "Hue vs Hue",
    input: "Hue",
    output: "Hue shift",
    mode: 0
  }, {
    id: "hueVsSat",
    name: "Hue vs Saturation",
    input: "Hue",
    output: "Saturation",
    mode: 1
  }, {
    id: "hueVsLum",
    name: "Hue vs Luminance",
    input: "Hue",
    output: "Luminance",
    mode: 2
  }, {
    id: "lumVsSat",
    name: "Luminance vs Saturation",
    input: "Luminance",
    output: "Saturation",
    mode: 3
  }, {
    id: "satVsSat",
    name: "Saturation vs Saturation",
    input: "Saturation",
    output: "Saturation",
    mode: 4
  }, {
    id: "satVsLum",
    name: "Saturation vs Luminance",
    input: "Saturation",
    output: "Luminance",
    mode: 5
  }];
  function ot() {
    return {
      closed: !1,
      vertices: [0, 1].map(e => ({
        p: {
          x: e,
          y: .5
        },
        in: {
          x: 0,
          y: 0
        },
        out: {
          x: 0,
          y: 0
        }
      }))
    };
  }
  function or(e, t) {
    let r = (Array.isArray(e?.vertices) ? e.vertices : []).filter(e => Number.isFinite(e?.p?.x) && Number.isFinite(e?.p?.y)).map(({
      p: e
    }) => ({
      x: Math.max(0, Math.min(1, e.x)),
      y: Math.max(0, Math.min(1, e.y))
    })).sort((e, t) => e.x - t.x).filter((e, t, r) => 0 === t || e.x - r[t - 1].x >= .004).slice(0, 8);
    return r.length < 2 ? ot().vertices.map(e => e.p) : (r[0].x = 0, r[r.length - 1].x = 1, t && (r[r.length - 1].y = r[0].y), r);
  }
  e.s(["COLOR_VS_CURVES", 0, oe, "colorCurvePoints", 0, or, "neutralColorCurve", 0, ot], 33541);
  let oa = ["loop"],
    oi = ["loop", "bounce", "overshoot"],
    on = ["wiggle", "time", "parent", "loop", "bounce", "overshoot", "audio"];
  function oo(e, t, r) {
    if (!e.signedIf || void 0 === e.max) return e.min;
    let a = t.params[e.signedIf.param]?.value,
      i = r.find(t => t.id === e.signedIf.param);
    return Math.round("number" == typeof a ? a : i?.default ?? 0) === e.signedIf.equals ? -e.max : e.min;
  }
  function ol(e) {
    let t = new Float32Array(32);
    return e(t), t;
  }
  function os(e) {
    return e.replace("#version 300 es", "#version 300 es\n#define COLOR_HDR 1");
  }
  let op = `#version 300 es
${nT}
uniform sampler2D uTex0;
out vec4 fragColor;
// Canonical effect coordinate contract:
//   compPx() maps the current buffer fragment to composition pixels.
//   bufferPx() maps a composition-pixel distance to this preview buffer.
// Spatial effect parameters must use one of these helpers unless they are
// already evaluated in layer-local coordinates through toLocal().
float effectRes() { return U_SIZE.w > 0.0 ? U_SIZE.w : 1.0; }
vec2 compPx() { return gl_FragCoord.xy / effectRes(); }
float bufferPx(float v) { return v * effectRes(); }
vec2 bufferPx(vec2 v) { return v * effectRes(); }
`,
    ou = `${op}
${nL}
${nE}
const float PI = 3.14159265359;
vec4 coveredTexel(ivec2 p, ivec2 dims, bool clampEdge) {
  // Scale to Fit repeats the buffer's edge pixels so a content rect hanging
  // past the padded buffer still fills; otherwise the boundary is transparent.
  if (clampEdge) p = clamp(p, ivec2(0), dims - 1);
  else if (any(lessThan(p, ivec2(0))) || any(greaterThanEqual(p, dims))) return vec4(0.0);
  vec4 c = texelFetch(uTex0, p, 0);
  return vec4(c.rgb * c.a, c.a);
}
// Largest |a cos t + b sin t| for |t| <= tMax: the sinusoid's peak when the
// window reaches it, otherwise the larger endpoint.
float peakWithin(float a, float b, float tMax) {
  float amp = sqrt(a * a + b * b);
  if (tMax >= PI) return amp;
  float phase = atan(b, a);
  if (abs(phase) <= tMax || abs(abs(phase) - PI) <= tMax) return amp;
  float c = cos(tMax);
  float s = sin(tMax);
  return max(abs(a * c + b * s), abs(a * c - b * s));
}
// Extra zoom that keeps the layer's content rect covered under EVERY jitter
// the params allow. Each rect corner, displaced by every slide extreme and
// squeezed by every scale extreme, is mapped back to local space; the
// rotation window is maximised per local axis in closed form (each axis is a
// sinusoid in the angle). Uniform-per-frame, so the framing never breathes.
float fitScale(vec2 ext, float rotMax, vec2 slideMax, vec2 scaleMax) {
  mat2 Linv = mat2(U_M0.x, U_M0.y, U_M0.z, U_M0.w);
  mat2 L = inverse(Linv);
  float need = 1.0;
  for (int sc = 0; sc < 4; sc++) {
    vec2 inv = 1.0 / mix(vec2(1.0), scaleMax, vec2(sc & 1, sc >> 1));
    for (int axis = 0; axis < 2; axis++) {
      vec2 r = (axis == 0 ? vec2(U_M0.x, U_M0.z) : vec2(U_M0.y, U_M0.w)) * inv;
      float extent = axis == 0 ? ext.x : ext.y;
      for (int k = 0; k < 16; k++) {
        vec2 corner = L * (ext * (vec2(k & 1, (k >> 1) & 1) * 2.0 - 1.0));
        vec2 w = corner - slideMax * (vec2((k >> 2) & 1, k >> 3) * 2.0 - 1.0);
        need = max(need, peakWithin(dot(r, w), r.x * w.y - r.y * w.x, rotMax) / max(extent, 1e-4));
      }
    }
  }
  // a hair past exact so the antialiased rect edge never reveals a sliver
  return need * 1.002;
}
void main() {
  ivec2 dims = textureSize(uTex0, 0);
  bool fit = U_PARAMS1.z > 0.5;
  // exposure is signed: a negative swing darkens, never inverting
  float gain = max(0.0, 1.0 + U_PARAMS1.x);
  vec2 scale = max(vec2(U_PARAMS0.z, U_PARAMS1.y), vec2(1e-4));
  if (!fit && U_PARAMS0.x == 0.0 && U_PARAMS0.y == 0.0 && scale == vec2(1.0) && U_PARAMS0.w == 0.0) {
    vec4 c = texelFetch(uTex0, ivec2(gl_FragCoord.xy), 0);
    fragColor = vec4(clamp(c.rgb * gain, 0.0, 1.0), c.a);
    return;
  }
  vec2 ext = U_M1.zw * 0.5;
  float cover = 1.0;
  if (fit) {
    scale *= fitScale(ext, U_PARAMS1.w, bufferPx(U_PARAMS2.xy), U_PARAMS2.zw);
    // crop to the content rect: the zoomed layer is cut at its own bounding box
    vec2 e = ext - abs(toLocal(gl_FragCoord.xy));
    float edge = min(e.x, e.y);
    float grad = max(length(vec2(dFdx(edge), dFdy(edge))), 1e-6);
    cover = clamp(edge / grad, 0.0, 1.0);
  }
  vec2 center = fromLocal(vec2(0.0));
  vec2 delta = gl_FragCoord.xy - center - bufferPx(U_PARAMS0.xy);
  float c = cos(U_PARAMS0.w);
  float s = sin(U_PARAMS0.w);
  vec2 source = center + vec2(c * delta.x + s * delta.y, -s * delta.x + c * delta.y) / scale;
  // Interpolate premultiplied texels so subpixel motion cannot darken transparent edges.
  vec2 pixel = source - 0.5;
  ivec2 base = ivec2(floor(pixel));
  vec2 weight = fract(pixel);
  vec4 top = mix(coveredTexel(base, dims, fit), coveredTexel(base + ivec2(1, 0), dims, fit), weight.x);
  vec4 bottom = mix(coveredTexel(base + ivec2(0, 1), dims, fit), coveredTexel(base + ivec2(1, 1), dims, fit), weight.x);
  vec4 color = mix(top, bottom, weight.y);
  vec3 rgb = color.a > 0.0 ? color.rgb / color.a : vec3(0.0);
  fragColor = vec4(clamp(rgb * gain, 0.0, 1.0), color.a * cover);
}
`,
    oc = `${op}
${nL}
${nE}
vec4 tap(vec2 uv, bool clampEdge) {
  if (clampEdge) uv = clamp(uv, vec2(0.0), vec2(1.0));
  else if (any(lessThan(uv, vec2(0.0))) || any(greaterThan(uv, vec2(1.0)))) return vec4(0.0);
  return textureLod(uTex0, uv, 0.0);
}
void main() {
  vec2 dims = vec2(textureSize(uTex0, 0));
  vec2 uv = gl_FragCoord.xy / dims;
  if (U_PARAMS0.x == 0.0 && U_PARAMS0.y == 0.0 && U_PARAMS1.x == 0.0 && U_PARAMS1.z == 0.0 && U_PARAMS1.w == 0.0) {
    vec4 color = texture(uTex0, uv);
    fragColor = vec4(color.rgb, color.a * U_PARAMS0.z);
    return;
  }
  vec2 radial = gl_FragCoord.xy - fromLocal(vec2(0.0));
  vec2 split = (bufferPx(U_PARAMS0.xy) + U_PARAMS1.x * vec2(-radial.y, radial.x) + U_PARAMS1.zw * radial) / dims;
  bool clampEdge = U_PARAMS1.y > 0.5;
  if (U_PARAMS0.w > 0.5) {
    vec3 sum = vec3(0.0);
    vec3 coverage = vec3(0.0);
    vec3 totalWeight = vec3(0.0);
    int count = int(clamp(ceil(length(split * dims) * 2.0) + 1.0, 16.0, 96.0));
    for (int i = 0; i < 96; i++) {
      if (i >= count) break;
      float t = float(i) / float(count - 1);
      // Sweep violet through blue, cyan, green, yellow and orange to red.
      float hue = (1.0 - t) * 0.75;
      vec3 wave = abs(fract(vec3(hue) + vec3(0.0, 2.0 / 3.0, 1.0 / 3.0)) * 6.0 - 3.0);
      vec3 weight = clamp(wave - 1.0, 0.0, 1.0);
      vec4 color = tap(uv + split * (2.0 * t - 1.0), clampEdge);
      sum += color.rgb * color.a * weight;
      coverage += color.a * weight;
      totalWeight += weight;
    }
    // Normalize each channel so flat neutral colors stay neutral, and use
    // premultiplied coverage so transparent texels cannot stain the spectrum.
    vec3 premultiplied = sum / totalWeight;
    vec3 channelAlpha = coverage / totalWeight;
    float a = max(max(channelAlpha.r, channelAlpha.g), channelAlpha.b);
    vec3 rgb = a > 0.0 ? premultiplied / a : vec3(0.0);
    fragColor = vec4(clamp(rgb, 0.0, 1.0), a * U_PARAMS0.z);
    return;
  }
  vec4 r = tap(uv + split, clampEdge);
  vec4 g = tap(uv, clampEdge);
  vec4 b = tap(uv - split, clampEdge);
  // Unpremultiply each channel's coverage against the combined silhouette;
  // transparent source RGB must not leak into a separated fringe.
  float a = max(max(r.a, g.a), b.a);
  vec3 rgb = a > 0.0 ? vec3(r.r * r.a, g.g * g.a, b.b * b.a) / a : vec3(0.0);
  fragColor = vec4(clamp(rgb, 0.0, 1.0), a * U_PARAMS0.z);
}
`,
    od = `${op}
void main() {
  vec2 dims = vec2(textureSize(uTex0, 0));
  vec2 uv = gl_FragCoord.xy / dims;
  // U_SIZE.w = resolution scale: params are in COMP pixels, the buffer is
  // resolution-scaled — convert so the look is identical at any resolution
  float RES = U_SIZE.w > 0.0 ? U_SIZE.w : 1.0;
  float radius = U_PARAMS0.x * RES;
  vec2 dir = vec2(U_PARAMS0.y, U_PARAMS0.z) / dims;
  if (radius < 0.01) {
    fragColor = texture(uTex0, uv);
    return;
  }
  // "Repeat Edge Pixels": the alpha channel is NOT blurred — the layer keeps
  // its original crisp silhouette and all blurriness stays inside the visible
  // area (no soft alpha bleeding past the edges). Only RGB is blurred, and it
  // is normalized by the visible samples' alpha so edge colors repeat inward
  // instead of darkening toward transparency.
  float repeatEdge = U_PARAMS0.w;
  // Quality multiplier (Low .25 / Medium .5 / High 1 / Ultra 2); 0 => legacy High
  float qm = U_PARAMS1.x > 0.0 ? U_PARAMS1.x : 1.0;
  float sigma = max(radius * 0.5, 0.5);
  // cover the full 3-sigma support: widen the sample spacing for large radii
  // instead of truncating the kernel (truncation is what makes it look boxy).
  // Fractional offsets are fine — the texture is sampled with linear filtering.
  float support = sigma * 3.0;
  float stepSize = max(support / (128.0 * qm), 1.0 / min(qm, 1.0));
  int taps = int(clamp(ceil(support / stepSize), 1.0, 128.0));
  vec4 sum = vec4(0.0);
  float wsum = 0.0;
  for (int i = -128; i <= 128; i++) {
    if (i < -taps || i > taps) continue;
    float x = float(i) * stepSize;
    float w = exp(-(x * x) / (2.0 * sigma * sigma));
    vec2 tapUV = uv + dir * x;
    vec4 c = textureLod(uTex0, tapUV, 0.0);
    // Twitch opts into transparent buffer boundaries; existing blur passes retain their edge behavior.
    if (U_PARAMS1.y > 0.5 && (any(lessThan(tapUV, vec2(0.0))) || any(greaterThan(tapUV, vec2(1.0))))) c = vec4(0.0);
    // weight color by alpha for correct edges with straight alpha
    sum += vec4(c.rgb * c.a, c.a) * w;
    wsum += w;
  }
  // alpha-weighted color average: only visible pixels contribute color
  vec3 rgb = sum.a > 1e-5 ? sum.rgb / sum.a : vec3(0.0);
  // checked: keep the pass input's own alpha untouched (both separable passes
  // preserve it, so the final alpha is exactly the original layer's alpha)
  float a = repeatEdge > 0.5 ? texture(uTex0, uv).a : sum.a / wsum;
  fragColor = vec4(rgb, a);
}
`,
    of = `${op}
${nL}
const float PI = 3.14159265359;
const int SAMPLES = 512;
const float GOLDEN = 2.39996323; // golden angle (radians)
// cheap per-pixel hash used to dither the sample pattern
float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
void main() {
  vec2 dims = vec2(textureSize(uTex0, 0));
  vec2 uv = gl_FragCoord.xy / dims;
  // U_SIZE.w = resolution scale (comp px -> buffer px)
  float RES = U_SIZE.w > 0.0 ? U_SIZE.w : 1.0;
  float baseRadius = U_PARAMS0.x * RES;
  float blades = floor(U_PARAMS0.y + 0.5); // integer aperture sides (0 => circle)
  float rot = U_PARAMS0.z;      // aperture rotation (radians)
  float gain = max(U_PARAMS0.w, 1.0); // highlight bloom exponent
  float mode = U_PARAMS1.x;
  // anamorphic squash of the aperture (1 = round, <1 squashes vertically)
  float ratio = max(U_COLOR1.z, 0.05);
  float repeatEdge = U_COLOR1.w;
  float falloff = 1.0;
  if (mode > 0.5) {
    // layer-local px: toLocal folds in the layer transform AND the
    // resolution scale, so geometry is resolution-independent and follows
    // the layer's move/rotate/scale like mask controls
    vec2 local = toLocal(gl_FragCoord.xy);
    if (mode > 1.5) {
      // Linear: project onto the start->end axis; 0 at start line, 1 at end
      vec2 p0 = vec2(U_PARAMS2.z, U_PARAMS2.w);
      vec2 p1 = vec2(U_COLOR1.x, U_COLOR1.y);
      vec2 axis = p1 - p0;
      float denom = max(dot(axis, axis), 1e-6);
      falloff = clamp(dot(local - p0, axis) / denom, 0.0, 1.0);
    } else {
      // Radial: elliptical distance, 0 inside the inner ellipse -> 1 at outer
      vec2 center = vec2(U_PARAMS1.y, U_PARAMS1.z);
      vec2 sz = max(vec2(U_PARAMS1.w, U_PARAMS2.x), vec2(1e-3));
      float dist = length((local - center) / sz);
      float inner = clamp(U_PARAMS2.y, 0.0, 0.999);
      falloff = smoothstep(inner, 1.0, dist);
    }
  }
  float radius = baseRadius * falloff;
  if (radius < 0.01) {
    fragColor = texture(uTex0, uv);
    return;
  }
  float an = blades >= 2.5 ? PI / blades : 0.0;
  // per-pixel angular jitter decorrelates the fixed spiral between neighboring
  // pixels, so bright highlights spread into one continuous disc instead of a
  // handful of discrete "duplicate" bokeh copies at large radii
  float jitter = hash21(compPx()) * 2.0 * PI;
  // Sampling density grows directly with the effective aperture radius,
  // scaled by the Quality multiplier. Low/Medium/High keep their original
  // 384-sample ceiling; Ultra (qm > 2) unlocks the full 512-sample loop.
  float qm = U_COLOR2.x > 0.0 ? U_COLOR2.x : 1.0;
  float cap = qm > 2.0 ? float(SAMPLES) : 384.0;
  int nSamples = int(clamp(ceil(radius * qm) + 1.0, 4.0, cap));
  vec4 sum = vec4(0.0);
  float wsum = 0.0;
  for (int i = 0; i < SAMPLES; i++) {
    if (i >= nSamples) break;
    float t = (float(i) + 0.5) / float(nSamples);
    float r = sqrt(t) * radius;            // uniform-area disc sampling
    float a = float(i) * GOLDEN + rot + jitter;
    vec2 off = vec2(cos(a), sin(a)) * r;
    if (blades >= 2.5) {
      // reject samples outside the regular-polygon aperture (circumradius = radius)
      float ang = atan(off.y, off.x) - rot;
      float aa = mod(mod(ang, 2.0 * an) + 2.0 * an, 2.0 * an) - an;
      float edge = radius * cos(an) / max(cos(aa), 1e-3);
      if (r > edge) continue;
    }
    // anamorphic blade ratio: squash the aperture (and thus the bokeh) on Y
    off.y *= ratio;
    vec4 c = textureLod(uTex0, uv + off / dims, 0.0);
    // expand to bloom highlights, weight color by alpha for correct edges
    vec3 hc = pow(max(c.rgb, vec3(0.0)), vec3(gain));
    sum += vec4(hc * c.a, c.a);
    wsum += 1.0;
  }
  vec3 rgb = sum.a > 1e-5 ? sum.rgb / sum.a : vec3(0.0);
  rgb = pow(max(rgb, vec3(0.0)), vec3(1.0 / gain)); // compress back
  // "Repeat Edge Pixels": keep the ORIGINAL un-blurred alpha — the bokeh
  // stays entirely inside the layer's visible silhouette and edges never
  // bleed into transparency. Unchecked: alpha is blurred as usual.
  float alpha = repeatEdge > 0.5 ? texture(uTex0, uv).a : sum.a / max(wsum, 1e-5);
  fragColor = vec4(rgb, alpha);
}
`,
    om = `${op}
uniform sampler2D uTex1; // stencil source layer (comp space, STRAIGHT alpha)
// Channel table and luma weights are Blur Map's bmChan, so "Luminance" means
// the same thing in both effects rather than each picking its own coefficients.
float stChan(vec4 c, float src) {
  if (src < 0.5) return c.r;
  if (src < 1.5) return c.g;
  if (src < 2.5) return c.b;
  if (src < 3.5) return c.a;
  return dot(c.rgb, vec3(0.299, 0.587, 0.114)); // Luminance
}
void main() {
  vec2 dims = vec2(textureSize(uTex0, 0));
  vec2 uv = gl_FragCoord.xy / dims;
  vec4 src = texture(uTex0, uv);
  // clamped so the border-clamped edge of the source keeps extending outward
  // instead of wrapping, matching how the matte pass reads its texture
  vec4 m = texture(uTex1, clamp(uv, 0.0, 1.0));
  // Every buffer in this pipeline holds STRAIGHT alpha — uploads are converted
  // once by unpremultiplyIf(), SHAPE_FRAG divides its stroke composite back
  // out, and layer opacity scales alpha alone. So a colour channel is read
  // as-is; an earlier revision divided by alpha here on the belief that these
  // targets were premultiplied, which reported a 50%-transparent red as FULLY
  // saturated and over-stencilled every colour/luma source.
  float ma = clamp(stChan(m, U_PARAMS0.z), 0.0, 1.0) * U_PARAMS0.y;
  ma = mix(ma, 1.0 - ma, U_PARAMS0.x);
  // Blend With Original: 100 = untouched, 0 = fully stencilled. Since the
  // effect only ever scales coverage, fading the MULTIPLIER is identical to
  // cross-fading the two results and costs one mix instead of two.
  ma = mix(ma, 1.0, clamp(U_PARAMS0.w / 100.0, 0.0, 1.0));
  // Scale ALPHA ONLY — bit-for-bit the operation MATTE_FRAG performs, which is
  // what makes this behave like a real mask. Multiplying the whole vec4 (as an
  // earlier revision did) drags straight RGB toward black as coverage drops, so
  // a fully cut pixel came out opaque-black-with-zero-alpha: any later effect
  // that reads or restores alpha (Swap RGBA / Shift Channels with "Take Alpha
  // From: Full On") revealed black instead of the layer's own colour, and
  // feathered edges darkened. Colour data must survive a coverage change
  // untouched so the cut stays a pure alpha operation.
  fragColor = vec4(src.rgb, src.a * ma);
}
`,
    oh = `${op}
uniform sampler2D uTex1; // blur map layer (comp space)
const float BM_GOLDEN = 2.39996323;
float bmChan(vec4 c, float src) {
  if (src < 0.5) return c.r;
  if (src < 1.5) return c.g;
  if (src < 2.5) return c.b;
  if (src < 3.5) return c.a;
  return dot(c.rgb, vec3(0.299, 0.587, 0.114)); // Luminance
}
void main() {
  vec2 dims = vec2(textureSize(uTex0, 0));
  vec2 uv = gl_FragCoord.xy / dims;
  float RES = U_SIZE.w > 0.0 ? U_SIZE.w : 1.0;
  float chan = U_PARAMS0.x;
  float maxR = U_PARAMS0.y * RES;
  float invert = U_PARAMS0.z;
  float repeatEdge = U_PARAMS0.w;
  float qm = U_PARAMS1.x > 0.0 ? U_PARAMS1.x : 1.0;
  // the map is sampled in comp space, aligned 1:1 with the comp frame
  vec4 m = texture(uTex1, clamp(uv, 0.0, 1.0));
  // straight-alpha channel values (comp buffers are premultiplied)
  if (m.a > 1e-4) m.rgb /= m.a;
  float v = clamp(bmChan(m, chan), 0.0, 1.0);
  if (invert > 0.5) v = 1.0 - v;
  float radius = maxR * v;
  if (radius < 0.01) {
    fragColor = texture(uTex0, uv);
    return;
  }
  float sigma = max(radius * 0.5, 0.5);
  float sampleBudget = clamp(radius * qm + 8.0, 8.0, 256.0);
  int nSamples = int(ceil(sampleBudget));
  // Interleaved gradient noise spreads orientations evenly in small neighborhoods,
  // rather than locking every pixel to the same sparse spiral. No time dependence.
  float rotation = 6.2831853 * fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
  vec4 sum = vec4(0.0);
  for (int i = 0; i < 256; i++) {
    if (i >= nSamples) break;
    // Fade the final stratum in continuously: integer tap changes must not
    // reposition the entire kernel abruptly and draw contours into smooth maps.
    float w = min(1.0, sampleBudget - float(i));
    float t = (float(i) + 0.5 * w) / sampleBudget;
    float r = sigma * sqrt(-2.0 * log(1.0 - t * 0.9888910035));
    float a = float(i) * BM_GOLDEN + rotation;
    vec2 off = vec2(cos(a), sin(a)) * r;
    vec4 c = textureLod(uTex0, uv + off / dims, 0.0);
    // weight color by alpha for correct edges with straight alpha
    sum += vec4(c.rgb * c.a, c.a) * w;
  }
  vec3 rgb = sum.a > 1e-5 ? sum.rgb / sum.a : vec3(0.0);
  // "Repeat Edge Pixels": keep the original crisp alpha silhouette
  float alpha = repeatEdge > 0.5 ? texture(uTex0, uv).a : sum.a / sampleBudget;
  fragColor = vec4(rgb, alpha);
}
`,
    oy = `${op}
vec4 blur1D(vec2 uv, vec2 dims, vec2 axis, float radius, float qm) {
  float sigma = max(radius * 0.5, 0.5);
  float support = sigma * 3.0;
  float stepSize = max(support / (64.0 * qm), 1.0 / min(qm, 1.0));
  int taps = int(clamp(ceil(support / stepSize), 1.0, 64.0));
  vec4 sum = vec4(0.0);
  float wsum = 0.0;
  for (int i = -64; i <= 64; i++) {
    if (i < -taps || i > taps) continue;
    float x = float(i) * stepSize;
    float w = exp(-(x * x) / (2.0 * sigma * sigma));
    vec4 c = textureLod(uTex0, uv + axis * x / dims, 0.0);
    // weight color by alpha for correct edges with straight alpha
    sum += vec4(c.rgb * c.a, c.a) * w;
    wsum += w;
  }
  vec3 rgb = sum.a > 1e-5 ? sum.rgb / sum.a : vec3(0.0);
  return vec4(rgb, sum.a / wsum);
}
void main() {
  vec2 dims = vec2(textureSize(uTex0, 0));
  vec2 uv = gl_FragCoord.xy / dims;
  float RES = U_SIZE.w > 0.0 ? U_SIZE.w : 1.0;
  float rx = U_PARAMS0.x * RES;
  float ry = U_PARAMS0.y * RES;
  float mode = U_PARAMS0.z;      // 0 Blend, 1 Add, 2 Screen, 3 Lighten
  float repeatEdge = U_PARAMS0.w;
  float qm = U_PARAMS1.x > 0.0 ? U_PARAMS1.x : 1.0;
  vec4 orig = texture(uTex0, uv);
  if (rx < 0.01 && ry < 0.01) {
    fragColor = orig;
    return;
  }
  vec4 h = rx >= 0.01 ? blur1D(uv, dims, vec2(1.0, 0.0), rx, qm) : orig;
  vec4 v = ry >= 0.01 ? blur1D(uv, dims, vec2(0.0, 1.0), ry, qm) : orig;
  vec4 outc;
  if (mode < 0.5)      outc = (h + v) * 0.5;                    // Blend
  else if (mode < 1.5) outc = min(h + v, vec4(1.0));            // Add
  else if (mode < 2.5) outc = 1.0 - (1.0 - h) * (1.0 - v);      // Screen
  else                 outc = max(h, v);                        // Lighten
  // "Repeat Edge Pixels": keep the original un-blurred alpha so all streaks
  // stay inside the visible silhouette and edges never bleed out
  float a = repeatEdge > 0.5 ? orig.a : clamp(outc.a, 0.0, 1.0);
  fragColor = vec4(outc.rgb, a);
}
`,
    og = `${op}
${nL}
void main() {
  vec2 dims = vec2(textureSize(uTex0, 0));
  vec2 uv = gl_FragCoord.xy / dims;
  float type = U_PARAMS0.x;      // 0 Rotate, 1 Straight Zoom, 2 Fading Zoom
  float amount = U_PARAMS0.y;
  float quality = U_PARAMS0.z;
  float repeatEdge = U_PARAMS0.w;
  vec2 center = vec2(U_PARAMS1.x, U_PARAMS1.y);
  vec4 orig = texture(uTex0, uv);
  if (amount < 0.001) {
    fragColor = orig;
    return;
  }
  // reconstruct the local->buffer mapping from the affine toLocal():
  // toLocal(b) = o + ax*b.x + ay*b.y  =>  invert the 2x2 [ax ay]
  vec2 o = toLocal(vec2(0.0));
  vec2 ax = toLocal(vec2(1.0, 0.0)) - o;
  vec2 ay = toLocal(vec2(0.0, 1.0)) - o;
  float det = ax.x * ay.y - ay.x * ax.y;
  if (abs(det) < 1e-9) {
    fragColor = orig;
    return;
  }
  vec2 p = toLocal(gl_FragCoord.xy);
  int nSamples = int(clamp(quality, 4.0, 256.0));
  vec4 sum = vec4(0.0);
  float wsum = 0.0;
  for (int i = 0; i < 256; i++) {
    if (i >= nSamples) break;
    float t = (float(i) + 0.5) / float(nSamples);
    vec2 q;
    float w = 1.0;
    if (type < 0.5) {
      // Rotate: sample along a symmetric arc of "amount" degrees around center
      float ang = radians(amount) * (t - 0.5);
      vec2 d = p - center;
      float cs = cos(ang);
      float sn = sin(ang);
      q = center + vec2(d.x * cs - d.y * sn, d.x * sn + d.y * cs);
    } else {
      // Zoom: sample along the ray from p toward center
      float s = clamp((amount / 100.0) * t, 0.0, 1.0);
      q = mix(p, center, s);
      if (type > 1.5) w = 1.0 - t; // Fading Zoom: far samples fade out
    }
    // local px -> buffer px via the inverted basis
    vec2 d2 = q - o;
    vec2 buf = vec2(ay.y * d2.x - ay.x * d2.y, -ax.y * d2.x + ax.x * d2.y) / det;
    vec4 c = textureLod(uTex0, buf / dims, 0.0);
    // weight color by alpha for correct edges with straight alpha
    sum += vec4(c.rgb * c.a, c.a) * w;
    wsum += w;
  }
  vec3 rgb = sum.a > 1e-5 ? sum.rgb / sum.a : vec3(0.0);
  // "Repeat Edge Pixels": keep the original un-blurred alpha
  float a = repeatEdge > 0.5 ? orig.a : sum.a / max(wsum, 1e-5);
  fragColor = vec4(rgb, a);
}
`,
    ox = `${op}
void main() {
  vec2 dims = vec2(textureSize(uTex0, 0));
  vec2 uv = gl_FragCoord.xy / dims;
  float RES = U_SIZE.w > 0.0 ? U_SIZE.w : 1.0;
  float radius = U_PARAMS0.x * RES;
  vec2 dir = vec2(U_PARAMS0.y, U_PARAMS0.z) / dims;
  float repeatEdge = U_PARAMS0.w;
  float passIter = U_PARAMS1.x;   // this pass's iteration index
  float iterations = U_PARAMS1.y; // enabled iteration count
  float dimMode = U_PARAMS1.z;    // 0 H&V, 1 Horizontal only, 2 Vertical only
  float isVertical = U_PARAMS1.w; // this pass's axis
  vec4 orig = texture(uTex0, uv);
  bool axisOff = (dimMode > 0.5 && dimMode < 1.5 && isVertical > 0.5)
              || (dimMode > 1.5 && isVertical < 0.5);
  if (radius < 0.5 || passIter >= iterations - 0.5 || axisOff) {
    fragColor = orig;
    return;
  }
  // Quality multiplier (Low .25 / Medium .5 / High 1 / Ultra 2); 0 => legacy High
  float qm = U_PARAMS2.x > 0.0 ? U_PARAMS2.x : 1.0;
  float stepSize = max(radius / (64.0 * qm), 1.0 / min(qm, 1.0));
  int taps = int(clamp(ceil(radius / stepSize), 1.0, 64.0));
  vec4 sum = vec4(0.0);
  float wsum = 0.0;
  for (int i = -64; i <= 64; i++) {
    if (i < -taps || i > taps) continue;
    float x = float(i) * stepSize;
    vec4 c = textureLod(uTex0, uv + dir * x, 0.0);
    // weight color by alpha for correct edges with straight alpha
    sum += vec4(c.rgb * c.a, c.a);
    wsum += 1.0;
  }
  vec3 rgb = sum.a > 1e-5 ? sum.rgb / sum.a : vec3(0.0);
  // "Repeat Edge Pixels": keep the original un-blurred alpha (every pass
  // preserves its input's alpha, so the chain keeps the layer's silhouette)
  float a = repeatEdge > 0.5 ? orig.a : sum.a / wsum;
  fragColor = vec4(rgb, a);
}
`,
    ov = `${op}
void main() {
  vec2 dims = vec2(textureSize(uTex0, 0));
  vec2 uv = gl_FragCoord.xy / dims;
  float RES = U_SIZE.w > 0.0 ? U_SIZE.w : 1.0;
  vec4 radii = U_PARAMS0 * RES;   // per-channel radii (R, G, B, A) in buffer px
  float isVertical = U_PARAMS1.x;
  float dimMode = U_PARAMS1.y;    // 0 H&V, 1 Horizontal only, 2 Vertical only
  float repeatEdge = U_PARAMS1.z;
  vec2 dir = (isVertical > 0.5 ? vec2(0.0, 1.0) : vec2(1.0, 0.0)) / dims;
  vec4 orig = texture(uTex0, uv);
  bool axisOff = (dimMode > 0.5 && dimMode < 1.5 && isVertical > 0.5)
              || (dimMode > 1.5 && isVertical < 0.5);
  // "Repeat Edge Pixels": alpha is NOT blurred (original silhouette kept),
  // so alpha radius doesn't extend the kernel support when checked
  float maxR = max(max(radii.r, radii.g), max(radii.b, repeatEdge > 0.5 ? 0.0 : radii.a));
  if (maxR < 0.01 || axisOff) {
    fragColor = orig;
    return;
  }
  // per-channel sigmas: tiny sigma => center tap dominates => channel stays crisp
  vec4 sigma = max(radii * 0.5, vec4(0.25));
  // Quality multiplier (Low .25 / Medium .5 / High 1 / Ultra 2); 0 => legacy High
  float qm = U_PARAMS1.w > 0.0 ? U_PARAMS1.w : 1.0;
  float support = max(max(sigma.r, sigma.g), max(sigma.b, sigma.a)) * 3.0;
  float stepSize = max(support / (96.0 * qm), 1.0 / min(qm, 1.0));
  int taps = int(clamp(ceil(support / stepSize), 1.0, 96.0));
  vec3 sumRGB = vec3(0.0);
  vec3 normRGB = vec3(0.0);
  float sumA = 0.0;
  float wsumA = 0.0;
  for (int i = -96; i <= 96; i++) {
    if (i < -taps || i > taps) continue;
    float x = float(i) * stepSize;
    vec4 w = exp(-(x * x) / (2.0 * sigma * sigma));
    vec4 c = textureLod(uTex0, uv + dir * x, 0.0);
    // weight color by alpha for correct edges with straight alpha
    sumRGB += c.rgb * c.a * w.rgb;
    normRGB += vec3(c.a) * w.rgb;
    sumA += c.a * w.a;
    wsumA += w.a;
  }
  vec3 rgb = sumRGB / max(normRGB, vec3(1e-5));
  float a = repeatEdge > 0.5 ? orig.a : sumA / wsumA;
  fragColor = vec4(rgb, a);
}
`,
    ob = `${op}
${nL}
void main() {
  vec2 dims = vec2(textureSize(uTex0, 0));
  vec2 uv = gl_FragCoord.xy / dims;
  float amount = U_PARAMS0.x;
  float magnitude = abs(amount);
  float quality = U_PARAMS0.y;
  float fade = U_PARAMS0.z;      // 0 Straight, 1 Fading (far samples fade out)
  float repeatEdge = U_PARAMS0.w;
  vec2 center = vec2(U_PARAMS1.x, U_PARAMS1.y);
  vec4 orig = texture(uTex0, uv);
  if (magnitude < 0.001) {
    fragColor = orig;
    return;
  }
  // reconstruct the local->buffer mapping from the affine toLocal():
  // toLocal(b) = o + ax*b.x + ay*b.y  =>  invert the 2x2 [ax ay]
  vec2 o = toLocal(vec2(0.0));
  vec2 ax = toLocal(vec2(1.0, 0.0)) - o;
  vec2 ay = toLocal(vec2(0.0, 1.0)) - o;
  float det = ax.x * ay.y - ay.x * ax.y;
  if (abs(det) < 1e-9) {
    fragColor = orig;
    return;
  }
  vec2 p = toLocal(gl_FragCoord.xy);
  int nSamples = int(clamp(quality, 4.0, 256.0));
  vec4 sum = vec4(0.0);
  float wsum = 0.0;
  for (int i = 0; i < 256; i++) {
    if (i >= nSamples) break;
    float t = (float(i) + 0.5) / float(nSamples);
    // Positive Amount is Outward; negative Amount is Inward.
    float scale = amount > 0.0
      ? 1.0 / (1.0 + (magnitude / 100.0) * t)
      : 1.0 + (magnitude / 100.0) * t;
    vec2 q = center + (p - center) * scale;
    float w = fade > 0.5 ? 1.0 - t : 1.0;
    // local px -> buffer px via the inverted basis
    vec2 d2 = q - o;
    vec2 buf = vec2(ay.y * d2.x - ay.x * d2.y, -ax.y * d2.x + ax.x * d2.y) / det;
    vec4 c = textureLod(uTex0, buf / dims, 0.0);
    // weight color by alpha for correct edges with straight alpha
    sum += vec4(c.rgb * c.a, c.a) * w;
    wsum += w;
  }
  vec3 rgb = sum.a > 1e-5 ? sum.rgb / sum.a : vec3(0.0);
  // "Repeat Edge Pixels": keep the original un-blurred alpha
  float a = repeatEdge > 0.5 ? orig.a : sum.a / max(wsum, 1e-5);
  fragColor = vec4(rgb, a);
}
`,
    oS = `
float blurredAlpha(vec2 pos, float radius, vec2 dims, float taps) {
  if (radius < 0.5) {
    vec2 uv = pos / dims;
    if (uv.x < 0.0 || uv.y < 0.0 || uv.x > 1.0 || uv.y > 1.0) return 0.0;
    return textureLod(uTex0, uv, 0.0).a;
  }
  // per-pixel spiral rotation (interleaved gradient noise): with a FIXED
  // spiral, large softness values show the tap pattern as visible duplicate
  // silhouettes — rotating it per pixel trades that for imperceptible noise
  float rot = fract(52.9829189 * fract(dot(pos / effectRes(), vec2(0.06711056, 0.00583715)))) * 6.2831853;
  // tap count comes from the Quality dropdown; High (x1) = the original 64
  int nT = int(clamp(taps, 8.0, 256.0));
  float fn = float(nT);
  float sum = 0.0;
  float wsum = 0.0;
  for (int i = 0; i < 256; i++) {
    if (i >= nT) break;
    float fi = float(i);
    float r = sqrt((fi + 0.5) / fn);
    float th = fi * 2.3999632 + rot; // golden angle spiral, noise-rotated
    vec2 q = pos + vec2(cos(th), sin(th)) * r * radius;
    float w = exp(-2.0 * r * r); // gaussian falloff across the disc
    vec2 uv = q / dims;
    float a = (uv.x < 0.0 || uv.y < 0.0 || uv.x > 1.0 || uv.y > 1.0)
      ? 0.0 : textureLod(uTex0, uv, 0.0).a;
    sum += a * w;
    wsum += w;
  }
  return sum / wsum;
}
`,
    oP = `${op}
void main() {
  vec2 dims = vec2(textureSize(uTex0, 0));
  vec2 uv = gl_FragCoord.xy / dims;
  vec2 px = 1.0 / dims;
  float invertOn = U_PARAMS0.x;
  float blend = U_PARAMS0.y / 100.0;
  vec4 c = texture(uTex0, uv);
  vec3 tl = texture(uTex0, uv + px * vec2(-1.0,  1.0)).rgb;
  vec3 tc = texture(uTex0, uv + px * vec2( 0.0,  1.0)).rgb;
  vec3 tr = texture(uTex0, uv + px * vec2( 1.0,  1.0)).rgb;
  vec3 ml = texture(uTex0, uv + px * vec2(-1.0,  0.0)).rgb;
  vec3 mr = texture(uTex0, uv + px * vec2( 1.0,  0.0)).rgb;
  vec3 bl = texture(uTex0, uv + px * vec2(-1.0, -1.0)).rgb;
  vec3 bc = texture(uTex0, uv + px * vec2( 0.0, -1.0)).rgb;
  vec3 br = texture(uTex0, uv + px * vec2( 1.0, -1.0)).rgb;
  vec3 gx = (tr + 2.0 * mr + br) - (tl + 2.0 * ml + bl);
  vec3 gy = (tl + 2.0 * tc + tr) - (bl + 2.0 * bc + br);
  vec3 mag = clamp(sqrt(gx * gx + gy * gy), 0.0, 1.0);
  // AE Find Edges: white background, colored/dark edges
  vec3 edges = 1.0 - mag;
  if (invertOn > 0.5) edges = mag;
  vec3 rgb = mix(edges, c.rgb, blend);
  fragColor = vec4(rgb, c.a);
}
`,
    oM = `
${nB}
vec3 blendRGB(vec3 b, vec3 t, float mode) {
  // canonical modes below 19.5 are separable (per-channel); the rest operate
  // on the whole RGB triple
  if (mode < 19.5) {
    return vec3(
      blendChannel(t.r, b.r, mode),
      blendChannel(t.g, b.g, mode),
      blendChannel(t.b, b.b, mode)
    );
  }
  return blendNonSeparable(t, b, mode);
}
`,
    oA = `${op}
${oS}
${oM}
void main() {
  vec2 dims = vec2(textureSize(uTex0, 0));
  vec4 src = texture(uTex0, gl_FragCoord.xy / dims);
  float opacity = U_PARAMS0.x / 100.0;
  float dirDeg = U_PARAMS0.y;   // AE convention: 0 = up, clockwise
  float dist = bufferPx(U_PARAMS0.z);
  float softness = bufferPx(U_PARAMS0.w);
  float shadowOnly = U_PARAMS1.x;
  float blendMode = U_PARAMS1.y;
  float taps = U_PARAMS1.z;
  vec3 shadowColor = U_COLOR1.xyz;
  // shadow is cast opposite the light: direction angle points where the
  // shadow falls. Buffer space is y-up, screen "down" is -y.
  float rad = radians(dirDeg);
  vec2 offset = vec2(sin(rad), -cos(rad)) * dist;
  float sa = blurredAlpha(gl_FragCoord.xy - offset, softness, dims, taps) * opacity;
  // where the shadow overlaps visible source pixels, blend its color against
  // them (Normal keeps the plain shadow color)
  vec3 sc = mix(shadowColor, blendRGB(src.rgb, shadowColor, blendMode), src.a);
  vec4 shadow = vec4(sc, sa);
  if (shadowOnly > 0.5) { fragColor = shadow; return; }
  // source OVER shadow (straight alpha)
  float outA = src.a + shadow.a * (1.0 - src.a);
  vec3 outRgb = outA > 1e-5
    ? (src.rgb * src.a + shadow.rgb * shadow.a * (1.0 - src.a)) / outA
    : vec3(0.0);
  fragColor = vec4(outRgb, outA);
}
`,
    ow = `${op}
${oS}
${oM}
void main() {
  vec2 dims = vec2(textureSize(uTex0, 0));
  vec4 src = texture(uTex0, gl_FragCoord.xy / dims);
  float opacity = U_PARAMS0.x / 100.0;
  float dirDeg = U_PARAMS0.y;
  float dist = bufferPx(U_PARAMS0.z);
  float softness = bufferPx(U_PARAMS0.w);
  float shadowOnly = U_PARAMS1.x;
  float blendMode = U_PARAMS1.y;
  float taps = U_PARAMS1.z;
  vec3 shadowColor = U_COLOR1.xyz;
  float rad = radians(dirDeg);
  vec2 offset = vec2(sin(rad), -cos(rad)) * dist;
  // inverted-alpha blur: how much "outside" bleeds in from the offset side
  float inv = 1.0 - blurredAlpha(gl_FragCoord.xy - offset, softness, dims, taps);
  float sa = inv * src.a * opacity; // confined to the shape's interior
  if (shadowOnly > 0.5) { fragColor = vec4(shadowColor, sa); return; }
  // shadow (blended against the interior it covers) OVER source, keeping
  // the source's alpha
  vec3 rgb = mix(src.rgb, blendRGB(src.rgb, shadowColor, blendMode), sa);
  fragColor = vec4(rgb, src.a);
}
`,
    o_ = `${op}
${oM}
void main() {
  vec2 dims = vec2(textureSize(uTex0, 0));
  vec4 src = texture(uTex0, gl_FragCoord.xy / dims);
  float opacity = U_PARAMS0.x / 100.0;
  float dirDeg = U_PARAMS0.y;
  float len = bufferPx(U_PARAMS0.z);
  float fade = U_PARAMS0.w;      // checkbox: fade out along the shadow
  float shadowOnly = U_PARAMS1.x;
  float blendMode = U_PARAMS1.y;
  vec3 shadowColor = U_COLOR1.xyz;
  float rad = radians(dirDeg);
  vec2 step0 = vec2(sin(rad), -cos(rad));
  float sa = 0.0;
  // fixed 96-step march; step length scales with Length
  float stepLen = max(len / 96.0, 0.5);
  for (int i = 1; i <= 96; i++) {
    float d = float(i) * stepLen;
    if (d > len) break;
    vec2 q = gl_FragCoord.xy - step0 * d;
    vec2 uv = q / dims;
    if (uv.x < 0.0 || uv.y < 0.0 || uv.x > 1.0 || uv.y > 1.0) continue;
    float a = textureLod(uTex0, uv, 0.0).a;
    float w = fade > 0.5 ? 1.0 - d / len : 1.0;
    sa = max(sa, a * w);
  }
  sa *= opacity;
  // blend the shadow color against any visible source pixels it overlaps
  vec3 sc = mix(shadowColor, blendRGB(src.rgb, shadowColor, blendMode), src.a);
  vec4 shadow = vec4(sc, sa);
  if (shadowOnly > 0.5) { fragColor = shadow; return; }
  float outA = src.a + shadow.a * (1.0 - src.a);
  vec3 outRgb = outA > 1e-5
    ? (src.rgb * src.a + shadow.rgb * shadow.a * (1.0 - src.a)) / outA
    : vec3(0.0);
  fragColor = vec4(outRgb, outA);
}
`,
    oC = `${op}
// Golden-angle spiral tap count for the height field. High uses 64 taps;
// Low/Medium/High/Ultra therefore resolve to 16/32/64/128. The denser field
// suppresses spiral banding before the central differences derive its normal.
const int EMBOSS_MAX_TAPS = 128;
float heightAt(vec2 pos, float radius, vec2 dims, int taps) {
  if (radius < 0.5) {
    vec2 uv = pos / dims;
    if (uv.x < 0.0 || uv.y < 0.0 || uv.x > 1.0 || uv.y > 1.0) return 0.0;
    return textureLod(uTex0, uv, 0.0).a;
  }
  float sum = 0.0;
  float wsum = 0.0;
  float fTaps = float(taps);
  for (int i = 0; i < EMBOSS_MAX_TAPS; i++) {
    if (i >= taps) break;
    float fi = float(i);
    float r = sqrt((fi + 0.5) / fTaps);
    float th = fi * 2.3999632;
    vec2 q = pos + vec2(cos(th), sin(th)) * r * radius;
    float w = exp(-2.0 * r * r);
    vec2 uv = q / dims;
    float a = (uv.x < 0.0 || uv.y < 0.0 || uv.x > 1.0 || uv.y > 1.0)
      ? 0.0 : textureLod(uTex0, uv, 0.0).a;
    sum += a * w;
    wsum += w;
  }
  return sum / wsum;
}
void main() {
  vec2 dims = vec2(textureSize(uTex0, 0));
  vec4 src = texture(uTex0, gl_FragCoord.xy / dims);
  float style = U_PARAMS0.x;            // 0 Outer, 1 Inner, 2 Emboss, 3 Pillow
  float size = bufferPx(U_PARAMS0.y);
  float depth = U_PARAMS0.z / 100.0;    // 0..10
  float soften = bufferPx(U_PARAMS0.w);
  float azimuthDeg = U_PARAMS1.x;       // light direction, PS convention
  float elevationDeg = U_PARAMS1.y;
  float hiOpacity = U_PARAMS1.z / 100.0;
  float shOpacity = U_PARAMS1.w / 100.0;
  float styleDown = U_PARAMS2.x;        // Direction: 0 Up, 1 Down
  float qm = U_PARAMS2.y > 0.0 ? U_PARAMS2.y : 1.0;
  // qMul maps Low/Medium/High/Ultra to .25/.5/1/2. A base of 64
  // therefore gives 16/32/64/128 real samples across the four tiers.
  int taps = int(clamp(64.0 * qm, 16.0, float(EMBOSS_MAX_TAPS)));
  vec3 hiColor = U_COLOR1.xyz;
  vec3 shColor = U_COLOR2.xyz;
  // Size alone defines the bevel footprint. Soften used to be added to this
  // radius, which made it indistinguishable from a second Size control.
  float radius = max(size, 1.0);
  vec2 pos = gl_FragCoord.xy;
  float h = heightAt(pos, radius, dims, taps);
  // early out: far from the shape on both sides — nothing to shade
  if (src.a < 1e-4 && h < 1e-4) { fragColor = src; return; }
  // Height-field gradient via central differences of the blurred alpha.
  float stepPx = max(radius * 0.5, 1.0);
  float dhdx = heightAt(pos + vec2(stepPx, 0.0), radius, dims, taps)
             - heightAt(pos - vec2(stepPx, 0.0), radius, dims, taps);
  float dhdy = heightAt(pos + vec2(0.0, stepPx), radius, dims, taps)
             - heightAt(pos - vec2(0.0, stepPx), radius, dims, taps);
  // Soften relaxes the surface slope toward a flat normal without moving the
  // inner or outer edge. Its scale is relative to Size, so the control feels
  // consistent on narrow and wide bevels and remains preview-quality neutral.
  float softenMix = soften / max(soften + radius, 1.0);
  float slopeScale = mix(1.0, 0.08, softenMix);
  float steep = depth * radius / stepPx * 2.0 * slopeScale;
  vec3 nrm = normalize(vec3(-dhdx * steep, -dhdy * steep, 1.0));
  if (styleDown > 0.5) nrm.xy = -nrm.xy;
  // light vector (buffer space is y-up; azimuth 135 = upper-left in PS)
  float az = radians(azimuthDeg);
  float el = radians(clamp(elevationDeg, 0.0, 90.0));
  vec3 L = vec3(-cos(az) * cos(el), sin(az) * cos(el), sin(el));
  // lambert relative to a flat surface: flat areas get NO shading, only
  // the sloped rim picks up highlight/shadow (classic PS bevel look)
  float flat0 = sin(el);
  float lit = dot(nrm, L) - flat0;
  // Pillow Emboss: the inner rim is carved (inverted shading), outer raised
  float litIn = style > 2.5 ? -lit : lit;
  float hiIn = clamp( litIn, 0.0, 1.0) * hiOpacity;
  float shIn = clamp(-litIn, 0.0, 1.0) * shOpacity;
  // Shade source pixels only. Emboss still derives its relief from both sides
  // of the alpha edge, but highlights and shadows must never create coverage
  // beyond the layer's original silhouette.
  vec3 rgb = src.rgb;
  if (src.a > 1e-4) {
    // The fixed Emboss style uses the raised inner response. The sampled outer
    // side informs the normal, rather than emitting a second exterior band.
    rgb = mix(rgb, 1.0 - (1.0 - rgb) * (1.0 - hiColor), hiIn); // screen
    rgb = mix(rgb, rgb * shColor, shIn);                        // multiply
  }
  fragColor = vec4(rgb, src.a);
}
`,
    ok = `${op}
vec3 rgb2hslI(vec3 c) {
  float mx = max(c.r, max(c.g, c.b));
  float mn = min(c.r, min(c.g, c.b));
  float l = (mx + mn) * 0.5;
  if (mx == mn) return vec3(0.0, 0.0, l);
  float d = mx - mn;
  float s = l <= 0.5 ? d / (mx + mn) : d / (2.0 - mx - mn);
  float h;
  if (mx == c.r) h = (c.g - c.b) / d + (c.g < c.b ? 6.0 : 0.0);
  else if (mx == c.g) h = (c.b - c.r) / d + 2.0;
  else h = (c.r - c.g) / d + 4.0;
  return vec3(h / 6.0, s, l);
}
float hue2rgbI(float p, float q, float tIn) {
  float t = tIn;
  if (t < 0.0) t += 1.0;
  if (t > 1.0) t -= 1.0;
  if (t < 1.0 / 6.0) return p + (q - p) * 6.0 * t;
  if (t < 0.5) return q;
  if (t < 2.0 / 3.0) return p + (q - p) * (2.0 / 3.0 - t) * 6.0;
  return p;
}
vec3 hsl2rgbI(vec3 hsl) {
  if (hsl.y == 0.0) return vec3(hsl.z);
  float q = hsl.z < 0.5 ? hsl.z * (1.0 + hsl.y) : hsl.z + hsl.y - hsl.z * hsl.y;
  float p = 2.0 * hsl.z - q;
  return vec3(hue2rgbI(p, q, hsl.x + 1.0 / 3.0), hue2rgbI(p, q, hsl.x), hue2rgbI(p, q, hsl.x - 1.0 / 3.0));
}
void main() {
  vec2 dims = vec2(textureSize(uTex0, 0));
  vec4 c = texture(uTex0, gl_FragCoord.xy / dims);
  float channel = U_PARAMS0.x; // 0 RGB, 1 R, 2 G, 3 B, 4 Hue, 5 Sat, 6 Lightness, 7 Alpha
  float blend = U_PARAMS0.y / 100.0; // Blend With Original
  vec4 inv = c;
  if (channel < 0.5)      inv.rgb = 1.0 - c.rgb;
  else if (channel < 1.5) inv.r = 1.0 - c.r;
  else if (channel < 2.5) inv.g = 1.0 - c.g;
  else if (channel < 3.5) inv.b = 1.0 - c.b;
  else if (channel < 6.5) {
#ifdef COLOR_HDR
    // HSL is bounded: use a reversible RGB envelope, not clipped scene values.
    float lo = min(0.0, min(c.r, min(c.g, c.b)));
    float span = max(1.0, max(c.r, max(c.g, c.b))) - lo;
    vec3 hsl = rgb2hslI((c.rgb - lo) / span);
#else
    vec3 hsl = rgb2hslI(c.rgb);
#endif
    if (channel < 4.5)      hsl.x = fract(hsl.x + 0.5); // Hue: rotate 180deg
    else if (channel < 5.5) hsl.y = 1.0 - hsl.y;        // Saturation
    else                    hsl.z = 1.0 - hsl.z;        // Lightness
    inv.rgb = hsl2rgbI(hsl);
#ifdef COLOR_HDR
    inv.rgb = inv.rgb * span + lo;
#endif
  } else inv.a = 1.0 - c.a;
  fragColor = mix(inv, c, blend);
}
`,
    oR = `${op}
void main() {
  vec2 dims = vec2(textureSize(uTex0, 0));
  vec2 uv = gl_FragCoord.xy / dims;
  float RES = U_SIZE.w > 0.0 ? U_SIZE.w : 1.0;
  float op = U_PARAMS0.x;        // 0 Maximum, 1 Minimum
  float radius = U_PARAMS0.y * RES;
  float channel = U_PARAMS0.z;   // 0 Color, 1 Alpha, 2 Color & Alpha, 3 R, 4 G, 5 B
  float direction = U_PARAMS0.w; // 0 H&V, 1 Horizontal, 2 Vertical
  float dontShrink = U_PARAMS1.x;
  float isVertical = U_PARAMS1.y;
  vec4 orig = texture(uTex0, uv);
  bool axisOff = (direction > 0.5 && direction < 1.5 && isVertical > 0.5)
              || (direction > 1.5 && isVertical < 0.5);
  if (radius < 0.5 || axisOff) {
    fragColor = orig;
    return;
  }
  vec2 dir = (isVertical > 0.5 ? vec2(0.0, 1.0) : vec2(1.0, 0.0)) / dims;
  float stepSize = max(radius / 32.0, 1.0);
  int taps = int(clamp(ceil(radius / stepSize), 1.0, 32.0));
  bool isMax = op < 0.5;
  vec4 acc = orig;
  for (int i = -32; i <= 32; i++) {
    if (i < -taps || i > taps || i == 0) continue;
    float x = float(i) * stepSize;
    vec2 suv = uv + dir * x;
    vec4 c;
    if (dontShrink > 0.5) {
      // "Don't Shrink Edges": clamp sampling to the buffer so the layer
      // boundary doesn't erode (out-of-bounds would read as transparent)
      c = textureLod(uTex0, clamp(suv, vec2(0.0), vec2(1.0)), 0.0);
    } else {
      float inside = step(0.0, suv.x) * step(suv.x, 1.0) * step(0.0, suv.y) * step(suv.y, 1.0);
      c = textureLod(uTex0, suv, 0.0) * inside;
    }
    acc = isMax ? max(acc, c) : min(acc, c);
  }
  vec4 outc = orig;
  if (channel < 0.5)      outc.rgb = acc.rgb;                 // Color
  else if (channel < 1.5) outc.a = acc.a;                     // Alpha
  else if (channel < 2.5) outc = acc;                         // Color & Alpha
  else if (channel < 3.5) outc.r = acc.r;                     // Red
  else if (channel < 4.5) outc.g = acc.g;                     // Green
  else                    outc.b = acc.b;                     // Blue
  fragColor = outc;
}
`,
    oI = `${op}
float pick(vec4 c, float lum, float src) {
  if (src < 0.5) return c.r;
  if (src < 1.5) return c.g;
  if (src < 2.5) return c.b;
  if (src < 3.5) return c.a;
  if (src < 4.5) return lum;
  if (src < 5.5) return 1.0;
  return 0.0;
}
void main() {
  vec2 dims = vec2(textureSize(uTex0, 0));
  vec4 c = texture(uTex0, gl_FragCoord.xy / dims);
  float lum = dot(c.rgb, vec3(0.299, 0.587, 0.114));
  fragColor = vec4(
    pick(c, lum, U_PARAMS0.y),  // Take Red From
    pick(c, lum, U_PARAMS0.z),  // Take Green From
    pick(c, lum, U_PARAMS0.w),  // Take Blue From
#ifdef COLOR_HDR
    clamp(pick(c, lum, U_PARAMS0.x), 0.0, 1.0) // Alpha remains coverage, not radiance.
#else
    pick(c, lum, U_PARAMS0.x)   // Take Alpha From
#endif
  );
}
`,
    oT = `${op}
vec3 toHSV(vec3 c) {
  float mx = max(c.r, max(c.g, c.b));
  float mn = min(c.r, min(c.g, c.b));
  float d = mx - mn;
  float h = 0.0;
  // achromatic pixels have no hue; leave it at 0 so round-tripping is exact
  if (d > 1e-6) {
    if (mx == c.r)      h = mod((c.g - c.b) / d, 6.0);
    else if (mx == c.g) h = (c.b - c.r) / d + 2.0;
    else                h = (c.r - c.g) / d + 4.0;
    h /= 6.0;
  }
  return vec3(h, mx > 1e-6 ? d / mx : 0.0, mx);
}
vec3 toRGB(vec3 hsv) {
  vec3 k = mod(hsv.x * 6.0 + vec3(5.0, 3.0, 1.0), 6.0);
  return hsv.z * (1.0 - hsv.y * clamp(min(k, 4.0 - k), 0.0, 1.0));
}
float pickHSV(vec3 hsv, float a, float lum, float src) {
  if (src < 0.5) return hsv.x;
  if (src < 1.5) return hsv.y;
  if (src < 2.5) return hsv.z;
  if (src < 3.5) return a;
  if (src < 4.5) return lum;
  if (src < 5.5) return 1.0;
  return 0.0;
}
void main() {
  vec2 dims = vec2(textureSize(uTex0, 0));
  vec4 c = texture(uTex0, gl_FragCoord.xy / dims);
#ifdef COLOR_HDR
  // Reversible scene envelope keeps HSV bounded without clipping signed RGB.
  float lo = min(0.0, min(c.r, min(c.g, c.b)));
  float span = max(1.0, max(c.r, max(c.g, c.b))) - lo;
  vec3 rgb = (c.rgb - lo) / span;
#else
  vec3 rgb = clamp(c.rgb, 0.0, 1.0);
#endif
  float lum = dot(rgb, vec3(0.299, 0.587, 0.114));
  vec3 hsv = toHSV(rgb);
  fragColor = vec4(
    toRGB(vec3(
      fract(pickHSV(hsv, c.a, lum, U_PARAMS0.y)),             // Take Hue From
      clamp(pickHSV(hsv, c.a, lum, U_PARAMS0.z), 0.0, 1.0),   // Take Saturation From
      clamp(pickHSV(hsv, c.a, lum, U_PARAMS0.w), 0.0, 1.0)    // Take Value From
    )),
    clamp(pickHSV(hsv, c.a, lum, U_PARAMS0.x), 0.0, 1.0)      // Take Alpha From
  );
#ifdef COLOR_HDR
  fragColor.rgb = fragColor.rgb * span + lo;
  if (all(equal(U_PARAMS0.yzw, vec3(0.0, 1.0, 2.0)))) fragColor.rgb = c.rgb;
#endif
}
`,
    oL = `${op}
const float STOP_UNUSED = 1.5; // packed sentinel is 2.0; anything >1 is empty

vec4 stopAt(int i) {
  if (i == 0) return U_M0;
  if (i == 1) return U_M1;
  if (i == 2) return U_COLOR1;
  if (i == 3) return U_COLOR2;
  if (i == 4) return U_PARAMS1;
  return U_PARAMS2;
}
void main() {
  vec2 dims = vec2(textureSize(uTex0, 0));
  vec4 c = texture(uTex0, gl_FragCoord.xy / dims);
  int count = 0;
  for (int i = 0; i < 6; i++) {
    if (stopAt(i).x > STOP_UNUSED) break; // contiguous, so first gap ends the list
    count++;
  }
  float smoothness = clamp(U_PARAMS0.x / 100.0, 0.0, 1.0);
  float blend = U_PARAMS0.y / 100.0;    // Blend With Original
  float offset = U_PARAMS0.z / 100.0;   // slides the ramp along the tonal range
  float multiply = U_PARAMS0.w / 100.0; // how many times the ramp repeats
#ifdef COLOR_HDR
  float lum = dot(c.rgb, vec3(0.299, 0.587, 0.114));
#else
  float lum = clamp(dot(c.rgb, vec3(0.299, 0.587, 0.114)), 0.0, 1.0);
#endif
  // Gain before bias, then WRAP rather than clamp: tones past the top fold back
  // to the start, so Multiply > 100% duplicates the ramp across the tonal range
  // (200% = two passes) and Offset slides that tiling. Wrapping is what makes it
  // repeat — clamping would instead flatten everything past the ends.
  float v = lum * multiply + offset;
  lum = v - floor(v); // fract(), which also wraps negative Offsets correctly
  // fract() sends an exact 1.0 back to 0.0, which would flip pure white to the
  // ramp's start colour and break the untouched default; pin that edge instead.
  if (lum < 1e-6 && v >= 1.0) lum = 1.0;
#ifdef COLOR_HDR
  bool extendRamp = multiply == 1.0 && offset == 0.0;
  if (extendRamp) lum = v;
#endif
  vec4 s0 = stopAt(0);
  vec3 mapped = s0.yzw;
  if (count >= 2) {
    // stops are pre-sorted by position CPU-side
    vec4 lastS = stopAt(count - 1);
    if (lum <= s0.x) mapped = s0.yzw;
    else if (lum >= lastS.x) mapped = lastS.yzw;
    else {
      for (int i = 0; i < 5; i++) {
        if (i >= count - 1) break;
        vec4 a = stopAt(i);
        vec4 b = stopAt(i + 1);
        if (lum >= a.x && lum <= b.x) {
          float t = b.x - a.x < 1e-6 ? 0.0 : (lum - a.x) / (b.x - a.x);
          // Smoothness narrows the blend band between neighbouring stops:
          // 100% is the full linear ramp (an exact identity, so the default
          // renders as before), lower values compress the transition toward
          // the midpoint, and 0% is a hard posterized edge.
          t = smoothness < 1e-4 ? step(0.5, t) : clamp((t - 0.5) / smoothness + 0.5, 0.0, 1.0);
          mapped = mix(a.yzw, b.yzw, t);
          break;
        }
      }
    }
  }
#ifdef COLOR_HDR
  // Untiled ramps extend their end segments instead of flattening highlights.
  // Offset/Multiply still deliberately tile; hard ramps still have hard ends.
  if (extendRamp && count >= 2 && smoothness > 0.0) {
    vec4 firstNext = stopAt(1);
    vec4 last = stopAt(count - 1);
    vec4 lastPrev = stopAt(count - 2);
    if (lum < s0.x && firstNext.x - s0.x > 1e-6)
      mapped = s0.yzw + (lum - s0.x) * (firstNext.yzw - s0.yzw) / (firstNext.x - s0.x);
    if (lum > last.x && last.x - lastPrev.x > 1e-6)
      mapped = last.yzw + (lum - last.x) * (last.yzw - lastPrev.yzw) / (last.x - lastPrev.x);
  }
#endif
  // original alpha is preserved — the map recolors, it never reshapes
  fragColor = vec4(mix(mapped, c.rgb, blend), c.a);
}
`,
    oE = `${op}
void main() {
  vec2 dims = vec2(textureSize(uTex0, 0));
  vec4 c = texture(uTex0, gl_FragCoord.xy / dims);
  float amount = U_PARAMS0.x / 100.0;    // Amount to Decolor
  float tolerance = U_PARAMS0.y / 100.0; // Tolerance
  float softness = U_PARAMS0.z / 100.0;  // Edge Softness
  float matchMode = U_PARAMS0.w;         // 0 Using RGB, 1 Using Hue
  vec3 leave = U_COLOR1.xyz;
  float dist;
  if (matchMode < 0.5) {
    // normalized RGB distance (max possible = sqrt(3))
    dist = distance(c.rgb, leave) / 1.7320508;
  } else {
    // hue distance on the wheel (wraps), ignoring saturation/lightness
    float mxC = max(c.r, max(c.g, c.b));
    float mnC = min(c.r, min(c.g, c.b));
    float dC = mxC - mnC;
    float hC = 0.0;
    if (dC > 1e-5) {
      if (mxC == c.r) hC = mod((c.g - c.b) / dC, 6.0);
      else if (mxC == c.g) hC = (c.b - c.r) / dC + 2.0;
      else hC = (c.r - c.g) / dC + 4.0;
      hC /= 6.0;
    }
    float mxL = max(leave.r, max(leave.g, leave.b));
    float mnL = min(leave.r, min(leave.g, leave.b));
    float dL = mxL - mnL;
    float hL = 0.0;
    if (dL > 1e-5) {
      if (mxL == leave.r) hL = mod((leave.g - leave.b) / dL, 6.0);
      else if (mxL == leave.g) hL = (leave.b - leave.r) / dL + 2.0;
      else hL = (leave.r - leave.g) / dL + 4.0;
      hL /= 6.0;
    }
    float dh = abs(hC - hL);
    dist = min(dh, 1.0 - dh) * 2.0; // 0..1 across the half-wheel
  }
  // inside tolerance: keep color; outside: decolor; softness feathers between
  float t = softness > 1e-5
    ? smoothstep(tolerance, tolerance + softness, dist)
    : step(tolerance, dist);
  float gray = dot(c.rgb, vec3(0.299, 0.587, 0.114));
  vec3 rgb = mix(c.rgb, mix(c.rgb, vec3(gray), amount), t);
  fragColor = vec4(rgb, c.a);
}
`,
    oO = `${op}
void main() {
  vec2 dims = vec2(textureSize(uTex0, 0));
  vec4 c = texture(uTex0, gl_FragCoord.xy / dims);
  float levels = max(U_PARAMS0.x, 2.0);
  // Buffers are PREMULTIPLIED, so c.rgb is color*alpha. Quantizing that
  // directly makes the level a function of coverage: along an antialiased edge
  // alpha slides continuously, so a sub-pixel translate of the layer flips
  // fragments between levels and the edge visibly shimmers/crawls. Recover the
  // true color, quantize that, then re-premultiply with the ORIGINAL alpha so
  // the silhouette stays crisp and the result depends only on the color.
  vec3 src = c.a > 0.0001 ? clamp(c.rgb / c.a, 0.0, 1.0) : vec3(0.0);
  vec3 rgb = clamp(floor(src * levels) / (levels - 1.0), vec3(0.0), vec3(1.0));
  fragColor = vec4(rgb * c.a, c.a);
}
`,
    oU = `${op}
float levCoverage(float v, float inB, float inW, float g, float outB, float outW) {
  float t = clamp((v - inB) / max(inW - inB, 1e-5), 0.0, 1.0);
  t = pow(t, 1.0 / max(g, 0.01));
  return outB + t * (outW - outB);
}
float lev(float v, float inB, float inW, float g, float outB, float outW) {
#ifdef COLOR_HDR
  float t = clamp((v - inB) / max(inW - inB, 1e-5), -1.329228e36, 1.329228e36);
  if (g != 1.0) {
    float exponent = log2(max(abs(t), 1e-38)) / max(g, 0.01);
    t = sign(t) * exp2(clamp(exponent, -126.0, 120.0));
  }
  return outB + t * (outW - outB);
#else
  return levCoverage(v, inB, inW, g, outB, outW);
#endif
}
void main() {
  vec2 dims = vec2(textureSize(uTex0, 0));
  vec4 c = texture(uTex0, gl_FragCoord.xy / dims);
  // master (RGB) pass over all color channels
  vec3 rgb;
  rgb.r = lev(c.r, U_M0.x, U_M0.y, U_M0.z, U_M0.w, U_M1.x);
  rgb.g = lev(c.g, U_M0.x, U_M0.y, U_M0.z, U_M0.w, U_M1.x);
  rgb.b = lev(c.b, U_M0.x, U_M0.y, U_M0.z, U_M0.w, U_M1.x);
  // individual channels
  rgb.r = lev(rgb.r, U_M1.y, U_M1.z, U_M1.w, U_COLOR1.x, U_COLOR1.y);
  rgb.g = lev(rgb.g, U_COLOR1.z, U_COLOR1.w, U_COLOR2.x, U_COLOR2.y, U_COLOR2.z);
  rgb.b = lev(rgb.b, U_COLOR2.w, U_PARAMS0.x, U_PARAMS0.y, U_PARAMS0.z, U_PARAMS0.w);
  float a = levCoverage(c.a, U_PARAMS1.x, U_PARAMS1.y, U_PARAMS1.z, U_PARAMS1.w, U_PARAMS2.x);
#ifdef COLOR_HDR
  fragColor = vec4(rgb, clamp(a, 0.0, 1.0));
#else
  fragColor = vec4(clamp(rgb, vec3(0.0), vec3(1.0)), clamp(a, 0.0, 1.0));
#endif
}
`,
    oz = `
vec2 W_o; vec2 W_ax; vec2 W_ay; float W_det;
void warpInit() {
  W_o = toLocal(vec2(0.0));
  W_ax = toLocal(vec2(1.0, 0.0)) - W_o;
  W_ay = toLocal(vec2(0.0, 1.0)) - W_o;
  W_det = W_ax.x * W_ay.y - W_ay.x * W_ax.y;
}
vec2 localToBuf(vec2 q) {
  vec2 d = q - W_o;
  return vec2(W_ay.y * d.x - W_ay.x * d.y, -W_ax.y * d.x + W_ax.x * d.y) / W_det;
}
vec4 sampleLocal(vec2 q, vec2 dims) {
  vec2 buf = localToBuf(q);
  if (buf.x < 0.0 || buf.y < 0.0 || buf.x >= dims.x || buf.y >= dims.y) return vec4(0.0);
  return textureLod(uTex0, buf / dims, 0.0);
}
float cross2(vec2 a, vec2 b) { return a.x * b.y - a.y * b.x; }
// Pinning falloff shared by the warp effects. mode is
// 0 None, 1 All, 2 Top, 3 Bottom, 4 Left, 5 Right, 6 Horizontal, 7 Vertical.
// nx/ny are local coords normalized to -1..1; local space is y-down, so the
// top edge sits at ny = -1.
//
// Returns 0 AT the pinned edge, ramps to full strength across a narrow band,
// then stays exactly 1.0 over the whole interior. Using the raw edge distance
// as the multiplier instead spreads the ramp over the entire layer and
// attenuates the middle: "All Edges" becomes (1-nx^2)*(1-ny^2), which is only
// 0.56 halfway to the edge and reaches 1.0 at the exact center alone, so all
// that stays visibly displaced is a small circle in the middle. Matches the
// edge-local damp Bulge already uses.
float edgePin(float mode, float nx, float ny) {
  if (mode < 0.5) return 1.0;                                         // None
  // 0 at the near edge .. 1 at the far edge, per axis
  float ux = (nx + 1.0) * 0.5;
  float uy = (ny + 1.0) * 0.5;
  float d;
  if (mode < 1.5)      d = min(min(ux, 1.0 - ux), min(uy, 1.0 - uy)); // All Edges
  else if (mode < 2.5) d = uy;                                        // Top
  else if (mode < 3.5) d = 1.0 - uy;                                  // Bottom
  else if (mode < 4.5) d = ux;                                        // Left
  else if (mode < 5.5) d = 1.0 - ux;                                  // Right
  else if (mode < 6.5) d = min(uy, 1.0 - uy);                         // Horizontal
  else                 d = min(ux, 1.0 - ux);                         // Vertical
  // Band is a fraction of each axis, so the held margin stays proportional on
  // very wide or very tall layers rather than collapsing on the short side.
  return smoothstep(0.0, 0.15, d);
}
`,
    oN = `${op}
${nL}
${oz}
// Radial remap inside the ellipse. roundAmt (0..1) blends the profile from the
// original power curve to a true spherical one. (Named roundAmt, not round:
// that is a GLSL builtin, and shadowing it is a portability hazard.)
//
// Why the power curve alone looks conical: pow(r, k) has a NONZERO derivative
// at r = 1, so displacement stops abruptly at the rim — a visible crease, and
// the interior gradient is nearly constant, which the eye reads as a straight
// cone wall. A real sphere's surface meets the plane tangentially, and its
// slope grows from zero at the pole.
//
// The spherical profile models refraction through a spherical cap: the height
// of a unit hemisphere over the disc is sqrt(1 - r^2), whose normal tilts by
// asin(r), and displacement follows that tilt. Multiplying by (1 - r^2)
// enforces a tangential (C1) landing at the rim, so the crease disappears and
// the falloff eases off naturally instead of being cut off.
vec2 bulgeSrc(vec2 p, vec2 center, vec2 radii, float k, float taper, float roundAmt) {
  vec2 rel = (p - center) / radii;
  float r = length(rel);
  if (r >= 1.0 || r < 1e-5) return p;

  // --- original (conical) power profile ---
  float rsPow = pow(r, k);

  // --- spherical profile ---
  // Unit-hemisphere slope: 0 at the pole, growing toward the rim. r/sqrt(1-r^2)
  // is normalized by its own value so strength keeps matching the power
  // curve's magnitude, and clamped because it diverges as r -> 1.
  float rr = clamp(r, 0.0, 0.9995);
  float slope = rr / sqrt(1.0 - rr * rr);
  // shape the same total displacement the power curve applies at this radius
  float strength = rsPow - r;
  // smooth (1-r^2)^2 window: value AND derivative both vanish at the rim
  float rim = 1.0 - r * r;
  float rsSphere = r + strength * clamp(slope / (slope + 1.0), 0.0, 1.0) * 2.0 * rim * rim;

  float rs = mix(rsPow, rsSphere, clamp(roundAmt, 0.0, 1.0));

  // taper: fade the remap back to identity across the outer taper band
  float band = clamp(taper / max(radii.x, radii.y), 0.001, 1.0);
  float fade = smoothstep(1.0, 1.0 - band, r);
  rs = mix(r, rs, fade);
  return center + rel / r * rs * radii;
}
void main() {
  vec2 dims = vec2(textureSize(uTex0, 0));
  float hRad = max(U_PARAMS0.x, 1.0);
  float vRad = max(U_PARAMS0.y, 1.0);
  float height = U_PARAMS0.z;   // -4..4
  float taper = U_PARAMS0.w;
  vec2 center = vec2(U_PARAMS1.x, U_PARAMS1.y);
  float aa = U_PARAMS1.z;       // 0 Low, 1 High
  float pin = U_PARAMS1.w;
  float roundAmt = clamp(U_PARAMS2.x / 100.0, 0.0, 1.0); // Roundness %
  warpInit();
  if (abs(W_det) < 1e-9 || abs(height) < 1e-4) {
    fragColor = texture(uTex0, gl_FragCoord.xy / dims);
    return;
  }
  // height > 0 magnifies (r^(1+h) pulls samples inward), < 0 pinches
  float k = height >= 0.0 ? 1.0 + height : 1.0 / (1.0 - height);
  vec2 radii = vec2(hRad, vRad);
  vec4 acc = vec4(0.0);
  int taps = aa > 0.5 ? 4 : 1;
  for (int i = 0; i < 4; i++) {
    if (i >= taps) break;
    // Subsamples are fixed in composition pixels, not buffer pixels.
    vec2 off = taps == 1 ? vec2(0.0)
      : bufferPx(vec2(i == 0 || i == 3 ? -0.25 : 0.25, i < 2 ? -0.25 : 0.25));
    vec2 p = toLocal(gl_FragCoord.xy + off);
    vec2 q = bulgeSrc(p, center, radii, k, taper, roundAmt);
    if (pin > 0.5) {
      // Pin All Edges: displacement dies off toward the buffer border
      vec2 bufP = gl_FragCoord.xy + off;
      vec2 m = min(bufP, dims - bufP) / max(min(dims.x, dims.y) * 0.15, 1.0);
      float damp = clamp(min(m.x, m.y), 0.0, 1.0);
      q = mix(p, q, damp);
    }
    // Accumulate PREMULTIPLIED. sampleLocal returns straight alpha and yields a
    // transparent BLACK for out-of-bounds taps, so averaging rgb directly pulls
    // edge pixels toward black at full weight — the same dark-fringe bug the
    // motion-blur accumulator had. Weighting by alpha makes a transparent tap
    // contribute no color and no weight.
    vec4 s = sampleLocal(q, dims);
    acc += vec4(s.rgb * s.a, s.a);
  }
  acc /= float(taps);
  fragColor = acc.a > 1e-5 ? vec4(acc.rgb / acc.a, acc.a) : vec4(0.0);
}
`,
    oB = `${op}
${nL}
${oz}
void main() {
  vec2 dims = vec2(textureSize(uTex0, 0));
  float bendDeg = U_PARAMS0.x;
  float prestart = U_PARAMS0.y; // 0 None, 1 Static, 2 Bend, 3 Mirror
  float distort = U_PARAMS0.z;  // 0 Legal (clamped), 1 Extended
  vec2 start = vec2(U_PARAMS1.x, U_PARAMS1.y);
  vec2 end = vec2(U_PARAMS1.z, U_PARAMS1.w);
  warpInit();
  vec2 p = toLocal(gl_FragCoord.xy);
  vec2 axis = end - start;
  float L = length(axis);
  if (abs(W_det) < 1e-9 || L < 1e-3 || abs(bendDeg) < 1e-3) {
    fragColor = texture(uTex0, gl_FragCoord.xy / dims);
    return;
  }
  float bend = radians(distort < 0.5 ? clamp(bendDeg, -90.0, 90.0) : bendDeg);
  vec2 u = axis / L;
  vec2 nrm = vec2(-u.y, u.x);
  float R = L / bend; // signed arc radius
  vec2 O = start + nrm * R;
  vec2 v = p - O;
  // signed angle of v from the arc's t=0 direction (start - O)
  vec2 v0 = start - O;
  float phi = atan(v0.x * v.y - v0.y * v.x, dot(v0, v));
  float t = phi / bend;
  // s: signed perpendicular offset — forward map is point = O + rot(phi)*(nrm*(s - R)),
  // so |p - O| = |s - R| and s recovers as R minus the signed distance
  float s = R - sign(R) * length(v);
  if (t < 0.0) {
    if (prestart < 0.5) { fragColor = vec4(0.0); return; }        // None
    else if (prestart < 1.5) { fragColor = sampleLocal(p, dims); return; } // Static
    else if (prestart > 2.5) t = -t;                               // Mirror
    // Bend: keep negative t (arc continues backward)
  }
  vec2 q = start + u * (t * L) + nrm * s;
  fragColor = sampleLocal(q, dims);
}
`,
    oF = `${op}
${nL}
${oz}
void main() {
  vec2 dims = vec2(textureSize(uTex0, 0));
  float size = max(U_PARAMS0.x, 0.1);
  float conv = U_PARAMS0.y / 100.0; // -2..2
  vec2 center = vec2(U_PARAMS1.x, U_PARAMS1.y);
  warpInit();
  vec2 p = toLocal(gl_FragCoord.xy);
  if (abs(W_det) < 1e-9 || abs(conv) < 1e-4) {
    fragColor = texture(uTex0, gl_FragCoord.xy / dims);
    return;
  }
  // Radius is a percentage of the layer-local content size, not buffer size.
  float radius = min(U_M1.z, U_M1.w) * size / 100.0;
  vec2 rel = p - center;
  float r = length(rel) / radius;
  if (conv > 0.0 && r >= 1.0) { fragColor = vec4(0.0); return; } // outside the lens ball
  float rs;
  if (conv > 0.0) {
    // tan remap: rim of the circle reaches out toward infinity
    float phi = mix(0.01, 1.5405, clamp(conv, 0.0, 2.0) * 0.5); // up to ~88deg
    rs = tan(min(r, 0.9995) * phi) / tan(phi);
    // Renormalize against the layer's LOCAL content extent. Texture dimensions
    // are preview-resolution pixels, so using dims here made the lens geometry
    // change at Half/Quarter quality even though every other term is local-space.
    rs *= mix(1.0, max(U_M1.z, U_M1.w) / radius * 0.5, clamp(conv, 0.0, 1.0));
  } else {
    // atan remap: concave lens, image bulges outward
    float t = -conv * 3.0;
    rs = r >= 1.0 ? r : atan(r * t) / atan(t);
  }
  vec2 q = r < 1e-5 ? p : center + rel / (r * radius) * rs * radius;
  fragColor = sampleLocal(conv > 0.0 ? q : (r >= 1.0 ? p : q), dims);
}
`,
    oD = `${op}
${nL}
${oz}
void main() {
  vec2 dims = vec2(textureSize(uTex0, 0));
  float scale = clamp(U_PARAMS0.x, 1.0, 100.0) / 100.0;
  float blend = U_PARAMS0.y / 100.0;
  vec2 center = vec2(U_PARAMS1.x, U_PARAMS1.y);
  vec2 contentHalf = U_M1.zw * 0.5;
  vec4 orig = texture(uTex0, gl_FragCoord.xy / dims);
  warpInit();
  if (abs(W_det) < 1e-9 || scale > 0.999 || contentHalf.x < 1.0 || contentHalf.y < 1.0) {
    fragColor = orig;
    return;
  }
  vec2 p = toLocal(gl_FragCoord.xy);
  // outside the layer's own rect: nothing (tiling never spills past bounds)
  if (any(greaterThan(abs(p), contentHalf))) {
    fragColor = vec4(0.0);
    return;
  }
  // inverse of scaling about center, wrapped into the content rect so the
  // scaled-down layer repeats seamlessly within its own bounds
  vec2 q = center + (p - center) / scale;
  q = mod(q + contentHalf, contentHalf * 2.0) - contentHalf;
  fragColor = mix(sampleLocal(q, dims), orig, blend);
}
`,
    oj = `${op}
${nL}
${oz}
vec2 warpInverse(vec2 c, float style, float t) {
  float x = c.x;
  float y = c.y;
  float par = 1.0 - x * x;       // parabola across the axis
  float b = t * par;
  if (style < 0.5) {             // Arc: rows shift AND fan out
    y = (y - b) / max(0.25, 1.0 - t * 0.35 * par);
  } else if (style < 1.5) {      // Arc Lower: top pinned, bottom arcs
    y = (y + b * 0.5) / (1.0 + b * 0.5);
  } else if (style < 2.5) {      // Arc Upper: bottom pinned, top arcs
    y = (y - b * 0.5) / (1.0 + b * 0.5);
  } else if (style < 3.5) {      // Arch: pure parabolic translation
    y = y - b;
  } else if (style < 4.5) {      // Bulge: vertical expansion at center
    y = y / max(0.2, 1.0 + b);
  } else if (style < 5.5) {      // Shell Lower: lower half swells
    if (y < 0.0) y = y / max(0.2, 1.0 + b);
  } else if (style < 6.5) {      // Shell Upper: upper half swells
    if (y > 0.0) y = y / max(0.2, 1.0 + b);
  } else if (style < 7.5) {      // Flag: full sine ribbon
    y = y - t * sin(3.14159265 * x);
  } else if (style < 8.5) {      // Wave: double-frequency, softer
    y = y - t * 0.6 * sin(6.2831853 * x);
  } else if (style < 9.5) {      // Rise: linear diagonal ramp
    y = y - t * x;
  } else if (style < 10.5) {     // FishEye: radial spherical bulge
    float r = length(vec2(x, y));
    if (r > 1e-5 && r < 1.4) {
      float k = max(0.2, 1.0 + t * (1.0 - r * r));
      x /= k; y /= k;
    }
  } else if (style < 11.5) {     // Inflate: gentler radial expansion
    float r = length(vec2(x, y));
    if (r > 1e-5 && r < 1.4) {
      float k = max(0.2, 1.0 + t * 0.5 * (1.0 - r));
      x /= k; y /= k;
    }
  } else if (style < 12.5) {     // Twist: rotation strongest at center
    float r = length(vec2(x, y));
    float w = 1.0 - smoothstep(0.0, 1.2, r);
    float ang = -t * 3.14159265 * w;
    float cs = cos(ang);
    float sn = sin(ang);
    vec2 v = vec2(cs * x - sn * y, sn * x + cs * y);
    x = v.x; y = v.y;
  } else {                       // Squeeze: horizontal pinch at middle
    x = x / max(0.2, 1.0 - t * 0.5 * (1.0 - y * y));
  }
  return vec2(x, y);
}
void main() {
  vec2 dims = vec2(textureSize(uTex0, 0));
  float style = U_PARAMS0.x;
  float axis = U_PARAMS0.y;      // 0 Horizontal, 1 Vertical
  float bend = U_PARAMS0.z / 100.0;
  float hDist = U_PARAMS0.w / 100.0;
  float vDist = U_PARAMS1.x / 100.0;
  vec2 half0 = U_M1.zw * 0.5;
  warpInit();
  if (abs(W_det) < 1e-9 || half0.x < 1.0 || half0.y < 1.0
      || (abs(bend) < 1e-4 && abs(hDist) < 1e-4 && abs(vDist) < 1e-4)) {
    fragColor = texture(uTex0, gl_FragCoord.xy / dims);
    return;
  }
  vec2 p = toLocal(gl_FragCoord.xy);
  // normalize: x right, y UP (local space is y-down like document coords)
  vec2 c = vec2(p.x / half0.x, -p.y / half0.y);
  // inverse order: undo distortion first (forward applies it last)
  c.y = c.y / max(0.2, 1.0 + hDist * c.x);
  c.x = c.x / max(0.2, 1.0 + vDist * c.y);
  // Warp Axis Vertical: run the style math in swapped coords
  if (axis > 0.5) c = c.yx;
  c = warpInverse(c, style, bend);
  if (axis > 0.5) c = c.yx;
  vec2 q = vec2(c.x * half0.x, -c.y * half0.y);
  fragColor = sampleLocal(q, dims);
}
`,
    oX = `${op}
${nL}
${oz}
void main() {
  vec2 dims = vec2(textureSize(uTex0, 0));
  float angleDeg = U_PARAMS0.x;
  vec2 center = vec2(U_PARAMS1.x, U_PARAMS1.y);
  warpInit();
  if (abs(W_det) < 1e-9) {
    fragColor = texture(uTex0, gl_FragCoord.xy / dims);
    return;
  }
  vec2 p = toLocal(gl_FragCoord.xy);
  float a = radians(angleDeg);
  vec2 nrm = vec2(cos(a), sin(a)); // local space is y-down; angle rotates CW
  float d = dot(p - center, nrm);
  // d > 0 side is REPLACED by the reflection of the kept side
  vec2 q = d > 0.0 ? p - 2.0 * d * nrm : p;
  fragColor = sampleLocal(q, dims);
}
`,
    oW = `${op}
${nL}
${oz}
const float PC_TAU = 6.283185307179586;
void main() {
  vec2 dims = vec2(textureSize(uTex0, 0));
  float t = clamp(U_PARAMS0.x, 0.0, 100.0) / 100.0;
  float mode = U_PARAMS0.y; // 0 Rect to Polar, 1 Polar to Rect
  vec2 half0 = U_M1.zw * 0.5;
  warpInit();
  if (abs(W_det) < 1e-9 || half0.x < 1.0 || half0.y < 1.0 || t < 1e-4) {
    fragColor = texture(uTex0, gl_FragCoord.xy / dims);
    return;
  }
  vec2 p = toLocal(gl_FragCoord.xy);
  vec2 c = p / half0;   // normalized, top edge = -1 (local space is y-down)
  vec2 s;               // source point in the same normalized space
  if (mode < 0.5) {
    // Angle runs clockwise from straight up so the seam sits on the layer's
    // vertical centerline; radius 0 (the center) reads the source's TOP row and
    // radius 1 its bottom, so a horizontal line becomes a circle.
    float r = length(c);
    if (r > 1.0) { fragColor = vec4(0.0); return; }   // corners: outside the disc
    float a = atan(c.x, -c.y) / PC_TAU;               // -0.5..0.5
    s = vec2(a * 2.0, r * 2.0 - 1.0);
  } else {
    float a = c.x * 0.5 * PC_TAU;                     // x -> angle
    float r = (c.y + 1.0) * 0.5;                      // y -> radius, 0..1
    s = vec2(sin(a) * r, -cos(a) * r);
  }
  vec2 q = mix(c, s, t) * half0;
  fragColor = sampleLocal(q, dims);
}
`,
    oY = `${op}
${nL}
${oz}
void main() {
  vec2 dims = vec2(textureSize(uTex0, 0));
  vec2 half0 = U_M1.zw * 0.5;
  warpInit();
  if (abs(W_det) < 1e-9 || half0.x < 1.0 || half0.y < 1.0) {
    fragColor = texture(uTex0, gl_FragCoord.xy / dims);
    return;
  }
  // pinned quad corners in local px (y-down: upper = -y)
  vec2 UL = vec2(-half0.x, -half0.y) + vec2(U_PARAMS0.x, U_PARAMS0.y);
  vec2 UR = vec2( half0.x, -half0.y) + vec2(U_PARAMS0.z, U_PARAMS0.w);
  vec2 LL = vec2(-half0.x,  half0.y) + vec2(U_PARAMS1.x, U_PARAMS1.y);
  vec2 LR = vec2( half0.x,  half0.y) + vec2(U_PARAMS1.z, U_PARAMS1.w);
  // invalid quad (self-intersecting / folded / near-degenerate) -> show the
  // original untouched instead of exploding the homography
  float c1 = cross2(UR - UL, LR - UR);
  float c2 = cross2(LR - UR, LL - LR);
  float c3 = cross2(LL - LR, UL - LL);
  float c4 = cross2(UL - LL, UR - UL);
  // Area guard scaled to the PINNED QUAD's own extent, not the layer's. In
  // Video Tracker mode the quad follows trackers on a video layer that may be
  // scaled down to a few percent, so a perfectly valid quad can be a tiny
  // fraction of the host layer; measuring against the host's size rejected it
  // and silently fell back to the untouched source.
  vec2 qMin = min(min(UL, UR), min(LL, LR));
  vec2 qMax = max(max(UL, UR), max(LL, LR));
  float quadDim = max(qMax.x - qMin.x, qMax.y - qMin.y);
  float eps = max(quadDim * quadDim * 1e-4, 1e-6);
  if (!(c1 > eps && c2 > eps && c3 > eps && c4 > eps)
   && !(c1 < -eps && c2 < -eps && c3 < -eps && c4 < -eps)) {
    fragColor = texture(uTex0, gl_FragCoord.xy / dims);
    return;
  }
  // homography from unit square (u right, v down) to the quad
  vec2 d1 = UR - LR;
  vec2 d2 = LL - LR;
  vec2 s  = UL - UR - LL + LR;
  float den = d1.x * d2.y - d1.y * d2.x;
  if (abs(den) < 1e-9) {
    fragColor = texture(uTex0, gl_FragCoord.xy / dims);
    return;
  }
  float g = (s.x * d2.y - s.y * d2.x) / den;
  float h = (d1.x * s.y - d1.y * s.x) / den;
  vec2 av = UR - UL + g * UR;
  vec2 bv = LL - UL + h * LL;
  mat3 H = mat3(av.x, av.y, g, bv.x, bv.y, h, UL.x, UL.y, 1.0);
  vec3 uvw = inverse(H) * vec3(toLocal(gl_FragCoord.xy), 1.0);
  if (abs(uvw.z) < 1e-9) { fragColor = vec4(0.0); return; }
  // Do not clip the inverse projection to the natural 0..1 content quad.
  // Earlier effects may have generated pixels beyond that rectangle; extending
  // the homography continuously lets Corner Pin transform those pixels too.
  // sampleLocal remains the authoritative padded-buffer safety boundary.
  vec2 uv = uvw.xy / uvw.z;
  vec2 q = vec2((uv.x - 0.5) * half0.x * 2.0, (uv.y - 0.5) * half0.y * 2.0);
  fragColor = sampleLocal(q, dims);
}
`,
    oH = `${op}
${nL}
${oz}
vec3 rotateBasic3D(vec3 p, float pitch, float yaw, float roll) {
  float cx = cos(pitch), sx = sin(pitch);
  float cy = cos(yaw), sy = sin(yaw);
  float cz = cos(roll), sz = sin(roll);
  p = vec3(p.x * cz - p.y * sz, p.x * sz + p.y * cz, p.z);
  p = vec3(p.x, p.y * cx - p.z * sx, p.y * sx + p.z * cx);
  return vec3(p.x * cy + p.z * sy, p.y, -p.x * sy + p.z * cy);
}
vec2 projectBasic3D(vec3 p, float cameraDistance, float perspectiveStrength) {
  float denom = max(cameraDistance - p.z * perspectiveStrength, cameraDistance * 0.04);
  return p.xy * cameraDistance / denom;
}
void main() {
  vec2 dims = vec2(textureSize(uTex0, 0));
  vec2 half0 = U_M1.zw * 0.5;
  warpInit();
  if (abs(W_det) < 1e-9 || half0.x < 1.0 || half0.y < 1.0) {
    fragColor = texture(uTex0, gl_FragCoord.xy / dims);
    return;
  }
  float pitch = radians(U_PARAMS0.x);
  float yaw = radians(U_PARAMS0.y);
  float roll = radians(U_PARAMS0.z);
  float perspectiveStrength = clamp(U_PARAMS0.w, 0.0, 100.0) / 100.0;
  float cameraDistance = max(half0.x, half0.y) * 1.15;
  vec2 UL = projectBasic3D(rotateBasic3D(vec3(-half0.x, -half0.y, 0.0), pitch, yaw, roll), cameraDistance, perspectiveStrength);
  vec2 UR = projectBasic3D(rotateBasic3D(vec3( half0.x, -half0.y, 0.0), pitch, yaw, roll), cameraDistance, perspectiveStrength);
  vec2 LL = projectBasic3D(rotateBasic3D(vec3(-half0.x,  half0.y, 0.0), pitch, yaw, roll), cameraDistance, perspectiveStrength);
  vec2 LR = projectBasic3D(rotateBasic3D(vec3( half0.x,  half0.y, 0.0), pitch, yaw, roll), cameraDistance, perspectiveStrength);
  float c1 = cross2(UR - UL, LR - UR);
  float c2 = cross2(LR - UR, LL - LR);
  float c3 = cross2(LL - LR, UL - LL);
  float c4 = cross2(UL - LL, UR - UL);
  float minDim = min(half0.x, half0.y);
  float eps = minDim * minDim * 0.0001;
  if (!(c1 > eps && c2 > eps && c3 > eps && c4 > eps)
   && !(c1 < -eps && c2 < -eps && c3 < -eps && c4 < -eps)) {
    fragColor = vec4(0.0);
    return;
  }
  vec2 d1 = UR - LR;
  vec2 d2 = LL - LR;
  vec2 s = UL - UR - LL + LR;
  float den = d1.x * d2.y - d1.y * d2.x;
  if (abs(den) < 1e-9) { fragColor = vec4(0.0); return; }
  float g = (s.x * d2.y - s.y * d2.x) / den;
  float h = (d1.x * s.y - d1.y * s.x) / den;
  vec2 av = UR - UL + g * UR;
  vec2 bv = LL - UL + h * LL;
  mat3 H = mat3(av.x, av.y, g, bv.x, bv.y, h, UL.x, UL.y, 1.0);
  vec3 uvw = inverse(H) * vec3(toLocal(gl_FragCoord.xy), 1.0);
  if (abs(uvw.z) < 1e-9) { fragColor = vec4(0.0); return; }
  // Extrapolate the inverse projective map outside the natural content quad so
  // overscan produced earlier in the chain keeps participating in Basic 3D.
  // The padded texture, not the original layer rectangle, is the hard boundary.
  vec2 uv = uvw.xy / uvw.z;
  fragColor = sampleLocal((uv - 0.5) * half0 * 2.0, dims);
}
`,
    oq = `${op}
${nL}
${oz}
void main() {
  vec2 dims = vec2(textureSize(uTex0, 0));
  float radiusPct = U_PARAMS0.x;      // 0..100
  float waveWidth = max(U_PARAMS0.y, 1.0);
  float waveHeight = U_PARAMS0.z;
  float phaseDeg = U_PARAMS0.w;
  float asym = U_PARAMS1.x;           // 0 Symmetric, 1 Asymmetric
  vec2 center = vec2(U_PARAMS1.y, U_PARAMS1.z);
  vec2 half0 = U_M1.zw * 0.5;
  warpInit();
  float maxR = radiusPct / 100.0 * length(half0);
  if (abs(W_det) < 1e-9 || maxR < 1.0 || waveHeight < 0.01) {
    fragColor = texture(uTex0, gl_FragCoord.xy / dims);
    return;
  }
  vec2 p = toLocal(gl_FragCoord.xy);
  vec2 rel = p - center;
  float r = length(rel);
  if (r >= maxR || r < 1e-4) {
    fragColor = texture(uTex0, gl_FragCoord.xy / dims);
    return;
  }
  vec2 dir = rel / r;
  // Waves travel OUTWARD as Ripple Phase ADVANCES; edge fades to zero so the
  // ripple blends seamlessly into the un-rippled surround.
  //
  // Phase is the only driver — nothing here reads comp time, so the effect
  // holds still until the user keyframes it. Phase subtracts (rather than
  // adds) so that winding it forward moves the rings outward, which is the
  // direction the old time-driven Wave Speed ran: 360 degrees of phase equals
  // one full wave cycle, i.e. exactly what a speed of 1 covered in one second.
  float phase = r / waveWidth * 6.2831853 - radians(phaseDeg);
  float falloff = 1.0 - r / maxR;
  float amp = waveHeight * falloff;
  vec2 q = p + dir * sin(phase) * amp;
  if (asym > 0.5) {
    // tangential wobble at half frequency — breaks the perfect rings
    vec2 tang = vec2(-dir.y, dir.x);
    q += tang * cos(phase * 0.5) * amp * 0.35;
  }
  fragColor = sampleLocal(q, dims);
}
`,
    oG = `
// one unpremultiplied (straight-alpha) tap
vec3 shStraight(vec2 uv) {
  vec4 c = texture(uTex0, uv);
  return c.a > 1e-4 ? c.rgb / c.a : c.rgb;
}
/**
 * Gaussian blur of the straight-alpha color, sampled on a (2N+1)^2 grid that
 * spans +/-'radius' buffer px. N comes from the Quality dropdown, so the
 * FOOTPRINT is fixed by Radius and only the sampling DENSITY changes — raising
 * Quality refines the same blur instead of altering the look. Weights are
 * evaluated analytically (sigma = radius/2) rather than from a fixed binomial
 * table, since the table only exists for one specific N.
 *
 * Taps are also weighted by ALPHA, and 'cover' reports how much of the kernel
 * actually landed on opaque pixels. Outside the layer the buffer is
 * transparent, and its premultiplied rgb is 0 (black); averaging that in would
 * drag the local mean toward black, so every silhouette edge would read as a
 * huge positive detail and bloom into a bright rim. Weighting by alpha means
 * the mean is built only from pixels that exist, and 'cover' lets the caller
 * back off entirely where the kernel straddles the edge.
 */
vec3 shGauss(vec2 uv, vec2 px, float radius, int N, out float cover) {
  float sp = radius / float(N);
  float sigma = max(radius * 0.5, 1e-4);
  float inv = -0.5 / (sigma * sigma);
  vec3 sum = vec3(0.0);
  float wsum = 0.0;
  float asum = 0.0;
  for (int j = -N; j <= N; j++) {
    for (int i = -N; i <= N; i++) {
      vec2 d = vec2(float(i), float(j)) * sp;
      float w = exp(inv * dot(d, d));
      vec2 st = uv + d * px;
      float a = texture(uTex0, st).a;
      sum += shStraight(st) * (w * a);
      asum += w * a;
      wsum += w;
    }
  }
  cover = asum / max(wsum, 1e-6);
  return asum > 1e-5 ? sum / asum : shStraight(uv);
}
float shLuma(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
/**
 * How much to sharpen at a pixel given its kernel's opaque coverage.
 *
 * Only sharpens where the neighborhood is essentially fully inside the layer.
 * Even with alpha-weighted means, a kernel hanging off the silhouette averages
 * a lopsided sample and produces detail that reflects the layer's OUTLINE
 * rather than its image content — the classic hard bright/dark piping around a
 * cut-out. Fading to zero over the outer band of the kernel keeps the edge
 * looking exactly as it did before the effect.
 */
float shEdge(float cover) { return smoothstep(0.75, 0.99, cover); }
// Threshold gate: detail quieter than 'thr' is suppressed, which keeps flat
// areas (sky, skin, gradients) from having their sensor noise amplified.
// Ramped rather than a hard cutoff — a step here would band visibly along the
// contour where the detail magnitude crosses the threshold.
float shGate(float d, float thr) {
  return thr <= 1e-5 ? 1.0 : smoothstep(thr * 0.5, thr, abs(d));
}
`,
    o$ = `${op}
${oG}
void main() {
  vec2 dims = vec2(textureSize(uTex0, 0));
  vec2 uv = gl_FragCoord.xy / dims;
  vec2 px = 1.0 / dims;
  float amount = U_PARAMS0.x / 100.0;
  vec4 c = texture(uTex0, uv);
  if (amount < 0.001) {
    fragColor = c;
    return;
  }
  // fixed one-pixel radius in COMP space, so the look holds at any resolution
  float r = max(effectRes(), 1e-3);
  vec3 straight = shStraight(uv);
  // 5x5 over the 1px radius: sub-pixel taps, so the mean (and the coverage
  // estimate that protects the edges) is smooth rather than stair-stepped
  float cover;
  vec3 mean = shGauss(uv, px, r, 2, cover);
  float d = shLuma(straight) - shLuma(mean);
  vec3 rgb = clamp(straight + d * amount * shEdge(cover), vec3(0.0), vec3(1.0));
  fragColor = vec4(rgb * c.a, c.a);
}
`,
    oJ = `${op}
${oG}
void main() {
  vec2 dims = vec2(textureSize(uTex0, 0));
  vec2 uv = gl_FragCoord.xy / dims;
  vec2 px = 1.0 / dims;
  float amount = U_PARAMS0.x / 100.0;
  // comp px -> buffer px, so radius means the same thing at every resolution
  float radius = max(U_PARAMS0.y * effectRes(), 1e-3);
  float thr = U_PARAMS0.z / 255.0; // slider is in 0..255 levels, like Photoshop
  float rgbMode = U_PARAMS0.w;
  // never 0: shGauss divides by N, and a 0 there would poison the taps with NaN
  int taps = int(clamp(U_PARAMS1.x, 1.0, 8.0));
  vec4 c = texture(uTex0, uv);
  if (amount < 0.001) {
    fragColor = c;
    return;
  }
  vec3 straight = shStraight(uv);
  float cover;
  vec3 blur = shGauss(uv, px, radius, taps, cover);
  // one edge fade shared by both modes: no sharpening on the silhouette
  float edge = amount * shEdge(cover);
  vec3 rgb;
  if (rgbMode > 0.5) {
    // per-channel: strongest effect, but can fringe on saturated edges
    vec3 d = straight - blur;
    rgb = straight + d * edge * vec3(shGate(d.r, thr), shGate(d.g, thr), shGate(d.b, thr));
  } else {
    // luminance-only: one achromatic correction added to all three channels,
    // so chroma is untouched and colored edges can't fringe
    float d = shLuma(straight) - shLuma(blur);
    rgb = straight + d * edge * shGate(d, thr);
  }
  rgb = clamp(rgb, vec3(0.0), vec3(1.0));
  fragColor = vec4(rgb * c.a, c.a);
}
`,
    oV = `${op}
${oG}
void main() {
  vec2 dims = vec2(textureSize(uTex0, 0));
  vec2 uv = gl_FragCoord.xy / dims;
  vec2 px = 1.0 / dims;
  float aFine = U_PARAMS0.x / 100.0;
  float aMed = U_PARAMS0.y / 100.0;
  float aCoarse = U_PARAMS0.z / 100.0;
  float scale = max(U_PARAMS0.w, 1e-3);
  float thr = U_PARAMS1.x / 255.0;
  // never 0: shGauss divides by N, and a 0 there would poison the taps with NaN
  int taps = int(clamp(U_PARAMS1.y, 1.0, 8.0));
  vec4 c = texture(uTex0, uv);
  if (abs(aFine) < 0.001 && abs(aMed) < 0.001 && abs(aCoarse) < 0.001) {
    fragColor = c;
    return;
  }
  float RES = effectRes();
  // 1 / 2.5 / 6 comp px, times Scale. Spread wide enough that the bands stay
  // distinct: adjacent radii too close together makes the sliders redundant.
  float s1 = max(1.0 * scale * RES, 1e-3);
  float s2 = max(2.5 * scale * RES, 1e-3);
  float s3 = max(6.0 * scale * RES, 1e-3);
  vec3 straight = shStraight(uv);
  float c1, c2, c3;
  float l0 = shLuma(straight);
  float l1 = shLuma(shGauss(uv, px, s1, taps, c1));
  float l2 = shLuma(shGauss(uv, px, s2, taps, c2));
  float l3 = shLuma(shGauss(uv, px, s3, taps, c3));
  float dFine = l0 - l1;
  float dMed = l1 - l2;
  float dCoarse = l2 - l3;
  // each band fades by ITS OWN kernel's coverage: the coarse band reaches
  // furthest, so it must stop sharpening well before the fine band does,
  // otherwise the widest kernel paints an outline the narrow ones never see
  float boost = dFine * aFine * shGate(dFine, thr) * shEdge(c1) +
                dMed * aMed * shGate(dMed, thr) * shEdge(min(c1, c2)) +
                dCoarse * aCoarse * shGate(dCoarse, thr) * shEdge(min(c2, c3));
  vec3 rgb = clamp(straight + boost, vec3(0.0), vec3(1.0));
  fragColor = vec4(rgb * c.a, c.a);
}
`,
    oZ = `${op}
// sRGB <-> linear light. A tone scale has to run in linear or equal steps of
// slider move unequal amounts of actual light, which is what makes gamma-space
// contrast go muddy through the midtones.
vec3 bcToLinear(vec3 c) {
  return mix(c / 12.92, pow((c + 0.055) / 1.055, vec3(2.4)), step(vec3(0.04045), c));
}
vec3 bcToSrgb(vec3 c) {
  return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(vec3(0.0031308), c));
}
// Smooth soft-knee rolloff that approaches 1.0 without ever reaching it, so
// expanded highlights compress like film instead of clipping to flat white.
float bcShoulder(float x) {
  const float k = 0.75;
  if (x <= k) return x;
  float h = 1.0 - k;
  return k + h * (1.0 - exp(-(x - k) / h));
}
void main() {
  vec2 dims = vec2(textureSize(uTex0, 0));
  vec4 c = texture(uTex0, gl_FragCoord.xy / dims);
  float brightness = U_PARAMS0.x; // -150..150
  float contrast = U_PARAMS0.y;   // -100..100

#ifdef COLOR_HDR
  // TEXTURED_FRAG already unassociates EXR and encodes signed gamma-2.2.
  // Never divide by alpha again, or roll scene highlights into SDR white.
  if (brightness == 0.0 && contrast == 0.0) { fragColor = c; return; }
  float bHdr = clamp(brightness / 150.0, -1.0, 1.0);
  vec3 hdr = c.rgb;
  if (bHdr != 0.0) {
    vec3 logValue = log2(max(abs(hdr), vec3(1.1754944e-38))) * exp2(-bHdr);
    hdr = sign(hdr) * exp2(clamp(logValue, vec3(-126.0), vec3(120.0)));
  }
  float tHdr = clamp(contrast / 100.0, -1.0, 1.0);
  if (tHdr != 0.0) {
    float gain = tHdr > 0.0 ? mix(1.0, 3.0, tHdr) : mix(1.0, 0.25, -tHdr);
    // Normalize before linearizing: the linear intermediate can overflow even
    // when the final gamma-encoded FLOAT EXR value is still representable.
    vec3 scale = max(abs(hdr), vec3(1.0));
    vec3 linear = sign(hdr) * pow(abs(hdr) / scale, vec3(2.2)) * gain
      + vec3(0.18 * (1.0 - gain)) * pow(vec3(1.0) / scale, vec3(2.2));
    hdr = sign(linear) * pow(abs(linear), vec3(1.0 / 2.2)) * scale;
  }
  fragColor = vec4(hdr, c.a);
  return;
#endif
  // straight-alpha channel values (comp buffers are premultiplied) so
  // semi-transparent edges tone-map on their true color, not on black
  float a = c.a;
  vec3 rgb = clamp(a > 1e-4 ? c.rgb / a : c.rgb, 0.0, 1.0);

  // brightness: gamma-style midtone lift that holds black and white fixed
  float b = clamp(brightness / 150.0, -1.0, 1.0);
  rgb = pow(rgb, vec3(pow(2.0, -b)));

  float t = clamp(contrast / 100.0, -1.0, 1.0);
  if (abs(t) > 1e-4) {
    // Scale the tonal range about mid-gray. The pivot is 0.18 — 18% scene
    // gray, the real perceptual middle, which sits at roughly 0.5 in sRGB.
    //
    // This is an affine range scale, NOT a fade toward a gray constant. The
    // old mix(rgb, vec3(0.5), amount) pulled every channel toward the SAME
    // value, so channel differences collapsed at exactly the rate the tonal
    // range did: color and tonal separation died together and the frame washed
    // out to flat gray. Scaling about the pivot instead lifts blacks and lowers
    // whites while leaving channel differences intact, so a low-contrast frame
    // stays colored and keeps real separation — the milky, flat, hazy-film look
    // instead of a gray wash.
    const float PIVOT = 0.18;
    // The reduction is floored at 0.25 rather than 0 so that -100 is a flat
    // grade that still holds detail, instead of degenerating to a single value.
    float gain = t > 0.0 ? mix(1.0, 3.0, t) : mix(1.0, 0.25, -t);
    vec3 lin = (bcToLinear(rgb) - PIVOT) * gain + PIVOT;
    lin = max(lin, vec3(0.0));
    if (t > 0.0) {
      // roll the expanded top end off instead of clipping it flat
      lin = vec3(bcShoulder(lin.r), bcShoulder(lin.g), bcShoulder(lin.b));
    }
    rgb = bcToSrgb(lin);
  }

  rgb = clamp(rgb, 0.0, 1.0);
  // re-premultiply to match the comp buffer convention
  fragColor = vec4(rgb * a, a);
}
`,
    oK = `${op}
void main() {
  vec2 dims = vec2(textureSize(uTex0, 0));
  vec4 c = texture(uTex0, gl_FragCoord.xy / dims);
  float wR = U_PARAMS0.x / 100.0;
  float wY = U_PARAMS0.y / 100.0;
  float wG = U_PARAMS0.z / 100.0;
  float wC = U_PARAMS0.w / 100.0;
  float wB = U_PARAMS1.x / 100.0;
  float wM = U_PARAMS1.y / 100.0;
  float tintOn = U_PARAMS1.z;
  vec3 tint = U_COLOR1.xyz;
  // Buffers are PREMULTIPLIED, so c.rgb is color*alpha. The channel weights are
  // picked by comparing channels and by the max/mid/min spread, all of which
  // shift as alpha scales — on an antialiased edge that flips which weight
  // applies, so nudging the layer makes the edge crawl. Work on straight color.
#ifdef COLOR_HDR
  vec3 s = c.rgb;
#else
  vec3 s = c.a > 0.0001 ? clamp(c.rgb / c.a, 0.0, 1.0) : vec3(0.0);
#endif
  float mx = max(s.r, max(s.g, s.b));
  float mn = min(s.r, min(s.g, s.b));
  float md = s.r + s.g + s.b - mx - mn;
  float wPrim; float wSec;
  if (s.r >= s.g && s.r >= s.b) { wPrim = wR; wSec = s.g >= s.b ? wY : wM; }
  else if (s.g >= s.r && s.g >= s.b) { wPrim = wG; wSec = s.r >= s.b ? wY : wC; }
  else { wPrim = wB; wSec = s.g >= s.r ? wC : wM; }
  float gray = mn + (mx - md) * wPrim + (md - mn) * wSec;
#ifndef COLOR_HDR
  gray = clamp(gray, 0.0, 1.0);
#endif
  vec3 rgb = vec3(gray);
  if (tintOn > 0.5) {
    // overlay-blend the tint onto the gray: midtones take the tint color
    // while blacks stay black and whites stay white
    vec3 lo = 2.0 * gray * tint;
    vec3 hi = 1.0 - 2.0 * (1.0 - gray) * (1.0 - tint);
    rgb = mix(lo, hi, step(0.5, gray));
  }
#ifdef COLOR_HDR
  fragColor = vec4(rgb, c.a);
#else
  fragColor = vec4(clamp(rgb, 0.0, 1.0) * c.a, c.a);
#endif
}
`,
    oQ = `${op}
void main() {
  vec2 dims = vec2(textureSize(uTex0, 0));
  vec4 c = texture(uTex0, gl_FragCoord.xy / dims);
  float tones = U_PARAMS0.x;  // 0 Duotone, 1 Tritone, 2 Pentone
  float blend = U_PARAMS0.y / 100.0; // Blend w. Original
  vec3 shadows = U_M0.xyz;
  vec3 darktones = U_M1.xyz;
  vec3 midtones = U_COLOR1.xyz;
  vec3 brights = U_COLOR2.xyz;
  vec3 highlights = vec3(U_PARAMS1.x, U_PARAMS1.y, U_PARAMS1.z);
#ifdef COLOR_HDR
  // Extrapolate the end segments like Color Ramp, retaining scene highlights.
  float lum = dot(c.rgb, vec3(0.299, 0.587, 0.114));
#else
  float lum = clamp(dot(c.rgb, vec3(0.299, 0.587, 0.114)), 0.0, 1.0);
#endif
  vec3 toned;
  if (tones < 0.5) {
    toned = mix(shadows, highlights, lum);
  } else if (tones < 1.5) {
    toned = lum < 0.5 ? mix(shadows, midtones, lum * 2.0)
                      : mix(midtones, highlights, (lum - 0.5) * 2.0);
  } else {
    float t = lum * 4.0;
    if (t < 1.0)      toned = mix(shadows, darktones, t);
    else if (t < 2.0) toned = mix(darktones, midtones, t - 1.0);
    else if (t < 3.0) toned = mix(midtones, brights, t - 2.0);
    else              toned = mix(brights, highlights, t - 3.0);
  }
  fragColor = vec4(mix(toned, c.rgb, blend), c.a);
}
`,
    o0 = `${op}
float applyExp(float v, float e, float o, float g) {
#ifdef COLOR_HDR
  if (e == 0.0 && o == 0.0 && g == 1.0) return v;
  float exposed = v * exp2(e / 2.2);
  float offsetRoot = pow(abs(o), 1.0 / 2.2);
  float scale = max(abs(exposed), offsetRoot);
  if (scale == 0.0) return 0.0;
  // Normalize before linearizing: FLOAT EXR highlights can overflow linear
  // intermediates even when the final gamma-encoded result is representable.
  float lin = sign(exposed) * pow(abs(exposed) / scale, 2.2)
    + sign(o) * pow(offsetRoot / scale, 2.2);
  if (lin == 0.0) return 0.0;
  float logValue = (log2(abs(lin)) / 2.2 + log2(scale)) / max(g, 0.01);
  // Extreme gamma/exposure combinations saturate float headroom, not SDR white.
  return sign(lin) * exp2(clamp(logValue, -126.0, 120.0));
#else
  float lin = sign(v) * pow(abs(v), 2.2);   // extended working RGB -> linear
  lin = lin * pow(2.0, e) + o;              // exposure (stops) + offset
  lin = sign(lin) * pow(abs(lin), 1.0 / max(g, 0.01));
  return sign(lin) * pow(abs(lin), 1.0 / 2.2);
#endif
}
void main() {
  vec2 dims = vec2(textureSize(uTex0, 0));
  vec4 c = texture(uTex0, gl_FragCoord.xy / dims);
  float channels = U_PARAMS0.x; // 0 Master, 1 Individual Channels
  vec3 rgb;
  if (channels < 0.5) {
    float e = U_PARAMS0.y;
    float o = U_PARAMS0.z;
    float g = U_PARAMS0.w;
    rgb = vec3(applyExp(c.r, e, o, g), applyExp(c.g, e, o, g), applyExp(c.b, e, o, g));
  } else {
    rgb = vec3(
      applyExp(c.r, U_PARAMS1.x, U_PARAMS1.y, U_PARAMS1.z),
      applyExp(c.g, U_PARAMS1.w, U_PARAMS2.x, U_PARAMS2.y),
    applyExp(c.b, U_PARAMS2.z, U_PARAMS2.w, U_M0.x)
  );
  }
  fragColor = vec4(rgb, c.a);
}
`,
    o1 = `${op}
vec3 rgb2hsl(vec3 c) {
  float mx = max(c.r, max(c.g, c.b));
  float mn = min(c.r, min(c.g, c.b));
  float l = (mx + mn) * 0.5;
  if (mx == mn) return vec3(0.0, 0.0, l);
  float d = mx - mn;
  float s = l <= 0.5 ? d / (mx + mn) : d / (2.0 - mx - mn);
  float h;
  if (mx == c.r) h = (c.g - c.b) / d + (c.g < c.b ? 6.0 : 0.0);
  else if (mx == c.g) h = (c.b - c.r) / d + 2.0;
  else h = (c.r - c.g) / d + 4.0;
  return vec3(h / 6.0, s, l);
}
float hue2rgb(float p, float q, float tIn) {
  float t = tIn;
  if (t < 0.0) t += 1.0;
  if (t > 1.0) t -= 1.0;
  if (t < 1.0 / 6.0) return p + (q - p) * 6.0 * t;
  if (t < 0.5) return q;
  if (t < 2.0 / 3.0) return p + (q - p) * (2.0 / 3.0 - t) * 6.0;
  return p;
}
vec3 hsl2rgb(vec3 hsl) {
  if (hsl.y == 0.0) return vec3(hsl.z);
  float q = hsl.z < 0.5 ? hsl.z * (1.0 + hsl.y) : hsl.z + hsl.y - hsl.z * hsl.y;
  float p = 2.0 * hsl.z - q;
  return vec3(hue2rgb(p, q, hsl.x + 1.0 / 3.0), hue2rgb(p, q, hsl.x), hue2rgb(p, q, hsl.x - 1.0 / 3.0));
}
void main() {
  vec2 dims = vec2(textureSize(uTex0, 0));
  vec4 c = texture(uTex0, gl_FragCoord.xy / dims);
#ifdef COLOR_HDR
  if (all(equal(U_PARAMS0.xyz, vec3(0.0)))) { fragColor = c; return; }
  // Preserve the signed scene envelope while applying bounded HSL controls.
  // On SDR colors lo=0 and span=1, so the existing control response is retained.
  float lo = min(0.0, min(c.r, min(c.g, c.b)));
  float span = max(1.0, max(c.r, max(c.g, c.b))) - lo;
  vec3 hsl = rgb2hsl((c.rgb - lo) / span);
#else
  vec3 hsl = rgb2hsl(c.rgb);
#endif
  hsl.x = fract(hsl.x + U_PARAMS0.x / 360.0);
  hsl.y = clamp(hsl.y * (1.0 + U_PARAMS0.y / 100.0), 0.0, 1.0);
  hsl.z = clamp(hsl.z + U_PARAMS0.z / 100.0, 0.0, 1.0);
#ifdef COLOR_HDR
  fragColor = vec4(hsl2rgb(hsl) * span + lo, c.a);
#else
  fragColor = vec4(hsl2rgb(hsl), c.a);
#endif
}
`,
    o2 = `${op}
float hash(vec2 p) {
  float h = dot(p, vec2(127.1, 311.7));
  return fract(sin(h) * 43758.5453123);
}
void main() {
  vec2 dims = vec2(textureSize(uTex0, 0));
  vec4 c = texture(uTex0, gl_FragCoord.xy / dims);
  float amount = U_PARAMS0.x / 100.0;
  float seed = U_PARAMS0.y;
  // sample the noise field at COMP-pixel coordinates so the grain pattern
  // stays put when the render resolution changes
  float RES = U_SIZE.w > 0.0 ? U_SIZE.w : 1.0;
  float n = hash(floor(gl_FragCoord.xy / RES) + vec2(seed * 17.13, seed * 7.77)) - 0.5;
  fragColor = vec4(clamp(c.rgb + vec3(n) * amount, vec3(0.0), vec3(1.0)), c.a);
}
`,
    o3 = `
${nL}
// local content px -> buffer px (inverse of the affine toLocal)
vec2 fxFromLocal(vec2 lp) {
  vec2 o = toLocal(vec2(0.0));
  vec2 ax = toLocal(vec2(1.0, 0.0)) - o;
  vec2 ay = toLocal(vec2(0.0, 1.0)) - o;
  float det = ax.x * ay.y - ax.y * ay.x;
  if (abs(det) < 1e-9) return vec2(-1e6);
  vec2 d = lp - o;
  return vec2(ay.y * d.x - ay.x * d.y, -ax.y * d.x + ax.x * d.y) / det;
}
`,
    o5 = `${op}
${o3}
vec4 tapAt(vec2 lp, vec2 dims, bool repeatEdge, vec2 halfContent) {
  if (repeatEdge) lp = clamp(lp, -halfContent + 0.5, halfContent - 0.5);
  return texture(uTex0, fxFromLocal(lp) / dims);
}
void main() {
  vec2 dims = vec2(textureSize(uTex0, 0));
  float px = max(U_PARAMS0.x, 1e-3); // cell size in LAYER-CONTENT px
  bool sharp = U_PARAMS0.y > 0.5;
  bool repeatEdge = U_PARAMS0.z > 0.5;
  vec2 halfContent = U_M1.zw * 0.5;
  vec2 lp = toLocal(gl_FragCoord.xy);
  // output mask: repeat-edge affects only fragments INSIDE the layer's own
  // rect — outside it the buffer stays untouched (transparent), so the
  // layer's visible edges never extend into the comp
  if (repeatEdge && (lp.x < -halfContent.x || lp.x > halfContent.x || lp.y < -halfContent.y || lp.y > halfContent.y)) {
    fragColor = texture(uTex0, gl_FragCoord.xy / dims);
    return;
  }
  vec2 cell = floor(lp / px);
  if (sharp) {
    // one sample at the tile center: each tile is a single color actually
    // present in the source, never a blend
    fragColor = tapAt((cell + 0.5) * px, dims, repeatEdge, halfContent);
  } else {
    // 4x4 grid average across the tile's interior
    vec4 sum = vec4(0.0);
    for (int i = 0; i < 4; i++)
      for (int j = 0; j < 4; j++)
        sum += tapAt((cell + vec2((float(i) + 0.5) * 0.25, (float(j) + 0.5) * 0.25)) * px, dims, repeatEdge, halfContent);
    fragColor = sum * (1.0 / 16.0);
  }
}
`,
    o4 = `${op}
${o3}
uniform sampler2D uTex1; // Instance Layer raster (comp space, straight alpha)
uniform sampler2D uTex2; // Variation map raster, in comp space

// One signed reading of the map under a grain's center, in -1..+1.
// channel: 0 luminance, 1 red, 2 green, 3 blue, 4 alpha.
// The colour readings are weighted by the map's alpha so a transparent map
// pixel is neutral rather than "black"; Alpha itself is the ramp over coverage.
float sandMapValue(vec2 center, vec2 dims, bool available, float channel) {
  if (!available) return 0.0;
  vec2 uv = fxFromLocal(center) / dims;
  if (any(lessThan(uv, vec2(0.0))) || any(greaterThan(uv, vec2(1.0)))) return 0.0;
  vec4 sampleColor = texture(uTex2, uv);
  if (channel > 3.5) return clamp(sampleColor.a, 0.0, 1.0) * 2.0 - 1.0;
  float v;
  if (channel < 0.5) v = dot(sampleColor.rgb, vec3(0.2126, 0.7152, 0.0722));
  else if (channel < 1.5) v = sampleColor.r;
  else if (channel < 2.5) v = sampleColor.g;
  else v = sampleColor.b;
  // Mid-gray and transparent pixels are neutral; black/white give -1/+1.
  return (clamp(v, 0.0, 1.0) * 2.0 - 1.0) * sampleColor.a;
}
// REQUIRED by the hash below. GLSL ES 3.00 gives the fragment language a
// default of "precision mediump int" — as little as 16 bits — which would
// quietly truncate every 32-bit multiply in sandFmix and hand back a hash with
// a fraction of its range. Declared here rather than in the shared header so no
// other effect pays for highp integers it never asked for.
precision highp int;
const float SAND_PI = 3.14159265359;
// Widest neighbourhood, in cells, that a displaced grain may be gathered from,
// and the hard ceiling on how far Position / Scale can actually
// throw a grain — past it the offset clamps and grains stop travelling further.
//
// Be aware this is the effect's main performance knob, because the effect is a
// gather: every pixel visits every cell whose grain could reach it, so cost
// grows as (2R+1)^2 per pixel. R=8 is ~289 cells/pixel and R=40 is ~6561, which
// is why the loop below works hard to visit far fewer cells than R alone implies
// and to reject a cell before paying for all of its noise. The cost is quadratic
// in R, so raising this is always much more expensive than it looks.
const int SAND_MAX_R = 40;

// ---- per-grain random: integer avalanche hash + smooth 1D noise ----
//
// Every grain gets its own INDEPENDENT stream. That independence is the whole
// point, and it is what the previous float hash could not deliver: it opened
// with fract(vec3(cell, chan) * vec3(0.1031, 0.1030, 0.0973)), giving cell.x and
// cell.y multipliers that differ by one ten-thousandth, and closed with
// fract((p.x + p.y) * (p.z + p.w)), which depends on x and y only through their
// SUM. Two cells with their coordinates swapped therefore hashed to nearly the
// same value, cells along a diagonal to values a hair apart, and the result was
// grains drifting in visible clumps and diagonal streaks rather than each
// grain going its own way — the artifact this replaces.
//
// GLSL ES 3.00 has real integers, so there is no reason to hash in floats at
// all. sandFmix is Wellons' lowbias32 finalizer: three xor-shifts and two
// odd multiplies that avalanche every input bit across all 32 output bits, so
// cells (10,10) and (11,11) — or (7,3) and (3,7) — share nothing. The float
// hash's failure mode is impossible here rather than merely less likely.
uint sandFmix(uint h) {
  h ^= h >> 16u; h *= 0x7feb352du;
  h ^= h >> 15u; h *= 0x846ca68bu;
  h ^= h >> 16u;
  return h;
}
// 24 bits — exactly what a float mantissa holds — mapped to [0,1).
float sandUnit(uint h) { return float(h >> 8u) * (1.0 / 16777216.0); }
// Odd 32-bit constants, all distinct: mixing by MULTIPLY rather than by
// concatenation is what lets a cell id be unbounded (a comp can hold hundreds of
// cells per axis at any zoom) without two coordinates ever aliasing.
const uint SAND_KX = 0x27d4eb2du;
const uint SAND_KY = 0x9e3779b9u;
const uint SAND_KS = 0x85ebca6bu;
const uint SAND_KC = 0xc2b2ae35u;
const uint SAND_KI = 0x2545f491u;
// One key per GRAIN, hoisted out of the five property streams that share it.
// Negative cell ids wrap into uint two's complement, which is exactly what a
// hash wants: -1 and 1 land nowhere near each other.
uint sandCellKey(vec2 cid, uint seed) {
  return uint(int(cid.x)) * SAND_KX ^ uint(int(cid.y)) * SAND_KY ^ seed * SAND_KS;
}
// Catmull-Rom through four lattice points. Not a smoothstep between two: a
// smoothstep has zero slope at every lattice point, so motion visibly coasts to
// a stop and kinks into a new direction once per cell.
//
// The four taps share one avalanched (grain, channel) seed and differ by an
// added multiple of SAND_KI, so the per-grain and per-channel work happens once
// and the lattice walk costs a single add plus a finalizer per tap. Two
// avalanches deep is what keeps the taps independent: the first separates this
// property's stream from the grain's other four, the second separates
// neighbouring lattice points, which arrive only a constant apart.
float sandOctave(uint key, uint chan, float phase) {
  float i1 = floor(phase);
  float f = phase - i1;
  uint s = sandFmix(key + chan * SAND_KC);
  uint k = uint(int(i1) - 1) * SAND_KI;
  float p0 = sandUnit(sandFmix(s + k)); k += SAND_KI;
  float p1 = sandUnit(sandFmix(s + k)); k += SAND_KI;
  float p2 = sandUnit(sandFmix(s + k)); k += SAND_KI;
  float p3 = sandUnit(sandFmix(s + k));
  float v = 0.5 * (2.0 * p1 + (p2 - p0) * f
    + (2.0 * p0 - 5.0 * p1 + 4.0 * p2 - p3) * f * f
    + (-p0 + 3.0 * p1 - 3.0 * p2 + p3) * f * f * f);
  return v * 2.0 - 1.0;
}
// Two octaves at an irrational frequency ratio so they never re-align into a
// visible loop.
//
// Divided by the interpolant's TRUE bound instead of being clamped. Catmull-Rom
// overshoots its control points: its basis peaks at 1.125 in 0..1 space, which
// becomes +-1.25 after the *2-1 remap, and the second octave adds 0.32 of that
// for a worst case of exactly 1.65. Clamping to +-1 instead would truncate every
// excursion past it to a FLAT line — a grain sitting perfectly still for a
// stretch of Evolution and then taking off again, which reads as motion that
// repeatedly stalls and surges. Normalising by 1.65 keeps the curve
// C1-continuous everywhere, so Evolution advances at a steady rate, and the
// amount params stay hard maxima — guaranteed by the maths rather than by a
// clamp that flattened the motion.
float sandWiggle(uint key, uint chan, float phase) {
  float v = sandOctave(key, chan, phase) + 0.32 * sandOctave(key, chan + 32u, phase * 2.17);
  return v / 1.65;
}
// Convex interpolation preserves the wiggle's hard bounds and therefore the
// gather radius. At scale 1, keep the original independent stream exactly.
float sandSpatialWiggle(uvec4 keys, vec2 blend, uint chan, float phase, float scale) {
  float a = sandWiggle(keys.x, chan, phase);
  if (scale == 1.0) return a;
  float b = sandWiggle(keys.y, chan, phase);
  float c = sandWiggle(keys.z, chan, phase);
  float d = sandWiggle(keys.w, chan, phase);
  return mix(mix(a, b, blend.x), mix(c, d, blend.x), blend.y);
}
// The grain's DENSITY draw: one uniform value in [0,1), on channel 0 and with
// no phase term at all, so the set of surviving grains holds perfectly still
// while Evolution animates the ones that are left.
float sandKeep(uint key) { return sandUnit(sandFmix(key)); }

// ---- lattice geometry ----
// Grid: plain rows. Diagonal: alternate rows offset half a cell (brick), which
// reads as diagonal runs of grains. Hexagonal: brick offset PLUS the
// sqrt(3)/2 row pitch that makes the centers equilateral.
float sandRowPitch(float px, float dist) { return dist > 1.5 ? px * 0.86602540 : px; }
vec2 sandCellCenter(vec2 cellId, float px, float dist) {
  float xoff = dist < 0.5 ? 0.0 : mod(cellId.y, 2.0) * 0.5;
  return vec2((cellId.x + 0.5 + xoff) * px, (cellId.y + 0.5) * sandRowPitch(px, dist));
}
vec2 sandCellAt(vec2 lp, float px, float dist) {
  float row = floor(lp.y / sandRowPitch(px, dist));
  float xoff = dist < 0.5 ? 0.0 : mod(row, 2.0) * 0.5;
  return vec2(floor(lp.x / px - xoff), row);
}

// Signed distance to a shape of APOTHEM a (half the cell width at 100%), so
// "Shape Size" means the same thing for every shape: 100% exactly spans a cell.
// Square and diamond use their exact forms; the odd-sided polygons use the
// radial form, folding the angle into one wedge.
float sandShapeDist(vec2 p, float shape, float a) {
  if (shape < 0.5) return max(abs(p.x), abs(p.y)) - a;              // Square
  if (shape < 1.5) return length(p) - a;                            // Circle
  if (shape < 2.5) return (abs(p.x) + abs(p.y) - a) * 0.70710678;   // Diamond
  float N = shape < 3.5 ? 3.0 : (shape < 4.5 ? 5.0 : 6.0);
  // orientation offsets put a vertex straight up for the triangle and pentagon
  // and a flat side up for the hexagon (honeycomb)
  float off = shape < 3.5 ? SAND_PI / 6.0 : (shape < 4.5 ? 3.0 * SAND_PI / 10.0 : -SAND_PI / 3.0);
  float seg = 2.0 * SAND_PI / N;
  float k = mod(atan(p.y, p.x) + off, seg) - seg * 0.5;
  return length(p) * cos(k) - a;
}

vec4 sandTap(vec2 lp, vec2 dims, bool repeatEdge, vec2 halfContent) {
  if (repeatEdge) lp = clamp(lp, -halfContent + 0.5, halfContent - 0.5);
  return texture(uTex0, fxFromLocal(lp) / dims);
}

// The color a grain is flooded with: one tap at its cell center (Sharp Colors —
// always a color actually present in the source) or a 4x4 average over the
// cell's own footprint, matching Pixelize's two modes.
//
// The footprint is (px, rowPitch), NOT a px square: Diagonal/Hexagonal shorten
// the row pitch, so a square window would sample past the cell into its
// neighbours and blur the palette further than the lattice actually is.
//
// Averaging PREMULTIPLIED samples is the linear-correct thing to do here —
// each sample's rgb is already weighted by its own alpha, so transparent
// pixels contribute nothing to the hue instead of dragging it toward black.
vec4 sandCellColor(vec2 center, vec2 dims, bool repeatEdge, vec2 halfContent,
                   float px, float rowPitch, bool sharp) {
  if (sharp) return sandTap(center, dims, repeatEdge, halfContent);
  vec4 sum = vec4(0.0);
  for (int i = 0; i < 4; i++)
    for (int j = 0; j < 4; j++) {
      vec2 o = vec2((float(i) + 0.5) * 0.25 - 0.5, (float(j) + 0.5) * 0.25 - 0.5);
      sum += sandTap(center + o * vec2(px, rowPitch), dims, repeatEdge, halfContent);
    }
  return sum * (1.0 / 16.0);
}

void main() {
  vec2 dims = vec2(textureSize(uTex0, 0));
  float px = max(U_PARAMS0.x, 1e-3); // cell size in LAYER-CONTENT px
  float shape = U_PARAMS0.y;
  float sizePct = max(U_PARAMS0.z, 0.0) / 100.0;
  float dist = U_PARAMS0.w;
  // Signed gains (Layer Map lets them go negative; under Noise the sign is
  // harmless because the field is symmetric). Every bound below that sizes the
  // neighbourhood search therefore uses the MAGNITUDE.
  vec2 randPos = vec2(U_PARAMS1.x, U_SIZE.x) / 100.0;
  float randScl = U_PARAMS1.y / 100.0;
  float randRot = U_PARAMS1.z;
  float randOp = U_PARAMS1.w / 100.0;
  vec2 absPos = abs(randPos);
  float absScl = abs(randScl);
  bool anyPos = any(notEqual(randPos, vec2(0.0)));
  float mapChannel = U_SIZE.y;
  // Evolution is a POSITION along the noise, not a rate: one revolution
  // advances a single lattice cell, exactly as in the text animators.
  float phase = U_PARAMS2.x / 360.0;
  // Random Seed is an integer param: it enters the grain key as its own hashed
  // dimension rather than as a float offset added to the cell id. Adding
  // seed * 31.7 to the id, as this did, put NON-integer values into a key that
  // gets truncated to an integer, so two neighbouring cells could truncate to
  // the same id and move in lockstep — visible as pairs of grains glued
  // together, worst around the origin where the truncation changes direction.
  uint seedU = uint(int(max(U_PARAMS2.y, 0.0)));
  int flags = int(U_PARAMS2.z);
  bool repeatEdge = (flags & 1) != 0;
  bool layerMap = (flags & 4) != 0;
  bool mapAvailable = (flags & 8) != 0;
  float noiseScale = max(U_PARAMS2.w, 1.0);
  vec2 halfContent = U_M1.zw * 0.5;
  bool instancing = U_COLOR1.x > 0.5;
  // Sharp Colors is hidden in Layer Instances mode (the sprite supplies the
  // colour, the host cell only its alpha), so the mode forces a single tap
  // rather than letting a stale hidden value soften the emission mask.
  bool sharp = instancing || (flags & 2) != 0;
  // Fraction of grains that exist at all. Defaulted to 1 by the uniform packer,
  // so an effect saved before this param existed keeps every grain.
  float density = clamp(U_COLOR1.y / 100.0, 0.0, 1.0);
  // The part of uTex1 holding the instance source, in this buffer's px. Zero
  // extent means the renderer had no usable reference.
  vec4 sprite = U_COLOR2;
  bool hasSprite = sprite.z > 0.5 && sprite.w > 0.5;

  // Instancing with nothing to instance: pass the frame through untouched,
  // which is what the renderer does for every other layer-referencing effect
  // when its reference is empty (see mapLayerOptional). Uniform for every
  // fragment, so it is safe to return before the derivatives below.
  // Density 0 has no grains to draw at all — nothing to accumulate, and the
  // whole gather loop can be skipped.
  if ((instancing && !hasSprite) || density <= 0.0) {
    fragColor = instancing && !hasSprite && U_COLOR1.w <= 1.0 ? texture(uTex0, gl_FragCoord.xy / dims) : vec4(0.0);
    return;
  }

  vec2 lp = toLocal(gl_FragCoord.xy);
  // Antialias width in LOCAL px, so edges stay one screen pixel soft at any
  // zoom or render resolution. Derivatives must be taken in uniform control
  // flow, hence before any early-out and outside the cell loop.
  float aa = max(max(fwidth(lp.x), fwidth(lp.y)) * 0.5, 1e-5);

  if (repeatEdge && (lp.x < -halfContent.x || lp.x > halfContent.x || lp.y < -halfContent.y || lp.y > halfContent.y)) {
    fragColor = instancing && U_COLOR1.z > 0.0 ? vec4(0.0) : texture(uTex0, gl_FragCoord.xy / dims);
    return;
  }

  float apothem = 0.5 * px * sizePct;

  // ---- how big one grain is, and how far it can reach ----
  // Exact circumradius, as a multiple of the apothem — a loose shared constant
  // would inflate the neighbourhood search for every shape to fit the worst one.
  //
  // An INSTANCE is the sprite's rectangle rather than one of the shapes. It is
  // FITTED to the cell by Grain Size exactly like a shape: the sprite's longer
  // side spans Grain Size % of the cell and the aspect is kept, so the source
  // layer's own scale never leaks into the field — scaling the source up or
  // down only changes how much detail the stamp has, not how big it is. The
  // half-extent is per-axis here (a scalar apothem elsewhere) and its
  // circumradius is the rectangle's own diagonal, so the neighbourhood search
  // below reaches as far as the stamp does.
  vec2 grainHalf = vec2(apothem);
  float shapeCirc;
  if (instancing) {
    float longest = max(max(sprite.z, sprite.w), 1e-6);
    grainHalf = sprite.zw * (apothem / longest);
    shapeCirc = length(sprite.zw) / longest;
  }
  else if (shape < 0.5) shapeCirc = 1.41421356; // square: corner at (a, a)
  else if (shape < 1.5) shapeCirc = 1.0;        // circle
  else if (shape < 2.5) shapeCirc = 1.0;        // diamond: vertex at (a, 0)
  else {
    float N = shape < 3.5 ? 3.0 : (shape < 4.5 ? 5.0 : 6.0);
    shapeCirc = 1.0 / cos(SAND_PI / N);         // polygon: vertex over apothem
  }

  // Farthest a grain's edge can land from its own cell center, in cells. The
  // circumradius belongs in here: a square at 400% Grain Size reaches 1.41x its
  // apothem at the corners, so without it the search stopped a cell short of the
  // corners of the largest grains and shaved them off.
  float reach = max(absPos.x, absPos.y) + sizePct * 0.5 * shapeCirc * (1.0 + absScl);
  int R = int(clamp(ceil(reach), 1.0, float(SAND_MAX_R)));

  // A grain may only travel as far as the neighbourhood we actually search,
  // otherwise an extreme Position would let grains wander out of range and
  // wink out. Clamping the offset (rather than widening the loop) keeps the tap
  // count bounded while guaranteeing no grain is ever dropped.
  float offMax = max(float(R) * px - apothem * shapeCirc * (1.0 + absScl), 0.0);
  // Even the cheapest visited cell costs a hash and, once it survives Density,
  // two sandWiggle evaluations before it can be rejected, so it pays to not
  // visit a cell at all unless its grain could possibly touch this pixel.
  //
  // sandWiggle is bounded by exactly +-1, and off is additionally clamped to
  // offMax, so this is a true per-component cap, not an estimate. Per axis
  // now that Position X and Y are separate amounts.
  vec2 maxOff = min(absPos * px, vec2(offMax));
  // Farthest a grain's edge can sit from its own DISPLACED center.
  float radOuter = max(apothem * (1.0 + absScl), 0.0) * shapeCirc + aa;
  float rad2 = radOuter * radOuter;
  float rowPitch = sandRowPitch(px, dist);

  vec2 baseCell = sandCellAt(lp, px, dist);
  vec4 acc = vec4(0.0); // premultiplied while compositing
  // R still caps the search, but the rows and columns actually walked come from
  // the reachable region above, so the span collapses to a couple of cells when
  // grains are small no matter how high Random Position's ceiling is.
  // Safe for derivatives because fwidth() is already resolved above the loop.
  for (int dy = -R; dy <= R; dy++) {
    float cidY = baseCell.y + float(dy);
    // Displacement is clamped PER COMPONENT, so the set a grain can occupy is a
    // square of half-width maxOff grown by radOuter — a rounded square, not a
    // disc. Subtracting maxOff per axis first tests against that shape directly,
    // which is markedly tighter than one circumscribing radius would be.
    float ady = max(abs(lp.y - (cidY + 0.5) * rowPitch) - maxOff.y, 0.0);
    if (ady > radOuter) continue; // whole row is out of reach: skip it entirely
    // widest x distance still reachable on this row, converted to cells
    float halfSpan = (maxOff.x + sqrt(max(rad2 - ady * ady, 0.0))) / px;
    float xoff = dist < 0.5 ? 0.0 : mod(cidY, 2.0) * 0.5;
    // cell id sitting exactly under this pixel, from center.x = (id + .5 + xoff) * px
    float cxBase = lp.x / px - 0.5 - xoff;
    // Widened by one cell on each side so float rounding at the boundary can
    // never drop a grain; bounds only have to be conservative, and any extra
    // cell is still rejected by the existing cov test.
    int lo = int(max(ceil(cxBase - halfSpan) - 1.0 - baseCell.x, -float(R)));
    int hi = int(min(floor(cxBase + halfSpan) + 1.0 - baseCell.x, float(R)));
    for (int dx = lo; dx <= hi; dx++) {
      vec2 cid = vec2(baseCell.x + float(dx), cidY);
      // Each GRAIN gets its own independent randoms: this key identifies the
      // grain (the seed shifts the whole field to a different draw) and the
      // channel number picks the property, so x-offset, y-offset, scale,
      // rotation and opacity all vary per grain and from each other.
      uint key = sandCellKey(cid, seedU);

      // DENSITY first, before anything else this cell would cost. The draw is
      // per grain and independent of its neighbours, which is what keeps a
      // thinned field looking like scattered sand rather than a pattern —
      // stratifying the removal (dropping one grain per block, say) would be
      // more even but would read as a grid of holes. It also means a sparse
      // field is genuinely cheap: at 20% four cells in five cost one hash and
      // are abandoned before a single wiggle.
      if (density < 1.0 && sandKeep(key) >= density) continue;
      // A separate, time-independent stream chooses exactly one source per cell.
      if (instancing && U_COLOR1.w > 1.0 &&
          floor(sandUnit(sandFmix(key + 7u * SAND_KC)) * U_COLOR1.w) != U_COLOR1.z) continue;

      uvec4 noiseKeys = uvec4(key);
      vec2 noiseBlend = vec2(0.0);
      if (!layerMap && noiseScale != 1.0) {
        vec2 noisePos = cid / noiseScale;
        vec2 noiseCell = floor(noisePos);
        noiseBlend = smoothstep(vec2(0.0), vec2(1.0), fract(noisePos));
        noiseKeys = uvec4(
          sandCellKey(noiseCell, seedU),
          sandCellKey(noiseCell + vec2(1.0, 0.0), seedU),
          sandCellKey(noiseCell + vec2(0.0, 1.0), seedU),
          sandCellKey(noiseCell + vec2(1.0, 1.0), seedU)
        );
      }
      vec2 center = sandCellCenter(cid, px, dist);
      float mapValue = layerMap && (anyPos || randScl != 0.0 || randRot != 0.0 || randOp != 0.0)
        ? sandMapValue(center, dims, mapAvailable, mapChannel) : 0.0;
      // Each amount GATES its own noise stream. Every one of these tests is on
      // a uniform, so the branch is coherent across the whole draw and costs
      // nothing, while a stream at amount 0 contributes nothing by definition —
      // its two Catmull-Rom octaves were being evaluated only to be multiplied
      // away. That is 20 hashes per visited cell reclaimed per unused amount,
      // and all four are unused in the effect's default state.
      // Amounts are signed, so the gates test for non-zero rather than positive.
      vec2 off = anyPos
        ? clamp(
            (layerMap ? vec2(mapValue) : vec2(sandSpatialWiggle(noiseKeys, noiseBlend, 1u, phase, noiseScale), sandSpatialWiggle(noiseKeys, noiseBlend, 2u, phase, noiseScale))) * randPos * px,
            -offMax, offMax)
        : vec2(0.0);

      // Reject on the DISPLACED center before touching the remaining three noise
      // streams. Each sandWiggle is two Catmull-Rom octaves over four lattice
      // points — 10 hashes apiece — so the five streams dominate the whole effect.
      // A pixel is typically covered by a single grain out of every cell it
      // visits, so this ordering means the overwhelming majority of cells cost
      // two wiggles instead of five. radOuter already assumes maximum scale, and
      // rotation cannot push an edge past the circumradius, so nothing that could
      // still cover the pixel is ever discarded here.
      vec2 p = lp - (center + off);
      if (dot(p, p) > rad2) continue;

      float scl = randScl != 0.0 ? max(1.0 + (layerMap ? mapValue : sandSpatialWiggle(noiseKeys, noiseBlend, 3u, phase, noiseScale)) * randScl, 0.0) : 1.0;
      if (randRot != 0.0) {
        float rot = (layerMap ? mapValue : sandSpatialWiggle(noiseKeys, noiseBlend, 4u, phase, noiseScale)) * randRot * SAND_PI / 180.0;
        float ca = cos(-rot), sa = sin(-rot);
        p = vec2(p.x * ca - p.y * sa, p.x * sa + p.y * ca);
      }

      // Coverage of this grain over this pixel. Instances are a rectangle the
      // size of the sprite — their own alpha carries the silhouette, so the
      // only edge to antialias is the box holding it.
      vec2 hs = grainHalf * scl;
      float d = instancing
        ? max(abs(p.x) - hs.x, abs(p.y) - hs.y)
        : sandShapeDist(p, shape, apothem * scl);
      float cov = 1.0 - smoothstep(-aa, aa, d);
      if (cov <= 0.0) continue;

      // The grain's own cell decides whether there is a grain here at all: this
      // is the layer Sand is applied to, so its alpha is the emission mask. In
      // Grains mode its COLOUR floods the shape as well, sampled at the
      // untransformed center so the palette doesn't swim as grains move.
      vec4 col = sandCellColor(center, dims, repeatEdge, halfContent, px, rowPitch, sharp);
      // Nothing underneath, so no grain — and, in Layer Instances mode, one
      // sprite tap saved on every empty cell. Text and cut-out footage are
      // mostly empty, so this is the common case rather than the edge case.
      if (col.a <= 0.0) continue;
      if (instancing) {
        // Grain-local px -> the sprite's own 0..1 box -> the part of the uTex1
        // raster holding it. Clamped so the bilinear tap at the very edge
        // cannot bleed in a neighbouring layer's pixels.
        vec2 uv01 = clamp(p / max(hs * 2.0, vec2(1e-6)) + 0.5, 0.0, 1.0);
        vec4 spr = texture(uTex1, (sprite.xy + uv01 * sprite.zw) / dims);
        // the instance supplies the colour, the host cell only how much of it
        col = vec4(spr.rgb, spr.a * col.a);
      }

      // opacity is only needed once the grain is known to cover this pixel.
      // Signed like the other gains: under a Layer Map a positive amount fades
      // the map's dark end (mapValue -1), a negative one its bright end.
      float opa = randOp != 0.0 ? clamp(1.0 + (layerMap ? mapValue : sandSpatialWiggle(noiseKeys, noiseBlend, 5u, phase, noiseScale)) * randOp, 0.0, 1.0) : 1.0;
      // Composite source-over. Buffers in this pipeline hold STRAIGHT alpha
      // (see unpremultiplyIf), so the accumulation runs premultiplied — rgb
      // weighted by this grain's ALPHA, not by its coverage — and converts back
      // once at the end. Weighting straight rgb by coverage instead, as this
      // did, is premultiplied output in a straight-alpha buffer: every
      // antialiased grain edge came out darkened toward black, and Random
      // Opacity dimmed a grain's colour as well as its alpha.
      float w = cov * opa * col.a * (1.0 - acc.a);
      acc.rgb += col.rgb * w;
      acc.a += w;
    }
  }
  // premultiplied accumulator -> the buffer's straight-alpha convention
  fragColor = acc.a > 1e-5 ? vec4(acc.rgb / acc.a, acc.a) : vec4(0.0);
}
`,
    o6 = `${op}
${o3}
// Three-stop spectrum: each stop's weight is a tent centred on its position
// along the smear. Color 1 sits at t=1, Color 2 at the middle and Color 3 at
// t=0, so the R/G/B defaults reproduce the original wavelength ramp exactly.
vec3 spectralColor(float t) {
  float w1 = clamp(2.0 - 4.0 * (1.0 - t), 0.0, 1.0);
  float w2 = clamp(2.0 - 4.0 * abs(t - 0.5), 0.0, 1.0);
  float w3 = clamp(2.0 - 4.0 * t, 0.0, 1.0);
  return U_COLOR1.rgb * w1 + U_COLOR2.rgb * w2 + U_PARAMS2.rgb * w3;
}
void main() {
  vec2 dims = vec2(textureSize(uTex0, 0));
  float distortion = U_PARAMS0.x;
  float mode = U_PARAMS0.y;
  float amount = U_PARAMS0.z / 100.0;
  float angle = U_PARAMS0.w;
  int samples = int(clamp(U_PARAMS1.x, 3.0, 256.0));
  float repeatEdge = U_PARAMS1.y;
  vec2 centerPx = U_PARAMS1.zw;

  // fragment in normalized LAYER CONTENT coords: (0,0)..(1,1) spans the
  // layer's content rect, (0.5,0.5) is the layer's center
  vec2 LS = max(U_M1.zw, vec2(1.0));
  vec2 luv = toLocal(gl_FragCoord.xy) / LS + 0.5;
  // Dispersion Center in the same normalized space. The param is authored in
  // layer-local px relative to the layer center, so the default {0,0} lands on
  // (0.5,0.5) — the origin this effect used before the param existed.
  vec2 ctr = 0.5 + centerPx / LS;

  // 1. lens distortion (Brown-Conrady approximation) around the LAYER center.
  // Deliberately not the Dispersion Center: this is a lens profile, symmetric
  // about the optical axis, and it stays put while the fringe origin moves.
  vec2 centered = luv - 0.5;
  float r2 = dot(centered, centered);
  vec2 duv = 0.5 + centered * (1.0 + distortion * r2);

  // 2. aberration vector per mode, in LAYER-LOCAL axes (rotates with layer)
  vec2 dir;
  if (mode < 0.5) {
    dir = duv - ctr;                                   // Zoom (center out)
  } else if (mode < 1.5) {
    float rad = radians(angle);
    dir = vec2(cos(rad), sin(rad));                    // Linear (directional)
  } else {
    dir = vec2(-(duv.y - ctr.y), duv.x - ctr.x);       // Radial (rotational)
  }

  // map the distorted base point and the offset direction back to buffer px
  // (both affine, so one delta covers the whole sample loop)
  vec2 baseB = fxFromLocal((duv - 0.5) * LS);
  vec2 dirB = fxFromLocal((duv - 0.5 + dir) * LS) - baseB;

  // 3. spectral integration — alpha-weighted so transparent samples don't
  // darken edges (layer buffers hold straight alpha with clear surroundings)
  vec3 acc = vec3(0.0);
  vec3 accW = vec3(0.0);
  float accA = 0.0;
  float fSamples = float(samples);
  // "Repeat Edge Pixels": clamp sample points to the LAYER's own content
  // rect (in layer-local px, center-relative) so edge fringes stay solid
  // instead of fading through transparency — but ONLY for fragments inside
  // the layer's rect. Fragments outside stay untouched so the layer's
  // visible edges never smear outward into the comp.
  vec2 halfContent = LS * 0.5 - 0.5;
  if (repeatEdge > 0.5) {
    vec2 flp = toLocal(gl_FragCoord.xy);
    if (flp.x < -halfContent.x || flp.x > halfContent.x || flp.y < -halfContent.y || flp.y > halfContent.y) {
      fragColor = texture(uTex0, gl_FragCoord.xy / dims);
      return;
    }
  }
  for (int i = 0; i < 256; i++) {
    if (i >= samples) break;
    float t = float(i) / max(fSamples - 1.0, 1.0);
    float off = (t - 0.5) * amount;
    vec4 c;
    if (repeatEdge > 0.5) {
      // clamp in LOCAL content space, then map to the buffer
      vec2 lp = clamp((duv - 0.5 + dir * off) * LS, -halfContent, halfContent);
      c = texture(uTex0, fxFromLocal(lp) / dims);
    } else {
      vec2 suv = (baseB + dirB * off) / dims;
      c = texture(uTex0, suv);
      // samples pulled from beyond the buffer edge are transparent, not smeared
      if (suv.x < 0.0 || suv.x > 1.0 || suv.y < 0.0 || suv.y > 1.0) c = vec4(0.0);
    }
    vec3 w = spectralColor(t);
    acc += c.rgb * c.a * w;
    accW += w * c.a;
    accA += c.a;
  }
  vec3 rgb = vec3(
    accW.r > 1e-5 ? acc.r / accW.r : 0.0,
    accW.g > 1e-5 ? acc.g / accW.g : 0.0,
    accW.b > 1e-5 ? acc.b / accW.b : 0.0
  );
  fragColor = vec4(rgb, accA / fSamples);
}
`,
    o9 = `
vec2 cvPt(int i) {
  vec4 v = uBlock[3 + (i >> 1)];
  return (i - (i >> 1) * 2) == 0 ? v.xy : v.zw;
}
float cvSecant(int i) {
  vec2 a = cvPt(i);
  vec2 b = cvPt(i + 1);
  return (b.y - a.y) / max(b.x - a.x, 1e-4);
}
float cvSlope(int i, int count) {
#ifdef VS_CURVE
  if (U_PARAMS2.y < 2.5 && (i == 0 || i == count - 1)) {
    float d0 = cvSecant(count - 2);
    float d1 = cvSecant(0);
    return d0 * d1 <= 0.0 ? 0.0 : 2.0 * d0 * d1 / (d0 + d1);
  }
#endif
  if (i <= 0) return cvSecant(0);
  if (i >= count - 1) return cvSecant(count - 2);
  float d0 = cvSecant(i - 1);
  float d1 = cvSecant(i);
  // harmonic mean; zero at sign changes -> monotone, no overshoot
  if (d0 * d1 <= 0.0) return 0.0;
  return 2.0 * d0 * d1 / (d0 + d1);
}
float curveEval(float x, int count) {
  vec2 p0 = cvPt(0);
  vec2 pn = cvPt(count - 1);
#ifdef COLOR_HDR
  // Extend RGB by endpoint tangents, so identity curves retain signed HDR.
  // Alpha is coverage and keeps its bounded endpoint behavior.
  if (U_PARAMS2.y < 3.5) {
    if (x <= p0.x) return p0.y + (x - p0.x) * cvSlope(0, count);
    if (x >= pn.x) return pn.y + (x - pn.x) * cvSlope(count - 1, count);
  }
#endif
  if (x <= p0.x) return p0.y;
  if (x >= pn.x) return pn.y;
  for (int i = 0; i < 7; i++) {
    if (i >= count - 1) break;
    vec2 a = cvPt(i);
    vec2 b = cvPt(i + 1);
    if (x <= b.x) {
      float h = max(b.x - a.x, 1e-4);
      float t = (x - a.x) / h;
      float m0 = cvSlope(i, count);
      float m1 = cvSlope(i + 1, count);
      float t2 = t * t;
      float t3 = t2 * t;
      return (2.0 * t3 - 3.0 * t2 + 1.0) * a.y + (t3 - 2.0 * t2 + t) * h * m0
           + (-2.0 * t3 + 3.0 * t2) * b.y + (t3 - t2) * h * m1;
    }
  }
  return pn.y;
}
`,
    o8 = `${op}
${o9}
float curveRgb(float x, int count) {
#ifdef COLOR_HDR
  return curveEval(x, count);
#else
  return clamp(curveEval(x, count), 0.0, 1.0);
#endif
}
void main() {
  vec2 dims = vec2(textureSize(uTex0, 0));
  vec4 c = texture(uTex0, gl_FragCoord.xy / dims);
  int count = int(U_PARAMS2.x + 0.5);
  float channel = U_PARAMS2.y;
  float blend = clamp(U_PARAMS2.z / 100.0, 0.0, 1.0); // Blend with Original
  vec3 rgb = c.rgb;
  float a = c.a;
  if (count >= 2) {
    if (channel < 0.5) {
      rgb = vec3(
        curveRgb(rgb.r, count),
        curveRgb(rgb.g, count),
        curveRgb(rgb.b, count)
      );
    } else if (channel < 1.5) {
      rgb.r = curveRgb(rgb.r, count);
    } else if (channel < 2.5) {
      rgb.g = curveRgb(rgb.g, count);
    } else if (channel < 3.5) {
      rgb.b = curveRgb(rgb.b, count);
    } else {
      a = clamp(curveEval(a, count), 0.0, 1.0);
    }
  }
  // per-pass mix back toward the pass input; every pass in the Curves chain
  // gets the same factor, so 100% reproduces the original exactly
  fragColor = mix(vec4(rgb, a), c, blend);
}
`,
    o7 = `${op}
${nL}
void main() {
  vec2 dims = vec2(textureSize(uTex0, 0));
  vec4 c = texture(uTex0, gl_FragCoord.xy / dims);
  float amount = U_PARAMS0.x / 100.0;
  float softness = max(U_PARAMS0.y / 100.0, 0.01);
  // normalized distance from the LAYER's content center: 0 at center,
  // 1 at the content rect's corners (same scaling the comp version used)
  vec2 LS = max(U_M1.zw, vec2(1.0));
  vec2 luv = toLocal(gl_FragCoord.xy) / LS;
  float d = length(luv) * 1.4142;
  float v = 1.0 - smoothstep(1.0 - softness, 1.0, d) * amount;
  fragColor = vec4(c.rgb * v, c.a);
}
`,
    le = "linear-gradient(90deg, #000, #fff)",
    lt = "linear-gradient(90deg, #000, #f00)",
    lr = "linear-gradient(90deg, #000, #0f0)",
    la = "linear-gradient(90deg, #000, #00f)",
    li = "linear-gradient(90deg, #1a1a1a, #ededed)",
    ln = `${op}
void main() {
  vec2 dims = vec2(textureSize(uTex0, 0));
  vec4 c = texture(uTex0, gl_FragCoord.xy / dims);
  float inB = U_PARAMS0.x;
  float inW = max(U_PARAMS0.y, inB + 0.001);
  float gamma = max(U_PARAMS0.z, 0.01);
  float outB = U_PARAMS0.w;
  float outW = U_PARAMS1.x;
#ifdef COLOR_HDR
  vec3 rgb = (c.rgb - vec3(inB)) / (inW - inB);
  if (gamma != 1.0) {
    // Signed gamma retains negative scene values; cap only float overflow.
    vec3 exponent = log2(max(abs(rgb), vec3(1e-38))) / gamma;
    rgb = sign(rgb) * exp2(clamp(exponent, vec3(-126.0), vec3(120.0)));
  }
#else
  vec3 rgb = clamp((c.rgb - vec3(inB)) / (inW - inB), vec3(0.0), vec3(1.0));
  rgb = pow(rgb, vec3(1.0 / gamma));
#endif
  rgb = mix(vec3(outB), vec3(outW), rgb);
  fragColor = vec4(rgb, c.a);
}
`,
    lo = `${op}
${nL}
${oz}
float wvHash(float x) {
  return fract(sin(x * 127.1) * 43758.5453123);
}
// one waveform sample, t in cycles; returns -1..1
float waveShape(float t, float type) {
  float ft = fract(t);
  if (type < 0.5) return sin(t * 6.2831853);                    // Sine
  if (type < 1.5) return ft < 0.5 ? 1.0 : -1.0;                 // Square
  if (type < 2.5) return 1.0 - 4.0 * abs(ft - 0.5);             // Triangle
  if (type < 3.5) return 2.0 * ft - 1.0;                        // Sawtooth
  if (type < 4.5) {                                             // Circle
    float s = sqrt(max(0.0, 1.0 - (2.0 * ft - 1.0) * (2.0 * ft - 1.0)));
    return mod(floor(t), 2.0) < 0.5 ? s : -s;
  }
  if (type < 5.5)                                               // Semicircle
    return sqrt(max(0.0, 1.0 - (2.0 * ft - 1.0) * (2.0 * ft - 1.0))) * 2.0 - 1.0;
  if (type < 6.5) {                                             // Uneven Squares
    float cell = floor(t);
    float duty = 0.3 + 0.4 * wvHash(cell + 0.5);
    return ft < duty ? 1.0 : -1.0;
  }
  if (type < 7.5)                                               // Noise
    return wvHash(floor(t * 4.0)) * 2.0 - 1.0;
  // Smooth Noise: value noise across half-cycles
  float c = floor(t * 2.0);
  float f = fract(t * 2.0);
  float sm = f * f * (3.0 - 2.0 * f);
  return mix(wvHash(c), wvHash(c + 1.0), sm) * 2.0 - 1.0;
}
void main() {
  vec2 dims = vec2(textureSize(uTex0, 0));
  float type = U_PARAMS0.x;
  float height = U_PARAMS0.y;          // amplitude px
  float width = max(U_PARAMS0.z, 1.0); // wavelength px
  float dirDeg = U_PARAMS0.w;
  float pinning = U_PARAMS1.x; // 0 None,1 All,2 Top,3 Bottom,4 Left,5 Right,6 Horiz,7 Vert
  float phaseDeg = U_PARAMS1.y;
  vec2 half0 = U_M1.zw * 0.5;
  warpInit();
  if (abs(W_det) < 1e-9 || half0.x < 1.0 || half0.y < 1.0 || height < 0.01) {
    fragColor = texture(uTex0, gl_FragCoord.xy / dims);
    return;
  }
  vec2 p = toLocal(gl_FragCoord.xy);
  // pinning: hold the chosen edge(s) still, leaving the interior at full
  // displacement. local space is y-down, so the top edge is at -half0.y.
  float nx = clamp(p.x / half0.x, -1.0, 1.0); // -1 left .. 1 right
  float ny = clamp(p.y / half0.y, -1.0, 1.0); // -1 top .. 1 bottom
  float pin = edgePin(pinning, nx, ny);
  // direction 90 (AE default): waves travel vertically, displace horizontally
  float rad = radians(dirDeg);
  vec2 along = vec2(sin(rad), cos(rad));
  vec2 perp = vec2(-along.y, along.x);
  // Phase is the only driver — no comp time is read, so the warp holds still
  // until keyframed. It subtracts so winding phase forward marches the waves
  // along +direction, matching the old Wave Speed: 360 degrees = one cycle.
  float t = dot(p, along) / width - phaseDeg / 360.0;
  vec2 q = p + perp * waveShape(t, type) * height * pin;
  fragColor = sampleLocal(q, dims);
}
`,
    ll = `${op}
${nL}
${oz}
vec3 tdGradient(vec3 cell) {
  vec3 h = fract(sin(vec3(
    dot(cell, vec3(127.1, 311.7, 74.7)),
    dot(cell, vec3(269.5, 183.3, 246.1)),
    dot(cell, vec3(113.5, 271.9, 124.6))
  )) * 43758.5453123) * 2.0 - 1.0;
  return normalize(h + vec3(0.0001));
}
float tdNoise(vec3 p) {
  vec3 i = floor(p);
  vec3 f = fract(p);
  vec3 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  float n000 = dot(tdGradient(i + vec3(0,0,0)), f - vec3(0,0,0));
  float n100 = dot(tdGradient(i + vec3(1,0,0)), f - vec3(1,0,0));
  float n010 = dot(tdGradient(i + vec3(0,1,0)), f - vec3(0,1,0));
  float n110 = dot(tdGradient(i + vec3(1,1,0)), f - vec3(1,1,0));
  float n001 = dot(tdGradient(i + vec3(0,0,1)), f - vec3(0,0,1));
  float n101 = dot(tdGradient(i + vec3(1,0,1)), f - vec3(1,0,1));
  float n011 = dot(tdGradient(i + vec3(0,1,1)), f - vec3(0,1,1));
  float n111 = dot(tdGradient(i + vec3(1,1,1)), f - vec3(1,1,1));
  return mix(mix(mix(n000, n100, u.x), mix(n010, n110, u.x), u.y),
             mix(mix(n001, n101, u.x), mix(n011, n111, u.x), u.y), u.z);
}
float tdFbm(vec3 p, float octaves) {
  float sum = 0.0;
  float amp = 0.55;
  float norm = 0.0;
  mat3 basis = mat3(0.00, 0.80, 0.60, -0.80, 0.36, -0.48, -0.60, -0.48, 0.64);
  for (int i = 0; i < 6; i++) {
    if (float(i) >= octaves) break;
    sum += tdNoise(p) * amp;
    norm += amp;
    p = basis * p * 1.97 + vec3(13.7, 9.2, 5.4);
    amp *= 0.52;
  }
  return norm > 0.0 ? sum / norm : 0.0;
}
void main() {
  vec2 dims = vec2(textureSize(uTex0, 0));
  float amount = U_PARAMS0.x;
  float size = max(U_PARAMS0.y, 2.0);
  float complexity = clamp(U_PARAMS0.z, 1.0, 6.0);
  float evolutionDeg = U_PARAMS0.w;
  float pinning = U_PARAMS1.x; // 0 None,1 All,2 Top,3 Bottom,4 Left,5 Right,6 Horiz,7 Vert
  vec2 offset = vec2(U_PARAMS1.y, U_PARAMS1.z);
  float seed = U_PARAMS1.w;
  float aspect = max(U_PARAMS2.x, 0.05);
  vec2 half0 = U_M1.zw * 0.5;
  warpInit();
  if (abs(W_det) < 1e-9 || half0.x < 1.0 || half0.y < 1.0 || abs(amount) < 0.01) {
    fragColor = texture(uTex0, gl_FragCoord.xy / dims);
    return;
  }
  vec2 p = toLocal(gl_FragCoord.xy);
  // Aspect Ratio stretches the noise field on X only: >1 widens features into
  // horizontal streaks, <1 compresses them into vertical ones, and 1.0 is the
  // original isotropic field. Dividing X by aspect matches Add Grain.
  vec3 np = vec3((p - offset) / (size * vec2(aspect, 1.0)), evolutionDeg / 360.0);
  // Random Seed jumps to a different, decorrelated region of the noise field.
  // It offsets all three axes rather than only Z (which Evolution already
  // animates), so two seeds cannot land on the same field one Evolution cycle
  // apart. seed 0 hashes to exactly a zero offset, so the default keeps
  // existing projects rendering identically.
  np += fract(sin(vec3(seed * 12.9898, seed * 78.233, seed * 37.719)) * 43758.5453123) * 128.0;
  // pinning: hold the chosen edge(s) still, leaving the interior at full
  // displacement (local space is y-down, so the top edge is at -half0.y)
  float nx = clamp(p.x / half0.x, -1.0, 1.0); // -1 left .. 1 right
  float ny = clamp(p.y / half0.y, -1.0, 1.0); // -1 top .. 1 bottom
  float pin = edgePin(pinning, nx, ny);
  // Low-frequency domain warping makes neighboring bends flow together.
  vec2 warp = vec2(
    tdFbm(np * 0.62 + vec3(2.4, 8.1, 0.0), min(complexity, 3.0)),
    tdFbm(np * 0.62 + vec3(-6.7, 3.5, 11.3), min(complexity, 3.0))
  );
  vec3 warped = np + vec3(warp * 0.72, 0.0);
  // Two signed, decorrelated channels keep the vector field centered around
  // zero. Increasing Amount now amplifies deformation without introducing a
  // constant left/right drift across the layer.
  vec2 disp = vec2(
    tdFbm(warped + vec3(0.0, 0.0, 7.1), complexity),
    tdFbm(warped + vec3(17.8, -9.6, 21.4), complexity)
  );
  vec2 q = p - disp * amount * pin;
  fragColor = sampleLocal(q, dims);
}
`,
    ls = `${op}
uniform sampler2D uTex1; // displacement map layer (comp space)
${nL}
${nE}
${oz}
float dmChan(vec4 c, float src) {
  if (src < 0.5) return c.r;
  if (src < 1.5) return c.g;
  if (src < 2.5) return c.b;
  if (src < 3.5) return c.a;
  if (src < 4.5) return dot(c.rgb, vec3(0.299, 0.587, 0.114)); // Luminance
  return 0.5; // Off -> zero displacement
}
// displacement (in local px) sampled at a BUFFER-space position, where the map
// is aligned 1:1 with the comp frame
vec2 dmDispBuf(vec2 bufPos, vec2 dims, vec4 cfg) {
  vec2 uv = clamp(bufPos / dims, 0.0, 1.0);
  // textureLod, not texture: this is called from inside the parallax march's
  // loop, and implicit-LOD sampling is undefined under divergent control flow.
  // Comp buffers carry no mipmaps, so level 0 is exactly what texture() would
  // have picked anyway — this just makes it well-defined.
  vec4 m = textureLod(uTex1, uv, 0.0);
  // straight-alpha channel values (comp buffers are premultiplied)
  if (m.a > 1e-4) m.rgb /= m.a;
  return vec2(
    (dmChan(m, cfg.x) - 0.5) * 2.0 * cfg.y,
    (dmChan(m, cfg.z) - 0.5) * 2.0 * cfg.w
  );
}
// same, addressed in LOCAL px — fromLocal puts it back into buffer pixels
vec2 dmDisp(vec2 localPos, vec2 dims, vec4 cfg) {
  return dmDispBuf(fromLocal(localPos), dims, cfg);
}
// Object Buffer is NOT applied here. Every in-march approximation of the
// dilate (8-point ring, ray-direction taps) disagreed with a true Min/Max
// Maximum somewhere, and each disagreement showed up as glitch pixels at
// object edges. Instead the renderer pre-dilates the rasterized map with the
// ACTUAL Minimax shader (see mapDilateParam) before binding uTex1, so by the
// time this pass samples the map it is bit-identical to a map layer carrying
// a Min/Max effect — and this shader needs no knowledge of the buffer at all.
// The march below projects the pre-dilated map's displacement onto the ray:
float dmProj(vec2 localPos, vec2 dims, vec4 cfg, vec2 Dv, float invD2) {
  return dot(dmDisp(localPos, dims, cfg), Dv) * invD2;
}
// --- Zoom mode ---------------------------------------------------------------
// Transform mode moves every pixel along ONE constant vector, so a depth map
// reads as a lateral parallax slide. Zoom mode instead moves each pixel along
// its own ray from the zoom center, scaled by the map value: near pixels
// (high depth) travel outward faster than far ones, which is exactly a dolly
// zoom — push in on the foreground while the background holds its size.
// Single scalar (-1..1) from the map, addressed in LOCAL px.
float dmVal(vec2 localPos, vec2 dims, float chan) {
  vec2 uv = clamp(fromLocal(localPos) / dims, 0.0, 1.0);
  vec4 m = textureLod(uTex1, uv, 0.0);
  if (m.a > 1e-4) m.rgb /= m.a;
  return (dmChan(m, chan) - 0.5) * 2.0;
}
// A source pixel whose normalized depth is t is magnified about zc by
// (1 + t*zk), so the destination p reads it back at this position. Dividing
// (rather than multiplying) makes a POSITIVE amount magnify the near plane,
// which is the direction the control name implies.
vec2 dmZoomSrc(vec2 p, vec2 zc, float t, float zk) {
  return zc + (p - zc) / max(1.0 + t * zk, 0.05);
}
void main() {
  vec2 dims = vec2(textureSize(uTex0, 0));
  float hChan = U_PARAMS0.x;
  float maxH = U_PARAMS0.y;
  float vChan = U_PARAMS0.z;
  float maxV = U_PARAMS0.w;
  float wrapPix = U_PARAMS1.x;   // Edge Behavior: wrap (mirror) pixels around
  float stretch = U_PARAMS1.y;   // Parallax
  // Object Buffer (U_PARAMS1.w) is consumed by the RENDERER, which pre-dilates
  // the map with the real Minimax Maximum passes before this shader runs.
  float zoomMode = U_PARAMS2.x;  // 0 Transform, 1 Zoom
  float zk = U_PARAMS2.y;        // Zoom Amount as a fraction (%/100)
  vec2 zc = vec2(U_PARAMS2.z, U_PARAMS2.w); // Zoom Center, local px
  vec2 half0 = U_M1.zw * 0.5;
  warpInit();
  bool inert = zoomMode > 0.5 ? abs(zk) < 1e-4 : (abs(maxH) < 0.01 && abs(maxV) < 0.01);
  if (abs(W_det) < 1e-9 || half0.x < 1.0 || half0.y < 1.0 || inert) {
    fragColor = texture(uTex0, gl_FragCoord.xy / dims);
    return;
  }
  vec2 p = toLocal(gl_FragCoord.xy);
  vec4 cfg = vec4(hChan, maxH, vChan, maxV);
  if (zoomMode > 0.5) {
    // Zoom mode packs the depth channel into the horizontal-source slot, since
    // one map value drives both axes here.
    float dChan = hChan;
    vec2 q = dmZoomSrc(p, zc, clamp(dmVal(p, dims, dChan), -1.0, 1.0), zk);
    if (stretch > 0.5) {
      // Same parallax-occlusion walk as Transform mode, but the candidate
      // sources lie on the RAY through p and zc rather than on a fixed
      // direction: q(t) = zc + (p - zc) / (1 + t*zk). A surface sits at q(t)
      // iff its own depth s(q(t)) equals t, so march t from +1 (nearest to
      // camera) down to -1 and take the first t where s(q(t)) >= t. Nearest
      // hit wins, so foreground silhouettes occlude the background and
      // disocclusion gaps fill from the surface behind them.
      vec2 rel = p - zc;
      float relLen = length(rel);
      // Widest travel this ray can cover across the whole t sweep, in local px
      // — the zoom analogue of Transform mode's constant span.
      float travel = relLen * abs(1.0 / max(1.0 - zk, 0.05) - 1.0 / max(1.0 + zk, 0.05));
      // local -> buffer pixel scale along the ray (folds in layer transform
      // and preview resolution), so the stride always tracks the pixel grid
      vec2 dir = relLen > 1e-4 ? rel / relLen : vec2(1.0, 0.0);
      float pxPerLocal = length(fromLocal(p + dir) - fromLocal(p));
      float qm = U_PARAMS1.z > 0.0 ? U_PARAMS1.z : 1.0;
      int steps = int(clamp(ceil(travel * pxPerLocal * qm), 24.0, 4096.0));
      float strideT = 2.0 / float(steps);
      float eps = 2.0 * strideT;
      float tPrev = 1.0;
      if (dmVal(dmZoomSrc(p, zc, 1.0, zk), dims, dChan) - 1.0 >= -eps) {
        q = dmZoomSrc(p, zc, 1.0, zk); // nearest possible surface already covers p
      } else {
        for (int i = 1; i <= steps; i++) {
          float t = 1.0 - 2.0 * float(i) / float(steps);
          if (dmVal(dmZoomSrc(p, zc, t, zk), dims, dChan) - t >= -eps) {
            // bisect the hit test (not a secant: f jumps across a depth step)
            float lo = t, hi = tPrev;
            for (int k = 0; k < 8; k++) {
              float mid = 0.5 * (lo + hi);
              if (dmVal(dmZoomSrc(p, zc, mid, zk), dims, dChan) - mid >= -eps) lo = mid;
              else hi = mid;
            }
            q = dmZoomSrc(p, zc, lo, zk); // lo is on the hit side
            break;
          }
          tPrev = t;
        }
        // No crossing: the seed lookup above is the correct fallback.
      }
    }
    if (wrapPix > 0.5) {
      if (any(greaterThan(abs(p), half0))) {
        fragColor = vec4(0.0);
        return;
      }
      vec2 sz = half0 * 2.0;
      vec2 m = mod(q + half0, 2.0 * sz);
      m = mix(m, 2.0 * sz - m, step(sz, m));
      q = min(m, sz - 1e-3) - half0;
    }
    fragColor = sampleLocal(q, dims);
    return;
  }
  // Reading the map at the DESTINATION (q = p + d(p)) treats it as
  // destination-aligned. Where the map has an edge that mapping is not
  // one-to-one, so a band of source pixels gets fetched by two separate runs of
  // destination pixels and appears twice — the duplicated strip along every
  // silhouette.
  vec2 q = p + dmDisp(p, dims, cfg);
  if (stretch > 0.5) {
    // Parallax — LeiaPix-style depth-image-based rendering.
    // The scene model: a SOURCE pixel q whose map value says "displace by
    // d(q)" physically moves to q + d(q). So the inverse this pass must solve
    // for each destination p is  q + d(q) = p,  i.e.  q = p - d(q).
    // Every earlier attempt here solved q = p + d(q) — the wrong sign — which
    // hunts for sources on the WRONG SIDE of the ray. Its roots were real
    // roots of the wrong equation: nearby unrelated objects whose
    // displacement pointed toward p. That is precisely the "ghost of nearby
    // objects" artifact, and no root-selection heuristic could fix it.
    // With d always along Dv, parametrize candidate sources by their
    // NORMALIZED displacement t in [-1,1]:  q(t) = p - Dv*t.  A surface sits
    // at q(t) iff its own map value s(q(t)) equals t. March t from +1 (most
    // displaced = nearest to camera) down to -1 and take the FIRST t where
    // s(q(t)) >= t �� the standard parallax-occlusion-mapping walk. Taking the
    // first (nearest) hit is what makes it read as 3D: foreground silhouettes
    // occlude background, matching how LeiaPix layers depth.
    // In a disocclusion gap the walk simply continues to the background
    // surface behind it (that intersection always exists), so the gap fills
    // with a smooth stretch between edge and backdrop — never with content
    // from an unrelated ray direction.
    vec2 Dv = vec2(maxH, maxV);
    float span = length(Dv);
    float invD2 = 1.0 / max(dot(Dv, Dv), 1e-12);
    // fromLocal is affine, so this measures the local->buffer pixel scale
    // exactly, folding in the layer transform and preview resolution.
    float pxPerLocal = length(fromLocal(p + Dv / max(span, 1e-6)) - fromLocal(p));
    float qm = U_PARAMS1.z > 0.0 ? U_PARAMS1.z : 1.0;
    // Source pixels DO contend for one destination, exactly as suspected, and
    // "nearest wins" is the rule that settles it. The instability was never
    // the rule though — it was that a contender is only found if a march
    // sample lands ON it. A map feature narrower than the stride is caught by
    // some destination pixels and missed by their neighbours, so adjacent
    // pixels crown different winners: speckle that moves as the span changes.
    // Hence the stride must stay at or below the finest feature, and the old
    // 384 ceiling was the culprit — it bound at spans past ~190px, widening
    // the stride to 2px+, where measured speckle over a 1.5px feature was 408
    // isolated pixels (2px feature: 31). At a 1px stride both drop to 0.
    // Quality now multiplies the sample count rather than only lifting a
    // ceiling, so it genuinely supersamples the ray (stride 1/Quality px) and
    // clears sub-pixel features too: a 1px feature goes 211 -> 0 at Quality 2,
    // and 0.4px clears at Quality 4. A stride-matched prefilter was tried
    // instead and rejected: every kernel has zeros in its response, so it only
    // relocated the aliasing to a different feature width (a 2-tap fixed 1px
    // but broke 1.5px).
    // The stride always tracks the pixel grid. (An earlier version divided by
    // the buffer radius on a "dilate = prefilter" theory; a sampled dilate
    // does not widen the narrowest feature, so that only re-created speckle
    // and forced Quality up to compensate.)
    int steps = int(clamp(ceil(2.0 * span * pxPerLocal * qm), 24.0, 4096.0));
    float strideT = 2.0 / float(steps);
    // Separate, smaller effect: where a surface lies nearly PARALLEL to the
    // ray (depth gradient rising just as fast as the displacement consumes it,
    // ds/dt ~ 1) f = s(q(t)) - t goes flat near zero, so a long run of t are
    // all near-valid and float noise picks between them. A stride-sized
    // tolerance makes that run resolve to its nearest end uniformly for every
    // pixel instead of by noise. It does nothing for feature detection (that
    // is the stride's job, measured identical with and without), so it is kept
    // only for this degeneracy, at a cost of ~2px of displacement accuracy.
    float eps = 2.0 * strideT;
    float tPrev = 1.0;
    float fPrev = dmProj(p - Dv, dims, cfg, Dv, invD2) - 1.0;
    if (fPrev >= -eps) {
      q = p - Dv; // nearest possible surface already covers this pixel
    } else {
      q = p - Dv * clamp(dmProj(p, dims, cfg, Dv, invD2), -1.0, 1.0);
      for (int i = 1; i <= steps; i++) {
        float t = 1.0 - 2.0 * float(i) / float(steps);
        float f = dmProj(p - Dv * t, dims, cfg, Dv, invD2) - t;
        if (f >= -eps) {
          // Crossed into the surface between tPrev (miss) and t (hit). Refine
          // by BISECTION on the hit test, not a secant: across a hard depth
          // step f jumps discontinuously, so a linear intersection lands at a
          // fraction of the bracket that varies erratically from pixel to
          // pixel. Bisection only asks hit or miss, so the jump's size cannot
          // bias it; 8 halvings pin the surface to 1/256 of a stride.
          float lo = t, hi = tPrev;
          for (int k = 0; k < 8; k++) {
            float mid = 0.5 * (lo + hi);
            float fMid = dmProj(p - Dv * mid, dims, cfg, Dv, invD2) - mid;
            if (fMid >= -eps) lo = mid; else hi = mid;
          }
          q = p - Dv * lo; // lo is always on the hit side of the surface
          break;
        }
        tPrev = t; fPrev = f;
      }
      // No crossing at all means the whole column is farther than t = -1
      // permits; the seed above (plain lookup mirrored to the correct sign)
      // already holds the right fallback.
    }
  }
  if (wrapPix > 0.5) {
    // Destinations outside the layer's own bounding box stay empty: wrapping
    // makes every coordinate resolve to some content, which would otherwise
    // flood the effect's padding with tiled copies of the layer.
    if (any(greaterThan(abs(p), half0))) {
      fragColor = vec4(0.0);
      return;
    }
    // MIRROR the content rect rather than repeating it. A plain mod() puts the
    // opposite edge next to each border, so every wrap seam is a hard cut;
    // mirroring meets each border with its own reflection, which is continuous
    // across the seam and therefore far cleaner under displacement.
    // Triangle wave: mod over twice the rect, folded back at the midpoint.
    vec2 sz = half0 * 2.0;
    vec2 m = mod(q + half0, 2.0 * sz);
    m = mix(m, 2.0 * sz - m, step(sz, m));
    // Land just inside the far border so the bilinear tap cannot cross into
    // the transparent out-of-bounds that sampleLocal returns past the rect.
    q = min(m, sz - 1e-3) - half0;
  }
  // With wrapping off, no clamping: a displaced sample that leaves the content
  // rect reads as transparent (sampleLocal's own behavior) instead of dragging
  // the boundary texel outward, which is what smeared the edges into streaks.
  fragColor = sampleLocal(q, dims);
}
`,
    lp = `${oz}
void sourceWindowInit() {
  W_o = U_COLOR1.z > 0.5 ? U_COLOR1.xy : U_M1.xy;
  // Read the basis directly to avoid cancellation for distant layers.
  W_ax = U_M0.xy;
  W_ay = U_M0.zw;
  W_det = W_ax.x * W_ay.y - W_ay.x * W_ax.y;
}
vec4 sourceWindowPassthrough(vec2 dims) {
  if (U_COLOR1.z < 0.5) return texture(uTex0, gl_FragCoord.xy / dims);
  if (abs(W_det) < 1e-9) return vec4(0.0);
  return sampleLocal(toLocal(gl_FragCoord.xy), dims);
}
`,
    lu = `${op}
${nL}
${lp}
// wrap coordinate u into [0, s) — repeat or mirror
float rtWrap(float u, float s, bool mirror) {
  if (mirror) {
    float t = mod(u, 2.0 * s);
    if (t < 0.0) t += 2.0 * s;
    return t < s ? t : 2.0 * s - t;
  }
  float t = mod(u, s);
  return t < 0.0 ? t + s : t;
}
vec2 rtTile(vec2 v, vec2 sz, float tiling) {
  bool mx = tiling > 0.5 && tiling < 2.5;  // Mirror, Mirror Horizontal
  bool my = tiling > 0.5 && (tiling < 1.5 || tiling > 2.5); // Mirror, Mirror Vertical
  return vec2(rtWrap(v.x, sz.x, mx), rtWrap(v.y, sz.y, my));
}
void main() {
  vec2 dims = vec2(textureSize(uTex0, 0));
  float exR = max(U_PARAMS0.x, 0.0);
  float exL = max(U_PARAMS0.y, 0.0);
  float exD = max(U_PARAMS0.z, 0.0);
  float exU = max(U_PARAMS0.w, 0.0);
  float tiling = U_PARAMS1.x;    // 0 Repeat, 1 Mirror, 2 Mirror Horizontal, 3 Mirror Vertical
  float blend = clamp(U_PARAMS1.y / 100.0, 0.0, 1.0);
  vec2 half0 = U_M1.zw * 0.5;
  sourceWindowInit();
  if (abs(W_det) < 1e-9 || half0.x < 1.0 || half0.y < 1.0
      || (exR < 0.5 && exL < 0.5 && exD < 0.5 && exU < 0.5)) {
    fragColor = sourceWindowPassthrough(dims);
    return;
  }
  vec2 p = toLocal(gl_FragCoord.xy);
  // expanded rect bounds (local y-down: up = -y, down = +y)
  if (p.x < -half0.x - exL || p.x > half0.x + exR
   || p.y < -half0.y - exU || p.y > half0.y + exD) {
    fragColor = vec4(0.0);
    return;
  }
  vec2 sz = half0 * 2.0;
  vec2 v = p + half0; // content rect -> [0, sz)
  vec2 q = rtTile(v, sz, tiling) - half0;
  vec4 c = sampleLocal(q, dims);
  if (blend > 0.001 && tiling < 0.5) {
    // crossfade with a half-tile-shifted tiling near the seams — the shifted
    // copy is seamless exactly where the base tiling repeats
    vec2 f = fract(v / sz);
    vec2 edgeDist = min(f, 1.0 - f) * sz; // px to the nearest seam per axis
    float band = 0.5 * blend * min(sz.x, sz.y);
    float w = 1.0 - smoothstep(0.0, band, min(edgeDist.x, edgeDist.y));
    if (w > 0.001) {
      vec2 q2 = rtTile(v + sz * 0.5, sz, tiling) - half0;
      c = mix(c, sampleLocal(q2, dims), w * 0.5);
    }
  }
  fragColor = c;
}
`,
    lc = `${op}
${nL}
${oz}
void main() {
  vec2 dims = vec2(textureSize(uTex0, 0));
  // signed: magnitude is the FOV angle, sign picks pincushion (+) vs barrel (-)
  float signedFov = clamp(U_PARAMS0.x, -178.0, 178.0);
  float fovDeg = abs(signedFov);
  bool barrel = signedFov < 0.0;
  float orient = U_PARAMS0.y;  // 0 Horizontal, 1 Vertical, 2 Diagonal
  vec2 center = vec2(U_PARAMS0.z, U_PARAMS0.w); // layer-local px
  vec2 half0 = U_M1.zw * 0.5;
  warpInit();
  if (abs(W_det) < 1e-9 || half0.x < 1.0 || half0.y < 1.0 || fovDeg < 0.5) {
    fragColor = texture(uTex0, gl_FragCoord.xy / dims);
    return;
  }
  vec2 p = toLocal(gl_FragCoord.xy);
  // reference radius: the half-extent the FOV angle spans
  float refR = orient < 0.5 ? half0.x : orient < 1.5 ? half0.y : length(half0);
  float f = radians(fovDeg) * 0.5; // half FOV angle
  float tf = tan(f);
  vec2 d = p - center;
  float r = length(d) / refR;      // normalized radius from view center
  if (r < 1e-6) {
    fragColor = sampleLocal(p, dims);
    return;
  }
  // output pixel at radius r samples the source at radius rs:
  // positive (pincushion): rs = atan(r*tan(f))/f — edges pulled inward
  // negative (barrel):     rs = tan(r*f)/tan(f) — edges pushed outward
  float rs = barrel ? tan(clamp(r * f, 0.0, 1.55)) / tf
                    : atan(r * tf) / f;
  vec2 q = center + d * (rs / r);
  fragColor = sampleLocal(q, dims);
}
`,
    ld = `${op}
${nL}
${lp}
void main() {
  vec2 dims = vec2(textureSize(uTex0, 0));
  vec2 anchor = vec2(U_PARAMS0.x, U_PARAMS0.y);
  vec2 pos = vec2(U_PARAMS0.z, U_PARAMS0.w);
  // Scale is one X/Y pair; the link toggle is a UI affordance that keeps the
  // two fields equal while scrubbing, so the shader just reads both axes.
  float scaleW = U_PARAMS1.x * 0.01;
  float scaleH = U_PARAMS1.y * 0.01;
  float skewDeg = U_PARAMS1.z;
  float skewAxisDeg = U_PARAMS1.w;
  float rotDeg = U_PARAMS2.x;
  float opacity = clamp(U_PARAMS2.y * 0.01, 0.0, 1.0);
  vec2 half0 = U_M1.zw * 0.5;
  sourceWindowInit();
  if (abs(W_det) < 1e-9 || half0.x < 1.0 || half0.y < 1.0) {
    fragColor = sourceWindowPassthrough(dims);
    return;
  }
  // forward: translate(pos) * rotate * skew(axis) * scale * translate(-anchor)
  float cr = cos(radians(rotDeg)); float sr = sin(radians(rotDeg));
  mat2 R = mat2(cr, sr, -sr, cr);
  float ca = cos(radians(skewAxisDeg)); float sa = sin(radians(skewAxisDeg));
  mat2 A = mat2(ca, sa, -sa, ca);
  mat2 Ai = mat2(ca, -sa, sa, ca);
  float sh = tan(radians(clamp(skewDeg, -85.0, 85.0)));
  mat2 K = A * mat2(1.0, 0.0, sh, 1.0) * Ai;
  mat2 S = mat2(scaleW, 0.0, 0.0, scaleH);
  mat2 M = R * K * S;
  float det = M[0][0] * M[1][1] - M[1][0] * M[0][1];
  if (abs(det) < 1e-9 || opacity < 0.001) {
    fragColor = vec4(0.0); // invalid/degenerate: render nothing (AE-style)
    return;
  }
  mat2 Mi = mat2(M[1][1], -M[0][1], -M[1][0], M[0][0]) / det;
  vec2 p = toLocal(gl_FragCoord.xy);
  vec2 q = Mi * (p - pos) + anchor;
  // straight-alpha comp buffers: opacity scales only alpha
  vec4 c = sampleLocal(q, dims);
  fragColor = vec4(c.rgb, c.a * opacity);
}
`,
    lf = `${op}
${nL}
${lp}
void main() {
  vec2 dims = vec2(textureSize(uTex0, 0));
  float copies = clamp(U_PARAMS0.x, 1.0, 512.0);
  vec2 off = vec2(U_PARAMS0.y, U_PARAMS0.z);
  float rotStep = U_PARAMS0.w;
  float scaleStep = max(U_PARAMS1.x * 0.01, 0.01);
  float endOpacity = clamp(U_PARAMS1.y * 0.01, 0.0, 1.0);
  float originalOnTop = U_PARAMS1.z;
  vec2 anchor = vec2(U_PARAMS1.w, U_PARAMS2.x);
  sourceWindowInit();
  if (abs(W_det) < 1e-9) {
    fragColor = texture(uTex0, gl_FragCoord.xy / dims);
    return;
  }
  vec2 p = toLocal(gl_FragCoord.xy);
  vec4 acc = vec4(0.0); // premultiplied accumulate, top-to-bottom "under"
  for (float k = 0.0; k < 512.0; k++) {
    if (k >= copies || acc.a > 0.999) break;
    // iterate top copy first: stacking picks whether that's the original
    float i = originalOnTop > 0.5 ? k : copies - 1.0 - k;
    float s = pow(scaleStep, i);
    if (s < 1e-4) continue;
    float ang = radians(rotStep * i);
    float ca = cos(-ang); float sa = sin(-ang);
    vec2 d = p - anchor - off * i;
    vec2 q = mat2(ca, sa, -sa, ca) * d / s + anchor;
    vec4 c = sampleLocal(q, dims);
    float op = copies > 1.0 ? mix(1.0, endOpacity, i / (copies - 1.0)) : 1.0;
    c.a *= op;
    acc.rgb += (1.0 - acc.a) * c.rgb * c.a;
    acc.a += (1.0 - acc.a) * c.a;
  }
  fragColor = vec4(acc.a > 1e-5 ? acc.rgb / acc.a : vec3(0.0), acc.a);
}
`,
    lm = `${op}
${nL}
${lp}
void main() {
  vec2 dims = vec2(textureSize(uTex0, 0));
  float copies = clamp(U_PARAMS0.x, 1.0, 512.0);
  vec2 center = vec2(U_PARAMS0.y, U_PARAMS0.z);
  float stepDeg = U_PARAMS0.w > 0.5 ? 360.0 / copies : U_PARAMS1.x;
  float phase = U_PARAMS1.y;
  float radius = U_PARAMS1.z;
  float orient = U_PARAMS1.w;
  float scaleStep = max(U_PARAMS2.x * 0.01, 0.01);
  float endOpacity = clamp(U_PARAMS2.y * 0.01, 0.0, 1.0);
  float originalOnTop = U_PARAMS2.z;
  sourceWindowInit();
  if (abs(W_det) < 1e-9) {
    fragColor = texture(uTex0, gl_FragCoord.xy / dims);
    return;
  }
  vec2 p = toLocal(gl_FragCoord.xy);
  vec4 acc = vec4(0.0); // premultiplied accumulate, top-to-bottom "under"
  for (float k = 0.0; k < 512.0; k++) {
  if (k >= copies || acc.a > 0.999) break;
  float i = originalOnTop > 0.5 ? k : copies - 1.0 - k;
    float s = pow(scaleStep, i);
    if (s < 1e-4) continue;
    float a = radians(phase + stepDeg * i);
    float ca = cos(a); float sa = sin(a);
    vec2 q;
    if (orient > 0.5) {
      // forward: p = center + R(a) * (s*(q-center) + (radius, 0))
      vec2 d = p - center;
      vec2 un = vec2(ca * d.x + sa * d.y, -sa * d.x + ca * d.y); // R(-a)*d
      q = (un - vec2(radius, 0.0)) / s + center;
    } else {
      // forward: p = center + R(a)*(radius, 0) + s*(q-center)
      vec2 d = p - center - vec2(ca, sa) * radius;
      q = d / s + center;
    }
    vec4 c = sampleLocal(q, dims);
    float op = copies > 1.0 ? mix(1.0, endOpacity, i / (copies - 1.0)) : 1.0;
    c.a *= op;
    acc.rgb += (1.0 - acc.a) * c.rgb * c.a;
    acc.a += (1.0 - acc.a) * c.a;
  }
  fragColor = vec4(acc.a > 1e-5 ? acc.rgb / acc.a : vec3(0.0), acc.a);
}
`,
    lh = `${op}
uniform sampler2D uTex1;
${nL}
${lp}
void main() {
  vec2 dims = vec2(textureSize(uTex0, 0));
  float copies = clamp(U_PARAMS0.x, 1.0, 512.0);
  vec2 anchor = vec2(U_PARAMS0.y, U_PARAMS0.z);
  float orient = U_PARAMS0.w;
  float scaleStep = max(U_PARAMS1.x * 0.01, 0.01);
  float endOpacity = clamp(U_PARAMS1.y * 0.01, 0.0, 1.0);
  float originalOnTop = U_PARAMS1.z;
  float rotDeg = U_PARAMS1.w;
  float hasGuide = U_PARAMS2.x;
  sourceWindowInit();
  // No guide picked (or one that cannot carry copies): the layer passes
  // through untouched. Through the source-window helper, not a raw texture
  // read, because a relocated far-away source still has to land back in the
  // comp window.
  if (abs(W_det) < 1e-9 || hasGuide < 0.5) {
    fragColor = sourceWindowPassthrough(dims);
    return;
  }
  vec2 p = toLocal(gl_FragCoord.xy);
  vec4 acc = vec4(0.0); // premultiplied accumulate, top-to-bottom "under"
  for (float k = 0.0; k < 512.0; k++) {
    if (k >= copies || acc.a > 0.999) break;
    float i = originalOnTop > 0.5 ? k : copies - 1.0 - k;
    float s = pow(scaleStep, i);
    if (s < 1e-4) continue;
    vec4 pl = texelFetch(uTex1, ivec2(int(i), 0), 0);
    float ang = (orient > 0.5 ? pl.z : 0.0) + radians(rotDeg);
    // forward: p = pos + R(ang) * (s * (q - anchor))
    float ca = cos(ang); float sa = sin(ang);
    vec2 d = p - pl.xy;
    vec2 un = vec2(ca * d.x + sa * d.y, -sa * d.x + ca * d.y); // R(-ang) * d
    vec2 q = un / s + anchor;
    vec4 c = sampleLocal(q, dims);
    float op = copies > 1.0 ? mix(1.0, endOpacity, i / (copies - 1.0)) : 1.0;
    c.a *= op;
    acc.rgb += (1.0 - acc.a) * c.rgb * c.a;
    acc.a += (1.0 - acc.a) * c.a;
  }
  fragColor = vec4(acc.a > 1e-5 ? acc.rgb / acc.a : vec3(0.0), acc.a);
}
`,
    ly = `${op}
${nL}
void main() {
  vec2 dims = vec2(textureSize(uTex0, 0));
  vec4 c = texture(uTex0, gl_FragCoord.xy / dims);
  float fillType = U_PARAMS0.x; // 0 Solid, 1 Linear, 2 Radial
  float invert = U_PARAMS0.y;
  float count = U_PARAMS0.z;
  vec2 half0 = max(U_M1.zw * 0.5, vec2(1e-3));
  vec2 p = toLocal(gl_FragCoord.xy);
  // alpha: keep the source alpha; Invert flips it across the entire effect
  // buffer rather than restricting generated coverage to the layer controls.
  float a = invert > 0.5 ? 1.0 - clamp(c.a, 0.0, 1.0) : c.a;
  vec4 fillC = U_COLOR1;
  if (fillType > 0.5 && count > 1.5) {
    // normalized (0..1 in bounding box) endpoints -> layer-local px.
    // NOTE: end.y lives in U_PARAMS1.w, NOT U_SIZE.w — the renderer always
    // overwrites U_SIZE.w with the resolution scale after uniform packing.
    vec2 gStart = (U_SIZE.xy - 0.5) * half0 * 2.0;
    vec2 gEnd = (vec2(U_SIZE.z, U_PARAMS1.w) - 0.5) * half0 * 2.0;
    float t;
    if (fillType < 1.5) {
      vec2 d = gEnd - gStart;
      float len2 = dot(d, d);
      t = len2 < 1e-6 ? 0.0 : clamp(dot(p - gStart, d) / len2, 0.0, 1.0);
    } else {
      float radius = max(distance(gStart, gEnd), 1e-3);
      t = clamp(distance(p, gStart) / radius, 0.0, 1.0);
    }
    vec4 s0 = U_COLOR1; vec4 s1 = U_COLOR2; vec4 s2 = U_PARAMS2;
    float p0 = U_PARAMS1.x; float p1 = U_PARAMS1.y; float p2 = U_PARAMS1.z;
    if (count < 2.5 || t <= p1) {
      float u01 = p1 - p0 < 1e-6 ? step(p1, t) : clamp((t - p0) / (p1 - p0), 0.0, 1.0);
      fillC = mix(s0, s1, u01);
    } else {
      float u12 = p2 - p1 < 1e-6 ? step(p2, t) : clamp((t - p1) / (p2 - p1), 0.0, 1.0);
      fillC = mix(s1, s2, u12);
    }
  }
  // stop/fill alpha multiplies in so gradient fades create transparency
  fragColor = vec4(fillC.rgb, a * clamp(fillC.a, 0.0, 1.0));
}
`,
    lg = `${op}
${nL}
void main() {
  vec2 dims = vec2(textureSize(uTex0, 0));
  vec4 base = texture(uTex0, gl_FragCoord.xy / dims);
  float sizeFrom = U_PARAMS0.x; // 0 Corner Point, 1 Width Slider, 2 W&H Sliders
  float invert = U_PARAMS0.y;
  float opacity = U_PARAMS0.z;
  float mode = U_PARAMS0.w; // 0 None, 1 Normal, 2 Add, 3 Screen, 4 Multiply, 5 Overlay, 6 Lighten, 7 Darken
  vec2 anchor = U_PARAMS1.xy;
  vec2 corner = U_PARAMS1.zw;
  vec2 cell;
  if (sizeFrom < 0.5) {
    cell = abs(corner - anchor);
  } else if (sizeFrom < 1.5) {
    cell = vec2(U_PARAMS2.x);
  } else {
    cell = vec2(U_PARAMS2.x, U_PARAMS2.y);
  }
  cell = max(cell, vec2(1.0));
  float border = max(U_PARAMS2.z, 0.0);
  float feather = max(U_PARAMS2.w, 0.0);

  vec2 lp = toLocal(gl_FragCoord.xy);
  vec2 p = lp - anchor;
  // distance to the nearest grid line along each axis (lines at k*cell)
  vec2 q = mod(p, cell);
  q = min(q, cell - q);
  float d = min(q.x, q.y);
  // grid coverage: hard edge at border/2, softened by feather (min ~1px AA)
  float halfB = border * 0.5;
  float f = max(feather * 0.5, 0.5);
  float m = 1.0 - smoothstep(halfB - f, halfB + f, d);
  if (border < 1e-3) m = 0.0;
  if (invert > 0.5) m = 1.0 - m;
  // NOTE: bbox clipping is NOT done here — the renderer runs a clip-rect
  // pass after this effect (clipToContent flag) using the layer's TIGHT
  // content hull (asymmetric for polygons/stars), which the full W\xd7H rect
  // available in-shader can't express.

  vec3 gcol = U_COLOR1.rgb;
  float ga = clamp(m * opacity * U_COLOR1.a, 0.0, 1.0);
  if (mode < 0.5) {
    // None: the grid replaces the layer content (AE behavior)
    fragColor = vec4(gcol, ga);
    return;
  }
  vec3 b = base.rgb;
  vec3 blended = gcol; // Normal
  if (mode < 2.5 && mode > 1.5) blended = b + gcol;                     // Add
  else if (mode < 3.5 && mode > 2.5) blended = 1.0 - (1.0 - b) * (1.0 - gcol); // Screen
  else if (mode < 4.5 && mode > 3.5) blended = b * gcol;                // Multiply
  else if (mode < 5.5 && mode > 4.5) {                                  // Overlay
    blended = mix(2.0 * b * gcol, 1.0 - 2.0 * (1.0 - b) * (1.0 - gcol), step(0.5, b));
  } else if (mode < 6.5 && mode > 5.5) blended = max(b, gcol);          // Lighten
  else if (mode > 6.5) blended = min(b, gcol);                          // Darken
  // blend modes need a backdrop: fall back to plain grid color where the
  // layer is transparent so lines don't pick up undefined RGB
  vec3 srcC = mix(gcol, clamp(blended, 0.0, 1.0), base.a);
  // straight-alpha src-over
  float outA = ga + base.a * (1.0 - ga);
  vec3 outRGB = outA > 1e-5 ? (srcC * ga + b * base.a * (1.0 - ga)) / outA : vec3(0.0);
  fragColor = vec4(outRGB, outA);
}
`,
    lx = `${op}
${nL}
${oz}
${oM}
float lrHash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
float lrNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 s = f * f * (3.0 - 2.0 * f);
  return mix(mix(lrHash(i),               lrHash(i + vec2(1.0, 0.0)), s.x),
             mix(lrHash(i + vec2(0.0, 1.0)), lrHash(i + vec2(1.0, 1.0)), s.x), s.y);
}
void main() {
  vec2 dims = vec2(textureSize(uTex0, 0));
  vec4 orig = texture(uTex0, gl_FragCoord.xy / dims);
  float intensity = U_PARAMS0.x / 100.0;
  float radius = max(U_PARAMS0.y, 1.0);
  float soft = clamp(U_PARAMS0.z, 0.0, 100.0) / 100.0;
  float shape = U_PARAMS0.w;            // 0 Round, 1 Square
  vec2 center = vec2(U_PARAMS1.x, U_PARAMS1.y);
  float dirRad = U_PARAMS1.z;           // square orientation
  float fromSource = U_PARAMS1.w;
  float allowBright = U_PARAMS2.x;
  // -1 = None, -2 = the original unclamped Add, >= 0 = canonical blend index
  float mode = U_PARAMS2.y;
  warpInit();
  if (abs(W_det) < 1e-9 || intensity < 1e-4) {
    fragColor = orig;
    return;
  }
  vec2 p = toLocal(gl_FragCoord.xy);
  vec2 d = p - center;

  // light source color: golden-spiral average of the layer inside the radius
  vec3 srcCol = U_COLOR1.rgb;
  float srcLum = 1.0;
  {
    vec3 sum = vec3(0.0);
    float wsum = 0.0;
    for (int i = 0; i < 12; i++) {
      float t = (float(i) + 0.5) / 12.0;
      float a = float(i) * 2.39996323;
      vec2 q = center + vec2(cos(a), sin(a)) * sqrt(t) * radius;
      vec4 c = sampleLocal(q, dims);
      sum += c.rgb * c.a;
      wsum += c.a;
    }
    vec3 avg = wsum > 1e-4 ? sum / wsum : vec3(1.0);
    // rays only shine where the source actually has bright content
    srcLum = clamp(dot(avg, vec3(0.299, 0.587, 0.114)) * (wsum / 12.0) + 0.1, 0.0, 1.0);
    if (fromSource > 0.5) srcCol = avg;
  }

  // shaped distance from the center
  float dist;
  if (shape > 0.5) {
    float cs = cos(dirRad);
    float sn = sin(dirRad);
    vec2 r = vec2(cs * d.x + sn * d.y, -sn * d.x + cs * d.y);
    dist = max(abs(r.x), abs(r.y));
  } else {
    dist = length(d);
  }

  // angular beam pattern: noise sampled ON the unit circle stays continuous
  // across the atan wrap; softness = fewer, broader, smoother beams
  float ang = atan(d.y, d.x);
  vec2 circ = vec2(cos(ang), sin(ang));
  float freq = mix(14.0, 3.0, soft);
  float beam = lrNoise(circ * freq + 7.31);
  beam = pow(clamp(beam, 0.0, 1.0), mix(3.0, 1.2, soft));

  // radial falloff: hot exponential core + long 1/r^2 beam tails
  float core = exp(-dist / radius);
  float tail = radius / (dist + radius);
  float light = (core * 1.5 + beam * tail * tail) * intensity * srcLum;
  vec3 lc = srcCol * light;
  float la = clamp(light, 0.0, 1.0);

  vec3 rgb;
  float outA = clamp(orig.a + la * (1.0 - orig.a), 0.0, 1.0);
  if (mode < -1.5) {
    // legacy Add: unclamped premultiplied sum. Deliberately allowed to exceed
    // 1.0 so the Allow Brightening switch below still has headroom to clip.
    rgb = orig.rgb * orig.a + lc;
    rgb = outA > 1e-5 ? rgb / outA : vec3(0.0); // back to straight alpha
  } else if (mode < -0.5) {
    // None: the rays replace the layer
    rgb = lc;
    outA = la;
  } else {
    // every other mode: treat the rays as a coloured layer whose coverage is
    // la, sitting ON TOP of the source. Blend its colour against the pixels it
    // covers, then composite source-over in straight alpha.
    vec3 rayCol = clamp(srcCol, 0.0, 1.0);
    rayCol = mix(rayCol, blendRGB(orig.rgb, rayCol, mode), orig.a);
    rgb = outA > 1e-5 ? (rayCol * la + orig.rgb * orig.a * (1.0 - la)) / outA : vec3(0.0);
  }
  if (allowBright < 0.5) rgb = min(rgb, vec3(1.0));
  fragColor = vec4(rgb, outA);
}
`,
    lv = `${op}
${nL}
${oz}
${oM}
void main() {
  vec2 dims = vec2(textureSize(uTex0, 0));
  vec4 orig = texture(uTex0, gl_FragCoord.xy / dims);
  float dirRad = U_PARAMS0.x;
  float shape = U_PARAMS0.y;            // 0 Sharp, 1 Smooth
  float width = max(U_PARAMS0.z, 1.0);
  float sweepI = U_PARAMS0.w / 100.0;
  vec2 center = vec2(U_PARAMS1.x, U_PARAMS1.y);
  float edgeI = U_PARAMS1.z / 100.0;
  float edgeT = max(U_PARAMS1.w, 0.5);
  // -1 = the original additive light, -2 = Composite, -3 = Cutout,
  // >= 0 = canonical blend index
  float mode = U_PARAMS2.x;
  vec3 lightCol = U_COLOR1.rgb;
  warpInit();
  if (abs(W_det) < 1e-9) {
    fragColor = orig;
    return;
  }
  vec2 p = toLocal(gl_FragCoord.xy);
  // band normal: 0 deg = vertical band, positive angles tilt it
  vec2 nrm = vec2(cos(dirRad), sin(dirRad));
  float dsn = dot(p - center, nrm);
  float half_ = width * 0.5;
  float band = shape < 0.5
    ? max(1.0 - abs(dsn) / half_, 0.0)                 // Sharp: triangular
    : exp(-(dsn * dsn) / (half_ * half_ * 0.5));       // Smooth: gaussian

  // edge glow: alpha gradient magnitude at the Edge Thickness scale
  float ax0 = sampleLocal(p - vec2(edgeT, 0.0), dims).a;
  float ax1 = sampleLocal(p + vec2(edgeT, 0.0), dims).a;
  float ay0 = sampleLocal(p - vec2(0.0, edgeT), dims).a;
  float ay1 = sampleLocal(p + vec2(0.0, edgeT), dims).a;
  float edge = clamp(length(vec2(ax1 - ax0, ay1 - ay0)), 0.0, 1.0);

  float light = band * (sweepI + edge * edgeI);
  if (mode < -2.5) {
    // Cutout: only the lit band remains
    fragColor = vec4(lightCol, orig.a * clamp(light, 0.0, 1.0));
  } else if (mode < -1.5) {
    // Composite: light color mixed into the layer
    fragColor = vec4(mix(orig.rgb, lightCol, clamp(light, 0.0, 1.0)), orig.a);
  } else if (mode < -0.5) {
    // Add: light added on top of the layer's color, left unclamped so the
    // sweep can blow out highlights the way it always has
    fragColor = vec4(orig.rgb + lightCol * light, orig.a);
  } else {
    // every other mode: blend the light colour into the layer, using the
    // band's strength as the mix amount so the falloff still reads
    vec3 blended = blendRGB(orig.rgb, lightCol, mode);
    fragColor = vec4(mix(orig.rgb, blended, clamp(light, 0.0, 1.0)), orig.a);
  }
}
`,
    lb = `${op}
${nL}
// The fbm below doubles its coordinate every octave, so at small Scale, high
// Complexity or a large Evolution the sample point reaches the tens of
// thousands. A float32 mantissa is only 24 bits, so up there the gap between
// representable values grows past 1e-2: fract() quantises into visible steps,
// and ���� worse — nudging the layer by less than that gap changes nothing until
// it suddenly snaps a whole step. That is the flicker, both per-frame and while
// dragging. Wrapping to a power-of-two period keeps every value small and is
// exact in floating point (the divide, floor and subtract are all lossless for
// integers below 2^24), so it costs no accuracy and simply makes the field
// repeat every 1024 cells of whichever octave is being sampled.
const float FN_PERIOD = 1024.0;
vec3 fnWrap(vec3 p) { return p - FN_PERIOD * floor(p * (1.0 / FN_PERIOD)); }
float fnHash(vec3 p) {
  // wrap here too so the cell at 1023 and the cell at 0 agree and the repeat
  // is seamless rather than a visible seam
  p = fnWrap(p);
  p = fract(p * vec3(0.1031, 0.1030, 0.0973));
  p += dot(p, p.yxz + 33.33);
  return fract((p.x + p.y) * p.z);
}
// value noise over (x, y, evolution) with selectable interpolation
float fnNoise(vec3 p, float ntype) {
  // bound the coordinate BEFORE floor/fract so the interpolation weights keep
  // their precision; the period is an integer, so the lattice is unchanged
  p = fnWrap(p);
  vec3 i = floor(p);
  if (ntype < 0.5) return fnHash(i); // Block: no interpolation
  vec3 f = fract(p);
  vec3 s;
  if (ntype < 1.5)      s = f;                                  // Linear
  else if (ntype < 2.5) s = f * f * (3.0 - 2.0 * f);            // Soft Linear
  else                  s = f * f * f * (f * (f * 6.0 - 15.0) + 10.0); // Spline
  return mix(
    mix(mix(fnHash(i),                   fnHash(i + vec3(1,0,0)), s.x),
        mix(fnHash(i + vec3(0,1,0)),     fnHash(i + vec3(1,1,0)), s.x), s.y),
    mix(mix(fnHash(i + vec3(0,0,1)),     fnHash(i + vec3(1,0,1)), s.x),
        mix(fnHash(i + vec3(0,1,1)),     fnHash(i + vec3(1,1,1)), s.x), s.y),
    s.z);
}
float fnShape(float v, float ftype) {
  if (ftype < 0.5) return v;                    // Basic
  if (ftype < 1.5) return abs(2.0 * v - 1.0);   // Turbulent Basic
  if (ftype < 2.5) return 1.0 - abs(2.0 * v - 1.0); // Turbulent Sharp
  return v;                                      // Dynamic (shaped by warp)
}
void main() {
  vec2 dims = vec2(textureSize(uTex0, 0));
  vec4 base = texture(uTex0, gl_FragCoord.xy / dims);
  float ftype = U_PARAMS0.x;      // 0 Basic, 1 Turb Basic, 2 Turb Sharp, 3 Dynamic
  float ntype = U_PARAMS0.y;      // 0 Block, 1 Linear, 2 Soft Linear, 3 Spline
  float invert = U_PARAMS0.z;
  float contrast = U_PARAMS0.w / 100.0;
  float brightness = U_PARAMS1.x / 100.0;
  float overflow = U_PARAMS1.y;   // 0 Clip, 1 Soft Clamp, 2 Wrap Back, 3 Allow HDR
  float scalePct = max(U_PARAMS1.z, 1.0);
  float rotRad = U_PARAMS1.w;
  vec2 offset = vec2(U_PARAMS2.x, U_PARAMS2.y);
  float complexity = clamp(U_PARAMS2.z, 1.0, 8.0);
  float evolutionDeg = U_PARAMS2.w;
  float subInfluence = U_SIZE.x;  // 0..1 per-octave amplitude falloff
  float opacity = U_SIZE.y;       // 0..1
  float mode = U_SIZE.z;          // 0 Normal, 1 Add, 2 Screen, 3 Multiply, 4 Overlay, 5 Lighten, 6 Darken

  vec2 p = toLocal(gl_FragCoord.xy);
  // Transform: pan first, then rotate, then scale (100% ~ 200 px features)
  vec2 q = p - offset;
  float cs = cos(-rotRad);
  float sn = sin(-rotRad);
  q = vec2(cs * q.x - sn * q.y, sn * q.x + cs * q.y);
  float cell = scalePct * 2.0;
  vec3 np = vec3(q / cell, evolutionDeg / 360.0);

  // ---- band limiting (fixes flicker on re-render) -------------------------
  // The preview runs at a REDUCED resolution while an edit is streaming and
  // snaps back to full when it settles (the adaptive-resolution governor), so
  // one fragment covers a different amount of layer space in the two passes.
  // This fbm is point-sampled, so any octave whose cell is smaller than that
  // footprint is past Nyquist: it cannot be represented and instead returns an
  // essentially arbitrary value per pixel. Those aliased octaves are what
  // flickered — the field visibly changed between the degraded and the full
  // render, then "healed" once the full one landed.
  // fwidth() gives the footprint of this fragment in q units, and because q is
  // affine in gl_FragCoord it is exact and folds in the layer transform AND
  // the resolution scale at once. Called here in uniform control flow, before
  // the loop, since derivatives are undefined under divergent branching.
  float fp = max(length(fwidth(q)), 1e-8) / cell; // footprint in octave-0 cells

  // fbm with Sub Influence amplitude falloff
  float sum = 0.0;
  float amp = 1.0;
  float norm = 0.0;
  for (int i = 0; i < 8; i++) {
    if (float(i) >= complexity) break;
    // Octave i has cells 2^i finer, so its footprint grows by 2^i. Fade it out
    // as it crosses Nyquist (0.5 cells) and drop it entirely once a fragment
    // spans a whole cell. Weighting norm by the same factor keeps the mean
    // and contrast stable, so removing an octave softens detail without
    // shifting brightness — resolution changes the detail, never the look.
    float aa = 1.0 - smoothstep(0.5, 1.0, fp * exp2(float(i)));
    if (aa <= 0.0) break; // every finer octave is unresolvable too
    vec3 sp = np;
    if (ftype > 2.5) {
      // Dynamic: per-octave domain warp driven by the noise itself
      sp.xy += vec2(
        fnNoise(np + vec3(31.4, 47.2, 12.9), ntype),
        fnNoise(np + vec3(11.1, 89.3, 41.7), ntype)) - 0.5;
    }
    sum += fnShape(fnNoise(sp, ntype), ftype) * amp * aa;
    norm += amp * aa;
    // Wrap INSIDE the loop, not only inside fnNoise: by octave 7 the raw
    // accumulator reaches ~128x the base coordinate, and once a float32 has
    // been rounded at that magnitude the low bits are gone for good — wrapping
    // afterwards cannot recover them (that was the residual flicker). Because
    // the period is a power of two and the octave multiplier is 2
    // (2*1024 = 0 mod 1024), wrap(2*wrap(x)+c) == wrap(2x+c): identical
    // lattice, but the coordinate never leaves [0,1024) so every octave keeps
    // full mantissa precision.
    np = fnWrap(np * 2.0 + vec3(17.3, 9.1, 3.7));
    amp *= max(subInfluence, 0.0);
    if (amp < 1e-4) break;
  }
  float v = norm > 0.0 ? sum / norm : 0.5;

  // contrast / brightness, then overflow folding
  v = (v - 0.5) * contrast + 0.5 + brightness;
  if (overflow < 0.5) {
    v = clamp(v, 0.0, 1.0);                       // Clip
  } else if (overflow < 1.5) {
    v = 0.5 + 0.5 * tanh(2.0 * (v - 0.5));        // Soft Clamp
  } else if (overflow < 2.5) {
    float m = mod(v, 2.0);                        // Wrap Back (mirror)
    v = m > 1.0 ? 2.0 - m : m;
  } else {
    v = max(v, 0.0);                              // Allow HDR Results
  }
  if (invert > 0.5) v = 1.0 - v;

  // composite over the layer (grid-style): noise coverage is the full rect —
  // the renderer's clipToContent pass trims it to the layer's tight hull
  vec3 ncol = vec3(v);
  // Buffers are PREMULTIPLIED, so base.rgb is color*alpha. Every blend mode
  // below is defined on straight color, and Multiply/Overlay/Darken are very
  // sensitive to it: feeding them color*alpha makes the result track sub-pixel
  // coverage, so an antialiased edge shifts value as the layer moves. Recover
  // the true backdrop first and re-premultiply once at the end.
  vec3 b = base.a > 0.0001 ? clamp(base.rgb / base.a, 0.0, 1.0) : vec3(0.0);
  vec3 blended = ncol; // Normal
  if (mode > 0.5 && mode < 1.5)      blended = b + ncol;                       // Add
  else if (mode > 1.5 && mode < 2.5) blended = 1.0 - (1.0 - b) * (1.0 - clamp(ncol, 0.0, 1.0)); // Screen
  else if (mode > 2.5 && mode < 3.5) blended = b * ncol;                       // Multiply
  else if (mode > 3.5 && mode < 4.5) {                                         // Overlay
    blended = mix(2.0 * b * ncol, 1.0 - 2.0 * (1.0 - b) * (1.0 - clamp(ncol, 0.0, 1.0)), step(0.5, b));
  } else if (mode > 4.5 && mode < 5.5) blended = max(b, ncol);                 // Lighten
  else if (mode > 5.5)                 blended = min(b, ncol);                 // Darken
  // blend modes need a backdrop: plain noise where the layer is transparent
  vec3 srcC = mix(ncol, blended, base.a);
  float ga = clamp(opacity, 0.0, 1.0);
  float outA = ga + base.a * (1.0 - ga);
  // Composite in straight space, then premultiply by the result's own alpha —
  // that is the pipeline's convention. The old form divided by outA (emitting
  // straight color into a premultiplied chain) and weighted the backdrop by
  // base.a even though b already carried it, squaring alpha at soft edges.
  vec3 straight = outA > 1e-5 ? (srcC * ga + b * base.a * (1.0 - ga)) / outA : vec3(0.0);
  fragColor = vec4(straight * outA, outA);
}
`,
    lS = `${op}
float agHash(vec3 p) {
  p = fract(p * vec3(0.1031, 0.1030, 0.0973));
  p += dot(p, p.yxz + 33.33);
  return fract((p.x + p.y) * p.z);
}
// smooth per-channel value noise: quintic interpolation keeps the grain
// soft and blobby (no per-pixel hash speckle). chan offsets the hash
// domain so R/G/B decorrelate.
float agSmooth(vec3 p, vec3 off) {
  vec3 i = floor(p);
  vec3 f = fract(p);
  vec3 s = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  return mix(
    mix(mix(agHash(i + off),               agHash(i + off + vec3(1,0,0)), s.x),
        mix(agHash(i + off + vec3(0,1,0)), agHash(i + off + vec3(1,1,0)), s.x), s.y),
    mix(mix(agHash(i + off + vec3(0,0,1)), agHash(i + off + vec3(1,0,1)), s.x),
        mix(agHash(i + off + vec3(0,1,1)), agHash(i + off + vec3(1,1,1)), s.x), s.y),
    s.z);
}
float agNoise(vec3 p, float chan, float softness) {
  vec3 off = vec3(chan * 61.7);
  float center = agSmooth(p, off);
  float s = clamp(softness, 0.0, 1.0);
  if (s <= 0.001) return center;

  // Blur the SAME fine-grain field with a compact 3x3 Gaussian kernel.
  //
  // The old implementation cross-faded to unrelated noise at half frequency.
  // That did not soften the existing grain — it introduced a second field of
  // large blobs, so increasing Softness visibly changed the grain size and
  // produced swimming/cloudy patches. These taps stay in the original domain:
  // Size remains the sole control over grain scale, while Softness only rounds
  // off the hard local variation of that grain.
  float radius = mix(0.08, 0.42, s);
  vec3 dx = vec3(radius, 0.0, 0.0);
  vec3 dy = vec3(0.0, radius, 0.0);
  float axial =
      agSmooth(p - dx, off) + agSmooth(p + dx, off) +
      agSmooth(p - dy, off) + agSmooth(p + dy, off);
  float diagonal =
      agSmooth(p - dx - dy, off) + agSmooth(p + dx - dy, off) +
      agSmooth(p - dx + dy, off) + agSmooth(p + dx + dy, off);
  float blurred = (center * 4.0 + axial * 2.0 + diagonal) / 16.0;

  // A spatial blur naturally lowers variance. Restore a small amount of the
  // lost deviation around the field mean so Softness does not masquerade as an
  // intensity control; the compensation is intentionally conservative to keep
  // the result fine and film-like rather than crunchy.
  float softened = 0.5 + (blurred - 0.5) * mix(1.0, 1.18, s);
  return mix(center, softened, s);
}
void main() {
  vec2 dims = vec2(textureSize(uTex0, 0));
  vec4 c = texture(uTex0, gl_FragCoord.xy / dims);
  float intensity = U_PARAMS0.x;
  float size = max(U_PARAMS0.y, 0.05);
  float softness = U_PARAMS0.z;
  float aspect = max(U_PARAMS0.w, 0.05);
  float mono = U_PARAMS1.x;
  float saturation = U_PARAMS1.y;
  float tintAmount = U_PARAMS1.z;
  float animSpeed = U_PARAMS1.w;
  float animSmooth = U_PARAMS2.x;
  float seed = U_PARAMS2.y;
  vec3 tint = U_COLOR1.rgb;
  float time = U_COLOR2.x;

  // grain frame counter: ~24 grain re-rolls per second at speed 1
  float frame = time * animSpeed * 24.0;
  float z = animSmooth > 0.5 ? frame : floor(frame);

  // comp-pixel coords so grain size is stable across render resolutions;
  // size 1.0 ~ 1.8 px grains, matching AE's soft film-grain look
  float RES = U_SIZE.w > 0.0 ? U_SIZE.w : 1.0;
  vec2 gp = (gl_FragCoord.xy / RES) / (size * 1.8 * vec2(aspect, 1.0));
  vec3 dom = vec3(gp, z + seed * 91.7);

  // three decorrelated channel noises, centered on zero
  vec3 g = vec3(
    agNoise(dom, 0.0, softness),
    agNoise(dom, 1.0, softness),
    agNoise(dom, 2.0, softness)) - 0.5;
  float luma = dot(g, vec3(0.299, 0.587, 0.114));
  if (mono > 0.5) g = vec3(luma);
  else g = mix(vec3(luma), g, saturation); // Saturation scales grain chroma
  // Tint re-weights the channel gains (white tint = neutral)
  g *= mix(vec3(1.0), tint, clamp(tintAmount, 0.0, 1.0));

  // intensity 1.0 ~ a subtle but visible grain (smooth noise has lower
  // variance than raw hash, so the gain compensates); scale on layer alpha
  vec3 rgb = c.rgb + g * intensity * 0.5 * c.a;
  fragColor = vec4(clamp(rgb, vec3(0.0), vec3(1.0)), c.a);
}
`,
    lP = `${op}
float nhHash(vec3 p) {
  p = fract(p * vec3(0.1031, 0.1030, 0.0973));
  p += dot(p, p.yxz + 33.33);
  return fract((p.x + p.y) * p.z);
}
vec3 rgb2hsl(vec3 c) {
  float mx = max(max(c.r, c.g), c.b);
  float mn = min(min(c.r, c.g), c.b);
  float l = (mx + mn) * 0.5;
  if (mx == mn) return vec3(0.0, 0.0, l);
  float d = mx - mn;
  float s = l > 0.5 ? d / (2.0 - mx - mn) : d / (mx + mn);
  float h;
  if (mx == c.r)      h = (c.g - c.b) / d + (c.g < c.b ? 6.0 : 0.0);
  else if (mx == c.g) h = (c.b - c.r) / d + 2.0;
  else                h = (c.r - c.g) / d + 4.0;
  return vec3(h / 6.0, s, l);
}
float hue2rgb(float p, float q, float t) {
  t = fract(t);
  if (t < 1.0 / 6.0) return p + (q - p) * 6.0 * t;
  if (t < 0.5) return q;
  if (t < 2.0 / 3.0) return p + (q - p) * (2.0 / 3.0 - t) * 6.0;
  return p;
}
vec3 hsl2rgb(vec3 hsl) {
  if (hsl.y == 0.0) return vec3(hsl.z);
  float q = hsl.z < 0.5 ? hsl.z * (1.0 + hsl.y) : hsl.z + hsl.y - hsl.z * hsl.y;
  float p = 2.0 * hsl.z - q;
  return vec3(
    hue2rgb(p, q, hsl.x + 1.0 / 3.0),
    hue2rgb(p, q, hsl.x),
    hue2rgb(p, q, hsl.x - 1.0 / 3.0));
}
void main() {
  vec2 dims = vec2(textureSize(uTex0, 0));
  vec4 c = texture(uTex0, gl_FragCoord.xy / dims);
  float ntype = U_PARAMS0.x;        // 0 Uniform, 1 Squared
  float hueAmt = U_PARAMS0.y / 100.0;
  float lightAmt = U_PARAMS0.z / 100.0;
  float satAmt = U_PARAMS0.w / 100.0;
  float phase = U_PARAMS1.x;        // radians — slides the random field

  // comp-pixel coords so the noise is resolution independent
  float RES = U_SIZE.w > 0.0 ? U_SIZE.w : 1.0;
  vec2 cp = gl_FragCoord.xy / RES;
  vec3 dom = vec3(cp, phase);

  // three decorrelated signed noises in [-0.5, 0.5]
  vec3 r = vec3(
    nhHash(dom),
    nhHash(dom + vec3(17.31, 47.7, 3.1)),
    nhHash(dom + vec3(91.7, 13.3, 7.9))) - 0.5;
  if (ntype > 0.5) r = r * abs(r) * 2.0; // Squared distribution

  vec3 hsl = rgb2hsl(clamp(c.rgb, 0.0, 1.0));
  hsl.x = fract(hsl.x + r.x * hueAmt);
  hsl.z = clamp(hsl.z + r.y * lightAmt, 0.0, 1.0);
  hsl.y = clamp(hsl.y + r.z * satAmt, 0.0, 1.0);
  vec3 rgb = hsl2rgb(hsl);
  // scale the change by alpha so transparent areas stay untouched
  fragColor = vec4(mix(c.rgb, rgb, c.a), c.a);
}
`,
    lM = `${op}
${nL}
vec2 htRot(vec2 p, float a) {
  float c = cos(a);
  float s = sin(a);
  return vec2(c * p.x - s * p.y, s * p.x + c * p.y);
}
// screened ink coverage for one channel. geom: 1 dot grid, 2 line, 3 rings
float htCover(vec2 p, float ang, float cell, float v, float geom, float dotType, float aa) {
  v = clamp(v, 0.0, 1.0);
  float d, dmax;
  if (geom > 2.5) {            // Circular: concentric rings around origin
    d = abs(fract(length(p) / cell) - 0.5);
    dmax = 0.5;
  } else if (geom > 1.5) {     // Line screen
    d = abs(fract(htRot(p, ang).y / cell) - 0.5);
    dmax = 0.5;
  } else {                     // rotated dot grid
    vec2 q = fract(htRot(p, ang) / cell) - 0.5;
    d = length(q);
    dmax = 0.7071;
  }
  if (dotType < 0.5) {
    // Cosine: smooth threshold profile — soft blobby spots
    float t = clamp(d / dmax, 0.0, 1.0);
    float thresh = 0.5 - 0.5 * cos(3.14159265 * t); // 0 at spot center -> 1 at edge
    float s = max(aa, 0.16);
    return smoothstep(thresh - s, thresh + s, v);
  }
  // Round: hard spot; dot AREA tracks ink (r ~ sqrt(v)), lines track linearly
  float r = (geom > 1.5 ? v : sqrt(v)) * dmax;
  return 1.0 - smoothstep(r - aa, r + aa, d);
}
void main() {
  vec2 dims = vec2(textureSize(uTex0, 0));
  vec4 c = texture(uTex0, gl_FragCoord.xy / dims);
  float screen = U_PARAMS0.x;      // 0 Monochrome, 1 Color, 2 Line, 3 Circular
  float dotType = U_PARAMS0.y;     // 0 Cosine, 1 Round
  float cell = max(U_PARAMS0.z, 1.0);
  float contrast = U_PARAMS0.w;    // 0..1 — hardens spot edges
  float gcr = U_PARAMS1.x;         // 0..1
  float ucr = U_PARAMS1.y;         // 0..1
  float ang = U_PARAMS1.z;         // radians
  float opacity = U_PARAMS1.w;     // 0..1
  float blend = U_PARAMS2.x;       // 0 Normal, 1 Add, 2 Screen, 3 Multiply, 4 Overlay, 5 Lighten, 6 Darken

  vec2 p = toLocal(gl_FragCoord.xy);
  // Buffers are PREMULTIPLIED. Ink coverage is driven by the source value, so
  // feeding it color*alpha would make each dot's SIZE a function of sub-pixel
  // coverage: translating the layer would pump the dots along antialiased
  // edges. Screen the STRAIGHT color and re-premultiply at the end instead.
  vec3 base = c.a > 0.0001 ? clamp(c.rgb / c.a, 0.0, 1.0) : vec3(0.0);
  // spot anti-alias width in cell units: Contrast 1 -> crisp print dots
  float aa = mix(0.30, 1.5 / cell, clamp(contrast, 0.0, 1.0));

  vec3 rgb;
  if (screen > 0.5 && screen < 1.5) {
    // Color: CMYK separation, classic angles offset by Screen Angle
    vec3 cmy = 1.0 - base;
    float k = min(min(cmy.x, cmy.y), cmy.z);
    float kInk = k * gcr;                     // Gray Component Replacement
    cmy = clamp(cmy - kInk, 0.0, 1.0);
    cmy = clamp(cmy - ucr * k, 0.0, 1.0);     // Under Color Removal
    float cc = htCover(p, ang + 0.2617994, cell, cmy.x, 1.0, dotType, aa); // C 15
    float mc = htCover(p, ang + 1.3089969, cell, cmy.y, 1.0, dotType, aa); // M 75
    float yc = htCover(p, ang,             cell, cmy.z, 1.0, dotType, aa); // Y 0
    float kc = htCover(p, ang + 0.7853982, cell, kInk,  1.0, dotType, aa); // K 45
    // ink absorption over paper white
    rgb = vec3(1.0 - cc, 1.0 - mc, 1.0 - yc) * (1.0 - kc);
  } else {
    // Monochrome / Line / Circular: single luminance screen, black ink
    float ink = 1.0 - dot(base, vec3(0.299, 0.587, 0.114));
    float geom = screen < 0.5 ? 1.0 : screen;             // mono -> dot grid
    float a2 = screen < 0.5 ? ang + 0.7853982 : ang;      // mono screens at 45
    float cov = htCover(p, a2, cell, ink, geom, dotType, aa);
    rgb = vec3(1.0 - cov);
  }

  // Blend Mode against the source, then Opacity mix
  vec3 b = base;
  vec3 blended = rgb; // Normal
  if (blend > 0.5 && blend < 1.5)      blended = b + rgb;                              // Add
  else if (blend > 1.5 && blend < 2.5) blended = 1.0 - (1.0 - b) * (1.0 - rgb);        // Screen
  else if (blend > 2.5 && blend < 3.5) blended = b * rgb;                              // Multiply
  else if (blend > 3.5 && blend < 4.5) {                                               // Overlay
    blended = mix(2.0 * b * rgb, 1.0 - 2.0 * (1.0 - b) * (1.0 - rgb), step(0.5, b));
  } else if (blend > 4.5 && blend < 5.5) blended = max(b, rgb);                        // Lighten
  else if (blend > 5.5)                  blended = min(b, rgb);                        // Darken

  // mix in STRAIGHT space against the straight source, then re-premultiply with
  // the untouched alpha so the silhouette is unchanged by the screen
  vec3 outRgb = mix(base, blended, clamp(opacity, 0.0, 1.0));
  fragColor = vec4(clamp(outRgb, 0.0, 1.0) * c.a, c.a);
}
`,
    lA = `${op}
${nL}
${nE}
// exact ordered Bayer thresholds, values in [0, 1)
float dBayer2(vec2 a) {
  ivec2 p = ivec2(mod(floor(a), 2.0));
  int idx = p.y + 2 * (p.x ^ p.y); // [[0,2],[3,1]] matrix
  return (float(idx) + 0.5) / 4.0;
}
float dBayer4(vec2 a) {
  ivec2 p = ivec2(mod(floor(a), 4.0));
  // interleave bits of x^y and y (standard recursive Bayer construction)
  int x = p.x ^ p.y, y = p.y;
  int idx = ((x & 1) << 3) | ((y & 1) << 2) | ((x & 2) << 0) | ((y & 2) >> 1);
  return (float(idx) + 0.5) / 16.0;
}
float dBayer8(vec2 a) {
  ivec2 p = ivec2(mod(floor(a), 8.0));
  int x = p.x ^ p.y, y = p.y;
  int idx = ((x & 1) << 5) | ((y & 1) << 4) | ((x & 2) << 2) | ((y & 2) << 1) | ((x & 4) >> 1) | ((y & 4) >> 2);
  return (float(idx) + 0.5) / 64.0;
}
float dHash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
void main() {
  vec2 dims = vec2(textureSize(uTex0, 0));
  vec4 orig = texture(uTex0, gl_FragCoord.xy / dims);
  float dtype = U_PARAMS0.x;     // 0 Bayer2, 1 Bayer4, 2 Bayer8, 3 IGN, 4 White Noise
  float levels = max(U_PARAMS0.y, 2.0);
  float pixSize = max(U_PARAMS0.z, 1.0);
  float mono = U_PARAMS0.w;
  float amount = U_PARAMS1.x;    // 0..1

  // PIXELATE FIRST — sample the source ONCE per block at its center so the
  // whole block resolves to a single color.
  //
  // The grid is laid out in LAYER-LOCAL px (a layerSpace pass), not screen px,
  // so the blocks and the threshold pattern translate/rotate/scale with the
  // layer instead of the image sliding underneath a fixed screen grid. Local px
  // are already resolution-independent, so no RES division is needed here —
  // only the round trip back to buffer space to sample.
  vec2 lp = toLocal(gl_FragCoord.xy);
  vec2 block = floor(lp / pixSize);
  vec2 blockCenter = fromLocal((block + 0.5) * pixSize);
  vec4 c = texture(uTex0, clamp(blockCenter / dims, vec2(0.0), vec2(1.0)));

  float t;
  if (dtype < 0.5)      t = dBayer2(block);
  else if (dtype < 1.5) t = dBayer4(block);
  else if (dtype < 2.5) t = dBayer8(block);
  else if (dtype < 3.5) t = fract(52.9829189 * fract(dot(block, vec2(0.06711056, 0.00583715)))); // Interleaved Gradient
  else                  t = dHash(block);                                                        // White Noise
  // center the threshold so the average brightness is preserved
  t -= 0.5;

  float steps = levels - 1.0;
  // buffers are premultiplied — unpremultiply so quantization thresholds
  // apply to the true color, then premultiply back with the ORIGINAL
  // per-fragment alpha (coverage/silhouette stays crisp)
  vec3 src = c.a > 0.0001 ? clamp(c.rgb / c.a, 0.0, 1.0) : vec3(0.0);
  vec3 outC;
  if (mono > 0.5) {
    float l = dot(src, vec3(0.299, 0.587, 0.114));
    outC = vec3(clamp(floor(l * steps + 0.5 + t) / steps, 0.0, 1.0));
  } else {
    outC = clamp(floor(src * steps + 0.5 + t) / steps, 0.0, 1.0);
  }
  fragColor = vec4(mix(orig.rgb, outC * orig.a, clamp(amount, 0.0, 1.0) * orig.a), orig.a);
}
`,
    lw = `
vec3 lmRgb2Hsl(vec3 c) {
  float mx = max(max(c.r, c.g), c.b);
  float mn = min(min(c.r, c.g), c.b);
  float l = (mx + mn) * 0.5;
  if (mx == mn) return vec3(0.0, 0.0, l);
  float d = mx - mn;
  float s = l > 0.5 ? d / (2.0 - mx - mn) : d / (mx + mn);
  float h;
  if (mx == c.r)      h = (c.g - c.b) / d + (c.g < c.b ? 6.0 : 0.0);
  else if (mx == c.g) h = (c.b - c.r) / d + 2.0;
  else                h = (c.r - c.g) / d + 4.0;
  return vec3(h / 6.0, s, l);
}
float lmHue2Rgb(float p, float q, float t) {
  t = fract(t);
  if (t < 1.0 / 6.0) return p + (q - p) * 6.0 * t;
  if (t < 0.5) return q;
  if (t < 2.0 / 3.0) return p + (q - p) * (2.0 / 3.0 - t) * 6.0;
  return p;
}
vec3 lmHsl2Rgb(vec3 hsl) {
  if (hsl.y <= 0.0) return vec3(hsl.z);
  float q = hsl.z < 0.5 ? hsl.z * (1.0 + hsl.y) : hsl.z + hsl.y - hsl.z * hsl.y;
  float p = 2.0 * hsl.z - q;
  return vec3(lmHue2Rgb(p, q, hsl.x + 1.0 / 3.0), lmHue2Rgb(p, q, hsl.x), lmHue2Rgb(p, q, hsl.x - 1.0 / 3.0));
}
// smooth per-band weight: triangular falloff over 60 deg around the center,
// normalized so overlapping bands share influence
float lmBandW(float hueDeg, float center) {
  float d = abs(mod(hueDeg - center + 180.0, 360.0) - 180.0);
  return max(0.0, 1.0 - d / 60.0);
}
`,
    l_ = `${op}
#define VS_CURVE
${o9}
${lw}
void main() {
  vec4 c = texture(uTex0, gl_FragCoord.xy / vec2(textureSize(uTex0, 0)));
  int count = int(U_PARAMS2.x + 0.5);
  if (count < 2) { fragColor = c; return; }
  float mode = U_PARAMS2.y;
  // Grade a bounded proxy, then restore signed HDR headroom unchanged.
  vec3 base = clamp(c.rgb, 0.0, 1.0);
  vec3 hsl = lmRgb2Hsl(base);
  float x = mode < 2.5 ? hsl.x : (mode < 3.5 ? dot(base, vec3(0.2126, 0.7152, 0.0722)) : hsl.y);
  float amount = clamp(curveEval(clamp(x, 0.0, 1.0), count), 0.0, 1.0) * 2.0 - 1.0;
  if (abs(amount) < 1e-7) { fragColor = c; return; }
  vec3 rgb;
  if (mode < 0.5) {
    hsl.x = fract(hsl.x + amount * 0.5);
    rgb = lmHsl2Rgb(hsl);
  } else if (mode < 1.5 || (mode > 2.5 && mode < 4.5)) {
    hsl.y = clamp(hsl.y * (1.0 + amount), 0.0, 1.0);
    rgb = lmHsl2Rgb(hsl);
  } else {
    // Hue is undefined on grays: hue-selected luminance must not tint or dim them.
    float weight = mode < 2.5 ? smoothstep(0.0, 0.05, hsl.y) : 1.0;
    rgb = base * (1.0 + amount * weight);
  }
#ifdef COLOR_HDR
  rgb += c.rgb - base;
#else
  rgb = clamp(rgb, 0.0, 1.0);
#endif
  fragColor = vec4(rgb, c.a);
}
`,
    lC = `${op}
float lmLuma(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
float lmMeanLuma(vec2 uv, vec2 px, float r) {
  return (lmLuma(texture(uTex0, uv + vec2( r, 0.0) * px).rgb) +
          lmLuma(texture(uTex0, uv + vec2(-r, 0.0) * px).rgb) +
          lmLuma(texture(uTex0, uv + vec2(0.0,  r) * px).rgb) +
          lmLuma(texture(uTex0, uv + vec2(0.0, -r) * px).rgb) +
          lmLuma(texture(uTex0, uv + vec2( r,  r) * 0.7071 * px).rgb) +
          lmLuma(texture(uTex0, uv + vec2(-r,  r) * 0.7071 * px).rgb) +
          lmLuma(texture(uTex0, uv + vec2( r, -r) * 0.7071 * px).rgb) +
          lmLuma(texture(uTex0, uv + vec2(-r, -r) * 0.7071 * px).rgb)) / 8.0;
}
void main() {
  vec2 dims = vec2(textureSize(uTex0, 0));
  vec2 uv = gl_FragCoord.xy / dims;
  vec4 c = texture(uTex0, uv);
  float temperature = U_PARAMS0.x;
  float tint = U_PARAMS0.y;
  float exposure = U_PARAMS0.z;     // stops
  float contrast = U_PARAMS0.w;
  float highlights = U_PARAMS1.x;
  float shadows = U_PARAMS1.y;
  float whites = U_PARAMS1.z;
  float blacks = U_PARAMS1.w;
  float texAmt = U_PARAMS2.x;
  float clarity = U_PARAMS2.y;
  float dehaze = U_PARAMS2.z;
  float vibrance = U_PARAMS2.w;
  float saturation = U_SIZE.x;
  float RES = U_SIZE.w > 0.0 ? U_SIZE.w : 1.0;

#ifdef COLOR_HDR
  vec3 rgb = c.rgb;
#else
  vec3 rgb = clamp(c.rgb, 0.0, 1.0);
#endif
  // white balance: warm raises R / lowers B, tint(+) pushes magenta
  rgb.r *= 1.0 + 0.25 * temperature + 0.10 * tint;
  rgb.g *= 1.0 - 0.20 * tint;
  rgb.b *= 1.0 - 0.25 * temperature + 0.10 * tint;
  // exposure (stops) and contrast (pivot 0.435 like Lightroom-ish)
#ifdef COLOR_HDR
  // EXR is encoded with gamma 2.2 by the rasterizer; one stop doubles light.
  rgb *= exp2(exposure / 2.2);
  if (contrast != 0.0) rgb = (rgb - 0.435) * (1.0 + contrast * 0.8) + 0.435;
#else
  rgb *= exp2(exposure);
  rgb = (rgb - 0.435) * (1.0 + contrast * 0.8) + 0.435;
#endif
  // tone regions by luma
  float l = clamp(lmLuma(rgb), 0.0, 1.0);
  float wHi = smoothstep(0.45, 1.0, l);
  float wSh = 1.0 - smoothstep(0.0, 0.55, l);
  float wWh = smoothstep(0.7, 1.0, l);
  float wBl = 1.0 - smoothstep(0.0, 0.3, l);
#ifdef COLOR_HDR
  // A gain still recovers super-whites, unlike an SDR (1-luma) lift.
  rgb *= exp2(highlights * wHi / 2.2);
#else
  rgb += highlights * 0.30 * wHi * (1.0 - l);
#endif
  rgb += shadows * 0.30 * wSh * l * 2.0;
  rgb += whites * 0.25 * wWh;
  rgb += blacks * 0.25 * wBl;
  // texture (fine) + clarity (broad, midtone-weighted) local contrast
  if (abs(texAmt) > 1e-4 || abs(clarity) > 1e-4) {
    vec2 px = 1.0 / dims;
#ifdef COLOR_HDR
    float lNow = lmLuma(c.rgb);
#else
    float lNow = lmLuma(clamp(c.rgb, 0.0, 1.0));
#endif
    float dTex = lNow - lmMeanLuma(uv, px, 1.5 * RES);
    float dClr = lNow - lmMeanLuma(uv, px, 7.0 * RES);
    float midW = 1.0 - abs(2.0 * l - 1.0);
    rgb += dTex * texAmt * 1.2;
    rgb += dClr * clarity * 0.9 * midW;
  }
  // dehaze: black-level push + gentle contrast/sat recovery
  if (abs(dehaze) > 1e-4) {
    float d = dehaze * 0.3;
#ifdef COLOR_HDR
    rgb = (rgb - max(d, 0.0)) / (1.0 - abs(d) * 0.5);
#else
    rgb = clamp((rgb - max(d, 0.0)) / (1.0 - abs(d) * 0.5), 0.0, 1.5);
#endif
    rgb = mix(vec3(lmLuma(rgb)), rgb, 1.0 + max(dehaze, 0.0) * 0.15);
  }
  // vibrance (protects already-saturated pixels) + saturation
  float lum = lmLuma(rgb);
  float satNow = clamp(max(max(rgb.r, rgb.g), rgb.b) - min(min(rgb.r, rgb.g), rgb.b), 0.0, 1.0);
#ifdef COLOR_HDR
  // Avoid mix(luma, rgb, 1): GPU lowering can cancel small channels against
  // a very bright luma even when both controls are neutral.
  rgb += (rgb - vec3(lum)) * (vibrance * (1.0 - satNow));
  rgb += (rgb - vec3(lum)) * saturation;
  fragColor = vec4(rgb, c.a);
#else
  rgb = mix(vec3(lum), rgb, 1.0 + vibrance * (1.0 - satNow));
  rgb = mix(vec3(lum), rgb, 1.0 + saturation);
  fragColor = vec4(mix(c.rgb, clamp(rgb, 0.0, 1.0), c.a), c.a);
#endif
}
`,
    lk = `${op}
${lw}
void main() {
  vec2 dims = vec2(textureSize(uTex0, 0));
  vec4 c = texture(uTex0, gl_FragCoord.xy / dims);
  float hueV[8] = float[8](U_COLOR1.x, U_COLOR1.y, U_COLOR1.z, U_COLOR1.w, U_COLOR2.x, U_COLOR2.y, U_COLOR2.z, U_COLOR2.w);
  float satV[8] = float[8](U_PARAMS0.x, U_PARAMS0.y, U_PARAMS0.z, U_PARAMS0.w, U_PARAMS1.x, U_PARAMS1.y, U_PARAMS1.z, U_PARAMS1.w);
  float centers[8] = float[8](0.0, 30.0, 60.0, 120.0, 180.0, 240.0, 285.0, 330.0);
#ifdef COLOR_HDR
  // Affine normalization gives HSL a bounded domain without discarding the
  // original highlight range or negative offset. Restore both after grading.
  float floorValue = min(0.0, min(c.r, min(c.g, c.b)));
  float range = max(1.0, max(c.r, max(c.g, c.b)) - floorValue);
  vec3 hsl = lmRgb2Hsl((c.rgb - floorValue) / range);
#else
  vec3 hsl = lmRgb2Hsl(clamp(c.rgb, 0.0, 1.0));
#endif
  float grayGuard = smoothstep(0.0, 0.12, hsl.y);
  if (grayGuard > 1e-4) {
    float hd = hsl.x * 360.0;
    float dh = 0.0;
    float ds = 0.0;
    float wsum = 0.0;
    for (int i = 0; i < 8; i++) {
      float w = lmBandW(hd, centers[i]);
      dh += w * hueV[i];
      ds += w * satV[i];
      wsum += w;
    }
    if (wsum > 1e-4) {
      dh /= wsum;
      ds /= wsum;
#ifdef COLOR_HDR
      if (dh == 0.0 && ds == 0.0) { fragColor = c; return; }
#endif
      // dh is -1..1 and one unit is a half turn, so the reachable shift is the
      // whole wheel. fract() wraps past the ends, which is what makes \xb1180
      // land on the complementary hue instead of clamping.
      hsl.x = fract(hsl.x + dh * 180.0 / 360.0 * grayGuard);
      hsl.y = clamp(hsl.y * (1.0 + ds * grayGuard), 0.0, 1.0);
      vec3 outC = lmHsl2Rgb(hsl);
#ifdef COLOR_HDR
      fragColor = vec4(outC * range + floorValue, c.a);
#else
      fragColor = vec4(mix(c.rgb, outC, c.a), c.a);
#endif
      return;
    }
  }
  fragColor = c;
}
`,
    lR = `${op}
${lw}
void main() {
  vec2 dims = vec2(textureSize(uTex0, 0));
  vec4 c = texture(uTex0, gl_FragCoord.xy / dims);
  float lumV[8] = float[8](U_PARAMS0.x, U_PARAMS0.y, U_PARAMS0.z, U_PARAMS0.w, U_PARAMS1.x, U_PARAMS1.y, U_PARAMS1.z, U_PARAMS1.w);
  float centers[8] = float[8](0.0, 30.0, 60.0, 120.0, 180.0, 240.0, 285.0, 330.0);
#ifdef COLOR_HDR
  // Affine normalization gives HSL a bounded domain without discarding the
  // original highlight range or negative offset. Restore both after grading.
  float floorValue = min(0.0, min(c.r, min(c.g, c.b)));
  float range = max(1.0, max(c.r, max(c.g, c.b)) - floorValue);
  vec3 hsl = lmRgb2Hsl((c.rgb - floorValue) / range);
#else
  vec3 hsl = lmRgb2Hsl(clamp(c.rgb, 0.0, 1.0));
#endif
  float grayGuard = smoothstep(0.0, 0.12, hsl.y);
  if (grayGuard > 1e-4) {
    float hd = hsl.x * 360.0;
    float dl = 0.0;
    float wsum = 0.0;
    for (int i = 0; i < 8; i++) {
      float w = lmBandW(hd, centers[i]);
      dl += w * lumV[i];
      wsum += w;
    }
    if (wsum > 1e-4) {
      dl = dl / wsum * grayGuard;
#ifdef COLOR_HDR
      if (dl == 0.0) { fragColor = c; return; }
#endif
      // scale toward black/white so extremes stay in gamut
      hsl.z = clamp(dl >= 0.0 ? hsl.z + (1.0 - hsl.z) * dl * 0.5 : hsl.z * (1.0 + dl * 0.6), 0.0, 1.0);
      vec3 outC = lmHsl2Rgb(hsl);
#ifdef COLOR_HDR
      fragColor = vec4(outC * range + floorValue, c.a);
#else
      fragColor = vec4(mix(c.rgb, outC, c.a), c.a);
#endif
      return;
    }
  }
  fragColor = c;
}
`,
    lI = `${op}
${lw}
vec3 lmCast(vec2 w) {
  float str = clamp(length(w), 0.0, 1.0);
  if (str < 1e-4) return vec3(0.0);
  float hue = mod(-degrees(atan(w.x, w.y)), 360.0) / 360.0;
  return (lmHsl2Rgb(vec3(hue, 1.0, 0.5)) - 0.5) * str;
}
void main() {
  vec2 dims = vec2(textureSize(uTex0, 0));
  vec4 c = texture(uTex0, gl_FragCoord.xy / dims);
  vec2 shW = vec2(U_PARAMS0.x, U_PARAMS0.y);
  float shL = U_PARAMS0.z;
  vec2 midW = vec2(U_PARAMS0.w, U_PARAMS1.x);
  float midL = U_PARAMS1.y;
  vec2 hiW = vec2(U_PARAMS1.z, U_PARAMS1.w);
  float hiL = U_PARAMS2.x;
#ifdef COLOR_HDR
  vec3 rgb = c.rgb;
#else
  vec3 rgb = clamp(c.rgb, 0.0, 1.0);
#endif
  float l = dot(rgb, vec3(0.2126, 0.7152, 0.0722));
  float mSh = 1.0 - smoothstep(0.15, 0.55, l);
  float mHi = smoothstep(0.45, 0.85, l);
  float mMid = clamp(1.0 - mSh - mHi, 0.0, 1.0);
  rgb += lmCast(shW) * 0.5 * mSh;
  rgb += lmCast(midW) * 0.5 * mMid;
  rgb += lmCast(hiW) * 0.5 * mHi;
  rgb += vec3(shL * 0.25 * mSh + midL * 0.25 * mMid + hiL * 0.25 * mHi);
#ifdef COLOR_HDR
  fragColor = vec4(rgb, c.a);
#else
  fragColor = vec4(mix(c.rgb, clamp(rgb, 0.0, 1.0), c.a), c.a);
#endif
}
`,
    lT = `${op}
void main() {
  vec2 dims = vec2(textureSize(uTex0, 0));
  vec4 c = texture(uTex0, gl_FragCoord.xy / dims);
  vec3 keyC = clamp(U_COLOR1.rgb, 0.0, 1.0);
  float screenGain = U_PARAMS0.x;    // 0.5..2 — matte contrast around the key
  float screenBalance = U_PARAMS0.y; // 0..1 — weight of the two off channels
  float clipBlack = U_PARAMS0.z;     // matte levels lo
  float clipWhite = U_PARAMS0.w;     // matte levels hi
  float spillSup = U_PARAMS1.x;      // 0..1
  float despillBias = U_PARAMS1.y;   // 0..1 — restore luma after despill

  vec3 rgb = clamp(c.rgb, 0.0, 1.0);

  // dominant screen channel from the key color (g for green, b for blue...)
  float isG = step(keyC.g, max(keyC.r, keyC.b)) < 0.5 ? 1.0 : 0.0;
  float isB = (isG < 0.5 && keyC.b >= keyC.r) ? 1.0 : 0.0;
  float isR = (isG < 0.5 && isB < 0.5) ? 1.0 : 0.0;

  // color-difference key: screen channel minus balanced max/min of others
  float scr, o1, o2, kScr, kO1, kO2;
  if (isG > 0.5)      { scr = rgb.g; o1 = rgb.r; o2 = rgb.b; kScr = keyC.g; kO1 = keyC.r; kO2 = keyC.b; }
  else if (isB > 0.5) { scr = rgb.b; o1 = rgb.r; o2 = rgb.g; kScr = keyC.b; kO1 = keyC.r; kO2 = keyC.g; }
  else                { scr = rgb.r; o1 = rgb.g; o2 = rgb.b; kScr = keyC.r; kO1 = keyC.g; kO2 = keyC.b; }
  float others = mix(min(o1, o2), max(o1, o2), screenBalance);
  float kOthers = mix(min(kO1, kO2), max(kO1, kO2), screenBalance);
  // screen presence normalized by how strong the key color itself keys
  float keyStrength = max(kScr - kOthers, 1e-3);
  float screenPresence = clamp((scr - others) / keyStrength, 0.0, 2.0) * screenGain;
  // alpha: 1 = full foreground, 0 = full screen
  float a = clamp(1.0 - screenPresence, 0.0, 1.0);
  // matte levels (clip black / clip white)
  a = clamp((a - clipBlack) / max(clipWhite - clipBlack, 1e-3), 0.0, 1.0);

  // spill suppression: clamp the screen channel toward the other channels
  vec3 despilled = rgb;
  if (spillSup > 1e-3) {
    float lim = mix(scr, others, spillSup);
    float newScr = min(scr, lim);
    float lumaLost = (scr - newScr) * (isG > 0.5 ? 0.7152 : (isB > 0.5 ? 0.0722 : 0.2126));
    if (isG > 0.5) despilled.g = newScr;
    else if (isB > 0.5) despilled.b = newScr;
    else despilled.r = newScr;
    despilled += lumaLost * despillBias; // luma restore = natural edges
  }

  // premultiplied despilled foreground + matte in alpha for the post pass
  fragColor = vec4(clamp(despilled, 0.0, 1.0) * a * c.a, a * c.a);
}
`,
    lL = `${op}
// uTex0 = matte pass output (premultiplied despilled fg, matte in alpha)
// uTex1 = original layer (for the Despilled Source view)
uniform sampler2D uTex1;
float ckMatte(vec2 uv) { return texture(uTex0, uv).a; }
void main() {
  vec2 dims = vec2(textureSize(uTex0, 0));
  vec2 uv = gl_FragCoord.xy / dims;
  float choke = U_PARAMS0.x;    // -100..100 (positive = shrink)
  float soften = U_PARAMS0.y;   // px blur radius
  float view = U_PARAMS0.z;     // 0 Final, 1 Matte, 2 Screen Matte, 3 Despill
  float RES = U_SIZE.w > 0.0 ? U_SIZE.w : 1.0;
  vec4 fg = texture(uTex0, uv);
  vec2 px = 1.0 / dims;

  float a = fg.a;
  // choke: morphological min (shrink) / max (grow) over a small kernel
  if (abs(choke) > 1e-3) {
    float r = clamp(abs(choke) / 100.0, 0.0, 1.0) * 3.0 * RES;
    float m = a;
    for (int i = 0; i < 8; i++) {
      float ang = float(i) * 0.7853982;
      float s = ckMatte(uv + vec2(cos(ang), sin(ang)) * r * px);
      m = choke > 0.0 ? min(m, s) : max(m, s);
    }
    a = m;
  }
  // soften: 9-tap disc blur of the (choked) matte
  if (soften > 1e-3) {
    float r = soften * RES;
    float sum = a;
    for (int i = 0; i < 8; i++) {
      float ang = float(i) * 0.7853982;
      float s = ckMatte(uv + vec2(cos(ang), sin(ang)) * r * px);
      // NOTE: choke isn't re-applied to neighbors (cheap approximation)
      sum += s;
    }
    a = sum / 9.0;
  }

  // un-premultiply the despilled fg, re-apply the refined matte
  vec3 rgb = fg.a > 1e-5 ? fg.rgb / fg.a : vec3(0.0);
  if (view > 2.5) {
    vec4 src = texture(uTex1, uv);
    fragColor = vec4(rgb, src.a); // Despilled Source (full alpha)
  } else if (view > 1.5) {
    fragColor = vec4(vec3(1.0 - a), 1.0); // Screen Matte (white = screen)
  } else if (view > 0.5) {
    fragColor = vec4(vec3(a), 1.0); // Matte (white = keep)
  } else {
    fragColor = vec4(rgb, a); // Final Result
  }
}
`,
    lE = `${op}
float czHue2rgb(float p, float q, float tIn) {
  float t = tIn;
  if (t < 0.0) t += 1.0;
  if (t > 1.0) t -= 1.0;
  if (t < 1.0 / 6.0) return p + (q - p) * 6.0 * t;
  if (t < 0.5) return q;
  if (t < 2.0 / 3.0) return p + (q - p) * (2.0 / 3.0 - t) * 6.0;
  return p;
}
vec3 czHsl2rgb(vec3 hsl) {
  if (hsl.y == 0.0) return vec3(hsl.z);
  float q = hsl.z < 0.5 ? hsl.z * (1.0 + hsl.y) : hsl.z + hsl.y - hsl.z * hsl.y;
  float p = 2.0 * hsl.z - q;
  return vec3(czHue2rgb(p, q, hsl.x + 1.0 / 3.0), czHue2rgb(p, q, hsl.x), czHue2rgb(p, q, hsl.x - 1.0 / 3.0));
}
void main() {
  vec2 dims = vec2(textureSize(uTex0, 0));
  vec4 c = texture(uTex0, gl_FragCoord.xy / dims);
  float hue = U_PARAMS0.x;        // 0..1 absolute hue
  float sat = U_PARAMS0.y;        // 0..1 absolute saturation
  float lightness = U_PARAMS0.z;  // -1..1 lightness offset
  float amount = U_PARAMS0.w;     // 0..1 blend with original
#ifdef COLOR_HDR
  if (amount == 0.0) { fragColor = c; return; }
  float lo = min(0.0, min(c.r, min(c.g, c.b)));
  float span = max(1.0, max(c.r, max(c.g, c.b))) - lo;
  vec3 rgb = (c.rgb - lo) / span;
#else
  // un-premultiply so edge pixels keep their true lightness
  vec3 rgb = c.a > 1e-5 ? clamp(c.rgb / c.a, 0.0, 1.0) : vec3(0.0);
#endif
  // pixel's own lightness (HSL definition), shifted by the offset
  float mx = max(rgb.r, max(rgb.g, rgb.b));
  float mn = min(rgb.r, min(rgb.g, rgb.b));
  float l = clamp((mx + mn) * 0.5 + lightness, 0.0, 1.0);
  vec3 outC = czHsl2rgb(vec3(hue, sat, l));
  outC = mix(rgb, outC, amount);
#ifdef COLOR_HDR
  fragColor = vec4(outC * span + lo, c.a);
#else
  fragColor = vec4(outC * c.a, c.a);
#endif
}
`,
    lO = `${op}
void main() {
  vec2 dims = vec2(textureSize(uTex0, 0));
  vec4 c = texture(uTex0, gl_FragCoord.xy / dims);
  float level = U_PARAMS0.x;    // 0..1
  float feather = U_PARAMS0.y;  // 0..1 softness around the level
  float channelMode = U_PARAMS0.z; // 0 = luminance, 1 = RGB per channel
  float invert = U_PARAMS0.w;
#ifdef COLOR_HDR
  // EXR working RGB is already straight; threshold intentionally yields 0..1.
  vec3 rgb = c.rgb;
#else
  // un-premultiply so transparent-edge pixels threshold correctly
  vec3 rgb = c.a > 1e-5 ? clamp(c.rgb / c.a, 0.0, 1.0) : vec3(0.0);
#endif
  float half_f = max(feather, 0.0) * 0.5;
  vec3 outC;
  if (channelMode > 0.5) {
    outC = vec3(
      smoothstep(level - half_f, level + half_f + 1e-5, rgb.r),
      smoothstep(level - half_f, level + half_f + 1e-5, rgb.g),
      smoothstep(level - half_f, level + half_f + 1e-5, rgb.b));
  } else {
    float l = dot(rgb, vec3(0.2126, 0.7152, 0.0722));
    outC = vec3(smoothstep(level - half_f, level + half_f + 1e-5, l));
  }
  if (invert > 0.5) outC = 1.0 - outC;
#ifdef COLOR_HDR
  fragColor = vec4(outC, c.a);
#else
  fragColor = vec4(outC * c.a, c.a);
#endif
}
`,
    lU = `
float trHash(vec2 p) {
  p = fract(p * vec2(127.1, 311.7));
  p += dot(p, p + 34.23);
  return fract(p.x * p.y);
}
float trNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(trHash(i), trHash(i + vec2(1, 0)), f.x),
             mix(trHash(i + vec2(0, 1)), trHash(i + vec2(1, 1)), f.x), f.y);
}
float trFbm(vec2 p) {
  return trNoise(p) * 0.5 + trNoise(p * 2.03) * 0.25 + trNoise(p * 4.09) * 0.25;
}
float trLuma(vec3 c) { return dot(c, vec3(0.299, 0.587, 0.114)); }
// luminance-wipe alpha: keep while completion is below the field value
float trWipeA(float field, float x, float s) {
  return 1.0 - smoothstep(field - s, field + s, x * (1.0 + 2.0 * s) - s);
}
`,
    lz = `
${nL}
// local content px -> buffer px (inverse of the affine toLocal)
vec2 trFromLocal(vec2 lp) {
  vec2 o = toLocal(vec2(0.0));
  vec2 ax = toLocal(vec2(1.0, 0.0)) - o;
  vec2 ay = toLocal(vec2(0.0, 1.0)) - o;
  float det = ax.x * ay.y - ax.y * ay.x;
  if (abs(det) < 1e-9) return vec2(-1e6);
  vec2 d = lp - o;
  return vec2(ay.y * d.x - ay.x * d.y, -ax.y * d.x + ax.x * d.y) / det;
}
`,
    lN = `${op}
${lU}
${lz}
void main() {
  vec2 dims = vec2(textureSize(uTex0, 0));
  vec4 c = texture(uTex0, gl_FragCoord.xy / dims);
  float x = U_PARAMS0.x;
  vec2 LS = U_M1.zw;
  vec2 block = vec2(max(U_PARAMS0.y, 1.0), max(U_PARAMS0.z, 1.0));
  float soft = U_PARAMS0.w;
  // block grid anchored to the layer's content (top-left origin in local px)
  vec2 p = toLocal(gl_FragCoord.xy) + LS * 0.5;
  float r = trHash(floor(p / block));
  float a = trWipeA(r, x, max(soft, 0.001));
  fragColor = vec4(c.rgb, c.a * a);
}
`,
    lB = `${op}
${lU}
${lz}
void main() {
  vec2 dims = vec2(textureSize(uTex0, 0));
  float x = U_PARAMS0.x;
  vec2 grid = vec2(max(U_PARAMS0.y, 1.0), max(U_PARAMS0.z, 1.0)); // cols, rows
  float axis = U_PARAMS0.w;       // 0 = flip around vertical axis (x flip)
  float randomness = U_PARAMS1.x;
  vec2 LS = U_M1.zw;
  // card grid spans the LAYER's content rect (normalized 0..1 across it)
  vec2 uv = toLocal(gl_FragCoord.xy) / LS + 0.5;
  if (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0) {
    fragColor = texture(uTex0, gl_FragCoord.xy / dims);
    return;
  }
  vec2 cell = floor(uv * grid);
  vec2 cuv = fract(uv * grid);
  // stagger: sweep left->right blended with per-card random order
  float order = mix(cell.x / grid.x, trHash(cell), randomness);
  float prog = clamp(x * 1.5 - order * 0.5, 0.0, 1.0);
  float ca = cos(prog * 1.5707963); // 90 deg flip = gone
  if (ca < 0.02) {
    fragColor = vec4(0.0);
    return;
  }
  // inverse perspective-less flip: expand the card-local coord on the flip axis
  vec2 local = cuv - 0.5;
  if (axis < 0.5) local.x /= ca; else local.y /= ca;
  if (abs(local.x) > 0.5 || abs(local.y) > 0.5) {
    fragColor = vec4(0.0);
    return;
  }
  // source point in content space -> buffer px to sample
  vec2 srcLocal = (((cell + local + 0.5) / grid) - 0.5) * LS;
  vec2 srcUv = trFromLocal(srcLocal) / dims;
  if (srcUv.x < 0.0 || srcUv.x > 1.0 || srcUv.y < 0.0 || srcUv.y > 1.0) {
    fragColor = vec4(0.0);
    return;
  }
  vec4 c = texture(uTex0, srcUv);
  c.rgb *= mix(1.0, 0.35, prog); // shade as the card turns away
  fragColor = c;
}
`,
    lF = `${op}
${lU}
void main() {
  vec2 dims = vec2(textureSize(uTex0, 0));
  vec2 uv = gl_FragCoord.xy / dims;
  float RES = U_SIZE.w > 0.0 ? U_SIZE.w : 1.0;
  float x = U_PARAMS0.x;
  float amt = U_PARAMS0.y * RES;  // displacement px
  float soft = max(U_PARAMS0.z, 0.001);
  vec2 px = 1.0 / dims;
  float l0 = trLuma(texture(uTex0, uv).rgb);
  float lx = trLuma(texture(uTex0, uv + vec2(px.x * 2.0, 0.0)).rgb);
  float ly = trLuma(texture(uTex0, uv + vec2(0.0, px.y * 2.0)).rgb);
  vec2 grad = vec2(lx - l0, ly - l0);
  vec4 c = texture(uTex0, clamp(uv + grad * amt * x * px, 0.0, 1.0));
  float a = trWipeA(trLuma(c.rgb), x, soft);
  fragColor = vec4(c.rgb, c.a * a);
}
`,
    lD = `${op}
${lU}
${lz}
void main() {
  vec2 dims = vec2(textureSize(uTex0, 0));
  vec4 c = texture(uTex0, gl_FragCoord.xy / dims);
  float x = U_PARAMS0.x;
  float size = max(U_PARAMS0.y, 2.0);
  float rotate = U_PARAMS0.z; // 1 = diamond (45 deg), 0 = square
  float soft = max(U_PARAMS0.w, 0.001);
  // tile grid anchored to the layer's content (top-left origin in local px)
  vec2 p = toLocal(gl_FragCoord.xy) + U_M1.zw * 0.5;
  if (rotate > 0.5) p = vec2(p.x + p.y, p.y - p.x) * 0.7071;
  vec2 q = p / size;
  vec2 cq = abs(fract(q) - 0.5) * 2.0; // 0 center -> 1 edge
  float stag = trHash(floor(q)) * 0.3;
  float prog = clamp((x * 1.3 - stag) / 1.0, 0.0, 1.0);
  float d = max(cq.x, cq.y); // square tile metric
  float a = smoothstep(prog - soft, prog + soft, 1.0 - d);
  fragColor = vec4(c.rgb, c.a * a);
}
`,
    lj = `${op}
${lU}
void main() {
  vec2 dims = vec2(textureSize(uTex0, 0));
  vec4 c = texture(uTex0, gl_FragCoord.xy / dims);
  float x = U_PARAMS0.x;
  float soft = max(U_PARAMS0.y, 0.001);
  float invert = U_PARAMS0.z;
  float l = trLuma(c.rgb);
  if (invert > 0.5) l = 1.0 - l;
  float a = trWipeA(l, x, soft);
  fragColor = vec4(c.rgb, c.a * a);
}
`,
    lX = `${op}
${lU}
${lz}
void main() {
  vec2 dims = vec2(textureSize(uTex0, 0));
  vec4 c = texture(uTex0, gl_FragCoord.xy / dims);
  float x = U_PARAMS0.x;
  float ang = U_PARAMS0.y;
  vec2 LS = U_M1.zw;
  vec2 center = vec2(U_PARAMS0.z, U_PARAMS0.w); // layer px (Y-down, same as toLocal)
  float toothW = max(U_PARAMS1.x, 2.0);
  float toothH = U_PARAMS1.y;
  float soft = max(U_PARAMS1.z, 0.5);
  vec2 p = toLocal(gl_FragCoord.xy) - center;
  float cs = cos(ang), sn = sin(ang);
  p = vec2(p.x * cs + p.y * sn, -p.x * sn + p.y * cs);
  // triangular zigzag edge
  float zig = (abs(fract(p.x / toothW) - 0.5) * 2.0 - 0.5) * toothH;
  float gap = x * (length(LS) * 0.6);
  float a = smoothstep(gap - soft, gap + soft, abs(p.y - zig));
  fragColor = vec4(c.rgb, c.a * a);
}
`,
    lW = `${op}
${lU}
${lz}
void main() {
  vec2 dims = vec2(textureSize(uTex0, 0));
  vec4 c = texture(uTex0, gl_FragCoord.xy / dims);
  float x = U_PARAMS0.x;
  vec2 LS = U_M1.zw;
  vec2 center = vec2(U_PARAMS0.y, U_PARAMS0.z); // layer px (Y-down, same as toLocal)
  float soft = max(U_PARAMS0.w, 0.5);
  float glowW = max(U_PARAMS1.x, 1.0);
  float intensity = U_PARAMS1.y;
  vec3 glowC = U_COLOR1.rgb;
  float d = length(toLocal(gl_FragCoord.xy) - center);
  float maxR = length(LS) * 0.75;
  float R = x * maxR;
  float a = smoothstep(R - soft, R + soft, d);
  // additive glow hugging the burn edge
  float glow = exp(-abs(d - R) / glowW) * intensity * step(0.001, x) * (1.0 - step(0.999, x));
  vec3 rgb = c.rgb + glowC * glow * a;
  fragColor = vec4(rgb, c.a * a);
}
`,
    lY = `${op}
${lU}
${lz}
void main() {
  vec2 dims = vec2(textureSize(uTex0, 0));
  vec4 c = texture(uTex0, gl_FragCoord.xy / dims);
  float x = U_PARAMS0.x;
  float ang = U_PARAMS0.y;
  float stripW = max(U_PARAMS0.z, 2.0);
  float slant = U_PARAMS0.w;   // per-strip jag offset (layer px)
  float soft = max(U_PARAMS1.x, 0.5);
  vec2 LS = U_M1.zw;
  vec2 dir = vec2(cos(ang), sin(ang));
  vec2 perp = vec2(-dir.y, dir.x);
  vec2 p = toLocal(gl_FragCoord.xy);
  float along = dot(p, dir);
  float across = dot(p, perp);
  float stag = trHash(vec2(floor(across / stripW), 7.0)) * slant;
  float span = abs(LS.x * dir.x) + abs(LS.y * dir.y); // content extent along dir
  float extent = span + slant;
  float sweep = x * (extent + soft * 2.0) - soft;
  // sweep measured from the leading edge of the CONTENT rect along dir
  float v = along + span * 0.5 + stag;
  float a = smoothstep(sweep - soft, sweep + soft, v);
  fragColor = vec4(c.rgb, c.a * a);
}
`,
    lH = `${op}
${lU}
${lz}
void main() {
  vec2 dims = vec2(textureSize(uTex0, 0));
  float x = U_PARAMS0.x;
  vec2 LS = U_M1.zw;
  vec2 center = vec2(U_PARAMS0.y, U_PARAMS0.z); // layer px (Y-down, same as toLocal)
  float soft = max(U_PARAMS0.w, 0.5);
  vec2 d = toLocal(gl_FragCoord.xy) - center;
  float r = length(d);
  float maxR = length(LS) * 0.75;
  float srcR = r - x * maxR; // pull the sample toward the center
  if (srcR <= 0.0) {
    fragColor = vec4(0.0);
    return;
  }
  vec2 srcLocal = center + (r > 1e-4 ? d / r : vec2(0.0)) * srcR;
  vec2 srcUv = trFromLocal(srcLocal) / dims;
  vec4 c = texture(uTex0, clamp(srcUv, 0.0, 1.0));
  float a = smoothstep(0.0, soft, srcR);
  fragColor = vec4(c.rgb, c.a * a);
}
`,
    lq = `${op}
${lU}
${lz}
void main() {
  vec2 dims = vec2(textureSize(uTex0, 0));
  float x = U_PARAMS0.x;
  float stretch = max(U_PARAMS0.y, 0.1);
  float ang = U_PARAMS0.z;
  vec2 center = vec2(U_PARAMS0.w, U_PARAMS1.x); // layer px (Y-down, same as toLocal)
  vec2 dir = vec2(cos(ang), sin(ang));
  vec2 perp = vec2(-dir.y, dir.x);
  vec2 p = toLocal(gl_FragCoord.xy) - center;
  float along = dot(p, dir);
  float across = dot(p, perp);
  float s = max(1.0 - x, 1e-3);
  // inverse map: position stretched by 1/s along dir (in layer space)
  float srcAlong = along * pow(s, stretch);
  vec2 srcLocal = center + dir * srcAlong + perp * across;
  vec2 srcUv = trFromLocal(srcLocal) / dims;
  if (srcUv.x < 0.0 || srcUv.x > 1.0 || srcUv.y < 0.0 || srcUv.y > 1.0) {
    fragColor = vec4(0.0);
    return;
  }
  vec4 c = texture(uTex0, srcUv);
  float a = 1.0 - smoothstep(0.75, 1.0, x); // final fade-out
  fragColor = vec4(c.rgb, c.a * a);
}
`,
    lG = `${op}
${lU}
${lz}
void main() {
  vec2 dims = vec2(textureSize(uTex0, 0));
  float x = U_PARAMS0.x;
  float ang = U_PARAMS0.y;         // twist-axis angle
  float wave = U_PARAMS0.z;        // twist unevenness along the axis
  vec2 dir = vec2(cos(ang), sin(ang));
  vec2 perp = vec2(-dir.y, dir.x);
  // twist around the LAYER's content center, in layer px
  vec2 p = toLocal(gl_FragCoord.xy);
  float along = dot(p, dir);
  float across = dot(p, perp);
  // rotation of this slice of the sheet (waves travel along the axis)
  float theta = x * 3.14159265 * (1.0 + wave * 0.5 * sin(along / 90.0));
  float ct = cos(theta);
  if (abs(ct) < 0.03) {
    fragColor = vec4(0.0);
    return;
  }
  float srcAcross = across / ct; // flat-card rotation inverse
  vec2 srcLocal = dir * along + perp * srcAcross;
  vec2 srcUv = trFromLocal(srcLocal) / dims;
  if (srcUv.x < 0.0 || srcUv.x > 1.0 || srcUv.y < 0.0 || srcUv.y > 1.0) {
    fragColor = vec4(0.0);
    return;
  }
  vec4 c = texture(uTex0, srcUv);
  // backside (ct < 0) shows mirrored and darkened
  c.rgb *= mix(0.4, 1.0, abs(ct)) * (ct < 0.0 ? 0.75 : 1.0);
  fragColor = c;
}
`,
    l$ = `${op}
${lU}
${lz}
void main() {
  vec2 dims = vec2(textureSize(uTex0, 0));
  float x = U_PARAMS0.x;
  float amt = U_PARAMS0.y;   // warp distance (layer px)
  float scale = max(U_PARAMS0.z, 4.0);
  float soft = max(U_PARAMS0.w, 0.001);
  // noise field anchored to the layer's content so it travels with the layer
  vec2 lp = toLocal(gl_FragCoord.xy);
  vec2 np = (lp + U_M1.zw * 0.5) / scale;
  vec2 warp = vec2(trFbm(np) - 0.5, trFbm(np + 31.7) - 0.5);
  vec2 srcUv = trFromLocal(lp + warp * amt * x) / dims;
  vec4 c = texture(uTex0, clamp(srcUv, 0.0, 1.0));
  float field = trFbm(np + 11.3);
  float a = trWipeA(field, x, soft);
  fragColor = vec4(c.rgb, c.a * a);
}
`,
    lJ = `${op}
${lU}
${lz}
void main() {
  vec2 dims = vec2(textureSize(uTex0, 0));
  vec4 c = texture(uTex0, gl_FragCoord.xy / dims);
  float x = U_PARAMS0.x;
  float startAng = U_PARAMS0.y;
  float blades = max(U_PARAMS0.z, 1.0);
  float wipeMode = U_PARAMS0.w;   // 0 cw, 1 ccw, 2 both
  vec2 center = vec2(U_PARAMS1.x, U_PARAMS1.y); // layer px (Y-down, same as toLocal)
  float soft = max(U_PARAMS1.z, 0.001); // feather as fraction of one blade
  vec2 p = toLocal(gl_FragCoord.xy) - center;
  // clockwise-from-12 angle (screen y is up in gl_FragCoord)
  float phi = atan(p.x, p.y) - startAng;
  // position inside this blade's angular segment, 0..1
  float t = fract(fract(phi / 6.2831853) * blades);
  if (wipeMode > 1.5) t = min(t, 1.0 - t) * 2.0;      // both directions
  else if (wipeMode > 0.5) t = 1.0 - t;               // counterclockwise
  float a = smoothstep(x - soft, x + soft, t);
  fragColor = vec4(c.rgb, c.a * a);
}
`,
    lV = `${op}
${lU}
${lz}
void main() {
  vec2 dims = vec2(textureSize(uTex0, 0));
  vec4 c = texture(uTex0, gl_FragCoord.xy / dims);
  float x = U_PARAMS0.x;
  vec2 center = vec2(U_PARAMS0.y, U_PARAMS0.z); // layer px (Y-down, same as toLocal)
  float points = max(U_PARAMS0.w, 3.0);
  float roundness = U_PARAMS1.x;   // 0 = polygon, 1 = circle
  float rotation = U_PARAMS1.y;
  float soft = max(U_PARAMS1.z, 0.5);
  vec2 p = toLocal(gl_FragCoord.xy) - center;
  float r = length(p);
  // regular N-gon distance (support function along the point angle)
  float phi = atan(p.y, p.x) - rotation;
  float seg = 6.2831853 / points;
  float polyD = r * cos(mod(phi, seg) - seg * 0.5) / cos(seg * 0.5);
  float d = mix(polyD, r, clamp(roundness, 0.0, 1.0));
  float R = x * length(U_M1.zw) * 0.75;
  float a = smoothstep(R - soft, R + soft, d);
  fragColor = vec4(c.rgb, c.a * a);
}
`,
    lZ = `${op}
${lU}
${lz}
void main() {
  vec2 dims = vec2(textureSize(uTex0, 0));
  vec4 c = texture(uTex0, gl_FragCoord.xy / dims);
  float x = U_PARAMS0.x;
  float ang = U_PARAMS0.y;
  float soft = max(U_PARAMS0.z, 0.5);
  vec2 LS = U_M1.zw;
  vec2 dir = vec2(cos(ang), sin(ang));
  // sweep spans the LAYER's content extent along dir: 25% completion hides
  // 25% of the layer, regardless of comp size or layer transform
  float extent = abs(LS.x * dir.x) + abs(LS.y * dir.y);
  float along = dot(toLocal(gl_FragCoord.xy), dir) + extent * 0.5;
  float sweep = x * (extent + soft * 2.0) - soft;
  float a = smoothstep(sweep - soft, sweep + soft, along);
  fragColor = vec4(c.rgb, c.a * a);
}
`,
    lK = `${op}
${lU}
${lz}
void main() {
  vec2 dims = vec2(textureSize(uTex0, 0));
  vec4 c = texture(uTex0, gl_FragCoord.xy / dims);
  float x = U_PARAMS0.x;
  float startAng = U_PARAMS0.y;
  float wipeMode = U_PARAMS0.z;   // 0 cw, 1 ccw, 2 both
  vec2 center = vec2(U_PARAMS0.w, U_PARAMS1.x); // layer px (Y-down, same as toLocal)
  float soft = max(U_PARAMS1.y, 0.001); // normalized feather
  vec2 p = toLocal(gl_FragCoord.xy) - center;
  // screen y is up in gl_FragCoord: negate for clockwise-from-12 semantics
  float phi = atan(p.x, p.y) - startAng;
  float t = fract(phi / 6.2831853);
  if (wipeMode > 1.5) t = min(t, 1.0 - t) * 2.0;      // both directions
  else if (wipeMode > 0.5) t = 1.0 - t;               // counterclockwise
  float a = smoothstep(x - soft, x + soft, t);
  fragColor = vec4(c.rgb, c.a * a);
}
`,
    lQ = `${op}
${lU}
${lz}
void main() {
  vec2 dims = vec2(textureSize(uTex0, 0));
  vec4 c = texture(uTex0, gl_FragCoord.xy / dims);
  float x = U_PARAMS0.x;
  float ang = U_PARAMS0.y;
  float width = max(U_PARAMS0.z, 2.0); // slat width in layer px
  float soft = max(U_PARAMS0.w, 0.5) / width; // feather as slat fraction
  vec2 dir = vec2(cos(ang), sin(ang));
  float along = dot(toLocal(gl_FragCoord.xy), dir);
  float t = fract(along / width);
  float v = abs(t - 0.5) * 2.0; // 0 at slat center -> 1 at slat edge
  float a = smoothstep(x - soft, x + soft, v);
  fragColor = vec4(c.rgb, c.a * a);
}
`,
    l0 = ["Reds", "Oranges", "Yellows", "Greens", "Aquas", "Blues", "Purples", "Magentas"],
    l1 = `${op}
uniform sampler2D uTex1; // original (pre-effect)

// full blend-mode helper set, shared with the compositor and the Lighting
// effects so all three agree on the mode numbering
${nB}

void main() {
  vec2 dims = vec2(textureSize(uTex0, 0));
  vec2 uv = gl_FragCoord.xy / dims;
  vec4 stack = texture(uTex0, uv);
  vec4 orig = texture(uTex1, uv);
  float opacity = U_PARAMS0.x;
  float mode = U_PARAMS0.y;
  float rgbOnly = U_PARAMS0.z;
  float behind = U_PARAMS0.w;

  // src is composited over dst; opacity always scales the ORIGINAL
  vec4 src = behind > 0.5 ? stack : vec4(orig.rgb, orig.a * opacity);
  vec4 dst = behind > 0.5 ? vec4(orig.rgb, orig.a * opacity) : stack;

  vec3 blended = mode > 19.5
    ? blendNonSeparable(clamp(src.rgb, 0.0, 1.0), clamp(dst.rgb, 0.0, 1.0), mode)
    : vec3(
        blendChannel(src.r, dst.r, mode),
        blendChannel(src.g, dst.g, mode),
        blendChannel(src.b, dst.b, mode)
      );
  vec3 srcRGB = mix(src.rgb, blended, dst.a);

  float outA = src.a + dst.a * (1.0 - src.a);
  vec3 outRGB = outA > 1e-5
    ? (srcRGB * src.a + dst.rgb * dst.a * (1.0 - src.a)) / outA
    : vec3(0.0);
  // RGB Only (CC Composite default): the alpha of the current stack result is
  // preserved — only the color channels receive the composite.
  float finalA = rgbOnly > 0.5 ? stack.a : outA;
  fragColor = vec4(outRGB, finalA);
}
`,
    l2 = `${op}
uniform sampler2D uTex1; // original (pre-effect)
void main() {
  vec2 dims = vec2(textureSize(uTex0, 0));
  vec2 uv = gl_FragCoord.xy / dims;
  vec4 orig = texture(uTex1, uv);
  float choke = U_PARAMS0.x;
  if (abs(choke) < 0.01) { fragColor = orig; return; }
  vec4 blurred = texture(uTex0, uv);
  float b = blurred.a;
  // gaussian CDF at +-1 sigma
  float t = choke > 0.0 ? 0.8413 : 0.1587;
  float w = max(fwidth(b), 0.02);
  float a = smoothstep(t - w, t + w, b);
  // interior keeps the original's crisp colors; grown coverage takes the
  // blur's alpha-weighted edge colors (clean extension, no dark fringes)
  vec3 rgb = mix(blurred.rgb, orig.rgb, smoothstep(0.0, 0.5, orig.a));
  fragColor = vec4(rgb, a);
}
`,
    l3 = e => "number" == typeof e ? e : 0,
    l5 = (e, t = {
      x: 0,
      y: 0
    }) => e && "object" == typeof e && "x" in e ? e : t,
    l4 = (e, t = {
      r: 0,
      g: 0,
      b: 0,
      a: 1
    }) => e && "object" == typeof e && "r" in e ? e : t,
    l6 = {
      id: "quality",
      name: "Quality",
      type: "enum",
      options: ["Low", "Medium", "High", "Ultra"],
      default: 2
    },
    l9 = [.25, .5, 1, 2],
    l8 = e => "number" == typeof e ? l9[Math.round(e)] ?? 1 : 1,
    l7 = e => Math.min(256, Math.max(8, Math.round(64 * l8(e)))),
    se = ["Normal", "Add", "Screen", "Multiply", "Overlay", "Lighten", "Darken", "Color Burn", "Linear Burn", "Darker Color", "Color Dodge", "Lighter Color", "Soft Light", "Hard Light", "Vivid Light", "Linear Light", "Pin Light", "Hard Mix", "Difference", "Exclusion", "Subtract", "Divide", "Hue", "Saturation", "Color", "Luminosity"],
    st = [0, 4, 2, 1, 3, 6, 5, 7, 8, 20, 9, 21, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 22, 23, 24, 25],
    sr = e => st["number" == typeof e ? Math.round(e) : 0] ?? 0,
    sa = {
      id: "blend",
      name: "Blend Mode",
      type: "enum",
      options: se,
      default: 0
    };
  function si(e) {
    let t = e.map(([e]) => e),
      r = e.map(([, e]) => e),
      a = new Set(t);
    return se.forEach((e, i) => {
      a.has(e) || (t.push(e), r.push(st[i]));
    }), {
      options: t,
      canon: r
    };
  }
  let sn = e => t => e["number" == typeof t ? Math.round(t) : 0] ?? e[0],
    so = si([["None", -1], ["Add", -2], ["Lighten", 6], ["Screen", 2]]),
    sl = si([["Add", -1], ["Composite", -2], ["Cutout", -3]]),
    ss = [2, 3, 5, 8],
    sp = e => "number" == typeof e ? ss[Math.round(e)] ?? 5 : 5,
    su = () => ({
      closed: !1,
      vertices: [{
        p: {
          x: 0,
          y: 0
        },
        in: {
          x: 0,
          y: 0
        },
        out: {
          x: 0,
          y: 0
        }
      }, {
        p: {
          x: 1,
          y: 1
        },
        in: {
          x: 0,
          y: 0
        },
        out: {
          x: 0,
          y: 0
        }
      }]
    }),
    sc = (e, t) => ({
      key: "curves",
      glsl: o8,
      hdrGlsl: os(o8),
      uniforms: r => ol(a => {
        let i = function (e) {
          if (!e || "object" != typeof e || !Array.isArray(e.vertices)) return [{
            x: 0,
            y: 0
          }, {
            x: 1,
            y: 1
          }];
          let t = e.vertices.map(e => ({
            x: Math.min(Math.max(e.p.x, 0), 1),
            y: Math.min(Math.max(e.p.y, 0), 1)
          })).sort((e, t) => e.x - t.x).slice(0, 8);
          return t.length >= 2 ? t : [{
            x: 0,
            y: 0
          }, {
            x: 1,
            y: 1
          }];
        }(r[e]);
        for (let e = 0; e < i.length; e++) a[12 + 2 * e] = i[e].x, a[13 + 2 * e] = i[e].y;
        a[28] = i.length, a[29] = t, a[30] = "number" == typeof r.blend ? r.blend : 0;
      })
    }),
    sd = [(r = `
${nL}
${nE}
bool outsideBox(vec2 p, vec2 size) {
  return any(lessThan(p, vec2(0.0))) || any(greaterThanEqual(p, size));
}
`, {
      id: "wrap",
      name: "Wrap",
      category: "Distort",
      aliases: ["Offset", "Repeat"],
      padded: !0,
      params: [{
        id: "offset",
        name: "Offset",
        type: "vec2",
        default: {
          x: 0,
          y: 0
        },
        unit: "%",
        step: .1,
        perPixel: .5,
        noPointControl: !0
      }, {
        id: "extension",
        name: "Extension",
        type: "enum",
        options: ["Tile", "Mirror", "Extend Edges", "Transparent"],
        default: 0
      }],
      passes: [{
        key: "wrap-crop",
        contentSpace: !0,
        glsl: `${op}
${r}
void main() {
  vec2 size = U_M1.zw;
  vec2 p = toLocal(gl_FragCoord.xy) + size * 0.5;
  if (any(lessThanEqual(size, vec2(0.0))) || outsideBox(p, size)) {
    fragColor = vec4(0.0);
    return;
  }
  fragColor = textureLod(uTex0, gl_FragCoord.xy / vec2(textureSize(uTex0, 0)), 0.0);
}
`,
        uniforms: () => new Float32Array(32)
      }, {
        key: "wrap-offset",
        contentSpace: !0,
        glsl: `${op}
${r}
void main() {
  vec2 size = U_M1.zw;
  vec2 p = toLocal(gl_FragCoord.xy) + size * 0.5;
  if (any(lessThanEqual(size, vec2(0.0))) || outsideBox(p, size)) {
    fragColor = vec4(0.0);
    return;
  }
  vec2 dims = vec2(textureSize(uTex0, 0));
  if (all(equal(U_PARAMS0.xy, vec2(0.0)))) {
    fragColor = textureLod(uTex0, gl_FragCoord.xy / dims, 0.0);
    return;
  }
  vec2 q = p / size - U_PARAMS0.xy;
  float mode = U_PARAMS0.z;
  if (mode < 0.5) q = fract(q);
  else if (mode < 1.5) q = 1.0 - abs(mod(q, 2.0) - 1.0);
  else if (mode > 2.5 && outsideBox(q, vec2(1.0))) {
    fragColor = vec4(0.0);
    return;
  }
  // Keep linear filtering inside the cropped source, including at mirrored
  // and extended edges. The inset follows buffer resolution and layer scale.
  vec2 inset = min(size * 0.5, 0.5 * vec2(length(U_M0.xz), length(U_M0.yw)));
  vec2 local = clamp(q * size, inset, size - inset) - size * 0.5;
  vec2 buf = fromLocal(local);
  if (outsideBox(buf, dims)) {
    fragColor = vec4(0.0);
    return;
  }
  fragColor = textureLod(uTex0, buf / dims, 0.0);
}
`,
        uniforms: e => {
          let t = new Float32Array(32),
            r = "number" == typeof e.extension && Number.isFinite(e.extension) ? Math.max(0, Math.min(3, Math.round(e.extension))) : 0,
            a = e.offset,
            i = a && "object" == typeof a && "x" in a && "y" in a ? a : {
              x: 0,
              y: 0
            };
          return t[20] = n7(i.x, r), t[21] = n7(i.y, r), t[22] = r, t;
        }
      }]
    }), {
      id: "twitch",
      name: "Twitch",
      category: "Stylize",
      padded: !0,
      timeDriven: !0,
      paramGroups: [{
        title: "Motion Style",
        collapsed: !0
      }, {
        title: "Transform",
        collapsed: !0
      }, {
        title: "Blur",
        collapsed: !0
      }, {
        title: "Light",
        collapsed: !0
      }, {
        title: "RGB Split",
        collapsed: !0
      }],
      params: [{
        id: "amplitude",
        name: "Amplitude",
        type: "number",
        min: 0,
        max: 1e3,
        step: 1,
        perPixel: .5,
        default: 35,
        unit: "%"
      }, {
        id: "frequency",
        name: "Frequency",
        type: "number",
        min: 0,
        max: 120,
        step: .1,
        perPixel: .05,
        default: 4
      }, {
        id: "scaleToFit",
        name: "Scale to Fit",
        type: "checkbox",
        default: 0
      }, {
        id: "mode",
        name: "Motion Style",
        type: "enum",
        options: ["Continuous", "Bursts"],
        default: 0,
        group: "Motion Style"
      }, {
        id: "probability",
        name: "Burst Chance",
        type: "number",
        min: 0,
        max: 100,
        step: 1,
        default: 65,
        unit: "%",
        showIf: {
          param: "mode",
          equals: 1
        },
        group: "Motion Style"
      }, {
        id: "burstLength",
        name: "Burst Length",
        type: "number",
        min: 0,
        max: 100,
        step: 1,
        default: 35,
        unit: "%",
        showIf: {
          param: "mode",
          equals: 1
        },
        group: "Motion Style"
      }, {
        id: "smoothness",
        name: "Smoothness",
        type: "number",
        min: 0,
        max: 100,
        step: 1,
        default: 25,
        unit: "%",
        group: "Motion Style"
      }, {
        id: "seed",
        name: "Random Seed",
        type: "number",
        min: 0,
        max: 999999,
        step: 1,
        perPixel: .1,
        integer: !0,
        default: 0,
        group: "Motion Style"
      }, {
        id: "uniformScale",
        name: "Uniform Scale",
        type: "checkbox",
        default: 1,
        group: "Transform"
      }, {
        id: "scale",
        name: "Scale",
        type: "vec2",
        min: 0,
        max: 400,
        step: .1,
        perPixel: .05,
        noPointControl: !0,
        linkParam: "uniformScale",
        default: {
          x: 2,
          y: 2
        },
        unit: "%",
        group: "Transform"
      }, {
        id: "slide",
        name: "Slide",
        type: "vec2",
        min: 0,
        max: 4e3,
        step: 1,
        perPixel: .5,
        noPointControl: !0,
        default: {
          x: 12,
          y: 8
        },
        group: "Transform"
      }, {
        id: "rotation",
        name: "Rotation",
        type: "number",
        min: 0,
        max: 720,
        step: .1,
        perPixel: .05,
        default: .8,
        unit: "°",
        group: "Transform"
      }, {
        id: "blur",
        name: "Blur",
        type: "number",
        min: 0,
        max: 1e3,
        step: .5,
        perPixel: .25,
        default: 4,
        group: "Blur"
      }, {
        id: "blurMode",
        name: "Blur Style",
        type: "enum",
        options: ["Gaussian", "Directional"],
        default: 0,
        group: "Blur"
      }, {
        id: "blurAngle",
        name: "Blur Angle",
        type: "number",
        min: -360,
        max: 360,
        step: 1,
        default: 0,
        unit: "°",
        showIf: {
          param: "blurMode",
          equals: 1
        },
        group: "Blur"
      }, {
        id: "exposure",
        name: "Exposure",
        type: "number",
        min: -400,
        max: 400,
        step: 1,
        perPixel: .25,
        default: 12,
        group: "Light"
      }, {
        id: "exposureMode",
        name: "Exposure Style",
        type: "enum",
        options: ["Both", "Brighten", "Darken"],
        default: 0,
        group: "Light"
      }, {
        id: "opacity",
        name: "Opacity Flicker",
        type: "number",
        min: 0,
        max: 100,
        step: 1,
        default: 0,
        unit: "%",
        group: "Light"
      }, {
        id: "rgbSplit",
        name: "RGB Split",
        type: "number",
        min: 0,
        max: 1e3,
        step: .5,
        perPixel: .25,
        default: 2,
        group: "RGB Split"
      }, {
        id: "continuousRgbSplit",
        name: "Continuous RGB Split",
        type: "checkbox",
        default: 0,
        group: "RGB Split"
      }, {
        id: "splitOnSlide",
        name: "Split on Slide",
        type: "checkbox",
        default: 1,
        group: "RGB Split"
      }, {
        id: "splitOnRotation",
        name: "Split on Rotation",
        type: "checkbox",
        default: 1,
        group: "RGB Split"
      }, {
        id: "splitOnScale",
        name: "Split on Scale",
        type: "checkbox",
        default: 1,
        group: "RGB Split"
      }],
      passes: [{
        key: "twitch-transform",
        glsl: ou,
        contentSpace: !0,
        uniforms: (e, t, r, a) => ol(t => {
          let r = n9(e, a);
          if (t[20] = r.slideX, t[21] = r.slideY, t[22] = r.scaleX, t[23] = r.rotation, t[24] = r.exposure, t[25] = r.scaleY, n8(e)) {
            let r,
              a = 0 === (r = n4(e)).frequency || 0 === r.master ? {
                ...nQ
              } : {
                slideX: r.slideX * r.master,
                slideY: r.slideY * r.master,
                rotation: r.rotation * r.master * Math.PI / 180,
                scaleX: 1 + r.scaleX * r.master / 100,
                scaleY: 1 + r.scaleY * r.master / 100
              };
            t[26] = 1, t[27] = a.rotation, t[28] = a.slideX, t[29] = a.slideY, t[30] = a.scaleX, t[31] = a.scaleY;
          }
        })
      }, ...[0, 1].map(e => ({
        key: 0 === e ? "blur-h" : "blur-v",
        glsl: od,
        uniforms: (t, r, a, i) => ol(r => {
          let a = n8(t),
            n = "number" == typeof t.blurMode && t.blurMode >= .5,
            o = "number" == typeof t.blurAngle && Number.isFinite(t.blurAngle) ? Math.max(-360, Math.min(360, t.blurAngle)) * Math.PI / 180 : 0;
          r[20] = n && 1 === e ? 0 : n9(t, i).blur, r[21] = n ? Math.cos(o) : +(0 === e), r[22] = n ? Math.sin(o) : +(1 === e), r[23] = +!!a, r[24] = 1, r[25] = +!a;
        })
      })), {
        key: "twitch-glitch",
        glsl: oc,
        contentSpace: !0,
        uniforms: (e, t, r, a) => ol(t => {
          let r = n9(e, a);
          t[20] = r.splitX, t[21] = r.splitY, t[22] = r.opacity, t[23] = "number" == typeof e.continuousRgbSplit && Number.isFinite(e.continuousRgbSplit) && e.continuousRgbSplit > .5 ? 1 : 0, t[24] = r.splitSpin, t[25] = +!!n8(e), t[26] = r.splitZoomX, t[27] = r.splitZoomY;
        })
      }]
    }, {
      id: "gaussian-blur",
      name: "Gaussian Blur",
      category: "Blur & Sharpen",
      padded: !0,
      params: [l6, {
        id: "radius",
        name: "Blurriness",
        type: "number",
        min: 0,
        max: 2e3,
        step: .5,
        default: 12
      }, {
        id: "repeatEdge",
        name: "Repeat Edge Pixels",
        type: "checkbox",
        default: 0
      }],
      passes: [{
        key: "blur-h",
        glsl: od,
        uniforms: e => ol(t => {
          t[20] = l3(e.radius), t[21] = 1, t[22] = 0, t[23] = l3(e.repeatEdge), t[24] = l8(e.quality);
        })
      }, {
        key: "blur-v",
        glsl: od,
        uniforms: e => ol(t => {
          t[20] = l3(e.radius), t[21] = 0, t[22] = 1, t[23] = l3(e.repeatEdge), t[24] = l8(e.quality);
        })
      }]
    }, {
      id: "lens-blur",
      name: "Camera Lens Blur",
      category: "Blur & Sharpen",
      padded: !0,
      params: [l6, {
        id: "mode",
        name: "Focus Mode",
        type: "enum",
        options: ["Uniform", "Radial", "Linear"],
        default: 0
      }, {
        id: "radius",
        name: "Blur Radius",
        type: "number",
        min: 0,
        max: 1e3,
        step: .5,
        default: 24
      }, {
        id: "blades",
        name: "Aperture Blades",
        type: "number",
        min: 0,
        max: 12,
        step: 1,
        integer: !0,
        default: 6
      }, {
        id: "rotation",
        name: "Blade Rotation",
        type: "number",
        min: -180,
        max: 180,
        step: 1,
        default: 0
      }, {
        id: "ratio",
        name: "Blade Ratio",
        type: "number",
        min: .25,
        max: 4,
        step: .05,
        default: 1
      }, {
        id: "bloom",
        name: "Highlight Bloom",
        type: "number",
        min: 1,
        max: 8,
        step: .1,
        default: 3
      }, {
        id: "repeatEdge",
        name: "Repeat Edge Pixels",
        type: "checkbox",
        default: 0
      }, {
        id: "innerScale",
        name: "Inner Focus",
        type: "number",
        min: 0,
        max: .98,
        step: .01,
        default: .4
      }, {
        id: "center",
        name: "Center",
        type: "vec2",
        default: {
          x: 0,
          y: 0
        }
      }, {
        id: "size",
        name: "Radius",
        type: "vec2",
        noPointControl: !0,
        default: {
          x: 200,
          y: 200
        }
      }, {
        id: "linearStart",
        name: "Linear Start",
        type: "vec2",
        default: {
          x: 0,
          y: -150
        }
      }, {
        id: "linearEnd",
        name: "Linear End",
        type: "vec2",
        default: {
          x: 0,
          y: 150
        }
      }],
      passes: [{
        key: "lens-blur",
        glsl: of,
        layerSpace: !0,
        uniforms: e => ol(t => {
          let r = l5(e.center),
            a = l5(e.size),
            i = l5(e.linearStart),
            n = l5(e.linearEnd);
          t[20] = l3(e.radius), t[21] = l3(e.blades), t[22] = l3(e.rotation) * Math.PI / 180, t[23] = l3(e.bloom), t[24] = l3(e.mode), t[25] = r.x, t[26] = r.y, t[27] = a.x, t[28] = a.y, t[29] = l3(e.innerScale), t[30] = i.x, t[31] = i.y, t[12] = n.x, t[13] = n.y, t[14] = "number" == typeof e.ratio ? e.ratio : 1, t[15] = l3(e.repeatEdge), t[16] = 3 === Math.round(l3(e.quality)) ? 3 : l8(e.quality);
        })
      }]
    }, {
      id: "blur-map",
      name: "Blur Map",
      category: "Blur & Sharpen",
      padded: !0,
      params: [l6, {
        id: "mapLayer",
        name: "Map Layer",
        type: "layer",
        default: ""
      }, {
        id: "channel",
        name: "Blur Source",
        type: "enum",
        options: ["Red", "Green", "Blue", "Alpha", "Luminance"],
        default: 4
      }, {
        id: "maxRadius",
        name: "Max Blur",
        type: "number",
        min: 0,
        max: 500,
        step: .5,
        default: 25
      }, {
        id: "invert",
        name: "Invert Map",
        type: "checkbox",
        default: 0
      }, {
        id: "repeatEdge",
        name: "Repeat Edge Pixels",
        type: "checkbox",
        default: 0
      }],
      passes: [{
        key: "blur-map",
        glsl: oh,
        mapLayerParam: "mapLayer",
        uniforms: e => ol(t => {
          t[20] = "number" == typeof e.channel ? e.channel : 4, t[21] = l3(e.maxRadius), t[22] = l3(e.invert), t[23] = l3(e.repeatEdge), t[24] = l8(e.quality);
        })
      }]
    }, {
      id: "sharpen",
      name: "Sharpen",
      category: "Blur & Sharpen",
      padded: !0,
      params: [{
        id: "amount",
        name: "Amount",
        type: "number",
        min: 0,
        max: 1e3,
        step: 1,
        default: 50
      }],
      passes: [{
        key: "sharpen",
        glsl: o$,
        uniforms: e => ol(t => {
          t[20] = l3(e.amount);
        })
      }]
    }, {
      id: "unsharp-mask",
      name: "Unsharp Mask",
      category: "Blur & Sharpen",
      padded: !0,
      params: [{
        id: "amount",
        name: "Amount",
        type: "number",
        min: 0,
        max: 1e3,
        step: 1,
        default: 50
      }, {
        id: "radius",
        name: "Radius",
        type: "number",
        min: .25,
        max: 64,
        step: .25,
        default: 1
      }, {
        id: "threshold",
        name: "Threshold",
        type: "number",
        min: 0,
        max: 255,
        step: 1,
        default: 0
      }, {
        id: "mode",
        name: "Mode",
        type: "enum",
        options: ["Luminance", "RGB"],
        default: 0
      }, l6],
      passes: [{
        key: "unsharp",
        glsl: oJ,
        uniforms: e => ol(t => {
          t[20] = l3(e.amount), t[21] = l3(e.radius), t[22] = l3(e.threshold), t[23] = l3(e.mode), t[24] = sp(e.quality);
        })
      }]
    }, {
      id: "detail-sharpen",
      name: "Detail",
      category: "Blur & Sharpen",
      padded: !0,
      params: [{
        id: "fine",
        name: "Fine",
        type: "number",
        min: -200,
        max: 500,
        step: 1,
        default: 60
      }, {
        id: "medium",
        name: "Medium",
        type: "number",
        min: -200,
        max: 500,
        step: 1,
        default: 30
      }, {
        id: "coarse",
        name: "Coarse",
        type: "number",
        min: -200,
        max: 500,
        step: 1,
        default: 0
      }, {
        id: "scale",
        name: "Scale",
        type: "number",
        min: .25,
        max: 8,
        step: .05,
        default: 1
      }, {
        id: "threshold",
        name: "Threshold",
        type: "number",
        min: 0,
        max: 255,
        step: 1,
        default: 0
      }, l6],
      passes: [{
        key: "detail",
        glsl: oV,
        uniforms: e => ol(t => {
          t[20] = l3(e.fine), t[21] = l3(e.medium), t[22] = l3(e.coarse), t[23] = l3(e.scale), t[24] = l3(e.threshold), t[25] = sp(e.quality);
        })
      }]
    }, {
      id: "cc-cross-blur",
      name: "Cross Blur",
      category: "Blur & Sharpen",
      padded: !0,
      params: [l6, {
        id: "radiusX",
        name: "Radius X",
        type: "number",
        min: 0,
        max: 1e3,
        step: 1,
        default: 20
      }, {
        id: "radiusY",
        name: "Radius Y",
        type: "number",
        min: 0,
        max: 1e3,
        step: 1,
        default: 20
      }, {
        id: "transfer",
        name: "Transfer Mode",
        type: "enum",
        options: ["Blend", "Add", "Screen", "Lighten"],
        default: 0
      }, {
        id: "repeatEdge",
        name: "Repeat Edge Pixels",
        type: "checkbox",
        default: 0
      }],
      passes: [{
        key: "cc-cross-blur",
        glsl: oy,
        uniforms: e => ol(t => {
          t[20] = l3(e.radiusX), t[21] = l3(e.radiusY), t[22] = l3(e.transfer), t[23] = l3(e.repeatEdge), t[24] = l8(e.quality);
        })
      }]
    }, {
      id: "radial-blur",
      name: "Radial Blur",
      category: "Blur & Sharpen",
      padded: !0,
      params: [l6, {
        id: "type",
        name: "Type",
        type: "enum",
        options: ["Rotate", "Straight Zoom", "Fading Zoom"],
        default: 0
      }, {
        id: "amount",
        name: "Amount",
        type: "number",
        min: 0,
        max: 2e3,
        step: .5,
        default: 20
      }, {
        id: "center",
        name: "Center",
        type: "vec2",
        default: {
          x: 0,
          y: 0
        }
      }, {
        id: "repeatEdge",
        name: "Repeat Edge Pixels",
        type: "checkbox",
        default: 0
      }],
      passes: [{
        key: "cc-radial-blur",
        glsl: og,
        layerSpace: !0,
        uniforms: e => ol(t => {
          let r = Math.max(0, l3(e.amount)),
            a = l5(e.center);
          t[20] = l3(e.type), t[21] = r, t[22] = Math.min(256, Math.max(4, Math.ceil((Math.ceil(r) + 1) * l8(e.quality)))), t[23] = l3(e.repeatEdge), t[24] = a.x, t[25] = a.y;
        })
      }]
    }, {
      id: "fast-box-blur",
      name: "Fast Box Blur",
      category: "Blur & Sharpen",
      padded: !0,
      params: [l6, {
        id: "radius",
        name: "Blur Radius",
        type: "number",
        min: 0,
        max: 2e3,
        step: .5,
        default: 10
      }, {
        id: "dimensions",
        name: "Blur Dimensions",
        type: "enum",
        options: ["Horizontal and Vertical", "Horizontal", "Vertical"],
        default: 0
      }, {
        id: "repeatEdge",
        name: "Repeat Edge Pixels",
        type: "checkbox",
        default: 0
      }],
      passes: Array.from({
        length: 12
      }, (e, t) => {
        let r = Math.floor(t / 2),
          a = t % 2;
        return {
          key: "fast-box-blur",
          glsl: ox,
          uniforms: e => ol(t => {
            let i = Math.max(0, l3(e.radius));
            t[20] = i, t[21] = +!a, t[22] = +!!a, t[23] = l3(e.repeatEdge), t[24] = r, t[25] = i <= 0 ? 1 : Math.min(6, Math.max(2, 2 + Math.floor(Math.log2(1 + i / 24)))), t[26] = l3(e.dimensions), t[27] = a, t[28] = l8(e.quality);
          })
        };
      })
    }, {
      id: "directional-blur",
      name: "Directional Blur",
      category: "Blur & Sharpen",
      padded: !0,
      params: [l6, {
        id: "direction",
        name: "Direction",
        type: "number",
        min: -360,
        max: 360,
        step: 1,
        default: 0
      }, {
        id: "length",
        name: "Blur Length",
        type: "number",
        min: 0,
        max: 4e3,
        step: .5,
        default: 10
      }, {
        id: "repeatEdge",
        name: "Repeat Edge Pixels",
        type: "checkbox",
        default: 0
      }],
      passes: [{
        key: "blur-h",
        glsl: od,
        uniforms: e => ol(t => {
          let r = l3(e.direction) * Math.PI / 180;
          t[20] = l3(e.length), t[21] = Math.sin(r), t[22] = Math.cos(r), t[23] = l3(e.repeatEdge), t[24] = l8(e.quality);
        })
      }]
    }, {
      id: "channel-blur",
      name: "Channel Blur",
      category: "Blur & Sharpen",
      padded: !0,
      params: [l6, {
        id: "redBlur",
        name: "Red Blurriness",
        type: "number",
        min: 0,
        max: 2e3,
        step: .5,
        default: 0
      }, {
        id: "greenBlur",
        name: "Green Blurriness",
        type: "number",
        min: 0,
        max: 2e3,
        step: .5,
        default: 0
      }, {
        id: "blueBlur",
        name: "Blue Blurriness",
        type: "number",
        min: 0,
        max: 2e3,
        step: .5,
        default: 0
      }, {
        id: "alphaBlur",
        name: "Alpha Blurriness",
        type: "number",
        min: 0,
        max: 2e3,
        step: .5,
        default: 0
      }, {
        id: "repeatEdge",
        name: "Repeat Edge Pixels",
        type: "checkbox",
        default: 0
      }, {
        id: "dimensions",
        name: "Blur Dimensions",
        type: "enum",
        options: ["Horizontal and Vertical", "Horizontal", "Vertical"],
        default: 0
      }],
      passes: [0, 1].map(e => ({
        key: "channel-blur",
        glsl: ov,
        uniforms: t => ol(r => {
          r[20] = l3(t.redBlur), r[21] = l3(t.greenBlur), r[22] = l3(t.blueBlur), r[23] = l3(t.alphaBlur), r[24] = e, r[25] = l3(t.dimensions), r[26] = l3(t.repeatEdge), r[27] = l8(t.quality);
        })
      }))
    }, {
      id: "zoom-blur",
      name: "Zoom Blur",
      category: "Blur & Sharpen",
      padded: !0,
      params: [l6, {
        id: "amount",
        name: "Amount",
        type: "number",
        min: -2e3,
        max: 2e3,
        step: .5,
        default: 20
      }, {
        id: "fade",
        name: "Type",
        type: "enum",
        options: ["Straight Zoom", "Fading Zoom"],
        default: 0
      }, {
        id: "center",
        name: "Center",
        type: "vec2",
        default: {
          x: 0,
          y: 0
        }
      }, {
        id: "repeatEdge",
        name: "Repeat Edge Pixels",
        type: "checkbox",
        default: 0
      }],
      passes: [{
        key: "zoom-blur",
        glsl: ob,
        layerSpace: !0,
        uniforms: e => ol(t => {
          let r = l3(e.amount),
            a = Math.abs(r),
            i = l5(e.center);
          t[20] = r, t[21] = Math.min(256, Math.max(4, Math.ceil((Math.ceil(a) + 1) * l8(e.quality)))), t[22] = l3(e.fade), t[23] = l3(e.repeatEdge), t[24] = i.x, t[25] = i.y;
        })
      }]
    }, {
      id: "recolor",
      name: "Recolor",
      category: "Color",
      params: [{
        id: "hue",
        name: "Hue",
        type: "number",
        min: 0,
        max: 360,
        step: 1,
        default: 30
      }, {
        id: "saturation",
        name: "Saturation",
        type: "number",
        min: 0,
        max: 100,
        step: 1,
        default: 50
      }, {
        id: "lightness",
        name: "Lightness",
        type: "number",
        min: -100,
        max: 100,
        step: 1,
        default: 0
      }, {
        id: "amount",
        name: "Amount",
        type: "number",
        min: 0,
        max: 100,
        step: 1,
        default: 100
      }],
      passes: [{
        key: "colorize",
        glsl: lE,
        hdrGlsl: os(lE),
        uniforms: e => ol(t => {
          t[20] = (("number" == typeof e.hue ? e.hue : 30) / 360 % 1 + 1) % 1, t[21] = ("number" == typeof e.saturation ? e.saturation : 50) / 100, t[22] = l3(e.lightness) / 100, t[23] = ("number" == typeof e.amount ? e.amount : 100) / 100;
        })
      }]
    }, {
      id: "threshold",
      name: "Threshold",
      category: "Color",
      params: [{
        id: "level",
        name: "Level",
        type: "number",
        min: 0,
        max: 255,
        step: 1,
        default: 127
      }, {
        id: "feather",
        name: "Feather",
        type: "number",
        min: 0,
        max: 100,
        step: .5,
        default: 0
      }, {
        id: "channelMode",
        name: "Channel",
        type: "enum",
        options: ["Luminance", "RGB"],
        default: 0
      }, {
        id: "invert",
        name: "Invert",
        type: "checkbox",
        default: 0
      }],
      passes: [{
        key: "threshold",
        glsl: lO,
        hdrGlsl: os(lO),
        uniforms: e => ol(t => {
          t[20] = ("number" == typeof e.level ? e.level : 127) / 255, t[21] = l3(e.feather) / 100, t[22] = l3(e.channelMode), t[23] = l3(e.invert);
        })
      }]
    }, {
      id: "invert",
      name: "Invert",
      category: "Color",
      params: [{
        id: "channel",
        name: "Channel",
        type: "enum",
        options: ["RGB", "Red", "Green", "Blue", "Hue", "Saturation", "Lightness", "Alpha"],
        default: 0
      }, {
        id: "blend",
        name: "Blend With Original",
        type: "number",
        min: 0,
        max: 100,
        step: 1,
        default: 0
      }],
      passes: [{
        key: "invert",
        glsl: ok,
        hdrGlsl: os(ok),
        uniforms: e => ol(t => {
          t[20] = l3(e.channel), t[21] = l3(e.blend);
        })
      }]
    }, {
      id: "minimax",
      name: "Minimax",
      category: "Stylize",
      padded: !0,
      params: [{
        id: "operation",
        name: "Operation",
        type: "enum",
        options: ["Maximum", "Minimum"],
        default: 0
      }, {
        id: "radius",
        name: "Radius",
        type: "number",
        min: 0,
        max: 1e3,
        step: 1,
        default: 18
      }, {
        id: "channel",
        name: "Channel",
        type: "enum",
        options: ["Color", "Alpha", "Color and Alpha", "Red", "Green", "Blue"],
        default: 0
      }, {
        id: "direction",
        name: "Direction",
        type: "enum",
        options: ["Horizontal and Vertical", "Horizontal", "Vertical"],
        default: 0
      }, {
        id: "dontShrink",
        name: "Don't Shrink Edges",
        type: "checkbox",
        default: 0
      }],
      passes: [0, 1].map(e => ({
        key: "minimax",
        glsl: oR,
        uniforms: t => ol(r => {
          r[20] = l3(t.operation), r[21] = l3(t.radius), r[22] = l3(t.channel), r[23] = l3(t.direction), r[24] = l3(t.dontShrink), r[25] = e;
        })
      }))
    }, {
      id: "swap-channels",
      name: "Swap RGBA",
      category: "Color",
      params: [{
        id: "takeAlpha",
        name: "Take Alpha From",
        type: "enum",
        options: ["Red", "Green", "Blue", "Alpha", "Luminance", "Full On", "Full Off"],
        default: 3
      }, {
        id: "takeRed",
        name: "Take Red From",
        type: "enum",
        options: ["Red", "Green", "Blue", "Alpha", "Luminance", "Full On", "Full Off"],
        default: 0
      }, {
        id: "takeGreen",
        name: "Take Green From",
        type: "enum",
        options: ["Red", "Green", "Blue", "Alpha", "Luminance", "Full On", "Full Off"],
        default: 1
      }, {
        id: "takeBlue",
        name: "Take Blue From",
        type: "enum",
        options: ["Red", "Green", "Blue", "Alpha", "Luminance", "Full On", "Full Off"],
        default: 2
      }],
      passes: [{
        key: "shift-channels",
        glsl: oI,
        hdrGlsl: os(oI),
        uniforms: e => ol(t => {
          t[20] = l3(e.takeAlpha), t[21] = l3(e.takeRed), t[22] = l3(e.takeGreen), t[23] = l3(e.takeBlue);
        })
      }]
    }, {
      id: "swap-hsv",
      name: "Swap HSV",
      category: "Color",
      params: [{
        id: "takeAlpha",
        name: "Take Alpha From",
        type: "enum",
        options: ["Hue", "Saturation", "Value", "Alpha", "Luminance", "Full On", "Full Off"],
        default: 3
      }, {
        id: "takeHue",
        name: "Take Hue From",
        type: "enum",
        options: ["Hue", "Saturation", "Value", "Alpha", "Luminance", "Full On", "Full Off"],
        default: 0
      }, {
        id: "takeSaturation",
        name: "Take Saturation From",
        type: "enum",
        options: ["Hue", "Saturation", "Value", "Alpha", "Luminance", "Full On", "Full Off"],
        default: 1
      }, {
        id: "takeValue",
        name: "Take Value From",
        type: "enum",
        options: ["Hue", "Saturation", "Value", "Alpha", "Luminance", "Full On", "Full Off"],
        default: 2
      }],
      passes: [{
        key: "swap-hsv",
        glsl: oT,
        hdrGlsl: os(oT),
        uniforms: e => ol(t => {
          t[20] = l3(e.takeAlpha), t[21] = l3(e.takeHue), t[22] = l3(e.takeSaturation), t[23] = l3(e.takeValue);
        })
      }]
    }, {
      id: "color-ramp",
      name: "Color Ramp",
      category: "Color",
      params: [{
        id: "ramp",
        name: "Gradient Ramp",
        type: "gradient",
        default: [{
          pos: 0,
          color: {
            r: 0,
            g: 0,
            b: 0,
            a: 1
          }
        }, {
          pos: 1,
          color: {
            r: 1,
            g: 1,
            b: 1,
            a: 1
          }
        }]
      }, {
        id: "smoothness",
        name: "Smoothness",
        type: "number",
        min: 0,
        max: 100,
        step: 1,
        default: 100
      }, {
        id: "offset",
        name: "Offset",
        type: "number",
        min: -2e4,
        max: 2e4,
        step: 1,
        default: 0,
        perPixel: 1
      }, {
        id: "multiply",
        name: "Multiply",
        type: "number",
        min: 0,
        max: 4e4,
        step: 1,
        default: 100,
        perPixel: 2
      }, {
        id: "blend",
        name: "Blend With Original",
        type: "number",
        min: 0,
        max: 100,
        step: 1,
        default: 0
      }],
      passes: [{
        key: "gradient-map",
        glsl: oL,
        hdrGlsl: os(oL),
        uniforms: e => ol(t => {
          let r = function (e) {
            let t = (Array.isArray(e) ? e : []).filter(e => e && "number" == typeof e.pos && e.color).slice().sort((e, t) => e.pos - t.pos);
            if (0 === t.length) return [{
              pos: 0,
              color: {
                r: 0,
                g: 0,
                b: 0,
                a: 1
              }
            }, {
              pos: 1,
              color: {
                r: 1,
                g: 1,
                b: 1,
                a: 1
              }
            }];
            if (t.length <= 6) return t;
            let r = t[0],
              a = t[t.length - 1],
              i = [r];
            for (let e = 1; e <= 4; e++) {
              let n = r.pos + (a.pos - r.pos) * e / 5;
              i.push({
                pos: n,
                color: function (e, t) {
                  if (t <= e[0].pos) return e[0].color;
                  for (let r = 0; r < e.length - 1; r++) {
                    let a = e[r],
                      i = e[r + 1];
                    if (t >= a.pos && t <= i.pos) {
                      let e = i.pos - a.pos < 1e-6 ? 0 : (t - a.pos) / (i.pos - a.pos);
                      return {
                        r: a.color.r + (i.color.r - a.color.r) * e,
                        g: a.color.g + (i.color.g - a.color.g) * e,
                        b: a.color.b + (i.color.b - a.color.b) * e,
                        a: 1
                      };
                    }
                  }
                  return e[e.length - 1].color;
                }(t, n)
              });
            }
            return i.push(a), i;
          }(e.ramp);
          t[20] = l3(e.smoothness), t[21] = l3(e.blend), t[22] = l3(e.offset), t[23] = l3(e.multiply);
          let a = [0, 4, 12, 16, 24, 28];
          for (let e = 0; e < 6; e++) {
            let i = a[e];
            e < r.length ? (t[i] = Math.max(0, Math.min(1, r[e].pos)), t[i + 1] = r[e].color.r, t[i + 2] = r[e].color.g, t[i + 3] = r[e].color.b) : t[i] = 2;
          }
        })
      }]
    }, {
      id: "leave-color",
      name: "Leave Color",
      category: "Color",
      params: [{
        id: "amount",
        name: "Amount to Decolor",
        type: "number",
        min: 0,
        max: 100,
        step: .5,
        default: 100
      }, {
        id: "colorToLeave",
        name: "Color To Leave",
        type: "color",
        default: {
          r: 1,
          g: .9,
          b: 0,
          a: 1
        }
      }, {
        id: "tolerance",
        name: "Tolerance",
        type: "number",
        min: 0,
        max: 100,
        step: .5,
        default: 15
      }, {
        id: "edgeSoftness",
        name: "Edge Softness",
        type: "number",
        min: 0,
        max: 100,
        step: .5,
        default: 0
      }, {
        id: "matchColors",
        name: "Match Colors",
        type: "enum",
        options: ["Using RGB", "Using Hue"],
        default: 0
      }],
      passes: [{
        key: "leave-color",
        glsl: oE,
        hdrGlsl: os(oE),
        uniforms: e => ol(t => {
          let r = l4(e.colorToLeave, {
            r: 1,
            g: .9,
            b: 0,
            a: 1
          });
          t[20] = l3(e.amount), t[21] = l3(e.tolerance), t[22] = l3(e.edgeSoftness), t[23] = l3(e.matchColors), t[12] = r.r, t[13] = r.g, t[14] = r.b;
        })
      }]
    }, {
      id: "quantize",
      name: "Posterize",
      category: "Stylize",
      params: [{
        id: "level",
        name: "Level",
        type: "number",
        min: 2,
        max: 64,
        step: 1,
        default: 7
      }],
      passes: [{
        key: "posterize",
        glsl: oO,
        uniforms: e => ol(t => {
          t[20] = "number" == typeof e.level ? e.level : 7;
        })
      }]
    }, {
      id: "levels-rgba",
      name: "Levels RGBA",
      category: "Color",
      params: [{
        id: "channel",
        name: "Channel",
        type: "enum",
        options: ["RGB", "Red", "Green", "Blue", "Alpha"],
        default: 0
      }, {
        id: "rgbInputBlack",
        name: "Input Black",
        type: "number",
        min: 0,
        max: 1,
        step: .001,
        default: 0,
        track: le
      }, {
        id: "rgbInputWhite",
        name: "Input White",
        type: "number",
        min: 0,
        max: 1,
        step: .001,
        default: 1,
        track: le
      }, {
        id: "rgbGamma",
        name: "Gamma",
        type: "number",
        min: .1,
        max: 10,
        step: .01,
        default: 1,
        track: li
      }, {
        id: "rgbOutputBlack",
        name: "Output Black",
        type: "number",
        min: 0,
        max: 1,
        step: .001,
        default: 0,
        track: le
      }, {
        id: "rgbOutputWhite",
        name: "Output White",
        type: "number",
        min: 0,
        max: 1,
        step: .001,
        default: 1,
        track: le
      }, {
        id: "redInputBlack",
        name: "Red Input Black",
        type: "number",
        min: 0,
        max: 1,
        step: .001,
        default: 0,
        track: lt
      }, {
        id: "redInputWhite",
        name: "Red Input White",
        type: "number",
        min: 0,
        max: 1,
        step: .001,
        default: 1,
        track: lt
      }, {
        id: "redGamma",
        name: "Red Gamma",
        type: "number",
        min: .1,
        max: 10,
        step: .01,
        default: 1,
        track: li
      }, {
        id: "redOutputBlack",
        name: "Red Output Black",
        type: "number",
        min: 0,
        max: 1,
        step: .001,
        default: 0,
        track: lt
      }, {
        id: "redOutputWhite",
        name: "Red Output White",
        type: "number",
        min: 0,
        max: 1,
        step: .001,
        default: 1,
        track: lt
      }, {
        id: "greenInputBlack",
        name: "Green Input Black",
        type: "number",
        min: 0,
        max: 1,
        step: .001,
        default: 0,
        track: lr
      }, {
        id: "greenInputWhite",
        name: "Green Input White",
        type: "number",
        min: 0,
        max: 1,
        step: .001,
        default: 1,
        track: lr
      }, {
        id: "greenGamma",
        name: "Green Gamma",
        type: "number",
        min: .1,
        max: 10,
        step: .01,
        default: 1,
        track: li
      }, {
        id: "greenOutputBlack",
        name: "Green Output Black",
        type: "number",
        min: 0,
        max: 1,
        step: .001,
        default: 0,
        track: lr
      }, {
        id: "greenOutputWhite",
        name: "Green Output White",
        type: "number",
        min: 0,
        max: 1,
        step: .001,
        default: 1,
        track: lr
      }, {
        id: "blueInputBlack",
        name: "Blue Input Black",
        type: "number",
        min: 0,
        max: 1,
        step: .001,
        default: 0,
        track: la
      }, {
        id: "blueInputWhite",
        name: "Blue Input White",
        type: "number",
        min: 0,
        max: 1,
        step: .001,
        default: 1,
        track: la
      }, {
        id: "blueGamma",
        name: "Blue Gamma",
        type: "number",
        min: .1,
        max: 10,
        step: .01,
        default: 1,
        track: li
      }, {
        id: "blueOutputBlack",
        name: "Blue Output Black",
        type: "number",
        min: 0,
        max: 1,
        step: .001,
        default: 0,
        track: la
      }, {
        id: "blueOutputWhite",
        name: "Blue Output White",
        type: "number",
        min: 0,
        max: 1,
        step: .001,
        default: 1,
        track: la
      }, {
        id: "alphaInputBlack",
        name: "Alpha Input Black",
        type: "number",
        min: 0,
        max: 1,
        step: .001,
        default: 0,
        track: le
      }, {
        id: "alphaInputWhite",
        name: "Alpha Input White",
        type: "number",
        min: 0,
        max: 1,
        step: .001,
        default: 1,
        track: le
      }, {
        id: "alphaGamma",
        name: "Alpha Gamma",
        type: "number",
        min: .1,
        max: 10,
        step: .01,
        default: 1,
        track: li
      }, {
        id: "alphaOutputBlack",
        name: "Alpha Output Black",
        type: "number",
        min: 0,
        max: 1,
        step: .001,
        default: 0,
        track: le
      }, {
        id: "alphaOutputWhite",
        name: "Alpha Output White",
        type: "number",
        min: 0,
        max: 1,
        step: .001,
        default: 1,
        track: le
      }],
      passes: [{
        key: "levels-individual",
        glsl: oU,
        hdrGlsl: os(oU),
        uniforms: e => ol(t => {
          let r = e => "number" == typeof e ? e : 1;
          t[0] = l3(e.rgbInputBlack), t[1] = r(e.rgbInputWhite), t[2] = r(e.rgbGamma), t[3] = l3(e.rgbOutputBlack), t[4] = r(e.rgbOutputWhite), t[5] = l3(e.redInputBlack), t[6] = r(e.redInputWhite), t[7] = r(e.redGamma), t[12] = l3(e.redOutputBlack), t[13] = r(e.redOutputWhite), t[14] = l3(e.greenInputBlack), t[15] = r(e.greenInputWhite), t[16] = r(e.greenGamma), t[17] = l3(e.greenOutputBlack), t[18] = r(e.greenOutputWhite), t[19] = l3(e.blueInputBlack), t[20] = r(e.blueInputWhite), t[21] = r(e.blueGamma), t[22] = l3(e.blueOutputBlack), t[23] = r(e.blueOutputWhite), t[24] = l3(e.alphaInputBlack), t[25] = r(e.alphaInputWhite), t[26] = r(e.alphaGamma), t[27] = l3(e.alphaOutputBlack), t[28] = r(e.alphaOutputWhite);
        })
      }]
    }, {
      id: "curves",
      name: "Curves",
      category: "Color",
      params: [{
        id: "channel",
        name: "Channel",
        type: "enum",
        options: ["RGB", "Red", "Green", "Blue", "Alpha"],
        default: 0
      }, {
        id: "rgbCurve",
        name: "RGB Curve",
        type: "curve",
        default: su()
      }, {
        id: "redCurve",
        name: "Red Curve",
        type: "curve",
        default: su()
      }, {
        id: "greenCurve",
        name: "Green Curve",
        type: "curve",
        default: su()
      }, {
        id: "blueCurve",
        name: "Blue Curve",
        type: "curve",
        default: su()
      }, {
        id: "alphaCurve",
        name: "Alpha Curve",
        type: "curve",
        default: su()
      }, {
        id: "blend",
        name: "Blend with Original",
        type: "number",
        min: 0,
        max: 100,
        step: 1,
        default: 0
      }],
      passes: [sc("redCurve", 1), sc("greenCurve", 2), sc("blueCurve", 3), sc("rgbCurve", 0), sc("alphaCurve", 4)]
    }, {
      id: "brightness-contrast",
      name: "Brightness & Contrast",
      category: "Color",
      params: [{
        id: "brightness",
        name: "Brightness",
        type: "number",
        min: -150,
        max: 150,
        step: 1,
        default: 0
      }, {
        id: "contrast",
        name: "Contrast",
        type: "number",
        min: -100,
        max: 100,
        step: 1,
        default: 0
      }],
      passes: [{
        key: "brightness-contrast",
        glsl: oZ,
        hdrGlsl: os(oZ),
        uniforms: e => ol(t => {
          t[20] = l3(e.brightness), t[21] = l3(e.contrast);
        })
      }]
    }, {
      id: "black-white",
      name: "Black & White",
      category: "Color",
      params: [{
        id: "reds",
        name: "Reds",
        type: "number",
        min: -200,
        max: 300,
        step: 1,
        default: 40
      }, {
        id: "yellows",
        name: "Yellows",
        type: "number",
        min: -200,
        max: 300,
        step: 1,
        default: 60
      }, {
        id: "greens",
        name: "Greens",
        type: "number",
        min: -200,
        max: 300,
        step: 1,
        default: 40
      }, {
        id: "cyans",
        name: "Cyans",
        type: "number",
        min: -200,
        max: 300,
        step: 1,
        default: 60
      }, {
        id: "blues",
        name: "Blues",
        type: "number",
        min: -200,
        max: 300,
        step: 1,
        default: 20
      }, {
        id: "magentas",
        name: "Magentas",
        type: "number",
        min: -200,
        max: 300,
        step: 1,
        default: 80
      }, {
        id: "tint",
        name: "Tint",
        type: "checkbox",
        default: 0
      }, {
        id: "tintColor",
        name: "Tint Color",
        type: "color",
        default: {
          r: .89,
          g: .84,
          b: .75,
          a: 1
        }
      }],
      passes: [{
        key: "black-white",
        glsl: oK,
        hdrGlsl: os(oK),
        uniforms: e => ol(t => {
          let r = l4(e.tintColor, {
            r: .89,
            g: .84,
            b: .75,
            a: 1
          });
          t[20] = l3(e.reds), t[21] = l3(e.yellows), t[22] = l3(e.greens), t[23] = l3(e.cyans), t[24] = l3(e.blues), t[25] = l3(e.magentas), t[26] = l3(e.tint), t[12] = r.r, t[13] = r.g, t[14] = r.b;
        })
      }]
    }, {
      id: "cc-toner",
      name: "Tint",
      category: "Color",
      params: [{
        id: "tones",
        name: "Tones",
        type: "enum",
        options: ["Duotone", "Tritone", "Pentone"],
        default: 0
      }, {
        id: "highlights",
        name: "Highlights",
        type: "color",
        default: {
          r: 1,
          g: 1,
          b: 1,
          a: 1
        }
      }, {
        id: "brights",
        name: "Brights",
        type: "color",
        default: {
          r: .89,
          g: .84,
          b: .75,
          a: 1
        }
      }, {
        id: "midtones",
        name: "Midtones",
        type: "color",
        default: {
          r: .78,
          g: .71,
          b: .63,
          a: 1
        }
      }, {
        id: "darktones",
        name: "Darktones",
        type: "color",
        default: {
          r: .66,
          g: .6,
          b: .5,
          a: 1
        }
      }, {
        id: "shadows",
        name: "Shadows",
        type: "color",
        default: {
          r: 0,
          g: 0,
          b: 0,
          a: 1
        }
      }, {
        id: "blend",
        name: "Blend w. Original",
        type: "number",
        min: 0,
        max: 100,
        step: 1,
        default: 0
      }],
      passes: [{
        key: "cc-toner",
        glsl: oQ,
        hdrGlsl: os(oQ),
        uniforms: e => ol(t => {
          let r = l4(e.shadows),
            a = l4(e.darktones, {
              r: .66,
              g: .6,
              b: .5,
              a: 1
            }),
            i = l4(e.midtones, {
              r: .78,
              g: .71,
              b: .63,
              a: 1
            }),
            n = l4(e.brights, {
              r: .89,
              g: .84,
              b: .75,
              a: 1
            }),
            o = l4(e.highlights, {
              r: 1,
              g: 1,
              b: 1,
              a: 1
            });
          t[20] = l3(e.tones), t[21] = l3(e.blend), t[0] = r.r, t[1] = r.g, t[2] = r.b, t[4] = a.r, t[5] = a.g, t[6] = a.b, t[12] = i.r, t[13] = i.g, t[14] = i.b, t[16] = n.r, t[17] = n.g, t[18] = n.b, t[24] = o.r, t[25] = o.g, t[26] = o.b;
        })
      }]
    }, {
      id: "exposure",
      name: "Exposure",
      category: "Color",
      params: [{
        id: "channels",
        name: "Channels",
        type: "enum",
        options: ["Master", "Individual Channels"],
        default: 0
      }, {
        id: "exposure",
        name: "Exposure",
        type: "number",
        min: -20,
        max: 20,
        step: .01,
        default: 0
      }, {
        id: "offset",
        name: "Offset",
        type: "number",
        min: -1,
        max: 1,
        step: 1e-4,
        default: 0
      }, {
        id: "gamma",
        name: "Gamma Correction",
        type: "number",
        min: .1,
        max: 10,
        step: .01,
        default: 1
      }, {
        id: "redExposure",
        name: "Red Exposure",
        type: "number",
        min: -20,
        max: 20,
        step: .01,
        default: 0
      }, {
        id: "redOffset",
        name: "Red Offset",
        type: "number",
        min: -1,
        max: 1,
        step: 1e-4,
        default: 0
      }, {
        id: "redGamma",
        name: "Red Gamma",
        type: "number",
        min: .1,
        max: 10,
        step: .01,
        default: 1
      }, {
        id: "greenExposure",
        name: "Green Exposure",
        type: "number",
        min: -20,
        max: 20,
        step: .01,
        default: 0
      }, {
        id: "greenOffset",
        name: "Green Offset",
        type: "number",
        min: -1,
        max: 1,
        step: 1e-4,
        default: 0
      }, {
        id: "greenGamma",
        name: "Green Gamma",
        type: "number",
        min: .1,
        max: 10,
        step: .01,
        default: 1
      }, {
        id: "blueExposure",
        name: "Blue Exposure",
        type: "number",
        min: -20,
        max: 20,
        step: .01,
        default: 0
      }, {
        id: "blueOffset",
        name: "Blue Offset",
        type: "number",
        min: -1,
        max: 1,
        step: 1e-4,
        default: 0
      }, {
        id: "blueGamma",
        name: "Blue Gamma",
        type: "number",
        min: .1,
        max: 10,
        step: .01,
        default: 1
      }],
      passes: [{
        key: "exposure",
        glsl: o0,
        hdrGlsl: os(o0),
        uniforms: e => ol(t => {
          t[20] = l3(e.channels), t[21] = l3(e.exposure), t[22] = l3(e.offset), t[23] = "number" == typeof e.gamma ? e.gamma : 1, t[24] = l3(e.redExposure), t[25] = l3(e.redOffset), t[26] = "number" == typeof e.redGamma ? e.redGamma : 1, t[27] = l3(e.greenExposure), t[28] = l3(e.greenOffset), t[29] = "number" == typeof e.greenGamma ? e.greenGamma : 1, t[30] = l3(e.blueExposure), t[31] = l3(e.blueOffset), t[0] = "number" == typeof e.blueGamma ? e.blueGamma : 1;
        })
      }]
    }, {
      id: "hue-saturation",
      name: "Hue/Saturation",
      category: "Color",
      params: [{
        id: "hue",
        name: "Hue",
        type: "number",
        min: -180,
        max: 180,
        step: 1,
        default: 0
      }, {
        id: "saturation",
        name: "Saturation",
        type: "number",
        min: -100,
        max: 100,
        step: 1,
        default: 0
      }, {
        id: "lightness",
        name: "Lightness",
        type: "number",
        min: -100,
        max: 100,
        step: 1,
        default: 0
      }],
      passes: [{
        key: "hue-saturation",
        glsl: o1,
        hdrGlsl: os(o1),
        uniforms: e => ol(t => {
          t[20] = l3(e.hue), t[21] = l3(e.saturation), t[22] = l3(e.lightness);
        })
      }]
    }, {
      id: "glow",
      name: "Glow",
      category: "Stylize",
      padded: !0,
      params: [l6, {
        id: "threshold",
        name: "Threshold",
        type: "number",
        min: 0,
        max: 1,
        step: .01,
        default: .5
      }, {
        id: "radius",
        name: "Radius",
        type: "number",
        min: 0,
        max: 2e3,
        step: .5,
        default: 24
      }, {
        id: "exposure",
        name: "Exposure",
        type: "number",
        min: -10,
        max: 20,
        step: .05,
        default: 0
      }, {
        id: "intensity",
        name: "Intensity",
        type: "number",
        min: 0,
        max: 50,
        step: .05,
        default: 1
      }, {
        id: "falloff",
        name: "Falloff",
        type: "number",
        min: .05,
        max: 1,
        step: .01,
        default: .5
      }, {
        id: "softKnee",
        name: "Threshold Softness",
        type: "number",
        min: 0,
        max: 1,
        step: .01,
        default: .5
      }, {
        id: "saturation",
        name: "Glow Saturation",
        type: "number",
        min: 0,
        max: 200,
        step: 1,
        unit: "%",
        default: 100
      }, {
        id: "glowOnly",
        name: "Glow Only",
        type: "checkbox",
        default: 0
      }],
      passes: []
    }, {
      id: "patterned-noise",
      name: "Patterned Noise",
      category: "Stylize",
      params: [{
        id: "amount",
        name: "Amount",
        type: "number",
        min: 0,
        max: 100,
        step: 1,
        default: 20
      }, {
        id: "seed",
        name: "Evolution",
        type: "number",
        min: -1e5,
        max: 1e5,
        step: 1,
        default: 0
      }],
      passes: [{
        key: "noise",
        glsl: o2,
        uniforms: e => ol(t => {
          t[20] = l3(e.amount), t[21] = l3(e.seed);
        })
      }]
    }, {
      id: "pixelize",
      name: "Pixelize",
      category: "Stylize",
      params: [{
        id: "size",
        name: "Cell Size",
        type: "number",
        min: 1,
        max: 2e3,
        step: 1,
        default: 16
      }, {
        id: "sharpColors",
        name: "Sharp Colors",
        type: "checkbox",
        default: 0
      }, {
        id: "repeatEdge",
        name: "Repeat Edge Pixels",
        type: "checkbox",
        default: 0
      }],
      passes: [{
        key: "pixelate",
        glsl: o5,
        contentSpace: !0,
        uniforms: e => ol(t => {
          t[20] = l3(e.size), t[21] = l3(e.sharpColors), t[22] = l3(e.repeatEdge);
        })
      }]
    }, {
      id: "sand",
      name: "Particles",
      aliases: ["Sand"],
      category: "Stylize",
      params: [{
        id: "mode",
        name: "Mode",
        type: "enum",
        options: ["Grains", "Layer Instances"],
        default: 0
      }, {
        id: "shape",
        name: "Shape",
        type: "enum",
        options: ["Square", "Circle", "Diamond", "Triangle", "Pentagon", "Hexagon"],
        default: 1,
        showIf: {
          param: "mode",
          equals: 0
        }
      }, {
        id: "instanceLayer",
        name: "Instance Layer",
        type: "layer",
        default: "",
        showIf: {
          param: "mode",
          equals: 1
        }
      }, {
        id: "distribution",
        name: "Distribution",
        type: "enum",
        options: ["Grid", "Diagonal", "Hexagonal"],
        default: 0
      }, {
        id: "size",
        name: "Cell Size",
        type: "number",
        min: 1,
        max: 2e3,
        step: .1,
        default: 16,
        perPixel: .1
      }, {
        id: "shapeSize",
        name: "Grain Size",
        type: "number",
        min: 0,
        max: 400,
        step: .1,
        default: 85,
        perPixel: .25
      }, {
        id: "density",
        name: "Density",
        type: "number",
        min: 0,
        max: 100,
        step: 1,
        default: 100
      }, {
        id: "seed",
        name: "Seed",
        type: "number",
        min: 0,
        max: 1e3,
        step: 1,
        default: 0,
        integer: !0
      }, {
        id: "mapSource",
        name: "Map Source",
        type: "enum",
        options: ["Noise", "Layer Map"],
        default: 0
      }, {
        id: "noiseScale",
        name: "Noise Scale",
        type: "number",
        min: 1,
        max: 100,
        step: .1,
        default: 1,
        perPixel: .1,
        showIf: {
          param: "mapSource",
          equals: 0
        }
      }, {
        id: "evolution",
        name: "Evolution",
        type: "number",
        step: 1,
        default: 0,
        showIf: {
          param: "mapSource",
          equals: 0
        }
      }, {
        id: "randomMapLayer",
        name: "Map Layer",
        type: "layer",
        default: "",
        showIf: {
          param: "mapSource",
          equals: 1
        }
      }, {
        id: "mapChannel",
        name: "Map Channel",
        type: "enum",
        options: ["Luminance", "Red", "Green", "Blue", "Alpha"],
        default: 0,
        showIf: {
          param: "mapSource",
          equals: 1
        }
      }, {
        id: "randPosition",
        name: "Position",
        type: "vec2",
        min: 0,
        max: 4e3,
        step: 1,
        default: {
          x: 0,
          y: 0
        },
        perPixel: 2,
        noPointControl: !0,
        signedIf: {
          param: "mapSource",
          equals: 1
        }
      }, {
        id: "randScale",
        name: "Scale",
        type: "number",
        min: 0,
        max: 2e4,
        step: 1,
        default: 0,
        perPixel: .5,
        signedIf: {
          param: "mapSource",
          equals: 1
        }
      }, {
        id: "randRotation",
        name: "Rotation",
        type: "number",
        min: 0,
        max: 36e4,
        step: 1,
        default: 0,
        perPixel: 18,
        signedIf: {
          param: "mapSource",
          equals: 1
        }
      }, {
        id: "randOpacity",
        name: "Opacity",
        type: "number",
        min: 0,
        max: 100,
        step: 1,
        default: 0,
        signedIf: {
          param: "mapSource",
          equals: 1
        }
      }, {
        id: "sharpColors",
        name: "Sharp Colors",
        type: "checkbox",
        default: 1,
        showIf: {
          param: "mode",
          equals: 0
        }
      }, {
        id: "repeatEdge",
        name: "Repeat Edge Pixels",
        type: "checkbox",
        default: 0
      }],
      passes: [{
        key: "sand",
        glsl: o4,
        contentSpace: !0,
        mapLayerParam: "instanceLayer",
        mapLayerOptional: !0,
        secondaryMapLayer: {
          param: "randomMapLayer",
          gate: {
            param: "mapSource",
            equals: 1
          },
          flagsSlot: 30,
          availableBit: 8
        },
        mapLayerGate: {
          param: "mode",
          equals: 1
        },
        mapLayerRectSlot: 16,
        mapLayerPositionIndependent: !0,
        mapLayerTightRect: !0,
        uniforms: e => ol(t => {
          t[20] = l3(e.size), t[21] = l3(e.shape), t[22] = l3(e.shapeSize), t[23] = l3(e.distribution);
          let r = l5(e.randPosition);
          t[24] = r.x, t[8] = r.y, t[9] = l3(e.mapChannel), t[25] = l3(e.randScale), t[26] = l3(e.randRotation), t[27] = l3(e.randOpacity), t[28] = l3(e.evolution), t[29] = l3(e.seed);
          let a = "number" == typeof e.sharpColors ? e.sharpColors : 1;
          t[30] = l3(e.repeatEdge) > .5 | 2 * (a > .5) | 4 * (1 === Math.round(l3(e.mapSource))), t[31] = "number" == typeof e.noiseScale && Number.isFinite(e.noiseScale) ? Math.max(1, e.noiseScale) : 1, t[12] = l3(e.mode), t[13] = "number" == typeof e.density ? e.density : 100, t[14] = l3(e._instanceIndex), t[15] = "number" == typeof e._instanceCount ? e._instanceCount : 1, t[16] = 0, t[17] = 0, t[18] = 0, t[19] = 0;
        })
      }]
    }, {
      id: "chromatic-aberration",
      name: "Dispersion",
      category: "Stylize",
      padded: !0,
      params: [l6, {
        id: "mode",
        name: "Mode",
        type: "enum",
        options: ["Zoom", "Linear", "Radial"],
        default: 0
      }, {
        id: "amount",
        name: "Amount",
        type: "number",
        min: 0,
        max: 1e3,
        step: .1,
        default: 2
      }, {
        id: "angle",
        name: "Linear Angle",
        type: "number",
        min: 0,
        max: 360,
        step: 1,
        default: 0
      }, {
        id: "center",
        name: "Dispersion Center",
        type: "vec2",
        default: {
          x: 0,
          y: 0
        },
        showIf: {
          param: "mode",
          notEquals: 1
        }
      }, {
        id: "distortion",
        name: "Lens Distortion",
        type: "number",
        min: -1,
        max: 1,
        step: .01,
        default: 0
      }, {
        id: "repeatEdge",
        name: "Repeat Edge Pixels",
        type: "checkbox",
        default: 0
      }, {
        id: "color1",
        name: "Color 1",
        type: "color",
        default: {
          r: 1,
          g: 0,
          b: 0,
          a: 1
        }
      }, {
        id: "color2",
        name: "Color 2",
        type: "color",
        default: {
          r: 0,
          g: 1,
          b: 0,
          a: 1
        }
      }, {
        id: "color3",
        name: "Color 3",
        type: "color",
        default: {
          r: 0,
          g: 0,
          b: 1,
          a: 1
        }
      }],
      passes: [{
        key: "dispersion",
        glsl: o6,
        contentSpace: !0,
        uniforms: e => ol(t => {
          t[20] = l3(e.distortion), t[21] = l3(e.mode);
          let r = Math.max(0, l3(e.amount));
          t[22] = r, t[23] = l3(e.angle), t[24] = Math.min(256, Math.max(3, Math.ceil((5 + 4 * Math.sqrt(r)) * l8(e.quality)))), t[25] = l3(e.repeatEdge);
          let a = l5(e.center);
          t[26] = a.x, t[27] = a.y;
          let i = l4(e.color1, {
              r: 1,
              g: 0,
              b: 0,
              a: 1
            }),
            n = l4(e.color2, {
              r: 0,
              g: 1,
              b: 0,
              a: 1
            }),
            o = l4(e.color3, {
              r: 0,
              g: 0,
              b: 1,
              a: 1
            });
          t[12] = i.r, t[13] = i.g, t[14] = i.b, t[16] = n.r, t[17] = n.g, t[18] = n.b, t[28] = o.r, t[29] = o.g, t[30] = o.b;
        })
      }]
    }, {
      id: "vignette",
      name: "Vignette",
      category: "Stylize",
      params: [{
        id: "amount",
        name: "Amount",
        type: "number",
        min: 0,
        max: 100,
        step: 1,
        default: 60
      }, {
        id: "softness",
        name: "Softness",
        type: "number",
        min: 1,
        max: 100,
        step: 1,
        default: 50
      }],
      passes: [{
        key: "vignette",
        glsl: o7,
        contentSpace: !0,
        uniforms: e => ol(t => {
          t[20] = l3(e.amount), t[21] = l3(e.softness);
        })
      }]
    }, {
      id: "levels",
      name: "Levels",
      category: "Color",
      params: [{
        id: "inBlack",
        name: "Input Black",
        type: "number",
        min: 0,
        max: 1,
        step: .01,
        default: 0,
        track: le
      }, {
        id: "inWhite",
        name: "Input White",
        type: "number",
        min: 0,
        max: 1,
        step: .01,
        default: 1,
        track: le
      }, {
        id: "gamma",
        name: "Gamma",
        type: "number",
        min: .1,
        max: 4,
        step: .01,
        default: 1,
        track: li
      }, {
        id: "outBlack",
        name: "Output Black",
        type: "number",
        min: 0,
        max: 1,
        step: .01,
        default: 0,
        track: le
      }, {
        id: "outWhite",
        name: "Output White",
        type: "number",
        min: 0,
        max: 1,
        step: .01,
        default: 1,
        track: le
      }],
      passes: [{
        key: "levels",
        glsl: ln,
        hdrGlsl: os(ln),
        uniforms: e => ol(t => {
          t[20] = l3(e.inBlack), t[21] = l3(e.inWhite), t[22] = l3(e.gamma), t[23] = l3(e.outBlack), t[24] = l3(e.outWhite);
        })
      }]
    }, {
      id: "edge-detect",
      name: "Find Edges",
      category: "Stylize",
      params: [{
        id: "invert",
        name: "Invert",
        type: "checkbox",
        default: 0
      }, {
        id: "blend",
        name: "Blend With Original",
        type: "number",
        min: 0,
        max: 100,
        step: 1,
        default: 0
      }],
      passes: [{
        key: "edge-detect",
        glsl: oP,
        uniforms: e => ol(t => {
          t[20] = l3(e.invert), t[21] = l3(e.blend);
        })
      }]
    }, {
      id: "drop-shadow",
      name: "Drop Shadow",
      category: "Lighting",
      padded: !0,
      params: [l6, {
        id: "shadowColor",
        name: "Shadow Color",
        type: "color",
        default: {
          r: 0,
          g: 0,
          b: 0,
          a: 1
        }
      }, {
        id: "opacity",
        name: "Opacity",
        type: "number",
        min: 0,
        max: 100,
        step: 1,
        default: 50
      }, {
        id: "direction",
        name: "Direction",
        type: "number",
        min: -360,
        max: 360,
        step: 1,
        default: 135
      }, {
        id: "distance",
        name: "Distance",
        type: "number",
        min: 0,
        max: 4e3,
        step: 1,
        default: 5
      }, {
        id: "softness",
        name: "Softness",
        type: "number",
        min: 0,
        max: 2e3,
        step: .5,
        default: 0
      }, sa, {
        id: "shadowOnly",
        name: "Shadow Only",
        type: "checkbox",
        default: 0
      }],
      passes: [{
        key: "drop-shadow",
        glsl: oA,
        uniforms: e => ol(t => {
          let r = l4(e.shadowColor, {
            r: 0,
            g: 0,
            b: 0,
            a: 1
          });
          t[20] = "number" == typeof e.opacity ? e.opacity : 50, t[21] = "number" == typeof e.direction ? e.direction : 135, t[22] = l3(e.distance), t[23] = l3(e.softness), t[24] = l3(e.shadowOnly), t[25] = sr(e.blend), t[26] = l7(e.quality), t[12] = r.r, t[13] = r.g, t[14] = r.b;
        })
      }]
    }, {
      id: "inner-shadow",
      name: "Inner Shadow",
      category: "Lighting",
      params: [l6, {
        id: "shadowColor",
        name: "Shadow Color",
        type: "color",
        default: {
          r: 0,
          g: 0,
          b: 0,
          a: 1
        }
      }, {
        id: "opacity",
        name: "Opacity",
        type: "number",
        min: 0,
        max: 100,
        step: 1,
        default: 50
      }, {
        id: "direction",
        name: "Direction",
        type: "number",
        min: -360,
        max: 360,
        step: 1,
        default: 135
      }, {
        id: "distance",
        name: "Distance",
        type: "number",
        min: 0,
        max: 4e3,
        step: 1,
        default: 5
      }, {
        id: "softness",
        name: "Softness",
        type: "number",
        min: 0,
        max: 2e3,
        step: .5,
        default: 10
      }, sa, {
        id: "shadowOnly",
        name: "Shadow Only",
        type: "checkbox",
        default: 0
      }],
      passes: [{
        key: "inner-shadow",
        glsl: ow,
        uniforms: e => ol(t => {
          let r = l4(e.shadowColor, {
            r: 0,
            g: 0,
            b: 0,
            a: 1
          });
          t[20] = "number" == typeof e.opacity ? e.opacity : 50, t[21] = "number" == typeof e.direction ? e.direction : 135, t[22] = l3(e.distance), t[23] = "number" == typeof e.softness ? e.softness : 10, t[24] = l3(e.shadowOnly), t[25] = sr(e.blend), t[26] = l7(e.quality), t[12] = r.r, t[13] = r.g, t[14] = r.b;
        })
      }]
    }, {
      id: "long-shadow",
      name: "Long Shadow",
      category: "Lighting",
      padded: !0,
      params: [{
        id: "shadowColor",
        name: "Shadow Color",
        type: "color",
        default: {
          r: 0,
          g: 0,
          b: 0,
          a: 1
        }
      }, {
        id: "opacity",
        name: "Opacity",
        type: "number",
        min: 0,
        max: 100,
        step: 1,
        default: 75
      }, {
        id: "direction",
        name: "Direction",
        type: "number",
        min: -360,
        max: 360,
        step: 1,
        default: 135
      }, {
        id: "length",
        name: "Length",
        type: "number",
        min: 0,
        max: 2e3,
        step: 1,
        default: 100
      }, {
        id: "fade",
        name: "Fade Out",
        type: "checkbox",
        default: 0
      }, sa, {
        id: "shadowOnly",
        name: "Shadow Only",
        type: "checkbox",
        default: 0
      }],
      passes: [{
        key: "long-shadow",
        glsl: o_,
        uniforms: e => ol(t => {
          let r = l4(e.shadowColor, {
            r: 0,
            g: 0,
            b: 0,
            a: 1
          });
          t[20] = "number" == typeof e.opacity ? e.opacity : 75, t[21] = "number" == typeof e.direction ? e.direction : 135, t[22] = "number" == typeof e.length ? e.length : 100, t[23] = l3(e.fade), t[24] = l3(e.shadowOnly), t[25] = sr(e.blend), t[12] = r.r, t[13] = r.g, t[14] = r.b;
        })
      }]
    }, {
      id: "emboss",
      name: "Bevel & Emboss",
      category: "Stylize",
      padded: !0,
      params: [{
        ...l6,
        default: 3
      }, {
        id: "direction",
        name: "Direction",
        type: "enum",
        options: ["Up", "Down"],
        default: 0
      }, {
        id: "size",
        name: "Size",
        type: "number",
        min: 0,
        max: 100,
        step: .5,
        default: 5
      }, {
        id: "depth",
        name: "Depth",
        type: "number",
        min: 0,
        max: 1e3,
        step: 1,
        default: 100
      }, {
        id: "soften",
        name: "Soften",
        type: "number",
        min: 0,
        max: 50,
        step: .5,
        default: 0
      }, {
        id: "azimuth",
        name: "Azimuth",
        type: "number",
        min: -360,
        max: 360,
        step: 1,
        default: 135
      }, {
        id: "elevation",
        name: "Elevation",
        type: "number",
        min: 0,
        max: 90,
        step: 1,
        default: 45
      }, {
        id: "highlightColor",
        name: "Highlight Color",
        type: "color",
        default: {
          r: 1,
          g: 1,
          b: 1,
          a: 1
        }
      }, {
        id: "highlightOpacity",
        name: "Highlight Opacity",
        type: "number",
        min: 0,
        max: 100,
        step: 1,
        default: 75
      }, {
        id: "shadowColor",
        name: "Shadow Color",
        type: "color",
        default: {
          r: 0,
          g: 0,
          b: 0,
          a: 1
        }
      }, {
        id: "shadowOpacity",
        name: "Shadow Opacity",
        type: "number",
        min: 0,
        max: 100,
        step: 1,
        default: 75
      }],
      passes: [{
        key: "emboss",
        glsl: oC,
        uniforms: e => ol(t => {
          let r = l4(e.highlightColor, {
              r: 1,
              g: 1,
              b: 1,
              a: 1
            }),
            a = l4(e.shadowColor, {
              r: 0,
              g: 0,
              b: 0,
              a: 1
            });
          t[20] = 2, t[21] = "number" == typeof e.size ? e.size : 5, t[22] = "number" == typeof e.depth ? e.depth : 100, t[23] = l3(e.soften), t[24] = "number" == typeof e.azimuth ? e.azimuth : 135, t[25] = "number" == typeof e.elevation ? e.elevation : 45, t[26] = "number" == typeof e.highlightOpacity ? e.highlightOpacity : 75, t[27] = "number" == typeof e.shadowOpacity ? e.shadowOpacity : 75, t[28] = l3(e.direction), t[29] = l8(e.quality), t[12] = r.r, t[13] = r.g, t[14] = r.b, t[16] = a.r, t[17] = a.g, t[18] = a.b;
        })
      }]
    }, {
      id: "bulge",
      name: "Bulge",
      category: "Distort",
      padded: !0,
      params: [{
        id: "hRadius",
        name: "Horizontal Radius",
        type: "number",
        min: 1,
        max: 4e3,
        step: 1,
        default: 200
      }, {
        id: "vRadius",
        name: "Vertical Radius",
        type: "number",
        min: 1,
        max: 4e3,
        step: 1,
        default: 200
      }, {
        id: "center",
        name: "Bulge Center",
        type: "vec2",
        default: {
          x: 0,
          y: 0
        }
      }, {
        id: "height",
        name: "Bulge Height",
        type: "number",
        min: -4,
        max: 4,
        step: .05,
        default: 1
      }, {
        id: "taper",
        name: "Taper Radius",
        type: "number",
        min: 0,
        max: 1e3,
        step: 1,
        default: 0
      }, {
        id: "roundness",
        name: "Roundness",
        type: "number",
        min: 0,
        max: 100,
        step: 1,
        default: 100
      }, {
        id: "antialias",
        name: "Antialiasing",
        type: "enum",
        options: ["Low", "High"],
        default: 0
      }, {
        id: "pinEdges",
        name: "Pin All Edges",
        type: "checkbox",
        default: 0
      }],
      passes: [{
        key: "bulge",
        glsl: oN,
        layerSpace: !0,
        uniforms: e => ol(t => {
          let r = l5(e.center);
          t[20] = l3(e.hRadius), t[21] = l3(e.vRadius), t[22] = "number" == typeof e.height ? e.height : 1, t[23] = l3(e.taper), t[24] = r.x, t[25] = r.y, t[26] = l3(e.antialias), t[27] = l3(e.pinEdges), t[28] = "number" == typeof e.roundness ? e.roundness : 100;
        })
      }]
    }, {
      id: "bend",
      name: "Bend",
      category: "Distort",
      padded: !0,
      params: [{
        id: "bend",
        name: "Bend",
        type: "number",
        min: -360,
        max: 360,
        step: .5,
        default: 0
      }, {
        id: "start",
        name: "Start",
        type: "vec2",
        default: {
          x: 0,
          y: 150
        }
      }, {
        id: "end",
        name: "End",
        type: "vec2",
        default: {
          x: 0,
          y: -150
        }
      }, {
        id: "prestart",
        name: "Render Prestart",
        type: "enum",
        options: ["None", "Static", "Bend", "Mirror"],
        default: 2
      }, {
        id: "distort",
        name: "Distort",
        type: "enum",
        options: ["Legal", "Extended"],
        default: 0
      }],
      passes: [{
        key: "cc-bend-it",
        glsl: oB,
        layerSpace: !0,
        uniforms: e => ol(t => {
          let r = l5(e.start),
            a = l5(e.end);
          t[20] = l3(e.bend), t[21] = l3(e.prestart), t[22] = l3(e.distort), t[24] = r.x, t[25] = r.y, t[26] = a.x, t[27] = a.y;
        })
      }]
    }, {
      id: "fisheye",
      name: "Fisheye",
      category: "Distort",
      padded: !0,
      params: [{
        id: "center",
        name: "Center",
        type: "vec2",
        default: {
          x: 0,
          y: 0
        }
      }, {
        id: "size",
        name: "Size",
        type: "number",
        min: .1,
        max: 500,
        step: .5,
        default: 50
      }, {
        id: "convergence",
        name: "Convergence",
        type: "number",
        min: -200,
        max: 200,
        step: .5,
        default: 100
      }],
      passes: [{
        key: "cc-lens",
        glsl: oF,
        layerSpace: !0,
        uniforms: e => ol(t => {
          let r = l5(e.center);
          t[20] = l3(e.size), t[21] = l3(e.convergence), t[24] = r.x, t[25] = r.y;
        })
      }]
    }, {
      id: "mosaic",
      name: "Replicate",
      category: "Distort",
      padded: !0,
      params: [{
        id: "scale",
        name: "Scale",
        type: "number",
        min: 1,
        max: 100,
        step: .5,
        default: 100
      }, {
        id: "center",
        name: "Center",
        type: "vec2",
        default: {
          x: 0,
          y: 0
        }
      }, {
        id: "blend",
        name: "Blend w. Original",
        type: "number",
        min: 0,
        max: 100,
        step: 1,
        default: 0
      }],
      passes: [{
        key: "cc-tiler",
        glsl: oD,
        layerSpace: !0,
        uniforms: e => ol(t => {
          let r = l5(e.center);
          t[20] = l3(e.scale) || 100, t[21] = l3(e.blend), t[24] = r.x, t[25] = r.y;
        })
      }]
    }, {
      id: "warp",
      name: "Warp",
      category: "Distort",
      padded: !0,
      params: [{
        id: "style",
        name: "Warp Style",
        type: "enum",
        options: ["Arc", "Arc Lower", "Arc Upper", "Arch", "Bulge", "Shell Lower", "Shell Upper", "Flag", "Wave", "Rise", "FishEye", "Inflate", "Twist", "Squeeze"],
        default: 0
      }, {
        id: "axis",
        name: "Warp Axis",
        type: "enum",
        options: ["Horizontal", "Vertical"],
        default: 0
      }, {
        id: "bend",
        name: "Bend",
        type: "number",
        min: -1e3,
        max: 1e3,
        step: 1,
        default: 50,
        perPixel: 1
      }, {
        id: "hDist",
        name: "Horizontal Distortion",
        type: "number",
        min: -100,
        max: 100,
        step: 1,
        default: 0
      }, {
        id: "vDist",
        name: "Vertical Distortion",
        type: "number",
        min: -100,
        max: 100,
        step: 1,
        default: 0
      }],
      passes: [{
        key: "warp",
        glsl: oj,
        layerSpace: !0,
        uniforms: e => ol(t => {
          t[20] = l3(e.style), t[21] = l3(e.axis), t[22] = "number" == typeof e.bend ? e.bend : 50, t[23] = l3(e.hDist), t[24] = l3(e.vDist);
        })
      }]
    }, {
      id: "mirror",
      name: "Mirror",
      category: "Distort",
      padded: !0,
      params: [{
        id: "center",
        name: "Reflection Center",
        type: "vec2",
        default: {
          x: 0,
          y: 0
        }
      }, {
        id: "angle",
        name: "Reflection Angle",
        type: "number",
        min: -360,
        max: 360,
        step: 1,
        default: 0
      }],
      passes: [{
        key: "mirror",
        glsl: oX,
        layerSpace: !0,
        uniforms: e => ol(t => {
          let r = l5(e.center);
          t[20] = l3(e.angle), t[24] = r.x, t[25] = r.y;
        })
      }]
    }, {
      id: "polar-coords",
      name: "Polar Coordinates",
      category: "Distort",
      padded: !0,
      params: [{
        id: "interpolation",
        name: "Interpolation",
        type: "number",
        min: 0,
        max: 100,
        step: .5,
        default: 0
      }, {
        id: "conversion",
        name: "Type of Conversion",
        type: "enum",
        options: ["Rect to Polar", "Polar to Rect"],
        default: 0
      }],
      passes: [{
        key: "polar-coords",
        glsl: oW,
        layerSpace: !0,
        uniforms: e => ol(t => {
          t[20] = l3(e.interpolation), t[21] = l3(e.conversion);
        })
      }]
    }, {
      id: "basic-3d",
      name: "Basic 3D",
      category: "Distort",
      padded: !0,
      params: [{
        id: "pitch",
        name: "Pitch",
        type: "number",
        step: 1,
        perPixel: 1,
        default: 0
      }, {
        id: "yaw",
        name: "Yaw",
        type: "number",
        step: 1,
        perPixel: 1,
        default: 0
      }, {
        id: "roll",
        name: "Roll",
        type: "number",
        step: 1,
        perPixel: 1,
        default: 0
      }, {
        id: "perspective",
        name: "Perspective",
        type: "number",
        min: 0,
        max: 100,
        step: 1,
        default: 50
      }],
      passes: [{
        key: "basic-3d",
        glsl: oH,
        layerSpace: !0,
        uniforms: e => ol(t => {
          t[20] = l3(e.pitch), t[21] = l3(e.yaw), t[22] = l3(e.roll), t[23] = "number" == typeof e.perspective ? e.perspective : 50;
        })
      }]
    }, {
      id: "corner-pin",
      name: "Corner Pin",
      category: "Distort",
      padded: !0,
      params: [{
        id: "upperLeft",
        name: "Upper Left",
        type: "vec2",
        default: {
          x: 0,
          y: 0
        }
      }, {
        id: "upperRight",
        name: "Upper Right",
        type: "vec2",
        default: {
          x: 0,
          y: 0
        }
      }, {
        id: "lowerLeft",
        name: "Lower Left",
        type: "vec2",
        default: {
          x: 0,
          y: 0
        }
      }, {
        id: "lowerRight",
        name: "Lower Right",
        type: "vec2",
        default: {
          x: 0,
          y: 0
        }
      }],
      passes: [{
        key: "corner-pin",
        glsl: oY,
        layerSpace: !0,
        uniforms: e => ol(t => {
          let r = l5(e.upperLeft),
            a = l5(e.upperRight),
            i = l5(e.lowerLeft),
            n = l5(e.lowerRight);
          t[20] = r.x, t[21] = r.y, t[22] = a.x, t[23] = a.y, t[24] = i.x, t[25] = i.y, t[26] = n.x, t[27] = n.y;
        })
      }]
    }, {
      id: "ripple",
      name: "Ripple",
      category: "Distort",
      padded: !0,
      params: [{
        id: "radius",
        name: "Radius",
        type: "number",
        min: 0,
        max: 100,
        step: .5,
        default: 30
      }, {
        id: "center",
        name: "Center",
        type: "vec2",
        default: {
          x: 0,
          y: 0
        }
      }, {
        id: "conversion",
        name: "Type of Conversion",
        type: "enum",
        options: ["Symmetric", "Asymmetric"],
        default: 1
      }, {
        id: "width",
        name: "Wave Width",
        type: "number",
        min: 1,
        max: 500,
        step: 1,
        default: 20
      }, {
        id: "height",
        name: "Wave Height",
        type: "number",
        min: 0,
        max: 500,
        step: 1,
        default: 20
      }, {
        id: "phase",
        name: "Ripple Phase",
        type: "number",
        min: -3600,
        max: 3600,
        step: 1,
        default: 0
      }],
      passes: [{
        key: "ripple",
        glsl: oq,
        layerSpace: !0,
        uniforms: e => ol(t => {
          let r = l5(e.center);
          t[20] = "number" == typeof e.radius ? e.radius : 30, t[21] = "number" == typeof e.width ? e.width : 20, t[22] = "number" == typeof e.height ? e.height : 20, t[23] = l3(e.phase), t[24] = "number" == typeof e.conversion ? e.conversion : 1, t[25] = r.x, t[26] = r.y;
        })
      }]
    }, {
      id: "wave-distort",
      name: "Wave Warp",
      category: "Distort",
      padded: !0,
      params: [{
        id: "waveType",
        name: "Wave Type",
        type: "enum",
        options: ["Sine", "Square", "Triangle", "Sawtooth", "Circle", "Semicircle", "Uneven Squares", "Noise", "Smooth Noise"],
        default: 0
      }, {
        id: "height",
        name: "Amplitude",
        type: "number",
        min: 0,
        max: 500,
        step: 1,
        default: 10
      }, {
        id: "width",
        name: "Wavelength",
        type: "number",
        min: 1,
        max: 1e3,
        step: 1,
        default: 40
      }, {
        id: "direction",
        name: "Direction",
        type: "number",
        min: -360,
        max: 360,
        step: 1,
        default: 90
      }, {
        id: "pinning",
        name: "Pinning",
        type: "enum",
        options: ["None", "All Edges", "Top Edge", "Bottom Edge", "Left Edge", "Right Edge", "Horizontal Edges", "Vertical Edges"],
        default: 0
      }, {
        id: "phase",
        name: "Phase",
        type: "number",
        min: -3600,
        max: 3600,
        step: 1,
        default: 0
      }],
      passes: [{
        key: "wave",
        glsl: lo,
        layerSpace: !0,
        uniforms: e => ol(t => {
          t[20] = l3(e.waveType), t[21] = "number" == typeof e.height ? e.height : 10, t[22] = Math.max(1, "number" == typeof e.width ? e.width : 40), t[23] = "number" == typeof e.direction ? e.direction : 90, t[24] = l3(e.pinning), t[25] = l3(e.phase);
        })
      }]
    }, {
      id: "turbulent-displace",
      name: "Turbulence",
      category: "Distort",
      padded: !0,
      params: [{
        id: "amount",
        name: "Amount",
        type: "number",
        min: -500,
        max: 500,
        step: 1,
        default: 50
      }, {
        id: "size",
        name: "Size",
        type: "number",
        min: 2,
        max: 1e3,
        step: 1,
        default: 100
      }, {
        id: "aspectRatio",
        name: "Aspect Ratio",
        type: "number",
        min: .2,
        max: 4,
        step: .01,
        default: 1
      }, {
        id: "offset",
        name: "Offset (Turbulence)",
        type: "vec2",
        noPointControl: !0,
        default: {
          x: 0,
          y: 0
        }
      }, {
        id: "complexity",
        name: "Complexity",
        type: "number",
        min: 1,
        max: 6,
        step: .1,
        default: 1
      }, {
        id: "evolution",
        name: "Evolution",
        type: "number",
        min: -36e3,
        max: 36e3,
        step: 1,
        default: 0
      }, {
        id: "seed",
        name: "Random Seed",
        type: "number",
        min: 0,
        max: 1e3,
        step: 1,
        default: 0,
        integer: !0
      }, {
        id: "pinning",
        name: "Pinning",
        type: "enum",
        options: ["None", "Pin All Edges", "Top Edge", "Bottom Edge", "Left Edge", "Right Edge", "Horizontal Edges", "Vertical Edges"],
        default: 0
      }],
      passes: [{
        key: "turbulent-displace",
        glsl: ll,
        layerSpace: !0,
        uniforms: e => ol(t => {
          let r = l5(e.offset);
          t[20] = "number" == typeof e.amount ? e.amount : 50, t[21] = "number" == typeof e.size ? e.size : 100, t[22] = "number" == typeof e.complexity ? e.complexity : 1, t[23] = l3(e.evolution), t[24] = "number" == typeof e.pinning ? e.pinning : 0, t[25] = r.x, t[26] = r.y, t[27] = l3(e.seed), t[28] = "number" == typeof e.aspectRatio ? e.aspectRatio : 1;
        })
      }]
    }, {
      id: "displacement-map",
      name: "Displacement Map",
      category: "Distort",
      padded: !0,
      params: [{
        id: "mapLayer",
        name: "Map Layer",
        type: "layer",
        default: ""
      }, {
        id: "mode",
        name: "Displace By",
        type: "enum",
        options: ["Transform", "Zoom"],
        default: 0
      }, {
        id: "hChannel",
        name: "Horizontal Source",
        type: "enum",
        options: ["Red", "Green", "Blue", "Alpha", "Luminance", "Off"],
        default: 0,
        showIf: {
          param: "mode",
          equals: 0
        }
      }, {
        id: "vChannel",
        name: "Vertical Source",
        type: "enum",
        options: ["Red", "Green", "Blue", "Alpha", "Luminance", "Off"],
        default: 1,
        showIf: {
          param: "mode",
          equals: 0
        }
      }, {
        id: "maxDisp",
        name: "Max Displacement",
        type: "vec2",
        default: {
          x: 5,
          y: 5
        },
        showIf: {
          param: "mode",
          equals: 0
        }
      }, {
        id: "zChannel",
        name: "Depth Source",
        type: "enum",
        options: ["Red", "Green", "Blue", "Alpha", "Luminance", "Off"],
        default: 4,
        showIf: {
          param: "mode",
          equals: 1
        }
      }, {
        id: "zoomAmount",
        name: "Zoom Amount",
        type: "number",
        min: -90,
        max: 90,
        step: .1,
        default: 10,
        showIf: {
          param: "mode",
          equals: 1
        }
      }, {
        id: "zoomCenter",
        name: "Zoom Center",
        type: "vec2",
        default: {
          x: 0,
          y: 0
        },
        showIf: {
          param: "mode",
          equals: 1
        }
      }, {
        id: "wrapPixels",
        name: "Wrap Pixels",
        type: "checkbox",
        default: 0
      }, {
        id: "stretch",
        name: "Parallax",
        type: "checkbox",
        default: 0
      }, {
        id: "buffer",
        name: "Object Buffer",
        type: "number",
        min: 0,
        max: 200,
        step: .5,
        default: 0,
        showIf: {
          param: "stretch",
          equals: 1
        }
      }, {
        ...l6,
        showIf: {
          param: "stretch",
          equals: 1
        }
      }],
      passes: [{
        key: "displacement-map",
        glsl: ls,
        layerSpace: !0,
        mapLayerParam: "mapLayer",
        mapDilateParam: "buffer",
        uniforms: e => ol(t => {
          let r = l5(e.maxDisp, {
              x: "number" == typeof e.maxH ? e.maxH : 5,
              y: "number" == typeof e.maxV ? e.maxV : 5
            }),
            a = l3(e.mode) > .5,
            i = l5(e.zoomCenter, {
              x: 0,
              y: 0
            });
          t[20] = a ? "number" == typeof e.zChannel ? e.zChannel : 4 : l3(e.hChannel), t[21] = r.x, t[22] = "number" == typeof e.vChannel ? e.vChannel : 1, t[23] = r.y, t[24] = l3(e.wrapPixels), t[25] = l3(e.stretch), t[26] = l8(e.quality), t[27] = "number" == typeof e.buffer ? e.buffer : 0, t[28] = +!!a, t[29] = ("number" == typeof e.zoomAmount ? e.zoomAmount : 10) / 100, t[30] = i.x, t[31] = i.y;
        })
      }]
    }, {
      id: "tile-edges",
      name: "Extend",
      category: "Distort",
      padded: !0,
      params: [{
        id: "expandRight",
        name: "Expand Right",
        type: "number",
        min: 0,
        max: 2e3,
        step: 1,
        default: 0
      }, {
        id: "expandLeft",
        name: "Expand Left",
        type: "number",
        min: 0,
        max: 2e3,
        step: 1,
        default: 0
      }, {
        id: "expandDown",
        name: "Expand Down",
        type: "number",
        min: 0,
        max: 2e3,
        step: 1,
        default: 0
      }, {
        id: "expandUp",
        name: "Expand Up",
        type: "number",
        min: 0,
        max: 2e3,
        step: 1,
        default: 0
      }, {
        id: "tiling",
        name: "Tiling",
        type: "enum",
        options: ["Repeat", "Mirror", "Mirror Horizontal", "Mirror Vertical"],
        default: 0
      }, {
        id: "blendBorders",
        name: "Blend Borders",
        type: "number",
        min: 0,
        max: 100,
        step: .5,
        default: 0
      }],
      passes: [{
        key: "cc-repetile",
        glsl: lu,
        layerSpace: !0,
        uniforms: e => ol(t => {
          t[20] = l3(e.expandRight), t[21] = l3(e.expandLeft), t[22] = l3(e.expandDown), t[23] = l3(e.expandUp), t[24] = l3(e.tiling), t[25] = l3(e.blendBorders);
        })
      }]
    }, {
      id: "lens-distortion",
      name: "Lens Distortion",
      category: "Distort",
      padded: !0,
      params: [{
        id: "fov",
        name: "Distortion",
        type: "number",
        min: -178,
        max: 178,
        step: .1,
        default: 46.9
      }, {
        id: "orientation",
        name: "FOV Orientation",
        type: "enum",
        options: ["Horizontal", "Vertical", "Diagonal"],
        default: 1
      }, {
        id: "viewCenter",
        name: "View Center",
        type: "vec2",
        default: {
          x: 0,
          y: 0
        }
      }],
      passes: [{
        key: "optics-compensation",
        glsl: lc,
        layerSpace: !0,
        uniforms: e => ol(t => {
          let r = l5(e.viewCenter);
          t[20] = "number" == typeof e.fov ? e.fov : 46.9, t[21] = "number" == typeof e.orientation ? e.orientation : 1, t[22] = r.x, t[23] = r.y;
        })
      }]
    }, {
      id: "transform-fx",
      name: "Transform",
      category: "Distort",
      padded: !0,
      params: [{
        id: "anchor",
        name: "Anchor Point",
        type: "vec2",
        default: {
          x: 0,
          y: 0
        }
      }, {
        id: "position",
        name: "Position",
        type: "vec2",
        noPointControl: !0,
        default: {
          x: 0,
          y: 0
        }
      }, {
        id: "uniformScale",
        name: "Uniform Scale",
        type: "checkbox",
        default: 1
      }, {
        id: "scale",
        name: "Scale",
        type: "vec2",
        noPointControl: !0,
        linkParam: "uniformScale",
        default: {
          x: 100,
          y: 100
        }
      }, {
        id: "skew",
        name: "Skew",
        type: "number",
        min: -85,
        max: 85,
        step: .1,
        default: 0
      }, {
        id: "skewAxis",
        name: "Skew Axis",
        type: "number",
        min: -360,
        max: 360,
        step: 1,
        default: 0
      }, {
        id: "rotation",
        name: "Rotation",
        type: "number",
        min: -3600,
        max: 3600,
        step: 1,
        default: 0
      }, {
        id: "opacity",
        name: "Opacity",
        type: "number",
        min: 0,
        max: 100,
        step: 1,
        default: 100
      }],
      passes: [{
        key: "transform-fx",
        glsl: ld,
        layerSpace: !0,
        uniforms: e => ol(t => {
          let r = l5(e.anchor),
            a = l5(e.position),
            i = l5(e.scale, {
              x: 100,
              y: 100
            });
          t[20] = r.x, t[21] = r.y, t[22] = a.x, t[23] = a.y, t[24] = i.x, t[25] = i.y, t[26] = l3(e.skew), t[27] = l3(e.skewAxis), t[28] = l3(e.rotation), t[29] = "number" == typeof e.opacity ? e.opacity : 100;
        })
      }]
    }, {
      id: "linear-array",
      name: "Linear Array",
      category: "Stylize",
      padded: !0,
      params: [{
        id: "copies",
        name: "Copies",
        type: "number",
        min: 1,
        max: 512,
        step: 1,
        integer: !0,
        default: 3
      }, {
        id: "offset",
        name: "Offset",
        type: "vec2",
        noPointControl: !0,
        default: {
          x: 120,
          y: 0
        }
      }, {
        id: "rotation",
        name: "Rotation Step",
        type: "number",
        min: -360,
        max: 360,
        step: .5,
        default: 0
      }, {
        id: "scaleStep",
        name: "Scale Step",
        type: "number",
        min: 1,
        max: 400,
        step: .5,
        default: 100
      }, {
        id: "endOpacity",
        name: "End Opacity",
        type: "number",
        min: 0,
        max: 100,
        step: 1,
        default: 100
      }, {
        id: "anchor",
        name: "Anchor Point",
        type: "vec2",
        default: {
          x: 0,
          y: 0
        }
      }, {
        id: "stacking",
        name: "Stacking",
        type: "enum",
        options: ["Original on Top", "Original at Bottom"],
        default: 0
      }],
      passes: [{
        key: "linear-array",
        glsl: lf,
        layerSpace: !0,
        uniforms: e => ol(t => {
          let r = l5(e.offset, {
              x: 120,
              y: 0
            }),
            a = l5(e.anchor);
          t[20] = "number" == typeof e.copies ? e.copies : 3, t[21] = r.x, t[22] = r.y, t[23] = l3(e.rotation), t[24] = "number" == typeof e.scaleStep ? e.scaleStep : 100, t[25] = "number" == typeof e.endOpacity ? e.endOpacity : 100, t[26] = +(0 === Math.round(l3(e.stacking))), t[27] = a.x, t[28] = a.y;
        })
      }]
    }, {
      id: "radial-array",
      name: "Radial Array",
      category: "Stylize",
      padded: !0,
      params: [{
        id: "copies",
        name: "Copies",
        type: "number",
        min: 1,
        max: 512,
        step: 1,
        integer: !0,
        default: 6
      }, {
        id: "center",
        name: "Center",
        type: "vec2",
        default: {
          x: 0,
          y: 0
        }
      }, {
        id: "radius",
        name: "Radius",
        type: "number",
        min: 0,
        max: 4e3,
        step: 1,
        default: 200
      }, {
        id: "autoStep",
        name: "Auto Angle",
        type: "checkbox",
        default: 1
      }, {
        id: "angleStep",
        name: "Angle Step",
        type: "number",
        min: -360,
        max: 360,
        step: .5,
        default: 60
      }, {
        id: "phase",
        name: "Phase",
        type: "number",
        min: -3600,
        max: 3600,
        step: 1,
        default: 0
      }, {
        id: "orient",
        name: "Orient Copies",
        type: "checkbox",
        default: 1
      }, {
        id: "scaleStep",
        name: "Scale Step",
        type: "number",
        min: 1,
        max: 400,
        step: .5,
        default: 100
      }, {
        id: "endOpacity",
        name: "End Opacity",
        type: "number",
        min: 0,
        max: 100,
        step: 1,
        default: 100
      }, {
        id: "stacking",
        name: "Stacking",
        type: "enum",
        options: ["Original on Top", "Original at Bottom"],
        default: 0
      }],
      passes: [{
        key: "radial-array",
        glsl: lm,
        layerSpace: !0,
        uniforms: e => ol(t => {
          let r = l5(e.center);
          t[20] = "number" == typeof e.copies ? e.copies : 6, t[21] = r.x, t[22] = r.y, t[23] = "number" == typeof e.autoStep ? e.autoStep : 1, t[24] = "number" == typeof e.angleStep ? e.angleStep : 60, t[25] = l3(e.phase), t[26] = "number" == typeof e.radius ? e.radius : 200, t[27] = "number" == typeof e.orient ? e.orient : 1, t[28] = "number" == typeof e.scaleStep ? e.scaleStep : 100, t[29] = "number" == typeof e.endOpacity ? e.endOpacity : 100, t[30] = +(0 === Math.round(l3(e.stacking)));
        })
      }]
    }, {
      id: "path-array",
      name: "Path Array",
      category: "Stylize",
      padded: !0,
      params: [{
        id: "pathLayer",
        name: "Path Layer",
        type: "layer",
        layerFilter: "path",
        default: ""
      }, {
        id: "copies",
        name: "Copies",
        type: "number",
        min: 1,
        max: 512,
        step: 1,
        integer: !0,
        default: 8
      }, {
        id: "spacing",
        name: "Spacing",
        type: "enum",
        options: ["Distribute Evenly", "Fixed Distance"],
        default: 0
      }, {
        id: "distance",
        name: "Distance",
        type: "number",
        min: 0,
        max: 4e3,
        step: 1,
        default: 100,
        showIf: {
          param: "spacing",
          equals: 1
        }
      }, {
        id: "offset",
        name: "Offset",
        type: "number",
        min: -1e9,
        max: 1e9,
        step: .1,
        perPixel: 1,
        default: 0
      }, {
        id: "pathOffset",
        name: "Path Offset",
        type: "number",
        min: -1e3,
        max: 1e3,
        step: .5,
        perPixel: 1,
        default: 0
      }, {
        id: "flip",
        name: "Flip Direction",
        type: "checkbox",
        default: 0
      }, {
        id: "orient",
        name: "Orient Copies",
        type: "checkbox",
        default: 1
      }, {
        id: "rotation",
        name: "Rotation",
        type: "number",
        min: -3600,
        max: 3600,
        step: 1,
        default: 0
      }, {
        id: "anchor",
        name: "Anchor Point",
        type: "vec2",
        default: {
          x: 0,
          y: 0
        }
      }, {
        id: "scaleStep",
        name: "Scale Step",
        type: "number",
        min: 1,
        max: 400,
        step: .5,
        default: 100
      }, {
        id: "endOpacity",
        name: "End Opacity",
        type: "number",
        min: 0,
        max: 100,
        step: 1,
        default: 100
      }, {
        id: "stacking",
        name: "Stacking",
        type: "enum",
        options: ["Original on Top", "Original at Bottom"],
        default: 0
      }],
      passes: [{
        key: "path-array",
        glsl: lh,
        layerSpace: !0,
        pathPlacementParam: "pathLayer",
        pathPlacementFlagSlot: 28,
        uniforms: e => ol(t => {
          let r = l5(e.anchor);
          t[20] = "number" == typeof e.copies ? e.copies : 8, t[21] = r.x, t[22] = r.y, t[23] = "number" == typeof e.orient ? e.orient : 1, t[24] = "number" == typeof e.scaleStep ? e.scaleStep : 100, t[25] = "number" == typeof e.endOpacity ? e.endOpacity : 100, t[26] = +(0 === Math.round(l3(e.stacking))), t[27] = l3(e.rotation);
        })
      }]
    }, {
      id: "fill",
      name: "Fill",
      category: "Generate",
      padded: !0,
      params: [{
        id: "fillType",
        name: "Fill Type",
        type: "enum",
        options: ["Solid", "Linear Gradient", "Radial Gradient"],
        default: 0
      }, {
        id: "color",
        name: "Color",
        type: "color",
        default: {
          r: 1,
          g: 0,
          b: 0,
          a: 1
        }
      }, {
        id: "stops",
        name: "Gradient",
        type: "gradient",
        default: [{
          pos: 0,
          color: {
            r: 1,
            g: 1,
            b: 1,
            a: 1
          }
        }, {
          pos: 1,
          color: {
            r: 0,
            g: 0,
            b: 0,
            a: 1
          }
        }]
      }, {
        id: "start",
        name: "Gradient Start",
        type: "vec2",
        default: {
          x: 0,
          y: .5
        }
      }, {
        id: "end",
        name: "Gradient End",
        type: "vec2",
        default: {
          x: 1,
          y: .5
        }
      }, {
        id: "invert",
        name: "Invert Alpha",
        type: "checkbox",
        default: 0
      }],
      passes: [{
        key: "fill",
        glsl: ly,
        contentSpace: !0,
        uniforms: e => ol(t => {
          let r = l3(e.fillType),
            a = l5(e.start, {
              x: 0,
              y: .5
            }),
            i = l5(e.end, {
              x: 1,
              y: .5
            });
          if (t[20] = r, t[21] = l3(e.invert), t[8] = a.x, t[9] = a.y, t[10] = i.x, t[27] = i.y, r < .5) {
            let r = l4(e.color, {
              r: 1,
              g: 0,
              b: 0,
              a: 1
            });
            t[22] = 0, t[12] = r.r, t[13] = r.g, t[14] = r.b, t[15] = r.a;
          } else {
            let r = function (e) {
              let t = (Array.isArray(e) ? e : []).filter(e => e && "number" == typeof e.pos && e.color).slice().sort((e, t) => e.pos - t.pos);
              if (0 === t.length) return [{
                pos: 0,
                color: {
                  r: 1,
                  g: 1,
                  b: 1,
                  a: 1
                }
              }, {
                pos: 1,
                color: {
                  r: 0,
                  g: 0,
                  b: 0,
                  a: 1
                }
              }];
              if (1 === t.length) return [t[0], {
                ...t[0],
                pos: 1
              }];
              if (t.length <= 3) return t;
              let r = t[0],
                a = t[t.length - 1],
                i = (r.pos + a.pos) / 2;
              return [r, {
                pos: i,
                color: function (e, t) {
                  if (0 === e.length) return {
                    r: 1,
                    g: 1,
                    b: 1,
                    a: 1
                  };
                  if (t <= e[0].pos) return e[0].color;
                  for (let r = 0; r < e.length - 1; r++) {
                    let a = e[r],
                      i = e[r + 1];
                    if (t >= a.pos && t <= i.pos) {
                      let e = i.pos - a.pos < 1e-6 ? 0 : (t - a.pos) / (i.pos - a.pos);
                      return {
                        r: a.color.r + (i.color.r - a.color.r) * e,
                        g: a.color.g + (i.color.g - a.color.g) * e,
                        b: a.color.b + (i.color.b - a.color.b) * e,
                        a: a.color.a + (i.color.a - a.color.a) * e
                      };
                    }
                  }
                  return e[e.length - 1].color;
                }(t, i)
              }, a];
            }(e.stops);
            t[22] = r.length;
            let a = [12, 16, 28];
            for (let e = 0; e < r.length && e < 3; e++) {
              let i = a[e];
              t[i] = r[e].color.r, t[i + 1] = r[e].color.g, t[i + 2] = r[e].color.b, t[i + 3] = r[e].color.a, t[24 + e] = Math.max(0, Math.min(1, r[e].pos));
            }
          }
        })
      }]
    }, {
      id: "grid",
      name: "Grid",
      category: "Generate",
      clipToContent: !0,
      params: [{
        id: "anchor",
        name: "Anchor",
        type: "vec2",
        default: {
          x: 0,
          y: 0
        }
      }, {
        id: "sizeFrom",
        name: "Size From",
        type: "enum",
        options: ["Corner Point", "Width Slider", "Width & Height Sliders"],
        default: 2
      }, {
        id: "corner",
        name: "Corner",
        type: "vec2",
        default: {
          x: 96,
          y: 72
        }
      }, {
        id: "width",
        name: "Width",
        type: "number",
        min: 1,
        max: 4e3,
        step: .5,
        default: 32
      }, {
        id: "height",
        name: "Height",
        type: "number",
        min: 1,
        max: 4e3,
        step: .5,
        default: 24
      }, {
        id: "border",
        name: "Border",
        type: "number",
        min: 0,
        max: 500,
        step: .5,
        default: 5
      }, {
        id: "feather",
        name: "Feather",
        type: "number",
        min: 0,
        max: 200,
        step: .5,
        default: 0
      }, {
        id: "invert",
        name: "Invert Grid",
        type: "checkbox",
        default: 0
      }, {
        id: "color",
        name: "Color",
        type: "color",
        default: {
          r: 1,
          g: 1,
          b: 1,
          a: 1
        }
      }, {
        id: "opacity",
        name: "Opacity",
        type: "number",
        min: 0,
        max: 100,
        step: .5,
        default: 100
      }, {
        id: "blend",
        name: "Blending Mode",
        type: "enum",
        options: ["None", "Normal", "Add", "Screen", "Multiply", "Overlay", "Lighten", "Darken"],
        default: 0
      }],
      passes: [{
        key: "grid",
        glsl: lg,
        layerSpace: !0,
        uniforms: e => ol(t => {
          let r = l5(e.anchor),
            a = l5(e.corner, {
              x: 96,
              y: 72
            }),
            i = l4(e.color, {
              r: 1,
              g: 1,
              b: 1,
              a: 1
            });
          t[12] = i.r, t[13] = i.g, t[14] = i.b, t[15] = i.a, t[20] = l3(e.sizeFrom), t[21] = l3(e.invert), t[22] = ("number" == typeof e.opacity ? e.opacity : 100) / 100, t[23] = l3(e.blend), t[24] = r.x, t[25] = r.y, t[26] = a.x, t[27] = a.y, t[28] = l3(e.width) || 32, t[29] = l3(e.height) || 24, t[30] = l3(e.border), t[31] = l3(e.feather);
        })
      }]
    }, {
      id: "cc-light-rays",
      name: "Ray Burst",
      category: "Lighting",
      params: [{
        id: "intensity",
        name: "Intensity",
        type: "number",
        min: 0,
        max: 1e3,
        step: 1,
        default: 100
      }, {
        id: "center",
        name: "Center",
        type: "vec2",
        default: {
          x: 0,
          y: 0
        }
      }, {
        id: "radius",
        name: "Radius",
        type: "number",
        min: 1,
        max: 500,
        step: .5,
        default: 40
      }, {
        id: "warpSoftness",
        name: "Warp Softness",
        type: "number",
        min: 0,
        max: 100,
        step: .5,
        default: 50
      }, {
        id: "shape",
        name: "Shape",
        type: "enum",
        options: ["Round", "Square"],
        default: 0
      }, {
        id: "direction",
        name: "Direction",
        type: "number",
        min: -360,
        max: 360,
        step: 1,
        default: 0
      }, {
        id: "colorFromSource",
        name: "Color from Source",
        type: "checkbox",
        default: 1
      }, {
        id: "allowBrightening",
        name: "Allow Brightening",
        type: "checkbox",
        default: 1
      }, {
        id: "color",
        name: "Color",
        type: "color",
        default: {
          r: 1,
          g: 1,
          b: 1,
          a: 1
        }
      }, {
        id: "transfer",
        name: "Transfer Mode",
        type: "enum",
        options: so.options,
        default: 1
      }],
      passes: [{
        key: "cc-light-rays",
        glsl: lx,
        layerSpace: !0,
        uniforms: e => ol(t => {
          let r = l5(e.center),
            a = l4(e.color, {
              r: 1,
              g: 1,
              b: 1,
              a: 1
            });
          t[20] = l3(e.intensity), t[21] = l3(e.radius), t[22] = l3(e.warpSoftness), t[23] = l3(e.shape), t[24] = r.x, t[25] = r.y, t[26] = l3(e.direction) * Math.PI / 180, t[27] = l3(e.colorFromSource), t[28] = l3(e.allowBrightening), t[29] = sn(so.canon)(e.transfer), t[12] = a.r, t[13] = a.g, t[14] = a.b, t[15] = a.a;
        })
      }]
    }, {
      id: "cc-light-sweep",
      name: "Shine",
      category: "Lighting",
      params: [{
        id: "center",
        name: "Center",
        type: "vec2",
        default: {
          x: 0,
          y: 0
        }
      }, {
        id: "direction",
        name: "Direction",
        type: "number",
        min: -360,
        max: 360,
        step: 1,
        default: 0
      }, {
        id: "shape",
        name: "Shape",
        type: "enum",
        options: ["Sharp", "Smooth"],
        default: 0
      }, {
        id: "width",
        name: "Width",
        type: "number",
        min: 1,
        max: 1e3,
        step: .5,
        default: 50
      }, {
        id: "sweepIntensity",
        name: "Sweep Intensity",
        type: "number",
        min: 0,
        max: 100,
        step: .5,
        default: 20
      }, {
        id: "edgeIntensity",
        name: "Edge Intensity",
        type: "number",
        min: 0,
        max: 200,
        step: .5,
        default: 50
      }, {
        id: "edgeThickness",
        name: "Edge Thickness",
        type: "number",
        min: 0,
        max: 20,
        step: .05,
        default: 4
      }, {
        id: "lightColor",
        name: "Light Color",
        type: "color",
        default: {
          r: 1,
          g: .98,
          b: .92,
          a: 1
        }
      }, {
        id: "reception",
        name: "Light Reception",
        type: "enum",
        options: sl.options,
        default: 0
      }],
      passes: [{
        key: "cc-light-sweep",
        glsl: lv,
        layerSpace: !0,
        uniforms: e => ol(t => {
          let r = l5(e.center),
            a = l4(e.lightColor, {
              r: 1,
              g: .98,
              b: .92,
              a: 1
            });
          t[20] = l3(e.direction) * Math.PI / 180, t[21] = l3(e.shape), t[22] = l3(e.width), t[23] = l3(e.sweepIntensity), t[24] = r.x, t[25] = r.y, t[26] = l3(e.edgeIntensity), t[27] = l3(e.edgeThickness), t[28] = sn(sl.canon)(e.reception), t[12] = a.r, t[13] = a.g, t[14] = a.b, t[15] = a.a;
        })
      }]
    }, {
      id: "fractal-noise",
      name: "Fractal Noise",
      category: "Generate",
      clipToContent: !0,
      params: [{
        id: "fractalType",
        name: "Fractal Type",
        type: "enum",
        options: ["Basic", "Turbulent Basic", "Turbulent Sharp", "Dynamic"],
        default: 0
      }, {
        id: "noiseType",
        name: "Noise Type",
        type: "enum",
        options: ["Block", "Linear", "Soft Linear", "Spline"],
        default: 2
      }, {
        id: "invert",
        name: "Invert",
        type: "checkbox",
        default: 0
      }, {
        id: "contrast",
        name: "Contrast",
        type: "number",
        min: 0,
        max: 400,
        step: 1,
        default: 100
      }, {
        id: "brightness",
        name: "Brightness",
        type: "number",
        min: -200,
        max: 200,
        step: 1,
        default: 0
      }, {
        id: "overflow",
        name: "Overflow",
        type: "enum",
        options: ["Clip", "Soft Clamp", "Wrap Back", "Allow HDR Results"],
        default: 3
      }, {
        id: "rotation",
        name: "Rotation",
        type: "number",
        min: -360,
        max: 360,
        step: 1,
        default: 0
      }, {
        id: "scale",
        name: "Scale",
        type: "number",
        min: 10,
        max: 1e3,
        step: 1,
        default: 100
      }, {
        id: "offset",
        name: "Offset Turbulence",
        type: "vec2",
        default: {
          x: 0,
          y: 0
        }
      }, {
        id: "complexity",
        name: "Complexity",
        type: "number",
        min: 1,
        max: 8,
        step: .5,
        default: 6
      }, {
        id: "subInfluence",
        name: "Sub Influence",
        type: "number",
        min: 0,
        max: 100,
        step: 1,
        default: 70
      }, {
        id: "evolution",
        name: "Evolution",
        type: "number",
        min: -36e3,
        max: 36e3,
        step: 1,
        default: 0
      }, {
        id: "opacity",
        name: "Opacity",
        type: "number",
        min: 0,
        max: 100,
        step: .5,
        default: 100
      }, {
        id: "blend",
        name: "Blending Mode",
        type: "enum",
        options: ["Normal", "Add", "Screen", "Multiply", "Overlay", "Lighten", "Darken"],
        default: 0
      }],
      passes: [{
        key: "fractal-noise",
        glsl: lb,
        layerSpace: !0,
        uniforms: e => ol(t => {
          let r = l5(e.offset);
          t[20] = l3(e.fractalType), t[21] = l3(e.noiseType), t[22] = l3(e.invert), t[23] = "number" == typeof e.contrast ? e.contrast : 100, t[24] = l3(e.brightness), t[25] = l3(e.overflow), t[26] = "number" == typeof e.scale ? e.scale : 100, t[27] = l3(e.rotation) * Math.PI / 180, t[28] = r.x, t[29] = r.y, t[30] = "number" == typeof e.complexity ? e.complexity : 6, t[31] = l3(e.evolution), t[8] = ("number" == typeof e.subInfluence ? e.subInfluence : 70) / 100, t[9] = ("number" == typeof e.opacity ? e.opacity : 100) / 100, t[10] = l3(e.blend);
        })
      }]
    }, {
      id: "grain",
      name: "Grain",
      category: "Stylize",
      postMotionBlur: !0,
      params: [{
        id: "intensity",
        name: "Intensity",
        type: "number",
        min: 0,
        max: 4,
        step: .01,
        default: 1
      }, {
        id: "size",
        name: "Size",
        type: "number",
        min: .2,
        max: 8,
        step: .01,
        default: 1
      }, {
        id: "softness",
        name: "Softness",
        type: "number",
        min: 0,
        max: 4,
        step: .01,
        default: 1
      }, {
        id: "aspectRatio",
        name: "Aspect Ratio",
        type: "number",
        min: .2,
        max: 4,
        step: .01,
        default: 1
      }, {
        id: "monochromatic",
        name: "Monochromatic",
        type: "checkbox",
        default: 0
      }, {
        id: "saturation",
        name: "Saturation",
        type: "number",
        min: 0,
        max: 4,
        step: .01,
        default: 1
      }, {
        id: "tintAmount",
        name: "Tint Amount",
        type: "number",
        min: 0,
        max: 100,
        step: .5,
        default: 100
      }, {
        id: "tintColor",
        name: "Tint Color",
        type: "color",
        default: {
          r: 1,
          g: 1,
          b: 1,
          a: 1
        }
      }, {
        id: "animationSpeed",
        name: "Animation Speed",
        type: "number",
        min: 0,
        max: 4,
        step: .01,
        default: 1
      }, {
        id: "animateSmoothly",
        name: "Animate Smoothly",
        type: "checkbox",
        default: 0
      }, {
        id: "randomSeed",
        name: "Random Seed",
        type: "number",
        min: 0,
        max: 1e3,
        step: 1,
        default: 0
      }],
      passes: [{
        key: "add-grain",
        glsl: lS,
        uniforms: (e, t, r, a) => ol(t => {
          let r = l4(e.tintColor, {
            r: 1,
            g: 1,
            b: 1,
            a: 1
          });
          t[20] = "number" == typeof e.intensity ? e.intensity : 1, t[21] = "number" == typeof e.size ? e.size : 1, t[22] = ("number" == typeof e.softness ? e.softness : 1) / 4, t[23] = "number" == typeof e.aspectRatio ? e.aspectRatio : 1, t[24] = l3(e.monochromatic), t[25] = "number" == typeof e.saturation ? e.saturation : 1, t[26] = ("number" == typeof e.tintAmount ? e.tintAmount : 100) / 100, t[27] = "number" == typeof e.animationSpeed ? e.animationSpeed : 1, t[28] = l3(e.animateSmoothly), t[29] = l3(e.randomSeed), t[12] = r.r, t[13] = r.g, t[14] = r.b, t[15] = r.a, t[16] = a ?? 0;
        })
      }]
    }, {
      id: "noise-hls",
      name: "Noise HLS",
      category: "Stylize",
      postMotionBlur: !0,
      params: [{
        id: "noise",
        name: "Noise",
        type: "enum",
        options: ["Uniform", "Squared"],
        default: 0
      }, {
        id: "hue",
        name: "Hue",
        type: "number",
        min: 0,
        max: 100,
        step: .5,
        default: 0
      }, {
        id: "lightness",
        name: "Lightness",
        type: "number",
        min: 0,
        max: 100,
        step: .5,
        default: 0
      }, {
        id: "saturation",
        name: "Saturation",
        type: "number",
        min: 0,
        max: 100,
        step: .5,
        default: 0
      }, {
        id: "noisePhase",
        name: "Noise Phase",
        type: "number",
        min: -3600,
        max: 3600,
        step: 1,
        default: 0
      }],
      passes: [{
        key: "noise-hls",
        glsl: lP,
        uniforms: e => ol(t => {
          t[20] = l3(e.noise), t[21] = l3(e.hue), t[22] = l3(e.lightness), t[23] = l3(e.saturation), t[24] = l3(e.noisePhase) * Math.PI / 180;
        })
      }]
    }, {
      id: "halftone",
      name: "Halftone",
      category: "Stylize",
      params: [{
        id: "screen",
        name: "Screen",
        type: "enum",
        options: ["Monochrome", "Color", "Line", "Circular"],
        default: 1
      }, {
        id: "dot",
        name: "Dot",
        type: "enum",
        options: ["Cosine", "Round"],
        default: 1
      }, {
        id: "cellSize",
        name: "Cell Size",
        type: "number",
        min: 2,
        max: 128,
        step: .1,
        default: 16.8
      }, {
        id: "contrast",
        name: "Contrast",
        type: "number",
        min: 0,
        max: 100,
        step: 1,
        default: 85
      }, {
        id: "gcr",
        name: "Gray Component Replacement",
        type: "number",
        min: 0,
        max: 100,
        step: 1,
        default: 0
      }, {
        id: "ucr",
        name: "Under Color Removal",
        type: "number",
        min: 0,
        max: 100,
        step: 1,
        default: 0
      }, {
        id: "screenAngle",
        name: "Screen Angle",
        type: "number",
        min: -360,
        max: 360,
        step: 1,
        default: 0
      }, {
        id: "opacity",
        name: "Opacity",
        type: "number",
        min: 0,
        max: 100,
        step: .5,
        default: 100
      }, {
        id: "blend",
        name: "Blend Mode",
        type: "enum",
        options: ["Normal", "Add", "Screen", "Multiply", "Overlay", "Lighten", "Darken"],
        default: 0
      }],
      passes: [{
        key: "live-halftone",
        glsl: lM,
        layerSpace: !0,
        uniforms: e => ol(t => {
          t[20] = "number" == typeof e.screen ? e.screen : 1, t[21] = "number" == typeof e.dot ? e.dot : 1, t[22] = "number" == typeof e.cellSize ? e.cellSize : 16.8, t[23] = ("number" == typeof e.contrast ? e.contrast : 85) / 100, t[24] = l3(e.gcr) / 100, t[25] = l3(e.ucr) / 100, t[26] = l3(e.screenAngle) * Math.PI / 180, t[27] = ("number" == typeof e.opacity ? e.opacity : 100) / 100, t[28] = l3(e.blend);
        })
      }]
    }, {
      id: "rigid-wind",
      name: "Wind",
      category: "Rigid Bodies",
      params: [{
        id: "intensity",
        name: "Intensity",
        type: "number",
        min: 0,
        max: 500,
        step: 1,
        default: 50
      }, {
        id: "angle",
        name: "Angle",
        type: "number",
        min: -360,
        max: 360,
        step: 1,
        default: 0
      }, {
        id: "spread",
        name: "Spread",
        type: "number",
        min: 0,
        max: 180,
        step: 1,
        default: 180
      }, {
        id: "reach",
        name: "Reach",
        type: "number",
        min: 0,
        max: 20000,
        step: 1,
        default: 400
      }, {
        id: "falloff",
        name: "Falloff",
        type: "number",
        min: 0,
        max: 100,
        step: 1,
        default: 0
      }, {
        id: "gust",
        name: "Gust",
        type: "number",
        min: 0,
        max: 100,
        step: 1,
        default: 0
      }, {
        id: "gustRate",
        name: "Gust Rate",
        type: "number",
        min: 0,
        max: 30,
        step: .1,
        default: 1
      }, {
        id: "drag",
        name: "Drag",
        type: "number",
        min: 0,
        max: 100,
        step: 1,
        default: 0
      }],
      passes: []
    }, {
      id: "rigid-vortex",
      name: "Vortex",
      category: "Rigid Bodies",
      params: [{
        id: "intensity",
        name: "Intensity",
        type: "number",
        min: 0,
        max: 500,
        step: 1,
        default: 50
      }, {
        id: "radius",
        name: "Radius",
        type: "number",
        min: 1,
        max: 20000,
        step: 1,
        default: 400
      }, {
        id: "falloff",
        name: "Falloff",
        type: "number",
        min: 0,
        max: 100,
        step: 1,
        default: 60
      }, {
        id: "spin",
        name: "Spin",
        type: "number",
        min: -100,
        max: 100,
        step: 1,
        default: 100
      }, {
        id: "pull",
        name: "Pull",
        type: "number",
        min: -100,
        max: 100,
        step: 1,
        default: 20
      }, {
        id: "twist",
        name: "Twist",
        type: "number",
        min: 0,
        max: 100,
        step: 1,
        default: 40
      }],
      passes: []
    }, {
      id: "rigid-turbulence",
      name: "Turbulence",
      category: "Rigid Bodies",
      params: [{
        id: "intensity",
        name: "Intensity",
        type: "number",
        min: 0,
        max: 500,
        step: 1,
        default: 50
      }, {
        id: "radius",
        name: "Radius",
        type: "number",
        min: 1,
        max: 20000,
        step: 1,
        default: 400
      }, {
        id: "falloff",
        name: "Falloff",
        type: "number",
        min: 0,
        max: 100,
        step: 1,
        default: 40
      }, {
        id: "scale",
        name: "Scale",
        type: "number",
        min: 4,
        max: 20000,
        step: 1,
        default: 200
      }, {
        id: "evolution",
        name: "Evolution",
        type: "number",
        min: 0,
        max: 20,
        step: .1,
        default: .5
      }, {
        id: "complexity",
        name: "Complexity",
        type: "number",
        min: 1,
        max: 4,
        step: 1,
        integer: !0,
        default: 2
      }, {
        id: "tumble",
        name: "Tumble",
        type: "number",
        min: 0,
        max: 100,
        step: 1,
        default: 30
      }],
      passes: []
    }, {
      id: "rigid-magnet",
      name: "Magnet",
      category: "Rigid Bodies",
      params: [{
        id: "intensity",
        name: "Intensity",
        type: "number",
        min: 0,
        max: 500,
        step: 1,
        default: 50
      }, {
        id: "radius",
        name: "Radius",
        type: "number",
        min: 1,
        max: 20000,
        step: 1,
        default: 400
      }, {
        id: "polarity",
        name: "Polarity",
        type: "enum",
        options: ["Attract", "Repel"],
        default: 0
      }, {
        id: "falloff",
        name: "Falloff",
        type: "enum",
        options: ["Inverse", "Linear", "Inverse Square"],
        default: 0
      }, {
        id: "core",
        name: "Core",
        type: "number",
        min: 0,
        max: 100,
        step: 1,
        default: 40
      }, {
        id: "capture",
        name: "Capture",
        type: "number",
        min: 0,
        max: 100,
        step: 1,
        default: 30
      }],
      passes: []
    }, {
      id: "ghosts",
      name: "Ghosts",
      category: "Time",
      timeEffect: !0,
      params: [{
        id: "echoTime",
        name: "Echo Time (ms)",
        type: "number",
        min: -5e3,
        max: 5e3,
        step: 1,
        integer: !0,
        perPixel: .5,
        default: -33
      }, {
        id: "numEchoes",
        name: "Number Of Echoes",
        type: "number",
        min: 0,
        max: 32,
        step: 1,
        default: 1
      }, {
        id: "substeps",
        name: "Substeps",
        type: "number",
        min: 1,
        max: 64,
        step: 1,
        integer: !0,
        perPixel: .1,
        default: 1
      }, {
        id: "startingIntensity",
        name: "Starting Intensity",
        type: "number",
        min: 0,
        max: 1,
        step: .01,
        default: 1
      }, {
        id: "decay",
        name: "Decay",
        type: "number",
        min: 0,
        max: 1,
        step: .01,
        default: 1
      }, {
        id: "operator",
        name: "Echo Operator",
        type: "enum",
        options: ["Add", "Maximum", "Minimum", "Screen", "Composite in Back", "Composite in Front", "Blend"],
        default: 0
      }],
      passes: []
    }, {
      id: "stutter",
      name: "Frame Drop",
      category: "Time",
      timeEffect: !0,
      params: [{
        id: "frameRate",
        name: "Frame Rate",
        type: "number",
        min: .1,
        max: 120,
        step: .1,
        default: 24
      }],
      passes: []
    }, {
      id: "corruption",
      name: "Corruption",
      category: "Transition",
      params: [{
        id: "completion",
        name: "Progress",
        type: "number",
        min: 0,
        max: 100,
        step: .1,
        default: 0
      }, {
        id: "blockWidth",
        name: "Block Width",
        type: "number",
        min: 1,
        max: 500,
        step: 1,
        default: 16
      }, {
        id: "blockHeight",
        name: "Block Height",
        type: "number",
        min: 1,
        max: 500,
        step: 1,
        default: 16
      }, {
        id: "softness",
        name: "Feather",
        type: "number",
        min: 0,
        max: 100,
        step: 1,
        default: 0
      }],
      passes: [{
        key: "block-dissolve",
        contentSpace: !0,
        glsl: lN,
        uniforms: e => ol(t => {
          t[20] = l3(e.completion) / 100, t[21] = "number" == typeof e.blockWidth ? e.blockWidth : 16, t[22] = "number" == typeof e.blockHeight ? e.blockHeight : 16, t[23] = l3(e.softness) / 100;
        })
      }]
    }, {
      id: "card-shuffle",
      name: "Card Shuffle",
      category: "Transition",
      params: [{
        id: "completion",
        name: "Progress",
        type: "number",
        min: 0,
        max: 100,
        step: .1,
        default: 0
      }, {
        id: "columns",
        name: "Columns",
        type: "number",
        min: 1,
        max: 100,
        step: 1,
        default: 12
      }, {
        id: "rows",
        name: "Rows",
        type: "number",
        min: 1,
        max: 100,
        step: 1,
        default: 8
      }, {
        id: "flipAxis",
        name: "Flip Axis",
        type: "enum",
        options: ["Vertical", "Horizontal"],
        default: 0
      }, {
        id: "randomness",
        name: "Randomness",
        type: "number",
        min: 0,
        max: 100,
        step: 1,
        default: 50
      }],
      passes: [{
        key: "card-wipe",
        contentSpace: !0,
        glsl: lB,
        uniforms: e => ol(t => {
          t[20] = l3(e.completion) / 100, t[21] = "number" == typeof e.columns ? e.columns : 12, t[22] = "number" == typeof e.rows ? e.rows : 8, t[23] = l3(e.flipAxis), t[24] = ("number" == typeof e.randomness ? e.randomness : 50) / 100;
        })
      }]
    }, {
      id: "vitrification",
      name: "Vitrification",
      category: "Transition",
      params: [{
        id: "completion",
        name: "Progress",
        type: "number",
        min: 0,
        max: 100,
        step: .1,
        default: 0
      }, {
        id: "displacement",
        name: "Displacement",
        type: "number",
        min: 0,
        max: 500,
        step: 1,
        default: 60
      }, {
        id: "softness",
        name: "Softness",
        type: "number",
        min: 0,
        max: 100,
        step: 1,
        default: 20
      }],
      passes: [{
        key: "cc-glass-wipe",
        glsl: lF,
        uniforms: e => ol(t => {
          t[20] = l3(e.completion) / 100, t[21] = "number" == typeof e.displacement ? e.displacement : 60, t[22] = ("number" == typeof e.softness ? e.softness : 20) / 100;
        })
      }]
    }, {
      id: "cc-grid-wipe",
      name: "Grid Dissolve",
      category: "Transition",
      params: [{
        id: "completion",
        name: "Progress",
        type: "number",
        min: 0,
        max: 100,
        step: .1,
        default: 0
      }, {
        id: "tileSize",
        name: "Tile Size",
        type: "number",
        min: 2,
        max: 500,
        step: 1,
        default: 60
      }, {
        id: "shape",
        name: "Shape",
        type: "enum",
        options: ["Diamonds", "Squares"],
        default: 0
      }, {
        id: "softness",
        name: "Border Softness",
        type: "number",
        min: 0,
        max: 100,
        step: 1,
        default: 10
      }],
      passes: [{
        key: "cc-grid-wipe",
        contentSpace: !0,
        glsl: lD,
        uniforms: e => ol(t => {
          t[20] = l3(e.completion) / 100, t[21] = "number" == typeof e.tileSize ? e.tileSize : 60, t[22] = +(.5 > l3(e.shape)), t[23] = ("number" == typeof e.softness ? e.softness : 10) / 100;
        })
      }]
    }, {
      id: "cc-image-wipe",
      name: "Luma Dissolve",
      category: "Transition",
      params: [{
        id: "completion",
        name: "Progress",
        type: "number",
        min: 0,
        max: 100,
        step: .1,
        default: 0
      }, {
        id: "softness",
        name: "Softness",
        type: "number",
        min: 0,
        max: 100,
        step: 1,
        default: 10
      }, {
        id: "invert",
        name: "Invert Luminance",
        type: "checkbox",
        default: 0
      }],
      passes: [{
        key: "cc-image-wipe",
        glsl: lj,
        uniforms: e => ol(t => {
          t[20] = l3(e.completion) / 100, t[21] = ("number" == typeof e.softness ? e.softness : 10) / 100, t[22] = l3(e.invert);
        })
      }]
    }, {
      id: "cc-jaws",
      name: "Zigzag Wipe",
      category: "Transition",
      params: [{
        id: "completion",
        name: "Progress",
        type: "number",
        min: 0,
        max: 100,
        step: .1,
        default: 0
      }, {
        id: "direction",
        name: "Direction",
        type: "number",
        min: -360,
        max: 360,
        step: 1,
        default: 0
      }, {
        id: "center",
        name: "Center",
        type: "vec2",
        default: {
          x: 0,
          y: 0
        }
      }, {
        id: "toothWidth",
        name: "Tooth Width",
        type: "number",
        min: 2,
        max: 500,
        step: 1,
        default: 60
      }, {
        id: "toothHeight",
        name: "Tooth Height",
        type: "number",
        min: 0,
        max: 500,
        step: 1,
        default: 40
      }, {
        id: "feather",
        name: "Feather",
        type: "number",
        min: 0,
        max: 200,
        step: .5,
        default: 1
      }],
      passes: [{
        key: "cc-jaws",
        contentSpace: !0,
        glsl: lX,
        uniforms: e => ol(t => {
          let r = l5(e.center);
          t[20] = l3(e.completion) / 100, t[21] = l3(e.direction) * Math.PI / 180, t[22] = r.x, t[23] = r.y, t[24] = "number" == typeof e.toothWidth ? e.toothWidth : 60, t[25] = "number" == typeof e.toothHeight ? e.toothHeight : 40, t[26] = "number" == typeof e.feather ? e.feather : 1;
        })
      }]
    }, {
      id: "eclipse",
      name: "Eclipse",
      category: "Transition",
      params: [{
        id: "completion",
        name: "Progress",
        type: "number",
        min: 0,
        max: 100,
        step: .1,
        default: 0
      }, {
        id: "center",
        name: "Center",
        type: "vec2",
        default: {
          x: 0,
          y: 0
        }
      }, {
        id: "feather",
        name: "Feather",
        type: "number",
        min: 0,
        max: 500,
        step: 1,
        default: 30
      }, {
        id: "glowWidth",
        name: "Glow Width",
        type: "number",
        min: 1,
        max: 500,
        step: 1,
        default: 40
      }, {
        id: "glowIntensity",
        name: "Glow Intensity",
        type: "number",
        min: 0,
        max: 300,
        step: 1,
        default: 100
      }, {
        id: "glowColor",
        name: "Glow Color",
        type: "color",
        default: {
          r: 1,
          g: .95,
          b: .8,
          a: 1
        }
      }],
      passes: [{
        key: "cc-light-wipe",
        contentSpace: !0,
        glsl: lW,
        uniforms: e => ol(t => {
          let r = l5(e.center),
            a = l4(e.glowColor, {
              r: 1,
              g: .95,
              b: .8,
              a: 1
            });
          t[12] = a.r, t[13] = a.g, t[14] = a.b, t[15] = 1, t[20] = l3(e.completion) / 100, t[21] = r.x, t[22] = r.y, t[23] = "number" == typeof e.feather ? e.feather : 30, t[24] = "number" == typeof e.glowWidth ? e.glowWidth : 40, t[25] = ("number" == typeof e.glowIntensity ? e.glowIntensity : 100) / 100;
        })
      }]
    }, {
      id: "cc-line-sweep",
      name: "Staircase Wipe",
      category: "Transition",
      params: [{
        id: "completion",
        name: "Progress",
        type: "number",
        min: 0,
        max: 100,
        step: .1,
        default: 0
      }, {
        id: "direction",
        name: "Direction",
        type: "number",
        min: -360,
        max: 360,
        step: 1,
        default: 45
      }, {
        id: "thickness",
        name: "Slant Width",
        type: "number",
        min: 2,
        max: 500,
        step: 1,
        default: 60
      }, {
        id: "slant",
        name: "Jag Amount",
        type: "number",
        min: 0,
        max: 500,
        step: 1,
        default: 80
      }, {
        id: "feather",
        name: "Feather",
        type: "number",
        min: 0,
        max: 200,
        step: .5,
        default: 1
      }],
      passes: [{
        key: "cc-line-sweep",
        contentSpace: !0,
        glsl: lY,
        uniforms: e => ol(t => {
          t[20] = l3(e.completion) / 100, t[21] = l3(e.direction) * Math.PI / 180, t[22] = "number" == typeof e.thickness ? e.thickness : 60, t[23] = "number" == typeof e.slant ? e.slant : 80, t[24] = "number" == typeof e.feather ? e.feather : 1;
        })
      }]
    }, {
      id: "cc-radial-scalewipe",
      name: "Radial Warp Wipe",
      category: "Transition",
      params: [{
        id: "completion",
        name: "Progress",
        type: "number",
        min: 0,
        max: 100,
        step: .1,
        default: 0
      }, {
        id: "center",
        name: "Center",
        type: "vec2",
        default: {
          x: 0,
          y: 0
        }
      }, {
        id: "feather",
        name: "Feather",
        type: "number",
        min: 0,
        max: 500,
        step: 1,
        default: 20
      }],
      passes: [{
        key: "cc-radial-scalewipe",
        contentSpace: !0,
        glsl: lH,
        uniforms: e => ol(t => {
          let r = l5(e.center);
          t[20] = l3(e.completion) / 100, t[21] = r.x, t[22] = r.y, t[23] = "number" == typeof e.feather ? e.feather : 20;
        })
      }]
    }, {
      id: "cc-scale-wipe",
      name: "Stretch Wipe",
      category: "Transition",
      params: [{
        id: "completion",
        name: "Progress",
        type: "number",
        min: 0,
        max: 100,
        step: .1,
        default: 0
      }, {
        id: "stretch",
        name: "Stretch",
        type: "number",
        min: .1,
        max: 20,
        step: .1,
        default: 4
      }, {
        id: "direction",
        name: "Direction",
        type: "number",
        min: -360,
        max: 360,
        step: 1,
        default: 0
      }, {
        id: "center",
        name: "Center",
        type: "vec2",
        default: {
          x: 0,
          y: 0
        }
      }],
      passes: [{
        key: "cc-scale-wipe",
        contentSpace: !0,
        glsl: lq,
        uniforms: e => ol(t => {
          let r = l5(e.center);
          t[20] = l3(e.completion) / 100, t[21] = "number" == typeof e.stretch ? e.stretch : 4, t[22] = l3(e.direction) * Math.PI / 180, t[23] = r.x, t[24] = r.y;
        })
      }]
    }, {
      id: "alpha-twist",
      name: "Alpha Twist",
      category: "Transition",
      params: [{
        id: "completion",
        name: "Progress",
        type: "number",
        min: 0,
        max: 100,
        step: .1,
        default: 0
      }, {
        id: "axisAngle",
        name: "Axis",
        type: "number",
        min: -360,
        max: 360,
        step: 1,
        default: 0
      }, {
        id: "wave",
        name: "Twist Unevenness",
        type: "number",
        min: 0,
        max: 100,
        step: 1,
        default: 50
      }],
      passes: [{
        key: "cc-twister",
        contentSpace: !0,
        glsl: lG,
        uniforms: e => ol(t => {
          t[20] = l3(e.completion) / 100, t[21] = l3(e.axisAngle) * Math.PI / 180, t[22] = ("number" == typeof e.wave ? e.wave : 50) / 100;
        })
      }]
    }, {
      id: "acidic-decay",
      name: "Acidic Decay",
      category: "Transition",
      params: [{
        id: "completion",
        name: "Progress",
        type: "number",
        min: 0,
        max: 100,
        step: .1,
        default: 0
      }, {
        id: "warpAmount",
        name: "Warp Amount",
        type: "number",
        min: 0,
        max: 1e3,
        step: 1,
        default: 200
      }, {
        id: "noiseScale",
        name: "Noise Scale",
        type: "number",
        min: 4,
        max: 1e3,
        step: 1,
        default: 120
      }, {
        id: "softness",
        name: "Softness",
        type: "number",
        min: 0,
        max: 100,
        step: 1,
        default: 25
      }],
      passes: [{
        key: "cc-warpomatic",
        contentSpace: !0,
        glsl: l$,
        uniforms: e => ol(t => {
          t[20] = l3(e.completion) / 100, t[21] = "number" == typeof e.warpAmount ? e.warpAmount : 200, t[22] = "number" == typeof e.noiseScale ? e.noiseScale : 120, t[23] = ("number" == typeof e.softness ? e.softness : 25) / 100;
        })
      }]
    }, {
      id: "clock-wipe",
      name: "Clock Wipe",
      category: "Transition",
      params: [{
        id: "completion",
        name: "Progress",
        type: "number",
        min: 0,
        max: 100,
        step: .1,
        default: 0
      }, {
        id: "startAngle",
        name: "Start Angle",
        type: "number",
        min: -360,
        max: 360,
        step: 1,
        default: 0
      }, {
        id: "blades",
        name: "Blades",
        type: "number",
        min: 1,
        max: 128,
        step: 1,
        integer: !0,
        default: 12
      }, {
        id: "center",
        name: "Wipe Center",
        type: "vec2",
        default: {
          x: 0,
          y: 0
        }
      }, {
        id: "wipe",
        name: "Wipe",
        type: "enum",
        options: ["Clockwise", "Counterclockwise", "Both"],
        default: 0
      }, {
        id: "feather",
        name: "Feather",
        type: "number",
        min: 0,
        max: 100,
        step: .5,
        default: 0
      }],
      passes: [{
        key: "clock-wipe",
        contentSpace: !0,
        glsl: lJ,
        uniforms: e => ol(t => {
          let r = l5(e.center);
          t[20] = l3(e.completion) / 100, t[21] = l3(e.startAngle) * Math.PI / 180, t[22] = "number" == typeof e.blades ? e.blades : 12, t[23] = l3(e.wipe), t[24] = r.x, t[25] = r.y, t[26] = l3(e.feather) / 100;
        })
      }]
    }, {
      id: "iris-wipe",
      name: "Iris Wipe",
      category: "Transition",
      params: [{
        id: "completion",
        name: "Progress",
        type: "number",
        min: 0,
        max: 100,
        step: .1,
        default: 0
      }, {
        id: "center",
        name: "Iris Center",
        type: "vec2",
        default: {
          x: 0,
          y: 0
        }
      }, {
        id: "points",
        name: "Iris Points",
        type: "number",
        min: 3,
        max: 32,
        step: 1,
        integer: !0,
        default: 6
      }, {
        id: "roundness",
        name: "Roundness",
        type: "number",
        min: 0,
        max: 100,
        step: 1,
        default: 0
      }, {
        id: "rotation",
        name: "Rotation",
        type: "number",
        min: -360,
        max: 360,
        step: 1,
        default: 0
      }, {
        id: "feather",
        name: "Feather",
        type: "number",
        min: 0,
        max: 500,
        step: .5,
        default: 0
      }],
      passes: [{
        key: "iris-wipe",
        contentSpace: !0,
        glsl: lV,
        uniforms: e => ol(t => {
          let r = l5(e.center);
          t[20] = l3(e.completion) / 100, t[21] = r.x, t[22] = r.y, t[23] = "number" == typeof e.points ? e.points : 6, t[24] = l3(e.roundness) / 100, t[25] = l3(e.rotation) * Math.PI / 180, t[26] = l3(e.feather);
        })
      }]
    }, {
      id: "linear-wipe",
      name: "Linear Wipe",
      category: "Transition",
      params: [{
        id: "completion",
        name: "Progress",
        type: "number",
        min: 0,
        max: 100,
        step: .1,
        default: 0
      }, {
        id: "wipeAngle",
        name: "Wipe Angle",
        type: "number",
        min: -360,
        max: 360,
        step: 1,
        default: 90
      }, {
        id: "feather",
        name: "Feather",
        type: "number",
        min: 0,
        max: 500,
        step: .5,
        default: 0
      }],
      passes: [{
        key: "linear-wipe",
        contentSpace: !0,
        glsl: lZ,
        uniforms: e => ol(t => {
          t[20] = l3(e.completion) / 100, t[21] = (l3(e.wipeAngle) - 90) * Math.PI / 180, t[22] = l3(e.feather);
        })
      }]
    }, {
      id: "radial-wipe",
      name: "Radial Wipe",
      category: "Transition",
      params: [{
        id: "completion",
        name: "Progress",
        type: "number",
        min: 0,
        max: 100,
        step: .1,
        default: 0
      }, {
        id: "startAngle",
        name: "Start Angle",
        type: "number",
        min: -360,
        max: 360,
        step: 1,
        default: 0
      }, {
        id: "center",
        name: "Wipe Center",
        type: "vec2",
        default: {
          x: 0,
          y: 0
        }
      }, {
        id: "wipe",
        name: "Wipe",
        type: "enum",
        options: ["Clockwise", "Counterclockwise", "Both"],
        default: 0
      }, {
        id: "feather",
        name: "Feather",
        type: "number",
        min: 0,
        max: 100,
        step: .5,
        default: 0
      }],
      passes: [{
        key: "radial-wipe",
        contentSpace: !0,
        glsl: lK,
        uniforms: e => ol(t => {
          let r = l5(e.center);
          t[20] = l3(e.completion) / 100, t[21] = l3(e.startAngle) * Math.PI / 180, t[22] = l3(e.wipe), t[23] = r.x, t[24] = r.y, t[25] = l3(e.feather) / 100;
        })
      }]
    }, {
      id: "venetian-blinds",
      name: "Venetian Blinds",
      category: "Transition",
      params: [{
        id: "completion",
        name: "Progress",
        type: "number",
        min: 0,
        max: 100,
        step: .1,
        default: 0
      }, {
        id: "direction",
        name: "Direction",
        type: "number",
        min: -360,
        max: 360,
        step: 1,
        default: 0
      }, {
        id: "width",
        name: "Width",
        type: "number",
        min: 2,
        max: 500,
        step: 1,
        default: 30
      }, {
        id: "feather",
        name: "Feather",
        type: "number",
        min: 0,
        max: 200,
        step: .5,
        default: 0
      }],
      passes: [{
        key: "venetian-blinds",
        contentSpace: !0,
        glsl: lQ,
        uniforms: e => ol(t => {
          t[20] = l3(e.completion) / 100, t[21] = (l3(e.direction) + 90) * Math.PI / 180, t[22] = "number" == typeof e.width ? e.width : 30, t[23] = l3(e.feather);
        })
      }]
    }, {
      id: "text-typewriter",
      name: "Typewriter",
      category: "Text",
      textOnly: !0,
      params: [{
        id: "completion",
        name: "Progress",
        type: "number",
        min: 0,
        max: 100,
        step: .1,
        default: 100
      }, {
        id: "cursor",
        name: "Cursor",
        type: "enum",
        options: ["None", "Blink", "Solid"],
        default: 1
      }, {
        id: "blinkRate",
        name: "Blink Rate",
        type: "number",
        min: .5,
        max: 10,
        step: .5,
        default: 2
      }, {
        id: "cursorGap",
        name: "Cursor Gap",
        type: "number",
        min: -50,
        max: 200,
        step: .5,
        default: 0
      }, {
        id: "cursorWidth",
        name: "Cursor Width",
        type: "number",
        min: .5,
        max: 100,
        step: .5,
        default: 8
      }],
      passes: []
    }, {
      id: "text-decode",
      name: "Character Decode",
      category: "Text",
      textOnly: !0,
      params: [{
        id: "completion",
        name: "Progress",
        type: "number",
        min: 0,
        max: 100,
        step: .1,
        default: 100
      }, {
        id: "offset",
        name: "Character Offset",
        type: "number",
        min: 0,
        max: 40,
        step: 1,
        default: 6
      }, {
        id: "charset",
        name: "Scramble Charset",
        type: "enum",
        options: ["Symbols", "Letters + Digits", "Binary", "Hex"],
        default: 0
      }, {
        id: "rate",
        name: "Scramble Rate",
        type: "number",
        min: 0,
        max: 60,
        step: 1,
        default: 15
      }],
      passes: []
    }, {
      id: "text-transform-letter",
      name: "Transition by Letter",
      category: "Text",
      textOnly: !0,
      params: [{
        id: "completion",
        name: "Progress",
        type: "number",
        min: 0,
        max: 100,
        step: .1,
        default: 100
      }, {
        id: "softness",
        name: "Transition Softness",
        type: "number",
        min: 0,
        max: 100,
        step: 1,
        default: 30
      }, {
        id: "order",
        name: "Order",
        type: "enum",
        options: ["Sequential", "Random"],
        default: 0
      }, {
        id: "seed",
        name: "Random Seed",
        type: "number",
        min: 0,
        max: 1e3,
        step: 1,
        default: 0,
        integer: !0,
        showIf: {
          param: "order",
          equals: 1
        }
      }, {
        id: "easing",
        name: "Easing",
        type: "enum",
        options: [...nV],
        default: 0
      }, {
        id: "easingAmount",
        name: "Easing Intensity",
        type: "number",
        min: 0,
        max: 100,
        step: 1,
        default: 100,
        showIf: {
          param: "easing",
          notEquals: 0
        }
      }, {
        id: "position",
        name: "Position",
        type: "vec2",
        default: {
          x: 0,
          y: -60
        }
      }, {
        id: "uniformScale",
        name: "Uniform Scale",
        type: "checkbox",
        default: 1
      }, {
        id: "scale",
        name: "Scale",
        type: "vec2",
        default: {
          x: 100,
          y: 100
        },
        linkParam: "uniformScale"
      }, {
        id: "rotation",
        name: "Rotation",
        type: "number",
        min: -3600,
        max: 3600,
        step: .1,
        default: 0
      }, {
        id: "opacity",
        name: "Opacity",
        type: "number",
        min: 0,
        max: 100,
        step: .1,
        default: 0
      }, {
        id: "blur",
        name: "Blur",
        type: "number",
        min: 0,
        max: 200,
        step: .1,
        default: 0
      }, {
        id: "colorize",
        name: "Override Color",
        type: "checkbox",
        default: 0
      }, {
        id: "color",
        name: "Color",
        type: "color",
        default: {
          r: 1,
          g: .25,
          b: .25,
          a: 1
        },
        showIf: {
          param: "colorize",
          equals: 1
        }
      }],
      passes: []
    }, {
      id: "text-transform-word",
      name: "Transition by Word",
      category: "Text",
      textOnly: !0,
      params: [{
        id: "completion",
        name: "Progress",
        type: "number",
        min: 0,
        max: 100,
        step: .1,
        default: 100
      }, {
        id: "softness",
        name: "Transition Softness",
        type: "number",
        min: 0,
        max: 100,
        step: 1,
        default: 30
      }, {
        id: "order",
        name: "Order",
        type: "enum",
        options: ["Sequential", "Random"],
        default: 0
      }, {
        id: "seed",
        name: "Random Seed",
        type: "number",
        min: 0,
        max: 1e3,
        step: 1,
        default: 0,
        integer: !0,
        showIf: {
          param: "order",
          equals: 1
        }
      }, {
        id: "easing",
        name: "Easing",
        type: "enum",
        options: [...nV],
        default: 0
      }, {
        id: "easingAmount",
        name: "Easing Intensity",
        type: "number",
        min: 0,
        max: 100,
        step: 1,
        default: 100,
        showIf: {
          param: "easing",
          notEquals: 0
        }
      }, {
        id: "position",
        name: "Position",
        type: "vec2",
        default: {
          x: 0,
          y: -60
        }
      }, {
        id: "uniformScale",
        name: "Uniform Scale",
        type: "checkbox",
        default: 1
      }, {
        id: "scale",
        name: "Scale",
        type: "vec2",
        default: {
          x: 100,
          y: 100
        },
        linkParam: "uniformScale"
      }, {
        id: "rotation",
        name: "Rotation",
        type: "number",
        min: -3600,
        max: 3600,
        step: .1,
        default: 0
      }, {
        id: "opacity",
        name: "Opacity",
        type: "number",
        min: 0,
        max: 100,
        step: .1,
        default: 0
      }, {
        id: "blur",
        name: "Blur",
        type: "number",
        min: 0,
        max: 200,
        step: .1,
        default: 0
      }, {
        id: "colorize",
        name: "Override Color",
        type: "checkbox",
        default: 0
      }, {
        id: "color",
        name: "Color",
        type: "color",
        default: {
          r: 1,
          g: .25,
          b: .25,
          a: 1
        },
        showIf: {
          param: "colorize",
          equals: 1
        }
      }],
      passes: []
    }, {
      id: "text-random-letter",
      name: "Variation by Letter",
      category: "Text",
      textOnly: !0,
      params: [{
        id: "mode",
        name: "Mode",
        type: "enum",
        options: ["Random", "Waves", "Uniform", "Pulse"],
        default: 0
      }, {
        id: "progress",
        name: "Progress",
        type: "number",
        min: 0,
        max: 100,
        step: .1,
        default: 50,
        showIf: {
          param: "mode",
          equals: 3
        }
      }, {
        id: "waveWidth",
        name: "Wavelength",
        type: "number",
        min: 1,
        max: 1e3,
        step: .1,
        default: 6,
        showIf: {
          param: "mode",
          in: [1, 3]
        }
      }, {
        id: "pulseSmoothness",
        name: "Smoothness",
        type: "number",
        min: 0,
        max: 100,
        step: .1,
        default: 100,
        showIf: {
          param: "mode",
          equals: 3
        }
      }, {
        id: "seed",
        name: "Random Seed",
        type: "number",
        min: 0,
        max: 1e3,
        step: 1,
        default: 0,
        integer: !0,
        showIf: {
          param: "mode",
          equals: 0
        }
      }, {
        id: "evolution",
        name: "Evolution",
        type: "number",
        step: 1,
        default: 0,
        showIf: {
          param: "mode",
          notIn: [2, 3]
        }
      }, {
        id: "bidirectional",
        name: "Both Directions",
        type: "checkbox",
        default: 0,
        showIf: {
          param: "mode",
          notIn: [2, 3]
        }
      }, {
        id: "position",
        name: "Position",
        type: "vec2",
        default: {
          x: 0,
          y: 0
        }
      }, {
        id: "uniformScale",
        name: "Uniform Scale",
        type: "checkbox",
        default: 1
      }, {
        id: "scale",
        name: "Scale",
        type: "vec2",
        default: {
          x: 0,
          y: 0
        },
        linkParam: "uniformScale"
      }, {
        id: "rotation",
        name: "Rotation",
        type: "number",
        min: -3600,
        max: 3600,
        step: .1,
        default: 0
      }, {
        id: "opacity",
        name: "Opacity",
        type: "number",
        min: 0,
        max: 100,
        step: .1,
        default: 0
      }, {
        id: "blur",
        name: "Blur",
        type: "number",
        min: 0,
        max: 200,
        step: .1,
        default: 0
      }, {
        id: "colorize",
        name: "Override Color",
        type: "checkbox",
        default: 0
      }, {
        id: "color",
        name: "Color",
        type: "color",
        default: {
          r: 1,
          g: .25,
          b: .25,
          a: 1
        },
        showIf: {
          param: "colorize",
          equals: 1
        }
      }],
      passes: []
    }, {
      id: "text-random-word",
      name: "Variation by Word",
      category: "Text",
      textOnly: !0,
      params: [{
        id: "mode",
        name: "Mode",
        type: "enum",
        options: ["Random", "Waves", "Uniform", "Pulse"],
        default: 0
      }, {
        id: "progress",
        name: "Progress",
        type: "number",
        min: 0,
        max: 100,
        step: .1,
        default: 50,
        showIf: {
          param: "mode",
          equals: 3
        }
      }, {
        id: "waveWidth",
        name: "Wavelength",
        type: "number",
        min: 1,
        max: 1e3,
        step: .1,
        default: 3,
        showIf: {
          param: "mode",
          in: [1, 3]
        }
      }, {
        id: "pulseSmoothness",
        name: "Smoothness",
        type: "number",
        min: 0,
        max: 100,
        step: .1,
        default: 100,
        showIf: {
          param: "mode",
          equals: 3
        }
      }, {
        id: "seed",
        name: "Random Seed",
        type: "number",
        min: 0,
        max: 1e3,
        step: 1,
        default: 0,
        integer: !0,
        showIf: {
          param: "mode",
          equals: 0
        }
      }, {
        id: "evolution",
        name: "Evolution",
        type: "number",
        step: 1,
        default: 0,
        showIf: {
          param: "mode",
          notIn: [2, 3]
        }
      }, {
        id: "bidirectional",
        name: "Both Directions",
        type: "checkbox",
        default: 0,
        showIf: {
          param: "mode",
          notIn: [2, 3]
        }
      }, {
        id: "position",
        name: "Position",
        type: "vec2",
        default: {
          x: 0,
          y: 0
        }
      }, {
        id: "uniformScale",
        name: "Uniform Scale",
        type: "checkbox",
        default: 1
      }, {
        id: "scale",
        name: "Scale",
        type: "vec2",
        default: {
          x: 0,
          y: 0
        },
        linkParam: "uniformScale"
      }, {
        id: "rotation",
        name: "Rotation",
        type: "number",
        min: -3600,
        max: 3600,
        step: .1,
        default: 0
      }, {
        id: "opacity",
        name: "Opacity",
        type: "number",
        min: 0,
        max: 100,
        step: .1,
        default: 0
      }, {
        id: "blur",
        name: "Blur",
        type: "number",
        min: 0,
        max: 200,
        step: .1,
        default: 0
      }, {
        id: "colorize",
        name: "Override Color",
        type: "checkbox",
        default: 0
      }, {
        id: "color",
        name: "Color",
        type: "color",
        default: {
          r: 1,
          g: .25,
          b: .25,
          a: 1
        },
        showIf: {
          param: "colorize",
          equals: 1
        }
      }],
      passes: []
    }, {
      id: "text-path",
      name: "Text on Path",
      category: "Text",
      textOnly: !0,
      params: [{
        id: "pathLayer",
        name: "Path Layer",
        type: "layer",
        layerFilter: "path",
        default: ""
      }, {
        id: "offset",
        name: "Offset",
        type: "number",
        min: -1e9,
        max: 1e9,
        step: .1,
        perPixel: 1,
        default: 0
      }, {
        id: "pathOffset",
        name: "Path Offset",
        type: "number",
        min: -1e3,
        max: 1e3,
        step: .5,
        perPixel: 1,
        default: 0
      }, {
        id: "flip",
        name: "Flip Direction",
        type: "checkbox",
        default: 0
      }, {
        id: "orient",
        name: "Orient Glyphs",
        type: "checkbox",
        default: 1
      }],
      passes: []
    }, {
      id: "text-tracking",
      name: "Tracking",
      category: "Text",
      textOnly: !0,
      params: [{
        id: "amount",
        name: "Tracking Amount",
        type: "number",
        min: -50,
        max: 500,
        step: .1,
        default: 0
      }],
      passes: []
    }, {
      id: "chroma-key",
      name: "Chroma Key",
      category: "Keying",
      params: [{
        id: "keyColor",
        name: "Key Color",
        type: "color",
        default: {
          r: .1,
          g: .75,
          b: .2,
          a: 1
        }
      }, {
        id: "screenGain",
        name: "Screen Gain",
        type: "number",
        min: 10,
        max: 200,
        step: 1,
        default: 100
      }, {
        id: "screenBalance",
        name: "Screen Balance",
        type: "number",
        min: 0,
        max: 100,
        step: 1,
        default: 50
      }, {
        id: "clipBlack",
        name: "Clip Black",
        type: "number",
        min: 0,
        max: 100,
        step: .5,
        default: 0
      }, {
        id: "clipWhite",
        name: "Clip White",
        type: "number",
        min: 0,
        max: 100,
        step: .5,
        default: 100
      }, {
        id: "spillSuppression",
        name: "Spill Suppression",
        type: "number",
        min: 0,
        max: 100,
        step: 1,
        default: 66
      }, {
        id: "despillBias",
        name: "Despill Bias",
        type: "number",
        min: 0,
        max: 100,
        step: 1,
        default: 50
      }, {
        id: "matteChoke",
        name: "Matte Shrink/Grow",
        type: "number",
        min: -100,
        max: 100,
        step: 1,
        default: 0
      }, {
        id: "matteSoftness",
        name: "Matte Softness",
        type: "number",
        min: 0,
        max: 50,
        step: .5,
        default: 0
      }, {
        id: "view",
        name: "View",
        type: "enum",
        options: ["Final Result", "Matte", "Screen Matte", "Despilled Source"],
        default: 0
      }],
      passes: [{
        key: "chroma-key-matte",
        glsl: lT,
        uniforms: e => ol(t => {
          let r = l4(e.keyColor, {
            r: .1,
            g: .75,
            b: .2,
            a: 1
          });
          t[12] = r.r, t[13] = r.g, t[14] = r.b, t[15] = 1, t[20] = ("number" == typeof e.screenGain ? e.screenGain : 100) / 100, t[21] = ("number" == typeof e.screenBalance ? e.screenBalance : 50) / 100, t[22] = l3(e.clipBlack) / 100, t[23] = ("number" == typeof e.clipWhite ? e.clipWhite : 100) / 100, t[24] = ("number" == typeof e.spillSuppression ? e.spillSuppression : 66) / 100, t[25] = ("number" == typeof e.despillBias ? e.despillBias : 50) / 100;
        })
      }, {
        key: "chroma-key-post",
        glsl: lL,
        needsOriginal: !0,
        uniforms: e => ol(t => {
          t[20] = l3(e.matteChoke), t[21] = l3(e.matteSoftness), t[22] = l3(e.view);
        })
      }]
    }, {
      id: "color-correction",
      name: "Color Correction",
      category: "Color",
      params: [{
        id: "temperature",
        name: "Temperature",
        type: "number",
        min: -100,
        max: 100,
        step: 1,
        default: 0
      }, {
        id: "tint",
        name: "Tint",
        type: "number",
        min: -100,
        max: 100,
        step: 1,
        default: 0
      }, {
        id: "exposure",
        name: "Exposure",
        type: "number",
        min: -5,
        max: 5,
        step: .01,
        default: 0
      }, {
        id: "contrast",
        name: "Contrast",
        type: "number",
        min: -100,
        max: 100,
        step: 1,
        default: 0
      }, {
        id: "highlights",
        name: "Highlights",
        type: "number",
        min: -100,
        max: 100,
        step: 1,
        default: 0
      }, {
        id: "shadows",
        name: "Shadows",
        type: "number",
        min: -100,
        max: 100,
        step: 1,
        default: 0
      }, {
        id: "whites",
        name: "Whites",
        type: "number",
        min: -100,
        max: 100,
        step: 1,
        default: 0
      }, {
        id: "blacks",
        name: "Blacks",
        type: "number",
        min: -100,
        max: 100,
        step: 1,
        default: 0
      }, {
        id: "texture",
        name: "Texture",
        type: "number",
        min: -100,
        max: 100,
        step: 1,
        default: 0
      }, {
        id: "clarity",
        name: "Clarity",
        type: "number",
        min: -100,
        max: 100,
        step: 1,
        default: 0
      }, {
        id: "dehaze",
        name: "Dehaze",
        type: "number",
        min: -100,
        max: 100,
        step: 1,
        default: 0
      }, {
        id: "vibrance",
        name: "Vibrance",
        type: "number",
        min: -100,
        max: 100,
        step: 1,
        default: 0
      }, {
        id: "saturation",
        name: "Saturation",
        type: "number",
        min: -100,
        max: 100,
        step: 1,
        default: 0
      }, ...["hue", "sat", "lum"].flatMap(e => l0.map(t => ({
        id: `${e}${t}`,
        name: `${"hue" === e ? "Hue" : "sat" === e ? "Saturation" : "Luminance"} ${t}`,
        type: "number",
        min: "hue" === e ? -180 : -100,
        max: "hue" === e ? 180 : 100,
        step: 1,
        default: 0
      }))), ...oe.map(e => ({
        id: e.id,
        name: e.name,
        type: "curve",
        default: ot()
      })), {
        id: "shadowWheel",
        name: "Shadows Wheel",
        type: "vec2",
        noPointControl: !0,
        default: {
          x: 0,
          y: 0
        }
      }, {
        id: "shadowLum",
        name: "Shadows Luminance",
        type: "number",
        min: -100,
        max: 100,
        step: 1,
        default: 0
      }, {
        id: "midWheel",
        name: "Midtones Wheel",
        type: "vec2",
        noPointControl: !0,
        default: {
          x: 0,
          y: 0
        }
      }, {
        id: "midLum",
        name: "Midtones Luminance",
        type: "number",
        min: -100,
        max: 100,
        step: 1,
        default: 0
      }, {
        id: "highWheel",
        name: "Highlights Wheel",
        type: "vec2",
        noPointControl: !0,
        default: {
          x: 0,
          y: 0
        }
      }, {
        id: "highLum",
        name: "Highlights Luminance",
        type: "number",
        min: -100,
        max: 100,
        step: 1,
        default: 0
      }],
      passes: [{
        key: "color-correction-basic",
        glsl: lC,
        hdrGlsl: os(lC),
        uniforms: e => ol(t => {
          t[20] = l3(e.temperature) / 100, t[21] = l3(e.tint) / 100, t[22] = l3(e.exposure), t[23] = l3(e.contrast) / 100, t[24] = l3(e.highlights) / 100, t[25] = l3(e.shadows) / 100, t[26] = l3(e.whites) / 100, t[27] = l3(e.blacks) / 100, t[28] = l3(e.texture) / 100, t[29] = l3(e.clarity) / 100, t[30] = l3(e.dehaze) / 100, t[31] = l3(e.vibrance) / 100, t[8] = l3(e.saturation) / 100;
        })
      }, {
        key: "color-correction-mix-hs",
        glsl: lk,
        hdrGlsl: os(lk),
        uniforms: e => ol(t => {
          l0.forEach((r, a) => {
            t[12 + a] = l3(e[`hue${r}`]) / 180, t[20 + a] = l3(e[`sat${r}`]) / 100;
          });
        })
      }, {
        key: "color-correction-mix-lum",
        glsl: lR,
        hdrGlsl: os(lR),
        uniforms: e => ol(t => {
          l0.forEach((r, a) => {
            t[20 + a] = l3(e[`lum${r}`]) / 100;
          });
        })
      }, ...oe.map(e => {
        let t, r;
        return t = e.id, r = e.mode, {
          key: "color-correction-vs-curves",
          glsl: l_,
          hdrGlsl: os(l_),
          uniforms: e => ol(a => {
            let i = or(e[t], r < 3);
            for (let e = 0; e < i.length; e++) a[12 + 2 * e] = i[e].x, a[13 + 2 * e] = i[e].y;
            a[28] = i.every(e => .5 === e.y) ? 0 : i.length, a[29] = r;
          })
        };
      }), {
        key: "color-correction-wheels",
        glsl: lI,
        hdrGlsl: os(lI),
        uniforms: e => ol(t => {
          let r = l5(e.shadowWheel),
            a = l5(e.midWheel),
            i = l5(e.highWheel);
          t[20] = r.x, t[21] = r.y, t[22] = l3(e.shadowLum) / 100, t[23] = a.x, t[24] = a.y, t[25] = l3(e.midLum) / 100, t[26] = i.x, t[27] = i.y, t[28] = l3(e.highLum) / 100;
        })
      }]
    }, {
      id: "dither",
      name: "Dither",
      category: "Stylize",
      params: [{
        id: "type",
        name: "Type",
        type: "enum",
        options: ["Bayer 2x2", "Bayer 4x4", "Bayer 8x8", "Interleaved Gradient", "White Noise", "Floyd-Steinberg", "Atkinson", "Jarvis-Judice-Ninke", "Stucki", "Burkes", "Sierra", "Sierra Two-Row", "Sierra Lite"],
        default: 2
      }, {
        id: "levels",
        name: "Levels",
        type: "number",
        min: 2,
        max: 32,
        step: 1,
        integer: !0,
        default: 4
      }, {
        id: "pixelSize",
        name: "Pixel Size",
        type: "number",
        min: 1,
        max: 32,
        step: 1,
        default: 1
      }, {
        id: "monochrome",
        name: "Monochrome",
        type: "checkbox",
        default: 0
      }, {
        id: "amount",
        name: "Amount",
        type: "number",
        min: 0,
        max: 100,
        step: .5,
        default: 100
      }],
      passes: [{
        key: "dither",
        glsl: lA,
        layerSpace: !0,
        uniforms: e => ol(t => {
          t[20] = l3(e.type), t[21] = "number" == typeof e.levels ? e.levels : 4, t[22] = "number" == typeof e.pixelSize ? e.pixelSize : 1, t[23] = l3(e.monochrome), t[24] = ("number" == typeof e.amount ? e.amount : 100) / 100;
        })
      }]
    }, {
      id: "composite",
      name: "Composite",
      category: "Stylize",
      params: [{
        id: "opacity",
        name: "Opacity",
        type: "number",
        min: 0,
        max: 100,
        step: .5,
        default: 100
      }, {
        id: "blend",
        name: "Blending Mode",
        type: "enum",
        options: ["Normal", "Multiply", "Screen", "Overlay", "Add", "Darken", "Lighten", "Color Burn", "Linear Burn", "Color Dodge", "Soft Light", "Hard Light", "Vivid Light", "Linear Light", "Pin Light", "Hard Mix", "Difference", "Exclusion", "Subtract", "Divide", "Darker Color", "Lighter Color", "Hue", "Saturation", "Color", "Luminosity"],
        default: 0
      }, {
        id: "rgbOnly",
        name: "RGB Only",
        type: "checkbox",
        default: 0
      }, {
        id: "order",
        name: "Composite Order",
        type: "enum",
        options: ["Original On Top", "Original Behind"],
        default: 0
      }],
      passes: [{
        key: "composite-fx",
        glsl: l1,
        needsLayerOriginal: !0,
        uniforms: e => ol(t => {
          t[20] = ("number" == typeof e.opacity ? e.opacity : 100) / 100, t[21] = l3(e.blend), t[22] = "number" == typeof e.rgbOnly ? e.rgbOnly : 0, t[23] = l3(e.order);
        })
      }]
    }, {
      id: "alpha-offset",
      name: "Alpha Offset",
      category: "Keying",
      padded: !0,
      params: [l6, {
        id: "choke",
        name: "Choke Matte",
        type: "number",
        min: -100,
        max: 100,
        step: .5,
        default: 0
      }],
      passes: [{
        key: "blur-h",
        glsl: od,
        uniforms: e => ol(t => {
          t[20] = 2 * Math.abs(l3(e.choke)), t[21] = 1, t[22] = 0, t[24] = l8(e.quality);
        })
      }, {
        key: "blur-v",
        glsl: od,
        uniforms: e => ol(t => {
          t[20] = 2 * Math.abs(l3(e.choke)), t[21] = 0, t[22] = 1, t[24] = l8(e.quality);
        })
      }, {
        key: "choker-apply",
        glsl: l2,
        needsOriginal: !0,
        uniforms: e => ol(t => {
          t[20] = l3(e.choke);
        })
      }]
    }];
  sd.push({
    id: "mask",
    name: "Mask",
    category: "Mask",
    hidden: !0,
    params: [{
      id: "path",
      name: "Mask Path",
      type: "path",
      default: {
        closed: !1,
        vertices: []
      }
    }, {
      id: "mode",
      name: "Mode",
      type: "enum",
      options: ["Add", "Subtract", "None"],
      default: 0
    }, {
      id: "feather",
      name: "Mask Feather",
      type: "number",
      min: 0,
      max: 500,
      step: .5,
      default: 0
    }, {
      id: "opacity",
      name: "Mask Opacity",
      type: "number",
      min: 0,
      max: 100,
      step: 1,
      default: 100
    }, {
      id: "expansion",
      name: "Mask Expansion",
      type: "number",
      min: -500,
      max: 500,
      step: .5,
      default: 0
    }, {
      id: "inverted",
      name: "Inverted",
      type: "checkbox",
      default: 0
    }],
    passes: []
  }, {
    id: "stencil",
    name: "Stencil",
    category: "Mask",
    params: [{
      id: "stencilLayer",
      name: "Stencil Layer",
      type: "layer",
      default: ""
    }, {
      id: "channel",
      name: "Stencil Channel",
      type: "enum",
      options: ["Red", "Green", "Blue", "Alpha", "Luminance"],
      default: 3
    }, {
      id: "invert",
      name: "Invert",
      type: "checkbox",
      default: 0
    }, {
      id: "blend",
      name: "Blend With Original",
      type: "number",
      min: 0,
      max: 100,
      step: 1,
      default: 0
    }],
    passes: [{
      key: "stencil",
      glsl: om,
      mapLayerParam: "stencilLayer",
      mapLayerOpacitySlot: 21,
      uniforms: e => ol(t => {
        t[20] = l3(e.invert), t[21] = 1, t[22] = "number" == typeof e.channel ? e.channel : 3, t[23] = l3(e.blend);
      })
    }]
  }, {
    id: "audio-spectrum",
    name: "Audio Spectrum",
    category: "Generate",
    params: [{
      id: "audioLayer",
      name: "Audio Layer",
      type: "layer",
      default: ""
    }, {
      id: "path",
      name: "Path",
      type: "mask",
      default: ""
    }, {
      id: "frequency",
      name: "Frequency",
      type: "freqBand",
      default: {
        x: 20,
        y: 2e3
      }
    }, {
      id: "displayStyle",
      name: "Display Style",
      type: "enum",
      options: ["Bars", "Solid Wave", "Dots", "Outline"],
      default: 0
    }, {
      id: "frequencyBands",
      name: "Frequency bands",
      type: "number",
      min: 4,
      max: 256,
      step: 1,
      default: 64
    }, {
      id: "maximumHeight",
      name: "Maximum Height",
      type: "number",
      min: 0,
      max: 2e3,
      step: 1,
      default: 480
    }, {
      id: "audioOffset",
      name: "Audio Offset (milliseconds)",
      type: "number",
      min: -5e3,
      max: 5e3,
      step: .01,
      default: 0
    }, {
      id: "averageTime",
      name: "Average Time (milliseconds)",
      type: "number",
      min: 0,
      max: 2e3,
      step: 1,
      default: 0
    }, {
      id: "thickness",
      name: "Thickness",
      type: "number",
      min: .1,
      max: 100,
      step: .1,
      default: 3
    }, {
      id: "color",
      name: "Color",
      type: "color",
      default: {
        r: 1,
        g: 0,
        b: 1,
        a: 1
      }
    }, {
      id: "sideOptions",
      name: "Side Options",
      type: "enum",
      options: ["Side A & B", "Side A", "Side B"],
      default: 0
    }, {
      id: "durationAveraging",
      name: "Duration Averaging",
      type: "checkbox",
      default: 0
    }, {
      id: "compositeOnOriginal",
      name: "Composite On Original",
      type: "checkbox",
      default: 0
    }],
    passes: []
  }, {
    id: "puppet",
    name: "Puppet",
    category: "Distort",
    padded: !0,
    params: [{
      id: "expansion",
      name: "Expansion",
      type: "number",
      min: 0,
      max: 100,
      step: 1,
      static: !0,
      default: 3
    }, {
      id: "triangles",
      name: "Triangles",
      type: "number",
      min: 50,
      max: 2e3,
      step: 10,
      static: !0,
      default: 800
    }, {
      id: "smoothness",
      name: "Smoothness",
      type: "number",
      min: 0,
      max: 100,
      step: 1,
      default: 50
    }, {
      id: "meshData",
      name: "Mesh Data",
      type: "path",
      modifiers: [],
      default: {
        pins: []
      }
    }],
    passes: []
  }, {
    id: "mesh-warp",
    name: "Mesh Warp",
    category: "Distort",
    padded: !0,
    params: [{
      id: "rows",
      name: "Rows",
      type: "number",
      min: 1,
      max: 24,
      step: 1,
      integer: !0,
      static: !0,
      default: 3
    }, {
      id: "columns",
      name: "Columns",
      type: "number",
      min: 1,
      max: 24,
      step: 1,
      integer: !0,
      static: !0,
      default: 3
    }, {
      id: "quality",
      name: "Quality",
      type: "number",
      min: 1,
      max: 40,
      step: 1,
      integer: !0,
      static: !0,
      default: 4
    }, {
      id: "distortion",
      name: "Distortion",
      type: "number",
      min: -100,
      max: 100,
      step: .1,
      default: 100
    }, {
      id: "meshData",
      name: "Mesh Data",
      type: "path",
      modifiers: [],
      default: {}
    }],
    passes: []
  }), sd.push({
    id: "audio-reverb",
    name: "Reverb",
    category: "Audio",
    audioOnly: !0,
    params: [{
      id: "mix",
      name: "Mix",
      type: "number",
      min: 0,
      max: 100,
      step: .1,
      default: 30
    }, {
      id: "roomSize",
      name: "Room Size",
      type: "number",
      min: 0,
      max: 100,
      step: .1,
      default: 50
    }, {
      id: "decay",
      name: "Decay (seconds)",
      type: "number",
      min: .1,
      max: 10,
      step: .01,
      default: 2
    }, {
      id: "damping",
      name: "Damping",
      type: "number",
      min: 0,
      max: 100,
      step: .1,
      default: 50
    }, {
      id: "preDelay",
      name: "Pre-delay (milliseconds)",
      type: "number",
      min: 0,
      max: 200,
      step: .1,
      default: 0
    }],
    passes: []
  }, {
    id: "audio-delay",
    name: "Delay",
    category: "Audio",
    audioOnly: !0,
    params: [{
      id: "time",
      name: "Delay Time (milliseconds)",
      type: "number",
      min: 0,
      max: 2e3,
      step: .1,
      default: 300
    }, {
      id: "feedback",
      name: "Feedback",
      type: "number",
      min: 0,
      max: 95,
      step: .1,
      default: 30
    }, {
      id: "mix",
      name: "Mix",
      type: "number",
      min: 0,
      max: 100,
      step: .1,
      default: 30
    }, {
      id: "stereoOffset",
      name: "Stereo Offset",
      type: "number",
      min: -100,
      max: 100,
      step: .1,
      default: 0
    }],
    passes: []
  }, {
    id: "audio-pitch",
    name: "Pitch",
    category: "Audio",
    audioOnly: !0,
    params: [{
      id: "semitones",
      name: "Semitones",
      type: "number",
      min: -24,
      max: 24,
      step: 1,
      integer: !0,
      perPixel: .05,
      default: 0
    }, {
      id: "cents",
      name: "Fine (cents)",
      type: "number",
      min: -100,
      max: 100,
      step: 1,
      perPixel: .5,
      default: 0
    }, {
      id: "highQuality",
      name: "High Quality",
      type: "checkbox",
      default: 0
    }],
    passes: []
  }, {
    id: "audio-bitcrusher",
    name: "Bitcrusher",
    category: "Audio",
    audioOnly: !0,
    params: [{
      id: "bits",
      name: "Bit Depth",
      type: "number",
      min: 1,
      max: 16,
      step: 1,
      integer: !0,
      default: 8
    }, {
      id: "reduction",
      name: "Sample Rate Reduction",
      type: "number",
      min: 1,
      max: 50,
      step: 1,
      integer: !0,
      default: 4
    }, {
      id: "mix",
      name: "Mix",
      type: "number",
      min: 0,
      max: 100,
      step: .1,
      default: 100
    }],
    passes: []
  }, {
    id: "audio-distortion",
    name: "Distortion",
    category: "Audio",
    audioOnly: !0,
    params: [{
      id: "drive",
      name: "Drive",
      type: "number",
      min: 0,
      max: 100,
      step: .1,
      default: 30
    }, {
      id: "tone",
      name: "Tone",
      type: "number",
      min: 0,
      max: 100,
      step: .1,
      default: 50
    }, {
      id: "outputGain",
      name: "Output Gain (dB)",
      type: "number",
      min: -24,
      max: 24,
      step: .1,
      default: 0
    }, {
      id: "mix",
      name: "Mix",
      type: "number",
      min: 0,
      max: 100,
      step: .1,
      default: 100
    }],
    passes: []
  }, {
    id: "audio-pan",
    name: "Pan",
    category: "Audio",
    audioOnly: !0,
    params: [{
      id: "pan",
      name: "Left/Right Pan",
      type: "number",
      min: -100,
      max: 100,
      step: .1,
      default: 0
    }, {
      id: "width",
      name: "Stereo Width",
      type: "number",
      min: 0,
      max: 200,
      step: .1,
      default: 100
    }],
    passes: []
  }, {
    id: "audio-bass-treble",
    name: "Bass & Treble",
    category: "Audio",
    audioOnly: !0,
    params: [{
      id: "bass",
      name: "Bass (dB)",
      type: "number",
      min: -24,
      max: 24,
      step: .1,
      default: 0
    }, {
      id: "treble",
      name: "Treble (dB)",
      type: "number",
      min: -24,
      max: 24,
      step: .1,
      default: 0
    }, {
      id: "outputGain",
      name: "Output Gain (dB)",
      type: "number",
      min: -24,
      max: 24,
      step: .1,
      default: 0
    }],
    passes: []
  }), sd.push({
    id: "inflate",
    name: "Inflate",
    category: "Paths",
    pathOnly: !0,
    params: [{
      id: "amount",
      name: "Amount",
      type: "number",
      min: -200,
      max: 200,
      step: .1,
      default: 0
    }],
    passes: []
  }, {
    id: "offset-path",
    name: "Offset Path",
    category: "Paths",
    pathOnly: !0,
    params: [{
      id: "amount",
      name: "Amount",
      type: "number",
      min: -1e3,
      max: 1e3,
      step: .1,
      default: 0
    }, {
      id: "copies",
      name: "Copies",
      type: "number",
      min: 1,
      max: 50,
      step: 1,
      integer: !0,
      default: 1
    }, {
      id: "copyOffset",
      name: "Copy Offset",
      type: "number",
      min: -50,
      max: 50,
      step: 1,
      integer: !0,
      default: 0
    }, {
      id: "miterLimit",
      name: "Miter Limit",
      type: "number",
      min: 1,
      max: 100,
      step: .1,
      default: 4
    }, {
      id: "union",
      name: "Union",
      type: "checkbox",
      default: 1
    }],
    passes: []
  }, {
    id: "swiggle",
    name: "Swiggle",
    category: "Paths",
    pathOnly: !0,
    params: [{
      id: "amount",
      name: "Amount",
      type: "number",
      min: -500,
      max: 500,
      step: .1,
      default: 0
    }, {
      id: "detail",
      name: "Detail",
      type: "number",
      min: .05,
      max: 40,
      step: .05,
      default: 3
    }, {
      id: "phase",
      name: "Phase",
      type: "number",
      min: -3600,
      max: 3600,
      step: 1,
      default: 0
    }, {
      id: "seed",
      name: "Seed",
      type: "number",
      min: 0,
      max: 9999,
      step: 1,
      integer: !0,
      default: 0
    }, {
      id: "points",
      name: "Corner Points",
      type: "checkbox",
      default: 0
    }],
    passes: []
  }, {
    id: "wave-path",
    name: "Wave",
    category: "Paths",
    pathOnly: !0,
    params: [{
      id: "amount",
      name: "Amount",
      type: "number",
      min: -500,
      max: 500,
      step: .1,
      default: 0
    }, {
      id: "wavelength",
      name: "Wavelength",
      type: "number",
      min: 1,
      max: 1e3,
      step: 1,
      default: 40
    }, {
      id: "shape",
      name: "Shape",
      type: "enum",
      options: ["Sine", "Square", "Triangle", "Sawtooth"],
      default: 0
    }, {
      id: "phase",
      name: "Phase",
      type: "number",
      min: -3600,
      max: 3600,
      step: 1,
      default: 0
    }, {
      id: "points",
      name: "Corner Points",
      type: "checkbox",
      default: 0
    }],
    passes: []
  }, {
    id: "twist",
    name: "Twist",
    category: "Paths",
    pathOnly: !0,
    params: [{
      id: "angle",
      name: "Angle",
      type: "number",
      min: -3600,
      max: 3600,
      step: .1,
      default: 0
    }, {
      id: "center",
      name: "Center",
      type: "vec2",
      default: {
        x: 0,
        y: 0
      }
    }],
    passes: []
  }, {
    id: "round-corners",
    name: "Round Corners",
    category: "Paths",
    pathOnly: !0,
    params: [{
      id: "radius",
      name: "Radius",
      type: "number",
      min: 0,
      max: 1e3,
      step: .1,
      default: 0
    }],
    passes: []
  });
  let sf = new Map(sd.map(e => [e.id, e]));
  function sm(e) {
    let t = e.props.type;
    return "image" === t || "video" === t || "precomp" === t;
  }
  function sh(e, t, r, a) {
    let i = e.props;
    switch (i.type) {
      case "image":
      case "video":
        {
          let e = "image" === i.type ? i.image.assetId : i.video.assetId,
            t = r.find(t => t.id === e);
          return t ? {
            x: t.width,
            y: t.height
          } : {
            x: 100,
            y: 100
          };
        }
      case "precomp":
        {
          let e = a.find(e => e.id === i.precomp.compId);
          return e ? {
            x: e.width,
            y: e.height
          } : {
            x: t.width,
            y: t.height
          };
        }
      default:
        return;
    }
  }
  function sy(e, t = sA) {
    let r = function (e, t = sA) {
      let r = [];
      for (let a of t(e)) {
        let e = sk(sC(a.points).map(e => [e.x, e.y]));
        e.length >= 3 && sT(e) >= .5 && r.push(e);
      }
      return r;
    }(e, t);
    if (0 === r.length) return [];
    if (1 === r.length) return sb([r[0]]);
    let a = "evenodd" === e.fillRule,
      i = r.map(e => ({
        ring: e,
        orientation: sI(e) > 0 ? 1 : -1,
        inside: sE(e)
      })),
      n = i.map(e => {
        let t = e.orientation,
          r = 0;
        if (e.inside) for (let a of i) a.ring !== e.ring && sL(e.inside, a.ring) && (t += a.orientation, r++);
        return {
          ...e,
          depth: r,
          solid: a ? r % 2 == 0 : 0 !== t
        };
      });
    n.sort((e, t) => e.depth - t.depth);
    let o = [];
    for (let e of n) if (e.inside) try {
      e.solid ? o = 0 === o.length ? is.default.union([e.ring]) : is.default.union(o, [e.ring]) : o.length > 0 && (o = is.default.difference(o, [e.ring]));
    } catch {}
    return o;
  }
  function sg(e, t) {
    return Array(e).fill(t);
  }
  function sx(e, t, r, a, i, n) {
    var o, l, s;
    let p,
      u,
      c,
      d = a || "square" !== i ? e : (o = e, l = t[0], s = t[t.length - 1], u = (p = o.slice()).length, c = (e, t, r) => {
        let a = e.x - t.x,
          i = e.y - t.y,
          n = Math.hypot(a, i);
        return n < 1e-9 ? e : {
          x: e.x + a / n * r,
          y: e.y + i / n * r
        };
      }, p[0] = c(p[0], p[1], l), p[u - 1] = c(p[u - 1], p[u - 2], s), p),
      f = function (e, t, r, a) {
        let i = e.length,
          n = r ? i : i - 1;
        if (n < 1) return null;
        let o = [];
        for (let t = 0; t < n; t++) {
          let r = e[t],
            a = e[(t + 1) % i],
            n = a.x - r.x,
            l = a.y - r.y,
            s = Math.hypot(n, l);
          if (s < 1e-9) {
            o.push(o.length > 0 ? o[o.length - 1] : {
              x: 1,
              y: 0
            });
            continue;
          }
          o.push({
            x: n / s,
            y: l / s
          });
        }
        let l = [],
          s = [];
        for (let p = 0; p < i; p++) {
          let i = r ? o[(p - 1 + n) % n] : o[Math.max(0, p - 1)],
            u = r ? o[p % n] : o[Math.min(n - 1, p)],
            c = function (e, t, r) {
              let a = 1 + (e.x * t.x + e.y * t.y);
              if (a > 1e-6) {
                let i = (e.x + t.x) / a,
                  n = (e.y + t.y) / a;
                if (Math.hypot(i, n) <= ("miter" === r ? 4 : 1.08)) {
                  let e = [{
                    x: i,
                    y: n
                  }];
                  return {
                    plus: e,
                    minus: e
                  };
                }
              }
              let i = function (e, t) {
                  let r = Math.atan2(e.x * t.y - e.y * t.x, Math.max(-1, Math.min(1, e.x * t.x + e.y * t.y))),
                    a = Math.max(1, Math.min(8, Math.ceil(Math.abs(r) / (Math.PI / 8)))),
                    i = [];
                  for (let t = 0; t <= a; t++) {
                    let n = r * t / a,
                      o = Math.cos(n),
                      l = Math.sin(n);
                    i.push({
                      x: e.x * o - e.y * l,
                      y: e.x * l + e.y * o
                    });
                  }
                  return i;
                }(e, t),
                n = function (e, t) {
                  let r = 1 + e.x * t.x + e.y * t.y;
                  if (r > 1e-6) {
                    let a = (e.x + t.x) / r,
                      i = (e.y + t.y) / r,
                      n = Math.hypot(a, i);
                    if (n <= 4) return {
                      x: a,
                      y: i
                    };
                    if (n > 1e-9) return {
                      x: a / n * 4,
                      y: i / n * 4
                    };
                  }
                  let a = e.x + t.x,
                    i = e.y + t.y,
                    n = Math.hypot(a, i);
                  return n > 1e-9 ? {
                    x: a / n,
                    y: i / n
                  } : {
                    x: e.x,
                    y: e.y
                  };
                }(e, t),
                o = Array(i.length).fill(n);
              return e.x * t.y - e.y * t.x < 0 ? {
                plus: i,
                minus: o
              } : {
                plus: o,
                minus: i
              };
            }({
              x: -i.y,
              y: i.x
            }, {
              x: -u.y,
              y: u.x
            }, a),
            d = t[Math.min(p, t.length - 1)];
          for (let t = 0; t < c.plus.length; t++) {
            let r = c.plus[t],
              a = c.minus[t];
            l.push([e[p].x + r.x * d, e[p].y + r.y * d]), s.push([e[p].x - a.x * d, e[p].y - a.y * d]);
          }
        }
        return l.length < 2 ? null : {
          left: l,
          right: s
        };
      }(d, t, a, n);
    if (!f) return null;
    let {
        left: m,
        right: h
      } = f,
      y = [];
    if (!a && "round" === i) {
      let e = t[0],
        r = t[t.length - 1];
      e > .25 && y.push(s_(d[0], e)), r > .25 && y.push(s_(d[d.length - 1], r));
    }
    if (!a) return {
      outer: m,
      inner: h,
      closed: !1,
      caps: y,
      solid: !0
    };
    let g = Math.abs(sI(m)),
      x = Math.abs(sI(h)),
      v = g >= x ? m : h,
      b = g >= x ? h : m;
    return {
      outer: v,
      inner: b,
      closed: !0,
      caps: y,
      solid: function (e, t, r, a) {
        let i = Math.abs(sI(e.map(e => [e.x, e.y]))),
          n = 0;
        for (let t = 0; t < e.length; t++) {
          let r = e[t],
            a = e[(t + 1) % e.length];
          n += Math.hypot(a.x - r.x, a.y - r.y);
        }
        if (n > 1e-9 && a >= 2 * i / n) return !0;
        let o = Math.abs(sI(r)),
          l = Math.abs(sI(t));
        return !!(o < .25) || !(o < .999 * i) || !(l > i);
      }(d, v, b, r)
    };
  }
  function sv(e, t, r) {
    let a = r[0] - t[0],
      i = r[1] - t[1],
      n = Math.hypot(a, i);
    return n < 1e-9 ? Math.hypot(e[0] - t[0], e[1] - t[1]) : Math.abs((e[0] - t[0]) * i - (e[1] - t[1]) * a) / n;
  }
  function sb(e) {
    let t = e.filter(e => e.length >= 3);
    if (0 === t.length) return [];
    try {
      return is.default.union([t[0]], ...t.slice(1).map(e => [e]));
    } catch {
      return t.map(e => [e]);
    }
  }
  function sS(e, t) {
    if (0 === e.length) return t;
    if (0 === t.length) return e;
    try {
      return is.default.union(e, t);
    } catch {
      return [...e, ...t];
    }
  }
  function sP(e, t) {
    if (0 === e.length || 0 === t.length) return e;
    try {
      return is.default.difference(e, t);
    } catch {
      return e;
    }
  }
  function sM(e, t) {
    return t.x > e.x && t.y > e.y ? [[[[e.x, e.y], [t.x, e.y], [t.x, t.y], [e.x, t.y]]]] : [];
  }
  e.s(["COLOR_MIXER_BANDS", 0, l0, "COLOR_MIXER_GAIN_LIMIT", 0, 100, "COLOR_MIXER_HUE_LIMIT", 0, 180, "EFFECTS", 0, sd, "EFFECTS_BY_ID", 0, sf, "MINIMAX_GLSL", 0, oR, "allowedModifiersForEffectPath", 0, function (e, t) {
    let r = /^effects\.([^.]+)\.([^.]+)$/.exec(t);
    if (!r || !e) return;
    let a = e.effects.find(e => e.id === r[1]);
    if (!a) return;
    let i = sf.get(a.effectId),
      n = i?.params.find(e => e.id === r[2]);
    if (n) {
      if (n.modifiers) return n.modifiers;
      switch (n.type) {
        case "number":
        case "vec2":
        case "freqBand":
          return n.integer ? oa : on;
        case "path":
        case "curve":
          return oi;
        case "checkbox":
        case "color":
        case "enum":
        case "gradient":
        case "layer":
        case "mask":
        case "text":
          return oa;
      }
      return;
    }
    return "puppet" === a.effectId && r[2].startsWith("pin_") ? on : oa;
  }, "defaultEffectParams", 0, function (e) {
    let t = {};
    for (let r of e.params) t[r.id] = {
      value: JSON.parse(JSON.stringify(r.default)),
      keyframes: []
    };
    return t;
  }, "effectParamMin", 0, oo, "isAudioEffect", 0, function (e) {
    return sf.get(e)?.audioOnly === !0;
  }, "isEffectParamVisible", 0, function (e, t, r) {
    if (!e.showIf) return !0;
    let a = t.params[e.showIf.param]?.value,
      i = r.find(t => t.id === e.showIf.param),
      n = Math.round("number" == typeof a ? a : i?.default ?? 0);
    return !(void 0 !== e.showIf.equals && n !== e.showIf.equals || void 0 !== e.showIf.notEquals && n === e.showIf.notEquals || void 0 !== e.showIf.in && !e.showIf.in.includes(n) || void 0 !== e.showIf.notIn && e.showIf.notIn.includes(n));
  }], 39205);
  let sA = e => nC(e, 12);
  function sw(e) {
    return tw(e).some(e => {
      let t = e.vertices;
      return t.length >= 3 || 2 === t.length && t.some(e => Math.abs(e.in.x) > 1e-6 || Math.abs(e.in.y) > 1e-6 || Math.abs(e.out.x) > 1e-6 || Math.abs(e.out.y) > 1e-6);
    });
  }
  function s_(e, t, r = 12) {
    let a = [];
    for (let i = 0; i < r; i++) {
      let n = i / r * Math.PI * 2;
      a.push([e.x + Math.cos(n) * t, e.y + Math.sin(n) * t]);
    }
    return a;
  }
  function sC(e) {
    let t = [];
    for (let r of e) {
      let e = t[t.length - 1];
      e && 1e-7 > Math.abs(e.x - r.x) && 1e-7 > Math.abs(e.y - r.y) || t.push(r);
    }
    if (t.length > 2) {
      let e = t[0],
        r = t[t.length - 1];
      1e-7 > Math.abs(e.x - r.x) && 1e-7 > Math.abs(e.y - r.y) && t.pop();
    }
    return t;
  }
  function sk(e, t = .05) {
    let r = function (e) {
      let t = e.length;
      for (; t > 1;) {
        let r = e[0],
          a = e[t - 1];
        if (1e-9 > Math.abs(r[0] - a[0]) && 1e-9 > Math.abs(r[1] - a[1])) t--;else break;
      }
      return t === e.length ? e : e.slice(0, t);
    }(e);
    if (r.length <= 3) return r;
    let a = r.length,
      i = function (e) {
        let t = 0,
          r = -1,
          a = e.length;
        for (let i = 0; i < a; i++) {
          let n = sR(e[i], e[(i - 1 + a) % a], e[(i + 1) % a]);
          n > r && (r = n, t = i);
        }
        return t;
      }(r),
      n = [r[i]];
    for (let e = 1; e < a; e++) {
      let o = r[(i + e) % a],
        l = r[(i + e + 1) % a];
      sR(o, n[n.length - 1], l) < t || n.push(o);
    }
    return n.length >= 3 ? n : r;
  }
  function sR(e, t, r) {
    let a = r[0] - t[0],
      i = r[1] - t[1],
      n = Math.hypot(a, i);
    return n < 1e-9 ? Math.hypot(e[0] - t[0], e[1] - t[1]) : Math.abs((e[0] - t[0]) * i - (e[1] - t[1]) * a) / n;
  }
  function sI(e) {
    let t = 0;
    for (let r = 0; r < e.length; r++) {
      let a = e[r],
        i = e[(r + 1) % e.length];
      t += a[0] * i[1] - i[0] * a[1];
    }
    return t / 2;
  }
  function sT(e) {
    let t = 1 / 0,
      r = 1 / 0,
      a = -1 / 0,
      i = -1 / 0;
    for (let [n, o] of e) n < t && (t = n), o < r && (r = o), n > a && (a = n), o > i && (i = o);
    return Math.max(a - t, i - r);
  }
  function sL(e, t) {
    let r = !1;
    for (let a = 0, i = t.length - 1; a < t.length; i = a++) {
      let [n, o] = t[a],
        [l, s] = t[i];
      o > e.y != s > e.y && e.x < (l - n) * (e.y - o) / (s - o) + n && (r = !r);
    }
    return r;
  }
  function sE(e) {
    if (e.length < 3) return null;
    let t = Math.max(1e-6, 1e-4 * sT(e)),
      r = e.length,
      a = sI(e) > 0 ? 1 : -1;
    for (let i = 0; i < r; i++) {
      let n = e[i],
        o = e[(i + 1) % r],
        l = o[0] - n[0],
        s = o[1] - n[1],
        p = Math.hypot(l, s);
      if (p < 1e-9) continue;
      let u = -s / p * t * a,
        c = l / p * t * a,
        d = {
          x: (n[0] + o[0]) / 2 + u,
          y: (n[1] + o[1]) / 2 + c
        };
      if (sL(d, e)) return d;
    }
    let i = 0,
      n = 0;
    for (let [t, r] of e) i += t, n += r;
    let o = {
      x: i / r,
      y: n / r
    };
    if (sL(o, e)) return o;
    for (let t = 0; t < r; t++) for (let a = t + 2; a < r; a++) {
      let r = {
        x: (e[t][0] + e[a][0]) / 2,
        y: (e[t][1] + e[a][1]) / 2
      };
      if (sL(r, e)) return r;
    }
    return null;
  }
  function sO(e, t, r, a = !1) {
    let i = "boolean" == typeof a ? {
        includeExpansion: a
      } : a,
      n = [];
    for (let r of e.effects) {
      if ("mask" !== r.effectId || !r.enabled) continue;
      let e = r.params.mode,
        a = e ? rO(e, t) : 0;
      if (2 === a) continue;
      if (!i.countTransparent) {
        let e = r.params.opacity;
        if ((e ? rO(e, t) : 100) <= .01) continue;
      }
      let o = r.params.path;
      if (!o) continue;
      let l = rO(o, t);
      if (!l || !sw(l)) continue;
      let s = r.params.inverted;
      n.push({
        path: l,
        subtract: 1 === a,
        inverted: !!s && rO(s, t) >= .5,
        expansion: i.includeExpansion && r.params.expansion ? rO(r.params.expansion, t) : 0
      });
    }
    if (0 === n.length) return null;
    let o = n[0].subtract ? r : [];
    for (let e of n) {
      let t = function (e, t) {
        let r = Number.isFinite(t) ? t : 0,
          a = sz.get(e),
          i = a?.get(r);
        if (i) return i;
        let n = sy(e);
        if (Math.abs(r) > .01) {
          let t = new ip.default.ClipperOffset(4, 100);
          for (let r of nC(e, 24)) t.AddPath(r.points.map(e => ({
            X: Math.round(1e3 * e.x),
            Y: Math.round(1e3 * e.y)
          })), ip.default.JoinType.jtRound, r.closed ? ip.default.EndType.etClosedLine : ip.default.EndType.etOpenRound);
          let a = new ip.default.PolyTree();
          t.Execute(a, 1e3 * Math.abs(r));
          let i = ip.default.JS.PolyTreeToExPolygons(a).map(e => [e.outer, ...e.holes].map(e => e.map(e => [e.X / 1e3, e.Y / 1e3])));
          n = r > 0 ? sS(n, i) : sP(n, i);
        }
        return a || (a = new Map(), sz.set(e, a)), a.size >= 4 && a.clear(), a.set(r, n), n;
      }(e.path, e.expansion);
      e.inverted && (t = sP(r, t)), o = e.subtract ? sP(o, t) : sS(o, t);
    }
    return {
      region: o
    };
  }
  function sU(e, t, r) {
    let a = sO(e, t, r, {
      includeExpansion: !0,
      countTransparent: !0
    });
    return a ? sN(a.region, r) : r;
  }
  e.s(["interiorPoint", 0, sE, "pathCanEnclose", 0, sw, "pathRegion", 0, sy, "pointInRing", 0, sL, "rectRegion", 0, sM, "regionArea", 0, function (e) {
    let t = 0;
    for (let r of e) for (let e = 0; e < r.length; e++) {
      let a = Math.abs(sI(r[e]));
      t += 0 === e ? a : -a;
    }
    return t;
  }, "regionBounds", 0, function (e) {
    let t = 1 / 0,
      r = 1 / 0,
      a = -1 / 0,
      i = -1 / 0,
      n = !1;
    for (let o of e) for (let [e, l] of o[0] ?? []) n = !0, e < t && (t = e), l < r && (r = l), e > a && (a = e), l > i && (i = l);
    return n ? {
      min: {
        x: t,
        y: r
      },
      max: {
        x: a,
        y: i
      }
    } : null;
  }, "regionDifference", 0, sP, "regionUnion", 0, sS, "ribbonsRegion", 0, function (e) {
    let t = [];
    for (let r of e) {
      let e = [];
      for (let t of (r.outer.length >= 3 && (e = r.closed && !r.solid && r.inner.length >= 3 ? [[r.outer, r.inner.slice().reverse()]] : r.closed ? [[r.outer]] : sb([[...r.outer, ...r.inner.slice().reverse()]])), r.caps)) e = sS(e, [[t]]);
      t = sS(t, e);
    }
    return t;
  }, "signedArea", 0, sI, "simplifyRegion", 0, function (e, t = .2) {
    let r = [];
    for (let a of e) {
      let e = a.map(e => sk(e, t)).filter(e => e.length >= 3);
      e.length > 0 && r.push(e);
    }
    return r;
  }, "simplifyRibbon", 0, function (e, t = .2) {
    let r = Math.min(e.outer.length, e.inner.length);
    if (r < 4) return e;
    let a = Array(r).fill(!0),
      i = r,
      n = 0;
    for (let o = 1; o < r - !e.closed; o++) {
      let l = (o + 1) % r,
        s = sv(e.outer[o], e.outer[n], e.outer[l]),
        p = sv(e.inner[o], e.inner[n], e.inner[l]);
      if (s < t && p < t && i > 3) {
        a[o] = !1, i--;
        continue;
      }
      n = o;
    }
    if (i === r) return e;
    let o = [],
      l = [];
    for (let t = 0; t < r; t++) a[t] && (o.push(e.outer[t]), l.push(e.inner[t]));
    return {
      ...e,
      outer: o,
      inner: l
    };
  }, "simplifyRing", 0, sk, "strokeRibbons", 0, function (e, t, r = "round", a = "round", i) {
    let n = t / 2;
    if (!(n > .25)) return [];
    let o = !!i && nc(i),
      l = !!i && nf(i),
      s = [];
    for (let t of nC(e, 12)) {
      let e = sC(t.points);
      if (0 !== e.length) {
        if (1 === e.length) {
          "round" === r && s.push({
            outer: [],
            inner: [],
            closed: !1,
            caps: [s_(e[0], n)],
            solid: !0
          });
          continue;
        }
        if (!o && !l) {
          let i = sx(e, sg(e.length, n), n, t.closed, r, a);
          i && s.push(i);
          continue;
        }
        for (let p of o ? ng(e, t.closed, i) : [{
          points: t.closed ? [...e, e[0]] : e,
          start: 0,
          end: 1
        }]) {
          let e = sC(p.points);
          if (e.length < 2) continue;
          let t = l ? function (e, t, r) {
              let a = [0];
              for (let t = 1; t < e.length; t++) a.push(a[t - 1] + Math.hypot(e[t].x - e[t - 1].x, e[t].y - e[t - 1].y));
              let i = a[a.length - 1];
              return i < 1e-9 ? sg(e.length, t) : a.map(e => t * nm(e / i, r));
            }(e, n, i) : sg(e.length, n),
            o = sx(e, t, n, !1, r, a);
          o && s.push(o);
        }
      }
    }
    return s;
  }, "transformRegion", 0, function (e, t) {
    return e.map(e => e.map(e => e.map(([e, r]) => [t[0] * e + t[2] * r + t[4], t[1] * e + t[3] * r + t[5]])));
  }, "transformRibbon", 0, function (e, t) {
    let r = e => e.map(([e, r]) => [t[0] * e + t[2] * r + t[4], t[1] * e + t[3] * r + t[5]]);
    return {
      ...e,
      outer: r(e.outer),
      inner: r(e.inner),
      caps: e.caps.map(r)
    };
  }], 3970);
  let sz = new WeakMap();
  function sN(e, t) {
    return 0 === e.length || 0 === t.length ? [] : sP(e, sP(e, t));
  }
  function sB(e, t) {
    return [e[0] * t[0] + e[2] * t[1], e[1] * t[0] + e[3] * t[1], e[0] * t[2] + e[2] * t[3], e[1] * t[2] + e[3] * t[3], e[0] * t[4] + e[2] * t[5] + e[4], e[1] * t[4] + e[3] * t[5] + e[5]];
  }
  function sF(e, t, r, a) {
    let i = r * Math.PI / 180,
      n = Math.cos(i),
      o = Math.sin(i),
      l = t.x / 100,
      s = t.y / 100,
      p = n * l,
      u = o * l,
      c = -o * s,
      d = n * s;
    return [p, u, c, d, e.x - (p * a.x + c * a.y), e.y - (u * a.x + d * a.y)];
  }
  function sD(e) {
    let t = e[0] * e[3] - e[1] * e[2];
    return 1e-12 > Math.abs(t) ? null : [e[3] / t, -e[1] / t, -e[2] / t, e[0] / t, (e[2] * e[5] - e[3] * e[4]) / t, (e[1] * e[4] - e[0] * e[5]) / t];
  }
  e.s(["hullFootageRegion", 0, sU, "maskLocalRegion", 0, sO, "maskedFootageRegion", 0, function (e, t, r) {
    let a = sO(e, t, r, !0);
    return a ? sN(a.region, r) : [];
  }, "regionIntersect", 0, sN], 51303);
  let sj = [1, 0, 0, 1, 0, 0];
  function sX(e, t) {
    let r = a6(e, t);
    if (!r) return null;
    let a = 1,
      i = "video" === e.props.type ? e.props.video.tracking?.stabilize?.strength : void 0;
    if (i) {
      let e = rO(i, t);
      "number" == typeof e && (a = Math.max(0, Math.min(1, e / 100)));
    }
    if (a <= 0) return null;
    let n = a >= 1 ? r : r.map((e, t) => sj[t] + (e - sj[t]) * a),
      o = it(e, a);
    return sB([o.scale, 0, 0, o.scale, -o.center.x * o.scale, -o.center.y * o.scale], n);
  }
  function sW(e, t, r) {
    let a = ii(e, t, r),
      i = sX(e, r);
    return i ? sB(i, a) : a;
  }
  function sY(e, t, r) {
    let a = tT(t);
    return a ? sW(e, a, r) : t.parentStabilized ? sX(e, r) : null;
  }
  function sH(e, t, r, a, i = !1) {
    let n = i ? (r, a, i) => rO(r, a, rf(e, t, i)) : (e, t) => tJ(e, t),
      o = sF(n(t.transform.position, r, "transform.position"), n(t.transform.scale, r, "transform.scale"), n(t.transform.rotation, r, "transform.rotation"), n(t.transform.anchor, r, "transform.anchor"));
    if (t.parentId && !a.has(t.parentId)) {
      let n = e.layers.find(e => e.id === t.parentId);
      if (n) {
        a.add(t.parentId);
        let l = sH(e, n, r, a, i),
          s = sY(n, t, r);
        return s && (l = sB(l, s)), sB(l, o);
      }
    }
    return o;
  }
  function sq(e, t) {
    return t >= e.inPoint && t < e.outPoint;
  }
  function sG(e, t) {
    let r = e => ({
        x: t[0] * e.x + t[2] * e.y,
        y: t[1] * e.x + t[3] * e.y
      }),
      a = e => ({
        closed: e.closed,
        vertices: e.vertices.map(e => {
          let a;
          return {
            p: (a = e.p, {
              x: t[0] * a.x + t[2] * a.y + t[4],
              y: t[1] * a.x + t[3] * a.y + t[5]
            }),
            in: r(e.in),
            out: r(e.out)
          };
        })
      });
    return {
      ...a({
        closed: e.closed,
        vertices: e.vertices
      }),
      ...(e.subpaths && e.subpaths.length > 0 ? {
        subpaths: e.subpaths.map(a)
      } : {}),
      ...(e.fillRule ? {
        fillRule: e.fillRule
      } : {})
    };
  }
  function s$(e, t, r) {
    let a = function (e, t, r) {
      if ("connector" !== t.props.type) return [];
      let a = [];
      for (let i of t.props.shape.layerIds) {
        if (!i || i === t.id) continue;
        let n = e.layers.find(e => e.id === i);
        if (!n || eK(n) || "audio" === n.props.type || !sq(n, r)) continue;
        let o = sH(e, n, r, new Set([n.id]), !0),
          l = sX(n, r);
        l && (o = sB(o, l));
        let s = rO(n.transform.anchor, r, rf(e, n));
        a.push({
          x: o[0] * s.x + o[2] * s.y + o[4],
          y: o[1] * s.x + o[3] * s.y + o[5]
        });
      }
      return a;
    }(e, t, r);
    if (!(a.length < 2)) return {
      closed: a.length > 2 && "connector" === t.props.type && !0 === t.props.shape.closed,
      vertices: a.map(e => ({
        p: e,
        in: {
          x: 0,
          y: 0
        },
        out: {
          x: 0,
          y: 0
        }
      }))
    };
  }
  function sJ(e, t) {
    let r;
    if ("shape" !== e.props.type) return;
    let a = e.props.shape;
    if ("path" === a.kind) r = a.path ? rO(a.path, t) : void 0;else {
      r = il(a.kind, {
        x: 0,
        y: 0
      }, rO(a.size, t), {
        points: Math.round(rO(a.points, t)),
        innerRatio: rO(a.innerRadius, t),
        phaseDeg: a.phase ?? 0
      });
      let e = rO(a.cornerRadius, t);
      "rectangle" === a.kind && e > 0 && (r = i4(r, e));
    }
    if (r) return sV(e, t, r);
  }
  function sV(e, t, r) {
    let a = r;
    for (let r of sQ(e, t)) sf.get(r.effectId)?.pathOnly && (a = iu(a, r.effectId, r.params));
    return a;
  }
  function sZ(e, t, r) {
    return (t.x - e.x) * (r.y - e.y) - (t.y - e.y) * (r.x - e.x);
  }
  function sK(e, t, r) {
    let a = function (e) {
      let t = [...e].sort((e, t) => e.x - t.x || e.y - t.y),
        r = [];
      for (let e of t) {
        let t = r[r.length - 1];
        t && t.x === e.x && t.y === e.y || r.push(e);
      }
      if (r.length < 3) return r;
      let a = [];
      for (let e of r) {
        for (; a.length >= 2 && 0 >= sZ(a[a.length - 2], a[a.length - 1], e);) a.pop();
        a.push(e);
      }
      let i = [];
      for (let e = r.length - 1; e >= 0; e--) {
        let t = r[e];
        for (; i.length >= 2 && 0 >= sZ(i[i.length - 2], i[i.length - 1], t);) i.pop();
        i.push(t);
      }
      a.pop(), i.pop();
      let n = a.concat(i);
      return n.length >= 3 ? n : [r[0], r[r.length - 1]];
    }(function (e, t, r) {
      if ("convexHull" !== t.props.type) return [];
      let a = [];
      for (let i of t.props.shape.layerIds) {
        if (!i || i === t.id) continue;
        let n = e.layers.find(e => e.id === i);
        if (!n || n.adjustment) continue;
        let o = "shape" === n.props.type;
        if (!o && !sm(n) || !sq(n, r)) continue;
        let l = o ? function (e, t) {
          let r = sJ(e, t);
          if (!r) return [];
          let a = [];
          for (let e of nC(r, 16)) a.push(...e.points);
          return a;
        }(n, r) : function (e, t, r) {
          let a = rf(e),
            i = sh(t, e, a.assets ?? [], a.compositions ?? [e]);
          if (!i) return [];
          let n = sM({
              x: -i.x / 2,
              y: -i.y / 2
            }, {
              x: i.x / 2,
              y: i.y / 2
            }),
            o = [];
          for (let e of sU(t, r, n)) for (let t of e) for (let [e, r] of t) o.push({
            x: e,
            y: r
          });
          return o;
        }(e, n, r);
        if (0 === l.length) continue;
        let s = sH(e, n, r, new Set([n.id]), !0),
          p = sX(n, r);
        for (let e of (p && (s = sB(s, p)), l)) {
          let t = s[0] * e.x + s[2] * e.y + s[4],
            r = s[1] * e.x + s[3] * e.y + s[5];
          Number.isFinite(t) && Number.isFinite(r) && a.push({
            x: t,
            y: r
          });
        }
      }
      return a;
    }(e, t, r));
    if (!(a.length < 2)) return {
      closed: !0,
      vertices: a.map(e => ({
        p: e,
        in: {
          x: 0,
          y: 0
        },
        out: {
          x: 0,
          y: 0
        }
      }))
    };
  }
  function sQ(e, t, r) {
    return e.effects.filter(e => e.enabled).map(a => {
      if (r && a.effectId === az && "tracker" === aN(a)) return {
        effectId: a.effectId,
        instanceId: a.id,
        params: function (e, t, r, a) {
          let {
              layerId: i,
              corners: n
            } = aD(r),
            o = rf(e),
            l = {};
          for (let e of aB) {
            let s = n[e.id],
              p = i && s ? rp(o, a, i, s, t, `effects.${r.id}.${e.id}`) : null;
            l[e.id] = p ?? {
              x: 0,
              y: 0
            };
          }
          return l;
        }(r, e, a, t)
      };
      let i = {};
      try {
        for (let [r, n] of Object.entries(a.params)) rm(e, `effects.${a.id}.${r}`), i[r] = rO(n, t);
      } finally {
        rm(void 0, void 0);
      }
      return {
        effectId: a.effectId,
        instanceId: a.id,
        params: i
      };
    });
  }
  function s0(e, t, r, a = !1, i = r) {
    rd(e);
    let n = eK(t) ? [1, 0, 0, 1, 0, 0] : sH(e, t, r, new Set([t.id]), !0),
      o = sX(t, i),
      l = null !== o && a8(t);
    return o && !l && (n = sB(n, o)), {
      layer: t,
      matrix: n,
      ...(l ? {
        stabilizeSample: o
      } : {}),
      opacity: Math.max(0, Math.min(1, rO(t.transform.opacity, r) / 100)),
      blendMode: t.blendMode,
      effects: sQ(t, r, e),
      values: function (e, t, r, a = 30) {
        let i = {};
        switch (t.props.type) {
          case "shape":
            {
              let e = t.props.shape;
              i.kind = e.kind, i.size = rO(e.size, r), i.fill = rO(e.fill, r), i.stroke = rO(e.stroke, r), i.strokeWidth = rO(e.strokeWidth, r), i.cornerRadius = rO(e.cornerRadius, r), i.points = rO(e.points, r), i.innerRadius = rO(e.innerRadius, r), i.phase = e.phase ?? 0, "path" === e.kind && e.path && (i.path = rO(e.path, r)), i.trimStart = e.trimStart ? rO(e.trimStart, r) : 0, i.trimEnd = e.trimEnd ? rO(e.trimEnd, r) : 100, i.trimOffset = e.trimOffset ? rO(e.trimOffset, r) : 0, i.dash = e.dash ? rO(e.dash, r) : 0, i.dashGap = e.dashGap ? rO(e.dashGap, r) : 0, i.dashOffset = e.dashOffset ? rO(e.dashOffset, r) : 0, i.taperStart = e.taperStart ? rO(e.taperStart, r) : 0, i.taperEnd = e.taperEnd ? rO(e.taperEnd, r) : 0, i.taperStartWidth = e.taperStartWidth ? rO(e.taperStartWidth, r) : 0, i.taperEndWidth = e.taperEndWidth ? rO(e.taperEndWidth, r) : 0, i.taperStartEase = e.taperStartEase ? rO(e.taperStartEase, r) : 0, i.taperEndEase = e.taperEndEase ? rO(e.taperEndEase, r) : 0, i.gradientOffset = e.gradientOffset ? rO(e.gradientOffset, r) : 0;
              break;
            }
          case "connector":
            {
              let a = t.props.shape;
              i.kind = "path", i.fill = rO(a.fill, r), i.stroke = rO(a.stroke, r), i.strokeWidth = rO(a.strokeWidth, r), i.trimStart = a.trimStart ? rO(a.trimStart, r) : 0, i.trimEnd = a.trimEnd ? rO(a.trimEnd, r) : 100, i.trimOffset = a.trimOffset ? rO(a.trimOffset, r) : 0, i.dash = a.dash ? rO(a.dash, r) : 0, i.dashGap = a.dashGap ? rO(a.dashGap, r) : 0, i.dashOffset = a.dashOffset ? rO(a.dashOffset, r) : 0, i.taperStart = a.taperStart ? rO(a.taperStart, r) : 0, i.taperEnd = a.taperEnd ? rO(a.taperEnd, r) : 0, i.taperStartWidth = a.taperStartWidth ? rO(a.taperStartWidth, r) : 0, i.taperEndWidth = a.taperEndWidth ? rO(a.taperEndWidth, r) : 0, i.taperStartEase = a.taperStartEase ? rO(a.taperStartEase, r) : 0, i.taperEndEase = a.taperEndEase ? rO(a.taperEndEase, r) : 0, i.gradientOffset = a.gradientOffset ? rO(a.gradientOffset, r) : 0, i.path = s$(e, t, r);
              break;
            }
          case "convexHull":
            {
              let a = t.props.shape;
              i.kind = "path", i.fill = rO(a.fill, r), i.stroke = rO(a.stroke, r), i.strokeWidth = rO(a.strokeWidth, r), i.trimStart = a.trimStart ? rO(a.trimStart, r) : 0, i.trimEnd = a.trimEnd ? rO(a.trimEnd, r) : 100, i.trimOffset = a.trimOffset ? rO(a.trimOffset, r) : 0, i.dash = a.dash ? rO(a.dash, r) : 0, i.dashGap = a.dashGap ? rO(a.dashGap, r) : 0, i.dashOffset = a.dashOffset ? rO(a.dashOffset, r) : 0, i.taperStart = a.taperStart ? rO(a.taperStart, r) : 0, i.taperEnd = a.taperEnd ? rO(a.taperEnd, r) : 0, i.taperStartWidth = a.taperStartWidth ? rO(a.taperStartWidth, r) : 0, i.taperEndWidth = a.taperEndWidth ? rO(a.taperEndWidth, r) : 0, i.taperStartEase = a.taperStartEase ? rO(a.taperStartEase, r) : 0, i.taperEndEase = a.taperEndEase ? rO(a.taperEndEase, r) : 0, i.gradientOffset = a.gradientOffset ? rO(a.gradientOffset, r) : 0, i.path = sK(e, t, r);
              break;
            }
          case "solid":
            i.color = rO(t.props.solid.color, r);
            break;
          case "text":
            {
              let e = t.props.text,
                n = rE(e.content, r);
              i.content = tJ(e.content, n);
              let o = ay(e, r),
                l = null,
                s = aX(e.content);
              if (s.length > 0 && "string" == typeof i.content) {
                let t = o ? o.styleRuns : e.styleRuns,
                  r = aH(i.content, t, s, n, a);
                i.content = r.text, l = r.styleRuns, i.textVarMap = r.map;
              }
              i.fontFamily = o?.fontFamily ?? e.fontFamily, i.fontSize = e.fontSize.keyframes.length > 0 ? rO(e.fontSize, r) : o?.fontSize ?? rO(e.fontSize, r), i.fontWeight = o?.fontWeight ?? e.fontWeight, i.fontAxes = o?.fontAxes ?? e.fontAxes, i.italic = +(o ? !!o.italic : !!e.italic), i.fill = e.fill.keyframes.length > 0 ? rO(e.fill, r) : o?.fill ?? rO(e.fill, r), i.letterSpacing = e.letterSpacing.keyframes.length > 0 ? rO(e.letterSpacing, r) : o?.letterSpacing ?? rO(e.letterSpacing, r), i.lineHeight = o?.lineHeight ?? e.lineHeight, i.align = o?.align ?? e.align, i.verticalAlign = (o ? o.verticalAlign : e.verticalAlign) ?? "top", e.boxSize && (i.boxSize = rO(e.boxSize, r));
              let p = null !== l ? l : o ? o.styleRuns : e.styleRuns;
              p?.length && (i.styleRuns = p), i.strokeOverFill = +(o ? !!o.strokeOverFill : !!e.strokeOverFill);
              break;
            }
          case "image":
            i.assetId = t.props.image.assetId;
            break;
          case "video":
            i.assetId = t.props.video.assetId, i.startTime = t.props.video.startTime;
            break;
          case "precomp":
            i.compId = t.props.precomp.compId, i.timeOffset = t.props.precomp.timeOffset;
        }
        return i;
      }(e, t, r, e.fps),
      textState: "text" === t.props.type ? ay(t.props.text, r) : void 0,
      isMatteSource: a
    };
  }
  function s1(e, t, r, a, i = 0) {
    let n = Math.min(e, t) / 2,
      o = Math.max(3, Math.round(r)),
      l = 2 * Math.PI / o,
      s = i * Math.PI / 180,
      p = 1 / 0,
      u = 1 / 0,
      c = -1 / 0,
      d = -1 / 0,
      f = (e, t) => {
        let r = t * Math.cos(e),
          a = t * Math.sin(e);
        r < p && (p = r), r > c && (c = r), a < u && (u = a), a > d && (d = a);
      };
    for (let e = 0; e < o; e++) {
      let t = -Math.PI / 2 + s + e * l;
      f(t, n), void 0 !== a && f(t + l / 2, n * Math.min(.95, Math.max(.05, a)));
    }
    return {
      min: {
        x: p,
        y: u
      },
      max: {
        x: c,
        y: d
      }
    };
  }
  function s2(e) {
    return void 0 !== e && e > .01 ? e / 2 : 0;
  }
  function s3(e, t, r, a, i, n) {
    let o = s1(e, t, r, a, i),
      l = s2(n);
    return 0 === l ? o : {
      min: {
        x: o.min.x - l,
        y: o.min.y - l
      },
      max: {
        x: o.max.x + l,
        y: o.max.y + l
      }
    };
  }
  function s5(e, t) {
    return e.id !== t && e.matteLayerId === t;
  }
  function s4(e, t) {
    return !tp(e, t?.layers) && (e.visible || !!t?.layers.some(t => s5(t, e.id)));
  }
  function s6(e, t) {
    return "precomp" === e.props.type && !!e.continuousRaster && !e.adjustment && !(t?.layers.some(t => {
      var r;
      return r = e.id, t.id !== r && t.effects.some(e => "stencil" === e.effectId && e.enabled && e.params.stencilLayer?.value === r);
    }) || !e.visible && t?.layers.some(t => s5(t, e.id)));
  }
  function s9(e) {
    let t = e[0] * e[3] - e[1] * e[2];
    if (1e-9 > Math.abs(t)) return null;
    let r = 1 / t,
      a = e[3] * r,
      i = -e[1] * r,
      n = -e[2] * r,
      o = e[0] * r;
    return [a, i, n, o, -(a * e[4] + n * e[5]), -(i * e[4] + o * e[5])];
  }
  function s8(e, t) {
    return {
      x: e[0] * t.x + e[2] * t.y + e[4],
      y: e[1] * t.x + e[3] * t.y + e[5]
    };
  }
  function s7(e, t, r) {
    let a = "connector" === e.props.type ? s$(t, e, r) : "convexHull" === e.props.type ? sK(t, e, r) : null;
    if (!a || "connector" !== e.props.type && "convexHull" !== e.props.type) return null;
    let i = e.props.shape;
    return nw(a, rO(i.strokeWidth, r), i.strokeCap, i.strokeJoin);
  }
  function pe(e, t, r, a) {
    let i = e.props;
    switch (i.type) {
      case "shape":
        {
          if ("path" === i.shape.kind && i.shape.path) {
            let e = nw(tJ(i.shape.path, a), tJ(i.shape.strokeWidth, a), i.shape.strokeCap, i.shape.strokeJoin);
            if (!e) return {
              x: 2,
              y: 2
            };
            return {
              x: Math.max(2, e.maxX - e.minX),
              y: Math.max(2, e.maxY - e.minY)
            };
          }
          if ("polygon" === i.shape.kind || "star" === i.shape.kind) {
            let e = tJ(i.shape.size, a),
              t = "star" === i.shape.kind ? tJ(i.shape.innerRadius, a) : void 0,
              r = s3(e.x, e.y, tJ(i.shape.points, a), t, i.shape.phase ?? 0, tJ(i.shape.strokeWidth, a));
            return {
              x: Math.max(2, r.max.x - r.min.x),
              y: Math.max(2, r.max.y - r.min.y)
            };
          }
          let e = tJ(i.shape.size, a),
            t = s2(tJ(i.shape.strokeWidth, a));
          return {
            x: e.x + 2 * t,
            y: e.y + 2 * t
          };
        }
      case "connector":
      case "convexHull":
        {
          let r = s7(e, t, a);
          if (!r) return {
            x: 2,
            y: 2
          };
          return {
            x: Math.max(2, r.maxX - r.minX),
            y: Math.max(2, r.maxY - r.minY)
          };
        }
      case "solid":
        {
          let e = i.solid.size;
          return e ? {
            x: e.x,
            y: e.y
          } : {
            x: t.width,
            y: t.height
          };
        }
      case "text":
        {
          let e = i.text;
          if (e.boxSize) {
            let t = tJ(e.boxSize, a);
            return {
              x: Math.max(2, t.x),
              y: Math.max(2, t.y)
            };
          }
          return function (e, t, r, a, i, n) {
            if (!pr && !(pr = document.createElement("canvas").getContext("2d"))) return {
              x: 100,
              y: 100
            };
            let o = pr;
            o.font = `${a} ${r}px ${t}`;
            let l = e.split("\n"),
              s = 0;
            for (let e of l) s = Math.max(s, o.measureText(e || " ").width + Math.max(0, e.length - 1) * i);
            let p = Math.ceil(.25 * r);
            return {
              x: Math.max(2, Math.min(4096, Math.ceil(s) + 2 * p)),
              y: Math.max(2, Math.min(4096, Math.ceil(r * n * l.length) + 2 * p))
            };
          }(tJ(e.content, a), e.fontFamily, tJ(e.fontSize, a), e.fontWeight, tJ(e.letterSpacing, a), e.lineHeight);
        }
      case "image":
      case "video":
      case "precomp":
        return sh(e, t, r.assets, r.compositions) ?? {
          x: 100,
          y: 100
        };
      case "audio":
        return {
          x: 2,
          y: 2
        };
    }
  }
  function pt(e, t, r) {
    let a = e.props;
    if (("connector" === a.type || "convexHull" === a.type) && r) {
      let a = s7(e, r, t);
      return a ? {
        x: (a.minX + a.maxX) / 2,
        y: (a.minY + a.maxY) / 2
      } : {
        x: r.width / 2,
        y: r.height / 2
      };
    }
    if ("shape" === a.type && "path" === a.shape.kind && a.shape.path) {
      let e = nw(tJ(a.shape.path, t), tJ(a.shape.strokeWidth, t), a.shape.strokeCap, a.shape.strokeJoin);
      if (e) return {
        x: (e.minX + e.maxX) / 2,
        y: (e.minY + e.maxY) / 2
      };
    }
    if ("shape" === a.type && ("polygon" === a.shape.kind || "star" === a.shape.kind)) {
      let e = tJ(a.shape.size, t),
        r = "star" === a.shape.kind ? tJ(a.shape.innerRadius, t) : void 0,
        i = s3(e.x, e.y, tJ(a.shape.points, t), r, a.shape.phase ?? 0, tJ(a.shape.strokeWidth, t));
      return {
        x: (i.min.x + i.max.x) / 2,
        y: (i.min.y + i.max.y) / 2
      };
    }
    return {
      x: 0,
      y: 0
    };
  }
  e.s(["applyPathEffectsAt", 0, sV, "collapsedGroupMatrix", 0, function (e, t, r) {
    return sB(e, [1, 0, 0, 1, -t / 2, -r / 2]);
  }, "connectorPathAt", 0, s$, "convexHullPathAt", 0, sK, "echoTimeSeconds", 0, function (e) {
    let t = e.params.echoTime;
    return ("number" == typeof t && Number.isFinite(t) ? t : -33) / 1e3;
  }, "effectiveStabilizationAt", 0, sX, "evaluate", 0, function (e, t) {
    rd(e);
    let r = ts(e.layers),
      a = e.layers.filter(e => "audio" !== e.props.type && !!e.visible && (!r || !!e.solo) && sq(e, t)),
      i = new Set();
    for (let t of a) {
      if (!t.matteLayerId || t.matteLayerId === t.id) continue;
      let r = e.layers.find(e => e.id === t.matteLayerId);
      r && !r.visible && i.add(r.id);
    }
    let n = e.layers.filter(e => i.has(e.id) && sq(e, t)),
      o = [...a].reverse().concat(n).map(r => s0(e, r, t, i.has(r.id)));
    return {
      comp: e,
      time: t,
      layers: o
    };
  }, "evaluateLayerAt", 0, s0, "layerMatrixAt", 0, sH, "localMatrix", 0, sF, "matInv", 0, sD, "matMul", 0, sB, "parentAttachmentMatrixAt", 0, sY, "sourceOutlineAt", 0, sJ, "stabilizedTrackerParentMatrixAt", 0, sW, "stutterQuantizedTime", 0, function (e, t) {
    let r = e.find(e => "stutter" === e.effectId);
    if (!r) return t;
    let a = Math.max(.1, r.params.frameRate || 24);
    return Math.floor(t * a) / a;
  }, "textLayoutPathAt", 0, function (e, t, r, a, i = 0) {
    let n;
    if (!t) return;
    let o = e.layers.find(e => e.id === t);
    if (!o) return;
    let l = sD(a);
    if (!l) return;
    let s = e => 0 === i ? e : iu(e, "offset-path", {
      amount: i,
      union: 1
    });
    if ("connector" === o.props.type) (n = s$(e, o, r)) && (n = s(n));else if ("convexHull" === o.props.type) (n = sK(e, o, r)) && (n = s(n));else {
      let t = sJ(o, r);
      if (!t) return;
      let a = sH(e, o, r, new Set([o.id]), !0),
        i = sX(o, r);
      i && (a = sB(a, i)), n = sG(s(t), a);
    }
    if (n) return sG(n, l);
  }], 11814), e.s(["regularShapeBounds", 0, s1, "regularShapeVisualBounds", 0, s3, "sdfStrokeOutset", 0, s2], 33399), e.s(["effectsIgnoredForLayer", 0, function (e, t) {
    return s6(e, t);
  }, "isEditorInteractive", 0, s4, "isSplicedPrecomp", 0, s6], 80316);
  let pr = null;
  function pa(e, t, r, a = !0) {
    return "connector" === t.props.type || "convexHull" === t.props.type ? [1, 0, 0, 1, 0, 0] : sH(e, t, r, new Set([t.id]), a);
  }
  function pi(e, t, r, a = !0) {
    return eV(t) ? [1, 0, 0, 1, e.width / 2, e.height / 2] : pa(e, t, r, a);
  }
  function pn(e, t, r, a = !0) {
    if (!t.parentId) return [1, 0, 0, 1, 0, 0];
    let i = e.layers.find(e => e.id === t.parentId);
    if (!i) return [1, 0, 0, 1, 0, 0];
    let n = sH(e, i, r, new Set([t.id, i.id]), a),
      o = sY(i, t, r);
    return o && (n = sB(n, o)), n;
  }
  function po(e, t, r, a, i = !0) {
    let n = pa(e, r, a, i),
      o = r.props,
      l = e => {
        if (!e) return null;
        let t = Math.max(1e-4, e.maxX - e.minX),
          r = Math.max(1e-4, e.maxY - e.minY);
        return {
          matrix: n,
          origin: {
            x: e.minX,
            y: e.minY
          },
          size: {
            x: t,
            y: r
          }
        };
      },
      s = e => {
        let t = Math.max(1e-4, e.x),
          r = Math.max(1e-4, e.y);
        return {
          matrix: n,
          origin: {
            x: -t / 2,
            y: -r / 2
          },
          size: {
            x: t,
            y: r
          }
        };
      };
    if ("shape" === o.type) return "path" === o.shape.kind && o.shape.path ? l(nA(tJ(o.shape.path, a))) : s(tJ(o.shape.size, a));
    if ("connector" === o.type || "convexHull" === o.type) {
      let t = "connector" === o.type ? s$(e, r, a) : sK(e, r, a);
      return l(t ? nA(t) : null);
    }
    return s(pe(r, e, t, a));
  }
  function pl(e, t, r) {
    let a = r.x - t.x,
      i = r.y - t.y,
      n = a * a + i * i,
      o = n < 1e-9 ? 0 : Math.max(0, Math.min(1, ((e.x - t.x) * a + (e.y - t.y) * i) / n));
    return Math.hypot(e.x - (t.x + o * a), e.y - (t.y + o * i));
  }
  e.s(["applyLinear", 0, function (e, t) {
    return {
      x: e[0] * t.x + e[2] * t.y,
      y: e[1] * t.x + e[3] * t.y
    };
  }, "applyMat", 0, s8, "getEffectSpaceMatrix", 0, pi, "getLayerBox", 0, function (e, t, r, a, i = !0) {
    let n = pa(e, r, a, i),
      o = pe(r, e, t, a),
      l = pt(r, a, e),
      s = o.x / 2,
      p = o.y / 2,
      u = e0(r) ? l : (i ? rO : tJ)(r.transform.anchor, a);
    return {
      layer: r,
      matrix: n,
      size: o,
      centerLocal: l,
      corners: [s8(n, {
        x: l.x - s,
        y: l.y - p
      }), s8(n, {
        x: l.x + s,
        y: l.y - p
      }), s8(n, {
        x: l.x + s,
        y: l.y + p
      }), s8(n, {
        x: l.x - s,
        y: l.y + p
      })],
      anchorComp: s8(n, u)
    };
  }, "getLayerContentCenter", 0, pt, "getLayerContentSize", 0, pe, "getLayerMatrix", 0, pa, "getLayerPaintBox", 0, po, "getLocalLinear", 0, function (e, t, r = !1) {
    let a = r ? rO : tJ;
    return sF({
      x: 0,
      y: 0
    }, a(e.transform.scale, t), a(e.transform.rotation, t), {
      x: 0,
      y: 0
    });
  }, "getParentMatrix", 0, pn, "hitTestLayers", 0, function (e, t, r, a, i) {
    for (let n of e.layers) if (!(i && !i.has(n.id) || !s4(n, e) || tc(n, e)) && !(a < n.inPoint) && !(a >= n.outPoint) && function (e, t, r, a, i) {
      if ("convexHull" === r.props.type) {
        let t = sK(e, r, i);
        if (!t) return !1;
        let n = t.vertices.map(e => e.p);
        if (function (e, t) {
          let r = !1;
          for (let a = 0, i = t.length - 1; a < t.length; i = a++) {
            let n = t[a],
              o = t[i];
            n.y > e.y != o.y > e.y && e.x < (o.x - n.x) * (e.y - n.y) / (o.y - n.y) + n.x && (r = !r);
          }
          return r;
        }(a, n)) return !0;
        let o = Math.max(1, rO(r.props.shape.strokeWidth, i) / 2) + 4;
        for (let e = 0; e < n.length; e++) if (pl(a, n[e], n[(e + 1) % n.length]) <= o) return !0;
        return !1;
      }
      if ("connector" === r.props.type) {
        let t = s$(e, r, i);
        if (!t) return !1;
        let n = Math.max(1, rO(r.props.shape.strokeWidth, i) / 2) + 4,
          o = t.vertices;
        for (let e = 0; e < o.length - 1; e++) if (pl(a, o[e].p, o[e + 1].p) <= n) return !0;
        return !1;
      }
      let n = s9(pa(e, r, i));
      if (!n) return !1;
      let o = s8(n, a),
        l = pe(r, e, t, i),
        s = pt(r, i, e);
      return Math.abs(o.x - s.x) <= l.x / 2 && Math.abs(o.y - s.y) <= l.y / 2;
    }(e, t, n, r, a)) return n;
    return null;
  }, "invertMat", 0, s9, "quadIntersectsRect", 0, function (e, t, r) {
    let a = [{
      x: 1,
      y: 0
    }, {
      x: 0,
      y: 1
    }];
    for (let t = 0; t < 4; t++) {
      let r = e[t],
        i = e[(t + 1) % 4];
      a.push({
        x: -(i.y - r.y),
        y: i.x - r.x
      });
    }
    let i = [t, {
      x: r.x,
      y: t.y
    }, r, {
      x: t.x,
      y: r.y
    }];
    for (let t of a) {
      let r = 1 / 0,
        a = -1 / 0;
      for (let i of e) {
        let e = i.x * t.x + i.y * t.y;
        e < r && (r = e), e > a && (a = e);
      }
      let n = 1 / 0,
        o = -1 / 0;
      for (let e of i) {
        let r = e.x * t.x + e.y * t.y;
        r < n && (n = r), r > o && (o = r);
      }
      if (a < n || o < r) return !1;
    }
    return !0;
  }], 68311);
  let ps = new Set(["lens-blur", "text-transform-letter", "text-transform-word", "text-random-letter", "text-random-word"]),
    pp = new Set(["fill.start", "fill.end"]);
  function pu(e, t, r, a, i) {
    let n = pe(e, t, r, a),
      o = pt(e, a, t),
      l = n.x / 2,
      s = n.y / 2;
    switch (i) {
      case "upperLeft":
        return {
          x: o.x - l,
          y: o.y - s
        };
      case "upperRight":
        return {
          x: o.x + l,
          y: o.y - s
        };
      case "lowerLeft":
        return {
          x: o.x - l,
          y: o.y + s
        };
      default:
        return {
          x: o.x + l,
          y: o.y + s
        };
    }
  }
  function pc(e, t) {
    if (ps.has(e) || pp.has(`${e}.${t}`)) return null;
    let r = sf.get(e)?.params.find(e => e.id === t);
    return !r || "vec2" !== r.type || r.noPointControl ? null : "corner-pin" === e ? "corner" : "local";
  }
  function pd(e, t) {
    if ("transform.position" === t) return e.parentId ? {
      kind: "parent",
      layer: e
    } : {
      kind: "comp"
    };
    if (tX(e, t)) return {
      kind: "source",
      layer: e,
      stabilized: !0
    };
    if (tF(t) && tE(e)) return {
      kind: "local",
      layer: e,
      stabilized: !0
    };
    let r = function (e, t) {
      let r = /^effects\.([^.]+)\.(.+)$/.exec(t);
      if (!r) return null;
      let a = e.effects.find(e => e.id === r[1]);
      return a ? {
        effectId: a.effectId,
        paramId: r[2]
      } : null;
    }(e, t);
    if (!r) return null;
    let a = pc(r.effectId, r.paramId);
    return a ? "corner" === a ? {
      kind: "corner",
      layer: e,
      paramId: r.paramId
    } : {
      kind: "local",
      layer: e
    } : null;
  }
  function pf(e, t, r, a, i) {
    if ("comp" === e.kind) return t;
    if ("parent" === e.kind) return s8(pn(r, e.layer, i, !1), t);
    let n = t;
    if ("corner" === e.kind) {
      let o = pu(e.layer, r, a, i, e.paramId);
      n = {
        x: o.x + t.x,
        y: o.y + t.y
      };
    } else if ("source" === e.kind) {
      let o = pu(e.layer, r, a, i, "upperLeft");
      n = {
        x: o.x + t.x,
        y: o.y + t.y
      };
    }
    if (("local" === e.kind || "source" === e.kind) && e.stabilized) {
      let t = sX(e.layer, i);
      t && (n = s8(t, n));
    }
    return s8(pi(r, e.layer, i, !1), n);
  }
  function pm(e, t, r, a, i) {
    if ("comp" === e.kind) return t;
    if ("parent" === e.kind) {
      let a = s9(pn(r, e.layer, i, !1));
      return a ? s8(a, t) : null;
    }
    let n = s9(pi(r, e.layer, i, !1));
    if (!n) return null;
    let o = s8(n, t);
    if ("corner" === e.kind) {
      let t = pu(e.layer, r, a, i, e.paramId);
      return {
        x: o.x - t.x,
        y: o.y - t.y
      };
    }
    if ("source" === e.kind) {
      let t = pu(e.layer, r, a, i, "upperLeft");
      return {
        x: o.x - t.x,
        y: o.y - t.y
      };
    }
    return o;
  }
  function ph(e) {
    let t = [];
    for (let r of e.effects) {
      let a = sf.get(r.effectId);
      if (a) for (let i of a.params) {
        if ("vec2" !== i.type) continue;
        let a = `effects.${r.id}.${i.id}`,
          n = pd(e, a);
        if (!n) continue;
        let o = r.params[i.id];
        o && e1(o.value) && (o.modifiers?.length || t.push({
          path: a,
          kind: n.kind,
          prop: o
        }));
      }
    }
    return t;
  }
  function py(e, t, r) {
    return eK(e) ? pt(e, r, t) : "shape" === e.props.type && "path" === e.props.shape.kind ? tJ(e.transform.anchor, r) : {
      x: 0,
      y: 0
    };
  }
  function pg(e, t, r, a, i, n) {
    let o = pe(t, a, i, n),
      l = pe(r, a, i, n);
    if (o.x < 1e-6 || o.y < 1e-6) return;
    let s = pt(t, n, a),
      p = pt(r, n, a),
      u = e => ({
        x: p.x + (e.x - s.x) / o.x * l.x,
        y: p.y + (e.y - s.y) / o.y * l.y
      });
    for (let t of e) {
      let e = sf.get(t.effectId);
      if (e) for (let r of e.params) {
        if ("vec2" !== r.type || "local" !== pc(t.effectId, r.id)) continue;
        let e = t.params[r.id];
        if (e && e1(e.value) && !e.modifiers?.length) for (let t of (e.value = u(e.value), e.keyframes)) e1(t.value) && (t.value = u(t.value));
      }
    }
  }
  function px(e, t) {
    if (1e-9 > Math.abs(t.x) && 1e-9 > Math.abs(t.y)) return;
    let r = e => {
      if (!e.modifiers?.length) for (let r of (e1(e.value) && (e.value = {
        x: e.value.x + t.x,
        y: e.value.y + t.y
      }), e.keyframes)) e1(r.value) && (r.value = {
        x: r.value.x + t.x,
        y: r.value.y + t.y
      });
    };
    r(e.transform.anchor);
    let a = e => {
        for (let r of e.vertices) r.p = {
          x: r.p.x + t.x,
          y: r.p.y + t.y
        };
      },
      i = e => {
        for (let t of (a(e), e.subpaths ?? [])) a(t);
      };
    for (let a of e.effects) {
      let e = sf.get(a.effectId);
      for (let [n, o] of Object.entries(a.params)) {
        if (!o) continue;
        let l = /^pin_/.test(n) || /^mv_\d+_\d+$/.test(n),
          s = !!e && "local" === pc(a.effectId, n);
        if ((l || s) && e1(o.value)) {
          r(o);
          continue;
        }
        if ("meshData" === n) {
          let e = o.value;
          if (e && "object" == typeof e) {
            if (Array.isArray(e.pins)) for (let r of e.pins) r.restX += t.x, r.restY += t.y;
            "number" == typeof e.x && "number" == typeof e.y && (e.x += t.x, e.y += t.y);
          }
          continue;
        }
        if (e3(o.value)) {
          if (o.modifiers?.length) continue;
          for (let e of (i(o.value), o.keyframes)) e3(e.value) && i(e.value);
        }
      }
    }
  }
  function pv(e, t) {
    return e.id !== t && !e.adjustment && ("shape" === e.props.type || sm(e));
  }
  e.s(["EXCLUDED_EFFECTS", 0, ps, "EXCLUDED_PARAMS", 0, pp, "convertCopiedEffectPoints", 0, pg, "convertLayerEffectPoints", 0, function (e, t, r, a) {
    for (let {
      path: i,
      prop: n
    } of ph(e)) {
      let o = (n, o) => function (e, t, r, a, i, n, o) {
        let l = pd(e, t);
        if (!l || "comp" === l.kind) return null;
        let s = t => ({
            ...e,
            adjustment: t,
            parentEffectsToTransform: !1
          }),
          p = pf({
            ...l,
            layer: s(!a)
          }, r, i, n, o);
        return pm({
          ...l,
          layer: s(a)
        }, p, i, n, o);
      }(e, i, n, t, r, a, o) ?? n;
      for (let e of (n.value = o(n.value, 0), n.keyframes)) e1(e.value) && (e.value = o(e.value, e.time));
    }
  }, "effectOriginLocal", 0, py, "naturalCorner", 0, pu, "remapParentPointValue", 0, function (e) {
    let t = e.comp.layers.find(t => t.id === e.sourceLayerId);
    if (!t) return null;
    let r = pd(t, e.sourcePath),
      a = pd(e.targetLayer, e.targetPath);
    if (!r || !a || "comp" === r.kind && "comp" === a.kind) return null;
    let i = ("local" === r.kind || "source" === r.kind) && !!r.stabilized;
    if (!i && "local" === r.kind && "local" === a.kind && r.layer.id === a.layer.id || !i && "source" === r.kind && "source" === a.kind && r.layer.id === a.layer.id) return null;
    let n = {
      assets: e.assets,
      compositions: e.compositions
    };
    return pm(a, pf(r, e.raw, e.comp, n, e.t), e.comp, n, e.t);
  }, "shiftLayerEffectPoints", 0, function (e, t) {
    if (1e-9 > Math.abs(t.x) && 1e-9 > Math.abs(t.y)) return;
    let r = e => ({
      x: e.x + t.x,
      y: e.y + t.y
    });
    for (let {
      kind: t,
      prop: a
    } of ph(e)) if ("local" === t) for (let e of (a.value = r(a.value), a.keyframes)) e1(e.value) && (e.value = r(e.value));
  }, "shiftLayerLocalPoints", 0, px], 91451), e.s(["canAddConvexHullSource", 0, function (e, t) {
    let r;
    return "convexHull" === t.props.type && !t.props.shape.layerIds.some(e => !e) && (r = new Set("convexHull" !== t.props.type ? [] : t.props.shape.layerIds.filter(Boolean)), e.layers.filter(e => pv(e, t.id) && !r.has(e.id))).length > 0;
  }, "convexHullSourceOptionsFor", 0, function (e, t, r) {
    if ("convexHull" !== t.props.type) return [];
    let a = new Set(t.props.shape.layerIds.filter((e, t) => t !== r).filter(Boolean));
    return e.layers.filter(e => pv(e, t.id) && !a.has(e.id));
  }, "isStructuralConvexHullSource", 0, pv], 33186);
  let pb = {
      in: !0,
      out: !0
    },
    pS = {
      x: .67,
      y: 1
    },
    pP = {
      x: .33,
      y: 0
    },
    pM = {
      x: 2 / 3,
      y: 2 / 3
    },
    pA = {
      x: 1 / 3,
      y: 1 / 3
    },
    pw = {
      x: .67,
      y: 1
    },
    p_ = {
      x: .33,
      y: 0
    },
    pC = e => .02 >= Math.abs(e.y - e.x);
  function pk(e, t) {
    let r = t instanceof Set ? t : new Set(t),
      a = [],
      i = [];
    return e.forEach((e, t) => {
      r.has(e.id) ? i.push(t) : i.length > 0 && (a.push(i), i = []);
    }), i.length > 0 && a.push(i), a;
  }
  function pR(e, t) {
    return t <= 1 ? {
      in: !0,
      out: !0
    } : {
      in: e > 0,
      out: e < t - 1
    };
  }
  function pI(e, t, r, a = !1) {
    if ("hold" === e.easing && !t.out) return;
    if (delete e.handleMode, delete e.channelHandleModes, e.channelHandles) {
      for (let r of Object.values(e.channelHandles)) t.in && delete r.inHandle, t.out && delete r.outHandle;
      Object.values(e.channelHandles).every(e => !e.inHandle && !e.outHandle) && delete e.channelHandles;
    }
    let i = "bezier" === e.easing ? {
        inHandle: e.inHandle ? {
          ...e.inHandle
        } : {
          ...pw
        },
        outHandle: e.outHandle ? {
          ...e.outHandle
        } : {
          ...p_
        }
      } : {
        inHandle: {
          ...pM
        },
        outHandle: {
          ...pA
        }
      },
      n = t.in ? {
        ...r.inHandle
      } : i.inHandle,
      o = t.out ? {
        ...r.outHandle
      } : i.outHandle;
    if (!a && pC(n) && pC(o)) {
      e.easing = "linear", delete e.inHandle, delete e.outHandle, delete e.customEase;
      return;
    }
    e.easing = "bezier", e.inHandle = n, e.outHandle = o, a ? e.customEase = !0 : delete e.customEase;
  }
  function pT(e) {
    return e.trim().slice(0, 20);
  }
  function pL(e, t, r) {
    let a = e.trim();
    if (r <= 1) return pT(a);
    let i = ` ${t + 1}`;
    return `${a.slice(0, 20 - i.length).trimEnd()}${i}`;
  }
  let pE = {
    rectangle: "Rectangle",
    ellipse: "Ellipse",
    polygon: "Polygon",
    star: "Star",
    path: "Path"
  };
  function pO(e, t, r) {
    return `oklch(${e} ${Number((1.15 * t).toFixed(4))} ${r})`;
  }
  e.s(["NAME_MAX_LEN", 0, 20, "batchRenameName", 0, pL, "clampName", 0, pT, "shapeKindLabel", 0, function (e) {
    return pE[e] ?? e;
  }], 87559);
  let pU = [{
      name: "Red",
      color: pO(.6, .115, 25)
    }, {
      name: "Orange",
      color: pO(.68, .105, 55)
    }, {
      name: "Sand",
      color: pO(.68, .088, 49)
    }, {
      name: "Yellow",
      color: pO(.74, .105, 92)
    }, {
      name: "Green",
      color: pO(.6, .095, 150)
    }, {
      name: "Teal",
      color: pO(.62, .075, 195)
    }, {
      name: "Blue",
      color: pO(.62, .095, 255)
    }, {
      name: "Purple",
      color: pO(.62, .1, 295)
    }, {
      name: "Pink",
      color: pO(.66, .105, 340)
    }],
    pz = Object.fromEntries(pU.map(e => [e.name, e.color])),
    pN = {
      "oklch(0.6 0.115 25)": pz.Red,
      "oklch(0.68 0.105 55)": pz.Orange,
      "#c58867": pz.Sand,
      "oklch(0.74 0.105 92)": pz.Yellow,
      "oklch(0.6 0.095 150)": pz.Green,
      "oklch(0.62 0.075 195)": pz.Teal,
      "oklch(0.62 0.095 255)": pz.Blue,
      "oklch(0.62 0.1 295)": pz.Purple,
      "oklch(0.66 0.105 340)": pz.Pink,
      "oklch(0.62 0.17 255)": pz.Blue,
      "oklch(0.72 0.17 55)": pz.Orange,
      "oklch(0.7 0.17 150)": pz.Green,
      "oklch(0.7 0.17 340)": pz.Pink
    };
  function pB(e) {
    return e ? pN[e] ?? e : e;
  }
  let pF = {
      solid: pz.Green,
      shape: pz.Blue,
      connector: pz.Red,
      convexHull: pz.Red,
      text: pz.Purple,
      image: pz.Teal,
      video: pz.Teal,
      audio: pz.Pink,
      precomp: pz.Sand
    },
    pD = pz.Red,
    pj = pz.Orange,
    pX = pz.Blue,
    pW = "#5865F2",
    pY = pU.filter(e => "Red" !== e.name).map(e => e.color);
  function pH(e) {
    let t = 0;
    for (let r = 0; r < e.length; r++) t = 31 * t + e.charCodeAt(r) | 0;
    return Math.abs(t) % pY.length;
  }
  function pq() {
    return pU[Math.floor(Math.random() * pU.length)].color;
  }
  function pG(e, t) {
    return {
      x: e[0] * t.x + e[2] * t.y + e[4],
      y: e[1] * t.x + e[3] * t.y + e[5]
    };
  }
  function p$(e, t) {
    return {
      x: e[0] * t.x + e[2] * t.y,
      y: e[1] * t.x + e[3] * t.y
    };
  }
  function pJ(e, t) {
    return t_(e, tw(e).map(e => ({
      closed: e.closed,
      vertices: e.vertices.map(e => ({
        p: pG(t, e.p),
        in: p$(t, e.in),
        out: p$(t, e.out)
      }))
    })));
  }
  function pV(e) {
    let t = 1 / 0,
      r = 1 / 0,
      a = -1 / 0,
      i = -1 / 0;
    for (let n of tw(e)) for (let e of n.vertices) for (let n of [e.p, {
      x: e.p.x + e.in.x,
      y: e.p.y + e.in.y
    }, {
      x: e.p.x + e.out.x,
      y: e.p.y + e.out.y
    }]) Number.isFinite(n.x) && Number.isFinite(n.y) && (n.x < t && (t = n.x), n.x > a && (a = n.x), n.y < r && (r = n.y), n.y > i && (i = n.y));
    return Number.isFinite(t) ? {
      min: {
        x: t,
        y: r
      },
      max: {
        x: a,
        y: i
      }
    } : null;
  }
  function pZ(e, t) {
    return t_(e, tw(e).map(e => ({
      closed: e.closed,
      vertices: e.vertices.map(e => ({
        p: {
          x: e.p.x + t.x,
          y: e.p.y + t.y
        },
        in: e.in,
        out: e.out
      }))
    })));
  }
  function pK(e, t, r) {
    let a = sH(e, t, r, new Set([t.id]), !0);
    if (a8(t)) return a;
    let i = sX(t, r);
    return i ? sB(a, i) : a;
  }
  e.s(["CONVERTED_VECTOR_LABEL", 0, pW, "FOLDER_TAG_COLOR", 0, pX, "LABEL", 0, pz, "LABEL_PALETTE", 0, pU, "LAYER_TAG_COLOR", 0, pF, "fxColorVar", 0, function (e) {
    return pY[pH(e)];
  }, "layerTagColor", 0, function (e) {
    return e.labelColor ? pB(e.labelColor) : e.isNull ? pD : eJ(e) ? pj : pF[e.type];
  }, "normalizeTagColor", 0, pB, "randomTagColor", 0, pq, "trackerTagColor", 0, function (e) {
    return e.color ? pB(e.color) : pU[pH(e.id) % pU.length].color;
  }], 87163);
  let pQ = {
    r: 0,
    g: 0,
    b: 0,
    a: 0
  };
  function p0(e) {
    switch (e.props.type) {
      case "video":
        return e.props.video.startTime;
      case "audio":
        return e.props.audio.startTime;
      case "precomp":
        return e.props.precomp.timeOffset;
      default:
        return 0;
    }
  }
  function p1(e, t) {
    switch (e.props.type) {
      case "video":
        e.props.video.startTime = t;
        break;
      case "audio":
        e.props.audio.startTime = t;
        break;
      case "precomp":
        e.props.precomp.timeOffset = t;
    }
  }
  function p2(e, t) {
    let r,
      a = e.props;
    if ("video" === a.type && a.video.timeRemap || "audio" === a.type && a.audio.timeRemap || "precomp" === a.type && a.precomp.timeRemap) return null;
    switch (e.props.type) {
      case "video":
      case "audio":
        {
          let a = "video" === e.props.type ? e.props.video.assetId : e.props.audio.assetId;
          r = t.assets.find(e => e.id === a)?.duration;
          break;
        }
      case "precomp":
        {
          let a = e.props.precomp.compId;
          r = t.compositions.find(e => e.id === a)?.duration;
          break;
        }
      default:
        return null;
    }
    if (!r || r <= 0) return null;
    let i = e.inPoint - p0(e);
    return {
      start: i,
      end: i + r,
      duration: r
    };
  }
  function p3(e) {
    let t = !1;
    for (let r of e.compositions) for (let a of r.layers) p5(a, e, 1 / r.fps) && (t = !0);
    return t;
  }
  function p5(e, t, r) {
    let a = p2(e, t);
    if (!a) return !1;
    let i = !1;
    return e.inPoint < a.start && (e.inPoint = a.start, p1(e, 0), i = !0), e.outPoint > a.end && (e.outPoint = Math.max(a.end, e.inPoint + r), i = !0), e.outPoint <= e.inPoint && (e.outPoint = e.inPoint + r, i = !0), i;
  }
  function p4(e) {
    return sf.get(e.effectId)?.pathOnly === !0 ? 0 : sf.get(e.effectId)?.textOnly === !0 ? 1 : sf.get(e.effectId)?.audioOnly === !0 ? 3 : 2;
  }
  function p6(e) {
    let t = Array.from({
        length: 4
      }, () => []),
      r = 0,
      a = !0;
    for (let i of e) {
      let e = p4(i);
      e < r && (a = !1), r = e, t[e].push(i);
    }
    return a ? e : t.flat();
  }
  function p9(e, t, r) {
    let a = 0,
      i = 0;
    for (let r of e) {
      let e = p4(r);
      e < t ? a++ : e === t && i++;
    }
    return Math.max(a, Math.min(r, a + i));
  }
  function p8(e, t, r, a = 0, i = new Set()) {
    if (a >= 10) return !1;
    let n = e.props;
    if ("audio" === n.type) return !0;
    if ("video" === n.type) {
      let e = r.find(e => e.id === n.video.assetId);
      return !e || !1 !== e.hasAudio;
    }
    if ("precomp" === n.type) {
      let e = t.find(e => e.id === n.precomp.compId);
      if (!e || i.has(e.id)) return !1;
      i.add(e.id);
      let o = e.layers.some(e => p8(e, t, r, a + 1, i));
      return i.delete(e.id), o;
    }
    return !1;
  }
  function p7(e, t, r, a) {
    if (e.id.startsWith("rigid-")) return "audio" !== t.type;
    return !(t.isNull || "puppet" === e.id && t.effects.some(e => "puppet" === e.effectId)) && (e.audioOnly ? p8(t, r, a) : "audio" !== t.type && (e.pathOnly ? eZ(t) && !t.adjustment : !e.textOnly || "text" === t.type));
  }
  e.s(["applyMat", 0, pG, "bakeGeometryAt", 0, function (e, t, r) {
    switch (t.props.type) {
      case "shape":
        {
          let a = sJ(t, r);
          if (!a) return null;
          let i = pK(e, t, r);
          return {
            path: pJ(a, i),
            strokeScale: (Math.hypot(i[0], i[1]) + Math.hypot(i[2], i[3])) / 2
          };
        }
      case "connector":
        {
          let a = s$(e, t, r);
          return a ? {
            path: sV(t, r, a),
            strokeScale: 1
          } : null;
        }
      case "convexHull":
        {
          let a = sK(e, t, r);
          return a ? {
            path: sV(t, r, a),
            strokeScale: 1
          } : null;
        }
      default:
        return null;
    }
  }, "bakePaintAt", 0, function (e, t, r = 1) {
    let a = e.props;
    if ("shape" !== a.type && "connector" !== a.type && "convexHull" !== a.type) return {
      fill: pQ,
      stroke: pQ,
      strokeWidth: 0
    };
    let i = a.shape;
    return {
      fill: rO(i.fill, t),
      stroke: rO(i.stroke, t),
      strokeWidth: rO(i.strokeWidth, t) * r,
      ...(i.fillPaint ? {
        fillPaint: JSON.parse(JSON.stringify(i.fillPaint))
      } : {}),
      ...(i.strokePaint ? {
        strokePaint: JSON.parse(JSON.stringify(i.strokePaint))
      } : {}),
      ...(i.strokeCap ? {
        strokeCap: i.strokeCap
      } : {}),
      ...(i.strokeJoin ? {
        strokeJoin: i.strokeJoin
      } : {})
    };
  }, "canBakeGeometry", 0, function (e) {
    if (e.adjustment) return !1;
    let t = e.props.type;
    return "shape" === t || "connector" === t || "convexHull" === t;
  }, "layerCompMatrixAt", 0, pK, "pathBounds", 0, pV, "transformPath", 0, pJ, "translatePath", 0, pZ], 95410), e.s(["clampAllLayersToSources", 0, p3, "clampLayerToSource", 0, p5, "getLayerSource", 0, p2, "getSourceOffset", 0, p0, "setSourceOffset", 0, p1], 32821), e.s(["EFFECT_GROUP_COUNT", 0, 4, "clampDropWithinGroup", 0, p9, "effectGroupRank", 0, p4, "groupEffects", 0, p6], 57782), e.s(["canApplyEffectToLayer", 0, p7, "layerCanProduceAudio", 0, p8], 70626);
  let ue = ["bold", "italic", "underline", "fontFamily", "fontWeight", "fontAxes", "fontSize", "fill", "fillPaint", "strokeColor", "strokeWidth", "strokePaint", "strokePosition", "charWidth", "leading", "tracking", "caps", "script", "direction"];
  function ut(e, t) {
    let r = {};
    if (!e) return r;
    for (let a of e) if (t >= a.start && t < a.end) for (let e of ue) void 0 !== a[e] && (r[e] = a[e]);
    return r;
  }
  function ur(e, t, r) {
    let a = e;
    for (let e of t ?? []) r >= e.start && r < e.end && e.fontFamily && (a = e.fontFamily);
    return a;
  }
  function ua(e, t, r, a) {
    if (r <= t) return !1;
    for (let i = t; i < r; i++) if (!ut(e, i)[a]) return !1;
    return !0;
  }
  function ui(e, t, r, a) {
    if (r <= t) return null;
    let i = Symbol.for("unset");
    for (let n = t; n < r; n++) {
      let t = ut(e, n)[a];
      if (i === Symbol.for("unset")) i = t;else if (JSON.stringify(t) !== JSON.stringify(i)) return;
    }
    return void 0 === i ? null : i;
  }
  function un(e) {
    return JSON.stringify(ue.map(t => e[t] ?? null));
  }
  function uo(e) {
    return ue.some(t => void 0 !== e[t]);
  }
  function ul(e) {
    let t = e.filter(e => e.end > e.start && uo(e)).sort((e, t) => e.start - t.start),
      r = [];
    for (let e of t) {
      let t = r[r.length - 1];
      t && t.end >= e.start && un(t) === un(e) ? t.end = Math.max(t.end, e.end) : r.push({
        ...e
      });
    }
    return r;
  }
  function us(e, t, r, a) {
    if (r <= t) return e ? ul(e) : [];
    let i = Math.max(r, ...(e ?? []).map(e => e.end), 0),
      n = [],
      o = null,
      l = "";
    for (let s = 0; s < i; s++) {
      let i = ut(e, s);
      if (s >= t && s < r) for (let e of ue) {
        let t = a[e];
        void 0 !== t && (null === t ? delete i[e] : i[e] = t);
      }
      if (!uo(i)) {
        o = null;
        continue;
      }
      let p = un(i);
      o && o.end === s && l === p ? o.end = s + 1 : (o = {
        start: s,
        end: s + 1,
        ...i
      }, l = p, n.push(o));
    }
    return n;
  }
  function up(e, t, r, a) {
    if (r <= t) return e ? ul(e) : [];
    let i = !ua(e, t, r, a);
    return us(e, t, r, {
      [a]: !!i || null
    });
  }
  function uu(e, t, r, a) {
    if (!e || 0 === e.length) return [];
    let i = a - r,
      n = t + r,
      o = [];
    for (let l of e) {
      let {
        start: e,
        end: s
      } = l;
      if (0 === r && s === t && e < t) {
        o.push({
          ...l,
          end: s + a
        });
        continue;
      }
      if (s <= t) {
        o.push({
          ...l
        });
        continue;
      }
      if (e >= n) {
        o.push({
          ...l,
          start: e + i,
          end: s + i
        });
        continue;
      }
      let p = Math.min(s, t) - Math.min(e, t),
        u = Math.max(e, n) < s ? s - Math.max(e, n) : 0;
      (s = (e = Math.min(e, t)) + p + (l.start < t && l.end >= t ? a : 0) + u) > e && o.push({
        ...l,
        start: e,
        end: s
      });
    }
    return ul(o);
  }
  function uc(e, t) {
    let r = 0,
      a = Math.min(e.length, t.length);
    for (; r < a && e[r] === t[r];) r++;
    let i = 0;
    for (; i < a - r && e[e.length - 1 - i] === t[t.length - 1 - i];) i++;
    return {
      at: r,
      removed: e.length - r - i,
      inserted: t.length - r - i
    };
  }
  e.s(["diffSplice", 0, uc, "familiesDrawn", 0, function (e, t, r) {
    if (r <= 0) return e ? [e] : [];
    let a = new Set([0]);
    for (let e of t ?? []) e.fontFamily && (e.start > 0 && e.start < r && a.add(e.start), e.end > 0 && e.end < r && a.add(e.end));
    let i = [];
    for (let r of [...a].sort((e, t) => e - t)) {
      let a = ur(e, t, r);
      a && !i.includes(a) && i.push(a);
    }
    return i;
  }, "familiesInUse", 0, function (e, t) {
    let r = e ? [e] : [];
    for (let e of t ?? []) e.fontFamily && !r.includes(e.fontFamily) && r.push(e.fontFamily);
    return r;
  }, "familyAt", 0, ur, "overridesAt", 0, ut, "rangeFullyStyled", 0, ua, "rangeStyleValue", 0, ui, "setStyleRange", 0, us, "spliceRuns", 0, uu, "toggleStyle", 0, up], 18289);
  let ud = {
      shape: {},
      text: {},
      solid: {}
    },
    uf = e => JSON.parse(JSON.stringify(e)),
    um = e => !!e && "object" == typeof e && "number" == typeof e.r && "number" == typeof e.g && "number" == typeof e.b;
  function uh(e) {
    return e ? eZ(e) ? e.adjustment || e.isNull ? null : "shape" : "text" === e.props.type ? "text" : "solid" === e.props.type ? "solid" : null : null;
  }
  function uy(e, t, r) {
    ud[e]["fill" === t ? "fillColor" : "strokeColor"] = uf(r);
  }
  function ug(e, t, r) {
    let a = "fill" === t ? "fillPaint" : "strokePaint";
    r ? ud[e][a] = uf(r) : delete ud[e][a];
  }
  function ux(e, t) {
    Number.isFinite(t) && !(t < 0) && (ud[e].strokeWidth = t);
  }
  function uv(e, t) {
    let r = eQ(e);
    return r ? tJ(r.strokeWidth, t) : null;
  }
  function ub(e, t, r, a, i) {
    if ("number" == typeof e.strokeWidth) return e;
    let n = e.strokePaint && "none" !== e.strokePaint.type,
      o = e.strokeColor && e.strokeColor.a > 0;
    return (n || o) && (ui(t, r, a, "strokeWidth") ?? 0) === 0 ? {
      ...e,
      strokeWidth: i
    } : e;
  }
  let uS = ["fontFamily", "fontWeight", "fontAxes", "italic", "fontSize", "letterSpacing", "lineHeight", "align", "verticalAlign", "strokeOverFill"],
    uP = {
      fontFamily: "fontFamily",
      fontWeight: "fontWeight",
      fontAxes: "fontAxes",
      italic: "italic",
      fontSize: "fontSize",
      leading: "lineHeight",
      tracking: "letterSpacing"
    },
    uM = ["bold", "underline", "strokePosition", "charWidth", "caps", "script", "direction"],
    uA = {
      base: {},
      chars: {}
    },
    uw = e => JSON.parse(JSON.stringify(e));
  function u_(e, t) {
    void 0 === t ? delete uA.base[e] : uA.base[e] = uw(t);
  }
  function uC(e) {
    return {
      fontFamily: e.fontFamily,
      fontWeight: e.fontWeight,
      fontAxes: e.fontAxes,
      italic: e.italic,
      fontSize: e.fontSize.value,
      letterSpacing: e.letterSpacing.value,
      lineHeight: e.lineHeight,
      align: e.align,
      verticalAlign: e.verticalAlign,
      strokeOverFill: e.strokeOverFill
    };
  }
  function uk(e) {
    for (let [t, r] of Object.entries(uP)) {
      let a = e[t];
      void 0 !== a && u_(r, a ?? void 0);
    }
    for (let t of uM) {
      let r = e[t];
      void 0 !== r && (null === r ? delete uA.chars[t] : uA.chars[t] = uw(r));
    }
  }
  let uR = new Map();
  function uI(e) {
    return Object.keys(e).length > 0;
  }
  function uT(e) {
    try {
      return af(e);
    } catch {
      return null;
    }
  }
  function uL(e, t) {
    let r = uI(t) ? uT(t) : null;
    r ? uR.set(e, r) : uR.delete(e);
  }
  e.s(["seedPendingCharStyle", 0, uL, "spliceRunsPreservingStyle", 0, function (e, t, r, a) {
    let i = uc(r, a);
    if (0 === i.at && i.removed === r.length && r.length > 0) {
      let r = ut(t, 0);
      if (0 === i.inserted) {
        let t = uI(r) ? uT(r) : null;
        return t && uR.set(e, t), [];
      }
      let a = uR.get(e);
      uR.delete(e);
      let n = uI(r) ? r : a;
      return n && uI(n) ? us([], 0, i.inserted, n) : [];
    }
    if (0 === r.length && i.inserted > 0) {
      let r = uR.get(e);
      return (uR.delete(e), r && uI(r)) ? us([], 0, i.inserted, r) : uu(t, i.at, i.removed, i.inserted);
    }
    return r.length > 0 && uR.delete(e), uu(t, i.at, i.removed, i.inserted);
  }], 52185);
  let uE = {
      x: .333,
      y: .333
    },
    uO = {
      x: .667,
      y: .667
    },
    uU = e => "bezier" === e.easing ? e.outHandle ?? {
      x: .33,
      y: 0
    } : uE,
    uz = e => "bezier" === e.easing ? e.inHandle ?? {
      x: .67,
      y: 1
    } : uO,
    uN = e => Number.isFinite(e.x) && Number.isFinite(e.y),
    uB = e => !!e && (Math.abs(e.x) > 1e-6 || Math.abs(e.y) > 1e-6),
    uF = (e, t, r) => ({
      x: e.x + (t.x - e.x) * r,
      y: e.y + (t.y - e.y) * r
    });
  function uD(e, t, r, a, i) {
    let n = uF(e, t, i),
      o = uF(t, r, i),
      l = uF(r, a, i),
      s = uF(n, o, i),
      p = uF(o, l, i),
      u = uF(s, p, i);
    return {
      l1: n,
      l2: s,
      m: u,
      r1: p,
      r2: l
    };
  }
  function uj(e, t, r, a) {
    return {
      x: Math.abs(t) > 1e-9 ? e.x / t : .5,
      y: Math.abs(r) > 1e-9 ? e.y / r : a
    };
  }
  function uX(e) {
    if (!e || "object" != typeof e) return null;
    let t = t => "number" == typeof e[t] && Number.isFinite(e[t]) ? e[t] : null,
      r = t("x"),
      a = t("y"),
      i = t("w"),
      n = t("h");
    return null !== r && null !== a && null !== i && null !== n && i > 1e-6 && n > 1e-6 ? {
      x: r,
      y: a,
      w: i,
      h: n
    } : null;
  }
  function uW(e, t) {
    return Math.max(1, Math.min(24, Math.round("number" == typeof e && Number.isFinite(e) ? e : t)));
  }
  function uY(e, t) {
    return `mv_${e}_${t}`;
  }
  function uH(e, t, r) {
    return `mh_${e}_${t}_${r}`;
  }
  function uq(e) {
    return /^mv_\d+_\d+$/.test(e) || /^mh_\d+_\d+_[0-3]$/.test(e);
  }
  function uG(e, t, r) {
    let a = [];
    return r < e.cols && a.push(0), t < e.rows && a.push(1), r > 0 && a.push(2), t > 0 && a.push(3), a;
  }
  function u$(e, t, r) {
    return {
      x: e.x + r / e.cols * e.w,
      y: e.y + t / e.rows * e.h
    };
  }
  function uJ(e, t) {
    let r = e.w / e.cols / 3,
      a = e.h / e.rows / 3;
    switch (t) {
      case 0:
        return {
          x: r,
          y: 0
        };
      case 2:
        return {
          x: -r,
          y: 0
        };
      case 1:
        return {
          x: 0,
          y: a
        };
      default:
        return {
          x: 0,
          y: -a
        };
    }
  }
  function uV(e, t, r, a, i) {
    let n = 1 - i,
      o = n * n * n,
      l = 3 * n * n * i,
      s = 3 * n * i * i,
      p = i * i * i;
    return {
      x: o * e.x + l * t.x + s * r.x + p * a.x,
      y: o * e.y + l * t.y + s * r.y + p * a.y
    };
  }
  function uZ(e, t, r, a, i, n, o) {
    let l = e.vertex(t, r),
      s = e.vertex(a, i),
      p = e.handle(t, r, n),
      u = e.handle(a, i, o);
    return [l, {
      x: l.x + p.x,
      y: l.y + p.y
    }, {
      x: s.x + u.x,
      y: s.y + u.y
    }, s];
  }
  function uK(e, t, r) {
    return uZ(e, t, r, t, r + 1, 0, 2);
  }
  function uQ(e, t, r) {
    return uZ(e, t, r, t + 1, r, 1, 3);
  }
  e.s(["buildMeshWarpMesh", 0, function (e, t, r, a = 1) {
    let i = function (e, t) {
        let r = Math.max(1, Math.min(40, Math.round(t)));
        for (let t = r; t > 1; t--) if ((e.cols * t + 1) * (e.rows * t + 1) <= 65535) return t;
        return 1;
      }(e, r),
      n = e.cols * i + 1,
      o = e.rows * i + 1,
      l = n * o,
      s = new Float32Array(2 * l),
      p = new Float32Array(2 * l);
    for (let r = 0; r < o; r++) {
      let l = Math.min(e.rows - 1, Math.floor(r / i)),
        u = (r - l * i) / i;
      for (let c = 0; c < n; c++) {
        let d = Math.min(e.cols - 1, Math.floor(c / i)),
          f = (c - d * i) / i,
          m = (r * n + c) * 2,
          h = e.x + c / (n - 1) * e.w,
          y = e.y + r / (o - 1) * e.h;
        s[m] = h, s[m + 1] = y;
        let g = function (e, t, r, a, i) {
          let n = uK(e, t, r),
            o = uK(e, t + 1, r),
            l = uQ(e, t, r),
            s = uQ(e, t, r + 1),
            p = uV(n[0], n[1], n[2], n[3], a),
            u = uV(o[0], o[1], o[2], o[3], a),
            c = uV(l[0], l[1], l[2], l[3], i),
            d = uV(s[0], s[1], s[2], s[3], i),
            f = n[0],
            m = n[3],
            h = o[0],
            y = o[3],
            g = (1 - a) * (1 - i) * f.x + a * (1 - i) * m.x + (1 - a) * i * h.x + a * i * y.x,
            x = (1 - a) * (1 - i) * f.y + a * (1 - i) * m.y + (1 - a) * i * h.y + a * i * y.y;
          return {
            x: (1 - i) * p.x + i * u.x + (1 - a) * c.x + a * d.x - g,
            y: (1 - i) * p.y + i * u.y + (1 - a) * c.y + a * d.y - x
          };
        }(t, l, d, f, u);
        p[m] = h + (g.x - h) * a, p[m + 1] = y + (g.y - y) * a;
      }
    }
    let u = new Uint16Array((n - 1) * (o - 1) * 6),
      c = 0;
    for (let e = 0; e < o - 1; e++) for (let t = 0; t < n - 1; t++) {
      let r = e * n + t,
        a = r + 1,
        i = r + n,
        o = i + 1;
      u[c++] = r, u[c++] = a, u[c++] = i, u[c++] = a, u[c++] = o, u[c++] = i;
    }
    return {
      rest: s,
      verts: p,
      tris: u
    };
  }, "colCurve", 0, uQ, "handleDirs", 0, uG, "handleParamId", 0, uH, "isMeshPosed", 0, function (e, t) {
    for (let r = 0; r <= e.rows; r++) for (let a = 0; a <= e.cols; a++) {
      let i = t(uY(r, a));
      if (i && Number.isFinite(i.x) && Number.isFinite(i.y)) {
        let t = u$(e, r, a);
        if (Math.abs(i.x - t.x) > 1e-4 || Math.abs(i.y - t.y) > 1e-4) return !0;
      }
      for (let i of uG(e, r, a)) {
        let n = t(uH(r, a, i));
        if (n && Number.isFinite(n.x) && Number.isFinite(n.y)) {
          let t = uJ(e, i);
          if (Math.abs(n.x - t.x) > 1e-4 || Math.abs(n.y - t.y) > 1e-4) return !0;
        }
      }
    }
    return !1;
  }, "isMeshWarpParamId", 0, uq, "makeSampler", 0, function (e, t) {
    let r = (e, t) => e && Number.isFinite(e.x) && Number.isFinite(e.y) ? e : t;
    return {
      vertex: (a, i) => r(t(uY(a, i)), u$(e, a, i)),
      handle: (a, i, n) => r(t(uH(a, i, n)), uJ(e, n))
    };
  }, "oppositeDir", 0, function (e) {
    return (e + 2) % 4;
  }, "parseMeshWarpRect", 0, uX, "resolveMeshWarp", 0, function (e, t) {
    let r = uX(e.meshData) ?? t;
    return r && r.w > 1e-6 && r.h > 1e-6 ? {
      rows: uW(e.rows, 3),
      cols: uW(e.columns, 3),
      x: r.x,
      y: r.y,
      w: r.w,
      h: r.h
    } : null;
  }, "rowCurve", 0, uK, "vertexParamId", 0, uY], 62766);
  let u0 = new Set(["text-random-letter", "text-random-word", "text-transform-letter", "text-transform-word"]);
  function u1(e) {
    return e.toLowerCase().replace(/[^a-z0-9]/g, "");
  }
  function u2(e) {
    return /^axis_[a-z0-9]*_[\x20-\x7e]{4}$/.test(e);
  }
  function u3(e, t, r = pb) {
    if ("hold" === t) {
      e.easing = "hold", delete e.handleMode, delete e.channelHandleModes, delete e.channelHandles, delete e.inHandle, delete e.outHandle, delete e.customEase;
      return;
    }
    "linear" === t ? pI(e, r, {
      inHandle: pM,
      outHandle: pA
    }) : pI(e, r, {
      inHandle: "ease-out" === t ? pM : pS,
      outHandle: "ease-in" === t ? pA : pP
    });
  }
  function u5(e) {
    let t = dJ.getState(),
      r = t.selectedLayerIds;
    if (!r.includes(e) || r.length <= 1) return [e];
    let a = cY(t.project);
    return r.filter(t => {
      if (t === e) return !0;
      let r = cK(a, t);
      return !!r && !tc(r, a);
    });
  }
  function u4(e, t, r) {
    if (r.id === e.id) return t;
    let a = ta(t);
    if (a) {
      let t = c5(e, a.basePath),
        i = t?.modifiers?.find(e => e.id === a.modifierId);
      if (!i) return null;
      let n = u4(e, a.basePath, r);
      if (!n) return null;
      let o = c5(r, n)?.modifiers?.find(e => e.type === i.type);
      return o ? ti(n, o.id, a.param) : null;
    }
    let i = tn(t);
    if (i) {
      let a = e.effects.find(e => e.id === i.fxId);
      if (!a) return null;
      let n = e.effects.filter(e => e.effectId === a.effectId).findIndex(e => e.id === a.id),
        o = r.effects.filter(e => e.effectId === a.effectId)[n];
      return o && !o.locked ? to(t, o.id) : null;
    }
    if (c5(r, t)) return t;
    let n = "props.shape.stroke" === t ? "props.text.stroke" : "props.text.stroke" === t ? "props.shape.stroke" : "props.shape.strokeWidth" === t ? "props.text.strokeWidth" : "props.text.strokeWidth" === t ? "props.shape.strokeWidth" : null;
    if (n && (n.startsWith("props.text.") && "text" === r.props.type || n.startsWith("props.shape.") && eZ(r) && c5(r, n))) return n;
    let o = t.split(".");
    if ("props" === o[0] && o.length >= 3) {
      let e = `props.${r.props.type}.${o.slice(2).join(".")}`;
      if (e !== t && c5(r, e)) return e;
    }
    return null;
  }
  function u6(e, t, r) {
    let a = e.effects.find(e => e.id === t);
    if (!a) return;
    if (r.id === e.id) return a;
    let i = e.effects.filter(e => e.effectId === a.effectId).findIndex(e => e.id === a.id);
    return r.effects.filter(e => e.effectId === a.effectId)[i];
  }
  e.s(["AXIS_AMOUNT_EFFECT_IDS", 0, u0, "axisParamId", 0, function (e, t) {
    return `axis_${u1(e)}_${t}`;
  }, "axisParamLabel", 0, function (e, t, r) {
    let a = u2(e) ? {
      slug: e.slice(5, e.length - 5),
      tag: e.slice(-4)
    } : null;
    if (!a) return e;
    let i = t.find(e => u1(e) === a.slug),
      n = i ? r?.(i, a.tag) : void 0;
    return `${i ?? a.slug} ${n ?? a.tag}`;
  }, "axisTagsFor", 0, function (e, t) {
    let r = `axis_${u1(t)}_`;
    return Object.keys(e).filter(e => e.startsWith(r) && e.length === r.length + 4).map(e => e.slice(r.length));
  }, "familyAxisSlug", 0, u1, "isAxisParamId", 0, u2], 10468), e.s(["EASING_PRESET_NAMES", 0, {
    linear: "Linear",
    "ease-in": "Easy Ease In",
    "easy-ease": "Easy Ease",
    "ease-out": "Easy Ease Out",
    hold: "Hold"
  }, "EASING_PRESET_ORDER", 0, ["linear", "ease-in", "easy-ease", "ease-out", "hold"], "applyPresetToKeyframe", 0, u3, "classifyKeyframe", 0, function (e) {
    if ("hold" === e.easing) return "hold";
    if (e.customEase) return "easy-ease";
    if ("bezier" !== e.easing) return "linear";
    let t = !pC(e.inHandle ?? pS),
      r = !pC(e.outHandle ?? pP);
    return t && r ? "easy-ease" : t ? "ease-in" : r ? "ease-out" : "linear";
  }], 26895);
  let u9 = {
    fill: "props.shape.fill",
    stroke: "props.shape.stroke",
    color: "props.solid.color",
    textFill: "props.text.fill",
    textStroke: "props.text.stroke"
  };
  function u8(e, t, r) {
    if (e.brush) return e;
    if (e.prop) {
      let a = u4(t, u9[e.prop], r),
        i = a ? Object.entries(u9).find(([, e]) => e === a)?.[0] ?? null : null;
      return i ? {
        layerId: r.id,
        prop: i,
        solidOnly: e.solidOnly,
        autoDismiss: e.autoDismiss
      } : null;
    }
    let a = u4(t, e.effectPath, r);
    if (!a || !c5(r, a)) return null;
    let i = a.split("."),
      n = "effects" === i[0] ? r.effects.find(e => e.id === i[1]) : void 0,
      o = c5(r, a)?.value;
    if (void 0 !== e.stopIndex) {
      if (!Array.isArray(o) || e.stopIndex < 0 || e.stopIndex >= o.length) return null;
      let t = o[e.stopIndex]?.color;
      if (!t || "number" != typeof t.r || "number" != typeof t.g || "number" != typeof t.b) return null;
    }
    return {
      ...e,
      layerId: r.id,
      effectPath: a,
      paintFx: e.paintFx ? n?.id : void 0
    };
  }
  function u7(e, t, r, a, i, n, o) {
    let l = dJ.getState(),
      s = u5(e);
    if (1 === s.length) return void l.setPropertyValue(e, t, r, a, {
      interactive: o,
      axis: n
    });
    let p = cY(l.project),
      u = cK(p, e),
      c = u ? c5(u, t) : void 0;
    if (!u || !c) return;
    let d = tJ(c, a);
    dw(() => {
      for (let c of s) {
        let s = cK(p, c);
        if (!s) continue;
        if (c !== e && "text" === s.props.type) {
          let e = {
            start: 0,
            end: tJ(s.props.text.content, a).length
          };
          if ("props.shape.strokeWidth" === t && "number" == typeof r) {
            l.setTextRangeStyle(c, {
              strokeWidth: r <= 0 ? null : r
            }, e);
            continue;
          }
          if ("props.shape.stroke" === t) {
            l.setTextRangeStyle(c, {
              strokeColor: r
            }, e);
            continue;
          }
        }
        if (c !== e && "text" === u.props.type && eZ(s)) {
          if ("props.text.strokeWidth" === t && "number" == typeof r) {
            l.setPropertyValue(c, "props.shape.strokeWidth", r, a, {
              interactive: o,
              axis: n
            });
            continue;
          }
          if ("props.text.stroke" === t) {
            l.setPropertyValue(c, "props.shape.stroke", r, a, {
              interactive: o,
              axis: n
            });
            continue;
          }
        }
        let f = u4(u, t, s);
        if (!f) continue;
        let m = r;
        if (c !== e && (i || n)) {
          let e = c5(s, f);
          if (!e) continue;
          let t = tJ(e, a);
          i ? "number" == typeof r && "number" == typeof d && "number" == typeof t ? m = t + (r - d) : e1(r) && e1(d) && e1(t) && (m = n ? {
            ...t,
            [n]: t[n] + (r[n] - d[n])
          } : {
            x: t.x + (r.x - d.x),
            y: t.y + (r.y - d.y)
          }) : n && e1(r) && e1(t) && (m = {
            ...t,
            [n]: r[n]
          });
        }
        l.setPropertyValue(c, f, m, a, {
          interactive: o,
          axis: n
        });
      }
    });
  }
  function ce(e, t, r, a) {
    let i = dJ.getState(),
      n = cY(i.project),
      o = cK(n, e);
    o && dw(() => {
      for (let l of u5(e)) {
        if (r && l === r) continue;
        let e = cK(n, l);
        if (!e) continue;
        let s = u4(o, t, e);
        s && i.setPropertyValue(l, s, r, a);
      }
    });
  }
  function ct(e, t, r) {
    let a = dJ.getState(),
      i = cY(a.project),
      n = cK(i, e),
      o = n ? c5(n, t) : void 0;
    if (!n || !o) return;
    let l = globalThis.AnimoiaMod.animated(o);
    dw(() => {
      for (let o of u5(e)) {
        let e = cK(i, o);
        if (!e) continue;
        let s = u4(n, t, e),
          p = s ? c5(e, s) : void 0;
        s && p && globalThis.AnimoiaMod.animated(p) === l && a.toggleStopwatch(o, s, r);
      }
    });
  }
  function cr(e, t, r) {
    cC(e, t, (e, t) => dJ.getState().addModifier(e, t, r));
  }
  function ca(e, t, r) {
    let a = dJ.getState(),
      i = cK(cY(a.project), e),
      n = i ? c5(i, t)?.modifiers?.find(e => e.id === r) : void 0;
    i && n && cC(e, t, (t, r, i) => {
      let o = t === e ? n : c5(i, r)?.modifiers?.find(e => e.type === n.type);
      o && a.removeModifier(t, r, o.id);
    });
  }
  function ci(e, t) {
    cC(e, t, (e, t) => dJ.getState().pasteModifier(e, t));
  }
  function cn(e, t, r, a) {
    let i = dJ.getState(),
      n = cK(cY(i.project), e),
      o = n ? c5(n, t)?.modifiers?.find(e => e.id === r) : void 0;
    n && o && cC(e, t, (t, r, n) => {
      let l = t === e ? o : c5(n, r)?.modifiers?.find(e => e.type === o.type);
      l && i.updateModifier(t, r, l.id, a);
    });
  }
  function co(e, t, r, a) {
    let i = cY(dJ.getState().project),
      n = cK(i, e),
      o = n ? c5(n, t)?.modifiers?.find(e => e.id === r) : void 0;
    if (!n || o?.type !== "parent") return;
    let l = a.layerId === e,
      s = cK(i, a.layerId);
    cC(e, t, (t, r, i) => {
      let n = t === e ? o : c5(i, r)?.modifiers?.find(e => "parent" === e.type);
      if (!n) return;
      let p = a;
      if (l && t !== e) {
        let e = s ? u4(s, a.path, i) : null;
        if (!e) return;
        p = {
          layerId: t,
          path: e
        };
      }
      rk(cY(dJ.getState().project).layers, {
        layerId: t,
        path: r
      }, p) && dJ.getState().updateModifier(t, r, n.id, {
        source: p
      });
    });
  }
  function cl(e, t) {
    let r = dJ.getState(),
      a = cY(r.project),
      i = cK(a, e);
    i && dw(() => {
      for (let n of u5(e)) {
        let e = cK(a, n);
        if (!e) continue;
        let o = u6(i, t, e);
        o && !o.locked && r.removeEffect(n, o.id);
      }
    });
  }
  function cs(e, t, r) {
    let a = [];
    for (let i of t) {
      if (aM(i)) {
        a.push(i);
        continue;
      }
      let t = u6(e, i, r);
      t && !t.locked && a.push(t.id);
    }
    return a;
  }
  function cp(e, t) {
    let r = dJ.getState(),
      a = cY(r.project),
      i = cK(a, e);
    if (!i) return;
    let n = [...u5(e).filter(t => t !== e), e];
    dw(() => {
      for (let e of n) {
        let n = cK(a, e);
        if (!n) continue;
        let o = cs(i, t, n).filter(e => !aM(e));
        o.length > 0 && r.duplicateEffects(e, o);
      }
    });
  }
  function cu(e, t) {
    let r = dJ.getState(),
      a = cY(r.project),
      i = cK(a, e);
    i && dw(() => {
      for (let n of u5(e)) {
        let e = cK(a, n);
        if (!e) continue;
        let o = cs(i, t, e);
        o.length > 0 && r.resetEffects(n, o);
      }
    });
  }
  function cc(e, t, r) {
    let a = dJ.getState(),
      i = cY(a.project),
      n = cK(i, e);
    n && dw(() => {
      for (let o of u5(e)) {
        let e = cK(i, o);
        if (!e) continue;
        let l = u6(n, t, e);
        l && !l.locked && a.renameEffect(o, l.id, r);
      }
    });
  }
  function cd(e, t) {
    let r = dJ.getState(),
      a = cY(r.project),
      i = cK(a, e),
      n = i?.effects.find(e => e.id === t);
    if (!i || !n) return;
    let o = !!n.locked;
    dw(() => {
      for (let n of u5(e)) {
        let e = cK(a, n);
        if (!e) continue;
        let l = u6(i, t, e);
        l && !!l.locked === o && r.toggleEffectLock(n, l.id);
      }
    });
  }
  function cf(e, t, r) {
    if (0 === t.length) return;
    let a = dJ.getState(),
      i = cY(a.project),
      n = cK(i, e);
    if (!n) return;
    let o = new Set(t),
      l = n.effects.filter(e => !o.has(e.id))[r];
    dw(() => {
      for (let o of u5(e)) {
        let e = cK(i, o);
        if (!e) continue;
        let s = t.map(t => u6(n, t, e)).filter(e => !!e && !e.locked).map(e => e.id);
        if (0 === s.length) continue;
        let p = new Set(s),
          u = e.effects.filter(e => !p.has(e.id)),
          c = u.length;
        if (l) {
          let t = u6(n, l.id, e),
            a = t ? u.findIndex(e => e.id === t.id) : -1;
          c = -1 === a ? Math.min(r, u.length) : a;
        }
        s.length > 1 ? a.reorderEffects(o, s, c) : a.reorderEffect(o, s[0], c);
      }
    });
  }
  function cm(e, t) {
    let r = dJ.getState(),
      a = cY(r.project),
      i = cK(a, e),
      n = i?.effects.find(e => e.id === t);
    if (!i || !n) return;
    let o = n.enabled;
    dw(() => {
      for (let n of u5(e)) {
        let e = cK(a, n);
        if (!e) continue;
        let l = u6(i, t, e);
        l && !l.locked && l.enabled === o && r.toggleEffect(n, l.id);
      }
    });
  }
  function ch(e, t) {
    return "stroke" === e || "textStroke" === e ? eZ(t) ? "stroke" : "text" === t.props.type ? "textStroke" : null : eZ(t) ? "fill" : "solid" === t.props.type ? "color" : "text" === t.props.type ? "textFill" : null;
  }
  function cy(e, t, r) {
    let a = dJ.getState(),
      i = cY(a.project);
    dw(() => {
      for (let n of u5(e)) {
        let e = cK(i, n),
          o = e ? ch(t, e) : null;
        e && o && ("textStroke" !== o || r?.type !== "path") && a.setLayerPaint(n, o, JSON.parse(JSON.stringify(r ?? null)) ?? void 0);
      }
    });
  }
  function cg(e, t) {
    let r = eQ(e);
    return "fill" === t && r ? r.fillPaint : "stroke" === t && r ? r.strokePaint : "color" === t && "solid" === e.props.type ? e.props.solid.colorPaint : "textFill" === t && "text" === e.props.type ? e.props.text.fillPaint : "textStroke" === t && "text" === e.props.type ? e.props.text.strokePaint : void 0;
  }
  function cx(e, t, r) {
    let a = dJ.getState(),
      i = cY(a.project);
    dw(() => {
      for (let n of u5(e)) {
        let e = cK(i, n),
          o = e ? ch(t, e) : null;
        if (!e || !o) continue;
        let l = cg(e, o);
        if (!l || "linear" !== l.type && "radial" !== l.type && "path" !== l.type) continue;
        let s = {
          ...l
        };
        r.stops && (s.stops = r.stops), a.setLayerPaint(n, o, JSON.parse(JSON.stringify(s)));
      }
    });
  }
  function cv(e, t) {
    let r = dJ.getState(),
      a = cY(r.project);
    dw(() => {
      for (let i of u5(e)) {
        let e = cK(a, i),
          n = e ? ch(t, e) : null;
        if (!e || !n) continue;
        let o = cg(e, n);
        if (o) {
          if ("linear" === o.type) r.setLayerPaint(i, n, JSON.parse(JSON.stringify({
            ...o,
            start: o.end,
            end: o.start
          })));else if ("radial" === o.type || "path" === o.type) {
            let e = o.stops.map(e => ({
              ...e,
              pos: 1 - e.pos
            })).sort((e, t) => e.pos - t.pos);
            r.setLayerPaint(i, n, JSON.parse(JSON.stringify({
              ...o,
              stops: e
            })));
          }
        }
      }
    });
  }
  function cb(e, t, r, a, i) {
    let n = dJ.getState(),
      o = cY(n.project);
    dw(() => {
      for (let l of u5(e)) {
        let e = cK(o, l),
          s = e ? ch(t, e) : null;
        if (!e || !s) continue;
        let p = po(o, n.project, e, n.currentTime),
          u = p ? s9(p.matrix) : null,
          c = r.start,
          d = r.end;
        if (p && u && p.size.x > 1e-6 && p.size.y > 1e-6) {
          let e = e => {
            let t = s8(u, e);
            return {
              x: (t.x - p.origin.x) / p.size.x,
              y: (t.y - p.origin.y) / p.size.y
            };
          };
          c = e(a), d = e(i);
        }
        n.setLayerPaint(l, s, JSON.parse(JSON.stringify({
          ...r,
          start: c,
          end: d
        })));
      }
    });
  }
  function cS(e, t, r) {
    let a = dJ.getState(),
      i = cY(a.project),
      n = cK(i, e),
      o = n ? po(i, a.project, n, a.currentTime) : null;
    if (!o || o.size.x <= 1e-6 || o.size.y <= 1e-6) return void cy(e, t, r);
    let l = e => s8(o.matrix, {
      x: o.origin.x + e.x * o.size.x,
      y: o.origin.y + e.y * o.size.y
    });
    cb(e, t, r, l(r.start), l(r.end));
  }
  function cP(e, t, r, a) {
    let i = dJ.getState(),
      n = cY(i.project);
    dw(() => {
      for (let o of u5(e)) {
        let l = cK(n, o),
          s = l ? ch(t, l) : null;
        if (!l || !s) continue;
        if ("textStroke" === s) {
          if ("text" !== l.props.type || o === e) continue;
          let t = {
            start: 0,
            end: tJ(l.props.text.content, a).length
          };
          i.setTextRangeStyle(o, {
            strokeColor: r
          }, t);
          continue;
        }
        let p = function (e) {
          switch (e) {
            case "fill":
              return "props.shape.fill";
            case "stroke":
              return "props.shape.stroke";
            case "color":
              return "props.solid.color";
            case "textFill":
              return "props.text.fill";
            default:
              return null;
          }
        }(s);
        p && i.setPropertyValue(o, p, r, a);
      }
    });
  }
  function cM(e) {
    let t = cY(dJ.getState().project);
    return u5(e).filter(e => cK(t, e)?.props.type === "text");
  }
  function cA(e, t, r) {
    let a = dJ.getState(),
      i = cY(a.project);
    dw(() => {
      for (let n of u5(e)) {
        let o = cK(i, n);
        if (o) {
          if ("text" === o.props.type) n === e ? a.setTextRangeStyle(n, t, r) : a.setTextRangeStyle(n, t, {
            start: 0,
            end: tJ(o.props.text.content, a.currentTime).length
          });else if (eZ(o)) {
            if ("strokeWidth" in t) {
              let e = t.strokeWidth;
              a.setPropertyValue(n, "props.shape.strokeWidth", "number" == typeof e ? e : 0, a.currentTime);
            }
            "strokeColor" in t && t.strokeColor && a.setPropertyValue(n, "props.shape.stroke", t.strokeColor, a.currentTime);
          }
        }
      }
    });
  }
  function cw(e, t, r) {
    let a = dJ.getState(),
      i = cY(a.project),
      n = cK(i, e);
    if (n?.props.type !== "text") return;
    let o = !ua(n.props.text.styleRuns, r.start, r.end, t);
    dw(() => {
      for (let n of cM(e)) {
        let l = cK(i, n);
        if (l?.props.type !== "text") continue;
        let s = n === e ? r : {
          start: 0,
          end: tJ(l.props.text.content, a.currentTime).length
        };
        ua(l.props.text.styleRuns, s.start, s.end, t) !== o && a.toggleTextStyle(n, t, s);
      }
    });
  }
  function c_(e, t) {
    let r = dJ.getState();
    dw(() => {
      for (let a of cM(e)) r.updateLayer(a, e => {
        "text" === e.props.type && av(e.props.text, r.currentTime, () => t(e));
      });
    });
  }
  function cC(e, t, r) {
    let a = cY(dJ.getState().project),
      i = cK(a, e);
    i && dw(() => {
      for (let n of u5(e)) {
        let e = cK(a, n);
        if (!e) continue;
        let o = u4(i, t, e);
        o && r(n, o, e);
      }
    });
  }
  function ck(e, t) {
    if (!Number.isFinite(t)) return 0;
    let r = e.fps > 0 ? Math.round(t * e.fps) / e.fps : t;
    return Math.max(0, Math.min(e.duration, r));
  }
  function cR(e, t) {
    return Number.isFinite(t) ? Math.max(0, Math.min(e.duration, t)) : 0;
  }
  function cI(e, t) {
    return Math.round(e * t) / t;
  }
  function cT(e, t) {
    return (Math.max(1, Math.round(e * t)) - 1) / t;
  }
  e.s(["childTimeForPrecomp", 0, function (e, t) {
    return "precomp" !== e.props.type ? null : aV(e, t) ?? t - e.inPoint + e.props.precomp.timeOffset;
  }, "clampToComp", 0, cR, "parentTimeForChildTime", 0, function (e, t, r) {
    let a,
      i = function (e, t) {
        for (let r = e.layers.length - 1; r >= 0; r--) {
          let a = e.layers[r];
          if ("precomp" === a.props.type && a.props.precomp.compId === t) return a;
        }
        return null;
      }(e, t);
    if (!i || "precomp" !== i.props.type) return null;
    let n = Number.isFinite(r) ? Math.max(0, r) : 0,
      o = Math.max(0, Math.min(i.inPoint, e.duration)),
      l = Math.max(0, Math.min(i.outPoint, e.duration));
    return (l > o || (o = 0, l = e.duration), null !== (a = aJ(i) ? function (e, t, r, a, i) {
      let n = 1 / (i > 0 ? i : 30),
        o = Math.min(1e5, Math.max(1, Math.ceil((r - t) / n))),
        l = null,
        s = 1 / 0;
      for (let i = 0; i <= o; i++) {
        let p = i === o ? r : t + i * n,
          u = aV(e, p);
        if (null === u || !Number.isFinite(u)) return null;
        let c = Math.abs(u - a);
        c < s && (s = c, l = p);
      }
      return l;
    }(i, o, l, n, e.fps) : n + i.inPoint - i.props.precomp.timeOffset) && Number.isFinite(a)) ? ck(e, Math.max(o, Math.min(l, a))) : null;
  }, "snapClampToComp", 0, ck], 97579);
  let cL = [1, 2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 24, 30, 40, 48, 50, 60];
  function cE(e, t) {
    let r = 40 / e;
    for (let e of t && t > 0 ? cL.filter(e => e < t).map(e => e / t) : [.02, .04, .1, .2, .5]) if (e >= r) return e;
    for (let e of [1, 2, 5, 10, 15, 30, 60]) if (e >= r) return e;
    return 120;
  }
  function cO(e) {
    return "transform.rotation" === e || "props.shape.gradientOffset" === e;
  }
  e.s(["exclusiveEndAfter", 0, function (e, t) {
    return cI(e, t) + 1 / t;
  }, "formatRulerTick", 0, function (e, t, r) {
    switch (t) {
      case "frames":
        return `${Math.round(e * r)}f`;
      case "minutes":
        return `${Math.round(e / 60)}m`;
      case "minutesSeconds":
        {
          let t = Math.round(e);
          return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, "0")}s`;
        }
      default:
        return `${String(Number(e.toFixed(2)))}s`;
    }
  }, "formatTimecode", 0, function (e, t) {
    let r = Math.round(e * t),
      a = Math.floor(r / t),
      i = Math.floor(a / 60) % 60,
      n = Math.floor(a / 3600),
      o = (e, t = 2) => String(e).padStart(t, "0"),
      l = Math.max(2, String(Math.max(0, Math.ceil(t) - 1)).length);
    return `${n}:${o(i)}:${o(a % 60)}:${o(r % t, l)}`;
  }, "frameTickPxPerSec", 0, function (e) {
    return 40 * Math.max(1, e);
  }, "lastRenderableTime", 0, cT, "nearestRulerTick", 0, function (e, t, r, a) {
    let i = cE(t, a);
    return Math.max(0, Math.min(Number((Math.round(Number((e / i).toPrecision(9))) * i).toPrecision(12)), r));
  }, "parseTimecode", 0, function (e, t) {
    let r = e.trim().split(/[:;.\s]+/).filter(e => e.length > 0).map(e => Number(e));
    if (0 === r.length || r.some(e => !Number.isFinite(e) || e < 0)) return null;
    let [a = 0, i = 0, n = 0, o = 0] = r.slice(-4).reverse();
    return 3600 * o + 60 * n + i + a / t;
  }, "rulerInterval", 0, cE, "rulerUnit", 0, function (e, t) {
    return e < 1 ? "frames" : e >= 60 ? "minutes" : t > 60 ? "minutesSeconds" : "seconds";
  }, "snapToFrame", 0, cI], 84334), e.s(["isRotationPath", 0, cO, "unitForPath", 0, function (e) {
    return "transform.scale" === e || "transform.opacity" === e ? "%" : "transform.rotation" === e ? "°" : /^props\.(audio|video|precomp)\.(volume|bass|treble)$/.test(e) ? "dB" : /^props\.(audio|video|precomp)\.timeRemap$/.test(e) ? "s" : /^props\.shape\.(trimStart|trimEnd)$/.test(e) || /^props\.shape\.taper(Start|End)(Width|Ease)?$/.test(e) || /^props\.video\.tracking\.stabilize\.strength$/.test(e) || /^effects\.[^.]+\.completion$/.test(e) || /^effects\.[^.]+\.easingAmount$/.test(e) ? "%" : void 0;
  }], 37764);
  let cU = {
      "transform.opacity": {
        min: 0,
        max: 100
      },
      "props.shape.strokeWidth": {
        min: 0
      },
      "props.shape.cornerRadius": {
        min: 0
      },
      "props.shape.points": {
        min: 3,
        max: 24,
        integer: !0
      },
      "props.shape.innerRadius": {
        min: .05,
        max: 1
      },
      "props.shape.trimStart": {
        min: 0,
        max: 100
      },
      "props.shape.trimEnd": {
        min: 0,
        max: 100
      },
      "props.shape.dash": {
        min: 0
      },
      "props.shape.dashGap": {
        min: 0
      },
      "props.shape.taperStart": {
        min: 0,
        max: 100
      },
      "props.shape.taperStartWidth": {
        min: 0,
        max: 100
      },
      "props.shape.taperStartEase": {
        min: 0,
        max: 100
      },
      "props.shape.taperEnd": {
        min: 0,
        max: 100
      },
      "props.shape.taperEndWidth": {
        min: 0,
        max: 100
      },
      "props.shape.taperEndEase": {
        min: 0,
        max: 100
      },
      "props.text.boxSize": {
        min: 16
      },
      "props.video.tracking.stabilize.strength": {
        min: 0,
        max: 100
      }
    },
    cz = {
      volume: {
        min: -60,
        max: 60
      },
      bass: {
        min: -60,
        max: 60
      },
      treble: {
        min: -60,
        max: 60
      },
      timeRemap: {
        min: 0
      }
    },
    cN = {
      frequency: {
        min: 0
      },
      amplitude: {
        min: 0
      },
      decay: {
        min: 0
      },
      maxBounces: {
        min: 0,
        max: 20,
        integer: !0
      },
      averageTime: {
        min: 0
      }
    };
  function cB(e, t, r = !0) {
    let a = t.integer && r && void 0 !== t.min ? Math.ceil(t.min) : t.min ?? -1 / 0,
      i = t.integer && r && void 0 !== t.max ? Math.floor(t.max) : t.max ?? 1 / 0,
      n = Number.isFinite(e) ? e : e === 1 / 0 ? i : e === -1 / 0 ? a : 0;
    return Math.max(a, Math.min(i, t.integer && r ? Math.round(n) : n));
  }
  function cF(e, t = new Map()) {
    let r = new Map();
    for (let t of e) for (let e of [t.out, t.inn]) {
      e.x = Math.max(0, Math.min(1, e.x));
      let a = r.get(e) ?? {
        requested: e.y,
        min: -1 / 0,
        max: 1 / 0,
        safe: 0
      };
      a.min = Math.max(a.min, t.min), a.max = Math.min(a.max, t.max), r.set(e, a);
    }
    for (let [e, a] of r) a.safe = t.get(e) ?? Math.max(a.min, Math.min(a.max, a.requested));
    let a = (e, t) => {
        let a = r.get(e);
        return a.safe + (a.requested - a.safe) * t;
      },
      i = t => e.every(e => {
        let [r, i] = function (e, t, r, a) {
          let i = -e + 3 * t - 3 * r + a,
            n = 2 * (e - 2 * t + r),
            o = t - e,
            l = [];
          if (Math.abs(i) < Number.EPSILON * Math.max(1, Math.abs(n), Math.abs(o))) 0 !== n && l.push(-o / n);else {
            let e = n * n - 4 * i * o;
            if (e >= 0) {
              let t = -.5 * (n + (n < 0 ? -1 : 1) * Math.sqrt(e));
              0 === t ? l.push(-n / (2 * i)) : l.push(t / i, o / t);
            }
          }
          let s = Math.min(e, a),
            p = Math.max(e, a);
          for (let i of l) {
            if (i <= 0 || i >= 1) continue;
            let n = 1 - i,
              o = n * n * n * e + 3 * n * n * i * t + 3 * n * i * i * r + i * i * i * a;
            s = Math.min(s, o), p = Math.max(p, o);
          }
          return [s, p];
        }(e.start, a(e.out, t), a(e.inn, t), e.end);
        return r >= e.min && i <= e.max;
      });
    if (i(1)) return;
    let n = 0,
      o = 1;
    for (let e = 0; e < 52; e++) {
      let e = (n + o) / 2;
      i(e) ? n = e : o = e;
    }
    for (let e of r.keys()) e.y = a(e, n);
  }
  function cD(e, t) {
    let r = e.keyframes[0]?.value ?? e.value,
      a = e2(r),
      i = e1(r) ? ["x", "y"] : a ? ["r", "g", "b", "a"] : ["v"],
      n = a ? {
        min: 0,
        max: 1
      } : t;
    if (void 0 === n.min && void 0 === n.max && !n.integer) return;
    let o = (e, t) => "v" === t ? e : e[t];
    for (let t of e.keyframes) if ("number" == typeof t.value) t.value = cB(t.value, n);else if (e1(t.value) || e2(t.value)) for (let e of i) t.value[e] = cB(o(t.value, e), n);
    let l = [];
    for (let t = 0; t < e.keyframes.length - 1; t++) {
      let r = e.keyframes[t],
        a = e.keyframes[t + 1];
      if ("hold" === r.easing) continue;
      let s = e1(r.value) && e1(a.value) && [r.spatialOut, a.spatialIn].some(e => e && (Math.abs(e.x) > 1e-6 || Math.abs(e.y) > 1e-6)),
        p = "bezier" === r.easing ? r.outHandle ?? {
          x: .33,
          y: 0
        } : {
          x: .333,
          y: .333
        },
        u = "bezier" === a.easing ? a.inHandle ?? {
          x: .67,
          y: 1
        } : {
          x: .667,
          y: .667
        },
        c = [];
      for (let e of i) {
        let t = o(r.value, e),
          i = o(a.value, e) - t;
        if (0 === i && !s) continue;
        let l = ((n.min ?? -1 / 0) - t) / i,
          d = ((n.max ?? 1 / 0) - t) / i,
          f = ("v" === e ? void 0 : r.channelHandles?.[e]?.outHandle) ?? p,
          m = ("v" === e ? void 0 : a.channelHandles?.[e]?.inHandle) ?? u;
        c.push({
          start: 0,
          end: 1,
          out: f,
          inn: m,
          min: s ? 0 : Math.min(l, d),
          max: s ? 1 : Math.max(l, d)
        });
      }
      if (l.push(c), s && e1(r.value) && e1(a.value)) for (let e of ["x", "y"]) {
        let t = r.value[e],
          i = a.value[e],
          o = {
            x: 0,
            y: t + (r.spatialOut?.[e] ?? 0)
          },
          l = {
            x: 1,
            y: i + (a.spatialIn?.[e] ?? 0)
          };
        cF([{
          start: t,
          end: i,
          out: o,
          inn: l,
          min: n.min ?? -1 / 0,
          max: n.max ?? 1 / 0
        }]), r.spatialOut && (r.spatialOut[e] = o.y - t), a.spatialIn && (a.spatialIn[e] = l.y - i);
      }
    }
    let s = new Map(),
      p = l.map((e, t) => t),
      u = e => {
        for (; p[e] !== e;) e = p[e];
        return e;
      };
    l.forEach((e, t) => {
      for (let r of e) for (let e of [r.out, r.inn]) s.set(e, t);
    });
    let c = new Map();
    for (let t of e.keyframes) for (let e of i) {
      if ("aligned" !== (("v" === e ? void 0 : t.channelHandleModes?.[e]) ?? t.handleMode)) continue;
      let r = ("v" === e ? void 0 : t.channelHandles?.[e]?.inHandle) ?? t.inHandle,
        a = ("v" === e ? void 0 : t.channelHandles?.[e]?.outHandle) ?? t.outHandle;
      if (!r || !a) continue;
      let i = s.get(r),
        n = s.get(a);
      void 0 !== i && void 0 !== n && (p[u(n)] = u(i), c.set(r, 1), c.set(a, 0));
    }
    let d = new Map();
    for (let e of (l.forEach((e, t) => {
      let r = u(t);
      d.set(r, [...(d.get(r) ?? []), ...e]);
    }), d.values())) cF(e, c);
  }
  let cj = {};
  function cX(e, t) {
    if (cO(t)) return cj;
    let r = /\.mod\.[^.]+\.([^.]+)$/.exec(t);
    if (r) return cN[r[1]] ?? cj;
    let a = cU[t];
    if (a) return a;
    let i = /^props\.(?:audio|video|precomp)\.([^.]+)$/.exec(t);
    if (i) {
      let e = cz[i[1]];
      if (e) return e;
    }
    let n = /^effects\.([^.]+)\.([^.]+)$/.exec(t);
    if (n && e) {
      let t = e.effects.find(e => e.id === n[1]),
        r = t ? sf.get(t.effectId) : void 0,
        a = r?.params.find(e => e.id === n[2]);
      if (t && r && a) return {
        min: oo(a, t, r.params),
        max: a.max,
        integer: !0 === a.integer,
        unit: a.unit
      };
    }
    return cj;
  }
  function cW(e, t, r, a) {
    let i,
      n,
      o,
      l = e.keyframes;
    for (let e of l) if (e.time < r - 1e-4) i = e;else if (e.time > r + 1e-4) {
      n = e;
      break;
    }
    if (!t && i && n) o = function e(t, r, a) {
      let i = r.time - t.time,
        n = i > 1e-9 ? (a - t.time) / i : .5;
      if ("hold" === t.easing) return {
        time: a,
        value: JSON.parse(JSON.stringify(t.value)),
        easing: "hold"
      };
      let o = JSON.parse(JSON.stringify(tJ({
          value: t.value,
          keyframes: [t, r]
        }, a))),
        l = (e1(t.value) ? ["x", "y"] : e2(t.value) ? ["r", "g", "b", "a"] : []).flatMap(i => {
          let n = t.channelHandles?.[i]?.outHandle,
            o = r.channelHandles?.[i]?.inHandle;
          if (!n && !o) return [];
          let l = {
              id: t.id,
              time: t.time,
              value: t.value[i],
              easing: "bezier",
              outHandle: n ?? uU(t)
            },
            s = {
              id: r.id,
              time: r.time,
              value: r.value[i],
              easing: "bezier",
              inHandle: o ?? uz(r)
            },
            p = e(l, s, a);
          return [{
            channel: i,
            left: l,
            right: s,
            middle: p
          }];
        }),
        s = "bezier" === t.easing || "bezier" === r.easing,
        p = {
          time: a,
          value: o,
          easing: s ? "bezier" : "linear"
        },
        u = n;
      if (s) {
        let e = uU(t),
          a = uz(r),
          i = function (e, t, r) {
            if (r <= 0) return 0;
            if (r >= 1) return 1;
            let a = 3 * e,
              i = 3 * (t - e) - a,
              n = 1 - a - i,
              o = r;
            for (let e = 0; e < 12; e++) {
              let e = ((n * o + i) * o + a) * o,
                t = (3 * n * o + 2 * i) * o + a;
              if (1e-7 > Math.abs(e - r) || 1e-7 > Math.abs(t)) break;
              o -= (e - r) / t, o = Math.max(0, Math.min(1, o));
            }
            return o;
          }(e.x, a.x, n),
          o = uD({
            x: 0,
            y: 0
          }, e, a, {
            x: 1,
            y: 1
          }, i);
        u = o.m.y;
        let l = uj(o.l1, o.m.x, o.m.y, 0),
          s = uj(o.l2, o.m.x, o.m.y, 0),
          c = uj({
            x: o.r1.x - o.m.x,
            y: o.r1.y - o.m.y
          }, 1 - o.m.x, 1 - o.m.y, 1),
          d = uj({
            x: o.r2.x - o.m.x,
            y: o.r2.y - o.m.y
          }, 1 - o.m.x, 1 - o.m.y, 1);
        uN(l) && uN(s) && uN(c) && uN(d) ? ("bezier" !== t.easing && (t.easing = "bezier", t.inHandle || (t.inHandle = {
          ...uO
        })), "bezier" !== r.easing && (r.easing = "bezier", r.outHandle || (r.outHandle = {
          ...uE
        })), t.outHandle = l, r.inHandle = d, p.inHandle = s, p.outHandle = c) : p.easing = "linear";
      }
      if (e1(t.value) && e1(r.value) && (uB(t.spatialOut) || uB(r.spatialIn))) {
        let e = t.value,
          a = r.value,
          i = {
            x: e.x + (t.spatialOut?.x ?? 0),
            y: e.y + (t.spatialOut?.y ?? 0)
          },
          n = uD(e, i, {
            x: a.x + (r.spatialIn?.x ?? 0),
            y: a.y + (r.spatialIn?.y ?? 0)
          }, a, Math.max(0, Math.min(1, u)));
        uN(n.l1) && uN(n.l2) && uN(n.m) && uN(n.r1) && uN(n.r2) && (p.value = {
          x: n.m.x,
          y: n.m.y
        }, p.spatialIn = {
          x: n.l2.x - n.m.x,
          y: n.l2.y - n.m.y
        }, p.spatialOut = {
          x: n.r1.x - n.m.x,
          y: n.r1.y - n.m.y
        }, t.spatialOut = {
          x: n.l1.x - e.x,
          y: n.l1.y - e.y
        }, r.spatialIn = {
          x: n.r2.x - a.x,
          y: n.r2.y - a.y
        });
      }
      for (let {
        channel: e,
        left: a,
        right: i,
        middle: n
      } of l) t.channelHandles ??= {}, r.channelHandles ??= {}, p.channelHandles ??= {}, t.channelHandles[e] = {
        ...t.channelHandles[e],
        outHandle: a.outHandle
      }, r.channelHandles[e] = {
        ...r.channelHandles[e],
        inHandle: i.inHandle
      }, p.channelHandles[e] = {
        inHandle: n.inHandle,
        outHandle: n.outHandle
      };
      return p;
    }(i, n, r), void 0 !== a && (o.value = JSON.parse(JSON.stringify(a)));else {
      let i = void 0 !== a ? a : JSON.parse(JSON.stringify(tJ(e, r)));
      o = {
        time: r,
        value: i,
        easing: t ? "hold" : "linear"
      };
    }
    let s = {
      id: at("kf"),
      ...o
    };
    return l.push(s), l.sort((e, t) => e.time - t.time), s;
  }
  function cY(e) {
    return e.compositions.find(t => t.id === e.activeCompId) ?? e.compositions[0];
  }
  function cH(e, t) {
    return e.compositions.find(e => e.id === t);
  }
  function cq(e, t) {
    let r = new Set();
    for (let a of t) {
      a === e && r.add(1);
      let t = a.match(/^(.*?) (\d+)$/);
      t && t[1] === e && r.add(Number(t[2]));
    }
    return r;
  }
  function cG(e) {
    let t = e.match(/^(.*?) (\d+)$/);
    return t ? {
      base: t[1],
      num: Number(t[2])
    } : {
      base: e,
      num: 1
    };
  }
  function c$(e, t) {
    let {
        base: r,
        num: a
      } = cG(e),
      i = cq(r, t);
    return i.add(a), `${r} ${Math.max(...i) + 1}`;
  }
  function cJ(e, t) {
    if (!t.includes(e)) return e;
    let {
        base: r
      } = cG(e),
      a = cq(r, t),
      i = 2;
    for (; a.has(i);) i++;
    return `${r} ${i}`;
  }
  function cV(e) {
    let t = 0;
    for (; t < e.length && !0 === e[t].adjustment;) t++;
    return t;
  }
  function cZ(e, t, r) {
    if (t === r) return !0;
    let a = cH(e, r);
    if (!a) return !1;
    for (let r of a.layers) if ("precomp" === r.props.type && (r.props.precomp.compId === t || cZ(e, t, r.props.precomp.compId))) return !0;
    return !1;
  }
  function cK(e, t) {
    return e.layers.find(e => e.id === t);
  }
  function cQ(e, t, r, a) {
    let i,
      n = JSON.parse(JSON.stringify(r)),
      o = py(e, t, a);
    if (0 === o.x && 0 === o.y) return n;
    let l = n.center,
      s = l?.value;
    return s && "object" == typeof s && "x" in s && "y" in s && 0 === s.x && 0 === s.y && !(l.keyframes.length > 0) ? (l.value = JSON.parse(JSON.stringify(eV(e) ? {
      x: (i = s8(pa(t, e, a), o)).x - t.width / 2,
      y: i.y - t.height / 2
    } : o)), n) : n;
  }
  function c0(e, t, r) {
    let a = new Map(e.layers.map(e => [e.id, e])),
      i = new Set([t]),
      n = r;
    for (; n;) {
      if (i.has(n)) return !0;
      i.add(n), n = a.get(n)?.matteLayerId;
    }
    return !1;
  }
  function c1(e, t, r) {
    if (t === r) return !0;
    let a = e.layers.find(e => e.id === r),
      i = new Set();
    for (; a;) {
      if (a.id === t) return !0;
      if (!a.parentId || i.has(a.id)) break;
      i.add(a.id), a = e.layers.find(e => e.id === a.parentId);
    }
    return !1;
  }
  function c2(e) {
    let t = [],
      r = e => !!e && "object" == typeof e && "keyframes" in e && Array.isArray(e.keyframes),
      a = (a, i) => {
        for (let r of i.keyframes) t.push({
          layerId: e.id,
          path: a,
          kfId: r.id
        });
        for (let n of i.modifiers ?? []) for (let [i, o] of Object.entries(n)) if (r(o)) for (let r of o.keyframes) t.push({
          layerId: e.id,
          path: `${a}.mod.${n.id}.${i}`,
          kfId: r.id
        });
      };
    for (let [t, i] of Object.entries(e.transform)) r(i) && a(`transform.${t}`, i);
    for (let [t, i] of Object.entries(e.props ?? {})) if (i && "object" == typeof i) for (let [e, n] of Object.entries(i)) r(n) && a(`props.${t}.${e}`, n);
    for (let t of e.effects) for (let [e, i] of Object.entries(t.params)) r(i) && a(`effects.${t.id}.${e}`, i);
    return t;
  }
  function c3(e) {
    let t = [],
      r = e => !!e && "object" == typeof e && "keyframes" in e && Array.isArray(e.keyframes),
      a = e => {
        for (let r of e.keyframes) t.push(r.time);
        for (let a of e.modifiers ?? []) for (let e of Object.values(a)) if (r(e)) for (let r of e.keyframes) t.push(r.time);
      };
    for (let t of Object.values(e.transform)) r(t) && a(t);
    for (let t of Object.values(e.props ?? {})) if (t && "object" == typeof t) for (let e of Object.values(t)) r(e) && a(e);
    for (let t of e.effects) for (let e of Object.values(t.params)) r(e) && a(e);
    return t;
  }
  function c5(e, t) {
    let r = t.indexOf(".mod.");
    if (-1 !== r) {
      let a = c5(e, t.slice(0, r)),
        i = t.slice(r + 5).split("."),
        n = a?.modifiers?.find(e => e.id === i[0]);
      if (!n) return;
      let o = n[i[1]];
      return o && "object" == typeof o && "keyframes" in o ? o : void 0;
    }
    let a = t.split(".");
    if ("transform" === a[0]) return e.transform[a[1]];
    if ("props" === a[0]) {
      let t = e.props[a[1]];
      if (!t) return;
      let r = t;
      for (let e = 2; e < a.length; e++) if (!(r = r?.[a[e]])) return;
      return r && "object" == typeof r && "keyframes" in r ? r : void 0;
    }
    if ("effects" === a[0]) {
      let t = e.effects.find(e => e.id === a[1]);
      return t?.params[a[2]];
    }
  }
  function c4(e, t, r) {
    if (e.keyframes.length > 0) {
      let a = e.keyframes.find(e => 1e-4 > Math.abs(e.time - r));
      a ? a.value = t : (e.keyframes.push({
        id: at("kf"),
        time: r,
        value: t,
        easing: "hold"
      }), e.keyframes.sort((e, t) => e.time - t.time));
    } else e.value = t;
  }
  function c6(e, t) {
    if ("props.text.content" === t) return !0;
    let r = t.split(".");
    if ("effects" !== r[0]) return !1;
    let a = e.effects.find(e => e.id === r[1]),
      i = a ? sf.get(a.effectId) : void 0;
    return i?.params.find(e => e.id === r[2])?.type === "checkbox";
  }
  function c9(e, t) {
    return {
      x: e[0] * t.x + e[2] * t.y + e[4],
      y: e[1] * t.x + e[3] * t.y + e[5]
    };
  }
  function c8(e, t) {
    if (1e-9 > Math.abs(t[0] - 1) && 1e-9 > Math.abs(t[1]) && 1e-9 > Math.abs(t[2]) && 1e-9 > Math.abs(t[3] - 1) && 1e-9 > Math.abs(t[4]) && 1e-9 > Math.abs(t[5])) return;
    let {
        rotDeg: r,
        sx: a,
        sy: i
      } = c7(t),
      n = e.transform.position;
    for (let e of (n.value = c9(t, n.value), n.keyframes)) e.value = c9(t, e.value);
    let o = e.transform.rotation;
    for (let e of (o.value = o.value + r, o.keyframes)) e.value = e.value + r;
    let l = e.transform.scale;
    for (let e of (l.value = {
      x: l.value.x * a,
      y: l.value.y * i
    }, l.keyframes)) e.value = {
      x: e.value.x * a,
      y: e.value.y * i
    };
  }
  function c7(e) {
    let [t, r] = e,
      a = Math.hypot(t, r),
      i = e[0] * e[3] - e[1] * e[2];
    return {
      rotDeg: 180 * Math.atan2(r, t) / Math.PI,
      sx: a,
      sy: a > 1e-12 ? i / a : 0
    };
  }
  function de(e, t, r) {
    let a = t.parentId ? cK(e, t.parentId) : void 0;
    if (!a) return null;
    let i = sH(e, a, r, new Set([t.id, a.id])),
      n = sY(a, t, r);
    return n && (i = sB(i, n)), i;
  }
  function dt(e) {
    e.parentTrackerId = null, e.parentTrackerMode = void 0, e.parentTrackerId2 = null;
  }
  function dr(e, t, r) {
    let a = de(e, t, r);
    t.parentId = null, dt(t), t.parentStabilized = !1, a && c8(t, a);
  }
  function da(e) {
    if ("number" == typeof e) return "number";
    if (e && "object" == typeof e) {
      if ("number" == typeof e.r && "number" == typeof e.g && "number" == typeof e.b) return "color";
      if ("number" == typeof e.x && "number" == typeof e.y) return "vec2";
    }
    return "other";
  }
  function di(e, t) {
    let r = ta(t);
    if (r) {
      let t = c5(e, r.basePath),
        a = t?.modifiers?.find(e => e.id === r.modifierId);
      return ti(di(e, r.basePath), a?.type ?? r.modifierId, r.param);
    }
    let a = tn(t);
    if (a) {
      let t = e.effects.find(e => e.id === a.fxId);
      return `effects.${t?.effectId ?? a.fxId}.${a.tail}`;
    }
    return t;
  }
  function dn(e) {
    let t = JSON.parse(JSON.stringify(e));
    for (let e of (t.id = at("amod"), Object.values(t))) dh(e) && (e.keyframes = []);
    return t;
  }
  e.s(["constrainPropertyAnimation", 0, cD, "constrainPropertyNumber", 0, cB, "limitsForPath", 0, cX], 72073);
  let dl = null;
  function ds(e, t) {
    if (tc(e, t) || "shape" !== e.props.type) return !1;
    let r = e.props.shape,
      a = ap("shape", t, {
        shapeKind: r.kind,
        adjustment: eJ(e),
        nullLayer: e.isNull ?? !1
      });
    return "shape" === a.props.type && (e.props.shape = {
      ...a.props.shape,
      kind: r.kind,
      ...(r.path ? {
        path: r.path
      } : {}),
      ...(void 0 !== r.phase ? {
        phase: r.phase
      } : {})
    }, !0);
  }
  function dp(e, t) {
    let r = sf.get(t);
    if (!r) return null;
    let a = r.name,
      i = new Set(e.effects.map(e => e.name ?? sf.get(e.effectId)?.name ?? "").filter(Boolean));
    if (!i.has(a)) return null;
    let n = 2;
    for (; i.has(`${a} ${n}`);) n++;
    return `${a} ${n}`;
  }
  function du(e, t, r = e) {
    if (0 !== t.length) for (let [a, i] of Object.entries(r)) {
      let r = a;
      for (let [e, a] of t) e !== a && r.includes(e) && (r = r.split(e).join(a));
      r !== a && void 0 === e[r] && (e[r] = i);
    }
  }
  function dc(e) {
    return (e.uiState ??= {}).panelExpansion ??= {};
  }
  function dd(e, t) {
    let r = [[e.id, t.id]];
    for (let a = 0; a < t.effects.length; a++) {
      let i = e.effects[a];
      i && r.push([i.id, t.effects[a].id]);
    }
    return r;
  }
  function df() {
    return dl;
  } // Native undo boundaries provide immutable document references. Keep only a
  // bounded, session-local index: no extra per-pointer-event history or save data.
  let modFieldSerial = 0,
    modFieldPendingHead = 0,
    modFieldFrames = [],
    modFieldRestoring = false;
  const modFieldFrameIndices = new WeakMap(),
    modFieldSignatures = new WeakMap(),
    modFieldInitialValues = new Map(),
    modFieldTemplates = new Map();
  function modFieldClone(value) {
    return value === undefined ? undefined : JSON.parse(JSON.stringify(value));
  }
  function modFieldEqual(a, b) {
    if (a === b) return true;
    if (typeof a === 'number' && typeof b === 'number') return Math.abs(a - b) <= 1e-7 * Math.max(1, Math.abs(a), Math.abs(b));
    if (!a || !b || typeof a !== 'object' || typeof b !== 'object' || Array.isArray(a) !== Array.isArray(b)) return false;
    const keys = Object.keys(a);
    return keys.length === Object.keys(b).length && keys.every(key => Object.prototype.hasOwnProperty.call(b, key) && modFieldEqual(a[key], b[key]));
  }
  function modFieldKey(compId, layerId, path) {
    return compId + '\0' + layerId + '\0' + path;
  }
  function modFieldSnapshot(prop) {
    const result = {
      value: prop.value,
      keyframes: prop.keyframes ?? []
    };
    if (prop.animationEnabled !== undefined) result.animationEnabled = prop.animationEnabled;
    return result;
  }
  function modFieldSignature(prop) {
    const values = () => JSON.stringify({
      value: prop.value,
      keyframes: prop.keyframes ?? []
    });
    if (Object.isFrozen(prop)) {
      let cached = modFieldSignatures.get(prop);
      if (cached !== undefined) return cached;
      cached = values();
      modFieldSignatures.set(prop, cached);
      return cached;
    }
    return values();
  }
  function modFieldFrameLayer(project, compId, layerId) {
    let index = modFieldFrameIndices.get(project);
    if (!index) {
      index = new Map(project.compositions.map(comp => [comp.id, new Map(comp.layers.map(layer => [layer.id, layer]))]));
      modFieldFrameIndices.set(project, index);
    }
    return index.get(compId)?.get(layerId);
  }
  function modRememberPropertyFrame(project) {
    if (modFieldRestoring) return;
    const head = dJ.getState().modPropertyHistoryHead ?? 0;
    modFieldFrames = modFieldFrames.filter(frame => frame.serial <= head);
    modFieldPendingHead = ++modFieldSerial;
    project = project?.[Symbol.for('immer-state')]?.base_ ?? project;
    modFieldFrames.push({
      serial: modFieldPendingHead,
      project
    });
    if (modFieldFrames.length > 60) modFieldFrames.shift();
  }
  function modRefreshPropertyCursors(state) {
    if (db) return;
    if (modFieldPendingHead) {
      state.modPropertyHistoryHead = modFieldPendingHead;
      modFieldPendingHead = 0;
    }
    const cursors = state.modPropertyCursors;
    if (!cursors) return;
    for (const key of Object.keys(cursors)) {
      const [compId, layerId, path] = key.split('\0'),
        comp = state.project.compositions.find(item => item.id === compId),
        layer = comp?.layers.find(item => item.id === layerId),
        prop = layer && c5(layer, path);
      if (!prop || !modFieldRestoring && modFieldSignature(prop) !== cursors[key].signature) delete cursors[key];
    }
  }
  function modClearPropertyHistory() {
    modFieldFrames = [];
    modFieldPendingHead = 0;
    modFieldInitialValues.clear();
  }
  function modPropertyDefault(comp, layer, path) {
    const modIndex = path.indexOf('.mod.');
    if (modIndex !== -1) {
      const [id, param] = path.slice(modIndex + 5).split('.'),
        modifier = c5(layer, path.slice(0, modIndex))?.modifiers?.find(item => item.id === id),
        defaults = {
          wiggle: {
            frequency: 2,
            amplitude: 20,
            phase: 0
          },
          bounce: {
            amplitude: 10,
            decay: 4,
            maxBounces: 5
          },
          overshoot: {
            amplitude: 5,
            frequency: 2,
            decay: 4
          },
          audio: {
            multiplier: 100,
            multiplierY: 100,
            averageTime: 0
          },
          time: {
            multiplier: 0,
            multiplierY: 0
          },
          parent: {
            multiplier: 1,
            multiplierY: 1,
            shift: 0,
            shiftY: 0
          },
          framedrop: {
            frameRate: 12
          },
          textvar: {
            timeOffset: 0,
            counterValue: 0,
            frameOffset: 0
          }
        };
      const value = defaults[modifier?.type]?.[param];
      if (value !== undefined) return modFieldClone(value);
    }
    const parts = path.split('.');
    if (parts[0] === 'transform') {
      if (parts[1] === 'position') return layer.props.type === 'shape' && layer.props.shape.kind === 'path' ? {
        x: 0,
        y: 0
      } : {
        x: comp.width / 2,
        y: comp.height / 2
      };
      if (parts[1] === 'scale') return {
        x: 100,
        y: 100
      };
      if (parts[1] === 'opacity') return 100;
      if (parts[1] === 'rotation') return 0;
      if (parts[1] === 'anchor') return {
        x: 0,
        y: 0
      };
    }
    if (parts[0] === 'effects' && modIndex === -1) {
      const fx = layer.effects.find(item => item.id === parts[1]);
      if (fx) {
        if (/^pin_\d+$/.test(parts[2])) {
          const pin = fx.params.meshData?.value?.pins?.find(pin => pin.id === parts[2]);
          if (pin) return {
            x: pin.restX,
            y: pin.restY
          };
        }
        const param = sf.get(fx.effectId)?.params.find(item => item.id === parts[2]);
        if (param) {
          const value = modFieldClone(param.default);
          if (parts[2] === 'center') {
            const adjusted = cQ(layer, comp, {
              center: {
                value,
                keyframes: []
              }
            }, dJ.getState().currentTime);
            return adjusted.center.value;
          }
          return value;
        }
      }
    }
    if (parts[0] === 'props' && modIndex === -1) {
      if (parts.at(-1) === 'timeRemap') return Math.max(0, dJ.getState().currentTime - layer.inPoint + p0(layer));
      const kind = layer.props.type,
        shape = layer.props.shape,
        cacheKey = [comp.width, comp.height, kind, shape?.kind, !!layer.isNull, !!layer.bornAdjustment].join('|');
      let template = modFieldTemplates.get(cacheKey);
      if (!template) {
        template = ap(kind, comp, {
          shapeKind: shape?.kind,
          nullLayer: !!layer.isNull,
          adjustment: !!layer.bornAdjustment
        });
        if (template) modFieldTemplates.set(cacheKey, template);
        if (modFieldTemplates.size > 48) modFieldTemplates.delete(modFieldTemplates.keys().next().value);
      }
      const prop = template && c5(template, path);
      if (prop) return modFieldClone(prop.value);
      const textDefaults = {
        strokeWidth: 0,
        stroke: {
          r: 0,
          g: 0,
          b: 0,
          a: 0
        },
        fontSize: 96,
        letterSpacing: 0
      };
      if (kind === 'text' && Object.prototype.hasOwnProperty.call(textDefaults, parts[2])) return modFieldClone(textDefaults[parts[2]]);
    }
    // Optional/dynamically generated parameters use their first observed value,
    // rather than an invented zero that could corrupt a path, mesh or source.
    const key = modFieldKey(comp.id, layer.id, path);
    if (!modFieldInitialValues.has(key)) {
      let initial;
      for (const frame of modFieldFrames) {
        const source = modFieldFrameLayer(frame.project, comp.id, layer.id),
          prop = source && c5(source, path);
        if (prop) {
          initial = prop.value;
          break;
        }
      }
      if (initial === undefined) initial = c5(layer, path)?.value;
      if (initial !== undefined) {
        modFieldInitialValues.set(key, modFieldClone(initial));
        if (modFieldInitialValues.size > 2000) modFieldInitialValues.delete(modFieldInitialValues.keys().next().value);
      }
    }
    return modFieldClone(modFieldInitialValues.get(key));
  }
  function modFieldPrevious(state, comp, layer, path, prop) {
    const key = modFieldKey(comp.id, layer.id, path),
      signature = modFieldSignature(prop),
      cursor = state.modPropertyCursors?.[key],
      cutoff = cursor?.signature === signature ? cursor.serial : Infinity,
      head = state.modPropertyHistoryHead ?? 0;
    for (let index = modFieldFrames.length - 1; index >= 0; index--) {
      const frame = modFieldFrames[index];
      if (frame.serial > head || frame.serial >= cutoff) continue;
      const previousLayer = modFieldFrameLayer(frame.project, comp.id, layer.id),
        previous = previousLayer && c5(previousLayer, path);
      if (previous && modFieldSignature(previous) !== signature) return {
        serial: frame.serial,
        snapshot: modFieldSnapshot(previous)
      };
    }
    return null;
  }
  function modFieldResetInfo(state, layerId, paths) {
    const comp = cY(state.project),
      layer = cK(comp, layerId),
      items = [];
    if (!layer) return {
      canReset: false,
      canPrevious: false,
      items
    };
    const locked = state.isPlaying || tc(layer, comp);
    for (const path of [...new Set(Array.isArray(paths) ? paths : [paths])]) {
      if (typeof path !== 'string') continue;
      const prop = c5(layer, path);
      if (!prop) continue;
      const fxId = /^effects\.([^.]+)\./.exec(path)?.[1],
        disabled = locked || !!layer.effects.find(fx => fx.id === fxId)?.locked,
        defaultValue = modPropertyDefault(comp, layer, path),
        previous = disabled ? null : modFieldPrevious(state, comp, layer, path, prop);
      items.push({
        path,
        defaultValue,
        previous,
        disabled,
        changed: defaultValue !== undefined && !modFieldEqual(tJ(prop, state.currentTime), defaultValue)
      });
    }
    return {
      canReset: items.some(item => !item.disabled && item.changed),
      canPrevious: items.some(item => !item.disabled && item.previous),
      items
    };
  }
  function modApplyFieldSnapshot(prop, snapshot) {
    prop.value = modFieldClone(snapshot.value);
    prop.keyframes = modFieldClone(snapshot.keyframes);
    if (snapshot.animationEnabled === undefined) delete prop.animationEnabled;else prop.animationEnabled = snapshot.animationEnabled;
  }
  function modWriteFieldDefault(state, layer, path, value) {
    const prop = c5(layer, path),
      time = state.currentTime,
      text = layer.props.type === 'text' && path.startsWith('props.text.') ? layer.props.text : null;
    if (text) ag(text, time);
    if (path === 'transform.anchor') layer.anchorManual = true;
    if (prop.keyframes.length) {
      const keyframe = prop.keyframes.find(frame => Math.abs(frame.time - time) < 1e-4);
      if (keyframe) keyframe.value = modFieldClone(value);else cW(prop, c6(layer, path), time, modFieldClone(value));
    } else prop.value = modFieldClone(value);
    if (text) ax(text, time);
  }
  function dm(comp, layer, path) {
    return modPropertyDefault(comp, layer, path);
  }
  function dh(e) {
    return "object" == typeof e && null !== e && "keyframes" in e && Array.isArray(e.keyframes);
  }
  function dy(e, t) {
    e.inPoint += t, e.outPoint += t;
    var r = e => {
      for (let r of e.keyframes) r.time += t;
    };
    let a = e => {
      for (let t of (r(e), e.modifiers ?? [])) for (let e of Object.values(t)) dh(e) && r(e);
    };
    for (let t of Object.values(e.transform)) a(t);
    let i = e.props[e.props.type];
    if (i && "object" == typeof i) for (let e of Object.values(i)) dh(e) && a(e);
    for (let t of e.effects) for (let e of Object.values(t.params)) dh(e) && a(e);
  }
  function dg(e, t) {
    let r = [...e];
    if ("random" === t) {
      for (let e = r.length - 1; e > 0; e--) {
        let t = Math.floor(Math.random() * (e + 1));
        [r[e], r[t]] = [r[t], r[e]];
      }
      return r;
    }
    return r.sort((e, t) => e.index - t.index), "desc" === t && r.reverse(), r;
  }
  let dx = [],
    dv = [],
    db = !1,
    dS = !1,
    dP = 0;
  function dM() {
    ++dP > 1 || (dS = !1);
  }
  function dA() {
    0 === dP || --dP > 0 || (dS = !1);
  }
  function dw(e) {
    dM();
    try {
      return e();
    } finally {
      dA();
    }
  }
  function d_(e, t) {
    if (t !== e.project.activeCompId) return;
    let r = e.project.compositions.find(e => e.id === t);
    r && (e.currentTime = Math.max(0, Math.min(e.currentTime, cT(r.duration, r.fps))));
  }
  function dC(e) {
    let t = e.project.activeCompId;
    t && Number.isFinite(e.currentTime) && (e.compTimes[t] = e.currentTime);
  }
  function dk(e, t) {
    let r = e.compTimes[t.id];
    return "number" == typeof r ? cR(t, r) : 0;
  }
  function dR(project) {
    const state = dJ.getState();
    return JSON.stringify({
      project,
      workAreas: state.workAreas,
      propertyCursors: state.modPropertyCursors ?? {},
      propertyHistoryHead: state.modPropertyHistoryHead ?? 0
    });
  }
  function dI(e) {
    let t = {};
    for (let [r, a] of Object.entries(e.workAreas)) a && (t[r] = {
      start: a.start,
      end: a.end
    });
    let r = e.project.uiState ??= {};
    Object.keys(t).length > 0 ? r.workAreas = t : delete r.workAreas, dD(e);
  }
  let dT = null,
    dL = null,
    dE = null;
  function dO() {
    return null !== dT || null !== dL || null !== dE;
  }
  function dU(e) {
    if (!dT) return;
    let t = cY(e.project);
    for (let [e, r] of dT) {
      let a = cK(t, e);
      a?.props.type === "text" && (a.props.text = JSON.parse(r));
    }
    dT = null, dD(e);
  }
  function dz(e) {
    if (!dL) return;
    let t = cY(e.project);
    for (let [e, r] of dL) {
      let a = cK(t, e);
      if (!a) continue;
      let i = JSON.parse(r);
      a.blendMode = i.blendMode, a.effects = i.effects;
    }
    dL = null, dD(e);
  }
  function dN(e) {
    if (!dE) return;
    let {
        compId: t,
        comp: r,
        currentTime: a
      } = dE,
      i = e.project.compositions.findIndex(e => e.id === t);
    -1 !== i && (e.project.compositions[i] = JSON.parse(r), e.currentTime = a, dD(e));
  }
  function dB(e) {
    dE && (dN(e), dE = null);
  }
  function dF(e) {
    if (db || dS) return;
    modRememberPropertyFrame(e);
    let t = dR(e);
    dx.push(t), dx.length > 60 && dx.shift(), dv = [], dS = dP > 0;
  }
  if (globalThis.__ANIMOIA_VERIFY__) Object.assign(globalThis.__ANIMOIA_VERIFY__, {
    store: () => dJ,
    evalProperty: tJ,
    createLayer: ap
  }); // Timeline clip constraints. Shared track IDs identify the lane; each clip retains
  // its own source offset, effects and animation for preview, save and export.

  // Persistent lanes own clip identities. Native layer records remain the renderable
  // clip payloads, including effects, source offsets, masks and keyframes.
  // Preview navigation range is session state. Never export the hidden scroll reserve.
  (function () {
    if (globalThis.AnimoiaPlayback) return;
    const key = 'animoia:playback-performance-v1',
      listeners = new Set(),
      MiB = 1048576;
    const ram = Number(globalThis.animoia?.systemRamGb) || 8;
    const profiles = {
      economy: {
        cacheMB: 256,
        maxScale: .5,
        minScale: .125,
        probeMB: 32,
        compressedMB: 64,
        decoders: 2,
        lookAhead: 3
      },
      balanced: {
        cacheMB: 384,
        maxScale: 1,
        minScale: .125,
        probeMB: 64,
        compressedMB: 96,
        decoders: 3,
        lookAhead: 5
      },
      quality: {
        cacheMB: 512,
        maxScale: 1,
        minScale: .25,
        probeMB: 96,
        compressedMB: 128,
        decoders: 4,
        lookAhead: 8
      }
    };
    const defaults = {
      profile: ram <= 8 ? 'economy' : 'balanced',
      realtime: true,
      adaptive: true,
      autoMemory: true,
      restoreQuality: true,
      overlays: ram > 8,
      showStats: false
    };
    let saved = {};
    try {
      saved = JSON.parse(localStorage.getItem(key) || '{}');
    } catch {}
    let prefs = {
      ...defaults,
      ...saved
    };
    if (!profiles[prefs.profile]) prefs.profile = defaults.profile;
    prefs.cacheMB = Math.max(64, Math.min(1024, Number(prefs.cacheMB) || profiles[prefs.profile].cacheMB));
    for (const name of ['realtime', 'adaptive', 'autoMemory', 'restoreQuality', 'overlays', 'showStats']) prefs[name] = typeof prefs[name] === 'boolean' ? prefs[name] : defaults[name];
    let version = 0,
      memory = null,
      gpu = null,
      poll = null,
      users = 0;
    const metrics = {
      fps: 0,
      target: 0,
      renderMs: 0,
      scale: 1,
      dropped: 0,
      cacheBytes: 0,
      cacheBudget: 0,
      renderer: '',
      decoders: {},
      error: ''
    };
    const core = {
      get: () => prefs,
      profile: () => profiles[prefs.profile],
      version: () => version,
      subscribe(fn) {
        listeners.add(fn);
        return () => listeners.delete(fn);
      },
      set(patch) {
        if (patch.profile && profiles[patch.profile]) patch = {
          cacheMB: profiles[patch.profile].cacheMB,
          ...patch
        };
        prefs = {
          ...prefs,
          ...patch
        };
        prefs.cacheMB = Math.max(64, Math.min(1024, Math.round(Number(prefs.cacheMB) || 256)));
        try {
          localStorage.setItem(key, JSON.stringify(prefs));
        } catch {}
        version++;
        for (const fn of listeners) fn();
        window.dispatchEvent(new Event('animoia:playback-performance'));
      },
      isPlaying: () => !!metrics.playing,
      memory: () => memory,
      metrics: () => ({
        ...metrics,
        decoders: {
          ...metrics.decoders
        },
        memory,
        gpu
      }),
      update(patch) {
        Object.assign(metrics, patch);
      },
      decoder(key, mode) {
        if (mode === null) delete metrics.decoders[key];else metrics.decoders[key] = mode;
        const keys = Object.keys(metrics.decoders);
        if (keys.length > 16) delete metrics.decoders[keys[0]];
      },
      cacheBudget(nativeBudget) {
        let cap = prefs.cacheMB * MiB;
        if (prefs.autoMemory && memory) {
          const free = memory.freeBytes;
          if (free < 256 * MiB) cap = Math.min(cap, 64 * MiB);else if (free < 512 * MiB) cap = Math.min(cap, 128 * MiB);else if (free < 1024 * MiB) cap = Math.min(cap, 256 * MiB);
        }
        return Math.max(64 * MiB, Math.min(Number.isFinite(nativeBudget) ? nativeBudget : cap, cap));
      },
      lowMemory: () => !!(prefs.autoMemory && memory && memory.freeBytes < 1024 * MiB),
      idleAllowed: () => !document.hidden && !core.lowMemory(),
      async poll() {
        try {
          const info = await globalThis.animoia?.getPlaybackDiagnostics?.();
          if (info) {
            memory = info.memory ?? memory;
            gpu = info.gpu ?? gpu;
            window.dispatchEvent(new Event('animoia:playback-memory'));
          }
        } catch {}
      },
      attach() {
        if (users++ === 0) {
          core.poll();
          poll = setInterval(() => core.poll(), 5000);
        }
        return () => {
          if (--users <= 0) {
            users = 0;
            clearInterval(poll);
            poll = null;
          }
        };
      },
      MiB
    };
    globalThis.AnimoiaPlayback = core;
  })();
  const modTimelineContentEndCache = new WeakMap();
  function modTimelineContentEnd(comp) {
    const layers = comp.layers;
    let end = modTimelineContentEndCache.get(layers);
    if (end !== undefined) return end;
    end = 0;
    for (const clip of layers) if (Number.isFinite(clip.outPoint)) end = Math.max(end, clip.outPoint);
    modTimelineContentEndCache.set(layers, end);
    return end;
  }
  function modTimelineNoteNavigation(state, comp, time) {
    const view = state.modTimelineViewport,
      span = view?.compId === comp.id && Number.isFinite(view.span) ? Math.max(1 / comp.fps, view.span) : 1 / comp.fps;
    const end = Math.ceil((Math.max(0, time) + span) * comp.fps - 1e-7) / comp.fps,
      old = state.modTimelineNavigation;
    if (old?.compId !== comp.id || old.end < end) state.modTimelineNavigation = {
      compId: comp.id,
      end
    };
  }
  function modTimelinePreviewEnd(state, comp, requested) {
    const fps = comp.fps > 0 ? comp.fps : 30,
      view = state.modTimelineViewport,
      play = state.modTimelinePlayback,
      nav = state.modTimelineNavigation;
    let end = Math.max(1 / fps, comp.duration, modTimelineContentEnd(comp));
    if (view?.compId === comp.id && Number.isFinite(view.end)) end = Math.max(end, view.end);
    if (nav?.compId === comp.id && Number.isFinite(nav.end)) end = Math.max(end, nav.end);
    if (state.isPlaying && play?.compId === comp.id) end = Math.max(end, play.endFloor);
    if (Number.isFinite(requested)) end = Math.max(end, requested + 1 / fps);else if (!state.isPlaying && comp.id === state.project.activeCompId && Number.isFinite(state.currentTime)) end = Math.max(end, state.currentTime + 1 / fps);
    return Math.ceil(end * fps - 1e-7) / fps;
  }
  function modTimelineLimitedArea(state, comp) {
    const area = state.workAreas[comp.id],
      half = .5 / comp.fps;
    if (!area || !Number.isFinite(area.start) || !Number.isFinite(area.end) || area.end <= area.start) return null;
    return area.start > half || area.end < comp.duration - half ? area : null;
  }
  function modTimelinePlaybackRange(state, comp) {
    const end = modTimelinePreviewEnd(state, comp),
      area = modTimelineLimitedArea(state, comp),
      play = state.modTimelinePlayback;
    const useArea = area && (state.isPlaying && play?.compId === comp.id ? play.useArea : state.currentTime >= area.start && state.currentTime < area.end);
    if (useArea) return {
      start: Math.max(0, area.start),
      end: Math.max(area.start + 1 / comp.fps, Math.min(area.end, end))
    };
    return {
      start: 0,
      end
    };
  }
  function modExtendTimeline(state, comp, end) {
    if (!Number.isFinite(end) || end <= comp.duration + 1e-8) return false;
    const old = comp.duration;
    comp.duration = Math.ceil((end - 1e-8) * comp.fps) / comp.fps;
    const area = state.workAreas[comp.id];
    if (area && Math.abs(area.end - old) < 1 / comp.fps) {
      area.end = comp.duration;
      const ui = state.project.uiState ??= {};
      (ui.workAreas ??= {})[comp.id] = {
        start: area.start,
        end: area.end
      };
    }
    return true;
  }
  function modExtendToClips(state, comp) {
    let end = comp.duration;
    for (const clip of comp.layers) if (Number.isFinite(clip.outPoint)) end = Math.max(end, clip.outPoint);
    return modExtendTimeline(state, comp, end);
  }
  // Clipboard placement uses project-frame timing and existing persistent lanes.
  function modClipboardTracks(comp) {
    const tracks = [...(comp.timelineTracks ?? [])],
      seen = new Set(tracks.map(track => track.id));
    for (const clip of comp.layers) {
      const id = modTrackOf(clip);
      if (!seen.has(id)) {
        seen.add(id);
        tracks.push({
          id,
          name: clip.name
        });
      }
    }
    return tracks;
  }
  function modClipboardFocus(state, comp) {
    const focus = state.modTimelineClipboardTarget;
    if (focus?.compId === comp.id && modClipboardTracks(comp).some(track => track.id === focus.id)) return focus.id;
    const selected = comp.layers.find(clip => state.selectedLayerIds.includes(clip.id));
    return selected ? modTrackOf(selected) : null;
  }
  function modClipboardPlan(state, sources, options = {}) {
    const comp = cY(state.project),
      fps = comp.fps;
    if (!sources.length || !Number.isFinite(fps) || fps <= 0) return null;
    if (sources.some(clip => !Number.isFinite(clip.inPoint) || !Number.isFinite(clip.outPoint) || clip.outPoint <= clip.inPoint || clip.props.type === 'precomp' && !state.project.compositions.some(item => item.id === clip.props.precomp.compId))) return null;
    const existing = modClipboardTracks(comp),
      sourceOrder = [...(options.trackOrder ?? [])];
    for (const clip of sources) if (!sourceOrder.includes(modTrackOf(clip))) sourceOrder.push(modTrackOf(clip));
    const used = sourceOrder.filter(id => sources.some(clip => modTrackOf(clip) === id)),
      anchor = used.includes(options.anchorTrackId) ? options.anchorTrackId : used[0],
      mapping = new Map(),
      create = [];
    if (options.duplicate) {
      for (const id of used) mapping.set(id, id);
    } else if (!existing.length) {
      for (const id of used) {
        const original = options.tracks?.find(track => track.id === id);
        const track = {
          id: at('track'),
          name: original?.name ?? sources.find(clip => modTrackOf(clip) === id).name,
          modAutoName: original?.modAutoName !== false,
          locked: false
        };
        create.push(track);
        mapping.set(id, track.id);
      }
    } else {
      let target = options.targetTrackId ?? modClipboardFocus(state, comp);
      if (!target && options.sourceCompId === comp.id && existing.some(track => track.id === anchor)) target = anchor;
      if (!target) {
        const kinds = new Set(sources.filter(clip => modTrackOf(clip) === anchor).map(clip => clip.props.type === 'audio' ? 'audio' : 'visual'));
        target = existing.find(track => !track.locked && comp.layers.filter(clip => modTrackOf(clip) === track.id).every(clip => !tc(clip, comp) && kinds.has(clip.props.type === 'audio' ? 'audio' : 'visual')))?.id;
      }
      const targetIndex = existing.findIndex(track => track.id === target),
        anchorIndex = sourceOrder.indexOf(anchor);
      if (targetIndex < 0) return null;
      for (const id of used) {
        const track = existing[targetIndex + sourceOrder.indexOf(id) - anchorIndex];
        if (!track) return null;
        mapping.set(id, track.id);
      }
    }
    for (const sourceId of used) {
      const targetId = mapping.get(sourceId),
        track = existing.find(track => track.id === targetId) ?? create.find(track => track.id === targetId),
        incoming = sources.filter(clip => modTrackOf(clip) === sourceId),
        present = comp.layers.filter(clip => modTrackOf(clip) === targetId),
        kinds = new Set([...incoming, ...present].map(clip => clip.props.type === 'audio' ? 'audio' : 'visual'));
      if (!track || track.locked || kinds.size > 1 || present.some(clip => tc(clip, comp)) || options.duplicate && incoming.some(clip => tc(clip, comp))) return null;
    }
    // A selection retains its time gaps; duplication follows the entire selected range.
    const first = Math.min(...sources.map(clip => clip.inPoint)),
      end = Math.max(...sources.map(clip => clip.outPoint));
    const target = options.duplicate ? Math.ceil(end * fps - 1e-7) / fps : Math.max(0, Math.round(state.currentTime * fps) / fps);
    return {
      mapping,
      create,
      delta: target - first,
      target,
      fps,
      followPaste: !options.duplicate,
      anchorTrackId: mapping.get(anchor)
    };
  }
  function modClipboardInsert(state, sources, plan, expansion) {
    const comp = cY(state.project),
      copies = JSON.parse(JSON.stringify(sources)),
      layerMap = new Map(),
      effectMaps = new Map(),
      pairs = [],
      names = comp.layers.map(clip => clip.name),
      liveIds = new Set(comp.layers.map(clip => clip.id));
    for (let index = 0; index < copies.length; index++) {
      const clip = copies[index],
        original = sources[index],
        oldId = clip.id,
        localIds = new Map();
      delete clip.modClipboardOriginId;
      clip.id = at('layer');
      layerMap.set(oldId, clip.id);
      pairs.push([oldId, clip.id]);
      clip.modTrackId = plan.mapping.get(modTrackOf(original));
      clip.locked = false;
      if (names.includes(clip.name)) clip.name = c$(clip.name, names);
      names.push(clip.name);
      for (const fx of clip.effects) {
        const old = fx.id;
        fx.id = at('fx');
        localIds.set(old, fx.id);
        pairs.push([old, fx.id]);
      }
      const visit = value => {
        if (!value || typeof value !== 'object') return;
        if (Array.isArray(value)) {
          value.forEach(visit);
          return;
        }
        if (Array.isArray(value.keyframes)) for (const key of value.keyframes) {
          const old = key.id;
          key.id = at('kf');
          localIds.set(old, key.id);
        }
        if (Array.isArray(value.modifiers)) for (const modifier of value.modifiers) {
          const old = modifier.id;
          modifier.id = at('amod');
          localIds.set(old, modifier.id);
          pairs.push([old, modifier.id]);
        }
        for (const child of Object.values(value)) visit(child);
      };
      visit(clip);
      if (clip.props.type === 'text' && clip.props.text.styleStates) {
        const styles = clip.props.text.styleStates;
        clip.props.text.styleStates = Object.fromEntries(Object.entries(styles).map(([id, value]) => [localIds.get(id) ?? id, value]));
      }
      effectMaps.set(oldId, localIds);
      dy(clip, plan.delta);
      const durationFrames = Math.max(1, Math.round((original.outPoint - original.inPoint) * plan.fps));
      clip.inPoint = Math.max(0, Math.round(clip.inPoint * plan.fps) / plan.fps);
      clip.outPoint = clip.inPoint + durationFrames / plan.fps;
    }
    const remapLayer = id => layerMap.get(id) ?? (liveIds.has(id) ? id : null);
    for (let index = 0; index < copies.length; index++) {
      const clip = copies[index];
      if (clip.parentId) clip.parentId = remapLayer(clip.parentId);
      if (clip.matteLayerId) clip.matteLayerId = remapLayer(clip.matteLayerId);
      if (clip.parentTrackerId) clip.parentTrackerId = remapLayer(clip.parentTrackerId);
      if (clip.parentTrackerId2) clip.parentTrackerId2 = remapLayer(clip.parentTrackerId2);
      if (['connector', 'convexHull'].includes(clip.props.type)) clip.props.shape.layerIds = clip.props.shape.layerIds.map(remapLayer).filter(Boolean);
      const remapReferences = value => {
        if (!value || typeof value !== 'object') return;
        if (Array.isArray(value)) {
          value.forEach(remapReferences);
          return;
        }
        if (typeof value.layerId === 'string') {
          const original = value.layerId;
          value.layerId = remapLayer(original);
          if (value.layerId && layerMap.has(original) && typeof value.path === 'string') {
            const ids = effectMaps.get(original);
            value.path = value.path.split('.').map(token => ids?.get(token) ?? token).join('.');
            if (value.modifierId) value.modifierId = ids?.get(value.modifierId) ?? value.modifierId;
          }
        }
        for (const child of Object.values(value)) remapReferences(child);
      };
      for (const prop of Object.values(clip.transform)) remapReferences(prop);
      remapReferences(clip.effects);
      remapReferences(clip.props);
      p5(clip, state.project, 1 / plan.fps);
    }
    if (expansion) du(dc(state.project), pairs, expansion);else du(dc(state.project), pairs);
    const tracks = modEnsureTracks(comp);
    tracks.push(...plan.create);
    comp.layers.push(...copies);
    modOverwriteClips(state, comp, copies);
    modEnsureTracks(comp);
    modOrderTrackClips(comp);
    modExtendToClips(state, comp);
    state.selectedLayerIds = copies.map(clip => clip.id);
    state.selectedKeyframes = [];
    state.selectedPropertyRows = [];
    state.selectedEffectIds = [];
    state.modTimelineClipboardTarget = {
      compId: comp.id,
      id: plan.anchorTrackId
    };
    if (plan.followPaste && copies.length) {
      state.currentTime = Math.round(Math.max(...copies.map(clip => clip.outPoint)) * plan.fps) / plan.fps;
      state.isPlaying = false;
    }
    dj(state);
    dD(state);
    return copies;
  }
  function modTrackNumber(name) {
    const match = /^(Track|Video|Audio)\s+([1-9]\d*)$/i.exec(String(name ?? '').trim());
    if (!match) return null;
    return {
      prefix: {
        track: 'Track',
        video: 'Video',
        audio: 'Audio'
      }[match[1].toLowerCase()],
      number: Number(match[2])
    };
  }
  function modNextProjectTrackName(project, prefix) {
    const used = new Set();
    for (const comp of project.compositions) for (const track of comp.timelineTracks ?? []) {
      const parsed = modTrackNumber(track.name);
      if (parsed?.prefix === prefix) used.add(parsed.number);
    }
    let number = 1;
    while (used.has(number)) number++;
    return prefix + ' ' + number;
  }
  function modRefreshTrackNames(project) {
    const entries = [],
      counts = new Map(['Track', 'Video', 'Audio'].map(prefix => [prefix, new Map()]));
    for (const comp of project.compositions) {
      const tracks = modEnsureTracks(comp),
        contents = new Map();
      for (const clip of comp.layers) {
        const id = modTrackOf(clip);
        let content = contents.get(id);
        if (!content) {
          content = {
            first: clip,
            audio: false,
            visual: false,
            video: false
          };
          contents.set(id, content);
        }
        if (clip.props.type === 'audio') content.audio = true;else content.visual = true;
        if (['image', 'video', 'precomp'].includes(clip.props.type)) content.video = true;
      }
      for (const track of tracks) {
        const parsed = modTrackNumber(track.name),
          content = contents.get(track.id);
        if (track.modAutoName === undefined) track.modAutoName = !!parsed || !!content && track.name === content.first.name;
        const prefix = content?.audio && !content.visual ? 'Audio' : content?.video ? 'Video' : 'Track';
        entries.push({
          track,
          parsed,
          prefix
        });
        if (parsed) {
          const pool = counts.get(parsed.prefix);
          pool.set(parsed.number, (pool.get(parsed.number) ?? 0) + 1);
        }
      }
    }
    for (const {
      track,
      parsed,
      prefix
    } of entries) {
      if (!track.modAutoName) continue;
      const previous = parsed && counts.get(parsed.prefix);
      if (parsed?.prefix === prefix && previous.get(parsed.number) === 1) {
        const canonical = prefix + ' ' + parsed.number;
        if (track.name !== canonical) track.name = canonical;
        continue;
      }
      if (parsed) previous.set(parsed.number, Math.max(0, (previous.get(parsed.number) ?? 0) - 1));
      const pool = counts.get(prefix);
      let number = 1;
      while ((pool.get(number) ?? 0) > 0) number++;
      pool.set(number, 1);
      track.name = prefix + ' ' + number;
    }
  }
  // Only exact placement onto the copied block (or one of its descendants) advances.
  // Other overlaps continue to use the editor's existing overwrite operation.

  function modTrackOf(layer) {
    return layer.modTrackId ?? layer.id;
  }
  function modEnsureTracks(comp) {
    const previous = comp.timelineTracks ?? [],
      known = new Map(previous.map(track => [track.id, track])),
      ordered = [],
      seen = new Set();
    for (const clip of comp.layers) {
      const id = modTrackOf(clip);
      clip.modTrackId = id;
      if (seen.has(id)) continue;
      seen.add(id);
      ordered.push(known.get(id) ?? {
        id,
        name: clip.name,
        modAutoName: true
      });
    }
    for (let index = 0; index < previous.length; index++) if (!seen.has(previous[index].id)) ordered.splice(Math.min(index, ordered.length), 0, previous[index]);
    if (previous.length !== ordered.length || previous.some((track, index) => track !== ordered[index]) || !comp.timelineTracks) comp.timelineTracks = ordered;
    return comp.timelineTracks;
  }
  function modOrderTrackClips(comp) {
    const index = new Map(comp.timelineTracks.map((track, i) => [track.id, i]));
    comp.layers.sort((a, b) => (index.get(modTrackOf(a)) ?? 1e9) - (index.get(modTrackOf(b)) ?? 1e9));
  }
  function modCloneClip(state, clip) {
    const clone = JSON.parse(JSON.stringify(clip));
    clone.id = at('layer');
    for (const effect of clone.effects) effect.id = at('fx');
    du(dc(state.project), dd(clip, clone));
    return clone;
  }
  function modSetClipStart(clip, time) {
    const delta = time - clip.inPoint;
    clip.inPoint = time;
    if (['video', 'audio', 'precomp'].includes(clip.props.type)) p1(clip, Math.max(0, p0(clip) + delta));
  }
  function modOverwriteClips(state, comp, dominants) {
    const selected = new Set(dominants.map(clip => clip.id)),
      removed = new Set();
    for (const dominant of dominants) {
      const start = dominant.inPoint,
        end = dominant.outPoint;
      for (const victim of [...comp.layers]) {
        if (selected.has(victim.id) || removed.has(victim.id) || modTrackOf(victim) !== modTrackOf(dominant) || victim.outPoint <= start + 1e-7 || victim.inPoint >= end - 1e-7) continue;
        const hasLeft = victim.inPoint < start - 1e-7,
          hasRight = victim.outPoint > end + 1e-7;
        if (hasLeft && hasRight) {
          const tail = modCloneClip(state, victim);
          modSetClipStart(tail, end);
          victim.outPoint = start;
          comp.layers.splice(comp.layers.indexOf(victim) + 1, 0, tail);
        } else if (hasLeft) victim.outPoint = start;else if (hasRight) modSetClipStart(victim, end);else removed.add(victim.id);
      }
    }
    if (removed.size) {
      for (const clip of comp.layers) if (!removed.has(clip.id) && clip.parentId && removed.has(clip.parentId)) dr(comp, clip, state.currentTime);
      comp.layers = comp.layers.filter(clip => !removed.has(clip.id));
      for (const clip of comp.layers) {
        if (clip.matteLayerId && removed.has(clip.matteLayerId)) clip.matteLayerId = null;
        if (['connector', 'convexHull'].includes(clip.props.type)) clip.props.shape.layerIds = clip.props.shape.layerIds.filter(id => !removed.has(id));
      }
      state.selectedLayerIds = state.selectedLayerIds.filter(id => !removed.has(id));
      state.selectedKeyframes = state.selectedKeyframes.filter(ref => !removed.has(ref.layerId));
    }
  }
  // Read-only plan shared by drag preview and the single commit on release.
  function modPlanTimelineTrim(state, requests, edge) {
    if (edge !== 'in' && edge !== 'out') return [];
    const comp = cY(state.project),
      plans = [];
    for (const request of requests) {
      const layer = cK(comp, request.id);
      if (!layer || tc(layer, comp) || !Number.isFinite(request.target)) continue;
      const source = p2(layer, state.project);
      let target = modTrimLimit(comp, layer, edge, request.target);
      if (source) target = edge === 'in' ? Math.max(target, source.start) : Math.min(target, source.end);
      if (edge === 'in' && target > layer.outPoint - 1 / comp.fps + 1e-7 || edge === 'out' && target < layer.inPoint + 1 / comp.fps - 1e-7) continue;
      plans.push({
        id: layer.id,
        target,
        inPoint: edge === 'in' ? target : layer.inPoint,
        outPoint: edge === 'out' ? target : layer.outPoint
      });
    }
    return plans;
  }
  function modTrimLimit(comp, layer, edge, target) {
    let lower = edge === 'in' ? 0 : layer.inPoint + 1 / comp.fps;
    let upper = edge === 'in' ? layer.outPoint - 1 / comp.fps : Infinity;
    for (const other of comp.layers) {
      if (other.id === layer.id || modTrackOf(other) !== modTrackOf(layer)) continue;
      if (edge === 'in' && other.outPoint <= layer.inPoint + 1e-7) lower = Math.max(lower, other.outPoint);
      if (edge === 'out' && other.inPoint >= layer.outPoint - 1e-7) upper = Math.min(upper, other.inPoint);
    }
    return Math.max(lower, Math.min(upper, target));
  }
  function dD(e) {
    modRefreshTrackNames(e.project);
    for (const comp of e.project.compositions) {
      for (const track of comp.timelineTracks ?? []) delete track.kind;
      const locked = new Set((comp.timelineTracks ?? []).filter(track => track.locked).map(track => track.id));
      if (locked.size) for (const clip of comp.layers) if (locked.has(clip.modTrackId ?? clip.id)) clip.locked = true;
    }
    for (const comp of e.project.compositions) for (const layer of comp.layers) if (layer.inPoint < 0) dy(layer, -layer.inPoint);
    modRefreshPropertyCursors(e);
    e.docVersion++;
  }
  function dj(e) {
    let t = new Set(e.project.compositions.map(e => e.id));
    e.openCompIds = e.openCompIds.filter(e => t.has(e)), t.has(e.project.activeCompId) || (e.project.activeCompId = e.project.compositions[0]?.id ?? e.project.activeCompId), e.openCompIds.includes(e.project.activeCompId) || e.openCompIds.push(e.project.activeCompId), e.selectedLayerIds = e.selectedLayerIds.filter(t => cY(e.project).layers.some(e => e.id === t));
    let r = cY(e.project);
    e.selectedKeyframes = e.selectedKeyframes.filter(e => {
      let t = cK(r, e.layerId),
        a = t ? c5(t, e.path) : void 0;
      return !!a?.keyframes.some(t => t.id === e.kfId);
    });
  }
  function dX(e) {
    let t = cY(e.project),
      r = new Set();
    for (let e of t.layers) tc(e, t) && r.add(e.id);
    if (0 === r.size) return;
    let a = e => r.has(e);
    e.selectedLayerIds.some(a) && (e.selectedLayerIds = e.selectedLayerIds.filter(e => !a(e))), e.selectedKeyframes.some(e => a(e.layerId)) && (e.selectedKeyframes = e.selectedKeyframes.filter(e => !a(e.layerId))), e.selectedPropertyRows.some(e => a(e.layerId)) && (e.selectedPropertyRows = e.selectedPropertyRows.filter(e => !a(e.layerId)));
    let i = new Set();
    for (let e of t.layers) if (r.has(e.id)) for (let t of e.effects) i.add(t.id);
    0 === e.selectedLayerIds.length ? e.selectedEffectIds.length > 0 && (e.selectedEffectIds = []) : e.selectedEffectIds.some(e => i.has(e)) && (e.selectedEffectIds = e.selectedEffectIds.filter(e => !i.has(e))), e.penTarget && a(e.penTarget.layerId) && (null !== e.maskEditPrevTool && (e.activeTool = e.maskEditPrevTool, e.maskEditPrevTool = null), e.penTarget = null, e.penDrawing = !1), e.colorEditor?.layerId && a(e.colorEditor.layerId) && (e.colorEditor = null), e.renameRequestLayerId && a(e.renameRequestLayerId) && (e.renameRequestLayerId = null), e.batchRename?.kind === "layer" && e.batchRename.ids.some(a) && (e.batchRename = null);
  }
  let dW = new Set(["transform.scale", "props.shape.size"]);
  function dY(e) {
    return dW.has(e);
  }
  function dH(e, t = "transform.scale") {
    return "transform.scale" === t ? e : `${e}:${t}`;
  }
  function dq(e, t, r) {
    return dY(r) && !e.scaleUnlinkedIds.includes(dH(t, r));
  }
  function dG(e) {
    return "anchor" === e.activeTool ? e.anchorSnapTargets : "pen" === e.activeTool ? e.penSnapTargets : e.snapTargets;
  }
  let d$ = ad(),
    dJ = s()((a = (e, t) => ({
      project: d$,
      docVersion: 0,
      modPropertyCursors: {},
      modPropertyHistoryHead: 0,
      currentTime: 0,
      isPlaying: !1,
      selectedLayerIds: [],
      selectedKeyframes: [],
      selectedPropertyRows: [],
      expandedLayerIds: [],
      openCompIds: [d$.activeCompId],
      compTimes: {},
      activeTool: "select",
      setActiveTool: t => e(e => {
        e.activeTool = t;
        let r = x;
        ("points" === r && "pen" !== t || "puppet" === r && "puppet" !== t) && _("layers"), e.maskEditPrevTool = null, "pen" !== t && (e.penTarget = null, e.penDrawing = !1), "puppet" === t && e.selectedLayerIds.length > 1 && (e.selectedLayerIds = [e.selectedLayerIds[e.selectedLayerIds.length - 1]]), "text" !== t && (e.textEditLayerId = null, e.textEditSelection = null);
      }),
      shapeToolKind: "rectangle",
      setShapeToolKind: t => e(e => void (e.shapeToolKind = t)),
      shapeToolPoints: {
        polygon: 5,
        star: 5
      },
      setShapeToolPoints: (t, r) => e(e => void (e.shapeToolPoints[t] = Math.max(3, Math.round(r)))),
      textEditLayerId: null,
      textEditSelection: null,
      enterTextEdit: (t, r) => e(e => {
        e.textEditLayerId = t, e.selectedLayerIds = [t];
        let a = cK(cY(e.project), t),
          i = a?.props.type === "text" ? tJ(a.props.text.content, e.currentTime).length : 0;
        e.textEditSelection = r ? {
          start: Math.max(0, Math.min(i, r.start)),
          end: Math.max(0, Math.min(i, r.end))
        } : {
          start: 0,
          end: i
        };
      }),
      exitTextEdit: () => e(e => {
        e.textEditLayerId = null, e.textEditSelection = null;
      }),
      setTextEditSelection: t => e(e => void (e.textEditSelection = t)),
      toggleTextStyle: (r, a, i) => {
        if (dF(t().project), !db) {
          let e = cK(cY(t().project), r);
          if (e?.props.type === "text") {
            let r = e.props.text,
              n = i ? i.start : 0,
              o = i ? i.end : tJ(r.content, t().currentTime).length;
            if (o > n) {
              let e = !ua(r.styleRuns, n, o, a);
              uk({
                [a]: !!e || null
              });
            }
          }
        }
        e(e => {
          let t = cK(cY(e.project), r);
          if (!t || "text" !== t.props.type) return;
          let n = t.props.text,
            o = i ? i.start : 0,
            l = i ? i.end : tJ(n.content, e.currentTime).length;
          l <= o || (av(n, e.currentTime, () => {
            n.styleRuns = up(n.styleRuns, o, l, a);
          }), dD(e));
        });
      },
      setTextRangeStyle: (r, a, i) => {
        if (dF(t().project), !db) {
          let e = cK(cY(t().project), r);
          if (e?.props.type === "text") {
            let r = e.props.text,
              o = i ? i.start : 0,
              l = i ? i.end : tJ(r.content, t().currentTime).length;
            if (l > o) {
              var n;
              n = ub(a, r.styleRuns, o, l, 15), "text" === uh(e) && (um(n.fill) && uy("text", "fill", n.fill), um(n.strokeColor) && uy("text", "stroke", n.strokeColor), "number" == typeof n.strokeWidth && ux("text", n.strokeWidth), void 0 !== n.fillPaint && ug("text", "fill", n.fillPaint ?? void 0), void 0 !== n.strokePaint && ug("text", "stroke", n.strokePaint ?? void 0)), uk(a);
            }
          }
        }
        e(e => {
          let t = cK(cY(e.project), r);
          if (!t || "text" !== t.props.type) return;
          let n = t.props.text,
            o = i ? i.start : 0,
            l = i ? i.end : tJ(n.content, e.currentTime).length;
          l <= o || (av(n, e.currentTime, () => {
            n.styleRuns = us(n.styleRuns, o, l, ub(a, n.styleRuns, o, l, 15));
          }), dD(e));
        });
      },
      rememberTextStyleChoice: e => {
        db || uk(e);
      },
      previewTextStyle: (t, r) => {
        if (dT && e(dU), e(e => {
          let r = cY(e.project),
            a = new Map();
          for (let e of t) {
            let t = cK(r, e);
            t?.props.type === "text" && a.set(e, JSON.stringify(t.props.text));
          }
          dT = a.size > 0 ? a : null;
        }), dT) {
          db = !0;
          try {
            r();
          } finally {
            db = !1;
          }
        }
      },
      endTextStylePreview: () => {
        dT && e(dU);
      },
      previewLayerStyle: (t, r) => {
        if (dL && e(dz), e(e => {
          let r = cY(e.project),
            a = new Map();
          for (let e of t) {
            let t = cK(r, e);
            t && a.set(e, JSON.stringify({
              blendMode: t.blendMode,
              effects: t.effects
            }));
          }
          dL = a.size > 0 ? a : null;
        }), dL) {
          db = !0;
          try {
            r();
          } finally {
            db = !1;
          }
        }
      },
      endLayerStylePreview: () => {
        dL && e(dz);
      },
      beginCompSettingsPreview: r => {
        dE && e(dB);
        let a = t(),
          i = cH(a.project, r);
        return !!i && (dE = {
          compId: r,
          comp: JSON.stringify(i),
          currentTime: a.currentTime
        }, !0);
      },
      previewCompSettings: t => {
        let r = dE;
        if (r) {
          db = !0;
          try {
            e(e => {
              dN(e);
              let a = cH(e.project, r.compId);
              a && (t(a), d_(e, r.compId), dD(e));
            });
          } finally {
            db = !1;
          }
        }
      },
      revertCompSettingsPreview: () => {
        if (dE) {
          db = !0;
          try {
            e(dB);
          } finally {
            db = !1;
          }
        }
      },
      setLayerPaint: (r, a, i) => {
        dF(t().project), function (e, t, r, a) {
          if (!uh(e) || !e) return;
          let {
            family: i,
            slot: n
          } = function (e) {
            switch (e) {
              case "fill":
                return {
                  family: "shape",
                  slot: "fill"
                };
              case "stroke":
                return {
                  family: "shape",
                  slot: "stroke"
                };
              case "color":
                return {
                  family: "solid",
                  slot: "fill"
                };
              case "textFill":
                return {
                  family: "text",
                  slot: "fill"
                };
              case "textStroke":
                return {
                  family: "text",
                  slot: "stroke"
                };
            }
          }(t);
          ug(i, n, r), "stroke" === n && r?.type !== "none" && 0 === uv(e, a) && ux(i, 15);
        }(cK(cY(t().project), r), a, i, t().currentTime), e(e => {
          let t = cK(cY(e.project), r);
          if (!t) return;
          let n = ("textFill" === a || "textStroke" === a) && "text" === t.props.type;
          n && "text" === t.props.type && ag(t.props.text, e.currentTime);
          let o = eQ(t);
          if ("fill" === a && o) o.fillPaint = i;else if ("stroke" === a && o) o.strokePaint = i;else if ("color" === a && "solid" === t.props.type) t.props.solid.colorPaint = i;else if ("textFill" === a && "text" === t.props.type) t.props.text.fillPaint = i;else {
            if ("textStroke" !== a || "text" !== t.props.type) return;
            t.props.text.strokePaint = i;
          }
          if (i?.type !== "none") {
            if ("stroke" === a && o && 0 === tJ(o.strokeWidth, e.currentTime)) o.strokeWidth.value = 15;else if ("textStroke" === a && "text" === t.props.type) {
              let r = tJ(t.props.text.content, e.currentTime).length;
              (ui(t.props.text.styleRuns, 0, r, "strokeWidth") ?? 0) === 0 && (t.props.text.styleRuns = us(t.props.text.styleRuns, 0, r, {
                strokeWidth: 15
              }));
            }
          }
          n && "text" === t.props.type && ax(t.props.text, e.currentTime), dD(e);
        });
      },
      colorEditor: null,
      openColorEditor: (t, r, a, i) => e(e => void (e.colorEditor = {
        layerId: t,
        prop: r,
        solidOnly: a,
        autoDismiss: i
      })),
      openEffectColorEditor: (t, r, a, i, n) => e(e => void (e.colorEditor = {
        layerId: t,
        effectPath: r,
        label: a,
        stopIndex: i,
        paintFx: n
      })),
      openBrushColorEditor: (t, r) => e(e => void (e.colorEditor = {
        brush: t,
        autoDismiss: r
      })),
      closeColorEditor: () => e(e => void (e.colorEditor = null)),
      paintTarget: "fill",
      setPaintTarget: t => e(e => void (e.paintTarget = t)),
      currentColor: {
        r: .55,
        g: .36,
        b: 1,
        a: 1
      },
      setCurrentColor: t => e(e => void (e.currentColor = {
        ...t
      })),
      currentStroke: {
        r: 1,
        g: 1,
        b: 1,
        a: 1
      },
      setCurrentStroke: t => e(e => void (e.currentStroke = {
        ...t
      })),
      armedNone: {
        fill: !1,
        stroke: !1
      },
      setArmedNone: (t, r) => e(e => void (e.armedNone[t] = r)),
      addSwatch: r => {
        let a = e => [e.r, e.g, e.b, e.a].map(e => Math.round(255 * Math.max(0, Math.min(1, e)))).join(","),
          i = a(r);
        (t().project.swatches ?? []).some(e => a(e) === i) || (dF(t().project), e(e => {
          (e.project.swatches ??= []).unshift({
            ...r
          }), dD(e);
        }));
      },
      removeSwatch: r => {
        r < 0 || r >= (t().project.swatches?.length ?? 0) || (dF(t().project), e(e => {
          e.project.swatches?.splice(r, 1), dD(e);
        }));
      },
      showRulers: !1,
      toggleRulers: () => e(e => void (e.showRulers = !e.showRulers)),
      showMotionPaths: !0,
      toggleMotionPaths: () => e(e => void (e.showMotionPaths = !e.showMotionPaths)),
      showBoxControls: !0,
      toggleBoxControls: () => e(e => void (e.showBoxControls = !e.showBoxControls)),
      idleCaching: !0,
      toggleIdleCaching: () => e(e => void (e.idleCaching = !e.idleCaching)),
      previewResolution: 1,
      setPreviewResolution: t => e(e => void (e.previewResolution = t)),
      directCanvasSelection: !0,
      toggleDirectCanvasSelection: () => e(e => void (e.directCanvasSelection = !e.directCanvasSelection)),
      snappingEnabled: !1,
      toggleSnapping: () => e(e => void (e.snappingEnabled = !e.snappingEnabled)),
      puppetShowMesh: !0,
      togglePuppetShowMesh: () => e(e => void (e.puppetShowMesh = !e.puppetShowMesh)),
      snapSources: {
        boundingBoxes: !0,
        paths: !1,
        anchorPoints: !0
      },
      setSnapSource: (t, r) => e(e => void (e.snapSources[t] = r)),
      snapTargets: {
        compCenter: !0,
        compBounds: !0,
        guides: !0,
        layerBounds: !1,
        paths: !1
      },
      anchorSnapTargets: {
        compCenter: !1,
        compBounds: !1,
        guides: !0,
        layerBounds: !0,
        paths: !0
      },
      penSnapTargets: {
        compCenter: !1,
        compBounds: !1,
        guides: !0,
        layerBounds: !0,
        paths: !0
      },
      setSnapTarget: (t, r) => e(e => void (dG(e)[t] = r)),
      anchorKfMode: "insert",
      setAnchorKfMode: t => e(e => void (e.anchorKfMode = t)),
      setPreviewVolume: t => e(e => {
        let r = Math.max(0, Math.min(1, Number.isFinite(t) ? t : 1)),
          a = e.project.uiState ??= {};
        (a.previewVolume ?? 1) !== r && (a.previewVolume = r, dD(e));
      }),
      guidesLocked: !1,
      toggleGuidesLocked: () => e(e => void (e.guidesLocked = !e.guidesLocked)),
      compOverlay: "none",
      setCompOverlay: t => e(e => {
        if (e.compOverlay = t, "golden-spiral" === t) {
          let t = cY(e.project);
          t.width > t.height && e.compOverlayVariant >= 4 ? e.compOverlayVariant -= 4 : t.height > t.width && e.compOverlayVariant < 4 && (e.compOverlayVariant += 4);
        }
      }),
      compOverlayVariant: 0,
      cycleCompOverlayVariant: () => e(e => {
        let t = cY(e.project),
          r = e.compOverlayVariant;
        t.width > t.height ? e.compOverlayVariant = r >= 4 ? 0 : (r + 1) % 4 : t.height > t.width ? e.compOverlayVariant = r < 4 ? 4 : 4 + (r - 4 + 1) % 4 : e.compOverlayVariant = (r + 1) % 8;
      }),
      compCrop: null,
      setCompCrop: t => e(e => void (e.compCrop = t)),
      guides: {},
      addGuide: (t, r, a) => {
        let i = crypto.randomUUID();
        return e(e => {
          (e.guides[t] ??= []).push({
            id: i,
            axis: r,
            pos: a
          });
        }), i;
      },
      moveGuide: (t, r, a) => e(e => {
        let i = e.guides[t]?.find(e => e.id === r);
        i && (i.pos = a);
      }),
      removeGuide: (t, r) => e(e => {
        let a = e.guides[t];
        a && (e.guides[t] = a.filter(e => e.id !== r));
      }),
      clearGuides: t => e(e => {
        delete e.guides[t], e.compOverlay = "none";
      }),
      penTarget: null,
      penDrawing: !1,
      setPenTarget: t => e(e => void (e.penTarget = t)),
      setPenDrawing: t => e(e => void (e.penDrawing = t)),
      maskEditPrevTool: null,
      enterMaskEditMode: (t, r) => e(e => {
        null === e.maskEditPrevTool && (e.maskEditPrevTool = e.activeTool), e.activeTool = "pen", e.penTarget = {
          layerId: t,
          path: r
        }, e.penDrawing = !1;
        let a = r.startsWith("effects.") ? r.split(".")[1] : null;
        a && (e.selectedEffectIds = [a]);
      }),
      exitMaskEditMode: () => e(e => {
        null !== e.maskEditPrevTool && (e.activeTool = e.maskEditPrevTool, e.maskEditPrevTool = null, e.penTarget = null, e.penDrawing = !1);
      }),
      addMaskEffect: r => {
        dF(t().project);
        let a = {
          v: ""
        };
        return e(e => {
          let t = cK(cY(e.project), r);
          if (!t || "audio" === t.type || t.isNull) return;
          let i = ao();
          a.v = i.id, t.effects.push(i), e.selectedEffectIds = [i.id], dD(e);
        }), a.v;
      },
      addAnimatedMaskEffect: (r, a, i) => {
        let n = t().project.compositions.find(e => e.id === r),
          o = n && cK(n, a);
        if (!n || !o || o.isNull || tc(o, n) || "video" !== o.props.type && "precomp" !== o.props.type || 0 === i.length || i.some((e, t) => !Number.isFinite(e.time) || e.time < 0 || e.time >= n.duration || t > 0 && e.time <= i[t - 1].time)) return "";
        let l = ao();
        return l.params.path = {
          value: i[0].value,
          keyframes: i.map(e => ({
            id: e.id,
            time: e.time,
            value: e.value,
            easing: "hold"
          }))
        }, l.params.emptyIsTransparent = ar(1), dF(t().project), e(e => {
          let t = e.project.compositions.find(e => e.id === r)?.layers.find(e => e.id === a);
          t && (t.effects.push(l), e.project.activeCompId === r && (e.selectedEffectIds = [l.id]), dD(e));
        }), l.id;
      },
      addMaskAndDraw: r => {
        let a = cY(t().project),
          i = cK(a, r);
        if (!i || tc(i, a) || "audio" === i.type) return;
        let n = dw(() => t().addMaskEffect(r));
        n && e(e => {
          e.selectedLayerIds = [r], null === e.maskEditPrevTool && (e.maskEditPrevTool = e.activeTool), e.activeTool = "pen", e.penTarget = {
            layerId: r,
            path: `effects.${n}.path`
          }, e.penDrawing = !0;
        });
      },
      autoCenterShapeAnchor: t => {
        e(e => {
          let r = cK(cY(e.project), t);
          if (!r || r.anchorManual || "shape" !== r.props.type || "path" !== r.props.shape.kind) return;
          let a = r.props.shape.path;
          if (!a) return;
          let i = r.transform.anchor,
            n = r.transform.position;
          if (i.keyframes.length > 0) return;
          let o = a.value;
          if (!o || !Array.isArray(o.vertices) || 0 === o.vertices.length) return;
          let l = 1 / 0,
            s = 1 / 0,
            p = -1 / 0,
            u = -1 / 0;
          for (let e of tw(o)) for (let t of e.vertices) for (let e of [t.p, {
            x: t.p.x + t.in.x,
            y: t.p.y + t.in.y
          }, {
            x: t.p.x + t.out.x,
            y: t.p.y + t.out.y
          }]) e.x < l && (l = e.x), e.x > p && (p = e.x), e.y < s && (s = e.y), e.y > u && (u = e.y);
          let c = {
              x: (l + p) / 2,
              y: (s + u) / 2
            },
            d = {
              x: c.x - i.value.x,
              y: c.y - i.value.y
            };
          if (1e-6 > Math.abs(d.x) && 1e-6 > Math.abs(d.y)) return;
          let f = r.transform.rotation.value * Math.PI / 180,
            m = r.transform.scale.value,
            h = Math.cos(f),
            y = Math.sin(f),
            g = {
              x: d.x * (m.x / 100) * h - d.y * (m.y / 100) * y,
              y: d.x * (m.x / 100) * y + d.y * (m.y / 100) * h
            };
          for (let e of (i.value = c, n.value = {
            x: n.value.x + g.x,
            y: n.value.y + g.y
          }, n.keyframes)) e.value = {
            x: e.value.x + g.x,
            y: e.value.y + g.y
          };
          dD(e);
        });
      },
      parentPickLayerId: null,
      parentPickKind: "parent",
      startParentPick: (t, r = "parent") => e(e => {
        e.parentPickLayerId = t, e.parentPickKind = r, e.audioPickTarget = null, e.propPickTarget = null, e.connectorPick = null;
      }),
      cancelParentPick: () => e(e => void (e.parentPickLayerId = null)),
      connectorPick: null,
      startConnectorPick: (t, r, a) => e(e => {
        e.connectorPick = {
          layerId: t,
          slot: r,
          ...(a ? {
            effectId: a
          } : {})
        }, e.parentPickLayerId = null, e.audioPickTarget = null, e.propPickTarget = null;
      }),
      cancelConnectorPick: () => e(e => void (e.connectorPick = null)),
      renameRequestLayerId: null,
      requestRename: t => e(e => void (e.renameRequestLayerId = t)),
      clearRenameRequest: () => e(e => void (e.renameRequestLayerId = null)),
      renameRequestEffectId: null,
      requestEffectRename: t => e(e => void (e.renameRequestEffectId = t)),
      clearEffectRenameRequest: () => e(e => void (e.renameRequestEffectId = null)),
      batchRename: null,
      startRename: (e, r, a) => {
        let i = t(),
          n = cY(i.project),
          o = "layer" === e ? i.selectedLayerIds : i.selectedEffectIds,
          l = "layer" === e ? n.layers : n.layers.flatMap(e => e.effects),
          s = o.includes(r) ? l.filter(e => o.includes(e.id) && !e.locked) : [];
        if (s.length < 2) return void ("layer" === e ? i.requestRename(r) : i.requestEffectRename(r));
        let p = (a ?? l.find(e => e.id === r)?.name ?? "").replace(/\s+\d+$/, "");
        i.beginBatchRename(e, [r, ...s.map(e => e.id).filter(e => e !== r)], p);
      },
      beginBatchRename: (t, r, a) => e(e => void (e.batchRename = r.length > 0 ? {
        kind: t,
        ids: r,
        draft: a
      } : null)),
      setBatchRenameDraft: t => e(e => {
        e.batchRename && (e.batchRename.draft = t);
      }),
      cancelBatchRename: () => e(e => void (e.batchRename = null)),
      commitBatchRename: () => {
        let r = t().batchRename;
        if (!r) return;
        let a = r.draft.trim();
        a ? (dF(t().project), e(e => {
          let t = cY(e.project),
            i = r.ids,
            n = "layer" === r.kind ? t.layers.filter(e => i.includes(e.id) && !tc(e, t)) : t.layers.flatMap(e => e.effects.filter(e => i.includes(e.id) && !e.locked));
          if ("layer" === r.kind && modEnsureTracks(t), n.forEach((e, t) => {
            e.name = pL(a, t, n.length);
          }), "effect" === r.kind && e.selectedLayerIds.length > 1) {
            let r = t.layers.find(e => e.effects.some(e => i.includes(e.id)));
            if (r && e.selectedLayerIds.includes(r.id)) {
              let a = r.effects.filter(e => i.includes(e.id) && !e.locked);
              for (let i of e.selectedLayerIds) {
                if (i === r.id) continue;
                let e = cK(t, i);
                if (!(!e || tc(e, t))) for (let t of a) {
                  let a = r.effects.filter(e => e.effectId === t.effectId).findIndex(e => e.id === t.id),
                    i = e.effects.filter(e => e.effectId === t.effectId)[a];
                  i && !i.locked && (i.name = t.name);
                }
              }
            }
          }
          n.length > 0 && dD(e), e.batchRename = null;
        })) : e(e => void (e.batchRename = null));
      },
      lockBlinkRequest: null,
      requestLockBlink: t => e(e => void (e.lockBlinkRequest = {
        layerId: t,
        nonce: (e.lockBlinkRequest?.nonce ?? 0) + 1
      })),
      workAreas: {},
      setWorkAreaStart: (r, a) => {
        dF(t().project), e(e => {
          let t = e.project.compositions.find(e => e.id === r);
          if (!t) return;
          let i = e.workAreas[r] ?? {
              start: 0,
              end: t.duration
            },
            n = Math.min(1 / t.fps, t.duration),
            o = Math.max(0, Math.min(a, t.duration - n)),
            l = Math.min(t.duration, Math.max(o + n, i.end));
          e.workAreas[r] = {
            start: o,
            end: l
          }, dI(e);
        });
      },
      setWorkAreaEnd: (r, a) => {
        dF(t().project), e(e => {
          let t = e.project.compositions.find(e => e.id === r);
          if (!t) return;
          let i = e.workAreas[r] ?? {
              start: 0,
              end: t.duration
            },
            n = Math.min(1 / t.fps, t.duration),
            o = Math.max(n, Math.min(a, t.duration)),
            l = Math.max(0, Math.min(i.start, o - n));
          e.workAreas[r] = {
            start: l,
            end: o
          }, dI(e);
        });
      },
      setWorkArea: (r, a) => {
        dF(t().project), e(e => {
          let t = e.project.compositions.find(e => e.id === r);
          if (!t || !a) {
            e.workAreas[r] = a, dI(e);
            return;
          }
          let i = Math.min(1 / t.fps, t.duration),
            n = Math.max(0, Math.min(a.start, t.duration - i)),
            o = Math.max(n + i, Math.min(a.end, t.duration));
          e.workAreas[r] = {
            start: n,
            end: o
          }, dI(e);
        });
      },
      trimCompToWorkArea: r => {
        let a = t().project,
          i = a.compositions.find(e => e.id === r),
          n = t().workAreas[r];
        if (!i || !n) return;
        let o = e => Math.round(e * i.fps) / i.fps,
          l = 1 / i.fps,
          s = Math.max(0, o(n.start)),
          p = Math.max(l, o(Math.min(n.end, i.duration)) - s);
        dF(a), e(e => {
          let t = e.project.compositions.find(e => e.id === r);
          if (!t) return;
          if (0 !== s) {
            for (let e of t.layers) dy(e, -s);
            for (let t of e.project.compositions) for (let e of t.layers) "precomp" === e.props.type && e.props.precomp.compId === r && (e.props.precomp.timeOffset += s);
          }
          t.duration = p;
          let a = 1 / t.fps;
          for (let r of t.layers) {
            if (tc(r, t) || r.outPoint <= 0 || r.inPoint >= p) continue;
            let i = p2(r, e.project);
            if (r.inPoint < 0) {
              let e = Math.min(0, r.outPoint - a);
              i && (e = Math.max(e, i.start));
              let t = e - r.inPoint;
              0 !== t && (r.inPoint = e, i && p1(r, Math.max(0, p0(r) + t)));
            }
            if (r.outPoint > p) {
              let e = Math.max(p, r.inPoint + a);
              i && (e = Math.min(e, i.end)), e !== r.outPoint && (r.outPoint = e);
            }
          }
          p3(e.project), e.workAreas[r] = void 0, r === e.project.activeCompId && (e.currentTime = Math.max(0, Math.min(e.currentTime - s, p)));
          let i = e.compTimes[r];
          "number" == typeof i && (e.compTimes[r] = Math.max(0, Math.min(i - s, p))), d_(e, r), dI(e), dD(e);
        });
      },
      setProject: t => {
        modClearPropertyHistory();
        e(e => {
          e.modPropertyCursors = {}, e.modPropertyHistoryHead = 0, e.modTimelineViewport = null, e.modTimelinePlayback = null, e.modTimelineNavigation = null, e.project = t, e.previewResolution = Math.min(e.previewResolution, .25), e.selectedLayerIds = [], e.selectedKeyframes = [], e.currentTime = 0, e.openCompIds = [t.activeCompId], e.compTimes = {};
          let r = {};
          for (let [e, a] of Object.entries(t.uiState?.workAreas ?? {})) {
            let i = t.compositions.find(t => t.id === e);
            if (!i || !a) continue;
            let n = Math.min(1 / i.fps, i.duration),
              o = Math.max(0, Math.min(a.start, i.duration - n)),
              l = Math.max(o + n, Math.min(a.end, i.duration));
            r[e] = {
              start: o,
              end: l
            };
          }
          e.workAreas = r, dD(e);
        });
      },
      setPanelExpansion: (t, r) => e(e => {
        let a = (e.project.uiState ??= {}).panelExpansion ??= {};
        a[t] !== r && (a[t] = r, dD(e));
      }),
      newProject: () => {
        modClearPropertyHistory();
        ud.shape = {}, ud.text = {}, ud.solid = {}, uA.base = {}, uA.chars = {}, e(e => {
          dF(t().project), e.modTimelineViewport = null, e.modTimelinePlayback = null, e.modTimelineNavigation = null, e.project = ad(), e.modPropertyCursors = {}, e.modPropertyHistoryHead = 0, e.selectedLayerIds = [], e.selectedKeyframes = [], e.currentTime = 0, e.openCompIds = [e.project.activeCompId], e.workAreas = {}, e.compTimes = {}, e.previewResolution = 1, dD(e);
        });
      },
      focusTimelineTrack: id => {
        const state = t(),
          comp = cY(state.project);
        if (!modClipboardTracks(comp).some(track => track.id === id)) return;
        if (state.modTimelineClipboardTarget?.compId === comp.id && state.modTimelineClipboardTarget.id === id) return;
        e(draft => {
          draft.modTimelineClipboardTarget = {
            compId: comp.id,
            id
          };
        });
      },
      addTimelineTrack: () => {
        dF(t().project);
        const result = {
          id: null
        };
        e(state => {
          const comp = cY(state.project),
            tracks = modEnsureTracks(comp),
            name = modNextProjectTrackName(state.project, 'Track');
          result.id = at('track');
          tracks.push({
            id: result.id,
            name,
            modAutoName: true,
            locked: false
          });
          state.modTimelineClipboardTarget = {
            compId: comp.id,
            id: result.id
          };
          dD(state);
        });
        return result.id;
      },
      setTimelineTrackLocked: (ids, locked) => {
        const selected = new Set(Array.isArray(ids) ? ids : [ids]);
        dF(t().project);
        e(state => {
          const comp = cY(state.project),
            tracks = modEnsureTracks(comp);
          for (const track of tracks) if (selected.has(track.id)) track.locked = !!locked;
          for (const clip of comp.layers) if (selected.has(modTrackOf(clip))) clip.locked = !!locked;
          dX(state);
          dD(state);
        });
      },
      removeEmptyTimelineTrack: id => {
        const comp = cY(t().project);
        if (comp.layers.some(clip => modTrackOf(clip) === id)) return;
        dF(t().project);
        e(state => {
          const comp = cY(state.project);
          comp.timelineTracks = (comp.timelineTracks ?? []).filter(track => track.id !== id);
          dD(state);
        });
      },
      addLayer: (r, a = {}) => {
        dF(t().project);
        let i = {
          v: ""
        };
        return e(e => {
          let t = cY(e.project),
            n = (a.targetIds ?? e.selectedLayerIds).filter(e => t.layers.some(t => t.id === e)),
            o = ts(t.layers),
            l = "shape" === r || "connector" === r || "convexHull" === r ? "shape" : "text" === r ? "text" : "solid" === r ? "solid" : null,
            s = l ? uf(ud[l]) : null,
            p = "text" === r ? {
              base: uw(uA.base),
              chars: uw(uA.chars)
            } : null,
            u = ap(r, t, {
              ...a,
              defaultFill: s?.fillColor,
              defaultStroke: s?.strokeColor,
              defaultStrokeWidth: s?.strokeWidth,
              defaultFillPaint: s?.fillPaint,
              defaultStrokePaint: s?.strokePaint,
              defaultTextStyle: p?.base
            });
          "text" === l && uL(u.id, {
            ...(p?.chars ?? {}),
            ...(p?.base.fontFamily ? {
              fontFamily: p.base.fontFamily
            } : {}),
            ...(p?.base.fontWeight !== void 0 ? {
              fontWeight: p.base.fontWeight
            } : {}),
            ...(p?.base.italic !== void 0 ? {
              italic: p.base.italic
            } : {}),
            ...(s?.strokeColor ? {
              strokeColor: s.strokeColor
            } : {})
          }), "connector" === u.props.type && (u.props.shape.layerIds = n.filter(e => {
            let r = t.layers.find(t => t.id === e);
            return !!r && !eK(r);
          })), "convexHull" === u.props.type && (u.props.shape.layerIds = n.filter(e => {
            let r = t.layers.find(t => t.id === e);
            return !!r && pv(r, u.id);
          })), u.name = cJ(u.name, t.layers.map(e => e.name)), o && (u.solo = !0), i.v = u.id;
          let c = !0 === u.isNull ? n.filter(e => {
              let r = t.layers.find(t => t.id === e);
              return !!r && !eK(r) && !tc(r, t);
            }) : [],
            d = Math.max(cV(t.layers), c.length > 0 ? Math.min(...c.map(e => t.layers.findIndex(t => t.id === e))) : eK(u) && n.length > 0 ? Math.max(...n.map(e => t.layers.findIndex(t => t.id === e))) + 1 : 0);
          if (t.layers.splice(d, 0, u), c.length > 0) {
            let r = [1, 0, 0, 1, 0, 0],
              a = sD(sH(t, u, e.currentTime, new Set([u.id])));
            for (let i of c) {
              let n = t.layers.find(e => e.id === i);
              if (!n) continue;
              let o = de(t, n, e.currentTime) ?? r;
              n.parentId = u.id, dt(n), n.parentStabilized = !1, a && c8(n, sB(a, o));
            }
          }
          e.selectedLayerIds = [u.id], modExtendToClips(e, t), dD(e);
        }), i.v;
      },
      convertLayerToPaths: (r, a, i, n) => {
        if (0 === a.length) return [];
        dF(t().project);
        let o = [];
        return e(e => {
          let t = cY(e.project),
            l = t.layers.findIndex(e => e.id === r);
          if (-1 === l) return;
          let s = t.layers[l],
            p = i.x > 0 ? n.x / i.x : 1,
            u = i.y > 0 ? n.y / i.y : 1,
            c = e => ({
              x: e.x * p,
              y: e.y * u
            }),
            d = (Math.abs(p) + Math.abs(u)) / 2,
            f = t.layers.map(e => e.name);
          a.forEach((e, r) => {
            let i = ap("shape", t, {
              shapeKind: "path",
              name: cJ(1 === a.length ? s.name : `${s.name} ${r + 1}`, f)
            });
            if (f.push(i.name), "shape" !== i.props.type || !i.props.shape.path) return;
            let m = e => ({
                closed: e.closed,
                vertices: e.vertices.map(e => {
                  let t;
                  return {
                    p: {
                      x: (t = e.p).x * p - n.x / 2,
                      y: t.y * u - n.y / 2
                    },
                    in: c(e.in),
                    out: c(e.out)
                  };
                })
              }),
              h = e.path,
              y = {
                ...m(h),
                ...(h.subpaths && h.subpaths.length > 0 ? {
                  subpaths: h.subpaths.map(m)
                } : {}),
                ...(h.fillRule ? {
                  fillRule: h.fillRule
                } : {})
              };
            i.props.shape.path = ar(y), i.props.shape.fill = ar(e.fill), i.props.shape.stroke = ar(e.stroke), i.props.shape.strokeWidth = ar(e.strokeWidth * d), i.inPoint = s.inPoint, i.outPoint = s.outPoint, i.blendMode = s.blendMode, i.parentId = s.parentId, i.parentTrackerId = s.parentTrackerId, i.parentTrackerMode = s.parentTrackerMode, i.parentTrackerId2 = s.parentTrackerId2, i.parentStabilized = s.parentStabilized, i.transform = af(s.transform), i.anchorManual = !0, i.labelColor = pW, t.layers.splice(l, 0, i), o.push(i.id);
          });
          let m = t.layers.find(e => e.id === o[0]);
          for (let a of t.layers) if (a.parentId === r) {
            if (!m || a.parentTrackerId || a.parentStabilized) {
              dr(t, a, e.currentTime);
              continue;
            }
            a.parentId = m.id;
          }
          t.layers = t.layers.filter(e => e.id !== r), e.selectedLayerIds = o, e.selectedKeyframes = e.selectedKeyframes.filter(e => e.layerId !== r), dD(e);
        }), o;
      },
      replaceWithStaticPaths: (r, a) => {
        if (0 === a.length) return [];
        dF(t().project);
        let i = [];
        return e(e => {
          let t = cY(e.project),
            n = new Set(r),
            o = t.layers.flatMap((e, t) => n.has(e.id) ? [t] : []),
            l = o.length > 0 ? Math.min(...o) : 0,
            s = t.layers[l] ?? t.layers[0];
          if (!s) return;
          let p = t.layers.map(e => e.name);
          for (let r of (a.forEach((e, r) => {
            let n = ap("shape", t, {
              shapeKind: "path",
              name: cJ(1 === a.length ? e.name : `${e.name} ${r + 1}`, p)
            });
            if (p.push(n.name), "shape" !== n.props.type || !n.props.shape.path) return;
            let o = pV(e.path),
              u = o ? {
                x: (o.min.x + o.max.x) / 2,
                y: (o.min.y + o.max.y) / 2
              } : {
                x: 0,
                y: 0
              };
            n.props.shape.path = ar(pZ(e.path, {
              x: -u.x,
              y: -u.y
            })), n.transform.position = ar(u);
            let c = e.paint;
            n.props.shape.fill = ar(c.fill), n.props.shape.stroke = ar(c.stroke), n.props.shape.strokeWidth = ar(c.strokeWidth), c.fillPaint && (n.props.shape.fillPaint = c.fillPaint), c.strokePaint && (n.props.shape.strokePaint = c.strokePaint), c.strokeCap && (n.props.shape.strokeCap = c.strokeCap), c.strokeJoin && (n.props.shape.strokeJoin = c.strokeJoin), n.inPoint = s.inPoint, n.outPoint = s.outPoint, n.blendMode = s.blendMode, n.labelColor = pW, t.layers.splice(l + r, 0, n), i.push(n.id);
          }), t.layers)) r.parentId && n.has(r.parentId) && dr(t, r, e.currentTime);
          t.layers = t.layers.filter(e => !n.has(e.id)), e.selectedLayerIds = i, e.selectedKeyframes = e.selectedKeyframes.filter(e => !n.has(e.layerId)), dD(e);
        }), i;
      },
      removeLayers: r => {
        dF(t().project), e(e => {
          let t = cY(e.project),
            a = new Set(r);
          for (let r of t.layers) !a.has(r.id) && r.parentId && a.has(r.parentId) && dr(t, r, e.currentTime);
          let i = new Set(t.layers.filter(e => a.has(e.id) && e.matteLayerId).map(e => e.matteLayerId));
          for (let e of (t.layers = t.layers.filter(e => !a.has(e.id)), t.layers)) ("connector" === e.props.type || "convexHull" === e.props.type) && (e.props.shape.layerIds = e.props.shape.layerIds.filter(e => !a.has(e)));
          for (let e of i) {
            if (t.layers.some(t => t.matteLayerId === e && t.id !== e)) continue;
            let r = t.layers.find(t => t.id === e);
            r && (r.visible = !0);
          }
          e.selectedLayerIds = e.selectedLayerIds.filter(e => !r.includes(e)), e.selectedKeyframes = e.selectedKeyframes.filter(e => !r.includes(e.layerId)), dD(e);
        });
      },
      duplicateLayers: (ids, options = {}) => {
        const state = t(),
          comp = cY(state.project),
          selected = new Set(ids),
          sources = comp.layers.filter(clip => selected.has(clip.id)),
          plan = modClipboardPlan(state, sources, {
            duplicate: true
          });
        if (!plan) return false;
        dF(state.project);
        e(draft => {
          modClipboardInsert(draft, sources, plan);
          if (options.follow) {
            draft.currentTime = Math.max(0, Math.round((draft.currentTime + plan.delta) * plan.fps) / plan.fps);
            draft.isPlaying = false;
          }
        });
        return true;
      },
      splitLayers: (ids, time) => {
        const current = cY(t().project);
        const frame = Math.round(time * current.fps) / current.fps;
        const tracks = new Set(ids.map(id => current.layers.find(l => l.id === id)).filter(Boolean).map(modTrackOf));
        const targets = current.layers.filter(l => tracks.has(modTrackOf(l)) && !tc(l, current) && frame > l.inPoint + 1e-6 && frame < l.outPoint - 1e-6).map(l => l.id);
        if (!targets.length || frame < 0) return;
        dF(t().project);
        e(state => {
          const comp = cY(state.project),
            selected = [];
          modEnsureTracks(comp);
          for (const id of targets) {
            const index = comp.layers.findIndex(l => l.id === id),
              left = comp.layers[index];
            if (!left) continue;
            const right = JSON.parse(JSON.stringify(left));
            right.id = at('layer');
            for (const effect of right.effects) effect.id = at('fx');
            du(dc(state.project), dd(left, right));
            const track = modTrackOf(left);
            left.modTrackId = track;
            right.modTrackId = track;
            right.inPoint = frame;
            const offset = frame - left.inPoint;
            if (right.props.type === 'video') right.props.video.startTime += offset;else if (right.props.type === 'audio') right.props.audio.startTime += offset;else if (right.props.type === 'precomp') right.props.precomp.timeOffset += offset;
            left.outPoint = frame;
            comp.layers.splice(index, 0, right);
            selected.push(right.id);
          }
          if (selected.length) state.selectedLayerIds = selected;
          dD(state);
        });
      },
      copyLayers: ids => {
        const state = t(),
          comp = cY(state.project),
          layers = comp.layers.filter(clip => ids.includes(clip.id));
        if (!layers.length) return;
        const panel = state.project.uiState?.panelExpansion ?? {},
          all = new Set(),
          expansion = {};
        for (const clip of layers) {
          all.add(clip.id);
          for (const fx of clip.effects) all.add(fx.id);
        }
        for (const [key, value] of Object.entries(panel)) for (const id of all) if (key.includes(id)) {
          expansion[key] = value;
          break;
        }
        const tracks = modClipboardTracks(comp),
          used = new Set(layers.map(modTrackOf)),
          focused = modClipboardFocus(state, comp);
        dl = {
          kind: 'layers',
          layers: JSON.parse(JSON.stringify(layers)),
          expansion,
          sourceCompId: comp.id,
          trackOrder: tracks.map(track => track.id),
          tracks: JSON.parse(JSON.stringify(tracks)),
          anchorTrackId: used.has(focused) ? focused : tracks.find(track => used.has(track.id))?.id
        };
      },
      cutLayers: ids => {
        const state = t(),
          comp = cY(state.project),
          sources = ids.filter(id => {
            const clip = cK(comp, id);
            return clip && !tc(clip, comp) && !comp.timelineTracks?.find(track => track.id === modTrackOf(clip))?.locked;
          });
        if (!sources.length) return;
        dw(() => {
          t().copyLayers(sources);
          dF(t().project);
          e(state => {
            modEnsureTracks(cY(state.project));
          });
          t().removeLayers(sources);
        });
      },
      pasteLayers: targetTrackId => {
        if (dl?.kind !== 'layers') return false;
        const clipboard = dl,
          state = t(),
          plan = modClipboardPlan(state, clipboard.layers, {
            sourceCompId: clipboard.sourceCompId,
            trackOrder: clipboard.trackOrder,
            tracks: clipboard.tracks,
            anchorTrackId: clipboard.anchorTrackId,
            targetTrackId
          });
        if (!plan) return false;
        dF(state.project);
        e(draft => {
          modClipboardInsert(draft, clipboard.layers, plan, clipboard.expansion);
        });
        return true;
      },
      copyKeyframes: e => {
        let r = cY(t().project),
          a = new Map(),
          i = [],
          n = [];
        for (let t of e) {
          let e = cK(r, t.layerId),
            o = e ? c5(e, t.path) : void 0;
          if (!e || !o) continue;
          let l = o.keyframes.find(e => e.id === t.kfId);
          if (!l) continue;
          i.includes(e.id) || i.push(e.id);
          let s = tn(t.path);
          if (s) {
            let t = e.effects.find(e => e.id === s.fxId);
            t && !n.some(r => r.sourceLayerId === e.id && r.instance.id === t.id) && n.push({
              sourceLayerId: e.id,
              index: e.effects.filter(e => e.effectId === t.effectId).findIndex(e => e.id === t.id),
              instance: JSON.parse(JSON.stringify(t))
            });
          }
          let p = di(e, t.path),
            u = `${e.id}\u0000${t.path}`,
            c = a.get(u);
          if (!c) {
            let r = ta(t.path),
              i = r ? c5(e, r.basePath)?.modifiers?.find(e => e.id === r.modifierId) : void 0;
            c = {
              key: p,
              sourceLayerId: e.id,
              sourcePath: t.path,
              sourceModifier: i ? JSON.parse(JSON.stringify(i)) : void 0,
              valueKind: da(l.value),
              kfs: []
            }, a.set(u, c);
          }
          c.kfs.some(e => e.id === l.id) || c.kfs.push(l);
        }
        if (0 === a.size) return;
        let o = Math.min(...[...a.values()].flatMap(e => e.kfs.map(e => e.time)));
        dl = {
          kind: "keyframes",
          sourceLayerIds: i,
          sourceEffects: n,
          entries: [...a.values()].map(e => ({
            key: e.key,
            sourceLayerId: e.sourceLayerId,
            sourcePath: e.sourcePath,
            sourceModifier: e.sourceModifier,
            valueKind: e.valueKind,
            keyframes: JSON.parse(JSON.stringify(e.kfs.map(e => ({
              ...e,
              time: e.time - o
            })).sort((e, t) => e.time - t.time)))
          }))
        };
      },
      cutKeyframes: e => {
        dw(() => {
          t().copyKeyframes(e), dl?.kind === "keyframes" && t().removeKeyframes(e);
        });
      },
      pasteKeyframes: (r, a, i) => {
        if (dl?.kind !== "keyframes") return;
        let n = dl;
        dF(t().project), e(e => {
          let t = cK(cY(e.project), r),
            o = t ? c5(t, a) : void 0;
          if (!t || !o) return;
          let l = di(t, a),
            s = n.entries.filter(e => e.key === l),
            p = tn(a),
            u = p ? t.effects.find(e => e.id === p.fxId) : void 0,
            c = u ? t.effects.filter(e => e.effectId === u.effectId).findIndex(e => e.id === u.id) : -1,
            d = n.sourceLayerIds.includes(r) ? s.find(e => e.sourceLayerId === r && e.sourcePath === a) : n.sourceLayerIds.length > 1 ? void 0 : 1 === s.length ? s[0] : s.find(e => n.sourceEffects.some(t => t.sourceLayerId === e.sourceLayerId && t.instance.id === tn(e.sourcePath)?.fxId && t.index === c));
          if (!d || da(o.value) !== d.valueKind) return;
          let f = c6(t, a),
            m = [];
          for (let e of d.keyframes) {
            let n = Math.max(0, i + e.time);
            o.keyframes = o.keyframes.filter(e => Math.abs(e.time - n) >= 1e-4);
            let l = JSON.parse(JSON.stringify(e));
            if (l.id = at("kf"), l.time = n, f && (l.easing = "hold", delete l.inHandle, delete l.outHandle), "props.text.content" === a && "text" === t.props.type) {
              let r = t.props.text.styleStates?.[e.id];
              r && (t.props.text.styleStates ??= {}, t.props.text.styleStates[l.id] = af(r));
            }
            o.keyframes.push(l), m.push({
              layerId: r,
              path: a,
              kfId: l.id
            });
          }
          o.keyframes.sort((e, t) => e.time - t.time), "props.text.content" === a && "text" === t.props.type && ab(t.props.text), e.selectedKeyframes = m, dD(e);
        });
      },
      pasteKeyframesAtPlayhead: () => {
        if (dl?.kind !== "keyframes") return;
        let r = dl;
        dF(t().project), e(e => {
          let t = cY(e.project),
            a = Math.round(e.currentTime * t.fps) / t.fps,
            i = r.sourceLayerIds.length > 1,
            n = i ? r.sourceLayerIds : [...new Set(e.selectedKeyframes.map(e => e.layerId))];
          0 === n.length && (n = e.selectedLayerIds), 0 === n.length && (n = r.sourceLayerIds);
          let o = [];
          for (let l of n) {
            let n = cK(t, l);
            if (!n) continue;
            let s = new Map(),
              p = [...n.effects],
              u = new Set(),
              c = r.sourceEffects.filter(e => !i || e.sourceLayerId === l).sort((e, t) => e.index - t.index);
            for (let t of c) {
              let r = t.instance,
                a = t.sourceLayerId === l,
                i = p.filter(e => e.effectId === r.effectId),
                o = a ? i.find(e => e.id === r.id) : i[t.index];
              if (o && u.has(o.id) && (o = void 0), o || a || (o = i.find(e => !u.has(e.id))), !o) {
                let t = sf.get(r.effectId);
                if (!t || t.hidden || !p7(t, n, e.project.compositions, e.project.assets)) continue;
                o = function (e) {
                  let t = JSON.parse(JSON.stringify(e));
                  for (let e of (t.id = at("fx"), delete t.locked, Object.values(t.params))) e.keyframes = [], e.modifiers && (e.modifiers = e.modifiers.map(dn));
                  return t;
                }(r), n.effects.push(o);
              }
              u.add(o.id), s.set(r.id, o.id);
            }
            for (let e of (c.length && (n.effects = p6(n.effects)), r.entries)) {
              if (i && e.sourceLayerId !== l) continue;
              let t = function (e, t, r) {
                  let a = t.sourcePath,
                    i = tn(a);
                  if (i) {
                    let e = r.get(i.fxId);
                    if (!e) return;
                    a = to(a, e);
                  }
                  let n = ta(a);
                  if (!n) return c5(e, a) ? a : void 0;
                  let o = c5(e, n.basePath),
                    l = t.sourceModifier;
                  if (!o || !l) return;
                  let s = o.modifiers ?? [],
                    p = s.find(e => e.id === l.id) ?? s.find(e => e.type === l.type && ("textvar" !== e.type || "textvar" === l.type && e.varName === l.varName));
                  if (!p) {
                    if ("textvar" === l.type) {
                      if ("props.text.content" !== n.basePath || s.some(e => "loop" === e.type)) return;
                    } else if (eG(l.type) && s.some(e => eG(e.type))) return;
                    if ("loop" === l.type && s.some(e => "textvar" === e.type)) return;
                    o.modifiers = [...s, p = dn(l)], e$(o.modifiers);
                  }
                  return c5(e, a = ti(n.basePath, p.id, n.param)) ? a : void 0;
                }(n, e, s),
                r = t ? c5(n, t) : void 0;
              if (!t || !r || da(r.value) !== e.valueKind) continue;
              let p = c6(n, t);
              for (let i of e.keyframes) {
                let e = Math.max(0, a + i.time);
                r.keyframes = r.keyframes.filter(t => Math.abs(t.time - e) >= 1e-4);
                let s = JSON.parse(JSON.stringify(i));
                if (s.id = at("kf"), s.time = e, p && (s.easing = "hold", delete s.inHandle, delete s.outHandle), "props.text.content" === t && "text" === n.props.type) {
                  let e = n.props.text.styleStates?.[i.id];
                  e && (n.props.text.styleStates ??= {}, n.props.text.styleStates[s.id] = af(e));
                }
                r.keyframes.push(s), o.push({
                  layerId: l,
                  path: t,
                  kfId: s.id
                });
              }
              r.keyframes.sort((e, t) => e.time - t.time), "props.text.content" === t && "text" === n.props.type && ab(n.props.text);
            }
          }
          0 !== o.length && (e.selectedKeyframes = o, dD(e));
        });
      },
      duplicateKeyframesAtPlayhead: e => {
        if (0 === e.length) return;
        let r = t(),
          a = cY(r.project),
          i = Math.round(r.currentTime * a.fps) / a.fps;
        r.duplicateKeyframes(e, i);
      },
      duplicateKeyframesForDrag: r => {
        let a = new Map();
        return 0 === r.length || (dF(t().project), e(e => {
          let t = cY(e.project),
            i = [];
          for (let e of r) {
            if (a.has(e.kfId)) continue;
            let r = cK(t, e.layerId);
            if (!r || tc(r, t)) continue;
            let n = c5(r, e.path),
              o = n?.keyframes.find(t => t.id === e.kfId);
            if (!n || !o) continue;
            let l = JSON.parse(JSON.stringify(o));
            if (l.id = at("kf"), n.keyframes.push(l), n.keyframes.sort((e, t) => e.time - t.time), "props.text.content" === e.path && "text" === r.props.type) {
              let e = r.props.text,
                t = e.styleStates?.[o.id];
              t && (e.styleStates ??= {}, e.styleStates[l.id] = af(t));
            }
            a.set(o.id, l.id), i.push({
              ...e,
              kfId: l.id
            });
          }
          i.length > 0 && (e.selectedKeyframes = i, dD(e));
        })), a;
      },
      duplicateKeyframes: (r, a) => {
        0 !== r.length && (dF(t().project), e(e => {
          let t = cY(e.project),
            i = new Map();
          for (let e of r) {
            let t = `${e.layerId}\u0000${e.path}`,
              r = i.get(t);
            r || i.set(t, r = {
              layerId: e.layerId,
              path: e.path,
              ids: []
            }), r.ids.push(e.kfId);
          }
          let n = [],
            o = 1 / 0;
          for (let e of i.values()) {
            let r = cK(t, e.layerId),
              a = r ? c5(r, e.path) : void 0;
            if (!a) continue;
            let i = a.keyframes.filter(t => e.ids.includes(t.id));
            if (0 === i.length) continue;
            for (let e of i) e.time < o && (o = e.time);
            let l = "props.text.content" === e.path && r?.props.type === "text" ? r.props.text : null;
            n.push({
              p: a,
              sources: i,
              txt: l
            });
          }
          if (0 !== n.length) {
            for (let {
              p: e,
              sources: t,
              txt: r
            } of n) {
              let i = t.map(e => {
                let t = JSON.parse(JSON.stringify(e));
                t.id = at("kf"), t.time = Math.max(0, a + (e.time - o));
                let i = r?.styleStates?.[e.id];
                return r && i && (r.styleStates ??= {}, r.styleStates[t.id] = af(i)), t;
              });
              for (let t of i) e.keyframes = e.keyframes.filter(e => Math.abs(e.time - t.time) >= 1e-4);
              e.keyframes.push(...i), e.keyframes.sort((e, t) => e.time - t.time), r && ab(r);
            }
            dD(e);
          }
        }));
      },
      reorderLayer: (r, a) => {
        dF(t().project), e(e => {
          let t = cY(e.project),
            i = t.layers.findIndex(e => e.id === r);
          if (-1 === i) return;
          let [n] = t.layers.splice(i, 1);
          t.layers.splice(Math.max(0, Math.min(a, t.layers.length)), 0, n), dD(e);
        });
      },
      reorderLayers: (r, a) => {
        0 !== r.length && (dF(t().project), e(e => {
          let t = cY(e.project),
            i = new Set(r),
            n = t.layers.filter(e => i.has(e.id));
          if (0 === n.length) return;
          let o = t.layers.filter(e => !i.has(e.id));
          o.splice(Math.max(0, Math.min(a, o.length)), 0, ...n), t.layers = o, dD(e);
        }));
      },
      moveLayersInStack: (e, r) => {
        if (0 === e.length) return;
        let a = cY(t().project),
          i = a.layers.filter(t => e.includes(t.id) && !tc(t, a));
        if (0 === i.length) return;
        let n = new Set(i.map(e => e.id)),
          o = a.layers.filter(e => !n.has(e.id)),
          l = a.layers.findIndex(e => n.has(e.id)),
          s = 0;
        for (let e = 0; e < l; e++) !n.has(a.layers[e].id) && s++;
        let p = Math.max(0, Math.min("front" === r ? 0 : "back" === r ? o.length : "forward" === r ? s - 1 : s + 1, o.length)),
          u = o.map(e => e.id);
        u.splice(p, 0, ...i.map(e => e.id)), a.layers.every((e, t) => e.id === u[t]) || t().reorderLayers(i.map(e => e.id), p);
      },
      reverseLayerOrder: r => {
        if (r.length < 2) return;
        let a = cY(t().project),
          i = new Set(r),
          n = a.layers.flatMap((e, t) => i.has(e.id) ? [t] : []);
        n.length !== r.length || n.some((e, t) => t > 0 && e !== n[t - 1] + 1) || (dF(t().project), e(e => {
          let t = cY(e.project),
            r = n[0],
            a = t.layers.slice(r, r + n.length).reverse();
          t.layers.splice(r, a.length, ...a), dD(e);
        }));
      },
      setLayersMatte: (r, a) => {
        let i = cY(t().project);
        if (a && !cK(i, a)) return;
        let n = eY(i, e => {
          let t = new Set(),
            i = !1;
          for (let n of new Set(r)) {
            let r = cK(e, n);
            !r || a && c0(e, n, a) || (r.matteLayerId && r.matteLayerId !== a && t.add(r.matteLayerId), r.matteLayerId = a, i = !0);
          }
          for (let r of (a && i && (cK(e, a).visible = !1), t)) {
            if (e.layers.some(e => e.matteLayerId === r && e.id !== r)) continue;
            let t = cK(e, r);
            t && (t.visible = !0);
          }
        });
        n !== i && (dF(t().project), e(e => {
          cY(e.project).layers = n.layers, dD(e);
        }));
      },
      updateLayer: (r, a) => {
        let i = cY(t().project),
          n = cK(i, r);
        if (!n) return;
        let o = eY(n, e => {
          a(e);
        });
        if (o.matteLayerId !== n.matteLayerId && o.matteLayerId && (!cK(i, o.matteLayerId) || c0(i, r, o.matteLayerId))) return;
        dF(t().project);
        let l = (() => {
          if (db) return null;
          let e = cK(cY(t().project), r);
          return e?.props.type === "text" ? uC(e.props.text) : null;
        })();
        if (e(e => {
          let t = cK(cY(e.project), r);
          if (t) {
            let r = !!t.locked,
              a = !!t.solo;
            Object.assign(t, o), a || !t.solo || tl(t, e.project.assets) || (t.solo = !1), (!!t.locked !== r || !!t.solo !== a) && dX(e), !!t.solo !== a && td(t), dD(e);
          }
        }), l) {
          let e = cK(cY(t().project), r);
          e?.props.type === "text" && function (e, t) {
            for (let r of uS) JSON.stringify(e[r] ?? null) !== JSON.stringify(t[r] ?? null) && u_(r, t[r]);
          }(l, uC(e.props.text));
        }
      },
      moveLayersInTime: requests => {
        const current = cY(t().project),
          known = new Set([...(current.timelineTracks ?? []).map(track => track.id), ...current.layers.map(modTrackOf)]);
        const rows = requests.map(request => ({
          request,
          clip: cK(current, request.id)
        })).filter(row => row.clip && !tc(row.clip, current));
        if (!rows.length) return true;
        const moving = new Set(rows.map(row => row.clip.id)),
          destinations = new Map();
        for (const row of rows) {
          const target = known.has(row.request.targetTrackId) ? row.request.targetTrackId : modTrackOf(row.clip),
            track = (current.timelineTracks ?? []).find(track => track.id === target);
          if (track?.locked) return false;
          let kinds = destinations.get(target);
          if (!kinds) {
            kinds = new Set(current.layers.filter(clip => modTrackOf(clip) === target && !moving.has(clip.id)).map(clip => clip.props.type === 'audio' ? 'audio' : 'visual'));
            destinations.set(target, kinds);
          }
          kinds.add(row.clip.props.type === 'audio' ? 'audio' : 'visual');
          if (kinds.size > 1) return false;
        }
        const ids = new Set(rows.map(row => row.clip.id));
        const zero = Math.max(0, -Math.min(...rows.map(row => row.request.targetIn)));
        const edits = rows.map(({
          request,
          clip
        }) => ({
          id: clip.id,
          start: request.targetIn + zero,
          end: request.targetIn + zero + clip.outPoint - clip.inPoint,
          track: known.has(request.targetTrackId) ? request.targetTrackId : modTrackOf(clip)
        }));
        if (!edits.some(edit => {
          const clip = cK(current, edit.id);
          return Math.abs(edit.start - clip.inPoint) > 1e-8 || edit.track !== modTrackOf(clip);
        })) return true;
        for (const edit of edits) for (const victim of current.layers) if (!ids.has(victim.id) && modTrackOf(victim) === edit.track && victim.outPoint > edit.start + 1e-7 && victim.inPoint < edit.end - 1e-7 && tc(victim, current)) return false;
        dF(t().project);
        e(state => {
          const comp = cY(state.project),
            temporary = new Set();
          for (const request of requests) if (request.fresh && known.has(request.targetTrackId)) {
            const clip = cK(comp, request.id);
            if (clip) {
              const old = modTrackOf(clip);
              if (old !== request.targetTrackId && old === clip.id) temporary.add(old);
              clip.modTrackId = request.targetTrackId;
            }
          }
          if (temporary.size) comp.timelineTracks = (comp.timelineTracks ?? []).filter(track => !temporary.has(track.id) || track.modAutoName === false || comp.layers.some(clip => modTrackOf(clip) === track.id));
          modEnsureTracks(comp);
          const dominant = [];
          for (const edit of edits) {
            const clip = cK(comp, edit.id);
            if (!clip) continue;
            const delta = edit.start - clip.inPoint;
            if (Math.abs(delta) > 1e-9) dy(clip, delta);
            clip.modTrackId = edit.track;
            dominant.push(clip);
          }
          modOverwriteClips(state, comp, dominant);
          modOrderTrackClips(comp);
          modExtendToClips(state, comp);
          dj(state);
          dD(state);
        });
        return true;
      },
      previewTrimLayers: (requests, edge) => modPlanTimelineTrim(t(), requests, edge),
      trimLayers: (requests, edge) => {
        const plans = modPlanTimelineTrim(t(), requests, edge);
        if (plans.length !== requests.length) return false;
        const current = cY(t().project);
        if (!plans.some(plan => Math.abs(plan.target - (edge === 'in' ? cK(current, plan.id).inPoint : cK(current, plan.id).outPoint)) > 1e-9)) return true;
        dF(t().project);
        e(state => {
          const comp = cY(state.project);
          for (const plan of plans) {
            const layer = cK(comp, plan.id),
              source = p2(layer, state.project);
            if (edge === 'in') {
              const delta = plan.target - layer.inPoint;
              layer.inPoint = plan.target;
              if (source) p1(layer, Math.max(0, p0(layer) + delta));
            } else layer.outPoint = plan.target;
          }
          modExtendToClips(state, comp);
          dD(state);
        });
        return true;
      },
      moveLayerBoundsToTime: (ids, edge, time) => {
        const comp = cY(t().project);
        t().moveLayersInTime(ids.map(id => cK(comp, id)).filter(Boolean).map(layer => ({
          id: layer.id,
          targetIn: edge === 'in' ? time : time - (layer.outPoint - layer.inPoint)
        })));
      },
      trimLayersToTime: (ids, edge, time) => t().trimLayers(ids.map(id => ({
        id,
        target: time
      })), edge),
      staggerLayers: (r, a, i, n) => {
        0 !== r.length && n && (dF(t().project), e(e => {
          let t = cY(e.project),
            o = 1 / t.fps,
            l = n / t.fps,
            s = r.map(e => ({
              layer: cK(t, e),
              index: t.layers.findIndex(t => t.id === e)
            })).filter(e => !!e.layer && !tc(e.layer, t));
          0 !== s.length && (dg(s, i).forEach(({
            layer: e
          }, t) => {
            let r = t * l;
            0 !== r && ("layers" === a ? dy(e, r) : "in" === a ? e.inPoint = Math.max(0, Math.min(e.outPoint - o, e.inPoint + r)) : e.outPoint = Math.max(e.inPoint + o, e.outPoint + r));
          }), modExtendToClips(e, t), dD(e));
        }));
      },
      sequenceLayers: (r, a) => {
        r.length < 2 || (dF(t().project), e(e => {
          let t = cY(e.project),
            i = r.map(e => ({
              layer: cK(t, e),
              index: t.layers.findIndex(t => t.id === e)
            })).filter(e => !!e.layer && !tc(e.layer, t));
          if (i.length < 2) return;
          let n = dg(i, a),
            o = n[0].layer.inPoint;
          for (let {
            layer: e
          } of n) dy(e, o - e.inPoint), o = e.outPoint;
          modExtendToClips(e, t), dD(e);
        }));
      },
      setLayerBlendMode: (e, r) => t().updateLayer(e, e => e.blendMode = r),
      setLayerLabelColor: (e, r) => t().updateLayer(e, e => e.labelColor = r),
      setProjectItemLabelColor: (r, a) => {
        0 !== r.length && (dF(t().project), e(e => {
          for (let t of r) {
            let r = e.project.compositions.find(e => e.id === t) ?? e.project.assets.find(e => e.id === t) ?? (e.project.folders ?? []).find(e => e.id === t);
            r && (r.labelColor = a);
          }
          dD(e);
        }));
      },
      setLayerParent: (r, a) => {
        dF(t().project), e(e => {
          let t = cY(e.project),
            i = cK(t, r);
          if (!i || i.parentId === (a ?? null) && !i.parentTrackerId && !i.parentStabilized) return;
          let n = e.currentTime,
            o = [1, 0, 0, 1, 0, 0],
            l = de(t, i, n) ?? o,
            s = a ? cK(t, a) : void 0,
            p = sD(s ? sH(t, s, n, new Set([i.id, s.id])) : o);
          i.parentId = a ?? null, dt(i), i.parentStabilized = !1, p && c8(i, sB(p, l)), dD(e);
        });
      },
      setLayerParentTracker: (r, a, i) => {
        let n = "string" == typeof i ? {
          trackerId: i
        } : i;
        dF(t().project), e(e => {
          let t = cY(e.project),
            i = cK(t, r),
            o = cK(t, a);
          if (!i || !o || i.parentId === a && tL(tT(i), n) || c1(t, r, a)) return;
          let l = e.currentTime,
            s = i.parentId ? cK(t, i.parentId) : void 0,
            p = s ? sH(t, s, l, new Set([i.id, s.id])) : [1, 0, 0, 1, 0, 0],
            u = s ? sY(s, i, l) : null;
          u && (p = sB(p, u));
          let c = sD(sB(sH(t, o, l, new Set([i.id, o.id])), sW(o, n, l))),
            d = n.mode ?? "position",
            f = "position" !== d ? n.secondaryTrackerId ?? null : null;
          i.parentId = a, i.parentTrackerId = n.trackerId, i.parentTrackerMode = f ? d : "position", i.parentTrackerId2 = f, i.parentStabilized = !1, c && c8(i, sB(c, p)), dD(e);
        });
      },
      setLayerParentStabilized: (r, a) => {
        dF(t().project), e(e => {
          let t = cY(e.project),
            i = cK(t, r),
            n = cK(t, a);
          if (!i || !n || i.parentId === a && i.parentStabilized && !i.parentTrackerId || c1(t, r, a)) return;
          let o = e.currentTime,
            l = i.parentId ? cK(t, i.parentId) : void 0,
            s = l ? sH(t, l, o, new Set([i.id, l.id])) : [1, 0, 0, 1, 0, 0],
            p = l ? sY(l, i, o) : null;
          p && (s = sB(s, p));
          let u = sH(t, n, o, new Set([i.id, n.id])),
            c = sX(n, o),
            d = sD(c ? sB(u, c) : u);
          i.parentId = a, dt(i), i.parentStabilized = !0, d && c8(i, sB(d, s)), dD(e);
        });
      },
      trackingWindowLayerId: null,
      openTrackingWindow: t => e(e => {
        let r = cK(cY(e.project), t);
        r && "video" === r.props.type && (e.isPlaying = !1, e.trackingWindowLayerId = t);
      }),
      closeTrackingWindow: () => e(e => void (e.trackingWindowLayerId = null)),
      rigidBodyWindowCompId: null,
      rigidBodySelection: [],
      openRigidBodyWindow: t => e(e => {
        let r = t ? cH(e.project, t) : cY(e.project);
        r && (e.isPlaying = !1, e.rigidBodyWindowCompId = r.id, e.rigidBodySelection = e.selectedLayerIds.filter(e => {
          let t = cK(r, e);
          return !!t && th(t);
        }));
      }),
      closeRigidBodyWindow: () => e(e => {
        e.rigidBodyWindowCompId = null, e.rigidBodySelection = [];
      }),
      setRigidBodySelection: t => e(e => {
        let r = e.rigidBodyWindowCompId ? cH(e.project, e.rigidBodyWindowCompId) : void 0;
        if (!r) {
          e.rigidBodySelection = [];
          return;
        }
        let a = new Set();
        e.rigidBodySelection = t.filter(e => {
          if (a.has(e)) return !1;
          a.add(e);
          let t = cK(r, e);
          return !!t && th(t);
        });
      }),
      setRigidBody: (r, a) => {
        0 !== r.length && (dF(t().project), e(e => {
          let t = e.rigidBodyWindowCompId ? cH(e.project, e.rigidBodyWindowCompId) : cY(e.project);
          if (t) {
            for (let e of r) {
              let r = cK(t, e);
              r && ty(r) && (r.rigidBody = {
                ...tv(r),
                ...a
              });
            }
            dD(e);
          }
        }));
      },
      setRigidBodyField: (r, a) => {
        0 !== r.length && (dF(t().project), e(e => {
          let t = e.rigidBodyWindowCompId ? cH(e.project, e.rigidBodyWindowCompId) : cY(e.project);
          if (t) {
            for (let e of r) {
              let r = cK(t, e);
              if (!r) continue;
              let i = tS(r),
                n = "wind" === a.type && "wind" !== i.type && i.wind.reach <= 0;
              globalThis.AnimoiaMod.syncFieldEffect(r, a);
              r.rigidBodyField = {
                ...i,
                ...a,
                wind: {
                  ...i.wind,
                  ...(n ? {
                    reach: tb.wind.reach
                  } : {}),
                  ...a.wind
                },
                vortex: {
                  ...i.vortex,
                  ...a.vortex
                },
                turbulence: {
                  ...i.turbulence,
                  ...a.turbulence
                },
                magnet: {
                  ...i.magnet,
                  ...a.magnet
                }
              };
            }
            dD(e);
          }
        }));
      },
      setRigidBodyWorld: (r, a) => {
        dF(t().project), e(e => {
          let t = cH(e.project, r);
          if (!t) return;
          let i = tM(t);
          t.rigidBodyWorld = {
            ...i,
            ...a,
            walls: {
              ...i.walls,
              ...(a.walls ?? {})
            }
          }, dD(e);
        });
      },
      bakeRigidBodySimulation: (r, a) => {
        let i = t().project,
          n = i.compositions.find(e => e.id === r);
        if (!n) return;
        let o = n.fps,
          l = t().workAreas[r] ?? {
            start: 0,
            end: n.duration
          },
          s = e => Math.round(e * o) / o,
          p = 1 / o,
          u = Math.max(0, s(l.start)),
          c = Math.max(p, s(Math.min(l.end, n.duration)) - u);
        dF(i);
        let d = {
          v: ""
        };
        return e(e => {
          let t = e.project.compositions.find(e => e.id === r);
          if (!t) return;
          let i = JSON.parse(JSON.stringify(t));
          i.id = at("comp"), i.name = c$(t.name + " (Simulated)", e.project.compositions.map(e => e.name));
          let n = new Map();
          for (let e of i.layers) n.set(e.id, at("layer"));
          for (let e of i.layers) {
            for (let t of (e.id = n.get(e.id), e.effects)) t.id = at("fx");
            for (let t of (e.parentId && (e.parentId = n.get(e.parentId) ?? null), e.matteLayerId && (e.matteLayerId = n.get(e.matteLayerId) ?? null), ("connector" === e.props.type || "convexHull" === e.props.type) && (e.props.shape.layerIds = e.props.shape.layerIds.map(e => n.get(e) ?? e)), e.effects)) for (let e of Object.values(t.params)) "string" == typeof e.value && n.has(e.value) && (e.value = n.get(e.value));
          }
          if (0 !== u) for (let e of i.layers) dy(e, -u);
          for (let t of (i.duration = c, i.layers)) {
            if (t.outPoint <= 0 || t.inPoint >= c) continue;
            let r = p2(t, e.project);
            if (t.inPoint < 0) {
              let e = Math.min(0, t.outPoint - p);
              r && (e = Math.max(e, r.start));
              let a = e - t.inPoint;
              0 !== a && (t.inPoint = e, r && p1(t, Math.max(0, p0(t) + a)));
            }
            if (t.outPoint > c) {
              let e = Math.max(c, t.inPoint + p);
              r && (e = Math.min(e, r.end)), e !== t.outPoint && (t.outPoint = e);
            }
          }
          let l = !1;
          for (let e of a) {
            let r = n.get(e.layerId);
            if (!r) continue;
            let a = i.layers.find(e => e.id === r);
            if (!a || 0 === e.poses.length) continue;
            let p = [],
              d = [],
              f = [];
            for (let t of e.poses) {
              let e = s(t.frame / o - u);
              e < -1e-9 || e > c + 1e-9 || (f.push({
                src: t.frame / o,
                clone: e
              }), p.push({
                id: at("kf"),
                time: e,
                value: {
                  ...t.position
                },
                easing: "linear"
              }), d.push({
                id: at("kf"),
                time: e,
                value: t.rotation,
                easing: "linear"
              }));
            }
            0 !== p.length && (a.transform.position = {
              value: {
                ...p[0].value
              },
              keyframes: p
            }, a.transform.rotation = {
              value: d[0].value,
              keyframes: d
            }, function (e, t, r, a) {
              let i = cK(e, t);
              if (!i || !i.parentId || 0 === r.length) return;
              let n = [],
                o = !1;
              for (let t of r) {
                let r = rO(i.transform.scale, t.src),
                  a = de(e, i, t.src),
                  l = a ? c7(a) : null,
                  s = l ? {
                    x: r.x * l.sx,
                    y: r.y * l.sy
                  } : {
                    ...r
                  };
                n.push({
                  id: at("kf"),
                  time: t.clone,
                  value: s,
                  easing: "linear"
                });
                let p = n[0].value;
                (Math.abs(s.x - p.x) > 1e-9 || Math.abs(s.y - p.y) > 1e-9) && (o = !0);
              }
              a.transform.scale = {
                value: {
                  ...n[0].value
                },
                keyframes: o ? n : []
              };
            }(t, e.layerId, f, a), a.parentId = null, dt(a), a.parentStabilized = !1, l = !0);
          }
          if (!l) return;
          for (let e of i.layers) e.rigidBody && (e.rigidBody = {
            ...e.rigidBody,
            enabled: !1
          });
          dC(e);
          let f = e.project.compositions.findIndex(e => e.id === r);
          e.project.compositions.splice(f + 1, 0, i), e.project.activeCompId = i.id, e.openCompIds.includes(i.id) || e.openCompIds.push(i.id), e.selectedLayerIds = [], e.selectedKeyframes = [], e.currentTime = 0, e.compTimes[i.id] = 0, e.rigidBodyWindowCompId = null, e.rigidBodySelection = [], p3(e.project), d.v = i.id, dD(e);
        }), d.v || void 0;
      },
      prepareTracking: (r, a) => {
        if (!O(a)) return;
        let i = cK(cY(t().project), r);
        if (!i || "video" !== i.props.type) return;
        let n = i.props.video.tracking;
        (n?.fps !== a || "source" !== n.timebase) && e(e => {
          let t = cK(cY(e.project), r);
          t && "video" === t.props.type && (F(t.props.video.tracking ??= {
            fps: a,
            trackers: []
          }, a), dD(e));
        });
      },
      addTracker: (r, a) => {
        dF(t().project);
        let i = {
          v: ""
        };
        return e(e => {
          let t = cY(e.project),
            n = cK(t, r);
          if (!n || "video" !== n.props.type) return;
          let o = n.props.video,
            l = e.project.assets.find(e => e.id === o.assetId),
            s = N(l) ?? o.tracking?.fps;
          if (!O(s)) return;
          let p = o.tracking ??= {
            fps: s,
            timebase: "source",
            trackers: []
          };
          l && !p.sourceSize && (p.sourceSize = {
            x: l.width,
            y: l.height
          });
          let u = p.trackers.length + 1,
            c = {
              id: at(),
              name: `Tracker ${u}`,
              color: pq(),
              point: a ?? {
                x: (l?.width ?? t.width) / 2,
                y: (l?.height ?? t.height) / 2
              },
              trackSize: 40,
              searchSize: {
                x: 120,
                y: 120
              },
              confidence: .55,
              quality: "medium",
              samples: {},
              rev: 0,
              samplesRev: 0
            };
          p.trackers.push(c), i.v = c.id, dD(e);
        }), i.v;
      },
      removeTrackers: (r, a) => {
        dF(t().project), e(e => {
          let t = cY(e.project),
            i = cK(t, r);
          if (!i || "video" !== i.props.type || !i.props.video.tracking) return;
          let n = i.props.video.tracking;
          for (let e of (n.trackers = n.trackers.filter(e => !a.includes(e.id)), t.layers)) e.parentId === r && (e.parentTrackerId && a.includes(e.parentTrackerId) ? dt(e) : e.parentTrackerId2 && a.includes(e.parentTrackerId2) && (e.parentTrackerId2 = null, e.parentTrackerMode = "position"));
          let o = n.stabilize;
          o && (o.positionTrackerId && a.includes(o.positionTrackerId) && (o.positionTrackerId = null), o.rotationTrackerId && a.includes(o.rotationTrackerId) && (o.rotationTrackerId = null), o.scaleTrackerId && a.includes(o.scaleTrackerId) && (o.scaleTrackerId = null)), dD(e);
        });
      },
      cloneTrackers: (r, a) => {
        if (0 === a.length) return [];
        dF(t().project);
        let i = [];
        return e(e => {
          let t = cK(cY(e.project), r);
          if (!t || "video" !== t.props.type) return;
          let n = t.props.video,
            o = e.project.assets.find(e => e.id === n.assetId),
            l = N(o) ?? n.tracking?.fps;
          if (!O(l)) return;
          let s = n.tracking ??= {
            fps: l,
            timebase: "source",
            trackers: []
          };
          for (let e of (o && !s.sourceSize && (s.sourceSize = {
            x: o.width,
            y: o.height
          }), a)) {
            let t = JSON.parse(JSON.stringify(e));
            t.id = at(), s.trackers.some(e => e.name === t.name) && (t.name = `${t.name} copy`.slice(0, 64)), s.trackers.push(t), i.push(t.id);
          }
          dD(e);
        }), i;
      },
      renameTracker: (e, r, a) => t().renameTrackers(e, [r], a),
      renameTrackers: (r, a, i) => {
        let n = cK(cY(t().project), r);
        if (!i.trim() || n?.props.type !== "video") return;
        let o = new Set(a);
        n.props.video.tracking?.trackers.some(e => o.has(e.id)) && (dF(t().project), e(e => {
          let t = cK(cY(e.project), r);
          if (t?.props.type !== "video") return;
          let a = t.props.video.tracking?.trackers.filter(e => o.has(e.id)) ?? [];
          a.forEach((e, t) => {
            e.name = 1 === a.length ? i.trim().slice(0, 64) : pL(i, t, a.length);
          }), dD(e);
        }));
      },
      setTrackerLabelColor: (r, a, i) => {
        let n = cK(cY(t().project), r);
        if (n?.props.type !== "video") return;
        let o = new Set(a);
        n.props.video.tracking?.trackers.some(e => o.has(e.id) && e.color !== i) && (dF(t().project), e(e => {
          let t = cK(cY(e.project), r);
          if (t?.props.type === "video") {
            for (let e of t.props.video.tracking?.trackers ?? []) o.has(e.id) && (e.color = i);
            dD(e);
          }
        }));
      },
      updateTracker: (r, a, i) => {
        dF(t().project), e(e => {
          let t = cK(cY(e.project), r);
          if (!t || "video" !== t.props.type) return;
          let n = t.props.video.tracking?.trackers.find(e => e.id === a);
          if (!n) return;
          let o = void 0 !== i.point || void 0 !== i.trackSize || void 0 !== i.searchSize;
          Object.assign(n, i), void 0 !== i.searchSize ? n.trackSize = Math.min(n.trackSize, n.searchSize.x, n.searchSize.y) : void 0 !== i.trackSize && (n.searchSize = {
            x: Math.max(n.searchSize.x, n.trackSize),
            y: Math.max(n.searchSize.y, n.trackSize)
          }), o && (n.rev = (n.rev ?? 0) + 1), dD(e);
        });
      },
      placeTrackerAtFrame: (r, a, i, n) => {
        dF(t().project), e(e => {
          let t = cK(cY(e.project), r);
          if (!t || "video" !== t.props.type) return;
          let o = t.props.video.tracking?.trackers.find(e => e.id === a);
          o && (o.point = n, o.samples[i] = {
            x: n.x,
            y: n.y,
            ok: !0,
            c: 1,
            m: 1
          }, o.samplesRev = o.rev ?? 0, dD(e));
        });
      },
      snapshotBeforeTrackingRun: () => {
        dF(t().project);
      },
      writeTrackerSamples: (t, r, a) => {
        e(e => {
          let i = cK(cY(e.project), t);
          if (!i || "video" !== i.props.type) return;
          let n = i.props.video.tracking?.trackers.find(e => e.id === r);
          n && (Object.assign(n.samples, a), n.samplesRev = n.rev ?? 0, dD(e));
        });
      },
      clearTrackerSamples: (r, a) => {
        dF(t().project), e(e => {
          let t = cK(cY(e.project), r);
          if (t && "video" === t.props.type) {
            for (let e of t.props.video.tracking?.trackers ?? []) a.includes(e.id) && (e.samples = {}, e.samplesRev = e.rev ?? 0);
            dD(e);
          }
        });
      },
      setStabilization: (r, a) => {
        dF(t().project), e(e => {
          let t = cK(cY(e.project), r);
          if (!t || "video" !== t.props.type || !t.props.video.tracking) return;
          let i = t.props.video.tracking,
            n = i.stabilize ??= {
              enabled: !1,
              type: "position",
              axes: "both",
              positionTrackerId: i.trackers[0]?.id ?? null,
              rotationTrackerId: i.trackers[1]?.id ?? null,
              scaleTrackerId: i.trackers[1]?.id ?? null,
              referenceFrame: 0
            };
          Object.assign(n, a), n.enabled && (n.strength ??= {
            value: 100,
            keyframes: []
          }), dD(e);
        });
      },
      getPropertyResetInfo: (id, paths) => modFieldResetInfo(t(), id, paths),
      resetPropertyFields: (id, paths, previous = false) => {
        const info = modFieldResetInfo(t(), id, paths);
        if (previous ? !info.canPrevious : !info.canReset) return false;
        const targets = info.items.filter(item => !item.disabled && (previous ? item.previous : item.changed)),
          serial = previous ? Math.max(...targets.map(item => item.previous.serial)) : 0;
        modFieldRestoring = previous;
        try {
          dF(t().project);
          e(state => {
            const comp = cY(state.project),
              layer = cK(comp, id);
            if (!layer || tc(layer, comp)) return;
            state.modPropertyCursors ??= {};
            for (const item of targets) {
              const prop = c5(layer, item.path);
              if (!prop) continue;
              if (previous) {
                if (item.previous.serial !== serial) continue;
                const text = layer.props.type === 'text' && item.path.startsWith('props.text.') ? layer.props.text : null;
                if (text) ag(text, state.currentTime);
                modApplyFieldSnapshot(prop, item.previous.snapshot);
                if (text) ax(text, state.currentTime);
                state.modPropertyCursors[modFieldKey(comp.id, id, item.path)] = {
                  serial: item.previous.serial,
                  signature: modFieldSignature(prop)
                };
              } else {
                delete state.modPropertyCursors[modFieldKey(comp.id, id, item.path)];
                modWriteFieldDefault(state, layer, item.path, item.defaultValue);
              }
            }
            dj(state);
            dD(state);
          });
          return true;
        } finally {
          modFieldRestoring = false;
        }
      },
      renameTimelineTrack: (id, name) => {
        const value = pT(name);
        if (!value) return false;
        const comp = cY(t().project);
        if (!(comp.timelineTracks ?? []).some(track => track.id === id) && !comp.layers.some(clip => modTrackOf(clip) === id)) return false;
        if (comp.timelineTracks?.some(track => track.id === id && track.name === value && track.modAutoName === false)) return true;
        dF(t().project);
        e(state => {
          const comp = cY(state.project),
            track = modEnsureTracks(comp).find(track => track.id === id);
          if (track) {
            track.name = value;
            track.modAutoName = false;
            dD(state);
          }
        });
        return true;
      },
      renameLayer: (id, name) => {
        const comp = cY(t().project),
          clip = cK(comp, id),
          value = pT(name);
        if (!clip || tc(clip, comp) || !value || clip.name === value) return;
        dF(t().project);
        e(state => {
          const comp = cY(state.project);
          modEnsureTracks(comp);
          const clip = cK(comp, id);
          if (clip) {
            clip.name = value;
            dD(state);
          }
        });
      },
      mutatePathTopology: (r, a, i) => {
        let n = cK(cY(t().project), r),
          o = n ? c5(n, a) : void 0;
        if (!o) return;
        let l = i(structuredClone(o.value));
        if (!l) return;
        let s = o.keyframes.map(e => i(structuredClone(e.value)));
        s.some(e => !e) || (dF(t().project), e(e => {
          let t = cK(cY(e.project), r),
            i = t ? c5(t, a) : void 0;
          i && (i.value = l, i.keyframes.forEach((e, t) => {
            e.value = s[t];
          }), dD(e));
        }));
      },
      setPropertyValue: (r, a, i, n, o) => {
        if (dF(t().project), !function (e, t, r, a) {
          let i = uh(e);
          if (i && e) switch (t) {
            case "props.shape.fill":
            case "props.solid.color":
            case "props.text.fill":
              um(r) && uy(i, "fill", r);
              return;
            case "props.shape.stroke":
              if (!um(r)) return;
              uy(i, "stroke", r), r.a > 0 && 0 === uv(e, a) && ux(i, 15);
              return;
            case "props.shape.strokeWidth":
              "number" == typeof r && ux(i, r);
              return;
          }
        }(cK(cY(t().project), r), a, i, n ?? t().currentTime), !db && "number" == typeof i) {
          let e = cK(cY(t().project), r);
          e?.props.type === "text" && ("props.text.fontSize" === a ? u_("fontSize", i) : "props.text.letterSpacing" === a && u_("letterSpacing", i));
        }
        e(e => {
          let t = cK(cY(e.project), r);
          if (!t) return;
          let l = c5(t, a);
          if (!l) return;
          "transform.anchor" === a && (t.anchorManual = !0);
          let s = "text" === t.props.type && a.startsWith("props.text.") ? t.props.text : null,
            p = n ?? e.currentTime;
          if (s && ag(s, p), i && "object" == typeof i && "a" in i && "number" == typeof i.a && i.a > 0) {
            let e = "props.shape.stroke" === a ? eQ(t) : null;
            if (e && 0 === tJ(e.strokeWidth, p)) e.strokeWidth.value = 15;else if ("props.text.stroke" === a && "text" === t.props.type) {
              let e = tJ(t.props.text.content, p).length;
              (ui(t.props.text.styleRuns, 0, e, "strokeWidth") ?? 0) === 0 && (t.props.text.styleRuns = us(t.props.text.styleRuns, 0, e, {
                strokeWidth: 15
              }));
            }
          }
          if (l.keyframes.length > 0 && void 0 !== n) {
            let u = l.keyframes.find(e => 1e-4 > Math.abs(e.time - n)),
              c = u ? e.selectedKeyframes.filter(e => e.layerId === r && e.path === a) : [],
              d = u && c.length > 1 && c.some(e => e.kfId === u.id) ? c : null;
            if (d && u) {
              let t = o?.axis,
                r = u.value;
              for (let e of d) {
                let a = l.keyframes.find(t => t.id === e.kfId);
                if (a) if (o?.interactive) {
                  if ("number" == typeof i && "number" == typeof r && "number" == typeof a.value) a.value = a.value + (i - r);else if (e1(i) && e1(r) && e1(a.value)) {
                    let e = a.value;
                    a.value = t ? {
                      ...e,
                      [t]: e[t] + (i[t] - r[t])
                    } : {
                      x: e.x + (i.x - r.x),
                      y: e.y + (i.y - r.y)
                    };
                  } else a.id === u.id && (a.value = i);
                } else t && e1(i) && e1(a.value) ? a.value = {
                  ...a.value,
                  [t]: i[t]
                } : a.value = JSON.parse(JSON.stringify(i));
              }
              s && ax(s, p), dD(e);
              return;
            }
            u ? u.value = i : cW(l, c6(t, a), n, i);
          } else l.value = i;
          s && ax(s, p), dD(e);
        });
      },
      nudgeLayers: (r, a, i, n) => {
        dF(t().project), e(e => {
          let t = cY(e.project),
            o = !1;
          for (let e of r) {
            let r = cK(t, e);
            if (!r || tc(r, t)) continue;
            let l = r.transform.position,
              s = tJ(l, n),
              p = {
                x: s.x + a,
                y: s.y + i
              };
            if (l.keyframes.length > 0) {
              let e = l.keyframes.find(e => 1e-4 > Math.abs(e.time - n));
              e ? e.value = p : cW(l, !1, n, p);
            } else l.value = p;
            o = !0;
          }
          o && dD(e);
        });
      },
      toggleStopwatch: (r, a, i) => {
        dF(t().project), e(e => {
          let layer = cK(cY(e.project), r);
          if (!layer) return;
          let p = c5(layer, a);
          if (!p) return;
          let text = "props.text.content" === a && "text" === layer.props.type ? layer.props.text : null;
          if (globalThis.AnimoiaMod.animated(p)) {
            text && (ag(text, i), text.styleStates = void 0);
            p.value = JSON.parse(JSON.stringify(tJ(p, i)));
            p.keyframes = [];
            p.animationEnabled = !1;
          } else {
            p.animationEnabled = !0;
            if (!globalThis.AnimoiaMod.get("emptyAnimation")) {
              p.keyframes = [{
                id: at("kf"),
                time: i,
                value: JSON.parse(JSON.stringify(p.value)),
                easing: c6(layer, a) ? "hold" : "linear"
              }];
              text && (text.styleStates = {
                [p.keyframes[0].id]: ah(text)
              });
            }
          }
          dD(e);
        });
      },
      addOrUpdateKeyframe: (r, a, i, n) => {
        dF(t().project), e(e => {
          let t = cK(cY(e.project), r);
          if (!t) return;
          let o = c5(t, a);
          if (!o) return;
          o.animationEnabled = !0;
          let l = o.keyframes.find(e => 1e-4 > Math.abs(e.time - i));
          l ? l.value = void 0 !== n ? n : JSON.parse(JSON.stringify(tJ(o, i))) : cW(o, c6(t, a), i, n), "props.text.content" === a && "text" === t.props.type && (ag(t.props.text, i), ax(t.props.text, i)), dD(e);
        });
      },
      addModifier: (r, a, i) => {
        a.includes(".mod.") || (dF(t().project), e(e => {
          let t = cK(cY(e.project), r),
            n = t ? c5(t, a) : void 0;
          if (n) {
            if (n.modifiers || (n.modifiers = []), "textvar" === i) {
              if ("props.text.content" !== a || n.modifiers.some(e => "loop" === e.type)) return;
              let t = new Set(n.modifiers.filter(e => "textvar" === e.type).map(e => e.varName)),
                r = ["time", "counter", "frame", "vara", "varb", "varc", "vard", "vare"].find(e => !t.has(e));
              if (!r) {
                let e = 1;
                for (; t.has(`var${e}`);) e++;
                r = `var${e}`;
              }
              n.modifiers.push({
                id: at("amod"),
                type: "textvar",
                varName: r,
                mode: "time",
                timeFormat: "mm:ss",
                timeOffset: {
                  value: 0,
                  keyframes: []
                },
                counterValue: {
                  value: 0,
                  keyframes: []
                },
                decimals: 0,
                separator: !1,
                frameOffset: {
                  value: 0,
                  keyframes: []
                },
                padding: 0
              }), dD(e);
              return;
            }
            if ("framedrop" === i) {
              if (n.modifiers.some(e => "framedrop" === e.type)) return;
              n.modifiers.push({
                id: at("amod"),
                type: "framedrop",
                frameRate: {
                  value: 12,
                  keyframes: []
                }
              }), dD(e);
              return;
            }
            if (eq(i)) {
              if (n.modifiers.some(e => e.type === i)) return;
            } else if (n.modifiers.some(e => eG(e.type))) return;
            "loop" === i && n.modifiers.some(e => "textvar" === e.type) || ("wiggle" === i ? n.modifiers.push({
              id: at("amod"),
              type: "wiggle",
              axis: "unlinked",
              frequency: {
                value: 2,
                keyframes: []
              },
              amplitude: {
                value: 20,
                keyframes: []
              },
              phase: {
                value: 0,
                keyframes: []
              }
            }) : "bounce" === i ? n.modifiers.push({
              id: at("amod"),
              type: "bounce",
              amplitude: {
                value: 10,
                keyframes: []
              },
              decay: {
                value: 4,
                keyframes: []
              },
              maxBounces: {
                value: 5,
                keyframes: []
              }
            }) : "overshoot" === i ? n.modifiers.push({
              id: at("amod"),
              type: "overshoot",
              amplitude: {
                value: 5,
                keyframes: []
              },
              frequency: {
                value: 2,
                keyframes: []
              },
              decay: {
                value: 4,
                keyframes: []
              }
            }) : "audio" === i ? n.modifiers.push({
              id: at("amod"),
              type: "audio",
              layerId: null,
              freqLow: 20,
              freqHigh: 400,
              axis: "linked",
              multiplier: {
                value: 100,
                keyframes: []
              },
              multiplierY: {
                value: 100,
                keyframes: []
              },
              averageTime: {
                value: 0,
                keyframes: []
              }
            }) : "time" === i ? n.modifiers.push({
              id: at("amod"),
              type: "time",
              axis: "linked",
              multiplier: {
                value: 0,
                keyframes: []
              },
              multiplierY: {
                value: 0,
                keyframes: []
              }
            }) : "parent" === i ? n.modifiers.push({
              id: at("amod"),
              type: "parent",
              source: null,
              axis: "linked",
              multiplier: {
                value: 1,
                keyframes: []
              },
              multiplierY: {
                value: 1,
                keyframes: []
              },
              shift: {
                value: 0,
                keyframes: []
              },
              shiftY: {
                value: 0,
                keyframes: []
              }
            }) : n.modifiers.push({
              id: at("amod"),
              type: "loop",
              loopType: "cycle",
              direction: "out"
            }), e$(n.modifiers), dD(e));
          }
        }));
      },
      removeModifier: (r, a, i) => {
        dF(t().project), e(e => {
          let t = cK(cY(e.project), r),
            n = t ? c5(t, a) : void 0;
          n?.modifiers && (n.modifiers = n.modifiers.filter(e => e.id !== i), 0 === n.modifiers.length && delete n.modifiers, dD(e));
        });
      },
      updateModifier: (r, a, i, n) => {
        dF(t().project), e(e => {
          let t = cK(cY(e.project), r),
            o = t ? c5(t, a) : void 0,
            l = o?.modifiers?.find(e => e.id === i);
          if (l) {
            if ("textvar" === l.type && "varName" in n) {
              let t = String(n.varName ?? "").toLowerCase().replace(/[^a-z]/g, ""),
                r = o.modifiers.some(e => e !== l && "textvar" === e.type && e.varName === t);
              if (!t || r) {
                let {
                  varName: t,
                  ...r
                } = n;
                Object.assign(l, r), dD(e);
                return;
              }
              n.varName = t;
            }
            Object.assign(l, n), "audio" !== l.type || "unlinked" !== l.axis || l.multiplierY || (l.multiplierY = {
              value: l.multiplier.value,
              keyframes: []
            }), dD(e);
          }
        });
      },
      setCornerPinTrackerLayer: (r, a, i) => {
        dF(t().project), e(e => {
          let t = cK(cY(e.project), r),
            n = t?.effects.find(e => e.id === a);
          !n || n.effectId !== az || n.locked || i === r || aD(n).layerId !== i && (i ? n.cornerPinTracking = {
            layerId: i,
            corners: {}
          } : delete n.cornerPinTracking, dD(e));
        });
      },
      setCornerPinTracker: (r, a, i, n) => {
        dF(t().project), e(e => {
          let t = cK(cY(e.project), r),
            o = t?.effects.find(e => e.id === a);
          if (!o || o.effectId !== az || o.locked) return;
          let l = o.cornerPinTracking;
          l?.layerId && (l.corners[i] ?? null) !== n && (n ? l.corners[i] = n : delete l.corners[i], dD(e));
        });
      },
      setCornerPinMode: (r, a, i) => {
        dF(t().project), e(e => {
          let t = cK(cY(e.project), r),
            n = t?.effects.find(e => e.id === a);
          !n || n.effectId !== az || n.locked || aN(n) !== i && ("manual" === i ? delete n.cornerPinMode : n.cornerPinMode = i, dD(e));
        });
      },
      applyCornerPinMapping: (r, a, i) => {
        dF(t().project), e(e => {
          let t = cK(cY(e.project), r),
            n = t?.effects.find(e => e.id === a);
          if (!n || n.effectId !== az || n.locked) return;
          let o = n.cornerPinTracking;
          o?.layerId && (o.corners = {
            ...i
          }, dD(e));
        });
      },
      modifierClipboard: null,
      copyModifier: (r, a, i) => {
        let n = cK(cY(t().project), r),
          o = n ? c5(n, a) : void 0,
          l = o?.modifiers?.find(e => e.id === i);
        l && e(e => void (e.modifierClipboard = JSON.parse(JSON.stringify(l))));
      },
      pasteModifier: (r, a) => {
        let i = t().modifierClipboard;
        !i || a.includes(".mod.") || (dF(t().project), e(e => {
          let t = cK(cY(e.project), r),
            n = t ? c5(t, a) : void 0;
          if (!n) return;
          if (n.modifiers ??= [], "textvar" === i.type) {
            if ("props.text.content" !== a || n.modifiers.some(e => "loop" === e.type)) return;
            let t = JSON.parse(JSON.stringify(i));
            t.id = at("amod");
            let r = new Set(n.modifiers.filter(e => "textvar" === e.type).map(e => e.varName));
            if (r.has(t.varName)) {
              let e = 1;
              for (; r.has(`var${e}`);) e++;
              t.varName = `var${e}`;
            }
            n.modifiers.push(t), dD(e);
            return;
          }
          if (eq(i.type) || "framedrop" === i.type) {
            if (n.modifiers.some(e => e.type === i.type)) return;
          } else if (n.modifiers.some(e => eG(e.type))) return;
          if ("loop" === i.type && n.modifiers.some(e => "textvar" === e.type)) return;
          let o = JSON.parse(JSON.stringify(i));
          o.id = at("amod"), n.modifiers.push(o), e$(n.modifiers), dD(e);
        }));
      },
      audioPickTarget: null,
      startAudioPick: (t, r, a) => e(e => {
        e.audioPickTarget = {
          layerId: t,
          path: r,
          modifierId: a
        }, e.parentPickLayerId = null, e.propPickTarget = null, e.connectorPick = null;
      }),
      cancelAudioPick: () => e(e => void (e.audioPickTarget = null)),
      propPickTarget: null,
      startPropPick: (t, r, a) => e(e => {
        e.propPickTarget = {
          layerId: t,
          path: r,
          modifierId: a
        }, e.audioPickTarget = null, e.parentPickLayerId = null, e.connectorPick = null;
      }),
      cancelPropPick: () => e(e => void (e.propPickTarget = null)),
      removeKeyframe: (r, a, i) => {
        dF(t().project), e(e => {
          let t = cK(cY(e.project), r);
          if (!t) return;
          let n = c5(t, a);
          if (!n) return;
          n.animationEnabled = globalThis.AnimoiaMod.animated(n);
          let o = n.keyframes.filter(e => e.id !== i);
          0 === o.length && n.keyframes.length > 0 && (n.value = JSON.parse(JSON.stringify(tJ(n, e.currentTime))), "props.text.content" === a && "text" === t.props.type && ag(t.props.text, e.currentTime)), n.keyframes = o, "props.text.content" === a && "text" === t.props.type && ab(t.props.text), dD(e);
        });
      },
      removeKeyframes: r => {
        0 !== r.length && (dF(t().project), e(e => {
          let t = cY(e.project),
            a = new Map();
          for (let e of r) {
            let t = `${e.layerId}\u0000${e.path}`,
              r = a.get(t);
            r || a.set(t, r = new Set()), r.add(e.kfId);
          }
          for (let [r, i] of a) {
            let [a, n] = r.split("\0"),
              o = cK(t, a),
              l = o ? c5(o, n) : void 0;
            if (!l) continue;
            l.animationEnabled = globalThis.AnimoiaMod.animated(l);
            let s = l.keyframes.filter(e => !i.has(e.id));
            0 === s.length && l.keyframes.length > 0 && (l.value = JSON.parse(JSON.stringify(tJ(l, e.currentTime))), "props.text.content" === n && o?.props.type === "text" && ag(o.props.text, e.currentTime)), l.keyframes = s, "props.text.content" === n && o?.props.type === "text" && ab(o.props.text);
          }
          let i = new Set(r.map(e => e.kfId));
          e.selectedKeyframes = e.selectedKeyframes.filter(e => !i.has(e.kfId)), dD(e);
        }));
      },
      setKeyframeTimes: (requests, followRef) => {
        if (!requests.length) return;
        dF(t().project);
        e(state => {
          const comp = cY(state.project),
            properties = new Set(),
            movedIds = new Set(),
            actual = [];
          for (const request of requests) {
            if (!Number.isFinite(request.time)) continue;
            const layer = cK(comp, request.layerId),
              prop = layer ? c5(layer, request.path) : null,
              key = prop?.keyframes.find(item => item.id === request.kfId);
            if (!key || tc(layer, comp)) continue;
            key.time = Math.max(0, Math.round(request.time * comp.fps) / comp.fps);
            properties.add(prop);
            movedIds.add(key.id);
            actual.push(request);
          }
          for (const prop of properties) {
            const selected = prop.keyframes.map((key, index) => ({
              key,
              index
            })).filter(({
              key
            }) => movedIds.has(key.id));
            if (selected.length > 1) {
              selected.sort((a, b) => a.key.time - b.key.time || a.index - b.index);
              let previous = -Infinity;
              for (const item of selected) {
                let frame = Math.round(item.key.time * comp.fps);
                if (frame <= previous) item.key.time = (frame = previous + 1) / comp.fps;
                previous = frame;
              }
            }
            prop.keyframes.sort((a, b) => a.time - b.time);
          }
          if (globalThis.AnimoiaMod.get('followDragged') && actual.length) {
            const matches = (a, b) => a && b && a.layerId === b.layerId && a.path === b.path && a.kfId === b.kfId,
              ref = actual.find(item => matches(item, followRef)) ?? actual.find(item => matches(item, state.selectedKeyframes[0])) ?? actual[0],
              layer = cK(comp, ref.layerId),
              key = c5(layer, ref.path)?.keyframes.find(item => item.id === ref.kfId);
            if (key) {
              modExtendTimeline(state, comp, key.time + 1 / comp.fps);
              state.isPlaying = false;
              state.currentTime = key.time;
            }
          }
          if (actual.length) dD(state);
        });
      },
      setKeyframeValues: r => {
        0 !== r.length && (dF(t().project), e(e => {
          let t = cY(e.project),
            a = new Map();
          for (let e of r) {
            let r = cK(t, e.layerId),
              i = r ? c5(r, e.path) : void 0,
              n = i?.keyframes.find(t => t.id === e.kfId);
            i && n && (n.value = "object" == typeof e.value && null !== e.value ? structuredClone(e.value) : e.value, a.set(i, cX(r, e.path)));
          }
          for (let [e, t] of a) cD(e, t);
          a.size && dD(e);
        }));
      },
      restoreKeyframeHandleAnchors: r => {
        0 !== r.length && (dF(t().project), e(e => {
          let t = cY(e.project),
            a = !1;
          for (let e of r) {
            let r = cK(t, e.layerId),
              i = r ? c5(r, e.path) : void 0;
            i && tt(i, e.anchors) && (cD(i, cX(r, e.path)), a = !0);
          }
          a && dD(e);
        }));
      },
      resolveKeyframeOverlaps: t => {
        0 !== t.length && e(e => {
          let r = cY(e.project),
            a = new Set(t.map(e => e.kfId)),
            i = !1,
            n = new Set();
          for (let e of t) {
            let t = cK(r, e.layerId),
              o = t ? c5(t, e.path) : void 0,
              l = o?.keyframes.find(t => t.id === e.kfId);
            if (!o || !l) continue;
            let s = o.keyframes.length;
            o.keyframes = o.keyframes.filter(e => a.has(e.id) || Math.abs(e.time - l.time) >= 1e-4), o.keyframes.length !== s && (i = !0), n.add(o);
          }
          for (let e of n) {
            let t = e.keyframes.length;
            e.keyframes = e.keyframes.filter((e, t, r) => {
              if (!a.has(e.id)) return !0;
              let i = r[t + 1];
              return !(i && a.has(i.id) && 1e-4 > Math.abs(i.time - e.time));
            }), e.keyframes.length !== t && (i = !0);
          }
          i && (e.selectedKeyframes = e.selectedKeyframes.filter(e => {
            let t = cK(r, e.layerId),
              a = t ? c5(t, e.path) : void 0;
            return a?.keyframes.some(t => t.id === e.kfId) ?? !1;
          }), dD(e));
        });
      },
      reverseKeyframeTimes: r => {
        r.length < 2 || (dF(t().project), e(e => {
          let t = cY(e.project),
            a = new Map();
          for (let e of r) {
            let t = `${e.layerId}\u0000${e.path}`,
              r = a.get(t);
            r || a.set(t, r = new Set()), r.add(e.kfId);
          }
          let i = !1;
          for (let [e, r] of a) {
            let [a, n] = e.split("\0"),
              o = cK(t, a),
              l = o ? c5(o, n) : void 0;
            if (!l) continue;
            let s = l.keyframes.filter(e => r.has(e.id));
            if (s.length < 2) continue;
            let p = 1 / 0,
              u = -1 / 0;
            for (let e of s) e.time < p && (p = e.time), e.time > u && (u = e.time);
            let c = p + u,
              d = e => ({
                x: 1 - e.x,
                y: 1 - e.y
              });
            for (let e of s) {
              e.time = c - e.time;
              let t = "bezier" === e.easing ? e.inHandle ?? pS : {
                  x: .667,
                  y: .667
                },
                r = "bezier" === e.easing ? e.outHandle ?? pP : {
                  x: .333,
                  y: .333
                };
              for (let a of [e, ...Object.values(e.channelHandles ?? {})]) {
                if (!a.inHandle && !a.outHandle) continue;
                let e = a.inHandle ?? t,
                  i = a.outHandle ?? r;
                a.inHandle = d(i), a.outHandle = d(e);
              }
              [e.spatialIn, e.spatialOut] = [e.spatialOut, e.spatialIn];
            }
            l.keyframes.sort((e, t) => e.time - t.time), i = !0;
          }
          i && dD(e);
        }));
      },
      moveKeyframe: (layerId, path, kfId, time) => t().setKeyframeTimes([{
        layerId,
        path,
        kfId,
        time
      }], {
        layerId,
        path,
        kfId
      }),
      setKeyframeEasing: (r, a, i, n, o, l) => {
        dF(t().project), e(e => {
          let t = cK(cY(e.project), r);
          if (!t) return;
          let s = c5(t, a);
          if (!s) return;
          let p = c6(t, a) ? "hold" : n;
          if (l?.limitToRange && "bezier" === p) {
            let r = {
              inHandle: o?.inHandle ?? pS,
              outHandle: o?.outHandle ?? pP
            };
            for (let e of pk(s.keyframes, i)) e.forEach((t, a) => {
              pI(s.keyframes[t], pR(a, e.length), r, l.custom ?? !1);
            });
            cD(s, cX(t, a)), dD(e);
            return;
          }
          for (let t of s.keyframes) {
            if (!i.includes(t.id)) continue;
            let n = dq(e, r, a);
            if (l?.channel && !n && "bezier" === p && "hold" !== t.easing) {
              t.channelHandles ??= {}, t.channelHandles[l.channel] = {
                inHandle: {
                  ...(o?.inHandle ?? {
                    x: .67,
                    y: 1
                  })
                },
                outHandle: {
                  ...(o?.outHandle ?? {
                    x: .33,
                    y: 0
                  })
                }
              }, l.handleMode ? (t.channelHandleModes ??= {}, t.channelHandleModes[l.channel] = l.handleMode) : !l.custom && t.channelHandleModes && delete t.channelHandleModes[l.channel], t.customEase = !0;
              continue;
            }
            delete t.channelHandles, delete t.channelHandleModes, "bezier" === p && l?.handleMode ? t.handleMode = l.handleMode : "bezier" === p && l?.custom || delete t.handleMode, t.easing = p, "bezier" === p ? (t.inHandle = {
              ...(o?.inHandle ?? {
                x: .67,
                y: 1
              })
            }, t.outHandle = {
              ...(o?.outHandle ?? {
                x: .33,
                y: 0
              })
            }, l?.custom ? t.customEase = !0 : delete t.customEase) : (delete t.inHandle, delete t.outHandle, delete t.customEase);
          }
          cD(s, cX(t, a)), dD(e);
        });
      },
      applyEasingPreset: (r, a) => {
        0 !== r.length && (dF(t().project), e(e => {
          let t = cY(e.project),
            i = new Map();
          for (let e of r) {
            let t = `${e.layerId}\u0000${e.path}`,
              r = i.get(t) ?? {
                layerId: e.layerId,
                path: e.path,
                ids: []
              };
            r.ids.push(e.kfId), i.set(t, r);
          }
          for (let e of i.values()) {
            let r = cK(t, e.layerId);
            if (!r || c6(r, e.path)) continue;
            let i = c5(r, e.path);
            if (i) {
              for (let t of pk(i.keyframes, e.ids)) t.forEach((e, r) => {
                u3(i.keyframes[e], a, pR(r, t.length));
              });
              cD(i, cX(r, e.path));
            }
          }
          dD(e);
        }));
      },
      addEffect: (r, a, i) => {
        dF(t().project), e(e => {
          let t = cY(e.project),
            n = cK(t, r);
          if (!n || tp(n, t.layers)) return;
          let o = sf.get(a);
          if (o && !p7(o, n, e.project.compositions, e.project.assets)) return;
          let l = cQ(n, t, i, e.currentTime),
            s = {
              id: at("fx"),
              effectId: a,
              enabled: !0,
              params: l
            };
          n.effects.push(s), n.effects = p6(n.effects), e.selectedEffectIds = [s.id], dD(e);
        });
      },
      duplicateEffects: (r, a) => {
        dF(t().project), e(e => {
          let t = cK(cY(e.project), r);
          if (!t) return;
          let i = t.effects.filter(e => a.includes(e.id) && "puppet" !== e.effectId),
            n = [],
            o = [];
          for (let e of i) {
            let r = JSON.parse(JSON.stringify(e));
            r.id = at("fx"), delete r.locked, r.name = dp(t, e.effectId) ?? void 0;
            let a = t.effects.findIndex(t => t.id === e.id);
            t.effects.splice(a + 1, 0, r), n.push(r.id), o.push([e.id, r.id]);
          }
          du(dc(e.project), o), n.length > 0 && (e.selectedEffectIds = n), dD(e);
        });
      },
      copyEffects: (e, r) => {
        let a = cK(cY(t().project), e);
        if (!a) return;
        let i = a.effects.filter(e => r.includes(e.id)),
          n = [];
        for (let e of r) {
          let t = aA(e);
          if (!t) continue;
          let r = aE(a, t);
          r && n.push(r);
        }
        if (0 === i.length && 0 === n.length) return;
        let o = t().project.uiState?.panelExpansion ?? {},
          l = new Set(i.map(e => e.id)),
          s = {};
        for (let [e, t] of Object.entries(o)) for (let r of l) if (e.includes(r)) {
          s[e] = t;
          break;
        }
        dl = {
          kind: "effects",
          effects: JSON.parse(JSON.stringify(i)),
          pinned: n,
          sourceLayerId: e,
          sourceLayer: JSON.parse(JSON.stringify(a)),
          expansion: s
        };
      },
      pasteEffects: r => {
        if (dl?.kind !== "effects" || 0 === r.length) return;
        let a = dl;
        dF(t().project), e(e => {
          let t = cY(e.project),
            i = !1;
          for (let n of r) {
            let r = cK(t, n);
            if (!r || tp(r, t.layers)) continue;
            let o = [];
            for (let l of a.effects) {
              let s = sf.get(l.effectId);
              if (!s || !p7(s, r, e.project.compositions, e.project.assets)) continue;
              let p = JSON.parse(JSON.stringify(l));
              p.id = at("fx"), delete p.locked, p.name = dp(r, l.effectId) ?? void 0, a.sourceLayer && a.sourceLayer.id !== n && pg([p], a.sourceLayer, r, t, e.project, e.currentTime), r.effects.push(p), o.push([l.id, p.id]), i = !0;
            }
            for (let e of a.pinned ?? []) aL(r, e.id) && aO(r, e) > 0 && (i = !0);
            r.effects = p6(r.effects), a.expansion && o.length > 0 && (a.sourceLayerId && o.push([a.sourceLayerId, n]), du(dc(e.project), o, a.expansion));
          }
          i && dD(e);
        });
      },
      applyEffectPreset: (r, a) => {
        0 !== r.length && 0 !== a.length && (dF(t().project), e(e => {
          let t = cY(e.project),
            i = !1,
            n = [];
          for (let o of r) {
            let r = cK(t, o);
            if (r) {
              for (let t of a) {
                let a = sf.get(t.effectId);
                if (!a || !p7(a, r, e.project.compositions, e.project.assets)) continue;
                let o = JSON.parse(JSON.stringify(t));
                o.id = at("fx"), delete o.locked, o.name = dp(r, t.effectId) ?? void 0, r.effects.push(o), n.push(o.id), i = !0;
              }
              r.effects = p6(r.effects);
            }
          }
          i && (e.selectedEffectIds = n, dD(e));
        }));
      },
      resetEffects: (r, a) => {
        dF(t().project), e(e => {
          let t = cY(e.project),
            i = cK(t, r);
          if (!i || tp(i, t.layers)) return;
          let n = !1;
          for (let e of a) {
            let r = aA(e);
            if (!r) continue;
            if ("shape" === r && "shape" === i.props.type) {
              ds(i, t) && (n = !0);
              continue;
            }
            let a = ap(i.props.type, t, {});
            aU(i, a, r) > 0 && (n = !0);
          }
          for (let r of i.effects) {
            if (!a.includes(r.id) || r.locked) continue;
            let o = sf.get(r.effectId);
            if (!o) continue;
            let l = {};
            for (let e of o.params) l[e.id] = {
              value: JSON.parse(JSON.stringify(e.default)),
              keyframes: []
            };
            let s = cQ(i, t, l, e.currentTime),
              p = "puppet" === r.effectId ? r.params.meshData?.value : null;
            for (let e of o.params) p && "meshData" === e.id || (r.params[e.id] = s[e.id]);
            if (p) {
              let t = new Map((p.pins ?? []).map(e => [e.id, {
                x: e.restX,
                y: e.restY
              }]));
              for (let a of Object.keys(r.params)) {
                if (!/^pin_\d+$/.test(a)) continue;
                let i = t.get(a);
                if (!i) continue;
                let n = r.params[a],
                  o = {
                    x: i.x,
                    y: i.y
                  };
                if (n.keyframes.length > 0) {
                  let t = n.keyframes.find(t => 1e-4 > Math.abs(t.time - e.currentTime));
                  t ? t.value = o : cW(n, !1, e.currentTime, o);
                } else n.value = o;
              }
            }
            if ("mesh-warp" === r.effectId) for (let e of Object.keys(r.params)) uq(e) && delete r.params[e];
            if (u0.has(r.effectId)) for (let e of Object.keys(r.params)) u2(e) && (r.params[e] = {
              value: 0,
              keyframes: []
            });
            n = !0;
          }
          n && dD(e);
        });
      },
      resetShape: r => {
        dF(t().project), e(e => {
          let t = cY(e.project),
            a = cK(t, r);
          a && ds(a, t) && dD(e);
        });
      },
      removeEffect: (r, a) => {
        dF(t().project), e(e => {
          let t = cK(cY(e.project), r);
          t && (t.effects = t.effects.filter(e => e.id !== a), dD(e));
        });
      },
      addPuppetPin: (r, a, i, n) => {
        let o = cK(cY(t().project), r);
        if (!o) return null;
        let l = o.effects.find(e => "puppet" === e.effectId),
          s = 0;
        if (l) for (let e of Object.keys(l.params)) {
          let t = /^pin_(\d+)$/.exec(e);
          t && (s = Math.max(s, Number(t[1])));
        }
        let p = `pin_${s + 1}`;
        return dF(t().project), e(e => {
          let t = cK(cY(e.project), r);
          if (!t) return;
          let o = t.effects.find(e => "puppet" === e.effectId);
          if (!o) {
            let r = sf.get("puppet");
            if (!r || !p7(r, t, e.project.compositions, e.project.assets)) return;
            let a = {};
            for (let e of r.params) a[e.id] = {
              value: JSON.parse(JSON.stringify(e.default)),
              keyframes: []
            };
            o = {
              id: at("fx"),
              effectId: "puppet",
              enabled: !0,
              params: a
            }, t.effects.push(o);
          }
          let l = {
              x: a.x,
              y: a.y
            },
            s = n ? {
              x: n.x,
              y: n.y
            } : {
              ...l
            },
            u = o.params.meshData?.value;
          u && Array.isArray(u.pins) && u.pins.push({
            id: p,
            restX: l.x,
            restY: l.y
          }), o.params[p] = {
            value: {
              ...s
            },
            keyframes: [{
              id: at("kf"),
              time: i,
              value: {
                ...s
              },
              easing: "linear"
            }]
          }, dD(e);
        }), p;
      },
      removePuppetPins: (r, a, i) => {
        dF(t().project), e(e => {
          let t = cK(cY(e.project), r),
            n = t?.effects.find(e => e.id === a);
          if (!n) return;
          for (let e of i) delete n.params[e];
          let o = n.params.meshData?.value;
          o && Array.isArray(o.pins) && (o.pins = o.pins.filter(e => !i.includes(e.id))), dD(e);
        });
      },
      initMeshWarpRect: (t, r, a) => {
        a.w > 1e-6 && a.h > 1e-6 && e(e => {
          let i = cK(cY(e.project), t),
            n = i?.effects.find(e => e.id === r);
          !n || "mesh-warp" !== n.effectId || uX(n.params.meshData?.value) || (n.params.meshData = {
            value: {
              x: a.x,
              y: a.y,
              w: a.w,
              h: a.h
            },
            keyframes: []
          }, dD(e));
        });
      },
      ensureMeshWarpParams: (r, a, i) => {
        0 !== i.length && (dF(t().project), e(e => {
          let t = cK(cY(e.project), r),
            n = t?.effects.find(e => e.id === a);
          if (!n || "mesh-warp" !== n.effectId) return;
          let o = !1;
          for (let e of i) uq(e.id) && !n.params[e.id] && (n.params[e.id] = {
            value: {
              x: e.value.x,
              y: e.value.y
            },
            keyframes: []
          }, o = !0);
          o && dD(e);
        }));
      },
      resetMeshWarpPoints: (r, a, i) => {
        dF(t().project), e(e => {
          let t = cK(cY(e.project), r),
            n = t?.effects.find(e => e.id === a);
          if (!n || "mesh-warp" !== n.effectId) return;
          let o = i ?? Object.keys(n.params),
            l = !1;
          for (let e of o) uq(e) && n.params[e] && (delete n.params[e], l = !0);
          l && dD(e);
        });
      },
      ensureAxisParams: (r, a, i) => {
        if (0 === i.length) return;
        let n = cK(cY(t().project), r)?.effects.find(e => e.id === a);
        n && u0.has(n.effectId) && (i.every(e => n.params[e]) || e(e => {
          let t = cK(cY(e.project), r),
            n = t?.effects.find(e => e.id === a);
          if (!n || !u0.has(n.effectId)) return;
          let o = !1;
          for (let e of i) u2(e) && !n.params[e] && (n.params[e] = {
            value: 0,
            keyframes: []
          }, o = !0);
          o && dD(e);
        }));
      },
      toggleEffect: (r, a) => {
        dF(t().project), e(e => {
          let t = cK(cY(e.project), r),
            i = t?.effects.find(e => e.id === a);
          i && (i.enabled = !i.enabled, dD(e));
        });
      },
      toggleEffectLock: (r, a) => {
        dF(t().project), e(e => {
          let t = cK(cY(e.project), r),
            i = t?.effects.find(e => e.id === a);
          i && (i.locked = !i.locked, dD(e));
        });
      },
      reorderEffect: (r, a, i) => {
        dF(t().project), e(e => {
          let t = cK(cY(e.project), r);
          if (!t) return;
          let n = t.effects.findIndex(e => e.id === a);
          if (-1 === n) return;
          let [o] = t.effects.splice(n, 1),
            l = p9(t.effects, p4(o), i);
          n === l ? t.effects.splice(n, 0, o) : (t.effects.splice(l, 0, o), dD(e));
        });
      },
      reorderEffects: (r, a, i) => {
        0 !== a.length && (dF(t().project), e(e => {
          let t = cK(cY(e.project), r);
          if (!t) return;
          let n = new Set(a),
            o = t.effects.filter(e => n.has(e.id));
          if (0 === o.length) return;
          let l = t.effects.filter(e => !n.has(e.id)),
            s = Array.from({
              length: 4
            }, () => []);
          for (let e of o) s[p4(e)].push(e);
          for (let e = 3; e >= 0; e--) {
            let t = s[e];
            t.length > 0 && l.splice(p9(l, e, i), 0, ...t);
          }
          t.effects = l, dD(e);
        }));
      },
      renameEffect: (r, a, i) => {
        dF(t().project), e(e => {
          let t = cK(cY(e.project), r),
            n = t?.effects.find(e => e.id === a);
          n && (n.name = pT(i), dD(e));
        });
      },
      selectedEffectIds: [],
      selectEffects: (t, r = !1) => e(e => {
        e.batchRename = null;
        let a = cY(e.project),
          i = new Set();
        for (let e of a.layers) if (tc(e, a)) for (let t of e.effects) i.add(t.id);
        let n = i.size > 0 ? t.filter(e => !i.has(e)) : t;
        if ("add" === r) {
          let t = new Set(e.selectedEffectIds);
          for (let e of n) t.add(e);
          e.selectedEffectIds = [...t];
        } else if (!0 === r || "toggle" === r) {
          let t = new Set(e.selectedEffectIds);
          for (let e of n) t.has(e) ? t.delete(e) : t.add(e);
          e.selectedEffectIds = [...t];
        } else e.selectedEffectIds = n;
      }),
      addAsset: r => {
        dF(t().project), e(e => {
          e.project.assets.push(r), dD(e);
        });
      },
      removeAsset: r => {
        dF(t().project), e(e => {
          e.project.assets = e.project.assets.filter(e => e.id !== r);
          let t = e => "image" === e.props.type ? e.props.image.assetId === r : "video" === e.props.type ? e.props.video.assetId === r : "audio" === e.props.type && e.props.audio.assetId === r;
          for (let r of e.project.compositions) {
            let a = new Set(r.layers.filter(t).map(e => e.id));
            if (0 === a.size) continue;
            let i = r.id === e.project.activeCompId ? e.currentTime : dk(e, r);
            for (let e of r.layers) !a.has(e.id) && e.parentId && a.has(e.parentId) && dr(r, e, i);
            r.layers = r.layers.filter(e => !a.has(e.id));
          }
          dD(e);
        });
      },
      renameAsset: (r, a) => {
        dF(t().project), e(e => {
          let t = e.project.assets.find(e => e.id === r);
          t && (t.name = pT(a)), dD(e);
        });
      },
      replaceAsset: (r, a) => {
        dF(t().project), e(e => {
          let t = e.project.assets.find(e => e.id === r);
          if (!t) return;
          let i = t.duration;
          Object.assign(t, a), t.duration !== i && p3(e.project), dD(e);
        });
      },
      setSequenceFps: (r, a) => {
        dF(t().project), e(e => {
          let t = e.project.assets.find(e => e.id === r);
          if (!t?.sequence) return;
          let i = Math.max(1, Math.min(120, a));
          for (let a of e.project.compositions) for (let e of a.layers) {
            if ("video" !== e.props.type || e.props.video.assetId !== r) continue;
            let a = e.props.video.tracking;
            a && (F(a, t.sequence.fps), a.fps = i);
          }
          t.sequence.fps = i, t.duration = t.sequence.sizes.length / i, p3(e.project), dD(e);
        });
      },
      removeUnusedAssets: () => {
        let r = t().project,
          a = new Set();
        for (let e of r.compositions) for (let t of e.layers) "image" === t.props.type ? a.add(t.props.image.assetId) : "video" === t.props.type ? a.add(t.props.video.assetId) : "audio" === t.props.type && a.add(t.props.audio.assetId);
        let i = r.assets.filter(e => !a.has(e.id)),
          n = new Set(r.assets.filter(e => a.has(e.id)).map(e => e.id)),
          o = new Set((r.folders ?? []).filter(e => {
            let t = r.assets.some(t => n.has(t.id) && t.folderId === e.id),
              a = r.compositions.some(t => t.folderId === e.id);
            return !t && !a;
          }).map(e => e.id)),
          l = i.length + o.size;
        return 0 === l ? 0 : (dF(r), e(e => {
          let t = new Set(i.map(e => e.id));
          e.project.assets = e.project.assets.filter(e => !t.has(e.id)), e.project.folders = (e.project.folders ?? []).filter(e => !o.has(e.id)), dD(e);
        }), l);
      },
      autosortProjectItems: () => {
        let r = t().project,
          a = e => "image" === e ? "Images" : "video" === e ? "Videos" : "Audio",
          i = {
            Images: pz.Blue,
            Videos: pz.Orange,
            Audio: pz.Green,
            Comps: pz.Pink
          },
          n = r.assets.filter(e => !e.folderId),
          o = r.compositions.filter(e => !e.folderId),
          l = n.length + o.length;
        return 0 === l ? 0 : (dF(r), e(e => {
          let t = e.project.folders ??= [],
            r = e => {
              let r = t.find(t => t.name === e);
              if (r) return r.labelColor ??= i[e], r.id;
              let a = {
                id: at("folder"),
                name: e,
                labelColor: i[e]
              };
              return t.push(a), a.id;
            };
          for (let t of e.project.assets) t.folderId || (t.folderId = r(a(t.type)));
          for (let t of e.project.compositions) t.folderId || (t.folderId = r("Comps"));
          dD(e);
        }), l);
      },
      createFolder: r => {
        dF(t().project);
        let a = {
          v: ""
        };
        return e(e => {
          let t = e.project.folders ??= [],
            i = r ?? "New Folder",
            n = i,
            o = 2;
          for (; t.some(e => e.name === n);) n = `${i} ${o++}`;
          let l = {
            id: at("folder"),
            name: n
          };
          t.push(l), a.v = l.id, dD(e);
        }), a.v;
      },
      renameFolder: (r, a) => {
        dF(t().project), e(e => {
          let t = e.project.folders?.find(e => e.id === r);
          t && (t.name = pT(a)), dD(e);
        });
      },
      deleteFolder: r => {
        dF(t().project), e(e => {
          for (let t of (e.project.folders = (e.project.folders ?? []).filter(e => e.id !== r), e.project.assets)) t.folderId === r && (t.folderId = null);
          for (let t of e.project.compositions) t.folderId === r && (t.folderId = null);
          dD(e);
        });
      },
      moveItemsToFolder: (r, a) => {
        dF(t().project), e(e => {
          let t = a && e.project.folders?.some(e => e.id === a) ? a : null;
          for (let a of e.project.assets) r.includes(a.id) && (a.folderId = t);
          for (let a of e.project.compositions) r.includes(a.id) && (a.folderId = t);
          dD(e);
        });
      },
      mergeProjectAsFolder: (r, a, i, n) => {
        dF(t().project);
        let o = at("folder");
        return e(e => {
          let t = e.project.folders ??= [],
            l = r,
            s = 2;
          for (; t.some(e => e.name === l);) l = `${r} ${s++}`;
          let p = {
            id: o,
            name: l,
            importKey: n
          };
          for (let r of (t.push(p), a)) e.project.compositions.push({
            ...r,
            folderId: p.id
          });
          for (let t of i) e.project.assets.push({
            ...t,
            folderId: p.id
          });
          dD(e);
        }), o;
      },
      addComposition: r => {
        dF(t().project), e(e => {
          e.project.compositions.push(r), dD(e);
        });
      },
      updateComp: r => {
        dF(t().project), e(e => {
          r(cY(e.project)), dD(e);
        });
      },
      updateCompById: (r, a) => {
        dF(t().project), e(e => {
          let t = cH(e.project, r);
          t && a(t), dD(e);
        });
      },
      createComp: (r = {}) => {
        dF(t().project);
        let a = {
          v: ""
        };
        return e(e => {
          let t = e.project.compositions.length,
            i = ac({
              name: r.name ?? `Comp ${t + 1}`,
              ...r
            });
          a.v = i.id, dC(e), e.project.compositions.push(i), e.project.activeCompId = i.id, e.openCompIds.includes(i.id) || e.openCompIds.push(i.id), e.selectedLayerIds = [], e.selectedKeyframes = [], e.currentTime = 0, dD(e);
        }), a.v;
      },
      deleteComp: r => {
        dF(t().project), e(e => {
          if (!(e.project.compositions.length <= 1)) {
            for (let t of (e.project.compositions = e.project.compositions.filter(e => e.id !== r), e.project.compositions)) {
              let a = new Set(t.layers.filter(e => "precomp" === e.props.type && e.props.precomp.compId === r).map(e => e.id));
              if (0 === a.size) continue;
              let i = t.id === e.project.activeCompId ? e.currentTime : dk(e, t);
              for (let e of t.layers) !a.has(e.id) && e.parentId && a.has(e.parentId) && dr(t, e, i);
              t.layers = t.layers.filter(e => !a.has(e.id));
            }
            if (e.openCompIds = e.openCompIds.filter(e => e !== r), 0 === e.openCompIds.length && (e.openCompIds = [e.project.compositions[0].id]), delete e.compTimes[r], e.project.activeCompId === r) {
              e.project.activeCompId = e.openCompIds[0], e.selectedLayerIds = [], e.selectedKeyframes = [];
              let t = cH(e.project, e.project.activeCompId);
              e.currentTime = t ? dk(e, t) : 0;
            }
            dD(e);
          }
        });
      },
      renameComp: (r, a) => {
        dF(t().project), e(e => {
          let t = cH(e.project, r);
          t && (t.name = pT(a)), dD(e);
        });
      },
      duplicateComp: r => {
        dF(t().project);
        let a = {
          v: ""
        };
        return e(e => {
          let t = cH(e.project, r);
          if (!t) return;
          let i = JSON.parse(JSON.stringify(t));
          for (let r of (i.id = at("comp"), i.name = c$(t.name, e.project.compositions.map(e => e.name)), i.layers)) for (let e of (r.id = at("layer"), r.effects)) e.id = at("fx");
          a.v = i.id, dC(e);
          let n = e.project.compositions.findIndex(e => e.id === r);
          e.project.compositions.splice(n + 1, 0, i), e.project.activeCompId = i.id, e.openCompIds.includes(i.id) || e.openCompIds.push(i.id), e.selectedLayerIds = [], e.selectedKeyframes = [], e.currentTime = 0, dD(e);
        }), a.v;
      },
      setActiveComp: t => e(e => {
        let r = cH(e.project, t);
        r && (dC(e), e.project.activeCompId = t, e.openCompIds.includes(t) || e.openCompIds.push(t), e.selectedLayerIds = [], e.selectedKeyframes = [], e.currentTime = dk(e, r), dD(e));
      }),
      openComp: (t, r) => e(e => {
        let a = cH(e.project, t);
        a && (dC(e), e.openCompIds.includes(t) || e.openCompIds.push(t), e.project.activeCompId = t, e.selectedLayerIds = [], e.selectedKeyframes = [], e.currentTime = "number" == typeof r && Number.isFinite(r) ? ck(a, r) : dk(e, a), e.compTimes[t] = e.currentTime, dD(e));
      }),
      closeComp: t => e(e => {
        if (!(e.openCompIds.length <= 1) && (dC(e), e.openCompIds = e.openCompIds.filter(e => e !== t), e.project.activeCompId === t)) {
          e.project.activeCompId = e.openCompIds[e.openCompIds.length - 1], e.selectedLayerIds = [], e.selectedKeyframes = [];
          let t = cH(e.project, e.project.activeCompId);
          e.currentTime = t ? dk(e, t) : 0;
        }
      }),
      precompose: (r, a) => {
        if (0 === r.length) return;
        dF(t().project);
        let i = a?.duration ?? "match",
          n = a?.mode === "leave" && 1 === r.length,
          o = {
            v: ""
          };
        return e(e => {
          let t = cY(e.project),
            l = t.layers.filter(e => r.includes(e.id));
          if (0 === l.length) return;
          if (n) {
            let r = l[0],
              i = pe(r, t, e.project, e.currentTime),
              n = pt(r, e.currentTime),
              s = "audio" === r.props.type,
              p = s ? t.width : Math.max(2, Math.round(i.x)),
              u = s ? t.height : Math.max(2, Math.round(i.y)),
              c = ac({
                name: a?.name ?? `${r.name} Comp`,
                width: p,
                height: u,
                fps: t.fps,
                duration: t.duration
              });
            c.bgColor = {
              r: 0,
              g: 0,
              b: 0,
              a: 0
            };
            let d = JSON.parse(JSON.stringify(r));
            d.id = at("layer");
            let f = e => {
              let t = sf.get(e.effectId);
              return t?.textOnly === !0 || t?.pathOnly === !0;
            };
            d.effects = r.effects.filter(f), r.effects = r.effects.filter(e => !f(e));
            let m = "audio" === d.props.type ? d.props.audio : "video" === d.props.type ? d.props.video : "precomp" === d.props.type ? d.props.precomp : null;
            m && Object.assign(m, al()), d.parentId = null, d.blendMode = "normal", d.solo = !1, d.locked = !1, d.visible = !0, delete d.preSolo, d.transform = as(aa(p / 2 - n.x, u / 2 - n.y)), c.layers = [d], e.project.compositions.push(c), o.v = c.id, r.type = "precomp", r.name = c.name;
            let h = "audio" === r.props.type ? r.props.audio : "video" === r.props.type ? r.props.video : "precomp" === r.props.type ? r.props.precomp : null,
              y = al();
            h && (h.volume && (y.volume = JSON.parse(JSON.stringify(h.volume))), h.bass && (y.bass = JSON.parse(JSON.stringify(h.bass))), h.treble && (y.treble = JSON.parse(JSON.stringify(h.treble)))), r.props = {
              type: "precomp",
              precomp: {
                compId: c.id,
                timeOffset: r.inPoint,
                ...y
              }
            }, px(r, aa(-n.x, -n.y)), e.selectedLayerIds = [r.id], dD(e);
            return;
          }
          let s = Math.min(...l.map(e => t.layers.findIndex(t => t.id === e.id))),
            p = new Set(l.map(e => e.id));
          for (let r of t.layers) r.parentId && p.has(r.id) !== p.has(r.parentId) && dr(t, r, e.currentTime);
          let u = 1 / t.fps,
            c = t.duration,
            d = 0;
          if ("trim" === i) {
            let e = Math.min(...l.map(e => e.inPoint));
            c = Math.max(u, Math.max(...l.map(e => e.outPoint)) - e), d = e;
          }
          let f = t.width,
            m = t.height,
            h = aa(0, 0),
            y = ac({
              name: a?.name ?? `${t.name} Precomp`,
              width: f,
              height: m,
              fps: t.fps,
              duration: c
            });
          for (let e of (y.bgColor = {
            r: 0,
            g: 0,
            b: 0,
            a: 0
          }, l)) 0 !== d && dy(e, -d);
          y.layers = l, e.project.compositions.push(y), o.v = y.id, t.layers = t.layers.filter(e => !p.has(e.id));
          let g = (e, t) => {
            for (let r of e) ("connector" === r.props.type || "convexHull" === r.props.type) && (r.props.shape.layerIds = r.props.shape.layerIds.filter(t));
          };
          g(y.layers, e => p.has(e)), g(t.layers, e => !p.has(e));
          let x = ap("precomp", t, {
            name: y.name,
            compId: y.id
          });
          x.transform = {
            ...as(aa(h.x + f / 2, h.y + m / 2))
          }, x.inPoint = d, x.outPoint = d + c;
          let v = Math.max(0, Math.min(s, t.layers.length));
          t.layers.splice(v, 0, x), e.selectedLayerIds = [x.id], dD(e);
        }), o.v;
      },
      precomposeDialogLayerIds: null,
      openPrecomposeDialog: t => e(e => {
        0 !== t.length && (e.isPlaying = !1, e.precomposeDialogLayerIds = t);
      }),
      closePrecomposeDialog: () => e(e => void (e.precomposeDialogLayerIds = null)),
      addCompAsLayer: r => {
        let a = t(),
          i = cY(a.project);
        if (r === i.id || cZ(a.project, i.id, r)) return;
        dF(a.project);
        let n = {
          v: ""
        };
        return e(e => {
          let t = cY(e.project),
            a = cH(e.project, r);
          if (!a) return;
          let i = ap("precomp", t, {
            name: a.name,
            compId: a.id
          });
          i.outPoint = i.inPoint + a.duration, n.v = i.id, t.layers.splice(cV(t.layers), 0, i), e.selectedLayerIds = [i.id], modExtendToClips(e, t), dD(e);
        }), n.v;
      },
      replaceLayerSource: (r, a) => {
        let i = t(),
          n = cY(i.project),
          o = cK(n, r);
        if (!o || tc(o, n)) return !1;
        if ("comp" === a.kind) {
          if ("precomp" !== o.props.type || o.props.precomp.compId === a.id || a.id === n.id || cZ(i.project, n.id, a.id) || !cH(i.project, a.id)) return !1;
        } else {
          let e = i.project.assets.find(e => e.id === a.id);
          if (!e || e.type !== o.props.type) return !1;
          let t = o.props;
          if ("image" === t.type && t.image.assetId === a.id || "video" === t.type && t.video.assetId === a.id || "audio" === t.type && t.audio.assetId === a.id) return !1;
        }
        dF(i.project);
        let l = !1;
        return e(e => {
          let t,
            i,
            n = cY(e.project),
            o = cK(n, r);
          if (!o) return;
          let s = o.props;
          if ("comp" === a.kind && "precomp" === s.type) {
            t = cH(e.project, s.precomp.compId)?.name;
            let r = cH(e.project, a.id);
            i = r?.name, s.precomp.compId = a.id;
          } else {
            if ("asset" !== a.kind) return;
            let r = e.project.assets.find(e => e.id === a.id);
            if (!r) return;
            if (i = r.name, "image" === s.type) t = e.project.assets.find(e => e.id === s.image.assetId)?.name, s.image.assetId = a.id;else if ("video" === s.type) t = e.project.assets.find(e => e.id === s.video.assetId)?.name, s.video.assetId = a.id;else {
              if ("audio" !== s.type) return;
              t = e.project.assets.find(e => e.id === s.audio.assetId)?.name, s.audio.assetId = a.id;
            }
          }
          i && t && o.name === t && (o.name = i), p5(o, e.project, 1 / n.fps), l = !0, dD(e);
        }), l;
      },
      clampLayersToSources: () => {
        let r = t();
        p3(JSON.parse(JSON.stringify(r.project))) && (dF(r.project), e(e => {
          p3(e.project), dD(e);
        }));
      },
      toggleTimeRemap: r => {
        let a = cY(t().project),
          i = e => "audio" === e.props.type ? e.props.audio : "video" === e.props.type ? e.props.video : "precomp" === e.props.type ? e.props.precomp : null,
          n = r.map(e => cK(a, e)).filter(e => !!e && ("audio" === e.props.type || "video" === e.props.type || "precomp" === e.props.type));
        if (0 === n.length) return;
        let o = n.some(e => !i(e)?.timeRemap);
        dF(t().project), e(e => {
          let t = cY(e.project);
          for (let a of r) {
            let r,
              n = cK(t, a),
              l = n ? i(n) : null;
            if (!n || !l) continue;
            if (!o) {
              delete l.timeRemap;
              continue;
            }
            if (l.timeRemap) continue;
            let s = "startTime" in l ? l.startTime : l.timeOffset;
            if ("compId" in l) {
              let t = e.project.compositions.find(e => e.id === l.compId);
              r = t?.duration;
            } else if ("assetId" in l) {
              let t = e.project.assets.find(e => e.id === l.assetId);
              r = t?.duration;
            }
            let p = n.inPoint - s,
              u = r ?? s + (n.outPoint - n.inPoint);
            l.timeRemap = {
              value: s,
              keyframes: [{
                id: at("kf"),
                time: p,
                value: 0,
                easing: "linear"
              }, {
                id: at("kf"),
                time: p + u,
                value: u,
                easing: "linear"
              }]
            };
          }
          dD(e);
        });
      },
      freezeFrame: r => {
        let a = cY(t().project),
          i = e => "audio" === e.props.type ? e.props.audio : "video" === e.props.type ? e.props.video : "precomp" === e.props.type ? e.props.precomp : null;
        0 !== r.map(e => cK(a, e)).filter(e => !!e && ("audio" === e.props.type || "video" === e.props.type || "precomp" === e.props.type)).length && (dF(t().project), e(e => {
          let t = cY(e.project),
            a = e.currentTime;
          for (let e of r) {
            let r = cK(t, e),
              n = r ? i(r) : null;
            if (!r || !n) continue;
            let o = "startTime" in n ? n.startTime : n.timeOffset,
              l = n.timeRemap ? Math.max(0, tJ(n.timeRemap, a)) : Math.max(0, a - r.inPoint + o);
            n.timeRemap = {
              value: l,
              keyframes: [{
                id: at("kf"),
                time: a,
                value: l,
                easing: "hold"
              }]
            };
          }
          dD(e);
        }));
      },
      setTimelineViewport: (compId, end, span) => {
        const state = t(),
          comp = cH(state.project, compId);
        if (!comp || state.project.activeCompId !== compId || !Number.isFinite(end) || end <= 0) return;
        const aligned = Math.ceil(end * comp.fps - 1e-7) / comp.fps,
          old = state.modTimelineViewport;
        if (old?.compId === compId && old.end === aligned && old.span === span) return;
        e(draft => {
          draft.modTimelineViewport = {
            compId,
            end: aligned,
            span: Number.isFinite(span) && span > 0 ? span : 1 / comp.fps
          };
          if (draft.isPlaying && draft.modTimelinePlayback?.compId === compId) draft.modTimelinePlayback.endFloor = Math.max(draft.modTimelinePlayback.endFloor, aligned);
        });
      },
      getTimelinePreviewEnd: (compId, requested) => {
        const state = t(),
          comp = cH(state.project, compId ?? state.project.activeCompId);
        return comp ? modTimelinePreviewEnd(state, comp, requested) : 0;
      },
      getTimelinePlaybackRange: compId => {
        const state = t(),
          comp = cH(state.project, compId ?? state.project.activeCompId);
        return comp ? modTimelinePlaybackRange(state, comp) : {
          start: 0,
          end: 0
        };
      },
      seekTimeline: time => {
        if (!Number.isFinite(time)) return;
        e(state => {
          const comp = cY(state.project),
            target = Math.max(0, Math.round(time * comp.fps) / comp.fps);
          modTimelineNoteNavigation(state, comp, target);
          state.currentTime = target;
          if (state.isPlaying) {
            const area = modTimelineLimitedArea(state, comp);
            state.modTimelinePlayback = {
              compId: comp.id,
              endFloor: modTimelinePreviewEnd(state, comp, target),
              useArea: !!area && target >= area.start && target < area.end
            };
          }
        });
      },
      setTime: time => {
        if (!Number.isFinite(time)) return;
        e(state => {
          const comp = cY(state.project);
          if (!state.isPlaying) modTimelineNoteNavigation(state, comp, time);
          state.currentTime = Math.max(0, Math.min(time, cT(modTimelinePreviewEnd(state, comp, time), comp.fps)));
        });
      },
      setPlaying: playing => {
        e(state => {
          if (!playing) {
            state.isPlaying = false;
            state.modTimelinePlayback = null;
            return;
          }
          const comp = cY(state.project),
            area = modTimelineLimitedArea(state, comp),
            end = modTimelinePreviewEnd(state, comp, state.currentTime),
            useArea = !!area && state.currentTime >= area.start && state.currentTime < area.end;
          state.modTimelinePlayback = {
            compId: comp.id,
            endFloor: end,
            useArea
          };
          state.isPlaying = true;
        });
      },
      selectLayers: (t, r = !1) => e(e => {
        e.batchRename = null;
        let a = cY(e.project),
          i = t.filter(e => {
            let t = cK(a, e);
            return !t || !tc(t, a);
          });
        if ("add" === r) {
          let t = new Set(e.selectedLayerIds);
          for (let e of i) t.add(e);
          e.selectedLayerIds = [...t];
        } else if (!0 === r || "toggle" === r) {
          let t = new Set(e.selectedLayerIds);
          for (let e of i) t.has(e) ? t.delete(e) : t.add(e);
          e.selectedLayerIds = [...t];
        } else e.selectedLayerIds = i;
        const focused = e.selectedLayerIds.length ? cK(a, e.selectedLayerIds[e.selectedLayerIds.length - 1]) : null;
        if (focused) e.modTimelineClipboardTarget = {
          compId: a.id,
          id: modTrackOf(focused)
        };
        if (e.colorEditor?.layerId && !e.selectedLayerIds.includes(e.colorEditor.layerId)) {
          let t = cY(e.project),
            r = cK(t, e.colorEditor.layerId),
            a = e.selectedLayerIds.map(e => cK(t, e)).find(Boolean);
          e.colorEditor = r && a ? u8(e.colorEditor, r, a) : null;
        }
        let n = new Set(e.selectedLayerIds);
        e.selectedKeyframes = e.selectedKeyframes.filter(e => n.has(e.layerId)), e.selectedPropertyRows = e.selectedPropertyRows.filter(e => n.has(e.layerId)), e.selectedEffectIds = [], null !== e.maskEditPrevTool && (e.activeTool = e.maskEditPrevTool, e.maskEditPrevTool = null, e.penTarget = null, e.penDrawing = !1), !e.penTarget || e.penDrawing || e.selectedLayerIds.includes(e.penTarget.layerId) || (e.penTarget = null);
      }),
      selectKeyframes: (t, r = !1, a = !1) => e(e => {
        let i = cY(e.project),
          n = t.filter(e => {
            let t = cK(i, e.layerId);
            return !t || !tc(t, i);
          }),
          o = a ? new Set([...e.selectedKeyframes, ...e.selectedPropertyRows].map(e => e.layerId)) : null;
        if (r) {
          let t = new Map(e.selectedKeyframes.map(e => [E(e), e]));
          for (let e of n) {
            let r = E(e);
            t.has(r) ? t.delete(r) : t.set(r, e);
          }
          e.selectedKeyframes = [...t.values()];
        } else e.selectedKeyframes = n, a && (e.selectedPropertyRows = []);
        let l = new Set([...e.selectedKeyframes, ...e.selectedPropertyRows].map(e => e.layerId)),
          s = e.selectedLayerIds;
        o && (s = s.filter(e => !o.has(e) || l.has(e))), l.size > 0 && (s = [...new Set([...s, ...l])]), e.selectedLayerIds = s;
        if (globalThis.AnimoiaMod.get("seekSelected") && n.length === 1) {
          let ref = n[0],
            layer = cK(i, ref.layerId),
            kf = layer && c5(layer, ref.path)?.keyframes.find(x => x.id === ref.kfId);
          kf && (e.currentTime = ck(i, kf.time));
        }
      }),
      clearKeyframeSelection: () => e(e => {
        e.selectedKeyframes.length > 0 && (e.selectedKeyframes = []), e.selectedPropertyRows.length > 0 && (e.selectedPropertyRows = []);
      }),
      setSelectedPropertyRows: t => e(e => {
        let r = cY(e.project),
          a = t.filter(e => {
            let t = cK(r, e.layerId);
            return !t || !tc(t, r);
          });
        e.selectedPropertyRows = a;
        let i = a.map(e => e.layerId);
        i.length > 0 && (e.selectedLayerIds = [...new Set([...e.selectedLayerIds, ...i])]);
      }),
      toggleExpanded: t => e(e => {
        let r = e.selectedLayerIds.includes(t) ? e.selectedLayerIds : [t],
          a = !e.expandedLayerIds.includes(t);
        for (let t of r) {
          let r = e.expandedLayerIds.indexOf(t);
          a && -1 === r ? e.expandedLayerIds.push(t) : a || -1 === r || e.expandedLayerIds.splice(r, 1), delete e.revealFilters[t];
        }
      }),
      revealFilters: {},
      revealProperties: (t, r) => e(e => {
        let a = r.join("|"),
          i = t.every(t => e.expandedLayerIds.includes(t) && (e.revealFilters[t]?.join("|") ?? "") === a);
        for (let a of t) {
          let t = e.expandedLayerIds.indexOf(a);
          i ? (-1 !== t && e.expandedLayerIds.splice(t, 1), delete e.revealFilters[a]) : (-1 === t && e.expandedLayerIds.push(a), e.revealFilters[a] = r);
        }
      }),
      revealAnimated: t => e(e => {
        let r = t.every(t => e.expandedLayerIds.includes(t) && !e.revealFilters[t]);
        for (let a of t) {
          let t = e.expandedLayerIds.indexOf(a);
          r ? -1 !== t && e.expandedLayerIds.splice(t, 1) : (-1 === t && e.expandedLayerIds.push(a), delete e.revealFilters[a]);
        }
      }),
      collapseLayers: t => e(e => {
        for (let r of t) {
          let t = e.expandedLayerIds.indexOf(r);
          -1 !== t && e.expandedLayerIds.splice(t, 1), delete e.revealFilters[r];
        }
      }),
      scaleUnlinkedIds: [],
      toggleScaleLink: (t, r = "transform.scale") => e(e => {
        let a = dH(t, r),
          i = e.scaleUnlinkedIds.indexOf(a);
        -1 === i ? e.scaleUnlinkedIds.push(a) : e.scaleUnlinkedIds.splice(i, 1);
      }),
      undo: () => {
        if (dE) return;
        let r = dx.pop();
        r && (dv.push(dR(t().project)), dS = !1, db = !0, e(e => {
          let t = JSON.parse(r);
          e.project = t.project, e.modPropertyCursors = t.propertyCursors ?? {}, e.modPropertyHistoryHead = t.propertyHistoryHead ?? 0, t.workAreas && (e.workAreas = t.workAreas), dj(e), dX(e), d_(e, e.project.activeCompId), dD(e);
        }), db = !1);
      },
      redo: () => {
        if (dE) return;
        let r = dv.pop();
        r && (dx.push(dR(t().project)), dx.length > 60 && dx.shift(), dS = !1, db = !0, e(e => {
          let t = JSON.parse(r);
          e.project = t.project, e.modPropertyCursors = t.propertyCursors ?? {}, e.modPropertyHistoryHead = t.propertyHistoryHead ?? 0, t.workAreas && (e.workAreas = t.workAreas), dj(e), dX(e), d_(e, e.project.activeCompId), dD(e);
        }), db = !1);
      }
    }), (e, t, r) => (r.setState = (t, r, ...a) => e("function" == typeof t ? eY(t) : t, r, ...a), a(r.setState, t))));
  dJ.subscribe(e => {
    e.textEditLayerId && !e.selectedLayerIds.includes(e.textEditLayerId) && dJ.setState({
      textEditLayerId: null,
      textEditSelection: null
    });
  });
}
