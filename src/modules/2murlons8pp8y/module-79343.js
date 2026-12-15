// Recovered factory; IDs 79343. Original names not inferred.
// Bundle: out/_next/static/chunks/2murlons8pp8y.js
(e, t, r) => {
  "use strict";

  var i = "u" > typeof Uint8Array && "u" > typeof Uint16Array && "u" > typeof Uint32Array,
    n = e.r(95767),
    a = e.r(63194),
    o = e.r(32704),
    s = i ? "uint8array" : "array";
  function l(e, t) {
    o.call(this, "FlateWorker/" + e), this._pako = null, this._pakoAction = e, this._pakoOptions = t, this.meta = {};
  }
  r.magic = "\b\0", a.inherits(l, o), l.prototype.processChunk = function (e) {
    this.meta = e.meta, null === this._pako && this._createPako(), this._pako.push(a.transformTo(s, e.data), !1);
  }, l.prototype.flush = function () {
    o.prototype.flush.call(this), null === this._pako && this._createPako(), this._pako.push([], !0);
  }, l.prototype.cleanUp = function () {
    o.prototype.cleanUp.call(this), this._pako = null;
  }, l.prototype._createPako = function () {
    this._pako = new n[this._pakoAction]({
      raw: !0,
      level: this._pakoOptions.level || -1
    });
    var e = this;
    this._pako.onData = function (t) {
      e.push({
        data: t,
        meta: e.meta
      });
    };
  }, r.compressWorker = function (e) {
    return new l("Deflate", e);
  }, r.uncompressWorker = function () {
    return new l("Inflate", {});
  };
}
