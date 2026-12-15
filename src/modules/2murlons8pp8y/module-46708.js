// Recovered factory; IDs 46708. Original names not inferred.
// Bundle: out/_next/static/chunks/2murlons8pp8y.js
(e, t, r) => {
  "use strict";

  var i = e.r(34873),
    n = e.r(63194),
    a = e.r(12594),
    o = e.r(59187),
    s = e.r(74213);
  function l(e) {
    this.files = [], this.loadOptions = e;
  }
  l.prototype = {
    checkSignature: function (e) {
      if (!this.reader.readAndCheckSignature(e)) {
        this.reader.index -= 4;
        var t = this.reader.readString(4);
        throw Error("Corrupted zip or bug: unexpected signature (" + n.pretty(t) + ", expected " + n.pretty(e) + ")");
      }
    },
    isSignature: function (e, t) {
      var r = this.reader.index;
      this.reader.setIndex(e);
      var i = this.reader.readString(4);
      return this.reader.setIndex(r), i === t;
    },
    readBlockEndOfCentral: function () {
      this.diskNumber = this.reader.readInt(2), this.diskWithCentralDirStart = this.reader.readInt(2), this.centralDirRecordsOnThisDisk = this.reader.readInt(2), this.centralDirRecords = this.reader.readInt(2), this.centralDirSize = this.reader.readInt(4), this.centralDirOffset = this.reader.readInt(4), this.zipCommentLength = this.reader.readInt(2);
      var e = this.reader.readData(this.zipCommentLength),
        t = s.uint8array ? "uint8array" : "array",
        r = n.transformTo(t, e);
      this.zipComment = this.loadOptions.decodeFileName(r);
    },
    readBlockZip64EndOfCentral: function () {
      this.zip64EndOfCentralSize = this.reader.readInt(8), this.reader.skip(4), this.diskNumber = this.reader.readInt(4), this.diskWithCentralDirStart = this.reader.readInt(4), this.centralDirRecordsOnThisDisk = this.reader.readInt(8), this.centralDirRecords = this.reader.readInt(8), this.centralDirSize = this.reader.readInt(8), this.centralDirOffset = this.reader.readInt(8), this.zip64ExtensibleData = {};
      for (var e, t, r, i = this.zip64EndOfCentralSize - 44; 0 < i;) e = this.reader.readInt(2), t = this.reader.readInt(4), r = this.reader.readData(t), this.zip64ExtensibleData[e] = {
        id: e,
        length: t,
        value: r
      };
    },
    readBlockZip64EndOfCentralLocator: function () {
      if (this.diskWithZip64CentralDirStart = this.reader.readInt(4), this.relativeOffsetEndOfZip64CentralDir = this.reader.readInt(8), this.disksCount = this.reader.readInt(4), this.disksCount > 1) throw Error("Multi-volumes zip are not supported");
    },
    readLocalFiles: function () {
      var e, t;
      for (e = 0; e < this.files.length; e++) t = this.files[e], this.reader.setIndex(t.localHeaderOffset), this.checkSignature(a.LOCAL_FILE_HEADER), t.readLocalPart(this.reader), t.handleUTF8(), t.processAttributes();
    },
    readCentralDir: function () {
      var e;
      for (this.reader.setIndex(this.centralDirOffset); this.reader.readAndCheckSignature(a.CENTRAL_FILE_HEADER);) (e = new o({
        zip64: this.zip64
      }, this.loadOptions)).readCentralPart(this.reader), this.files.push(e);
      if (this.centralDirRecords !== this.files.length && 0 !== this.centralDirRecords && 0 === this.files.length) throw Error("Corrupted zip or bug: expected " + this.centralDirRecords + " records in central dir, got " + this.files.length);
    },
    readEndOfCentral: function () {
      var e = this.reader.lastIndexOfSignature(a.CENTRAL_DIRECTORY_END);
      if (e < 0) {
        if (!this.isSignature(0, a.LOCAL_FILE_HEADER)) throw Error("Can't find end of central directory : is this a zip file ? If it is, see https://stuk.github.io/jszip/documentation/howto/read_zip.html");
        throw Error("Corrupted zip: can't find end of central directory");
      }
      this.reader.setIndex(e);
      var t = e;
      if (this.checkSignature(a.CENTRAL_DIRECTORY_END), this.readBlockEndOfCentral(), this.diskNumber === n.MAX_VALUE_16BITS || this.diskWithCentralDirStart === n.MAX_VALUE_16BITS || this.centralDirRecordsOnThisDisk === n.MAX_VALUE_16BITS || this.centralDirRecords === n.MAX_VALUE_16BITS || this.centralDirSize === n.MAX_VALUE_32BITS || this.centralDirOffset === n.MAX_VALUE_32BITS) {
        if (this.zip64 = !0, (e = this.reader.lastIndexOfSignature(a.ZIP64_CENTRAL_DIRECTORY_LOCATOR)) < 0) throw Error("Corrupted zip: can't find the ZIP64 end of central directory locator");
        if (this.reader.setIndex(e), this.checkSignature(a.ZIP64_CENTRAL_DIRECTORY_LOCATOR), this.readBlockZip64EndOfCentralLocator(), !this.isSignature(this.relativeOffsetEndOfZip64CentralDir, a.ZIP64_CENTRAL_DIRECTORY_END) && (this.relativeOffsetEndOfZip64CentralDir = this.reader.lastIndexOfSignature(a.ZIP64_CENTRAL_DIRECTORY_END), this.relativeOffsetEndOfZip64CentralDir < 0)) throw Error("Corrupted zip: can't find the ZIP64 end of central directory");
        this.reader.setIndex(this.relativeOffsetEndOfZip64CentralDir), this.checkSignature(a.ZIP64_CENTRAL_DIRECTORY_END), this.readBlockZip64EndOfCentral();
      }
      var r = this.centralDirOffset + this.centralDirSize;
      this.zip64 && (r += 20, r += 12 + this.zip64EndOfCentralSize);
      var i = t - r;
      if (i > 0) this.isSignature(t, a.CENTRAL_FILE_HEADER) || (this.reader.zero = i);else if (i < 0) throw Error("Corrupted zip: missing " + Math.abs(i) + " bytes.");
    },
    prepareReader: function (e) {
      this.reader = i(e);
    },
    load: function (e) {
      this.prepareReader(e), this.readEndOfCentral(), this.readCentralDir(), this.readLocalFiles();
    }
  }, t.exports = l;
}
