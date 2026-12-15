// Recovered factory; IDs 78421. Original names not inferred.
// Bundle: out/_next/static/chunks/0zfxl78s68xfj.js
e => {
  "use strict";

  e.s(["FileSlice", () => s, "Reader", () => a, "readAllLines", () => I, "readAscii", () => w, "readBytes", () => o, "readF32Be", () => T, "readF64Be", () => S, "readI16Be", () => h, "readI32Be", () => g, "readI64Be", () => y, "readI64Le", () => A, "readU16", () => c, "readU16Be", () => d, "readU24Be", () => u, "readU32", () => f, "readU32Be", () => m, "readU32Le", () => p, "readU64", () => b, "readU64Be", () => k, "readU8", () => l]);
  var t = e.i(18186),
    r = e.i(60514),
    i = e.i(14193);
  class a {
    constructor(e) {
      this.source = e;
    }
    get fileSize() {
      let e = this.source._getFileSize();
      if (void 0 === e) throw Error("Reading file size too early; read required first.");
      return e;
    }
    get fileSizeNonStrict() {
      return this.source._getFileSize() ?? null;
    }
    requestSlice(e, a) {
      if (this.source._disposed) throw new t.InputDisposedError();
      if (e < 0 || null !== this.fileSizeNonStrict && e + a > this.fileSizeNonStrict) return null;
      if (0 === a) {
        let t = new Uint8Array(0);
        return new s(t, (0, r.toDataView)(t), 0, e, e);
      }
      let n = e + a,
        o = this.source._read(e, n, i.DEFAULT_MIN_READ_POSITION, i.DEFAULT_MAX_READ_POSITION);
      return o instanceof Promise ? o.then(t => t ? new s(t.bytes, t.view, t.offset, e, n) : null) : o ? new s(o.bytes, o.view, o.offset, e, n) : null;
    }
    requestSliceRange(e, i, a) {
      if (this.source._disposed) throw new t.InputDisposedError();
      if (e < 0) return null;
      if (null !== this.fileSizeNonStrict) return this.requestSlice(e, (0, r.clamp)(this.fileSizeNonStrict - e, i, a));
      {
        let t = this.requestSlice(e, a),
          s = t => t || ((0, r.assert)(null !== this.fileSizeNonStrict), this.requestSlice(e, (0, r.clamp)(this.fileSizeNonStrict - e, i, a)));
        return t instanceof Promise ? t.then(s) : s(t);
      }
    }
    requestEntireFile() {
      return null !== this.fileSizeNonStrict ? this.requestSlice(0, this.fileSizeNonStrict) : (async () => {
        let e = [],
          t = 0;
        for (;;) {
          if (1 === e.length && null !== this.fileSizeNonStrict) return this.requestSlice(0, this.fileSizeNonStrict);
          let r = this.requestSliceRange(t, 0, 1024);
          if (r instanceof Promise && (r = await r), !r || 0 === r.length) break;
          let i = o(r, r.length);
          e.push(i), t += r.length;
        }
        let i = new Uint8Array(t),
          a = 0;
        for (let t of e) i.set(t, a), a += t.length;
        return new s(i, (0, r.toDataView)(i), 0, 0, t);
      })();
    }
  }
  class s {
    constructor(e, t, r, i, a) {
      this.bytes = e, this.view = t, this.offset = r, this.start = i, this.end = a, this.bufferPos = i - r;
    }
    static tempFromBytes(e) {
      return new s(e, (0, r.toDataView)(e), 0, 0, e.length);
    }
    get length() {
      return this.end - this.start;
    }
    get filePos() {
      return this.offset + this.bufferPos;
    }
    set filePos(e) {
      this.bufferPos = e - this.offset;
    }
    get remainingLength() {
      return Math.max(this.end - this.filePos, 0);
    }
    skip(e) {
      this.bufferPos += e;
    }
    slice(e, t = this.end - e) {
      if (e < this.start || e + t > this.end) throw RangeError("Slicing outside of original slice.");
      return new s(this.bytes, this.view, this.offset, e, e + t);
    }
  }
  let n = (e, t) => {
      if (e.filePos < e.start || e.filePos + t > e.end) throw RangeError(`Tried reading [${e.filePos}, ${e.filePos + t}), but slice is [${e.start}, ${e.end}). This is likely an internal error, please report it alongside the file that caused it.`);
    },
    o = (e, t) => {
      n(e, t);
      let r = e.bytes.subarray(e.bufferPos, e.bufferPos + t);
      return e.bufferPos += t, r;
    },
    l = e => (n(e, 1), e.view.getUint8(e.bufferPos++)),
    c = (e, t) => {
      n(e, 2);
      let r = e.view.getUint16(e.bufferPos, t);
      return e.bufferPos += 2, r;
    },
    d = e => {
      n(e, 2);
      let t = e.view.getUint16(e.bufferPos, !1);
      return e.bufferPos += 2, t;
    },
    u = e => {
      n(e, 3);
      let t = (0, r.getUint24)(e.view, e.bufferPos, !1);
      return e.bufferPos += 3, t;
    },
    h = e => {
      n(e, 2);
      let t = e.view.getInt16(e.bufferPos, !1);
      return e.bufferPos += 2, t;
    },
    f = (e, t) => {
      n(e, 4);
      let r = e.view.getUint32(e.bufferPos, t);
      return e.bufferPos += 4, r;
    },
    m = e => {
      n(e, 4);
      let t = e.view.getUint32(e.bufferPos, !1);
      return e.bufferPos += 4, t;
    },
    p = e => {
      n(e, 4);
      let t = e.view.getUint32(e.bufferPos, !0);
      return e.bufferPos += 4, t;
    },
    g = e => {
      n(e, 4);
      let t = e.view.getInt32(e.bufferPos, !1);
      return e.bufferPos += 4, t;
    },
    b = (e, t) => {
      let r, i;
      return t ? (r = f(e, !0), i = f(e, !0)) : (i = f(e, !1), r = f(e, !1)), 0x100000000 * i + r;
    },
    k = e => 0x100000000 * m(e) + m(e),
    y = e => 0x100000000 * g(e) + m(e),
    A = e => {
      let t,
        r = p(e);
      return 0x100000000 * (n(e, 4), t = e.view.getInt32(e.bufferPos, !0), e.bufferPos += 4, t) + r;
    },
    T = e => {
      n(e, 4);
      let t = e.view.getFloat32(e.bufferPos, !1);
      return e.bufferPos += 4, t;
    },
    S = e => {
      n(e, 8);
      let t = e.view.getFloat64(e.bufferPos, !1);
      return e.bufferPos += 8, t;
    },
    w = (e, t) => {
      n(e, t);
      let r = "";
      for (let i = 0; i < t; i++) r += String.fromCharCode(e.bytes[e.bufferPos++]);
      return r;
    },
    I = (e, t, i) => r.textDecoder.decode(o(e, t)).split("\n").map(e => e.trim()).filter(e => e.length > 0 && !i?.ignore?.(e));
}
