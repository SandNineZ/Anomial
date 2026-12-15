// Recovered factory; IDs 59187. Original names not inferred.
// Bundle: out/_next/static/chunks/2murlons8pp8y.js
(e, t, r) => {
  "use strict";

  var i = e.r(34873),
    n = e.r(63194),
    a = e.r(59902),
    o = e.r(65915),
    s = e.r(90354),
    l = e.r(57252),
    u = e.r(74213),
    f = function (e) {
      for (var t in l) if (Object.prototype.hasOwnProperty.call(l, t) && l[t].magic === e) return l[t];
      return null;
    };
  function h(e, t) {
    this.options = e, this.loadOptions = t;
  }
  h.prototype = {
    isEncrypted: function () {
      return (1 & this.bitFlag) == 1;
    },
    useUTF8: function () {
      return (2048 & this.bitFlag) == 2048;
    },
    readLocalPart: function (e) {
      var t, r;
      if (e.skip(22), this.fileNameLength = e.readInt(2), r = e.readInt(2), this.fileName = e.readData(this.fileNameLength), e.skip(r), -1 === this.compressedSize || -1 === this.uncompressedSize) throw Error("Bug or corrupted zip : didn't get enough information from the central directory (compressedSize === -1 || uncompressedSize === -1)");
      if (null === (t = f(this.compressionMethod))) throw Error("Corrupted zip : compression " + n.pretty(this.compressionMethod) + " unknown (inner file : " + n.transformTo("string", this.fileName) + ")");
      this.decompressed = new a(this.compressedSize, this.uncompressedSize, this.crc32, t, e.readData(this.compressedSize));
    },
    readCentralPart: function (e) {
      this.versionMadeBy = e.readInt(2), e.skip(2), this.bitFlag = e.readInt(2), this.compressionMethod = e.readString(2), this.date = e.readDate(), this.crc32 = e.readInt(4), this.compressedSize = e.readInt(4), this.uncompressedSize = e.readInt(4);
      var t = e.readInt(2);
      if (this.extraFieldsLength = e.readInt(2), this.fileCommentLength = e.readInt(2), this.diskNumberStart = e.readInt(2), this.internalFileAttributes = e.readInt(2), this.externalFileAttributes = e.readInt(4), this.localHeaderOffset = e.readInt(4), this.isEncrypted()) throw Error("Encrypted zip are not supported");
      e.skip(t), this.readExtraFields(e), this.parseZIP64ExtraField(e), this.fileComment = e.readData(this.fileCommentLength);
    },
    processAttributes: function () {
      this.unixPermissions = null, this.dosPermissions = null;
      var e = this.versionMadeBy >> 8;
      this.dir = !!(16 & this.externalFileAttributes), 0 === e && (this.dosPermissions = 63 & this.externalFileAttributes), 3 === e && (this.unixPermissions = this.externalFileAttributes >> 16 & 65535), this.dir || "/" !== this.fileNameStr.slice(-1) || (this.dir = !0);
    },
    parseZIP64ExtraField: function () {
      if (this.extraFields[1]) {
        var e = i(this.extraFields[1].value);
        this.uncompressedSize === n.MAX_VALUE_32BITS && (this.uncompressedSize = e.readInt(8)), this.compressedSize === n.MAX_VALUE_32BITS && (this.compressedSize = e.readInt(8)), this.localHeaderOffset === n.MAX_VALUE_32BITS && (this.localHeaderOffset = e.readInt(8)), this.diskNumberStart === n.MAX_VALUE_32BITS && (this.diskNumberStart = e.readInt(4));
      }
    },
    readExtraFields: function (e) {
      var t,
        r,
        i,
        n = e.index + this.extraFieldsLength;
      for (this.extraFields || (this.extraFields = {}); e.index + 4 < n;) t = e.readInt(2), r = e.readInt(2), i = e.readData(r), this.extraFields[t] = {
        id: t,
        length: r,
        value: i
      };
      e.setIndex(n);
    },
    handleUTF8: function () {
      var e = u.uint8array ? "uint8array" : "array";
      if (this.useUTF8()) this.fileNameStr = s.utf8decode(this.fileName), this.fileCommentStr = s.utf8decode(this.fileComment);else {
        var t = this.findExtraFieldUnicodePath();
        if (null !== t) this.fileNameStr = t;else {
          var r = n.transformTo(e, this.fileName);
          this.fileNameStr = this.loadOptions.decodeFileName(r);
        }
        var i = this.findExtraFieldUnicodeComment();
        if (null !== i) this.fileCommentStr = i;else {
          var a = n.transformTo(e, this.fileComment);
          this.fileCommentStr = this.loadOptions.decodeFileName(a);
        }
      }
    },
    findExtraFieldUnicodePath: function () {
      var e = this.extraFields[28789];
      if (e) {
        var t = i(e.value);
        return 1 !== t.readInt(1) || o(this.fileName) !== t.readInt(4) ? null : s.utf8decode(t.readData(e.length - 5));
      }
      return null;
    },
    findExtraFieldUnicodeComment: function () {
      var e = this.extraFields[25461];
      if (e) {
        var t = i(e.value);
        return 1 !== t.readInt(1) || o(this.fileComment) !== t.readInt(4) ? null : s.utf8decode(t.readData(e.length - 5));
      }
      return null;
    }
  }, t.exports = h;
}
