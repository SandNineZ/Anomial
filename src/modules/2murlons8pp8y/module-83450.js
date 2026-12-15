// Recovered factory; IDs 83450. Original names not inferred.
// Bundle: out/_next/static/chunks/2murlons8pp8y.js
(e, t, r) => {
  "use strict";

  var i = e.r(59873).Readable;
  function n(e, t, r) {
    i.call(this, t), this._helper = e;
    var n = this;
    e.on("data", function (e, t) {
      n.push(e) || n._helper.pause(), r && r(t);
    }).on("error", function (e) {
      n.emit("error", e);
    }).on("end", function () {
      n.push(null);
    });
  }
  e.r(63194).inherits(n, i), n.prototype._read = function () {
    this._helper.resume();
  }, t.exports = n;
}
