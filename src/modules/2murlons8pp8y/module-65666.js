// Recovered factory; IDs 65666. Original names not inferred.
// Bundle: out/_next/static/chunks/2murlons8pp8y.js
(e, t, r) => {
  "use strict";

  function i() {
    if (!(this instanceof i)) return new i();
    if (arguments.length) throw Error("The constructor with parameters has been removed in JSZip 3.0, please check the upgrade guide.");
    this.files = Object.create(null), this.comment = null, this.root = "", this.clone = function () {
      var e = new i();
      for (var t in this) "function" != typeof this[t] && (e[t] = this[t]);
      return e;
    };
  }
  i.prototype = e.r(65053), i.prototype.loadAsync = e.r(53928), i.support = e.r(74213), i.defaults = e.r(24328), i.version = "3.10.1", i.loadAsync = function (e, t) {
    return new i().loadAsync(e, t);
  }, i.external = e.r(46939), t.exports = i;
}
