// Recovered factory; IDs 63194. Original names not inferred.
// Bundle: out/_next/static/chunks/2murlons8pp8y.js
(e, t, r) => {
  "use strict";

  var i = e.r(74213),
    n = e.r(45174),
    a = e.r(71053),
    o = e.r(46939);
  function s(e) {
    return e;
  }
  function l(e, t) {
    for (var r = 0; r < e.length; ++r) t[r] = 255 & e.charCodeAt(r);
    return t;
  }
  e.r(7265), r.newBlob = function (e, t) {
    r.checkSupport("blob");
    try {
      return new Blob([e], {
        type: t
      });
    } catch (r) {
      try {
        var i = new (self.BlobBuilder || self.WebKitBlobBuilder || self.MozBlobBuilder || self.MSBlobBuilder)();
        return i.append(e), i.getBlob(t);
      } catch (e) {
        throw Error("Bug : can't construct the Blob.");
      }
    }
  };
  var u = {
    stringifyByChunk: function (e, t, r) {
      var i = [],
        n = 0,
        a = e.length;
      if (a <= r) return String.fromCharCode.apply(null, e);
      for (; n < a;) "array" === t || "nodebuffer" === t ? i.push(String.fromCharCode.apply(null, e.slice(n, Math.min(n + r, a)))) : i.push(String.fromCharCode.apply(null, e.subarray(n, Math.min(n + r, a)))), n += r;
      return i.join("");
    },
    stringifyByChar: function (e) {
      for (var t = "", r = 0; r < e.length; r++) t += String.fromCharCode(e[r]);
      return t;
    },
    applyCanBeUsed: {
      uint8array: function () {
        try {
          return i.uint8array && 1 === String.fromCharCode.apply(null, new Uint8Array(1)).length;
        } catch (e) {
          return !1;
        }
      }(),
      nodebuffer: function () {
        try {
          return i.nodebuffer && 1 === String.fromCharCode.apply(null, a.allocBuffer(1)).length;
        } catch (e) {
          return !1;
        }
      }()
    }
  };
  function f(e) {
    var t = 65536,
      i = r.getTypeOf(e),
      n = !0;
    if ("uint8array" === i ? n = u.applyCanBeUsed.uint8array : "nodebuffer" === i && (n = u.applyCanBeUsed.nodebuffer), n) for (; t > 1;) try {
      return u.stringifyByChunk(e, i, t);
    } catch (e) {
      t = Math.floor(t / 2);
    }
    return u.stringifyByChar(e);
  }
  function h(e, t) {
    for (var r = 0; r < e.length; r++) t[r] = e[r];
    return t;
  }
  r.applyFromCharCode = f;
  var c = {};
  c.string = {
    string: s,
    array: function (e) {
      return l(e, Array(e.length));
    },
    arraybuffer: function (e) {
      return c.string.uint8array(e).buffer;
    },
    uint8array: function (e) {
      return l(e, new Uint8Array(e.length));
    },
    nodebuffer: function (e) {
      return l(e, a.allocBuffer(e.length));
    }
  }, c.array = {
    string: f,
    array: s,
    arraybuffer: function (e) {
      return new Uint8Array(e).buffer;
    },
    uint8array: function (e) {
      return new Uint8Array(e);
    },
    nodebuffer: function (e) {
      return a.newBufferFrom(e);
    }
  }, c.arraybuffer = {
    string: function (e) {
      return f(new Uint8Array(e));
    },
    array: function (e) {
      return h(new Uint8Array(e), Array(e.byteLength));
    },
    arraybuffer: s,
    uint8array: function (e) {
      return new Uint8Array(e);
    },
    nodebuffer: function (e) {
      return a.newBufferFrom(new Uint8Array(e));
    }
  }, c.uint8array = {
    string: f,
    array: function (e) {
      return h(e, Array(e.length));
    },
    arraybuffer: function (e) {
      return e.buffer;
    },
    uint8array: s,
    nodebuffer: function (e) {
      return a.newBufferFrom(e);
    }
  }, c.nodebuffer = {
    string: f,
    array: function (e) {
      return h(e, Array(e.length));
    },
    arraybuffer: function (e) {
      return c.nodebuffer.uint8array(e).buffer;
    },
    uint8array: function (e) {
      return h(e, new Uint8Array(e.length));
    },
    nodebuffer: s
  }, r.transformTo = function (e, t) {
    return (t || (t = ""), e) ? (r.checkSupport(e), c[r.getTypeOf(t)][e](t)) : t;
  }, r.resolve = function (e) {
    for (var t = e.split("/"), r = [], i = 0; i < t.length; i++) {
      var n = t[i];
      "." !== n && ("" !== n || 0 === i || i === t.length - 1) && (".." === n ? r.pop() : r.push(n));
    }
    return r.join("/");
  }, r.getTypeOf = function (e) {
    return "string" == typeof e ? "string" : "[object Array]" === Object.prototype.toString.call(e) ? "array" : i.nodebuffer && a.isBuffer(e) ? "nodebuffer" : i.uint8array && e instanceof Uint8Array ? "uint8array" : i.arraybuffer && e instanceof ArrayBuffer ? "arraybuffer" : void 0;
  }, r.checkSupport = function (e) {
    if (!i[e.toLowerCase()]) throw Error(e + " is not supported by this platform");
  }, r.MAX_VALUE_16BITS = 65535, r.MAX_VALUE_32BITS = -1, r.pretty = function (e) {
    var t,
      r,
      i = "";
    for (r = 0; r < (e || "").length; r++) i += "\\x" + ((t = e.charCodeAt(r)) < 16 ? "0" : "") + t.toString(16).toUpperCase();
    return i;
  }, r.delay = function (e, t, r) {
    setImmediate(function () {
      e.apply(r || null, t || []);
    });
  }, r.inherits = function (e, t) {
    var r = function () {};
    r.prototype = t.prototype, e.prototype = new r();
  }, r.extend = function () {
    var e,
      t,
      r = {};
    for (e = 0; e < arguments.length; e++) for (t in arguments[e]) Object.prototype.hasOwnProperty.call(arguments[e], t) && void 0 === r[t] && (r[t] = arguments[e][t]);
    return r;
  }, r.prepareContent = function (e, t, a, s, u) {
    return o.Promise.resolve(t).then(function (e) {
      return i.blob && (e instanceof Blob || -1 !== ["[object File]", "[object Blob]"].indexOf(Object.prototype.toString.call(e))) && "u" > typeof FileReader ? new o.Promise(function (t, r) {
        var i = new FileReader();
        i.onload = function (e) {
          t(e.target.result);
        }, i.onerror = function (e) {
          r(e.target.error);
        }, i.readAsArrayBuffer(e);
      }) : e;
    }).then(function (t) {
      var f,
        h,
        c = r.getTypeOf(t);
      return c ? ("arraybuffer" === c ? t = r.transformTo("uint8array", t) : "string" === c && (u ? t = n.decode(t) : a && !0 !== s && (f = t, h = null, h = i.uint8array ? new Uint8Array(f.length) : Array(f.length), t = l(f, h))), t) : o.Promise.reject(Error("Can't read the data of '" + e + "'. Is it in a supported JavaScript type (String, Blob, ArrayBuffer, etc) ?"));
    });
  };
}
