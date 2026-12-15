// Recovered factory; IDs 92345. Original names not inferred.
// Bundle: out/_next/static/chunks/1r_dleg14bvl5.js
e => {
  "use strict";

  var t = e.i(93432),
    a = e.i(29244),
    r = e.i(81995),
    i = e.i(32248);
  let s = {
      len: 12,
      get: (e, t) => ({
        id: i.FourCcToken.get(e, t),
        size: r.UINT64_LE.get(e, t + 4)
      })
    },
    n = {
      len: 16,
      get: (e, t) => ({
        fileSize: r.INT64_LE.get(e, t),
        metadataPointer: r.INT64_LE.get(e, t + 8)
      })
    },
    d = {
      len: 40,
      get: (e, t) => ({
        formatVersion: r.INT32_LE.get(e, t),
        formatID: r.INT32_LE.get(e, t + 4),
        channelType: r.INT32_LE.get(e, t + 8),
        channelNum: r.INT32_LE.get(e, t + 12),
        samplingFrequency: r.INT32_LE.get(e, t + 16),
        bitsPerSample: r.INT32_LE.get(e, t + 20),
        sampleCount: r.INT64_LE.get(e, t + 24),
        blockSizePerChannel: r.INT32_LE.get(e, t + 32)
      })
    };
  var o = e.i(73848),
    l = e.i(84724);
  let c = (0, t.default)("music-metadata:parser:DSF");
  class h extends (0, l.makeUnexpectedFileContentError)("DSD") {}
  class g extends a.AbstractID3Parser {
    async postId3v2Parse() {
      let e = this.tokenizer.position,
        t = await this.tokenizer.readToken(s);
      if ("DSD " !== t.id) throw new h("Invalid chunk signature");
      this.metadata.setFormat("container", "DSF"), this.metadata.setFormat("lossless", !0), this.metadata.setAudioOnly();
      let a = await this.tokenizer.readToken(n);
      if (a.metadataPointer !== BigInt(0)) return c(`expect ID3v2 at offset=${a.metadataPointer}`), await this.parseChunks(a.fileSize - t.size), await this.tokenizer.ignore(Number(a.metadataPointer) - this.tokenizer.position - e), new o.ID3v2Parser().parse(this.metadata, this.tokenizer, this.options);
      c("No ID3v2 tag present");
    }
    async parseChunks(e) {
      for (; e >= s.len;) {
        let t = await this.tokenizer.readToken(s);
        if (c(`Parsing chunk name=${t.id} size=${t.size}`), "fmt " === t.id) {
          let e = await this.tokenizer.readToken(d);
          this.metadata.setFormat("numberOfChannels", e.channelNum), this.metadata.setFormat("sampleRate", e.samplingFrequency), this.metadata.setFormat("bitsPerSample", e.bitsPerSample), this.metadata.setFormat("numberOfSamples", e.sampleCount), this.metadata.setFormat("duration", Number(e.sampleCount) / e.samplingFrequency);
          let t = e.bitsPerSample * e.samplingFrequency * e.channelNum;
          this.metadata.setFormat("bitrate", t);
          return;
        }
        this.tokenizer.ignore(Number(t.size) - s.len), e -= t.size;
      }
    }
  }
  e.s(["DsfParser", 0, g], 92345);
}
