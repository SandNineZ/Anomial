// Recovered factory; IDs 65053. Original names not inferred.
// Bundle: out/_next/static/chunks/2murlons8pp8y.js
(e, t, r) => {
  "use strict";

  var i = e.r(90354),
    n = e.r(63194),
    a = e.r(32704),
    o = e.r(77405),
    s = e.r(24328),
    l = e.r(59902),
    u = e.r(91010),
    f = e.r(85421),
    h = e.r(71053),
    c = e.r(93056),
    d = function (e, t, r) {
      var i,
        o = n.getTypeOf(t),
        f = n.extend(r || {}, s);
      f.date = f.date || new Date(), null !== f.compression && (f.compression = f.compression.toUpperCase()), "string" == typeof f.unixPermissions && (f.unixPermissions = parseInt(f.unixPermissions, 8)), f.unixPermissions && 16384 & f.unixPermissions && (f.dir = !0), f.dosPermissions && 16 & f.dosPermissions && (f.dir = !0), f.dir && (e = m(e)), f.createFolders && (i = p(e)) && y.call(this, i, !0);
      var d = "string" === o && !1 === f.binary && !1 === f.base64;
      r && void 0 !== r.binary || (f.binary = !d), (t instanceof l && 0 === t.uncompressedSize || f.dir || !t || 0 === t.length) && (f.base64 = !1, f.binary = !0, t = "", f.compression = "STORE", o = "string");
      var g = null;
      g = t instanceof l || t instanceof a ? t : h.isNode && h.isStream(t) ? new c(e, t) : n.prepareContent(e, t, f.binary, f.optimizedBinaryString, f.base64);
      var b = new u(e, g, f);
      this.files[e] = b;
    },
    p = function (e) {
      "/" === e.slice(-1) && (e = e.substring(0, e.length - 1));
      var t = e.lastIndexOf("/");
      return t > 0 ? e.substring(0, t) : "";
    },
    m = function (e) {
      return "/" !== e.slice(-1) && (e += "/"), e;
    },
    y = function (e, t) {
      return t = void 0 !== t ? t : s.createFolders, e = m(e), this.files[e] || d.call(this, e, null, {
        dir: !0,
        createFolders: t
      }), this.files[e];
    };
  function g(e) {
    return "[object RegExp]" === Object.prototype.toString.call(e);
  }
  t.exports = {
    load: function () {
      throw Error("This method has been removed in JSZip 3.0, please check the upgrade guide.");
    },
    forEach: function (e) {
      var t, r, i;
      for (t in this.files) i = this.files[t], (r = t.slice(this.root.length, t.length)) && t.slice(0, this.root.length) === this.root && e(r, i);
    },
    filter: function (e) {
      var t = [];
      return this.forEach(function (r, i) {
        e(r, i) && t.push(i);
      }), t;
    },
    file: function (e, t, r) {
      if (1 == arguments.length) if (g(e)) {
        var i = e;
        return this.filter(function (e, t) {
          return !t.dir && i.test(e);
        });
      } else {
        var n = this.files[this.root + e];
        return n && !n.dir ? n : null;
      }
      return e = this.root + e, d.call(this, e, t, r), this;
    },
    folder: function (e) {
      if (!e) return this;
      if (g(e)) return this.filter(function (t, r) {
        return r.dir && e.test(t);
      });
      var t = this.root + e,
        r = y.call(this, t),
        i = this.clone();
      return i.root = r.name, i;
    },
    remove: function (e) {
      e = this.root + e;
      var t = this.files[e];
      if (t || ("/" !== e.slice(-1) && (e += "/"), t = this.files[e]), t && !t.dir) delete this.files[e];else for (var r = this.filter(function (t, r) {
          return r.name.slice(0, e.length) === e;
        }), i = 0; i < r.length; i++) delete this.files[r[i].name];
      return this;
    },
    generate: function () {
      throw Error("This method has been removed in JSZip 3.0, please check the upgrade guide.");
    },
    generateInternalStream: function (e) {
      var t,
        r = {};
      try {
        if ((r = n.extend(e || {}, {
          streamFiles: !1,
          compression: "STORE",
          compressionOptions: null,
          type: "",
          platform: "DOS",
          comment: null,
          mimeType: "application/zip",
          encodeFileName: i.utf8encode
        })).type = r.type.toLowerCase(), r.compression = r.compression.toUpperCase(), "binarystring" === r.type && (r.type = "string"), !r.type) throw Error("No output type specified.");
        n.checkSupport(r.type), ("darwin" === r.platform || "freebsd" === r.platform || "linux" === r.platform || "sunos" === r.platform) && (r.platform = "UNIX"), "win32" === r.platform && (r.platform = "DOS");
        var s = r.comment || this.comment || "";
        t = f.generateWorker(this, r, s);
      } catch (e) {
        (t = new a("error")).error(e);
      }
      return new o(t, r.type || "string", r.mimeType);
    },
    generateAsync: function (e, t) {
      return this.generateInternalStream(e).accumulate(t);
    },
    generateNodeStream: function (e, t) {
      return (e = e || {}).type || (e.type = "nodebuffer"), this.generateInternalStream(e).toNodejsStream(t);
    }
  };
}
