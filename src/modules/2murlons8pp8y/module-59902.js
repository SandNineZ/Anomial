// Recovered factory; IDs 59902. Original names not inferred.
// Bundle: out/_next/static/chunks/2murlons8pp8y.js
(e, t, r) => {
  "use strict";

  var i = e.r(46939),
    n = e.r(38965),
    a = e.r(9672),
    o = e.r(74653);
  function s(e, t, r, i, n) {
    this.compressedSize = e, this.uncompressedSize = t, this.crc32 = r, this.compression = i, this.compressedContent = n;
  }
  s.prototype = {
    getContentWorker: function () {
      var e = new n(i.Promise.resolve(this.compressedContent)).pipe(this.compression.uncompressWorker()).pipe(new o("data_length")),
        t = this;
      return e.on("end", function () {
        if (this.streamInfo.data_length !== t.uncompressedSize) throw Error("Bug : uncompressed data size mismatch");
      }), e;
    },
    getCompressedWorker: function () {
      return new n(i.Promise.resolve(this.compressedContent)).withStreamInfo("compressedSize", this.compressedSize).withStreamInfo("uncompressedSize", this.uncompressedSize).withStreamInfo("crc32", this.crc32).withStreamInfo("compression", this.compression);
    }
  }, s.createWorkerFrom = function (e, t, r) {
    return e.pipe(new a()).pipe(new o("uncompressedSize")).pipe(t.compressWorker(r)).pipe(new o("compressedSize")).withStreamInfo("compression", t);
  }, t.exports = s;
}
