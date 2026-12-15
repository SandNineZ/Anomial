// Recovered factory; IDs 44279. Original names not inferred.
// Bundle: out/_next/static/chunks/0a5uqqa0eh9-l.js
e => {
  "use strict";

  var t = e.i(67396),
    a = e.i(52333),
    r = e.i(81995),
    i = e.i(93432);
  let n = {
    len: 8,
    get: (e, t) => ({
      chunkID: new r.StringType(4, "latin1").get(e, t),
      chunkSize: r.UINT32_LE.get(e, t + 4)
    })
  };
  class s {
    constructor(e) {
      this.tagHeader = e, this.len = e.chunkSize, this.len += 1 & this.len;
    }
    get(e, t) {
      return new r.StringType(this.tagHeader.chunkSize, "ascii").get(e, t);
    }
  }
  var d = e.i(84724);
  class o extends (0, d.makeUnexpectedFileContentError)("Wave") {}
  let l = {
    1: "PCM",
    2: "ADPCM",
    3: "IEEE_FLOAT",
    6: "ALAW",
    7: "MULAW",
    17: "DVI_ADPCM",
    49: "GSM610",
    5632: "MPEG_ADTS_AAC",
    5634: "MPEG_LOAS",
    255: "RAW_AAC1",
    146: "DOLBY_AC3_SPDIF",
    8192: "DVM",
    576: "RAW_SPORT",
    577: "ESST_AC3",
    9: "DRM",
    8193: "DTS2",
    80: "MPEG",
    85: "MPEGLAYER3"
  };
  class c {
    constructor(e) {
      if (e.chunkSize < 16) throw new o("Invalid chunk size");
      this.len = e.chunkSize;
    }
    get(e, t) {
      return {
        wFormatTag: r.UINT16_LE.get(e, t),
        nChannels: r.UINT16_LE.get(e, t + 2),
        nSamplesPerSec: r.UINT32_LE.get(e, t + 4),
        nAvgBytesPerSec: r.UINT32_LE.get(e, t + 8),
        nBlockAlign: r.UINT16_LE.get(e, t + 12),
        wBitsPerSample: r.UINT16_LE.get(e, t + 14)
      };
    }
  }
  class h {
    constructor(e) {
      if (e.chunkSize < 4) throw new o("Invalid fact chunk size.");
      this.len = e.chunkSize;
    }
    get(e, t) {
      return {
        dwSampleLength: r.UINT32_LE.get(e, t)
      };
    }
  }
  var g = e.i(73848),
    u = e.i(57233),
    m = e.i(32248),
    f = e.i(80713);
  let T = {
      len: 420,
      get: (e, t) => ({
        description: (0, u.stripNulls)(new r.StringType(256, "ascii").get(e, t)).trim(),
        originator: (0, u.stripNulls)(new r.StringType(32, "ascii").get(e, t + 256)).trim(),
        originatorReference: (0, u.stripNulls)(new r.StringType(32, "ascii").get(e, t + 288)).trim(),
        originationDate: (0, u.stripNulls)(new r.StringType(10, "ascii").get(e, t + 320)).trim(),
        originationTime: (0, u.stripNulls)(new r.StringType(8, "ascii").get(e, t + 330)).trim(),
        timeReferenceLow: r.UINT32_LE.get(e, t + 338),
        timeReferenceHigh: r.UINT32_LE.get(e, t + 342),
        version: r.UINT16_LE.get(e, t + 346),
        umid: new r.Uint8ArrayType(64).get(e, t + 348),
        loudnessValue: r.UINT16_LE.get(e, t + 412),
        maxTruePeakLevel: r.UINT16_LE.get(e, t + 414),
        maxMomentaryLoudness: r.UINT16_LE.get(e, t + 416),
        maxShortTermLoudness: r.UINT16_LE.get(e, t + 418)
      })
    },
    p = (0, i.default)("music-metadata:parser:RIFF");
  class k extends f.BasicParser {
    constructor() {
      super(...arguments), this.blockAlign = 0, this.avgBytesPerSec = 0;
    }
    async parse() {
      let e = await this.tokenizer.readToken(n);
      if (p(`pos=${this.tokenizer.position}, parse: chunkID=${e.chunkID}`), "RIFF" === e.chunkID) return this.metadata.setAudioOnly(), this.parseRiffChunk(e.chunkSize).catch(e => {
        if (!(e instanceof t.EndOfStreamError)) throw e;
      });
    }
    async parseRiffChunk(e) {
      let t = await this.tokenizer.readToken(m.FourCcToken);
      if (this.metadata.setFormat("container", t), "WAVE" === t) return this.readWaveChunk(e - m.FourCcToken.len);
      throw new o(`Unsupported RIFF format: RIFF/${t}`);
    }
    async readWaveChunk(e) {
      for (; e >= n.len;) {
        let t = await this.tokenizer.readToken(n);
        switch (e -= n.len + t.chunkSize, t.chunkSize > e && this.metadata.addWarning("Data chunk size exceeds file size"), this.header = t, p(`pos=${this.tokenizer.position}, readChunk: chunkID=RIFF/WAVE/${t.chunkID}`), t.chunkID) {
          case "LIST":
            await this.parseListTag(t);
            break;
          case "fact":
            this.metadata.setFormat("lossless", !1), this.fact = await this.tokenizer.readToken(new h(t));
            break;
          case "fmt ":
            {
              let e = await this.tokenizer.readToken(new c(t)),
                a = l[e.wFormatTag];
              a || (p(`WAVE/non-PCM format=${e.wFormatTag}`), a = `non-PCM (${e.wFormatTag})`), this.metadata.setFormat("codec", a), this.metadata.setFormat("bitsPerSample", e.wBitsPerSample), this.metadata.setFormat("sampleRate", e.nSamplesPerSec), this.metadata.setFormat("numberOfChannels", e.nChannels), this.blockAlign = e.nBlockAlign, this.avgBytesPerSec = e.nAvgBytesPerSec;
              break;
            }
          case "id3 ":
          case "ID3 ":
            {
              let e = await this.tokenizer.readToken(new r.Uint8ArrayType(t.chunkSize)),
                i = a.fromBuffer(e);
              await new g.ID3v2Parser().parse(this.metadata, i, this.options);
              break;
            }
          case "data":
            {
              !1 !== this.metadata.format.lossless && this.metadata.setFormat("lossless", !0);
              let e = t.chunkSize;
              if (this.tokenizer.fileInfo.size) {
                let t = this.tokenizer.fileInfo.size - this.tokenizer.position;
                t < e && (this.metadata.addWarning("data chunk length exceeding file length"), e = t);
              }
              let a = this.fact ? this.fact.dwSampleLength : 0xffffffff === e ? void 0 : e / this.blockAlign;
              a && (this.metadata.setFormat("numberOfSamples", a), this.metadata.format.sampleRate && this.metadata.setFormat("duration", a / this.metadata.format.sampleRate)), this.avgBytesPerSec > 0 ? this.metadata.setFormat("bitrate", 8 * this.avgBytesPerSec) : this.metadata.format.duration && this.metadata.setFormat("bitrate", 8 * e / this.metadata.format.duration), await this.tokenizer.ignore(t.chunkSize);
              break;
            }
          case "bext":
            {
              let e = await this.tokenizer.readToken(T);
              Object.keys(e).forEach(t => {
                this.metadata.addTag("exif", `bext.${t}`, e[t]);
              });
              let a = t.chunkSize - T.len;
              await this.tokenizer.ignore(a);
              break;
            }
          case "\0\0\0\0":
            p(`Ignore padding chunk: RIFF/${t.chunkID} of ${t.chunkSize} bytes`), this.metadata.addWarning(`Ignore chunk: RIFF/${t.chunkID}`), await this.tokenizer.ignore(t.chunkSize);
            break;
          default:
            p(`Ignore chunk: RIFF/${t.chunkID} of ${t.chunkSize} bytes`), this.metadata.addWarning(`Ignore chunk: RIFF/${t.chunkID}`), await this.tokenizer.ignore(t.chunkSize);
        }
        this.header.chunkSize % 2 == 1 && (p("Read odd padding byte"), await this.tokenizer.ignore(1));
      }
    }
    async parseListTag(e) {
      let t = await this.tokenizer.readToken(new r.StringType(4, "latin1"));
      return (p("pos=%s, parseListTag: chunkID=RIFF/WAVE/LIST/%s", this.tokenizer.position, t), "INFO" === t) ? this.parseRiffInfoTags(e.chunkSize - 4) : (this.metadata.addWarning(`Ignore chunk: RIFF/WAVE/LIST/${t}`), p(`Ignoring chunkID=RIFF/WAVE/LIST/${t}`), this.tokenizer.ignore(e.chunkSize - 4).then());
    }
    async parseRiffInfoTags(e) {
      for (; e >= 8;) {
        let t = await this.tokenizer.readToken(n),
          a = new s(t),
          r = await this.tokenizer.readToken(a);
        this.addTag(t.chunkID, u.stripNulls(r)), e -= 8 + a.len;
      }
      if (0 !== e) throw new o(`Illegal remaining size: ${e}`);
    }
    addTag(e, t) {
      this.metadata.addTag("exif", e, t);
    }
  }
  e.s(["WaveParser", 0, k], 44279);
}
