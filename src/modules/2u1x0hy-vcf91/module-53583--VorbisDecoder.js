// Recovered factory; IDs 53583. Original names not inferred.
// Bundle: out/_next/static/chunks/2u1x0hy-vcf91.js
e => {
  "use strict";

  var t = e.i(81995),
    a = e.i(34454);
  e.s(["VorbisDecoder", 0, class {
    constructor(e, t) {
      this.data = e, this.offset = t;
    }
    readInt32() {
      let e = t.UINT32_LE.get(this.data, this.offset);
      return this.offset += 4, e;
    }
    readStringUtf8() {
      let e = this.readInt32(),
        t = (0, a.textDecode)(this.data.subarray(this.offset, this.offset + e), "utf-8");
      return this.offset += e, t;
    }
    parseUserComment() {
      let e = this.offset,
        t = this.readStringUtf8(),
        a = t.indexOf("=");
      return {
        key: t.substring(0, a).toUpperCase(),
        value: t.substring(a + 1),
        len: this.offset - e
      };
    }
  }]);
}
