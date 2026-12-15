// Recovered factory; IDs 32974. Original names not inferred.
// Bundle: out/_next/static/chunks/2murlons8pp8y.js
(e, t, r) => {
  "use strict";

  var i = e.r(73378);
  function n(e) {
    i.call(this, e);
    for (var t = 0; t < this.data.length; t++) e[t] = 255 & e[t];
  }
  e.r(63194).inherits(n, i), n.prototype.byteAt = function (e) {
    return this.data[this.zero + e];
  }, n.prototype.lastIndexOfSignature = function (e) {
    for (var t = e.charCodeAt(0), r = e.charCodeAt(1), i = e.charCodeAt(2), n = e.charCodeAt(3), a = this.length - 4; a >= 0; --a) if (this.data[a] === t && this.data[a + 1] === r && this.data[a + 2] === i && this.data[a + 3] === n) return a - this.zero;
    return -1;
  }, n.prototype.readAndCheckSignature = function (e) {
    var t = e.charCodeAt(0),
      r = e.charCodeAt(1),
      i = e.charCodeAt(2),
      n = e.charCodeAt(3),
      a = this.readData(4);
    return t === a[0] && r === a[1] && i === a[2] && n === a[3];
  }, n.prototype.readData = function (e) {
    if (this.checkOffset(e), 0 === e) return [];
    var t = this.data.slice(this.zero + this.index, this.zero + this.index + e);
    return this.index += e, t;
  }, t.exports = n;
}
