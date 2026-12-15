// Recovered factory; IDs 85421. Original names not inferred.
// Bundle: out/_next/static/chunks/2murlons8pp8y.js
(e, t, r) => {
  "use strict";

  var i = e.r(57252),
    n = e.r(36203),
    a = function (e, t) {
      var r = e || t,
        n = i[r];
      if (!n) throw Error(r + " is not a valid compression method !");
      return n;
    };
  r.generateWorker = function (e, t, r) {
    var i = new n(t.streamFiles, r, t.platform, t.encodeFileName),
      o = 0;
    try {
      e.forEach(function (e, r) {
        o++;
        var n = a(r.options.compression, t.compression),
          s = r.options.compressionOptions || t.compressionOptions || {},
          l = r.dir,
          u = r.date;
        r._compressWorker(n, s).withStreamInfo("file", {
          name: e,
          dir: l,
          date: u,
          comment: r.comment || "",
          unixPermissions: r.unixPermissions,
          dosPermissions: r.dosPermissions
        }).pipe(i);
      }), i.entriesCount = o;
    } catch (e) {
      i.error(e);
    }
    return i;
  };
}
