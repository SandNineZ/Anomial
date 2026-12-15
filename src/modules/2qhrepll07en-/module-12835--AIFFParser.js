// Recovered factory; IDs 12835. Original names not inferred.
// Bundle: out/_next/static/chunks/2qhrepll07en-.js
e => {
  "use strict";

  var t = e.i(81995),
    a = e.i(93432),
    r = e.i(67396),
    i = e.i(52333),
    s = e.i(73848),
    n = e.i(32248),
    d = e.i(80713),
    o = e.i(84724);
  let l = {
    NONE: "not compressed	PCM	Apple Computer",
    sowt: "PCM (byte swapped)",
    fl32: "32-bit floating point IEEE 32-bit float",
    fl64: "64-bit floating point IEEE 64-bit float	Apple Computer",
    alaw: "ALaw 2:1	8-bit ITU-T G.711 A-law",
    ulaw: "µLaw 2:1	8-bit ITU-T G.711 µ-law	Apple Computer",
    ULAW: "CCITT G.711 u-law 8-bit ITU-T G.711 µ-law",
    ALAW: "CCITT G.711 A-law 8-bit ITU-T G.711 A-law",
    FL32: "Float 32	IEEE 32-bit float "
  };
  class c extends (0, o.makeUnexpectedFileContentError)("AIFF") {}
  class h {
    constructor(e, t) {
      this.isAifc = t;
      const a = t ? 22 : 18;
      if (e.chunkSize < a) throw new c(`COMMON CHUNK size should always be at least ${a}`);
      this.len = e.chunkSize;
    }
    get(e, a) {
      let r = t.UINT16_BE.get(e, a + 8) - 16398,
        i = t.UINT16_BE.get(e, a + 8 + 2),
        s = {
          numChannels: t.UINT16_BE.get(e, a),
          numSampleFrames: t.UINT32_BE.get(e, a + 2),
          sampleSize: t.UINT16_BE.get(e, a + 6),
          sampleRate: r < 0 ? i >> Math.abs(r) : i << r
        };
      if (this.isAifc) {
        if (s.compressionType = n.FourCcToken.get(e, a + 18), this.len > 22) {
          let r = t.UINT8.get(e, a + 22);
          if (r > 0) {
            let i = (r + 1) % 2;
            if (23 + r + i === this.len) s.compressionName = new t.StringType(r, "latin1").get(e, a + 23);else throw new c("Illegal pstring length");
          } else s.compressionName = void 0;
        }
      } else s.compressionName = "PCM";
      return s;
    }
  }
  let u = {
      len: 8,
      get: (e, a) => ({
        chunkID: n.FourCcToken.get(e, a),
        chunkSize: Number(BigInt(t.UINT32_BE.get(e, a + 4)))
      })
    },
    g = (0, a.default)("music-metadata:parser:aiff");
  class m extends d.BasicParser {
    constructor() {
      super(...arguments), this.isCompressed = null;
    }
    async parse() {
      if ("FORM" !== (await this.tokenizer.readToken(u)).chunkID) throw new c("Invalid Chunk-ID, expected 'FORM'");
      let e = await this.tokenizer.readToken(n.FourCcToken);
      switch (e) {
        case "AIFF":
          this.metadata.setFormat("container", e), this.isCompressed = !1;
          break;
        case "AIFC":
          this.metadata.setFormat("container", "AIFF-C"), this.isCompressed = !0;
          break;
        default:
          throw new c(`Unsupported AIFF type: ${e}`);
      }
      this.metadata.setFormat("lossless", !this.isCompressed), this.metadata.setAudioOnly();
      try {
        for (; !this.tokenizer.fileInfo.size || this.tokenizer.fileInfo.size - this.tokenizer.position >= u.len;) {
          g(`Reading AIFF chunk at offset=${this.tokenizer.position}`);
          let e = await this.tokenizer.readToken(u),
            t = 2 * Math.round(e.chunkSize / 2),
            a = await this.readData(e);
          await this.tokenizer.ignore(t - a);
        }
      } catch (e) {
        if (e instanceof r.EndOfStreamError) g("End-of-stream");else throw e;
      }
    }
    async readData(e) {
      switch (e.chunkID) {
        case "COMM":
          {
            if (null === this.isCompressed) throw new c("Failed to parse AIFF.COMM chunk when compression type is unknown");
            let t = await this.tokenizer.readToken(new h(e, this.isCompressed));
            return this.metadata.setFormat("bitsPerSample", t.sampleSize), this.metadata.setFormat("sampleRate", t.sampleRate), this.metadata.setFormat("numberOfChannels", t.numChannels), this.metadata.setFormat("numberOfSamples", t.numSampleFrames), this.metadata.setFormat("duration", t.numSampleFrames / t.sampleRate), (t.compressionName || t.compressionType) && this.metadata.setFormat("codec", t.compressionName ?? l[t.compressionType]), e.chunkSize;
          }
        case "ID3 ":
          {
            let a = await this.tokenizer.readToken(new t.Uint8ArrayType(e.chunkSize)),
              r = i.fromBuffer(a);
            return await new s.ID3v2Parser().parse(this.metadata, r, this.options), e.chunkSize;
          }
        case "SSND":
          return this.metadata.format.duration && this.metadata.setFormat("bitrate", 8 * e.chunkSize / this.metadata.format.duration), 0;
        case "NAME":
        case "AUTH":
        case "(c) ":
        case "ANNO":
          return this.readTextChunk(e);
        default:
          return g(`Ignore chunk id=${e.chunkID}, size=${e.chunkSize}`), 0;
      }
    }
    async readTextChunk(e) {
      let a = (await this.tokenizer.readToken(new t.StringType(e.chunkSize, "ascii"))).split("\0").map(e => e.trim()).filter(e => e?.length);
      return await Promise.all(a.map(t => this.metadata.addTag("AIFF", e.chunkID, t))), e.chunkSize;
    }
  }
  e.s(["AIFFParser", 0, m], 12835);
}
