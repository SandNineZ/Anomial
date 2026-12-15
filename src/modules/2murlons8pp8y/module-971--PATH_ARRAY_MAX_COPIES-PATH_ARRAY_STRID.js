// Recovered factory; IDs 971. Original names not inferred.
// Bundle: out/_next/static/chunks/2murlons8pp8y.js
e => {
  "use strict";

  var t = e.i(22447);
  let r = (e, t) => "number" == typeof e && Number.isFinite(e) ? e : t;
  e.s(["PATH_ARRAY_MAX_COPIES", 0, 512, "PATH_ARRAY_STRIDE", 0, 4, "pathArrayPlacements", 0, function (e, r) {
    var i, n;
    let a = (0, t.textPathGuide)(e, r.flip);
    if (!a) return null;
    let o = (i = a.length, n = a.closed, 1 === r.mode ? r.distance : r.copies <= 1 ? 0 : n ? i / r.copies : i / (r.copies - 1)),
      s = r.offset * a.length,
      l = new Float32Array(4 * r.copies);
    for (let e = 0; e < r.copies; e++) {
      let t = a.at(s + o * e),
        r = 4 * e;
      l[r] = t.x, l[r + 1] = t.y, l[r + 2] = t.angle;
    }
    return l;
  }, "pathArraySpacing", 0, function (e) {
    return {
      copies: Math.min(512, Math.max(1, Math.round(r(e.copies, 8)))),
      mode: Math.round(r(e.spacing, 0)),
      distance: r(e.distance, 100),
      offset: r(e.offset, 0) / 100,
      flip: 1 === Math.round(r(e.flip, 0))
    };
  }]);
}
