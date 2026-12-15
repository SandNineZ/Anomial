// Recovered factory; IDs 11501. Original names not inferred.
// Bundle: out/_next/static/chunks/2murlons8pp8y.js
e => {
  "use strict";

  let t = /^([a-zA-Z]:[\\/]Users[\\/]|[\\/]Users[\\/]|[\\/]home[\\/])([^\\/]+)(?=[\\/]|$)/;
  function r(e, i = 2) {
    if (!e) return "";
    let n = e.includes("\\") ? "\\" : "/",
      a = t.exec(e),
      o = (a ? e.slice(a[0].length) : e).split(/[\\/]/).filter(Boolean),
      s = i > 0 ? o.slice(-i) : [],
      l = o.length > s.length,
      u = [];
    return (a && u.push("~"), l && u.push("…"), u.push(...s), a || l) ? u.join(n) : e;
  }
  e.s(["missingAssetTooltip", 0, function (e) {
    return e ? `Missing file — not found at: ${r(e)}` : "Missing file — the media for this asset could not be loaded";
  }, "shortenPath", 0, r]);
}
