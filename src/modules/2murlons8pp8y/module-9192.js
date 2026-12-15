// Recovered factory; IDs 9192. Original names not inferred.
// Bundle: out/_next/static/chunks/2murlons8pp8y.js
(e, t, r) => {
  "use strict";

  var i = e.r(32704),
    n = e.r(63194);
  function a(e) {
    i.call(this, "ConvertWorker to " + e), this.destType = e;
  }
  n.inherits(a, i), a.prototype.processChunk = function (e) {
    this.push({
      data: n.transformTo(this.destType, e.data),
      meta: e.meta
    });
  }, t.exports = a;
}
