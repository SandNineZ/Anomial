// Recovered factory; IDs 18001, 52333, 32248. Original names not inferred.
// Bundle: out/_next/static/chunks/2m_f4lexa8oso.js
e => {
  "use strict";

  var t = e.i(93432),
    r = e.i(67396);
  class n {
    constructor() {
      this.endOfStream = !1, this.interrupted = !1, this.peekQueue = [];
    }
    async peek(e, t = !1) {
      let r = await this.read(e, t);
      return this.peekQueue.push(e.subarray(0, r)), r;
    }
    async read(e, t = !1) {
      if (0 === e.length) return 0;
      let n = this.readFromPeekBuffer(e);
      if (this.endOfStream || (n += await this.readRemainderFromStream(e.subarray(n), t)), 0 === n && !t) throw new r.EndOfStreamError();
      return n;
    }
    readFromPeekBuffer(e) {
      let t = e.length,
        r = 0;
      for (; this.peekQueue.length > 0 && t > 0;) {
        let n = this.peekQueue.pop();
        if (!n) throw Error("peekData should be defined");
        let i = Math.min(n.length, t);
        e.set(n.subarray(0, i), r), r += i, t -= i, i < n.length && this.peekQueue.push(n.subarray(i));
      }
      return r;
    }
    async readRemainderFromStream(e, t) {
      let n = 0;
      for (; n < e.length && !this.endOfStream;) {
        if (this.interrupted) throw new r.AbortError();
        let i = await this.readFromStream(e.subarray(n), t);
        if (0 === i) break;
        n += i;
      }
      if (!t && n < e.length) throw new r.EndOfStreamError();
      return n;
    }
  }
  class i extends n {
    constructor(e) {
      super(), this.reader = e;
    }
    async abort() {
      return this.close();
    }
    async close() {
      this.reader.releaseLock();
    }
  }
  class s extends i {
    async readFromStream(e, t) {
      if (0 === e.length) return 0;
      let r = await this.reader.read(new Uint8Array(e.length), {
        min: t ? void 0 : e.length
      });
      return (r.done && (this.endOfStream = r.done), r.value) ? (e.set(r.value), r.value.length) : 0;
    }
  }
  class o extends n {
    constructor(e) {
      super(), this.reader = e, this.buffer = null;
    }
    writeChunk(e, t) {
      let r = Math.min(t.length, e.length);
      return e.set(t.subarray(0, r)), r < t.length ? this.buffer = t.subarray(r) : this.buffer = null, r;
    }
    async readFromStream(e, t) {
      if (0 === e.length) return 0;
      let n = 0;
      for (this.buffer && (n += this.writeChunk(e, this.buffer)); n < e.length && !this.endOfStream;) {
        let t = await this.reader.read();
        if (t.done) {
          this.endOfStream = !0;
          break;
        }
        t.value && (n += this.writeChunk(e.subarray(n), t.value));
      }
      if (!t && 0 === n && this.endOfStream) throw new r.EndOfStreamError();
      return n;
    }
    abort() {
      return this.interrupted = !0, this.reader.cancel();
    }
    async close() {
      await this.abort(), this.reader.releaseLock();
    }
  }
  class a {
    constructor(e) {
      this.numBuffer = new Uint8Array(8), this.position = 0, this.onClose = e?.onClose, e?.abortSignal && e.abortSignal.addEventListener("abort", () => {
        this.abort();
      });
    }
    async readToken(e, t = this.position) {
      let n = new Uint8Array(e.len);
      if ((await this.readBuffer(n, {
        position: t
      })) < e.len) throw new r.EndOfStreamError();
      return e.get(n, 0);
    }
    async peekToken(e, t = this.position) {
      let n = new Uint8Array(e.len);
      if ((await this.peekBuffer(n, {
        position: t
      })) < e.len) throw new r.EndOfStreamError();
      return e.get(n, 0);
    }
    async readNumber(e) {
      if ((await this.readBuffer(this.numBuffer, {
        length: e.len
      })) < e.len) throw new r.EndOfStreamError();
      return e.get(this.numBuffer, 0);
    }
    async peekNumber(e) {
      if ((await this.peekBuffer(this.numBuffer, {
        length: e.len
      })) < e.len) throw new r.EndOfStreamError();
      return e.get(this.numBuffer, 0);
    }
    async ignore(e) {
      if (e < 0) throw RangeError("ignore length must be ≥ 0 bytes");
      if (void 0 !== this.fileInfo.size) {
        let t = this.fileInfo.size - this.position;
        if (e > t) return this.position += t, t;
      }
      return this.position += e, e;
    }
    async close() {
      await this.abort(), await this.onClose?.();
    }
    normalizeOptions(e, t) {
      if (!this.supportsRandomAccess() && t && void 0 !== t.position && t.position < this.position) throw Error("`options.position` must be equal or greater than `tokenizer.position`");
      return {
        ...{
          mayBeLess: !1,
          offset: 0,
          length: e.length,
          position: this.position
        },
        ...t
      };
    }
    abort() {
      return Promise.resolve();
    }
  }
  class l extends a {
    constructor(e, t) {
      super(t), this.streamReader = e, this.fileInfo = t?.fileInfo ?? {};
    }
    async readBuffer(e, t) {
      let n = this.normalizeOptions(e, t),
        i = n.position - this.position;
      if (i > 0) return await this.ignore(i), this.readBuffer(e, t);
      if (i < 0) throw Error("`options.position` must be equal or greater than `tokenizer.position`");
      if (0 === n.length) return 0;
      let s = await this.streamReader.read(e.subarray(0, n.length), n.mayBeLess);
      if (this.position += s, (!t || !t.mayBeLess) && s < n.length) throw new r.EndOfStreamError();
      return s;
    }
    async peekBuffer(e, t) {
      let n = this.normalizeOptions(e, t),
        i = 0;
      if (n.position) {
        let t = n.position - this.position;
        if (t > 0) {
          let r = new Uint8Array(n.length + t);
          return i = await this.peekBuffer(r, {
            mayBeLess: n.mayBeLess
          }), e.set(r.subarray(t)), i - t;
        }
        if (t < 0) throw Error("Cannot peek from a negative offset in a stream");
      }
      if (n.length > 0) {
        try {
          i = await this.streamReader.peek(e.subarray(0, n.length), n.mayBeLess);
        } catch (e) {
          if (t?.mayBeLess && e instanceof r.EndOfStreamError) return 0;
          throw e;
        }
        if (!n.mayBeLess && i < n.length) throw new r.EndOfStreamError();
      }
      return i;
    }
    async ignore(e) {
      if (e < 0) throw RangeError("ignore length must be ≥ 0 bytes");
      let t = Math.min(256e3, e),
        r = new Uint8Array(t),
        n = 0;
      for (; n < e;) {
        let i = e - n,
          s = await this.readBuffer(r, {
            length: Math.min(t, i)
          });
        if (s < 0) return s;
        n += s;
      }
      return n;
    }
    abort() {
      return this.streamReader.abort();
    }
    async close() {
      return this.streamReader.close();
    }
    supportsRandomAccess() {
      return !1;
    }
  }
  class u extends a {
    constructor(e, t) {
      super(t), this.uint8Array = e, this.fileInfo = {
        ...(t?.fileInfo ?? {}),
        ...{
          size: e.length
        }
      };
    }
    async readBuffer(e, t) {
      t?.position && (this.position = t.position);
      let r = await this.peekBuffer(e, t);
      return this.position += r, r;
    }
    async peekBuffer(e, t) {
      let n = this.normalizeOptions(e, t),
        i = Math.min(this.uint8Array.length - n.position, n.length);
      if (!n.mayBeLess && i < n.length) throw new r.EndOfStreamError();
      return e.set(this.uint8Array.subarray(n.position, n.position + i)), i;
    }
    close() {
      return super.close();
    }
    supportsRandomAccess() {
      return !0;
    }
    setPosition(e) {
      this.position = e;
    }
  }
  class c extends a {
    constructor(e, t) {
      super(t), this.blob = e, this.fileInfo = {
        ...(t?.fileInfo ?? {}),
        ...{
          size: e.size,
          mimeType: e.type
        }
      };
    }
    async readBuffer(e, t) {
      t?.position && (this.position = t.position);
      let r = await this.peekBuffer(e, t);
      return this.position += r, r;
    }
    async peekBuffer(e, t) {
      let n = this.normalizeOptions(e, t),
        i = Math.min(this.blob.size - n.position, n.length);
      if (!n.mayBeLess && i < n.length) throw new r.EndOfStreamError();
      let s = await this.blob.slice(n.position, n.position + i).arrayBuffer();
      return e.set(new Uint8Array(s)), i;
    }
    close() {
      return super.close();
    }
    supportsRandomAccess() {
      return !0;
    }
    setPosition(e) {
      this.position = e;
    }
  }
  function f(e, t) {
    return new u(e, t);
  }
  e.s(["fromBlob", 0, function (e, t) {
    return new c(e, t);
  }, "fromBuffer", 0, f, "fromWebStream", 0, function (e, t) {
    let r = function (e) {
        try {
          let t = e.getReader({
            mode: "byob"
          });
          if (t instanceof ReadableStreamDefaultReader) return new o(t);
          return new s(t);
        } catch (t) {
          if (t instanceof TypeError) return new o(e.getReader());
          throw t;
        }
      }(e),
      n = t ?? {},
      i = n.onClose;
    return n.onClose = async () => {
      if (await r.close(), i) return i();
    }, new l(r, n);
  }], 52333);
  var h = e.i(81995),
    d = e.i(57233),
    g = e.i(80713),
    p = e.i(34454),
    m = e.i(84724);
  let w = /^[\x21-\x7e©][\x20-\x7e\x00()]{3}/,
    y = {
      len: 4,
      get: (e, t) => {
        let r = (0, p.textDecode)(e.subarray(t, t + y.len), "latin1");
        if (!r.match(w)) throw new m.FieldDecodingError(`FourCC contains invalid characters: ${d.a2hex(r)} "${r}"`);
        return r;
      },
      put: (e, t, r) => {
        let n = (0, p.textEncode)(r, "latin1");
        if (4 !== n.length) throw new m.InternalParserError("Invalid length");
        return e.set(n, t), t + 4;
      }
    };
  e.s(["FourCcToken", 0, y], 32248);
  let C = {
      len: 52,
      get: (e, t) => ({
        ID: y.get(e, t),
        version: h.UINT32_LE.get(e, t + 4) / 1e3,
        descriptorBytes: h.UINT32_LE.get(e, t + 8),
        headerBytes: h.UINT32_LE.get(e, t + 12),
        seekTableBytes: h.UINT32_LE.get(e, t + 16),
        headerDataBytes: h.UINT32_LE.get(e, t + 20),
        apeFrameDataBytes: h.UINT32_LE.get(e, t + 24),
        apeFrameDataBytesHigh: h.UINT32_LE.get(e, t + 28),
        terminatingDataBytes: h.UINT32_LE.get(e, t + 32),
        fileMD5: new h.Uint8ArrayType(16).get(e, t + 36)
      })
    },
    E = {
      len: 24,
      get: (e, t) => ({
        compressionLevel: h.UINT16_LE.get(e, t),
        formatFlags: h.UINT16_LE.get(e, t + 2),
        blocksPerFrame: h.UINT32_LE.get(e, t + 4),
        finalFrameBlocks: h.UINT32_LE.get(e, t + 8),
        totalFrames: h.UINT32_LE.get(e, t + 12),
        bitsPerSample: h.UINT16_LE.get(e, t + 16),
        channel: h.UINT16_LE.get(e, t + 18),
        sampleRate: h.UINT32_LE.get(e, t + 20)
      })
    },
    b = {
      len: 32,
      get: (e, t) => ({
        ID: new h.StringType(8, "ascii").get(e, t),
        version: h.UINT32_LE.get(e, t + 8),
        size: h.UINT32_LE.get(e, t + 12),
        fields: h.UINT32_LE.get(e, t + 16),
        flags: U(h.UINT32_LE.get(e, t + 20))
      })
    },
    F = {
      len: 8,
      get: (e, t) => ({
        size: h.UINT32_LE.get(e, t),
        flags: U(h.UINT32_LE.get(e, t + 4))
      })
    };
  function U(e) {
    return {
      containsHeader: (-0x80000000 & e) != 0,
      containsFooter: (0x40000000 & e) != 0,
      isHeader: (0x20000000 & e) != 0,
      readOnly: (1 & e) != 0,
      dataType: (6 & e) >> 1
    };
  }
  var T = m;
  let k = (0, t.default)("music-metadata:parser:APEv2"),
    B = "APEv2",
    I = "APETAGEX";
  class A extends (0, T.makeUnexpectedFileContentError)("APEv2") {}
  class v extends g.BasicParser {
    constructor() {
      super(...arguments), this.ape = {};
    }
    static calculateDuration(e) {
      let t = e.totalFrames > 1 ? e.blocksPerFrame * (e.totalFrames - 1) : 0;
      return (t += e.finalFrameBlocks) / e.sampleRate;
    }
    static async findApeFooterOffset(e, t) {
      let r = new Uint8Array(b.len),
        n = e.position;
      if (t <= b.len) return void k(`Offset is too small to read APE footer: offset=${t}`);
      if (t > b.len) {
        await e.readBuffer(r, {
          position: t - b.len
        }), e.setPosition(n);
        let i = b.get(r, 0);
        if ("APETAGEX" === i.ID) return i.flags.isHeader ? k(`APE Header found at offset=${t - b.len}`) : (k(`APE Footer found at offset=${t - b.len}`), t -= i.size), {
          footer: i,
          offset: t
        };
      }
    }
    static parseTagFooter(e, t, r) {
      let n = b.get(t, t.length - b.len);
      if (n.ID !== I) throw new A("Unexpected APEv2 Footer ID preamble value");
      return f(t), new v(e, f(t), r).parseTags(n);
    }
    async tryParseApeHeader() {
      if (this.tokenizer.fileInfo.size && this.tokenizer.fileInfo.size - this.tokenizer.position < b.len) return void k("No APEv2 header found, end-of-file reached");
      let e = await this.tokenizer.peekToken(b);
      if (e.ID === I) return await this.tokenizer.ignore(b.len), this.parseTags(e);
      if (k(`APEv2 header not found at offset=${this.tokenizer.position}`), this.tokenizer.fileInfo.size) {
        let e = new Uint8Array(this.tokenizer.fileInfo.size - this.tokenizer.position);
        return await this.tokenizer.readBuffer(e), v.parseTagFooter(this.metadata, e, this.options);
      }
    }
    async parse() {
      let e = await this.tokenizer.readToken(C);
      if ("MAC " !== e.ID) throw new A("Unexpected descriptor ID");
      this.ape.descriptor = e;
      let t = e.descriptorBytes - C.len,
        r = await (t > 0 ? this.parseDescriptorExpansion(t) : this.parseHeader());
      return this.metadata.setAudioOnly(), await this.tokenizer.ignore(r.forwardBytes), this.tryParseApeHeader();
    }
    async parseTags(e) {
      let t = new Uint8Array(256),
        r = e.size - b.len;
      k(`Parse APE tags at offset=${this.tokenizer.position}, size=${r}`);
      for (let n = 0; n < e.fields; n++) {
        if (r < F.len) {
          this.metadata.addWarning(`APEv2 Tag-header: ${e.fields - n} items remaining, but no more tag data to read.`);
          break;
        }
        let i = await this.tokenizer.readToken(F);
        r -= F.len + i.size, await this.tokenizer.peekBuffer(t, {
          length: Math.min(t.length, r)
        });
        let s = d.findZero(t),
          o = await this.tokenizer.readToken(new h.StringType(s, "ascii"));
        switch (await this.tokenizer.ignore(1), r -= o.length + 1, i.flags.dataType) {
          case 0:
            {
              let e = (await this.tokenizer.readToken(new h.StringType(i.size, "utf8"))).split(/\x00/g);
              await Promise.all(e.map(e => this.metadata.addTag(B, o, e)));
              break;
            }
          case 1:
            if (this.options.skipCovers) await this.tokenizer.ignore(i.size);else {
              let e = new Uint8Array(i.size);
              await this.tokenizer.readBuffer(e), s = d.findZero(e);
              let t = (0, p.textDecode)(e.subarray(0, s), "utf-8"),
                r = e.subarray(s + 1);
              await this.metadata.addTag(B, o, {
                description: t,
                data: r
              });
            }
            break;
          case 2:
            k(`Ignore external info ${o}`), await this.tokenizer.ignore(i.size);
            break;
          case 3:
            k(`Ignore external info ${o}`), this.metadata.addWarning(`APEv2 header declares a reserved datatype for "${o}"`), await this.tokenizer.ignore(i.size);
        }
      }
    }
    async parseDescriptorExpansion(e) {
      return await this.tokenizer.ignore(e), this.parseHeader();
    }
    async parseHeader() {
      let e = await this.tokenizer.readToken(E);
      if (this.metadata.setFormat("lossless", !0), this.metadata.setFormat("container", "Monkey's Audio"), this.metadata.setFormat("bitsPerSample", e.bitsPerSample), this.metadata.setFormat("sampleRate", e.sampleRate), this.metadata.setFormat("numberOfChannels", e.channel), this.metadata.setFormat("duration", v.calculateDuration(e)), !this.ape.descriptor) throw new A("Missing APE descriptor");
      return {
        forwardBytes: this.ape.descriptor.seekTableBytes + this.ape.descriptor.headerDataBytes + this.ape.descriptor.apeFrameDataBytes + this.ape.descriptor.terminatingDataBytes
      };
    }
  }
  e.s(["APEv2Parser", 0, v, "tryParseApeHeader", 0, function (e, t, r) {
    return new v(e, t, r).tryParseApeHeader();
  }], 18001);
}
