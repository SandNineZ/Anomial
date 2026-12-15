// Recovered factory; IDs 38589. Original names not inferred.
// Bundle: out/_next/static/chunks/2murlons8pp8y.js
e => {
  "use strict";

  let t = new Set(["exposure", "brightness-contrast", "hue-saturation"]);
  e.s(["arraySourceEffectIndex", 0, function (e) {
    for (let i = 0; i < e.length; i++) {
      var r;
      if ("linear-array" === (r = e[i].effectId) || "radial-array" === r || "path-array" === r || "transform-fx" === r || "tile-edges" === r) return i;
      if (!t.has(e[i].effectId)) break;
    }
    return -1;
  }, "arraySourcePad", 0, function (e, t, r, i) {
    if (![...Object.values(e), t, r, i.x, i.y].every(Number.isFinite)) return null;
    let n = e.maxX - e.minX,
      a = e.maxY - e.minY;
    if (n <= 0 || a <= 0 || n + 4 > t || a + 4 > r) return null;
    let o = e.minX + i.x >= 2 && e.maxX + i.x <= t - 2,
      s = e.minY + i.y >= 2 && e.maxY + i.y <= r - 2;
    return o && s ? null : {
      x: o ? i.x : Math.round((t - n) / 2 - e.minX),
      y: s ? i.y : Math.round((r - a) / 2 - e.minY)
    };
  }]);
}
