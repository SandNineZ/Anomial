// Recovered factory; IDs 9672. Original names not inferred.
// Bundle: out/_next/static/chunks/2murlons8pp8y.js
(e, t, r) => {
  "use strict";

  var i = e.r(32704),
    n = e.r(65915);
  function a() {
    i.call(this, "Crc32Probe"), this.withStreamInfo("crc32", 0);
  }
  e.r(63194).inherits(a, i), a.prototype.processChunk = function (e) {
    this.streamInfo.crc32 = n(e.data, this.streamInfo.crc32 || 0), this.push(e);
  }, t.exports = a;
}
