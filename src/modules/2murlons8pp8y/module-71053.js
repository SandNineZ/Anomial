// Recovered factory; IDs 71053. Original names not inferred.
// Bundle: out/_next/static/chunks/2murlons8pp8y.js
(e, t, r) => {
  "use strict";

  var i = e.i(13471);
  t.exports = {
    isNode: void 0 !== i.Buffer,
    newBufferFrom: function (e, t) {
      if (i.Buffer.from && i.Buffer.from !== Uint8Array.from) return i.Buffer.from(e, t);
      if ("number" == typeof e) throw Error('The "data" argument must not be a number');
      return new i.Buffer(e, t);
    },
    allocBuffer: function (e) {
      if (i.Buffer.alloc) return i.Buffer.alloc(e);
      var t = new i.Buffer(e);
      return t.fill(0), t;
    },
    isBuffer: function (e) {
      return i.Buffer.isBuffer(e);
    },
    isStream: function (e) {
      return e && "function" == typeof e.on && "function" == typeof e.pause && "function" == typeof e.resume;
    }
  };
}
