// Recovered factory; IDs 85381. Original names not inferred.
// Bundle: out/_next/static/chunks/2murlons8pp8y.js
(e, t, r) => {
  "use strict";

  var i = e.r(39160),
    n = e.r(92775),
    a = e.r(77627),
    o = e.r(91360),
    s = e.r(76929),
    l = Object.prototype.toString;
  function u(e) {
    if (!(this instanceof u)) return new u(e);
    this.options = n.assign({
      level: -1,
      method: 8,
      chunkSize: 16384,
      windowBits: 15,
      memLevel: 8,
      strategy: 0,
      to: ""
    }, e || {});
    var t,
      r = this.options;
    r.raw && r.windowBits > 0 ? r.windowBits = -r.windowBits : r.gzip && r.windowBits > 0 && r.windowBits < 16 && (r.windowBits += 16), this.err = 0, this.msg = "", this.ended = !1, this.chunks = [], this.strm = new s(), this.strm.avail_out = 0;
    var f = i.deflateInit2(this.strm, r.level, r.method, r.windowBits, r.memLevel, r.strategy);
    if (0 !== f) throw Error(o[f]);
    if (r.header && i.deflateSetHeader(this.strm, r.header), r.dictionary) {
      if (t = "string" == typeof r.dictionary ? a.string2buf(r.dictionary) : "[object ArrayBuffer]" === l.call(r.dictionary) ? new Uint8Array(r.dictionary) : r.dictionary, 0 !== (f = i.deflateSetDictionary(this.strm, t))) throw Error(o[f]);
      this._dict_set = !0;
    }
  }
  function f(e, t) {
    var r = new u(t);
    if (r.push(e, !0), r.err) throw r.msg || o[r.err];
    return r.result;
  }
  u.prototype.push = function (e, t) {
    var r,
      o,
      s = this.strm,
      u = this.options.chunkSize;
    if (this.ended) return !1;
    o = t === ~~t ? t : 4 * (!0 === t), "string" == typeof e ? s.input = a.string2buf(e) : "[object ArrayBuffer]" === l.call(e) ? s.input = new Uint8Array(e) : s.input = e, s.next_in = 0, s.avail_in = s.input.length;
    do {
      if (0 === s.avail_out && (s.output = new n.Buf8(u), s.next_out = 0, s.avail_out = u), 1 !== (r = i.deflate(s, o)) && 0 !== r) return this.onEnd(r), this.ended = !0, !1;
      (0 === s.avail_out || 0 === s.avail_in && (4 === o || 2 === o)) && ("string" === this.options.to ? this.onData(a.buf2binstring(n.shrinkBuf(s.output, s.next_out))) : this.onData(n.shrinkBuf(s.output, s.next_out)));
    } while ((s.avail_in > 0 || 0 === s.avail_out) && 1 !== r);
    return 4 === o ? (r = i.deflateEnd(this.strm), this.onEnd(r), this.ended = !0, 0 === r) : (2 === o && (this.onEnd(0), s.avail_out = 0), !0);
  }, u.prototype.onData = function (e) {
    this.chunks.push(e);
  }, u.prototype.onEnd = function (e) {
    0 === e && ("string" === this.options.to ? this.result = this.chunks.join("") : this.result = n.flattenChunks(this.chunks)), this.chunks = [], this.err = e, this.msg = this.strm.msg;
  }, r.Deflate = u, r.deflate = f, r.deflateRaw = function (e, t) {
    return (t = t || {}).raw = !0, f(e, t);
  }, r.gzip = function (e, t) {
    return (t = t || {}).gzip = !0, f(e, t);
  };
}
