// Recovered factory; IDs 74213. Original names not inferred.
// Bundle: out/_next/static/chunks/2murlons8pp8y.js
(e, t, r) => {
  "use strict";

  var i = e.i(13471);
  if (r.base64 = !0, r.array = !0, r.string = !0, r.arraybuffer = "u" > typeof ArrayBuffer && "u" > typeof Uint8Array, r.nodebuffer = void 0 !== i.Buffer, r.uint8array = "u" > typeof Uint8Array, "u" < typeof ArrayBuffer) r.blob = !1;else {
    var n = new ArrayBuffer(0);
    try {
      r.blob = 0 === new Blob([n], {
        type: "application/zip"
      }).size;
    } catch (e) {
      try {
        var a = new (self.BlobBuilder || self.WebKitBlobBuilder || self.MozBlobBuilder || self.MSBlobBuilder)();
        a.append(n), r.blob = 0 === a.getBlob("application/zip").size;
      } catch (e) {
        r.blob = !1;
      }
    }
  }
  try {
    r.nodestream = !!e.r(59873).Readable;
  } catch (e) {
    r.nodestream = !1;
  }
}
