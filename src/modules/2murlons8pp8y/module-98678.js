// Recovered factory; IDs 98678. Original names not inferred.
// Bundle: out/_next/static/chunks/2murlons8pp8y.js
(e, t, r) => {
  "use strict";

  var i = e.r(10929),
    n = e.r(92775),
    a = e.r(77627),
    o = e.r(49156),
    s = e.r(91360),
    l = e.r(76929),
    u = e.r(20549),
    f = Object.prototype.toString;
  function h(e) {
    if (!(this instanceof h)) return new h(e);
    this.options = n.assign({
      chunkSize: 16384,
      windowBits: 0,
      to: ""
    }, e || {});
    var t = this.options;
    t.raw && t.windowBits >= 0 && t.windowBits < 16 && (t.windowBits = -t.windowBits, 0 === t.windowBits && (t.windowBits = -15)), t.windowBits >= 0 && t.windowBits < 16 && !(e && e.windowBits) && (t.windowBits += 32), t.windowBits > 15 && t.windowBits < 48 && (15 & t.windowBits) == 0 && (t.windowBits |= 15), this.err = 0, this.msg = "", this.ended = !1, this.chunks = [], this.strm = new l(), this.strm.avail_out = 0;
    var r = i.inflateInit2(this.strm, t.windowBits);
    if (r !== o.Z_OK || (this.header = new u(), i.inflateGetHeader(this.strm, this.header), t.dictionary && ("string" == typeof t.dictionary ? t.dictionary = a.string2buf(t.dictionary) : "[object ArrayBuffer]" === f.call(t.dictionary) && (t.dictionary = new Uint8Array(t.dictionary)), t.raw) && (r = i.inflateSetDictionary(this.strm, t.dictionary)) !== o.Z_OK)) throw Error(s[r]);
  }
  function c(e, t) {
    var r = new h(t);
    if (r.push(e, !0), r.err) throw r.msg || s[r.err];
    return r.result;
  }
  h.prototype.push = function (e, t) {
    var r,
      s,
      l,
      u,
      h,
      c = this.strm,
      d = this.options.chunkSize,
      p = this.options.dictionary,
      m = !1;
    if (this.ended) return !1;
    s = t === ~~t ? t : !0 === t ? o.Z_FINISH : o.Z_NO_FLUSH, "string" == typeof e ? c.input = a.binstring2buf(e) : "[object ArrayBuffer]" === f.call(e) ? c.input = new Uint8Array(e) : c.input = e, c.next_in = 0, c.avail_in = c.input.length;
    do {
      if (0 === c.avail_out && (c.output = new n.Buf8(d), c.next_out = 0, c.avail_out = d), (r = i.inflate(c, o.Z_NO_FLUSH)) === o.Z_NEED_DICT && p && (r = i.inflateSetDictionary(this.strm, p)), r === o.Z_BUF_ERROR && !0 === m && (r = o.Z_OK, m = !1), r !== o.Z_STREAM_END && r !== o.Z_OK) return this.onEnd(r), this.ended = !0, !1;
      c.next_out && (0 === c.avail_out || r === o.Z_STREAM_END || 0 === c.avail_in && (s === o.Z_FINISH || s === o.Z_SYNC_FLUSH)) && ("string" === this.options.to ? (l = a.utf8border(c.output, c.next_out), u = c.next_out - l, h = a.buf2string(c.output, l), c.next_out = u, c.avail_out = d - u, u && n.arraySet(c.output, c.output, l, u, 0), this.onData(h)) : this.onData(n.shrinkBuf(c.output, c.next_out))), 0 === c.avail_in && 0 === c.avail_out && (m = !0);
    } while ((c.avail_in > 0 || 0 === c.avail_out) && r !== o.Z_STREAM_END);
    return (r === o.Z_STREAM_END && (s = o.Z_FINISH), s === o.Z_FINISH) ? (r = i.inflateEnd(this.strm), this.onEnd(r), this.ended = !0, r === o.Z_OK) : (s === o.Z_SYNC_FLUSH && (this.onEnd(o.Z_OK), c.avail_out = 0), !0);
  }, h.prototype.onData = function (e) {
    this.chunks.push(e);
  }, h.prototype.onEnd = function (e) {
    e === o.Z_OK && ("string" === this.options.to ? this.result = this.chunks.join("") : this.result = n.flattenChunks(this.chunks)), this.chunks = [], this.err = e, this.msg = this.strm.msg;
  }, r.Inflate = h, r.inflate = c, r.inflateRaw = function (e, t) {
    return (t = t || {}).raw = !0, c(e, t);
  }, r.ungzip = c;
}
