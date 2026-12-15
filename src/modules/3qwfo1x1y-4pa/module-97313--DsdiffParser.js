// Recovered factory; IDs 97313. Original names not inferred.
// Bundle: out/_next/static/chunks/3qwfo1x1y-4pa.js
e => {
  "use strict";

  var t = e.i(81995),
    a = e.i(93432),
    r = e.i(52333),
    i = e.i(32248),
    n = e.i(80713),
    s = e.i(73848);
  let d = {
    len: 12,
    get: (e, a) => ({
      chunkID: i.FourCcToken.get(e, a),
      chunkSize: t.INT64_BE.get(e, a + 4)
    })
  };
  var o = e.i(84724);
  let l = (0, a.default)("music-metadata:parser:aiff");
  class c extends (0, o.makeUnexpectedFileContentError)("DSDIFF") {}
  class h extends n.BasicParser {
    async parse() {
      let e = await this.tokenizer.readToken(d);
      if ("FRM8" !== e.chunkID) throw new c("Unexpected chunk-ID");
      this.metadata.setAudioOnly();
      let t = (await this.tokenizer.readToken(i.FourCcToken)).trim();
      if ("DSD" === t) return this.metadata.setFormat("container", `DSDIFF/${t}`), this.metadata.setFormat("lossless", !0), this.readFmt8Chunks(e.chunkSize - BigInt(i.FourCcToken.len));
      throw new c(`Unsupported DSDIFF type: ${t}`);
    }
    async readFmt8Chunks(e) {
      for (; e >= d.len;) {
        let t = await this.tokenizer.readToken(d);
        l(`Chunk id=${t.chunkID}`), await this.readData(t), e -= BigInt(d.len) + t.chunkSize;
      }
    }
    async readData(e) {
      l(`Reading data of chunk[ID=${e.chunkID}, size=${e.chunkSize}]`);
      let a = this.tokenizer.position;
      switch (e.chunkID.trim()) {
        case "FVER":
          {
            let e = await this.tokenizer.readToken(t.UINT32_LE);
            l(`DSDIFF version=${e}`);
            break;
          }
        case "PROP":
          if ("SND " !== (await this.tokenizer.readToken(i.FourCcToken))) throw new c("Unexpected PROP-chunk ID");
          await this.handleSoundPropertyChunks(e.chunkSize - BigInt(i.FourCcToken.len));
          break;
        case "ID3":
          {
            let a = await this.tokenizer.readToken(new t.Uint8ArrayType(Number(e.chunkSize))),
              i = r.fromBuffer(a);
            await new s.ID3v2Parser().parse(this.metadata, i, this.options);
            break;
          }
        case "DSD":
          this.metadata.format.numberOfChannels && this.metadata.setFormat("numberOfSamples", Number(e.chunkSize * BigInt(8) / BigInt(this.metadata.format.numberOfChannels))), this.metadata.format.numberOfSamples && this.metadata.format.sampleRate && this.metadata.setFormat("duration", this.metadata.format.numberOfSamples / this.metadata.format.sampleRate);
          break;
        default:
          l(`Ignore chunk[ID=${e.chunkID}, size=${e.chunkSize}]`);
      }
      let n = e.chunkSize - BigInt(this.tokenizer.position - a);
      n > 0 && (l(`After Parsing chunk, remaining ${n} bytes`), await this.tokenizer.ignore(Number(n)));
    }
    async handleSoundPropertyChunks(e) {
      for (l(`Parsing sound-property-chunks, remainingSize=${e}`); e > 0;) {
        let a = await this.tokenizer.readToken(d);
        l(`Sound-property-chunk[ID=${a.chunkID}, size=${a.chunkSize}]`);
        let r = this.tokenizer.position;
        switch (a.chunkID.trim()) {
          case "FS":
            {
              let e = await this.tokenizer.readToken(t.UINT32_BE);
              this.metadata.setFormat("sampleRate", e);
              break;
            }
          case "CHNL":
            {
              let e = await this.tokenizer.readToken(t.UINT16_BE);
              this.metadata.setFormat("numberOfChannels", e), await this.handleChannelChunks(a.chunkSize - BigInt(t.UINT16_BE.len));
              break;
            }
          case "CMPR":
            {
              let e = (await this.tokenizer.readToken(i.FourCcToken)).trim(),
                a = await this.tokenizer.readToken(t.UINT8),
                r = await this.tokenizer.readToken(new t.StringType(a, "ascii"));
              "DSD" === e && (this.metadata.setFormat("lossless", !0), this.metadata.setFormat("bitsPerSample", 1)), this.metadata.setFormat("codec", `${e} (${r})`);
              break;
            }
          case "ABSS":
            {
              let e = await this.tokenizer.readToken(t.UINT16_BE),
                a = await this.tokenizer.readToken(t.UINT8),
                r = await this.tokenizer.readToken(t.UINT8),
                i = await this.tokenizer.readToken(t.UINT32_BE);
              l(`ABSS ${e}:${a}:${r}.${i}`);
              break;
            }
          case "LSCO":
            {
              let e = await this.tokenizer.readToken(t.UINT16_BE);
              l(`LSCO lsConfig=${e}`);
              break;
            }
          default:
            l(`Unknown sound-property-chunk[ID=${a.chunkID}, size=${a.chunkSize}]`), await this.tokenizer.ignore(Number(a.chunkSize));
        }
        let n = a.chunkSize - BigInt(this.tokenizer.position - r);
        n > 0 && (l(`After Parsing sound-property-chunk ${a.chunkSize}, remaining ${n} bytes`), await this.tokenizer.ignore(Number(n))), e -= BigInt(d.len) + a.chunkSize, l(`Parsing sound-property-chunks, remainingSize=${e}`);
      }
      if (this.metadata.format.lossless && this.metadata.format.sampleRate && this.metadata.format.numberOfChannels && this.metadata.format.bitsPerSample) {
        let e = this.metadata.format.sampleRate * this.metadata.format.numberOfChannels * this.metadata.format.bitsPerSample;
        this.metadata.setFormat("bitrate", e);
      }
    }
    async handleChannelChunks(e) {
      l(`Parsing channel-chunks, remainingSize=${e}`);
      let t = [];
      for (; e >= i.FourCcToken.len;) {
        let a = await this.tokenizer.readToken(i.FourCcToken);
        l(`Channel[ID=${a}]`), t.push(a), e -= BigInt(i.FourCcToken.len);
      }
      return l(`Channels: ${t.join(", ")}`), t;
    }
  }
  e.s(["DsdiffParser", 0, h], 97313);
}
