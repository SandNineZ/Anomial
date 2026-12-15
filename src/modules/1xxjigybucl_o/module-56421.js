// Recovered factory; IDs 56421. Original names not inferred.
// Bundle: out/_next/static/chunks/1xxjigybucl_o.js
(e, t, r) => {
  "use strict";

  function n(e) {
    if ("function" != typeof WeakMap) return null;
    var t = new WeakMap(),
      r = new WeakMap();
    return (n = function (e) {
      return e ? r : t;
    })(e);
  }
  r._ = function (e, t) {
    if (!t && e && e.__esModule) return e;
    if (null === e || "object" != typeof e && "function" != typeof e) return {
      default: e
    };
    var r = n(t);
    if (r && r.has(e)) return r.get(e);
    var o = {
        __proto__: null
      },
      i = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var u in e) if ("default" !== u && Object.prototype.hasOwnProperty.call(e, u)) {
      var s = i ? Object.getOwnPropertyDescriptor(e, u) : null;
      s && (s.get || s.set) ? Object.defineProperty(o, u, s) : o[u] = e[u];
    }
    return o.default = e, r && r.set(e, o), o;
  };
}
