// Recovered factory; IDs 74653. Original names not inferred.
// Bundle: out/_next/static/chunks/2murlons8pp8y.js
(e, t, r) => {
  "use strict";

  var i = e.r(63194),
    n = e.r(32704);
  function a(e) {
    n.call(this, "DataLengthProbe for " + e), this.propName = e, this.withStreamInfo(e, 0);
  }
  i.inherits(a, n), a.prototype.processChunk = function (e) {
    if (e) {
      var t = this.streamInfo[this.propName] || 0;
      this.streamInfo[this.propName] = t + e.data.length;
    }
    n.prototype.processChunk.call(this, e);
  }, t.exports = a;
}
