// Recovered factory; IDs 21761. Original names not inferred.
// Bundle: out/_next/static/chunks/0snqeqci9d_nb.js
e => {
  "use strict";

  function t(e, t, r) {
    return r + e * t;
  }
  function r(e, t, r) {
    return (e - r) / t;
  }
  e.s(["RULER_SIZE_PX", 0, 28, "clientXToTime", 0, function (e, t, n, i, a, l) {
    return r(e - t - n + i, a, l);
  }, "dragZoomScale", 0, function (e, t, r, n) {
    return Math.max(r, Math.min(n, e * Math.pow(2, t / 150)));
  }, "fitTrackScale", 0, function (e, t, r) {
    let n = e - r - 20;
    return n > 0 && t > 0 ? n / t : 10;
  }, "paddedTrackWidth", 0, function (e, r, n) {
    return t(e, r, n) + 20;
  }, "scrollForTimeAnchor", 0, function (e, r, n, i) {
    return t(e, n, i) - r;
  }, "timeToTrackX", 0, t, "trackPadPx", 0, function (e) {
    return e ? 28 : 0;
  }, "trackXToTime", 0, r]);
}
