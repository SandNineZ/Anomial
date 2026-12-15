// Recovered factory; IDs 87999. Original names not inferred.
// Bundle: out/_next/static/chunks/2murlons8pp8y.js
(e, t, r) => {
  "use strict";

  var i = e.r(32974);
  function n(e) {
    i.call(this, e);
  }
  e.r(63194).inherits(n, i), n.prototype.readData = function (e) {
    if (this.checkOffset(e), 0 === e) return new Uint8Array(0);
    var t = this.data.subarray(this.zero + this.index, this.zero + this.index + e);
    return this.index += e, t;
  }, t.exports = n;
}
