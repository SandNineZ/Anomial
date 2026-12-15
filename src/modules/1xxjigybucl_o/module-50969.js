// Recovered factory; IDs 50969. Original names not inferred.
// Bundle: out/_next/static/chunks/1xxjigybucl_o.js
(e, t, r) => {
  "use strict";

  var n = Symbol.for("react.transitional.element");
  function o(e, t, r) {
    var o = null;
    if (void 0 !== r && (o = "" + r), void 0 !== t.key && (o = "" + t.key), "key" in t) for (var i in r = {}, t) "key" !== i && (r[i] = t[i]);else r = t;
    return {
      $$typeof: n,
      type: e,
      key: o,
      ref: void 0 !== (t = r.ref) ? t : null,
      props: r
    };
  }
  r.Fragment = Symbol.for("react.fragment"), r.jsx = o, r.jsxs = o;
}
