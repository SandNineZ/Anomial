// Recovered factory; IDs 96785. Original names not inferred.
// Bundle: out/_next/static/chunks/2murlons8pp8y.js
e => {
  "use strict";

  function t() {
    try {
      let e = localStorage.getItem("animoia-system-ram-gb");
      if (e) {
        let t = Number(e);
        if (Number.isFinite(t) && t > 0) return Math.round(t);
      }
    } catch {}
    try {
      let e = globalThis.process,
        t = e?.getSystemMemoryInfo?.().total;
      if ("number" == typeof t && t > 0) return Math.round(t / 1048576);
    } catch {}
    let e = globalThis.animoia?.systemRamGb;
    if ("number" == typeof e && e > 0) return Math.round(e);
    let t = navigator.deviceMemory;
    return "number" == typeof t && t > 0 ? Math.round(t) : 8;
  }
  function r(e, t) {
    return Math.max(3, Math.min(Math.max(3, t - 1), Math.round(e)));
  }
  let i = null,
    n = !1;
  function a() {
    if (n) return;
    let e = globalThis.animoia?.getGpuVramGb;
    "function" == typeof e && (n = !0, e().then(e => {
      "number" == typeof e && Number.isFinite(e) && e > 0 && (i = e, window.dispatchEvent(new CustomEvent("animoia:gpu-memory-detected", {
        detail: e
      })));
    }).catch(() => {}));
  }
  function o() {
    try {
      let e = localStorage.getItem("animoia-gpu-vram-gb");
      if (e) {
        let t = Number(e);
        if (Number.isFinite(t) && t > 0) return t;
      }
    } catch {}
    let e = u();
    return null !== e ? e : (a(), i);
  }
  a();
  let s = "animoia-gpu-vram-manual-gb";
  function l(e) {
    return Number.isFinite(e) ? Math.max(1, Math.min(128, Math.round(e))) : 1;
  }
  function u() {
    try {
      let e = localStorage.getItem(s);
      if (null === e) return null;
      let t = Number(e);
      if (!Number.isFinite(t) || t <= 0) return null;
      return l(t);
    } catch {
      return null;
    }
  }
  let f = "animoia-gpu-cache-percent";
  function h(e) {
    return Number.isFinite(e) ? Math.max(10, Math.min(50, Math.round(e))) : 25;
  }
  function c() {
    try {
      let e = localStorage.getItem(f);
      if (null !== e) return h(Number(e));
    } catch {}
    return 25;
  }
  let d = "animoia-snapshot-dir",
    p = "animoia-render-dir",
    m = "animoia-presets-dir",
    y = "animoia:presets-dir-changed",
    g = "animoia-adaptive-preview",
    b = "animoia-adaptive-preview-floor",
    v = "animoia-adaptive-preview-sensitivity",
    x = "animoia:adaptive-preview-changed",
    w = [{
      label: "Half",
      scale: .5
    }, {
      label: "Third",
      scale: 1 / 3
    }, {
      label: "Quarter",
      scale: .25
    }, {
      label: "Eighth",
      scale: .125
    }];
  function _(e) {
    if (!Number.isFinite(e)) return .25;
    let t = w[0].scale;
    for (let r of w) Math.abs(r.scale - e) < Math.abs(t - e) && (t = r.scale);
    return t;
  }
  function S(e) {
    return Number.isFinite(e) ? Math.min(400, Math.max(25, Math.round(e))) : 70;
  }
  function M() {
    try {
      window.dispatchEvent(new CustomEvent(x));
    } catch {}
  }
  let E = null,
    A = "animoia-learned-cache-cap-bytes";
  function T() {
    let e,
      r = !1;
    try {
      let t = localStorage.getItem("animoia-cache-cap-gb"),
        i = t ? Number(t) : NaN;
      e = (r = Number.isFinite(i) && i > 0) ? 0x40000000 * i : 0;
    } catch {
      r = !1, e = 0;
    }
    if (!r) {
      let r = c() / 100,
        i = u(),
        n = o();
      e = (null !== i ? i : null !== n ? n < 1 ? Math.max(n, Math.min(2, t() / 4)) : n : globalThis.animoia?.platform === "darwin" ? Math.max(2, .6 * t()) : !function () {
        try {
          let e = globalThis.process;
          if ("function" == typeof e?.getSystemMemoryInfo) return !0;
        } catch {}
        return "number" == typeof globalThis.animoia?.systemRamGb;
      }() ? 4 : Math.min(8, Math.max(2, t() / 2))) * r * 0x40000000;
    }
    return Math.min(e, function () {
      try {
        let e = Number(localStorage.getItem(A));
        if (Number.isFinite(e) && e > 0) return e;
      } catch {}
      return 1 / 0;
    }());
  }
  e.s(["ADAPTIVE_FLOORS", 0, w, "ADAPTIVE_PREVIEW_EVENT", 0, x, "DEFAULT_GPU_CACHE_PERCENT", 0, 25, "DEFAULT_MANUAL_VRAM_GB", 0, 4, "MAX_ADAPTIVE_SENSITIVITY", 0, 400, "MAX_GPU_CACHE_PERCENT", 0, 50, "MAX_MANUAL_GPU_VRAM_GB", 0, 128, "MIN_ADAPTIVE_SENSITIVITY", 0, 25, "MIN_GPU_CACHE_PERCENT", 0, 10, "MIN_MANUAL_GPU_VRAM_GB", 0, 1, "PRESETS_DIR_EVENT", 0, y, "clampAdaptiveFloor", 0, _, "clampAdaptiveSensitivity", 0, S, "clampGpuCachePercent", 0, h, "clampManualGpuVramGb", 0, l, "frameCacheBudgetBytes", 0, function () {
    let e = T();
    if (null !== o()) return e;
    let i = t();
    return Math.min(e, Math.max(0x30000000, (i - function (e = t()) {
      try {
        let t = localStorage.getItem("animoia-memory");
        if (t) {
          let i = JSON.parse(t);
          if ("number" == typeof i.reservedGb) return r(i.reservedGb, e);
        }
      } catch {}
      return r(Math.round(e / 4), e);
    }(i)) / 2 * 0x40000000));
  }, "getDetectedGpuVramGb", 0, function () {
    return a(), i;
  }, "getFrameCacheAllocationBytes", 0, T, "getManualGpuVramGb", 0, u, "getSavedAdaptiveFloor", 0, function () {
    try {
      let e = localStorage.getItem(b);
      if (null !== e) return _(Number(e));
    } catch {}
    return .25;
  }, "getSavedAdaptivePreview", 0, function () {
    try {
      return "0" !== localStorage.getItem(g);
    } catch {
      return !0;
    }
  }, "getSavedAdaptiveSensitivity", 0, function () {
    try {
      let e = localStorage.getItem(v);
      if (null !== e) return S(Number(e));
    } catch {}
    return 70;
  }, "getSavedGpuCachePercent", 0, c, "getSavedPresetsDir", 0, function () {
    try {
      return localStorage.getItem(m) ?? "";
    } catch {
      return "";
    }
  }, "getSavedRenderDir", 0, function () {
    try {
      return localStorage.getItem(p) ?? "";
    } catch {
      return "";
    }
  }, "getSavedSnapshotDir", 0, function () {
    try {
      return localStorage.getItem(d) ?? "";
    } catch {
      return "";
    }
  }, "getSnapshotDirHandle", 0, function () {
    return E;
  }, "noteGpuContextLoss", 0, function (e) {
    if (!Number.isFinite(e) || e <= 0) return;
    let t = Math.max(0x30000000, Math.floor(.75 * e));
    try {
      let r = Number(localStorage.getItem(A)),
        i = Number.isFinite(r) && r > 0 ? Math.min(r, t) : t;
      localStorage.setItem(A, String(i)), console.error(`[v0] GPU context lost at ${(e / 0x40000000).toFixed(2)} GB cached — learned cache cap: ${(i / 0x40000000).toFixed(2)} GB`);
    } catch {}
  }, "saveAdaptiveFloor", 0, function (e) {
    try {
      localStorage.setItem(b, String(_(e)));
    } catch {}
    M();
  }, "saveAdaptivePreview", 0, function (e) {
    try {
      localStorage.setItem(g, e ? "1" : "0");
    } catch {}
    M();
  }, "saveAdaptiveSensitivity", 0, function (e) {
    try {
      localStorage.setItem(v, String(S(e)));
    } catch {}
    M();
  }, "saveGpuCachePercent", 0, function (e) {
    try {
      localStorage.setItem(f, String(h(e)));
    } catch {}
  }, "saveManualGpuVramGb", 0, function (e) {
    try {
      if (null === e) return void localStorage.removeItem(s);
      localStorage.setItem(s, String(l(e))), localStorage.removeItem(A);
    } catch {}
  }, "savePresetsDir", 0, function (e) {
    try {
      let t = e.trim();
      t ? localStorage.setItem(m, t) : localStorage.removeItem(m);
    } catch {}
    try {
      window.dispatchEvent(new CustomEvent(y));
    } catch {}
  }, "saveRenderDir", 0, function (e) {
    try {
      let t = e.trim();
      t ? localStorage.setItem(p, t) : localStorage.removeItem(p);
    } catch {}
  }, "saveSnapshotDir", 0, function (e) {
    try {
      let t = e.trim();
      t ? localStorage.setItem(d, t) : localStorage.removeItem(d);
    } catch {}
  }, "setSnapshotDirHandle", 0, function (e) {
    E = e;
  }]);
}
