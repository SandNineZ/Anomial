// Recovered factory; IDs 93056. Original names not inferred.
// Bundle: out/_next/static/chunks/2murlons8pp8y.js
(e, t, r) => {
  "use strict";

  var i = e.r(63194),
    n = e.r(32704);
  function a(e, t) {
    n.call(this, "Nodejs stream input adapter for " + e), this._upstreamEnded = !1, this._bindStream(t);
  }
  i.inherits(a, n), a.prototype._bindStream = function (e) {
    var t = this;
    this._stream = e, e.pause(), e.on("data", function (e) {
      t.push({
        data: e,
        meta: {
          percent: 0
        }
      });
    }).on("error", function (e) {
      t.isPaused ? this.generatedError = e : t.error(e);
    }).on("end", function () {
      t.isPaused ? t._upstreamEnded = !0 : t.end();
    });
  }, a.prototype.pause = function () {
    return !!n.prototype.pause.call(this) && (this._stream.pause(), !0);
  }, a.prototype.resume = function () {
    return !!n.prototype.resume.call(this) && (this._upstreamEnded ? this.end() : this._stream.resume(), !0);
  }, t.exports = a;
}
