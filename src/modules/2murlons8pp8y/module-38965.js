// Recovered factory; IDs 38965. Original names not inferred.
// Bundle: out/_next/static/chunks/2murlons8pp8y.js
(e, t, r) => {
  "use strict";

  var i = e.r(63194),
    n = e.r(32704);
  function a(e) {
    n.call(this, "DataWorker");
    var t = this;
    this.dataIsReady = !1, this.index = 0, this.max = 0, this.data = null, this.type = "", this._tickScheduled = !1, e.then(function (e) {
      t.dataIsReady = !0, t.data = e, t.max = e && e.length || 0, t.type = i.getTypeOf(e), t.isPaused || t._tickAndRepeat();
    }, function (e) {
      t.error(e);
    });
  }
  i.inherits(a, n), a.prototype.cleanUp = function () {
    n.prototype.cleanUp.call(this), this.data = null;
  }, a.prototype.resume = function () {
    return !!n.prototype.resume.call(this) && (!this._tickScheduled && this.dataIsReady && (this._tickScheduled = !0, i.delay(this._tickAndRepeat, [], this)), !0);
  }, a.prototype._tickAndRepeat = function () {
    this._tickScheduled = !1, this.isPaused || this.isFinished || (this._tick(), this.isFinished || (i.delay(this._tickAndRepeat, [], this), this._tickScheduled = !0));
  }, a.prototype._tick = function () {
    if (this.isPaused || this.isFinished) return !1;
    var e = null,
      t = Math.min(this.max, this.index + 16384);
    if (this.index >= this.max) return this.end();
    switch (this.type) {
      case "string":
        e = this.data.substring(this.index, t);
        break;
      case "uint8array":
        e = this.data.subarray(this.index, t);
        break;
      case "array":
      case "nodebuffer":
        e = this.data.slice(this.index, t);
    }
    return this.index = t, this.push({
      data: e,
      meta: {
        percent: this.max ? this.index / this.max * 100 : 0
      }
    });
  }, t.exports = a;
}
