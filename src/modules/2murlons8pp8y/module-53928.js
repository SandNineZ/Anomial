// Recovered factory; IDs 53928. Original names not inferred.
// Bundle: out/_next/static/chunks/2murlons8pp8y.js
(e, t, r) => {
  "use strict";

  var i = e.r(63194),
    n = e.r(46939),
    a = e.r(90354),
    o = e.r(46708),
    s = e.r(9672),
    l = e.r(71053);
  t.exports = function (e, t) {
    var r = this;
    return (t = i.extend(t || {}, {
      base64: !1,
      checkCRC32: !1,
      optimizedBinaryString: !1,
      createFolders: !1,
      decodeFileName: a.utf8decode
    }), l.isNode && l.isStream(e)) ? n.Promise.reject(Error("JSZip can't accept a stream when loading a zip file.")) : i.prepareContent("the loaded zip file", e, !0, t.optimizedBinaryString, t.base64).then(function (e) {
      var r = new o(t);
      return r.load(e), r;
    }).then(function (e) {
      var r = [n.Promise.resolve(e)],
        i = e.files;
      if (t.checkCRC32) for (var a = 0; a < i.length; a++) r.push(function (e) {
        return new n.Promise(function (t, r) {
          var i = e.decompressed.getContentWorker().pipe(new s());
          i.on("error", function (e) {
            r(e);
          }).on("end", function () {
            i.streamInfo.crc32 !== e.decompressed.crc32 ? r(Error("Corrupted zip : CRC32 mismatch")) : t();
          }).resume();
        });
      }(i[a]));
      return n.Promise.all(r);
    }).then(function (e) {
      for (var n = e.shift(), a = n.files, o = 0; o < a.length; o++) {
        var s = a[o],
          l = s.fileNameStr,
          u = i.resolve(s.fileNameStr);
        r.file(u, s.decompressed, {
          binary: !0,
          optimizedBinaryString: !0,
          date: s.date,
          dir: s.dir,
          comment: s.fileCommentStr.length ? s.fileCommentStr : null,
          unixPermissions: s.unixPermissions,
          dosPermissions: s.dosPermissions,
          createFolders: t.createFolders
        }), s.dir || (r.file(u).unsafeOriginalName = l);
      }
      return n.zipComment.length && (r.comment = n.zipComment), r;
    });
  };
}
