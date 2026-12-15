// Recovered factory; IDs 4300, 68177, 19460. Original names not inferred.
// Bundle: out/_next/static/chunks/2u1x0hy-vcf91.js
e => {
  "use strict";

  var t = e.i(93432),
    a = e.i(81995),
    r = e.i(83436),
    s = e.i(29244),
    i = e.i(32248),
    n = e.i(53583),
    o = e.i(84724);
  let l = (0, t.default)("music-metadata:parser:ogg:vorbis1");
  class d extends (0, o.makeUnexpectedFileContentError)("Vorbis") {}
  class g {
    constructor(e, t) {
      this.pageSegments = [], this.durationOnLastPage = !0, this.metadata = e, this.options = t;
    }
    async parsePage(e, t) {
      if (this.lastPageHeader = e, e.headerType.firstPage) this.parseFirstPage(e, t);else {
        if (e.headerType.continued) {
          if (0 === this.pageSegments.length) throw new d("Cannot continue on previous page");
          this.pageSegments.push(t);
        }
        if (e.headerType.lastPage || !e.headerType.continued) {
          if (this.pageSegments.length > 0) {
            let e = g.mergeUint8Arrays(this.pageSegments);
            await this.parseFullPage(e);
          }
          this.pageSegments = e.headerType.lastPage ? [] : [t];
        }
      }
    }
    static mergeUint8Arrays(e) {
      let t = new Uint8Array(e.reduce((e, t) => e + t.length, 0));
      return e.forEach((e, a, r) => {
        let s = r.slice(0, a).reduce((e, t) => e + t.length, 0);
        t.set(e, s);
      }), t;
    }
    async flush() {
      await this.parseFullPage(g.mergeUint8Arrays(this.pageSegments));
    }
    async parseUserComment(e, t) {
      let a = new n.VorbisDecoder(e, t).parseUserComment();
      return await this.addTag(a.key, a.value), a.len;
    }
    async addTag(e, t) {
      if ("METADATA_BLOCK_PICTURE" === e && "string" == typeof t) {
        if (this.options.skipCovers) return void l("Ignore picture");
        t = r.VorbisPictureToken.fromBase64(t), l(`Push picture: id=${e}, format=${t.format}`);
      } else l(`Push tag: id=${e}, value=${t}`);
      await this.metadata.addTag("vorbis", e, t);
    }
    calculateDuration(e) {
      this.lastPageHeader && (e || this.lastPageHeader.headerType.lastPage) && this.metadata.format.sampleRate && this.lastPageHeader.absoluteGranulePosition >= 0 && (this.metadata.setFormat("numberOfSamples", this.lastPageHeader.absoluteGranulePosition), this.metadata.setFormat("duration", this.lastPageHeader.absoluteGranulePosition / this.metadata.format.sampleRate));
    }
    parseFirstPage(e, t) {
      this.metadata.setFormat("codec", "Vorbis I"), this.metadata.setFormat("hasAudio", !0), l("Parse first page");
      let a = r.CommonHeader.get(t, 0);
      if ("vorbis" !== a.vorbis) throw new d("Metadata does not look like Vorbis");
      if (1 === a.packetType) {
        let e = r.IdentificationHeader.get(t, r.CommonHeader.len);
        this.metadata.setFormat("sampleRate", e.sampleRate), this.metadata.setFormat("bitrate", e.bitrateNominal), this.metadata.setFormat("numberOfChannels", e.channelMode), l("sample-rate=%s[hz], bitrate=%s[b/s], channel-mode=%s", e.sampleRate, e.bitrateNominal, e.channelMode);
      } else throw new d("First Ogg page should be type 1: the identification header");
    }
    async parseFullPage(e) {
      let t = r.CommonHeader.get(e, 0);
      if (l("Parse full page: type=%s, byteLength=%s", t.packetType, e.byteLength), 3 === t.packetType) return this.parseUserCommentList(e, r.CommonHeader.len);
    }
    async parseUserCommentList(e, t) {
      let r = a.UINT32_LE.get(e, t);
      t += 4, t += r;
      let s = a.UINT32_LE.get(e, t);
      for (t += 4; s-- > 0;) t += await this.parseUserComment(e, t);
    }
  }
  e.s(["VorbisStream", 0, g], 68177);
  var c = o,
    h = e.i(57233);
  let m = {
      STREAMINFO: 0,
      PADDING: 1,
      APPLICATION: 2,
      SEEKTABLE: 3,
      VORBIS_COMMENT: 4,
      CUESHEET: 5,
      PICTURE: 6
    },
    u = {
      len: 4,
      get: (e, t) => ({
        lastBlock: h.getBit(e, t, 7),
        type: h.getBitAllignedNumber(e, t, 1, 7),
        length: a.UINT24_BE.get(e, t + 1)
      })
    },
    p = {
      len: 34,
      get: (e, t) => ({
        minimumBlockSize: a.UINT16_BE.get(e, t),
        maximumBlockSize: a.UINT16_BE.get(e, t + 2) / 1e3,
        minimumFrameSize: a.UINT24_BE.get(e, t + 4),
        maximumFrameSize: a.UINT24_BE.get(e, t + 7),
        sampleRate: a.UINT24_BE.get(e, t + 10) >> 4,
        channels: h.getBitAllignedNumber(e, t + 12, 4, 3) + 1,
        bitsPerSample: h.getBitAllignedNumber(e, t + 12, 7, 5) + 1,
        totalSamples: h.getBitAllignedNumber(e, t + 13, 4, 36),
        fileMD5: new a.Uint8ArrayType(16).get(e, t + 18)
      })
    };
  e.s(["BlockHeader", 0, u, "BlockStreamInfo", 0, p, "BlockType", 0, m], 19460);
  let f = (0, t.default)("music-metadata:parser:FLAC");
  class T extends (0, c.makeUnexpectedFileContentError)("FLAC") {}
  class y extends s.AbstractID3Parser {
    constructor() {
      super(...arguments), this.vorbisParser = new g(this.metadata, this.options);
    }
    async postId3v2Parse() {
      let e;
      if ("fLaC" !== (await this.tokenizer.readToken(i.FourCcToken)).toString()) throw new T("Invalid FLAC preamble");
      do e = await this.tokenizer.readToken(u), await this.parseDataBlock(e); while (!e.lastBlock);
      if (this.tokenizer.fileInfo.size && this.metadata.format.duration) {
        let e = this.tokenizer.fileInfo.size - this.tokenizer.position;
        this.metadata.setFormat("bitrate", 8 * e / this.metadata.format.duration);
      }
    }
    async parseDataBlock(e) {
      switch (f(`blockHeader type=${e.type}, length=${e.length}`), e.type) {
        case m.STREAMINFO:
          return this.readBlockStreamInfo(e.length);
        case m.PADDING:
        case m.APPLICATION:
        case m.SEEKTABLE:
          break;
        case m.VORBIS_COMMENT:
          return this.readComment(e.length);
        case m.CUESHEET:
          break;
        case m.PICTURE:
          await this.parsePicture(e.length);
          return;
        default:
          this.metadata.addWarning(`Unknown block type: ${e.type}`);
      }
      return this.tokenizer.ignore(e.length).then();
    }
    async readBlockStreamInfo(e) {
      if (e !== p.len) throw new T("Unexpected block-stream-info length");
      let t = await this.tokenizer.readToken(p);
      this.metadata.setFormat("container", "FLAC"), this.processsStreamInfo(t);
    }
    processsStreamInfo(e) {
      this.metadata.setFormat("codec", "FLAC"), this.metadata.setFormat("hasAudio", !0), this.metadata.setFormat("lossless", !0), this.metadata.setFormat("numberOfChannels", e.channels), this.metadata.setFormat("bitsPerSample", e.bitsPerSample), this.metadata.setFormat("sampleRate", e.sampleRate), e.totalSamples > 0 && this.metadata.setFormat("duration", e.totalSamples / e.sampleRate);
    }
    async readComment(e) {
      let t = await this.tokenizer.readToken(new a.Uint8ArrayType(e));
      return this.parseComment(t);
    }
    async parseComment(e) {
      let t = new n.VorbisDecoder(e, 0),
        a = t.readStringUtf8();
      a.length > 0 && this.metadata.setFormat("tool", a);
      let r = t.readInt32(),
        s = Array(r);
      for (let e = 0; e < r; e++) s[e] = t.parseUserComment();
      await Promise.all(s.map(e => ("ENCODER" === e.key && this.metadata.setFormat("tool", e.value), this.addTag(e.key, e.value))));
    }
    async parsePicture(e) {
      return this.options.skipCovers ? this.tokenizer.ignore(e) : this.addPictureTag(await this.tokenizer.readToken(new r.VorbisPictureToken(e)));
    }
    addPictureTag(e) {
      return this.addTag("METADATA_BLOCK_PICTURE", e);
    }
    addTag(e, t) {
      return this.vorbisParser.addTag(e, t);
    }
  }
  e.s(["FlacParser", 0, y], 4300);
}
