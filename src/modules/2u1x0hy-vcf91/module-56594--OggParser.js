// Recovered factory; IDs 56594. Original names not inferred.
// Bundle: out/_next/static/chunks/2u1x0hy-vcf91.js
e => {
  "use strict";

  var t = e.i(81995),
    a = e.i(67396),
    r = e.i(93432),
    s = e.i(80713),
    i = e.i(68177),
    n = i,
    o = e.i(84724);
  class l extends (0, o.makeUnexpectedFileContentError)("Opus") {}
  class d {
    constructor(e) {
      if (e < 19) throw new l("ID-header-page 0 should be at least 19 bytes long");
      this.len = e;
    }
    get(e, a) {
      return {
        magicSignature: new t.StringType(8, "ascii").get(e, a + 0),
        version: t.UINT8.get(e, a + 8),
        channelCount: t.UINT8.get(e, a + 9),
        preSkip: t.UINT16_LE.get(e, a + 10),
        inputSampleRate: t.UINT32_LE.get(e, a + 12),
        outputGain: t.UINT16_LE.get(e, a + 16),
        channelMapping: t.UINT8.get(e, a + 18)
      };
    }
  }
  class g extends n.VorbisStream {
    constructor(e, t, a) {
      super(e, t), this.idHeader = null, this.lastPos = -1, this.tokenizer = a, this.durationOnLastPage = !0;
    }
    parseFirstPage(e, t) {
      if (this.metadata.setFormat("codec", "Opus"), this.idHeader = new d(t.length).get(t, 0), "OpusHead" !== this.idHeader.magicSignature) throw new l("Illegal ogg/Opus magic-signature");
      this.metadata.setFormat("sampleRate", this.idHeader.inputSampleRate), this.metadata.setFormat("numberOfChannels", this.idHeader.channelCount), this.metadata.setAudioOnly();
    }
    async parseFullPage(e) {
      "OpusTags" === new t.StringType(8, "ascii").get(e, 0) && (await this.parseUserCommentList(e, 8), this.lastPos = this.tokenizer.position - e.length);
    }
    calculateDuration(e) {
      if (this.lastPageHeader && (e || this.lastPageHeader.headerType.lastPage) && this.metadata.format.sampleRate && this.lastPageHeader.absoluteGranulePosition >= 0) {
        let e = this.lastPageHeader.absoluteGranulePosition - this.idHeader.preSkip;
        if (this.metadata.setFormat("numberOfSamples", e), this.metadata.setFormat("duration", e / 48e3), -1 !== this.lastPos && this.tokenizer.fileInfo.size && this.metadata.format.duration) {
          let e = this.tokenizer.fileInfo.size - this.lastPos;
          this.metadata.setFormat("bitrate", 8 * e / this.metadata.format.duration);
        }
      }
    }
  }
  var c = i,
    h = e.i(57233);
  let m = (0, r.default)("music-metadata:parser:ogg:speex");
  class u extends c.VorbisStream {
    constructor(e, t, a) {
      super(e, t);
    }
    parseFirstPage(e, a) {
      let r;
      m("First Ogg/Speex page");
      let s = (r = a, {
        speex: new t.StringType(8, "ascii").get(r, 0),
        version: h.trimRightNull(new t.StringType(20, "ascii").get(r, 8)),
        version_id: t.INT32_LE.get(r, 28),
        header_size: t.INT32_LE.get(r, 32),
        rate: t.INT32_LE.get(r, 36),
        mode: t.INT32_LE.get(r, 40),
        mode_bitstream_version: t.INT32_LE.get(r, 44),
        nb_channels: t.INT32_LE.get(r, 48),
        bitrate: t.INT32_LE.get(r, 52),
        frame_size: t.INT32_LE.get(r, 56),
        vbr: t.INT32_LE.get(r, 60),
        frames_per_packet: t.INT32_LE.get(r, 64),
        extra_headers: t.INT32_LE.get(r, 68),
        reserved1: t.INT32_LE.get(r, 72),
        reserved2: t.INT32_LE.get(r, 76)
      });
      this.metadata.setFormat("codec", `Speex ${s.version}`), this.metadata.setFormat("numberOfChannels", s.nb_channels), this.metadata.setFormat("sampleRate", s.rate), -1 !== s.bitrate && this.metadata.setFormat("bitrate", s.bitrate), this.metadata.setAudioOnly();
    }
  }
  let p = (0, r.default)("music-metadata:parser:ogg:theora");
  class f {
    constructor(e, t, a) {
      this.durationOnLastPage = !1, this.metadata = e;
    }
    async parsePage(e, t) {
      e.headerType.firstPage && (await this.parseFirstPage(e, t));
    }
    calculateDuration() {
      p("duration calculation not implemented");
    }
    async parseFirstPage(e, a) {
      let r;
      p("First Ogg/Theora page"), this.metadata.setFormat("codec", "Theora");
      let s = (r = a, {
        id: new t.StringType(7, "ascii").get(r, 0),
        vmaj: t.UINT8.get(r, 7),
        vmin: t.UINT8.get(r, 8),
        vrev: t.UINT8.get(r, 9),
        vmbw: t.UINT16_BE.get(r, 10),
        vmbh: t.UINT16_BE.get(r, 17),
        nombr: t.UINT24_BE.get(r, 37),
        nqual: t.UINT8.get(r, 40)
      });
      this.metadata.setFormat("bitrate", s.nombr), this.metadata.setFormat("hasVideo", !0);
    }
    flush() {
      return Promise.resolve();
    }
  }
  var T = o;
  let y = {
    len: 27,
    get: (e, a) => ({
      capturePattern: new t.StringType(4, "latin1").get(e, a),
      version: t.UINT8.get(e, a + 4),
      headerType: {
        continued: h.getBit(e, a + 5, 0),
        firstPage: h.getBit(e, a + 5, 1),
        lastPage: h.getBit(e, a + 5, 2)
      },
      absoluteGranulePosition: Number(t.UINT64_LE.get(e, a + 6)),
      streamSerialNumber: t.UINT32_LE.get(e, a + 14),
      pageSequenceNo: t.UINT32_LE.get(e, a + 18),
      pageChecksum: t.UINT32_LE.get(e, a + 22),
      page_segments: t.UINT8.get(e, a + 26)
    })
  };
  class b {
    static sum(e, t, a) {
      let r = new DataView(e.buffer, 0),
        s = 0;
      for (let e = t; e < t + a; ++e) s += r.getUint8(e);
      return s;
    }
    constructor(e) {
      this.len = e.page_segments;
    }
    get(e, t) {
      return {
        totalPageSize: b.sum(e, t, this.len)
      };
    }
  }
  var I = e.i(19460),
    P = e.i(4300),
    k = e.i(32248),
    w = e.i(83436);
  let S = (0, r.default)("music-metadata:parser:ogg:theora");
  class v {
    constructor(e, t, a) {
      this.durationOnLastPage = !1, this.metadata = e, this.options = t, this.tokenizer = a, this.flacParser = new P.FlacParser(this.metadata, this.tokenizer, t);
    }
    async parsePage(e, t) {
      e.headerType.firstPage && (await this.parseFirstPage(e, t));
    }
    calculateDuration() {
      S("duration calculation not implemented");
    }
    async parseFirstPage(e, t) {
      if (S("First Ogg/FLAC page"), "fLaC" !== (await k.FourCcToken.get(t, 9)).toString()) throw Error("Invalid FLAC preamble");
      let a = await I.BlockHeader.get(t, 13);
      await this.parseDataBlock(a, t.subarray(13 + I.BlockHeader.len));
    }
    async parseDataBlock(e, t) {
      switch (S(`blockHeader type=${e.type}, length=${e.length}`), e.type) {
        case I.BlockType.STREAMINFO:
          {
            let e = I.BlockStreamInfo.get(t, 0);
            return this.flacParser.processsStreamInfo(e);
          }
        case I.BlockType.PADDING:
        case I.BlockType.APPLICATION:
        case I.BlockType.SEEKTABLE:
          break;
        case I.BlockType.VORBIS_COMMENT:
          return this.flacParser.parseComment(t);
        case I.BlockType.PICTURE:
          if (!this.options.skipCovers) {
            let e = new w.VorbisPictureToken(t.length).get(t, 0);
            return this.flacParser.addPictureTag(e);
          }
          break;
        default:
          this.metadata.addWarning(`Unknown block type: ${e.type}`);
      }
      return this.tokenizer.ignore(e.length).then();
    }
    flush() {
      return Promise.resolve();
    }
  }
  class N extends (0, T.makeUnexpectedFileContentError)("Ogg") {}
  let C = (0, r.default)("music-metadata:parser:ogg");
  class E {
    constructor(e, t, a) {
      this.pageNumber = 0, this.closed = !1, this.metadata = e, this.streamSerial = t, this.options = a;
    }
    async parsePage(e, a) {
      this.pageNumber = a.pageSequenceNo, C("serial=%s page#=%s, Ogg.id=%s", a.streamSerialNumber, a.pageSequenceNo, a.capturePattern);
      let r = await e.readToken(new b(a));
      C("totalPageSize=%s", r.totalPageSize);
      let s = await e.readToken(new t.Uint8ArrayType(r.totalPageSize));
      if (C("firstPage=%s, lastPage=%s, continued=%s", a.headerType.firstPage, a.headerType.lastPage, a.headerType.continued), a.headerType.firstPage) {
        this.metadata.setFormat("container", "Ogg");
        let t = Array.from(s.subarray(0, 7)).filter(e => e >= 32 && e <= 126).map(e => String.fromCharCode(e)).join("");
        switch (t) {
          case "vorbis":
            C(`Set Ogg stream serial ${a.streamSerialNumber}, codec=Vorbis`), this.pageConsumer = new i.VorbisStream(this.metadata, this.options);
            break;
          case "OpusHea":
            C("Set page consumer to Ogg/Opus"), this.pageConsumer = new g(this.metadata, this.options, e);
            break;
          case "Speex  ":
            C("Set page consumer to Ogg/Speex"), this.pageConsumer = new u(this.metadata, this.options, e);
            break;
          case "fishead":
          case "theora":
            C("Set page consumer to Ogg/Theora"), this.pageConsumer = new f(this.metadata, this.options, e);
            break;
          case "FLAC":
            C("Set page consumer to Vorbis"), this.pageConsumer = new v(this.metadata, this.options, e);
            break;
          default:
            throw new N(`Ogg codec not recognized (id=${t}`);
        }
      }
      if (a.headerType.lastPage && (this.closed = !0), this.pageConsumer) await this.pageConsumer.parsePage(a, s);else throw Error("pageConsumer should be initialized");
    }
  }
  class U extends s.BasicParser {
    constructor() {
      super(...arguments), this.streams = new Map();
    }
    async parse() {
      let e;
      this.streams = new Map();
      let t = !1;
      try {
        do {
          if (e = await this.tokenizer.readToken(y), "OggS" !== e.capturePattern) throw new N("Invalid Ogg capture pattern");
          let t = this.streams.get(e.streamSerialNumber);
          if (t || (t = new E(this.metadata, e.streamSerialNumber, this.options), this.streams.set(e.streamSerialNumber, t)), await t.parsePage(this.tokenizer, e), t.pageNumber > 12 && !(this.options.duration && [...this.streams.values()].find(e => e.pageConsumer?.durationOnLastPage))) {
            C("Stop processing Ogg stream");
            break;
          }
        } while (![...this.streams.values()].every(e => e.closed));
      } catch (e) {
        if (e instanceof a.EndOfStreamError) C("Reached end-of-stream"), t = !0;else if (e instanceof N) this.metadata.addWarning(`Corrupt Ogg content at ${this.tokenizer.position}`);else throw e;
      }
      for (let e of this.streams.values()) e.closed || (this.metadata.addWarning(`End-of-stream reached before reaching last page in Ogg stream serial=${e.streamSerial}`), await e.pageConsumer?.flush()), e.pageConsumer?.calculateDuration(t);
    }
  }
  e.s(["OggParser", 0, U], 56594);
}
