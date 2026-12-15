// Recovered factory; IDs 73378. Original names not inferred.
// Bundle: out/_next/static/chunks/2murlons8pp8y.js
(e, t, r) => {
  "use strict";

  var i = e.r(63194);
  function n(e) {
    this.data = e, this.length = e.length, this.index = 0, this.zero = 0;
  }
  n.prototype = {
    checkOffset: function (e) {
      this.checkIndex(this.index + e);
    },
    checkIndex: function (e) {
      if (this.length < this.zero + e || e < 0) throw Error("End of data reached (data length = " + this.length + ", asked index = " + e + "). Corrupted zip ?");
    },
    setIndex: function (e) {
      this.checkIndex(e), this.index = e;
    },
    skip: function (e) {
      this.setIndex(this.index + e);
    },
    byteAt: function () {},
    readInt: function (e) {
      var t,
        r = 0;
      for (this.checkOffset(e), t = this.index + e - 1; t >= this.index; t--) r = (r << 8) + this.byteAt(t);
      return this.index += e, r;
    },
    readString: function (e) {
      return i.transformTo("string", this.readData(e));
    },
    readData: function () {},
    lastIndexOfSignature: function () {},
    readAndCheckSignature: function () {},
    readDate: function () {
      var e = this.readInt(4);
      return new Date(Date.UTC((e >> 25 & 127) + 1980, (e >> 21 & 15) - 1, e >> 16 & 31, e >> 11 & 31, e >> 5 & 63, (31 & e) << 1));
    }
  }, t.exports = n;
}
