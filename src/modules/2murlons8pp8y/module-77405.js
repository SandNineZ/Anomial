// Recovered factory; IDs 77405. Original names not inferred.
// Bundle: out/_next/static/chunks/2murlons8pp8y.js
(e, t, r) => {
  "use strict";

  var i = e.i(13471),
    n = e.r(63194),
    a = e.r(9192),
    o = e.r(32704),
    s = e.r(45174),
    l = e.r(74213),
    u = e.r(46939),
    f = null;
  if (l.nodestream) try {
    f = e.r(83450);
  } catch (e) {}
  function h(e, t, r) {
    var i = t;
    switch (t) {
      case "blob":
      case "arraybuffer":
        i = "uint8array";
        break;
      case "base64":
        i = "string";
    }
    try {
      this._internalType = i, this._outputType = t, this._mimeType = r, n.checkSupport(i), this._worker = e.pipe(new a(i)), e.lock();
    } catch (e) {
      this._worker = new o("error"), this._worker.error(e);
    }
  }
  h.prototype = {
    accumulate: function (e) {
      var t;
      return t = this, new u.Promise(function (r, a) {
        var o = [],
          l = t._internalType,
          u = t._outputType,
          f = t._mimeType;
        t.on("data", function (t, r) {
          o.push(t), e && e(r);
        }).on("error", function (e) {
          o = [], a(e);
        }).on("end", function () {
          try {
            var e = function (e, t, r) {
              switch (e) {
                case "blob":
                  return n.newBlob(n.transformTo("arraybuffer", t), r);
                case "base64":
                  return s.encode(t);
                default:
                  return n.transformTo(e, t);
              }
            }(u, function (e, t) {
              var r,
                n = 0,
                a = null,
                o = 0;
              for (r = 0; r < t.length; r++) o += t[r].length;
              switch (e) {
                case "string":
                  return t.join("");
                case "array":
                  return Array.prototype.concat.apply([], t);
                case "uint8array":
                  for (a = new Uint8Array(o), r = 0; r < t.length; r++) a.set(t[r], n), n += t[r].length;
                  return a;
                case "nodebuffer":
                  return i.Buffer.concat(t);
                default:
                  throw Error("concat : unsupported type '" + e + "'");
              }
            }(l, o), f);
            r(e);
          } catch (e) {
            a(e);
          }
          o = [];
        }).resume();
      });
    },
    on: function (e, t) {
      var r = this;
      return "data" === e ? this._worker.on(e, function (e) {
        t.call(r, e.data, e.meta);
      }) : this._worker.on(e, function () {
        n.delay(t, arguments, r);
      }), this;
    },
    resume: function () {
      return n.delay(this._worker.resume, [], this._worker), this;
    },
    pause: function () {
      return this._worker.pause(), this;
    },
    toNodejsStream: function (e) {
      if (n.checkSupport("nodestream"), "nodebuffer" !== this._outputType) throw Error(this._outputType + " is not supported by this method");
      return new f(this, {
        objectMode: "nodebuffer" !== this._outputType
      }, e);
    }
  }, t.exports = h;
}
