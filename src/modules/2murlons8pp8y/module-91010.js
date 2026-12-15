// Recovered factory; IDs 91010. Original names not inferred.
// Bundle: out/_next/static/chunks/2murlons8pp8y.js
(e, t, r) => {
  "use strict";

  var i = e.r(77405),
    n = e.r(38965),
    a = e.r(90354),
    o = e.r(59902),
    s = e.r(32704),
    l = function (e, t, r) {
      this.name = e, this.dir = r.dir, this.date = r.date, this.comment = r.comment, this.unixPermissions = r.unixPermissions, this.dosPermissions = r.dosPermissions, this._data = t, this._dataBinary = r.binary, this.options = {
        compression: r.compression,
        compressionOptions: r.compressionOptions
      };
    };
  l.prototype = {
    internalStream: function (e) {
      var t = null,
        r = "string";
      try {
        if (!e) throw Error("No output type specified.");
        r = e.toLowerCase();
        var n = "string" === r || "text" === r;
        ("binarystring" === r || "text" === r) && (r = "string"), t = this._decompressWorker();
        var o = !this._dataBinary;
        o && !n && (t = t.pipe(new a.Utf8EncodeWorker())), !o && n && (t = t.pipe(new a.Utf8DecodeWorker()));
      } catch (e) {
        (t = new s("error")).error(e);
      }
      return new i(t, r, "");
    },
    async: function (e, t) {
      return this.internalStream(e).accumulate(t);
    },
    nodeStream: function (e, t) {
      return this.internalStream(e || "nodebuffer").toNodejsStream(t);
    },
    _compressWorker: function (e, t) {
      if (this._data instanceof o && this._data.compression.magic === e.magic) return this._data.getCompressedWorker();
      var r = this._decompressWorker();
      return this._dataBinary || (r = r.pipe(new a.Utf8EncodeWorker())), o.createWorkerFrom(r, e, t);
    },
    _decompressWorker: function () {
      return this._data instanceof o ? this._data.getContentWorker() : this._data instanceof s ? this._data : new n(this._data);
    }
  };
  for (var u = ["asText", "asBinary", "asNodeBuffer", "asUint8Array", "asArrayBuffer"], f = function () {
      throw Error("This method has been removed in JSZip 3.0, please check the upgrade guide.");
    }, h = 0; h < u.length; h++) l.prototype[u[h]] = f;
  t.exports = l;
}
