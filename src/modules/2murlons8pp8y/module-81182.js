// Recovered factory; IDs 81182. Original names not inferred.
// Bundle: out/_next/static/chunks/2murlons8pp8y.js
(e, t, r) => {
  "use strict";

  var i = e.r(73378);
  function n(e) {
    i.call(this, e);
  }
  e.r(63194).inherits(n, i), n.prototype.byteAt = function (e) {
    return this.data.charCodeAt(this.zero + e);
  }, n.prototype.lastIndexOfSignature = function (e) {
    return this.data.lastIndexOf(e) - this.zero;
  }, n.prototype.readAndCheckSignature = function (e) {
    return e === this.readData(4);
  }, n.prototype.readData = function (e) {
    this.checkOffset(e);
    var t = this.data.slice(this.zero + this.index, this.zero + this.index + e);
    return this.index += e, t;
  }, t.exports = n;
}
