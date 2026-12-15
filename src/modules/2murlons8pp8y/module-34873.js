// Recovered factory; IDs 34873. Original names not inferred.
// Bundle: out/_next/static/chunks/2murlons8pp8y.js
(e, t, r) => {
  "use strict";

  var i = e.r(63194),
    n = e.r(74213),
    a = e.r(32974),
    o = e.r(81182),
    s = e.r(41261),
    l = e.r(87999);
  t.exports = function (e) {
    var t = i.getTypeOf(e);
    return (i.checkSupport(t), "string" !== t || n.uint8array) ? "nodebuffer" === t ? new s(e) : n.uint8array ? new l(i.transformTo("uint8array", e)) : new a(i.transformTo("array", e)) : new o(e);
  };
}
