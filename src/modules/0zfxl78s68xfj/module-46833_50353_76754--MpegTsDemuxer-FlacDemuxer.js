// Recovered factory; IDs 46833, 50353, 76754, 77006, 47212, 30163, 24192, 14335, 15841, 8108, 63022, 47893, 9984, 21275. Original names not inferred.
// Bundle: out/_next/static/chunks/0zfxl78s68xfj.js
e => {
  "use strict";

  e.s(["MpegTsDemuxer", () => er], 47893), e.s(["FlacDemuxer", () => X], 8108), e.s(["AdtsDemuxer", () => L, "SAMPLES_PER_AAC_FRAME", () => N], 14335), e.s(["MAX_ADTS_FRAME_HEADER_SIZE", () => M, "MIN_ADTS_FRAME_HEADER_SIZE", () => D, "readAdtsFrameHeader", () => F], 24192), e.s(["WaveDemuxer", () => B, "WaveFormat", () => r], 30163), e.s(["OggDemuxer", () => E], 47212), e.s(["Mp3Demuxer", () => u], 46833), e.s(["readNextMp3FrameHeader", () => d], 50353), e.s(["MAX_PAGE_HEADER_SIZE", () => T, "MAX_PAGE_SIZE", () => S, "MIN_PAGE_HEADER_SIZE", () => A, "findNextPageHeader", () => I, "readPageHeader", () => w], 77006), e.s(["calculateCrc8", () => j, "getBlockSizeOrUncommon", () => q, "getSampleRateOrUncommon", () => H, "readBlockSize", () => G, "readCodedNumber", () => W, "readSampleRate", () => K], 15841);
  var t,
    r,
    i = e.i(83561),
    a = e.i(34547),
    s = e.i(60514),
    n = e.i(8563),
    o = e.i(51377),
    l = e.i(10848),
    c = e.i(78421);
  let d = async (e, t, r, i = null) => {
    let a = t;
    for (; null === r || a < r;) {
      let t = null !== r ? Math.min(65536, r - a) : 65536,
        s = e.requestSliceRange(a, o.MP3_FRAME_HEADER_SIZE, t);
      if (s instanceof Promise && (s = await s), !s || s.length < o.MP3_FRAME_HEADER_SIZE) break;
      for (; s.remainingLength >= o.MP3_FRAME_HEADER_SIZE;) {
        let t = s.filePos,
          r = (0, c.readU32Be)(s),
          n = null !== e.fileSize ? e.fileSize - a : null,
          l = (0, o.readMp3FrameHeader)(r, n);
        if (l.header && (!i || l.header.sampleRate === i.sampleRate && l.header.mpegVersionId === i.mpegVersionId && l.header.layer === i.layer && (0, o.getMp3ChannelCount)(l.header.channel) === (0, o.getMp3ChannelCount)(i.channel))) return {
          header: l.header,
          startPos: a
        };
        s.filePos = t + l.bytesAdvanced, a = s.filePos;
      }
    }
    return null;
  };
  class u extends i.Demuxer {
    constructor(e) {
      super(e), this.metadataPromise = null, this.firstFrameHeader = null, this.firstFrameHeaderPos = null, this.xingFrameHeader = null, this.xingFrameHeaderPos = null, this.loadedSamples = [], this.metadataTags = null, this.xingData = null, this.trackBackings = [], this.readingMutex = new s.AsyncMutex(), this.lastSampleLoaded = !1, this.lastLoadedPos = 0, this.nextTimestampInSamples = 0, this.reader = e._reader;
    }
    async readMetadata() {
      return this.metadataPromise ??= (async () => {
        for (; !this.firstFrameHeader && !this.lastSampleLoaded;) await this.advanceReader();
        if (!this.firstFrameHeader && this.xingFrameHeader && (this.firstFrameHeader = this.xingFrameHeader, this.firstFrameHeaderPos = this.xingFrameHeaderPos), !this.firstFrameHeader) throw Error("No valid MP3 frame found.");
        this.trackBackings = [new h(this)];
      })();
    }
    async advanceReader() {
      if (0 === this.lastLoadedPos) for (;;) {
        let e = this.reader.requestSlice(this.lastLoadedPos, l.ID3_V2_HEADER_SIZE);
        if (e instanceof Promise && (e = await e), !e) {
          this.lastSampleLoaded = !0;
          return;
        }
        let t = (0, l.readId3V2Header)(e);
        if (!t) break;
        this.lastLoadedPos = e.filePos + t.size;
      }
      let e = await d(this.reader, this.lastLoadedPos, this.reader.fileSize, this.firstFrameHeader);
      if (!e) {
        this.lastSampleLoaded = !0;
        return;
      }
      let t = e.header;
      this.lastLoadedPos = e.startPos + t.totalSize - 1;
      let r = (0, o.getXingOffset)(t.mpegVersionId, t.channel),
        i = this.reader.requestSlice(e.startPos + r, 4);
      if (i instanceof Promise && (i = await i), i) {
        let a = (0, c.readU32Be)(i);
        if (a === o.XING || a === o.INFO) {
          if (this.xingFrameHeader || (this.xingFrameHeader = t, this.xingFrameHeaderPos = e.startPos), !this.xingData) {
            let t = this.reader.requestSlice(e.startPos + r + 4, 12);
            if (t instanceof Promise && (t = await t), t) {
              let e = (0, c.readBytes)(t, 12),
                r = (0, s.toDataView)(e),
                i = r.getUint32(0, !1);
              this.xingData = {
                frameCount: i & o.XingFlags.FrameCount ? r.getUint32(4, !1) : null,
                fileSize: i & o.XingFlags.FileSize ? r.getUint32(8, !1) : null
              };
            }
          }
          return;
        }
      }
      this.firstFrameHeader || (this.firstFrameHeader = t, this.firstFrameHeaderPos = e.startPos);
      let a = t.audioSamplesInFrame / this.firstFrameHeader.sampleRate,
        n = {
          timestamp: this.nextTimestampInSamples / this.firstFrameHeader.sampleRate,
          duration: a,
          dataStart: e.startPos,
          dataSize: t.totalSize
        };
      this.loadedSamples.push(n), this.nextTimestampInSamples += t.audioSamplesInFrame;
    }
    async getMimeType() {
      return "audio/mpeg";
    }
    async getTrackBackings() {
      return await this.readMetadata(), this.trackBackings;
    }
    async getMetadataTags() {
      let e = await this.readingMutex.acquire();
      try {
        if (await this.readMetadata(), this.metadataTags) return this.metadataTags;
        this.metadataTags = {};
        let e = 0,
          t = !1;
        for (;;) {
          let r = this.reader.requestSlice(e, l.ID3_V2_HEADER_SIZE);
          if (r instanceof Promise && (r = await r), !r) break;
          let i = (0, l.readId3V2Header)(r);
          if (!i) break;
          t = !0;
          let a = this.reader.requestSlice(r.filePos, i.size);
          if (a instanceof Promise && (a = await a), !a) break;
          (0, l.parseId3V2Tag)(a, i, this.metadataTags), e = r.filePos + i.size;
        }
        if (!t && null !== this.reader.fileSize && this.reader.fileSize >= l.ID3_V1_TAG_SIZE) {
          let e = this.reader.requestSlice(this.reader.fileSize - l.ID3_V1_TAG_SIZE, l.ID3_V1_TAG_SIZE);
          e instanceof Promise && (e = await e), (0, s.assert)(e);
          let t = (0, c.readAscii)(e, 3);
          "TAG" === t && (0, l.parseId3V1Tag)(e, this.metadataTags);
        }
        return this.metadataTags;
      } finally {
        e();
      }
    }
  }
  class h {
    constructor(e) {
      this.demuxer = e;
    }
    getType() {
      return "audio";
    }
    getId() {
      return 1;
    }
    getNumber() {
      return 1;
    }
    getTimeResolution() {
      return (0, s.assert)(this.demuxer.firstFrameHeader), this.demuxer.firstFrameHeader.sampleRate / this.demuxer.firstFrameHeader.audioSamplesInFrame;
    }
    isRelativeToUnixEpoch() {
      return !1;
    }
    getUnixTimeForTimestamp() {
      return null;
    }
    getPairingMask() {
      return 1n;
    }
    getBitrate() {
      return null;
    }
    getAverageBitrate() {
      return null;
    }
    async getDurationFromMetadata() {
      let e = this.demuxer;
      if ((0, s.assert)(null !== e.firstFrameHeader), (0, s.assert)(null !== e.firstFrameHeaderPos), e.xingData) {
        if (null !== e.xingData.frameCount) return e.xingData.frameCount * e.firstFrameHeader.audioSamplesInFrame / e.firstFrameHeader.sampleRate;
      } else if (null !== e.reader.fileSize) {
        let t = (0, o.computeAverageMp3FrameSize)(e.firstFrameHeader.lowSamplingFrequency, e.firstFrameHeader.layer, e.firstFrameHeader.bitrate, e.firstFrameHeader.sampleRate);
        return Math.round((e.reader.fileSize - e.firstFrameHeaderPos) / t) * e.firstFrameHeader.audioSamplesInFrame / e.firstFrameHeader.sampleRate;
      }
      return null;
    }
    async getLiveRefreshInterval() {
      return null;
    }
    getName() {
      return null;
    }
    getLanguageCode() {
      return s.UNDETERMINED_LANGUAGE;
    }
    getCodec() {
      return "mp3";
    }
    getInternalCodecId() {
      return null;
    }
    getNumberOfChannels() {
      return (0, s.assert)(this.demuxer.firstFrameHeader), (0, o.getMp3ChannelCount)(this.demuxer.firstFrameHeader.channel);
    }
    getSampleRate() {
      return (0, s.assert)(this.demuxer.firstFrameHeader), this.demuxer.firstFrameHeader.sampleRate;
    }
    getDisposition() {
      return {
        ...a.DEFAULT_TRACK_DISPOSITION
      };
    }
    async getDecoderConfig() {
      return (0, s.assert)(this.demuxer.firstFrameHeader), {
        codec: "mp3",
        numberOfChannels: (0, o.getMp3ChannelCount)(this.demuxer.firstFrameHeader.channel),
        sampleRate: this.demuxer.firstFrameHeader.sampleRate
      };
    }
    async getPacketAtIndex(e, t) {
      let r;
      if (-1 === e) return null;
      let i = this.demuxer.loadedSamples[e];
      if (!i) return null;
      if (t.metadataOnly) r = n.PLACEHOLDER_DATA;else {
        let e = this.demuxer.reader.requestSlice(i.dataStart, i.dataSize);
        if (e instanceof Promise && (e = await e), !e) return null;
        r = (0, c.readBytes)(e, i.dataSize);
      }
      return new n.EncodedPacket(r, "key", i.timestamp, i.duration, e, i.dataSize);
    }
    getFirstPacket(e) {
      return this.getPacketAtIndex(0, e);
    }
    async getNextPacket(e, t) {
      let r = await this.demuxer.readingMutex.acquire();
      try {
        let r = (0, s.binarySearchExact)(this.demuxer.loadedSamples, e.timestamp, e => e.timestamp);
        if (-1 === r) throw Error("Packet was not created from this track.");
        let i = r + 1;
        for (; i >= this.demuxer.loadedSamples.length && !this.demuxer.lastSampleLoaded;) await this.demuxer.advanceReader();
        return this.getPacketAtIndex(i, t);
      } finally {
        r();
      }
    }
    async getPacket(e, t) {
      let r = await this.demuxer.readingMutex.acquire();
      try {
        for (;;) {
          let r = (0, s.binarySearchLessOrEqual)(this.demuxer.loadedSamples, e, e => e.timestamp);
          if (-1 === r && this.demuxer.loadedSamples.length > 0) return null;
          if (this.demuxer.lastSampleLoaded || r >= 0 && r + 1 < this.demuxer.loadedSamples.length) return this.getPacketAtIndex(r, t);
          await this.demuxer.advanceReader();
        }
      } finally {
        r();
      }
    }
    getKeyPacket(e, t) {
      return this.getPacket(e, t);
    }
    getNextKeyPacket(e, t) {
      return this.getNextPacket(e, t);
    }
  }
  var f = e.i(64572),
    m = e.i(83789),
    p = i;
  let g = new Uint32Array(256);
  for (let e = 0; e < 256; e++) {
    let t = e << 24;
    for (let e = 0; e < 8; e++) t = 0x80000000 & t ? t << 1 ^ 0x4c11db7 : t << 1;
    g[e] = t >>> 0;
  }
  let b = e => {
      let t = (0, s.toDataView)(e),
        r = t.getUint32(22, !0);
      t.setUint32(22, 0, !0);
      let i = 0;
      for (let t = 0; t < e.length; t++) i = (i << 8 ^ g[i >>> 24 ^ e[t]]) >>> 0;
      return t.setUint32(22, r, !0), i;
    },
    k = (e, t, r) => {
      let i = 0,
        a = null;
      if (e.length > 0) if ("vorbis" === t.codec) {
        (0, s.assert)(t.vorbisInfo);
        let n = t.vorbisInfo.modeBlockflags.length,
          o = (1 << (0, s.ilog)(n - 1)) - 1 << 1,
          l = (e[0] & o) >> 1;
        if (l >= t.vorbisInfo.modeBlockflags.length) throw Error("Invalid mode number.");
        let c = r,
          d = t.vorbisInfo.modeBlockflags[l];
        if (a = t.vorbisInfo.blocksizes[d], 1 === d) {
          let r = e[0] & (1 | o) + 1 ? 1 : 0;
          c = t.vorbisInfo.blocksizes[r];
        }
        i = null !== c ? c + a >> 2 : 0;
      } else "opus" === t.codec && (i = (0, m.parseOpusTocByte)(e).durationInSamples);
      return {
        durationInSamples: i,
        vorbisBlockSize: a
      };
    },
    y = e => {
      let t = "audio/ogg";
      if (e.codecStrings) {
        let r = [...new Set(e.codecStrings)];
        t += `; codecs="${r.join(", ")}"`;
      }
      return t;
    };
  e.s(["OGGS", 0, 0x5367674f, "buildOggMimeType", 0, y, "computeOggPageCrc", 0, b, "extractSampleMetadata", 0, k], 76754);
  let A = 27,
    T = 282,
    S = 65307,
    w = e => {
      let t = e.filePos;
      if (0x5367674f !== (0, c.readU32Le)(e)) return null;
      e.skip(1);
      let r = (0, c.readU8)(e),
        i = (0, c.readI64Le)(e),
        a = (0, c.readU32Le)(e),
        s = (0, c.readU32Le)(e),
        n = (0, c.readU32Le)(e),
        o = (0, c.readU8)(e),
        l = new Uint8Array(o);
      for (let t = 0; t < o; t++) l[t] = (0, c.readU8)(e);
      let d = 27 + o,
        u = l.reduce((e, t) => e + t, 0);
      return {
        headerStartPos: t,
        totalSize: d + u,
        dataStartPos: t + d,
        dataSize: u,
        headerType: r,
        granulePosition: i,
        serialNumber: a,
        sequenceNumber: s,
        checksum: n,
        lacingValues: l
      };
    },
    I = (e, t) => {
      for (; e.filePos < t - 3;) {
        let t = (0, c.readU32Le)(e),
          r = 255 & t,
          i = t >>> 8 & 255,
          a = t >>> 16 & 255,
          s = t >>> 24 & 255;
        if (79 === r || 79 === i || 79 === a || 79 === s) {
          if (e.skip(-4), 0x5367674f === t) return !0;
          e.skip(1);
        }
      }
      return !1;
    };
  class E extends p.Demuxer {
    constructor(e) {
      super(e), this.metadataPromise = null, this.bitstreams = [], this.trackBackings = [], this.metadataTags = {}, this.reader = e._reader;
    }
    async readMetadata() {
      return this.metadataPromise ??= (async () => {
        let e = 0;
        for (;;) {
          let t = this.reader.requestSliceRange(e, A, T);
          if (t instanceof Promise && (t = await t), !t) break;
          let r = w(t);
          if (!r || !(2 & r.headerType)) break;
          this.bitstreams.push({
            serialNumber: r.serialNumber,
            bosPage: r,
            description: null,
            numberOfChannels: -1,
            sampleRate: -1,
            codecInfo: {
              codec: null,
              vorbisInfo: null,
              opusInfo: null
            },
            lastMetadataPacket: null
          }), e = r.headerStartPos + r.totalSize;
        }
        for (let e of this.bitstreams) {
          let t = await this.readPacket(e.bosPage, 0);
          t && (t.data.byteLength >= 7 && 1 === t.data[0] && 118 === t.data[1] && 111 === t.data[2] && 114 === t.data[3] && 98 === t.data[4] && 105 === t.data[5] && 115 === t.data[6] ? await this.readVorbisMetadata(t, e) : t.data.byteLength >= 8 && 79 === t.data[0] && 112 === t.data[1] && 117 === t.data[2] && 115 === t.data[3] && 72 === t.data[4] && 101 === t.data[5] && 97 === t.data[6] && 100 === t.data[7] && (await this.readOpusMetadata(t, e)), null !== e.codecInfo.codec && this.trackBackings.push(new P(e, this)));
        }
      })();
    }
    async readVorbisMetadata(e, t) {
      let r = await this.findNextPacketStart(e);
      if (!r) return;
      let i = await this.readPacket(r.startPage, r.startSegmentIndex);
      if (!i || !(r = await this.findNextPacketStart(i))) return;
      let a = await this.readPacket(r.startPage, r.startSegmentIndex);
      if (!a || 3 !== i.data[0] || 5 !== a.data[0]) return;
      let n = [],
        o = e => {
          for (; n.push(Math.min(255, e)), !(e < 255);) e -= 255;
        };
      o(e.data.length), o(i.data.length);
      let l = new Uint8Array(1 + n.length + e.data.length + i.data.length + a.data.length);
      l[0] = 2, l.set(n, 1), l.set(e.data, 1 + n.length), l.set(i.data, 1 + n.length + e.data.length), l.set(a.data, 1 + n.length + e.data.length + i.data.length), t.codecInfo.codec = "vorbis", t.description = l, t.lastMetadataPacket = a;
      let c = (0, s.toDataView)(e.data);
      t.numberOfChannels = c.getUint8(11), t.sampleRate = c.getUint32(12, !0);
      let d = c.getUint8(28);
      t.codecInfo.vorbisInfo = {
        blocksizes: [1 << (15 & d), 1 << (d >> 4)],
        modeBlockflags: (0, m.parseModesFromVorbisSetupPacket)(a.data).modeBlockflags
      }, (0, m.readVorbisComments)(i.data.subarray(7), this.metadataTags);
    }
    async readOpusMetadata(e, t) {
      let r = await this.findNextPacketStart(e);
      if (!r) return;
      let i = await this.readPacket(r.startPage, r.startSegmentIndex);
      if (!i) return;
      t.codecInfo.codec = "opus", t.description = e.data, t.lastMetadataPacket = i;
      let a = (0, m.parseOpusIdentificationHeader)(e.data);
      t.numberOfChannels = a.outputChannelCount, t.sampleRate = f.OPUS_SAMPLE_RATE, t.codecInfo.opusInfo = {
        preSkip: a.preSkip
      }, (0, m.readVorbisComments)(i.data.subarray(8), this.metadataTags);
    }
    async readPacket(e, t) {
      (0, s.assert)(t < e.lacingValues.length);
      let r = 0;
      for (let i = 0; i < t; i++) r += e.lacingValues[i];
      let i = e,
        a = r,
        n = t,
        o = [];
      e: for (;;) {
        let t = this.reader.requestSlice(i.dataStartPos, i.dataSize);
        t instanceof Promise && (t = await t), (0, s.assert)(t);
        let l = (0, c.readBytes)(t, i.dataSize);
        for (;;) {
          if (n === i.lacingValues.length) {
            o.push(l.subarray(r, a));
            break;
          }
          let e = i.lacingValues[n];
          if (a += e, e < 255) {
            o.push(l.subarray(r, a));
            break e;
          }
          n++;
        }
        let d = i.headerStartPos + i.totalSize;
        for (;;) {
          let t = this.reader.requestSliceRange(d, A, T);
          if (t instanceof Promise && (t = await t), !t) return null;
          let r = w(t);
          if (!r) return null;
          if ((i = r).serialNumber === e.serialNumber) break;
          d = i.headerStartPos + i.totalSize;
        }
        r = 0, a = 0, n = 0;
      }
      let l = o.reduce((e, t) => e + t.length, 0);
      if (0 === l) return null;
      let d = new Uint8Array(l),
        u = 0;
      for (let e = 0; e < o.length; e++) {
        let t = o[e];
        d.set(t, u), u += t.length;
      }
      return {
        data: d,
        endPage: i,
        endSegmentIndex: n
      };
    }
    async findNextPacketStart(e) {
      if (e.endSegmentIndex < e.endPage.lacingValues.length - 1) return {
        startPage: e.endPage,
        startSegmentIndex: e.endSegmentIndex + 1
      };
      if (4 & e.endPage.headerType) return null;
      let t = e.endPage.headerStartPos + e.endPage.totalSize;
      for (;;) {
        let r = this.reader.requestSliceRange(t, A, T);
        if (r instanceof Promise && (r = await r), !r) return null;
        let i = w(r);
        if (!i) return null;
        if (i.serialNumber === e.endPage.serialNumber) return {
          startPage: i,
          startSegmentIndex: 0
        };
        t = i.headerStartPos + i.totalSize;
      }
    }
    async getMimeType() {
      return await this.readMetadata(), y({
        codecStrings: (await Promise.all(this.trackBackings.map(e => e.getDecoderConfig().then(e => e?.codec ?? null)))).filter(Boolean)
      });
    }
    async getTrackBackings() {
      return await this.readMetadata(), this.trackBackings;
    }
    async getMetadataTags() {
      return await this.readMetadata(), this.metadataTags;
    }
  }
  class P {
    constructor(e, t) {
      this.bitstream = e, this.demuxer = t, this.encodedPacketToMetadata = new WeakMap(), this.sequentialScanCache = [], this.sequentialScanMutex = new s.AsyncMutex(), this.internalSampleRate = "opus" === e.codecInfo.codec ? f.OPUS_SAMPLE_RATE : e.sampleRate;
    }
    getType() {
      return "audio";
    }
    getId() {
      return this.bitstream.serialNumber;
    }
    getNumber() {
      let e = this.demuxer.trackBackings.findIndex(e => e.bitstream === this.bitstream);
      return (0, s.assert)(-1 !== e), e + 1;
    }
    getNumberOfChannels() {
      return this.bitstream.numberOfChannels;
    }
    getSampleRate() {
      return this.bitstream.sampleRate;
    }
    getTimeResolution() {
      return this.bitstream.sampleRate;
    }
    isRelativeToUnixEpoch() {
      return !1;
    }
    getUnixTimeForTimestamp() {
      return null;
    }
    getPairingMask() {
      return 1n;
    }
    getBitrate() {
      return null;
    }
    getAverageBitrate() {
      return null;
    }
    async getDurationFromMetadata() {
      return null;
    }
    async getLiveRefreshInterval() {
      return null;
    }
    getCodec() {
      return this.bitstream.codecInfo.codec;
    }
    getInternalCodecId() {
      return null;
    }
    async getDecoderConfig() {
      return (0, s.assert)(this.bitstream.codecInfo.codec), {
        codec: this.bitstream.codecInfo.codec,
        numberOfChannels: this.bitstream.numberOfChannels,
        sampleRate: this.bitstream.sampleRate,
        description: this.bitstream.description ?? void 0
      };
    }
    getName() {
      return null;
    }
    getLanguageCode() {
      return s.UNDETERMINED_LANGUAGE;
    }
    getDisposition() {
      return {
        ...a.DEFAULT_TRACK_DISPOSITION,
        primary: !1
      };
    }
    granulePositionToTimestampInSamples(e) {
      return "opus" === this.bitstream.codecInfo.codec ? ((0, s.assert)(this.bitstream.codecInfo.opusInfo), e - this.bitstream.codecInfo.opusInfo.preSkip) : e;
    }
    createEncodedPacketFromOggPacket(e, t, r) {
      if (!e) return null;
      let {
          durationInSamples: i,
          vorbisBlockSize: a
        } = k(e.data, this.bitstream.codecInfo, t.vorbisLastBlocksize),
        s = new n.EncodedPacket(r.metadataOnly ? n.PLACEHOLDER_DATA : e.data, "key", Math.max(0, t.timestampInSamples) / this.internalSampleRate, i / this.internalSampleRate, e.endPage.headerStartPos + e.endSegmentIndex, e.data.byteLength);
      return this.encodedPacketToMetadata.set(s, {
        packet: e,
        timestampInSamples: t.timestampInSamples,
        durationInSamples: i,
        vorbisLastBlockSize: t.vorbisLastBlocksize,
        vorbisBlockSize: a
      }), s;
    }
    async getFirstPacket(e) {
      (0, s.assert)(this.bitstream.lastMetadataPacket);
      let t = await this.demuxer.findNextPacketStart(this.bitstream.lastMetadataPacket);
      if (!t) return null;
      let r = 0;
      "opus" === this.bitstream.codecInfo.codec && ((0, s.assert)(this.bitstream.codecInfo.opusInfo), r -= this.bitstream.codecInfo.opusInfo.preSkip);
      let i = await this.demuxer.readPacket(t.startPage, t.startSegmentIndex);
      return this.createEncodedPacketFromOggPacket(i, {
        timestampInSamples: r,
        vorbisLastBlocksize: null
      }, e);
    }
    async getNextPacket(e, t) {
      let r = this.encodedPacketToMetadata.get(e);
      if (!r) throw Error("Packet was not created from this track.");
      let i = await this.demuxer.findNextPacketStart(r.packet);
      if (!i) return null;
      let a = r.timestampInSamples + r.durationInSamples,
        s = await this.demuxer.readPacket(i.startPage, i.startSegmentIndex);
      return this.createEncodedPacketFromOggPacket(s, {
        timestampInSamples: a,
        vorbisLastBlocksize: r.vorbisBlockSize
      }, t);
    }
    async getPacket(e, t) {
      let r, i;
      if (null === this.demuxer.reader.fileSize) return this.getPacketSequential(e, t);
      let a = (0, s.roundIfAlmostInteger)(e * this.internalSampleRate);
      if (0 === a) return this.getFirstPacket(t);
      if (a < 0) return null;
      (0, s.assert)(this.bitstream.lastMetadataPacket);
      let o = await this.demuxer.findNextPacketStart(this.bitstream.lastMetadataPacket);
      if (!o) return null;
      let l = o.startPage,
        d = this.demuxer.reader.fileSize,
        u = [l];
      e: for (; l.headerStartPos + l.totalSize < d;) {
        let e = Math.floor((l.headerStartPos + d) / 2),
          t = e;
        for (;;) {
          let r = Math.min(t + S, d - A),
            i = this.demuxer.reader.requestSlice(t, r - t);
          if (i instanceof Promise && (i = await i), (0, s.assert)(i), !I(i, r)) {
            d = e + A;
            continue e;
          }
          let n = this.demuxer.reader.requestSliceRange(i.filePos, A, T);
          n instanceof Promise && (n = await n), (0, s.assert)(n);
          let o = w(n);
          (0, s.assert)(o);
          let h = !1;
          if (o.serialNumber === this.bitstream.serialNumber) h = !0;else {
            let e = this.demuxer.reader.requestSlice(o.headerStartPos, o.totalSize);
            e instanceof Promise && (e = await e), (0, s.assert)(e), h = b((0, c.readBytes)(e, o.totalSize)) === o.checksum;
          }
          if (!h) {
            t = o.headerStartPos + 4;
            continue;
          }
          if (h && o.serialNumber !== this.bitstream.serialNumber || -1 === o.granulePosition) {
            t = o.headerStartPos + o.totalSize;
            continue;
          }
          this.granulePositionToTimestampInSamples(o.granulePosition) > a ? d = o.headerStartPos : (l = o, u.push(o));
          continue e;
        }
      }
      let h = o.startPage;
      for (let e of u) {
        if (e.granulePosition === l.granulePosition) break;
        (!h || e.headerStartPos > h.headerStartPos) && (h = e);
      }
      let f = h,
        m = [f];
      for (; f.serialNumber !== this.bitstream.serialNumber || f.granulePosition !== l.granulePosition;) {
        let e = f.headerStartPos + f.totalSize,
          t = this.demuxer.reader.requestSliceRange(e, A, T);
        t instanceof Promise && (t = await t), (0, s.assert)(t);
        let r = w(t);
        (0, s.assert)(r), (f = r).serialNumber === this.bitstream.serialNumber && m.push(f);
      }
      (0, s.assert)(-1 !== f.granulePosition);
      let p = null,
        g = f,
        k = 0;
      if (f.headerStartPos === o.startPage.headerStartPos) r = this.granulePositionToTimestampInSamples(0), i = !0, p = 0;else {
        r = 0, i = !1;
        for (let e = f.lacingValues.length - 1; e >= 0; e--) if (f.lacingValues[e] < 255) {
          p = e + 1;
          break;
        }
        if (null === p) throw Error("Invalid page with granule position: no packets end on this page.");
        k = p - 1;
        let e = {
          data: n.PLACEHOLDER_DATA,
          endPage: g,
          endSegmentIndex: k
        };
        if (await this.demuxer.findNextPacketStart(e)) {
          let e = C(m, f, p);
          (0, s.assert)(e);
          let t = v(m, e.page, e.segmentIndex);
          t && (f = t.page, p = t.segmentIndex);
        } else for (;;) {
          let e = C(m, f, p);
          if (!e) break;
          let t = v(m, e.page, e.segmentIndex);
          if (!t) break;
          if (f = t.page, p = t.segmentIndex, e.page.headerStartPos !== g.headerStartPos) {
            g = e.page, k = e.segmentIndex;
            break;
          }
        }
      }
      let y = null,
        E = null;
      for (; null !== f;) {
        (0, s.assert)(null !== p);
        let e = await this.demuxer.readPacket(f, p);
        if (!e) break;
        if (!(f.headerStartPos === o.startPage.headerStartPos && p < o.startSegmentIndex)) {
          let n = this.createEncodedPacketFromOggPacket(e, {
            timestampInSamples: r,
            vorbisLastBlocksize: E?.vorbisBlockSize ?? null
          }, t);
          (0, s.assert)(n);
          let o = this.encodedPacketToMetadata.get(n);
          if ((0, s.assert)(o), i || e.endPage.headerStartPos !== g.headerStartPos || e.endSegmentIndex !== k ? r += o.durationInSamples : (r = this.granulePositionToTimestampInSamples(f.granulePosition), i = !0, n = this.createEncodedPacketFromOggPacket(e, {
            timestampInSamples: r - o.durationInSamples,
            vorbisLastBlocksize: E?.vorbisBlockSize ?? null
          }, t), (0, s.assert)(n), o = this.encodedPacketToMetadata.get(n), (0, s.assert)(o)), y = n, E = o, i && (Math.max(r, 0) > a || Math.max(o.timestampInSamples, 0) === a)) break;
        }
        let n = await this.demuxer.findNextPacketStart(e);
        if (!n) break;
        f = n.startPage, p = n.startSegmentIndex;
      }
      return y;
    }
    async getPacketSequential(e, t) {
      let r = await this.sequentialScanMutex.acquire();
      try {
        let r,
          i = (0, s.roundIfAlmostInteger)(e * this.internalSampleRate);
        e = i / this.internalSampleRate;
        let a = (0, s.binarySearchLessOrEqual)(this.sequentialScanCache, i, e => e.timestampInSamples);
        if (-1 !== a) {
          let e = this.sequentialScanCache[a];
          r = this.createEncodedPacketFromOggPacket(e.packet, {
            timestampInSamples: e.timestampInSamples,
            vorbisLastBlocksize: e.vorbisLastBlockSize
          }, t);
        } else r = await this.getFirstPacket(t);
        let n = 0;
        for (; r && r.timestamp < e;) {
          let i = await this.getNextPacket(r, t);
          if (!i || i.timestamp > e) break;
          if (r = i, n++, 100 === n) {
            n = 0;
            let e = this.encodedPacketToMetadata.get(r);
            (0, s.assert)(e), this.sequentialScanCache.length > 0 && (0, s.assert)((0, s.last)(this.sequentialScanCache).timestampInSamples <= e.timestampInSamples), this.sequentialScanCache.push(e);
          }
        }
        return r;
      } finally {
        r();
      }
    }
    getKeyPacket(e, t) {
      return this.getPacket(e, t);
    }
    getNextKeyPacket(e, t) {
      return this.getNextPacket(e, t);
    }
  }
  let v = (e, t, r) => {
      let i = t,
        a = r;
      e: for (;;) {
        for (a--; a >= 0; a--) if (i.lacingValues[a] < 255) {
          a++;
          break e;
        }
        if ((0, s.assert)(-1 === a), !(1 & i.headerType)) {
          a = 0;
          break;
        }
        let t = (0, s.findLast)(e, e => e.headerStartPos < i.headerStartPos);
        if (!t) return null;
        a = (i = t).lacingValues.length;
      }
      if ((0, s.assert)(-1 !== a), a === i.lacingValues.length) {
        let t = e[e.indexOf(i) + 1];
        (0, s.assert)(t), i = t, a = 0;
      }
      return {
        page: i,
        segmentIndex: a
      };
    },
    C = (e, t, r) => {
      if (r > 0) return {
        page: t,
        segmentIndex: r - 1
      };
      let i = (0, s.findLast)(e, e => e.headerStartPos < t.headerStartPos);
      return i ? {
        page: i,
        segmentIndex: i.lacingValues.length - 1
      } : null;
    };
  var x = i;
  (t = r || (r = {}))[t.PCM = 1] = "PCM", t[t.IEEE_FLOAT = 3] = "IEEE_FLOAT", t[t.ALAW = 6] = "ALAW", t[t.MULAW = 7] = "MULAW", t[t.EXTENSIBLE = 65534] = "EXTENSIBLE";
  class B extends x.Demuxer {
    constructor(e) {
      super(e), this.metadataPromise = null, this.dataStart = -1, this.dataSize = -1, this.audioInfo = null, this.trackBackings = [], this.lastKnownPacketIndex = 0, this.metadataTags = {}, this.reader = e._reader;
    }
    async readMetadata() {
      return this.metadataPromise ??= (async () => {
        let e = this.reader.requestSlice(0, 12);
        e instanceof Promise && (e = await e), (0, s.assert)(e);
        let t = (0, c.readAscii)(e, 4),
          r = "RIFX" !== t,
          i = "RF64" === t,
          a = (0, c.readU32)(e, r),
          n = i ? this.reader.fileSize : Math.min(a + 8, this.reader.fileSize ?? 1 / 0);
        if ("WAVE" !== (0, c.readAscii)(e, 4)) throw Error("Invalid WAVE file - wrong format");
        let o = 0,
          l = null,
          d = e.filePos;
        for (; null === n || d < n;) {
          let e = this.reader.requestSlice(d, 8);
          if (e instanceof Promise && (e = await e), !e) break;
          let t = (0, c.readAscii)(e, 4),
            a = (0, c.readU32)(e, r),
            s = e.filePos;
          if (i && 0 === o && "ds64" !== t) throw Error('Invalid RF64 file: First chunk must be "ds64".');
          if ("fmt " === t) await this.parseFmtChunk(s, a, r);else if ("data" === t) {
            if (l ??= a, this.dataStart = e.filePos, this.dataSize = Math.min(l, (n ?? 1 / 0) - this.dataStart), null === this.reader.fileSize) break;
          } else if ("ds64" === t) {
            let e = this.reader.requestSlice(s, a);
            if (e instanceof Promise && (e = await e), !e) break;
            let t = (0, c.readU64)(e, r);
            l = (0, c.readU64)(e, r), n = Math.min(t + 8, this.reader.fileSize ?? 1 / 0);
          } else "LIST" === t ? await this.parseListChunk(s, a, r) : ("ID3 " === t || "id3 " === t) && (await this.parseId3Chunk(s, a));
          d = s + a + (1 & a), o++;
        }
        if (!this.audioInfo) throw Error('Invalid WAVE file - missing "fmt " chunk');
        if (-1 === this.dataStart) throw Error('Invalid WAVE file - missing "data" chunk');
        let u = this.audioInfo.blockSizeInBytes;
        this.dataSize = Math.floor(this.dataSize / u) * u, this.trackBackings.push(new _(this));
      })();
    }
    async parseFmtChunk(e, t, i) {
      let a,
        s = this.reader.requestSlice(e, t);
      if (s instanceof Promise && (s = await s), !s) return;
      let n = (0, c.readU16)(s, i),
        o = (0, c.readU16)(s, i),
        l = (0, c.readU32)(s, i);
      s.skip(4);
      let d = (0, c.readU16)(s, i);
      if ((a = 14 === t ? 8 : (0, c.readU16)(s, i), t >= 18 && 357 !== n) && Math.min(t - 18, (0, c.readU16)(s, i)) >= 22 && n === r.EXTENSIBLE) {
        s.skip(6);
        let e = (0, c.readBytes)(s, 16);
        n = e[0] | e[1] << 8;
      }
      if ((n === r.MULAW || n === r.ALAW) && (a = 8), n !== r.PCM && n !== r.IEEE_FLOAT && n !== r.ALAW && n !== r.MULAW) throw Error(`Unsupported WAVE codec (format tag ${n}). Only integer/float PCM, A-law, and μ-law are supported.`);
      if (n === r.PCM && ![8, 16, 24, 32].includes(a)) throw Error(`Unsupported WAVE PCM bit depth (${a}). Only 8, 16, 24, and 32 bits are supported.`);
      if (n === r.IEEE_FLOAT && ![32, 64].includes(a)) throw Error(`Unsupported WAVE float bit depth (${a}). Only 32 and 64 bits are supported.`);
      this.audioInfo = {
        format: n,
        numberOfChannels: o,
        sampleRate: l,
        sampleSizeInBytes: Math.ceil(a / 8),
        blockSizeInBytes: d
      };
    }
    async parseListChunk(e, t, r) {
      let i = this.reader.requestSlice(e, t);
      if (i instanceof Promise && (i = await i), !i) return;
      let a = (0, c.readAscii)(i, 4);
      if ("INFO" !== a && "INF0" !== a) return;
      let s = i.filePos;
      for (; s <= e + t - 8;) {
        i.filePos = s;
        let e = (0, c.readAscii)(i, 4),
          t = (0, c.readU32)(i, r),
          a = (0, c.readBytes)(i, t),
          n = 0;
        for (let e = 0; e < a.length && 0 !== a[e]; e++) n++;
        let o = String.fromCharCode(...a.subarray(0, n));
        switch (this.metadataTags.raw ??= {}, this.metadataTags.raw[e] = o, e) {
          case "INAM":
          case "TITL":
            this.metadataTags.title ??= o;
            break;
          case "TIT3":
            this.metadataTags.description ??= o;
            break;
          case "IART":
            this.metadataTags.artist ??= o;
            break;
          case "IPRD":
            this.metadataTags.album ??= o;
            break;
          case "IPRT":
          case "ITRK":
          case "TRCK":
            {
              let e = o.split("/"),
                t = Number.parseInt(e[0], 10),
                r = e[1] && Number.parseInt(e[1], 10);
              Number.isInteger(t) && t > 0 && (this.metadataTags.trackNumber ??= t), r && Number.isInteger(r) && r > 0 && (this.metadataTags.tracksTotal ??= r);
            }
            break;
          case "ICRD":
          case "IDIT":
            {
              let e = new Date(o);
              Number.isNaN(e.getTime()) || (this.metadataTags.date ??= e);
            }
            break;
          case "YEAR":
            {
              let e = Number.parseInt(o, 10);
              Number.isInteger(e) && e > 0 && (this.metadataTags.date ??= new Date(e, 0, 1));
            }
            break;
          case "IGNR":
          case "GENR":
            this.metadataTags.genre ??= o;
            break;
          case "ICMT":
          case "CMNT":
          case "COMM":
            this.metadataTags.comment ??= o;
        }
        s += 8 + t + (1 & t);
      }
    }
    async parseId3Chunk(e, t) {
      let r = this.reader.requestSlice(e, t);
      if (r instanceof Promise && (r = await r), !r) return;
      let i = (0, l.readId3V2Header)(r);
      if (i) {
        let a = t - l.ID3_V2_HEADER_SIZE;
        if (i.size = Math.min(i.size, a), i.size > 0) {
          let t = r.slice(e + l.ID3_V2_HEADER_SIZE, i.size);
          (0, l.parseId3V2Tag)(t, i, this.metadataTags);
        }
      }
    }
    getCodec() {
      if ((0, s.assert)(this.audioInfo), this.audioInfo.format === r.MULAW) return "ulaw";
      if (this.audioInfo.format === r.ALAW) return "alaw";
      if (this.audioInfo.format === r.PCM) {
        if (1 === this.audioInfo.sampleSizeInBytes) return "pcm-u8";else if (2 === this.audioInfo.sampleSizeInBytes) return "pcm-s16";else if (3 === this.audioInfo.sampleSizeInBytes) return "pcm-s24";else if (4 === this.audioInfo.sampleSizeInBytes) return "pcm-s32";
      }
      if (this.audioInfo.format === r.IEEE_FLOAT) {
        if (4 === this.audioInfo.sampleSizeInBytes) return "pcm-f32";else if (8 === this.audioInfo.sampleSizeInBytes) return "pcm-f64";
      }
      (0, s.assert)(!1);
    }
    async getMimeType() {
      return "audio/wav";
    }
    async getTrackBackings() {
      return await this.readMetadata(), this.trackBackings;
    }
    async getMetadataTags() {
      return await this.readMetadata(), this.metadataTags;
    }
  }
  class _ {
    constructor(e) {
      this.demuxer = e;
    }
    getType() {
      return "audio";
    }
    getId() {
      return 1;
    }
    getNumber() {
      return 1;
    }
    getCodec() {
      return this.demuxer.getCodec();
    }
    getInternalCodecId() {
      return (0, s.assert)(this.demuxer.audioInfo), this.demuxer.audioInfo.format;
    }
    async getDecoderConfig() {
      let e = this.demuxer.getCodec();
      return e ? ((0, s.assert)(this.demuxer.audioInfo), {
        codec: e,
        numberOfChannels: this.demuxer.audioInfo.numberOfChannels,
        sampleRate: this.demuxer.audioInfo.sampleRate
      }) : null;
    }
    getNumberOfChannels() {
      return (0, s.assert)(this.demuxer.audioInfo), this.demuxer.audioInfo.numberOfChannels;
    }
    getSampleRate() {
      return (0, s.assert)(this.demuxer.audioInfo), this.demuxer.audioInfo.sampleRate;
    }
    getTimeResolution() {
      return (0, s.assert)(this.demuxer.audioInfo), this.demuxer.audioInfo.sampleRate;
    }
    isRelativeToUnixEpoch() {
      return !1;
    }
    getUnixTimeForTimestamp() {
      return null;
    }
    getPairingMask() {
      return 1n;
    }
    getBitrate() {
      return null;
    }
    getAverageBitrate() {
      return null;
    }
    async getDurationFromMetadata() {
      return (0, s.assert)(-1 !== this.demuxer.dataSize), this.demuxer.dataSize / this.demuxer.audioInfo.blockSizeInBytes / this.demuxer.audioInfo.sampleRate;
    }
    async getLiveRefreshInterval() {
      return null;
    }
    getName() {
      return null;
    }
    getLanguageCode() {
      return s.UNDETERMINED_LANGUAGE;
    }
    getDisposition() {
      return {
        ...a.DEFAULT_TRACK_DISPOSITION
      };
    }
    async getPacketAtIndex(e, t) {
      let r;
      (0, s.assert)(e >= 0), (0, s.assert)(this.demuxer.audioInfo);
      let i = 2048 * e * this.demuxer.audioInfo.blockSizeInBytes;
      if (i >= this.demuxer.dataSize) return null;
      let a = Math.min(2048 * this.demuxer.audioInfo.blockSizeInBytes, this.demuxer.dataSize - i);
      if (null === this.demuxer.reader.fileSize) {
        let e = this.demuxer.reader.requestSlice(this.demuxer.dataStart + i, a);
        if (e instanceof Promise && (e = await e), !e) return null;
      }
      if (t.metadataOnly) r = n.PLACEHOLDER_DATA;else {
        let e = this.demuxer.reader.requestSlice(this.demuxer.dataStart + i, a);
        e instanceof Promise && (e = await e), (0, s.assert)(e), r = (0, c.readBytes)(e, a);
      }
      let o = 2048 * e / this.demuxer.audioInfo.sampleRate,
        l = a / this.demuxer.audioInfo.blockSizeInBytes / this.demuxer.audioInfo.sampleRate;
      return this.demuxer.lastKnownPacketIndex = Math.max(e, this.demuxer.lastKnownPacketIndex), new n.EncodedPacket(r, "key", o, l, e, a);
    }
    getFirstPacket(e) {
      return this.getPacketAtIndex(0, e);
    }
    async getPacket(e, t) {
      (0, s.assert)(this.demuxer.audioInfo);
      let r = Math.floor(Math.min(e * this.demuxer.audioInfo.sampleRate / 2048, (this.demuxer.dataSize - 1) / (2048 * this.demuxer.audioInfo.blockSizeInBytes)));
      if (r < 0) return null;
      let i = await this.getPacketAtIndex(r, t);
      if (i) return i;
      if (0 === r) return null;
      (0, s.assert)(null === this.demuxer.reader.fileSize);
      let a = await this.getPacketAtIndex(this.demuxer.lastKnownPacketIndex, t);
      for (; a;) {
        let e = await this.getNextPacket(a, t);
        if (!e) break;
        a = e;
      }
      return a;
    }
    getNextPacket(e, t) {
      (0, s.assert)(this.demuxer.audioInfo);
      let r = Math.round(e.timestamp * this.demuxer.audioInfo.sampleRate / 2048);
      return this.getPacketAtIndex(r + 1, t);
    }
    getKeyPacket(e, t) {
      return this.getPacket(e, t);
    }
    getNextKeyPacket(e, t) {
      return this.getNextPacket(e, t);
    }
  }
  var R = e.i(14685);
  let D = 7,
    M = 9,
    F = e => {
      let t = e.filePos,
        r = (0, c.readBytes)(e, 9),
        i = new R.Bitstream(r);
      if (4095 !== i.readBits(12) || (i.skipBits(1), 0 !== i.readBits(2))) return null;
      let a = i.readBits(1),
        s = i.readBits(2) + 1,
        n = i.readBits(4);
      if (15 === n) return null;
      i.skipBits(1);
      let o = i.readBits(3);
      if (0 === o) throw Error("ADTS frames with channel configuration 0 are not supported.");
      i.skipBits(1), i.skipBits(1), i.skipBits(1), i.skipBits(1);
      let l = i.readBits(13);
      i.skipBits(11);
      let d = i.readBits(2) + 1;
      if (1 !== d) throw Error("ADTS frames with more than one AAC frame are not supported.");
      let u = null;
      return 1 === a ? e.filePos -= 2 : u = i.readBits(16), {
        objectType: s,
        samplingFrequencyIndex: n,
        channelConfiguration: o,
        frameLength: l,
        numberOfAacFrames: d,
        crcCheck: u,
        startPos: t
      };
    };
  var U = e.i(13660),
    O = i;
  let N = 1024;
  class L extends O.Demuxer {
    constructor(e) {
      super(e), this.metadataPromise = null, this.firstFrameHeader = null, this.loadedSamples = [], this.metadataTags = null, this.trackBackings = [], this.readingMutex = new s.AsyncMutex(), this.lastSampleLoaded = !1, this.lastLoadedPos = 0, this.nextTimestampInSamples = 0, this.reader = e._reader;
    }
    async readMetadata() {
      return this.metadataPromise ??= (async () => {
        for (; !this.firstFrameHeader && !this.lastSampleLoaded;) await this.advanceReader();
        (0, s.assert)(this.firstFrameHeader), this.trackBackings = [new V(this)];
      })();
    }
    async advanceReader() {
      if (0 === this.lastLoadedPos) for (;;) {
        let e = this.reader.requestSlice(this.lastLoadedPos, l.ID3_V2_HEADER_SIZE);
        if (e instanceof Promise && (e = await e), !e) {
          this.lastSampleLoaded = !0;
          return;
        }
        let t = (0, l.readId3V2Header)(e);
        if (!t) break;
        this.lastLoadedPos = e.filePos + t.size;
      }
      let e = this.reader.requestSliceRange(this.lastLoadedPos, D, M);
      if (e instanceof Promise && (e = await e), !e) {
        this.lastSampleLoaded = !0;
        return;
      }
      let t = F(e);
      if (!t || null !== this.reader.fileSize && t.startPos + t.frameLength > this.reader.fileSize) {
        this.lastSampleLoaded = !0;
        return;
      }
      this.firstFrameHeader || (this.firstFrameHeader = t);
      let r = U.aacFrequencyTable[t.samplingFrequencyIndex];
      (0, s.assert)(void 0 !== r);
      let i = {
        timestamp: this.nextTimestampInSamples / r,
        duration: N / r,
        dataStart: t.startPos,
        dataSize: t.frameLength
      };
      this.loadedSamples.push(i), this.nextTimestampInSamples += N, this.lastLoadedPos = t.startPos + t.frameLength;
    }
    async getMimeType() {
      return "audio/aac";
    }
    async getTrackBackings() {
      return await this.readMetadata(), this.trackBackings;
    }
    async getMetadataTags() {
      let e = await this.readingMutex.acquire();
      try {
        if (await this.readMetadata(), this.metadataTags) return this.metadataTags;
        this.metadataTags = {};
        let e = 0;
        for (;;) {
          let t = this.reader.requestSlice(e, l.ID3_V2_HEADER_SIZE);
          if (t instanceof Promise && (t = await t), !t) break;
          let r = (0, l.readId3V2Header)(t);
          if (!r) break;
          let i = this.reader.requestSlice(t.filePos, r.size);
          if (i instanceof Promise && (i = await i), !i) break;
          (0, l.parseId3V2Tag)(i, r, this.metadataTags), e = t.filePos + r.size;
        }
        return this.metadataTags;
      } finally {
        e();
      }
    }
  }
  class V {
    constructor(e) {
      this.demuxer = e;
    }
    getType() {
      return "audio";
    }
    getId() {
      return 1;
    }
    getNumber() {
      return 1;
    }
    getTimeResolution() {
      return this.getSampleRate() / N;
    }
    isRelativeToUnixEpoch() {
      return !1;
    }
    getUnixTimeForTimestamp() {
      return null;
    }
    getPairingMask() {
      return 1n;
    }
    getBitrate() {
      return null;
    }
    getAverageBitrate() {
      return null;
    }
    async getDurationFromMetadata() {
      return null;
    }
    async getLiveRefreshInterval() {
      return null;
    }
    getName() {
      return null;
    }
    getLanguageCode() {
      return s.UNDETERMINED_LANGUAGE;
    }
    getCodec() {
      return "aac";
    }
    getInternalCodecId() {
      return (0, s.assert)(this.demuxer.firstFrameHeader), this.demuxer.firstFrameHeader.objectType;
    }
    getNumberOfChannels() {
      (0, s.assert)(this.demuxer.firstFrameHeader);
      let e = U.aacChannelMap[this.demuxer.firstFrameHeader.channelConfiguration];
      return (0, s.assert)(void 0 !== e), e;
    }
    getSampleRate() {
      (0, s.assert)(this.demuxer.firstFrameHeader);
      let e = U.aacFrequencyTable[this.demuxer.firstFrameHeader.samplingFrequencyIndex];
      return (0, s.assert)(void 0 !== e), e;
    }
    getDisposition() {
      return {
        ...a.DEFAULT_TRACK_DISPOSITION
      };
    }
    async getDecoderConfig() {
      return (0, s.assert)(this.demuxer.firstFrameHeader), {
        codec: `mp4a.40.${this.demuxer.firstFrameHeader.objectType}`,
        numberOfChannels: this.getNumberOfChannels(),
        sampleRate: this.getSampleRate()
      };
    }
    async getPacketAtIndex(e, t) {
      let r;
      if (-1 === e) return null;
      let i = this.demuxer.loadedSamples[e];
      if (!i) return null;
      if (t.metadataOnly) r = n.PLACEHOLDER_DATA;else {
        let e = this.demuxer.reader.requestSlice(i.dataStart, i.dataSize);
        if (e instanceof Promise && (e = await e), !e) return null;
        r = (0, c.readBytes)(e, i.dataSize);
      }
      return new n.EncodedPacket(r, "key", i.timestamp, i.duration, e, i.dataSize);
    }
    getFirstPacket(e) {
      return this.getPacketAtIndex(0, e);
    }
    async getNextPacket(e, t) {
      let r = await this.demuxer.readingMutex.acquire();
      try {
        let r = (0, s.binarySearchExact)(this.demuxer.loadedSamples, e.timestamp, e => e.timestamp);
        if (-1 === r) throw Error("Packet was not created from this track.");
        let i = r + 1;
        for (; i >= this.demuxer.loadedSamples.length && !this.demuxer.lastSampleLoaded;) await this.demuxer.advanceReader();
        return this.getPacketAtIndex(i, t);
      } finally {
        r();
      }
    }
    async getPacket(e, t) {
      let r = await this.demuxer.readingMutex.acquire();
      try {
        for (;;) {
          let r = (0, s.binarySearchLessOrEqual)(this.demuxer.loadedSamples, e, e => e.timestamp);
          if (-1 === r && this.demuxer.loadedSamples.length > 0) return null;
          if (this.demuxer.lastSampleLoaded || r >= 0 && r + 1 < this.demuxer.loadedSamples.length) return this.getPacketAtIndex(r, t);
          await this.demuxer.advanceReader();
        }
      } finally {
        r();
      }
    }
    getKeyPacket(e, t) {
      return this.getPacket(e, t);
    }
    getNextKeyPacket(e, t) {
      return this.getNextPacket(e, t);
    }
  }
  var z = i;
  let q = e => {
      if (0 === e) return null;
      if (1 === e) return 192;
      if (e >= 2 && e <= 5) return 144 * 2 ** e;
      if (6 === e) return "uncommon-u8";
      if (7 === e) return "uncommon-u16";else if (e >= 8 && e <= 15) return 2 ** e;else return null;
    },
    H = (e, t) => {
      switch (e) {
        case 0:
          return t;
        case 1:
          return 88200;
        case 2:
          return 176400;
        case 3:
          return 192e3;
        case 4:
          return 8e3;
        case 5:
          return 16e3;
        case 6:
          return 22050;
        case 7:
          return 24e3;
        case 8:
          return 32e3;
        case 9:
          return 44100;
        case 10:
          return 48e3;
        case 11:
          return 96e3;
        case 12:
          return "uncommon-u8";
        case 13:
          return "uncommon-u16";
        case 14:
          return "uncommon-u16-10";
        default:
          return null;
      }
    },
    W = e => {
      let t = 0,
        r = new R.Bitstream((0, c.readBytes)(e, 1));
      for (; 1 === r.readBits(1);) t++;
      if (0 === t) return r.readBits(7);
      let i = [],
        a = t - 1,
        s = new R.Bitstream((0, c.readBytes)(e, a)),
        n = 8 - t - 1;
      for (let e = 0; e < n; e++) i.unshift(r.readBits(1));
      for (let e = 0; e < a; e++) for (let e = 0; e < 8; e++) {
        let t = s.readBits(1);
        e < 2 || i.unshift(t);
      }
      return i.reduce((e, t, r) => e | t << r, 0);
    },
    G = (e, t) => "uncommon-u16" === t ? (0, c.readU16Be)(e) + 1 : "uncommon-u8" === t ? (0, c.readU8)(e) + 1 : "number" == typeof t ? t : void ((0, s.assertNever)(t), (0, s.assert)(!1)),
    K = (e, t) => "uncommon-u16" === t ? (0, c.readU16Be)(e) : "uncommon-u16-10" === t ? 10 * (0, c.readU16Be)(e) : "uncommon-u8" === t ? (0, c.readU8)(e) : "number" == typeof t ? t : null,
    j = e => {
      let t = 0;
      for (let r of e) {
        t ^= r;
        for (let e = 0; e < 8; e++) (128 & t) != 0 ? t = t << 1 ^ 7 : t <<= 1, t &= 255;
      }
      return t;
    };
  class X extends z.Demuxer {
    constructor(e) {
      super(e), this.loadedSamples = [], this.metadataPromise = null, this.trackBacking = null, this.metadataTags = {}, this.audioInfo = null, this.lastLoadedPos = null, this.blockingBit = null, this.readingMutex = new s.AsyncMutex(), this.lastSampleLoaded = !1, this.reader = e._reader;
    }
    async getMetadataTags() {
      return await this.readMetadata(), this.metadataTags;
    }
    async getTrackBackings() {
      return await this.readMetadata(), (0, s.assert)(this.trackBacking), [this.trackBacking];
    }
    async getMimeType() {
      return "audio/flac";
    }
    async readMetadata() {
      return this.metadataPromise ??= (async () => {
        let e = 0;
        for (;;) {
          let t = this.reader.requestSlice(e, l.ID3_V2_HEADER_SIZE);
          if (t instanceof Promise && (t = await t), !t) {
            this.lastSampleLoaded = !0;
            return;
          }
          let r = (0, l.readId3V2Header)(t);
          if (!r) break;
          let i = this.reader.requestSlice(t.filePos, r.size);
          i instanceof Promise && (i = await i), (0, s.assert)(i), (0, l.parseId3V2Tag)(i, r, this.metadataTags), e = t.filePos + r.size;
        }
        for (e += 4; null === this.reader.fileSize || e < this.reader.fileSize;) {
          let t = this.reader.requestSlice(e, 4);
          if (t instanceof Promise && (t = await t), e += 4, null === t) throw Error(`Metadata block at position ${e} is too small! Corrupted file.`);
          (0, s.assert)(t);
          let r = (0, c.readU8)(t),
            i = (0, c.readU24Be)(t),
            a = (128 & r) != 0;
          switch (127 & r) {
            case m.FlacBlockType.STREAMINFO:
              {
                let t = this.reader.requestSlice(e, i);
                if (t instanceof Promise && (t = await t), (0, s.assert)(t), null === t) throw Error(`StreamInfo block at position ${e} is too small! Corrupted file.`);
                let r = (0, c.readBytes)(t, 34),
                  a = new R.Bitstream(r),
                  n = a.readBits(16),
                  o = a.readBits(16),
                  l = a.readBits(24),
                  d = a.readBits(24),
                  u = a.readBits(20),
                  h = a.readBits(3) + 1;
                a.readBits(5);
                let f = a.readBits(36);
                a.skipBits(128);
                let m = new Uint8Array(42);
                m.set(new Uint8Array([102, 76, 97, 67]), 0), m.set(new Uint8Array([128, 0, 0, 34]), 4), m.set(r, 8), this.audioInfo = {
                  numberOfChannels: h,
                  sampleRate: u,
                  totalSamples: f,
                  minimumBlockSize: n,
                  maximumBlockSize: o,
                  minimumFrameSize: l,
                  maximumFrameSize: d,
                  description: m
                }, this.trackBacking = new $(this);
                break;
              }
            case m.FlacBlockType.VORBIS_COMMENT:
              {
                let t = this.reader.requestSlice(e, i);
                t instanceof Promise && (t = await t), (0, s.assert)(t), (0, m.readVorbisComments)((0, c.readBytes)(t, i), this.metadataTags);
                break;
              }
            case m.FlacBlockType.PICTURE:
              {
                let t = this.reader.requestSlice(e, i);
                t instanceof Promise && (t = await t), (0, s.assert)(t);
                let r = (0, c.readU32Be)(t),
                  a = (0, c.readU32Be)(t),
                  n = s.textDecoder.decode((0, c.readBytes)(t, a)),
                  o = (0, c.readU32Be)(t),
                  l = s.textDecoder.decode((0, c.readBytes)(t, o));
                t.skip(16);
                let d = (0, c.readU32Be)(t),
                  u = (0, c.readBytes)(t, d);
                this.metadataTags.images ??= [], this.metadataTags.images.push({
                  data: u,
                  mimeType: n,
                  kind: 3 === r ? "coverFront" : 4 === r ? "coverBack" : "unknown",
                  description: l
                });
              }
          }
          if (e += i, a) {
            this.lastLoadedPos = e;
            break;
          }
        }
        if (!this.audioInfo) throw Error("Missing STREAMINFO metadata block! Corrupted FLAC file.");
      })();
    }
    async readNextFlacFrame({
      startPos: e,
      isFirstPacket: t
    }) {
      (0, s.assert)(this.audioInfo);
      let r = this.audioInfo.maximumBlockSize * this.audioInfo.numberOfChannels * 4 + 16 + 2,
        i = this.audioInfo.minimumFrameSize || 10,
        a = this.audioInfo.maximumFrameSize || r,
        n = await this.reader.requestSliceRange(e, 16, a + 16);
      if (!n) return null;
      let o = this.readFlacFrameHeader({
        slice: n,
        isFirstPacket: t
      });
      if (!o) return null;
      for (n.filePos = e + i;;) {
        if (n.filePos > n.end - 6) return {
          num: o.num,
          blockSize: o.blockSize,
          sampleRate: o.sampleRate,
          size: n.end - e,
          isLastFrame: !0
        };
        if (255 === (0, c.readU8)(n)) {
          let t = n.filePos;
          if ((0, c.readU8)(n) !== (1 === this.blockingBit ? 249 : 248)) {
            n.filePos = t;
            continue;
          }
          n.skip(-2);
          let r = n.filePos - e,
            i = this.readFlacFrameHeader({
              slice: n,
              isFirstPacket: !1
            });
          if (!i) {
            n.filePos = t;
            continue;
          }
          if (0 === this.blockingBit) {
            if (i.num - o.num != 1) {
              n.filePos = t;
              continue;
            }
          } else if (i.num - o.num !== o.blockSize) {
            n.filePos = t;
            continue;
          }
          return {
            num: o.num,
            blockSize: o.blockSize,
            sampleRate: o.sampleRate,
            size: r,
            isLastFrame: !1
          };
        }
      }
    }
    readFlacFrameHeader({
      slice: e,
      isFirstPacket: t
    }) {
      let r = e.filePos,
        i = (0, c.readBytes)(e, 4),
        a = new R.Bitstream(i);
      if (32764 !== a.readBits(15)) return null;
      if (null === this.blockingBit) {
        (0, s.assert)(t);
        let e = a.readBits(1);
        this.blockingBit = e;
      } else if (1 === this.blockingBit) {
        if ((0, s.assert)(!t), 1 !== a.readBits(1)) return null;
      } else if (0 === this.blockingBit) {
        if ((0, s.assert)(!t), 0 !== a.readBits(1)) return null;
      } else throw Error("Invalid blocking bit");
      let n = q(a.readBits(4));
      if (!n) return null;
      (0, s.assert)(this.audioInfo);
      let o = H(a.readBits(4), this.audioInfo.sampleRate);
      if (!o || (a.readBits(4), a.readBits(3), 0 !== a.readBits(1))) return null;
      let l = W(e),
        d = G(e, n),
        u = K(e, o);
      if (null === u || u !== this.audioInfo.sampleRate) return null;
      let h = e.filePos - r,
        f = (0, c.readU8)(e);
      return (e.skip(-h), e.skip(-1), f !== j((0, c.readBytes)(e, h))) ? null : {
        num: l,
        blockSize: d,
        sampleRate: u
      };
    }
    async advanceReader() {
      await this.readMetadata(), (0, s.assert)(null !== this.lastLoadedPos), (0, s.assert)(this.audioInfo);
      let e = this.lastLoadedPos,
        t = await this.readNextFlacFrame({
          startPos: e,
          isFirstPacket: 0 === this.loadedSamples.length
        });
      if (!t) {
        this.lastSampleLoaded = !0;
        return;
      }
      let r = this.loadedSamples[this.loadedSamples.length - 1],
        i = {
          blockOffset: r ? r.blockOffset + r.blockSize : 0,
          blockSize: t.blockSize,
          byteOffset: e,
          byteSize: t.size
        };
      if (this.lastLoadedPos = this.lastLoadedPos + t.size, this.loadedSamples.push(i), t.isLastFrame) {
        this.lastSampleLoaded = !0;
        return;
      }
    }
  }
  class $ {
    constructor(e) {
      this.demuxer = e;
    }
    getType() {
      return "audio";
    }
    getId() {
      return 1;
    }
    getNumber() {
      return 1;
    }
    getCodec() {
      return "flac";
    }
    getInternalCodecId() {
      return null;
    }
    getNumberOfChannels() {
      return (0, s.assert)(this.demuxer.audioInfo), this.demuxer.audioInfo.numberOfChannels;
    }
    getSampleRate() {
      return (0, s.assert)(this.demuxer.audioInfo), this.demuxer.audioInfo.sampleRate;
    }
    getName() {
      return null;
    }
    getLanguageCode() {
      return s.UNDETERMINED_LANGUAGE;
    }
    getTimeResolution() {
      return (0, s.assert)(this.demuxer.audioInfo), this.demuxer.audioInfo.sampleRate;
    }
    isRelativeToUnixEpoch() {
      return !1;
    }
    getUnixTimeForTimestamp() {
      return null;
    }
    getPairingMask() {
      return 1n;
    }
    getBitrate() {
      return null;
    }
    getAverageBitrate() {
      return null;
    }
    async getDurationFromMetadata() {
      return ((0, s.assert)(this.demuxer.audioInfo), 0 === this.demuxer.audioInfo.totalSamples) ? null : this.demuxer.audioInfo.totalSamples / this.demuxer.audioInfo.sampleRate;
    }
    async getLiveRefreshInterval() {
      return null;
    }
    getDisposition() {
      return {
        ...a.DEFAULT_TRACK_DISPOSITION
      };
    }
    async getDecoderConfig() {
      return (0, s.assert)(this.demuxer.audioInfo), {
        codec: "flac",
        numberOfChannels: this.demuxer.audioInfo.numberOfChannels,
        sampleRate: this.demuxer.audioInfo.sampleRate,
        description: this.demuxer.audioInfo.description
      };
    }
    async getPacket(e, t) {
      if ((0, s.assert)(this.demuxer.audioInfo), e < 0) return null;
      let r = await this.demuxer.readingMutex.acquire();
      try {
        for (;;) {
          let r = (0, s.binarySearchLessOrEqual)(this.demuxer.loadedSamples, e, e => e.blockOffset / this.demuxer.audioInfo.sampleRate);
          if (-1 === r) {
            await this.demuxer.advanceReader();
            continue;
          }
          let i = this.demuxer.loadedSamples[r],
            a = i.blockOffset / this.demuxer.audioInfo.sampleRate,
            n = i.blockSize / this.demuxer.audioInfo.sampleRate;
          if (a + n <= e) {
            if (this.demuxer.lastSampleLoaded) return this.getPacketAtIndex(this.demuxer.loadedSamples.length - 1, t);
            await this.demuxer.advanceReader();
            continue;
          }
          return this.getPacketAtIndex(r, t);
        }
      } finally {
        r();
      }
    }
    async getNextPacket(e, t) {
      let r = await this.demuxer.readingMutex.acquire();
      try {
        let r = e.sequenceNumber + 1;
        if (this.demuxer.lastSampleLoaded && r >= this.demuxer.loadedSamples.length) return null;
        for (; r >= this.demuxer.loadedSamples.length && !this.demuxer.lastSampleLoaded;) await this.demuxer.advanceReader();
        return this.getPacketAtIndex(r, t);
      } finally {
        r();
      }
    }
    getKeyPacket(e, t) {
      return this.getPacket(e, t);
    }
    getNextKeyPacket(e, t) {
      return this.getNextPacket(e, t);
    }
    async getPacketAtIndex(e, t) {
      let r,
        i = this.demuxer.loadedSamples[e];
      if (!i) return null;
      if (t.metadataOnly) r = n.PLACEHOLDER_DATA;else {
        let e = this.demuxer.reader.requestSlice(i.byteOffset, i.byteSize);
        if (e instanceof Promise && (e = await e), !e) return null;
        r = (0, c.readBytes)(e, i.byteSize);
      }
      (0, s.assert)(this.demuxer.audioInfo);
      let a = i.blockOffset / this.demuxer.audioInfo.sampleRate,
        o = i.blockSize / this.demuxer.audioInfo.sampleRate;
      return new n.EncodedPacket(r, "key", a, o, e, i.byteSize);
    }
    async getFirstPacket(e) {
      for (; 0 === this.demuxer.loadedSamples.length && !this.demuxer.lastSampleLoaded;) await this.demuxer.advanceReader();
      return this.getPacketAtIndex(0, e);
    }
  }
  var Q = i,
    Z = e.i(11731);
  let Y = e => {
    let t = "video/MP2T",
      r = [...new Set(e.filter(Boolean))];
    return r.length > 0 && (t += `; codecs="${r.join(", ")}"`), t;
  };
  e.s(["TIMESCALE", 0, 9e4, "TS_PACKET_SIZE", 0, 188, "buildMpegTsMimeType", 0, Y], 63022);
  var J = e.i(29457);
  let ee = "PES packet is missing PTS where it was expected. PES packets without PTS are not currently supported. If you think this file should be supported, please report it.",
    et = new Set();
  class er extends Q.Demuxer {
    constructor(e) {
      super(e), this.metadataPromise = null, this.elementaryStreams = [], this.trackBackingEntries = [], this.packetOffset = 0, this.packetStride = -1, this.sectionEndPositions = [], this.seekChunkSize = 5242880, this.minReferencePointByteDistance = -1, this.reader = e._reader;
    }
    async readMetadata() {
      return this.metadataPromise ??= (async () => {
        let e = this.reader.requestSlice(0, 205);
        e instanceof Promise && (e = await e), (0, s.assert)(e);
        let t = (0, c.readBytes)(e, 205);
        if (71 === t[0] && 71 === t[188]) this.packetOffset = 0, this.packetStride = 188;else if (71 === t[0] && 71 === t[204]) this.packetOffset = 0, this.packetStride = 204;else if (71 === t[4] && 71 === t[196]) this.packetOffset = 4, this.packetStride = 192;else throw Error("Unreachable.");
        this.minReferencePointByteDistance = 256 * this.packetStride;
        let r = this.packetOffset,
          i = null,
          a = !1,
          n = !1;
        for (;;) {
          let e = await this.readPacketHeader(r);
          if (!e) break;
          if (0 === e.payloadUnitStartIndicator || n && !this.elementaryStreams.some(t => t.pid === e.pid)) {
            r += this.packetStride;
            continue;
          }
          let t = await this.readSection(r, !0, !n);
          if (!t) break;
          let l = !1;
          if (!n && 0 !== t.pid && (0 !== t.payload[0] || 0 !== t.payload[1] || 1 !== t.payload[2])) {
            let e = new R.Bitstream(t.payload),
              r = e.readAlignedByte();
            e.skipBits(8 * r), l = 2 === e.readBits(8);
          }
          if (0 !== t.pid || a) {
            if ((t.pid === i || l) && !n) {
              let e = new R.Bitstream(t.payload),
                r = e.readAlignedByte();
              e.skipBits(8 * r), e.skipBits(12);
              let i = e.readBits(12);
              e.skipBits(43), e.readBits(13), e.skipBits(6);
              let a = e.readBits(10);
              for (e.skipBits(8 * a); 8 * (i + 3) - e.pos > 32;) {
                let t = e.readBits(8);
                e.skipBits(3);
                let r = e.readBits(13);
                e.skipBits(6);
                let i = e.readBits(10),
                  a = e.pos + 8 * i,
                  s = !1,
                  n = !1;
                for (; e.pos < a;) {
                  let t = e.readBits(8),
                    r = e.readBits(8);
                  106 === t ? s = !0 : (122 === t || 204 === t) && (n = !0), e.skipBits(8 * r);
                }
                let o = null;
                switch (t) {
                  case 27:
                  case 36:
                    o = {
                      type: "video",
                      codec: 27 === t ? "avc" : "hevc",
                      decoderConfig: null,
                      avcCodecInfo: null,
                      hevcCodecInfo: null,
                      colorSpace: {
                        primaries: null,
                        transfer: null,
                        matrix: null,
                        fullRange: null
                      },
                      width: -1,
                      height: -1,
                      squarePixelWidth: -1,
                      squarePixelHeight: -1,
                      reorderSize: -1
                    };
                    break;
                  case 3:
                  case 4:
                  case 15:
                  case 129:
                  case 135:
                    {
                      let e;
                      if (3 === t || 4 === t) e = "mp3";else if (15 === t) e = "aac";else if (129 === t) e = "ac3";else if (135 === t) e = "eac3";else throw Error("Unreachable.");
                      o = {
                        type: "audio",
                        codec: e,
                        decoderConfig: null,
                        aacCodecInfo: null,
                        numberOfChannels: -1,
                        sampleRate: -1
                      };
                    }
                    break;
                  case 6:
                    n ? o = {
                      type: "audio",
                      codec: "eac3",
                      decoderConfig: null,
                      aacCodecInfo: null,
                      numberOfChannels: -1,
                      sampleRate: -1
                    } : s && (o = {
                      type: "audio",
                      codec: "ac3",
                      decoderConfig: null,
                      aacCodecInfo: null,
                      numberOfChannels: -1,
                      sampleRate: -1
                    });
                    break;
                  default:
                    et.has(t) || (Z.Logging._warn(`Note: MPEG-TS streams with stream_type 0x${t.toString(16)} are not currently supported.`), et.add(t));
                }
                o && this.elementaryStreams.push({
                  demuxer: this,
                  pid: r,
                  streamType: t,
                  initialized: !1,
                  firstSection: null,
                  canBeTrustedWithKeyPackets: !1,
                  info: o,
                  referencePesPackets: []
                });
              }
              n = !0;
            } else {
              let e = this.elementaryStreams.find(e => e.pid === t.pid);
              e: if (e && !e.initialized) {
                let r = ea(t, !0);
                if (!r) throw Error(`Couldn't read first PES packet for Elementary Stream with PID ${e.pid}`);
                if (e.firstSection = t, e.canBeTrustedWithKeyPackets = 1 === t.randomAccessIndicator, this.input._initInput) {
                  let r = (await this.input._initInput._getDemuxer()).elementaryStreams.find(r => r.pid === t.pid && r.info.codec === e.info.codec);
                  if (r) {
                    e.info = r.info, e.initialized = !0;
                    break e;
                  }
                }
                let i = new ec(e, r);
                if ("video" === e.info.type) {
                  for (;;) {
                    if (i.suppliedPacket = null, await i.markNextPacket(), "avc" === e.info.codec) {
                      if (!i.suppliedPacket) throw Error("Invalid AVC video stream; could not extract AVCDecoderConfigurationRecord from any packet.");
                      if (e.info.avcCodecInfo = (0, m.extractAvcDecoderConfigurationRecord)(i.suppliedPacket.data), !e.info.avcCodecInfo) continue;
                      let t = e.info.avcCodecInfo.sequenceParameterSets[0];
                      (0, s.assert)(t);
                      let r = (0, m.parseAvcSps)(t);
                      e.info.width = r.displayWidth, e.info.height = r.displayHeight;
                      let a = r.pixelAspectRatio.num,
                        n = r.pixelAspectRatio.den;
                      a > 0 && n > 0 && (a > n ? (e.info.squarePixelWidth = Math.round(e.info.width * a / n), e.info.squarePixelHeight = e.info.height) : (e.info.squarePixelWidth = e.info.width, e.info.squarePixelHeight = Math.round(e.info.height * n / a))), e.info.colorSpace = {
                        primaries: s.COLOR_PRIMARIES_MAP_INVERSE[r.colourPrimaries],
                        transfer: s.TRANSFER_CHARACTERISTICS_MAP_INVERSE[r.transferCharacteristics],
                        matrix: s.MATRIX_COEFFICIENTS_MAP_INVERSE[r.matrixCoefficients],
                        fullRange: !!r.fullRangeFlag
                      }, e.info.reorderSize = r.maxDecFrameBuffering;
                      break;
                    }
                    if ("hevc" === e.info.codec) {
                      if (!i.suppliedPacket) throw Error("Invalid HEVC video stream; could not extract HVCDecoderConfigurationRecord from first packet.");
                      if (e.info.hevcCodecInfo = (0, m.extractHevcDecoderConfigurationRecord)(i.suppliedPacket.data), !e.info.hevcCodecInfo) continue;
                      let t = e.info.hevcCodecInfo.arrays.find(e => e.nalUnitType === m.HevcNalUnitType.SPS_NUT).nalUnits[0];
                      (0, s.assert)(t);
                      let r = (0, m.parseHevcSps)(t);
                      e.info.width = r.displayWidth, e.info.height = r.displayHeight, r.pixelAspectRatio.num > r.pixelAspectRatio.den ? (e.info.squarePixelWidth = Math.round(e.info.width * r.pixelAspectRatio.num / r.pixelAspectRatio.den), e.info.squarePixelHeight = e.info.height) : (e.info.squarePixelWidth = e.info.width, e.info.squarePixelHeight = Math.round(e.info.height * r.pixelAspectRatio.den / r.pixelAspectRatio.num)), e.info.colorSpace = {
                        primaries: s.COLOR_PRIMARIES_MAP_INVERSE[r.colourPrimaries],
                        transfer: s.TRANSFER_CHARACTERISTICS_MAP_INVERSE[r.transferCharacteristics],
                        matrix: s.MATRIX_COEFFICIENTS_MAP_INVERSE[r.matrixCoefficients],
                        fullRange: !!r.fullRangeFlag
                      }, e.info.reorderSize = r.maxDecFrameBuffering;
                      break;
                    }
                    throw Error("Unhandled.");
                  }
                  e.info.decoderConfig = {
                    codec: (0, f.extractVideoCodecString)({
                      width: e.info.width,
                      height: e.info.height,
                      codec: e.info.codec,
                      codecDescription: null,
                      colorSpace: e.info.colorSpace,
                      avcType: 1,
                      avcCodecInfo: e.info.avcCodecInfo,
                      hevcCodecInfo: e.info.hevcCodecInfo,
                      vp9CodecInfo: null,
                      av1CodecInfo: null,
                      proresFormat: null
                    }),
                    codedWidth: e.info.width,
                    codedHeight: e.info.height,
                    colorSpace: e.info.colorSpace
                  }, (e.info.width !== e.info.squarePixelWidth || e.info.height !== e.info.squarePixelHeight) && (e.info.decoderConfig.displayAspectWidth = e.info.squarePixelWidth, e.info.decoderConfig.displayAspectHeight = e.info.squarePixelHeight), e.initialized = !0;
                } else {
                  if (await i.markNextPacket(), !i.suppliedPacket) throw Error(`Couldn't parse first media packet for Elementary Stream with PID ${e.pid}`);
                  if ("aac" === e.info.codec) {
                    let t = F(c.FileSlice.tempFromBytes(i.suppliedPacket.data));
                    if (!t) throw Error("Invalid AAC audio stream; could not read ADTS frame header from first packet.");
                    e.info.aacCodecInfo = {
                      isMpeg2: !1,
                      objectType: t.objectType
                    }, e.info.numberOfChannels = U.aacChannelMap[t.channelConfiguration], e.info.sampleRate = U.aacFrequencyTable[t.samplingFrequencyIndex];
                  } else if ("mp3" === e.info.codec) {
                    let t = (0, c.readU32Be)(c.FileSlice.tempFromBytes(i.suppliedPacket.data)),
                      r = (0, o.readMp3FrameHeader)(t, i.suppliedPacket.data.byteLength);
                    if (!r.header) throw Error("Invalid MP3 audio stream; could not read frame header from first packet.");
                    e.info.numberOfChannels = (0, o.getMp3ChannelCount)(r.header.channel), e.info.sampleRate = r.header.sampleRate;
                  } else if ("ac3" === e.info.codec) {
                    let t = (0, m.parseAc3SyncFrame)(i.suppliedPacket.data);
                    if (!t) throw Error("Invalid AC-3 audio stream; could not read sync frame from first packet.");
                    if (3 === t.fscod) throw Error("Invalid AC-3 audio stream; reserved sample rate code found in first packet.");
                    e.info.numberOfChannels = m.AC3_ACMOD_CHANNEL_COUNTS[t.acmod] + t.lfeon, e.info.sampleRate = J.AC3_SAMPLE_RATES[t.fscod];
                  } else if ("eac3" === e.info.codec) {
                    let t = (0, m.parseEac3SyncFrame)(i.suppliedPacket.data);
                    if (!t) throw Error("Invalid E-AC-3 audio stream; could not read sync frame from first packet.");
                    let r = (0, m.getEac3SampleRate)(t);
                    if (null === r) throw Error("Invalid E-AC-3 audio stream; reserved sample rate code found in first packet.");
                    e.info.numberOfChannels = (0, m.getEac3ChannelCount)(t), e.info.sampleRate = r;
                  } else throw Error("Unhandled.");
                  e.info.decoderConfig = {
                    codec: (0, f.extractAudioCodecString)({
                      codec: e.info.codec,
                      codecDescription: null,
                      aacCodecInfo: e.info.aacCodecInfo
                    }),
                    numberOfChannels: e.info.numberOfChannels,
                    sampleRate: e.info.sampleRate
                  }, e.initialized = !0;
                }
              }
            }
          } else {
            let e = new R.Bitstream(t.payload),
              r = e.readAlignedByte();
            e.skipBits(8 * r), e.skipBits(14);
            let s = e.readBits(10);
            for (e.skipBits(40); 8 * (s + 3) - e.pos > 32;) {
              let t = e.readBits(16);
              e.skipBits(3);
              let r = e.readBits(13);
              if (0 !== t) if (null !== i) throw Error("Only files with a single program are supported.");else i = r;
            }
            if (null === i) throw Error("Program Association Table must link to a Program Map Table.");
            a = !0;
          }
          if (n && this.elementaryStreams.every(e => e.initialized)) break;
          r += this.packetStride;
        }
        if (!n) {
          if (!a) throw Error("No Program Association Table found in the file.");
          throw Error("No Program Map Table found in the file.");
        }
        for (let e of this.elementaryStreams) e.initialized && ("video" === e.info.type ? this.trackBackingEntries.push(new en(e)) : this.trackBackingEntries.push(new eo(e)));
      })();
    }
    async getTrackBackings() {
      return await this.readMetadata(), this.trackBackingEntries;
    }
    async getMetadataTags() {
      return {};
    }
    async getMimeType() {
      return await this.readMetadata(), Y(await Promise.all(this.trackBackingEntries.map(e => e.getDecoderConfig().then(e => e?.codec ?? null))));
    }
    async readSection(e, t, r = !1) {
      let i,
        a = e,
        n = e,
        o = [],
        l = 0,
        c = null,
        d = !0,
        u = 0;
      for (;;) {
        let e = await this.readPacket(n);
        if (n += this.packetStride, !e) break;
        if (c) {
          if (e.pid !== c.pid) if (!r) continue;else break;
          if (1 === e.payloadUnitStartIndicator) break;
        } else {
          if (0 === e.payloadUnitStartIndicator) break;
          c = e;
        }
        let i = !!(2 & e.adaptationFieldControl),
          h = !!(1 & e.adaptationFieldControl),
          f = 0;
        if (i && (f = 1 + e.body[0], e === c && f > 1 && (u = e.body[1] >> 6 & 1)), h && (0 === f ? (o.push(e.body), l += e.body.byteLength) : (o.push(e.body.subarray(f)), l += e.body.byteLength - f)), a = n, !t && l >= 64 || -1 !== (0, s.binarySearchExact)(this.sectionEndPositions, a, e => e)) {
          d = !1;
          break;
        }
      }
      if (d) {
        let e = (0, s.binarySearchLessOrEqual)(this.sectionEndPositions, a, e => e);
        this.sectionEndPositions.splice(e + 1, 0, a);
      }
      if (!c) return null;
      if (1 === o.length) i = o[0];else {
        i = new Uint8Array(o.reduce((e, t) => e + t.length, 0));
        let e = 0;
        for (let t of o) i.set(t, e), e += t.length;
      }
      return {
        startPos: e,
        endPos: t ? a : null,
        pid: c.pid,
        payload: i,
        randomAccessIndicator: u
      };
    }
    async readPacketHeader(e) {
      let t = this.reader.requestSlice(e, 4);
      if (t instanceof Promise && (t = await t), !t) return null;
      if (71 !== (0, c.readU8)(t)) throw Error("Invalid TS packet sync byte. Likely an internal bug, please report this file.");
      let r = (0, c.readU16Be)(t);
      return {
        payloadUnitStartIndicator: r >> 14 & 1,
        pid: 8191 & r,
        adaptationFieldControl: (0, c.readU8)(t) >> 4 & 3
      };
    }
    async readPacket(e) {
      let t = this.reader.requestSlice(e, 188);
      if (t instanceof Promise && (t = await t), !t) return null;
      let r = (0, c.readBytes)(t, 188);
      if (71 !== r[0]) throw Error("Invalid TS packet sync byte. Likely an internal bug, please report this file.");
      let i = (r[1] << 8) + r[2];
      return {
        payloadUnitStartIndicator: i >> 14 & 1,
        pid: 8191 & i,
        adaptationFieldControl: r[3] >> 4 & 3,
        body: r.subarray(4)
      };
    }
  }
  let ei = (e, t) => {
      if (e.payload.byteLength < 3) return null;
      let r = new R.Bitstream(e.payload);
      if (1 !== r.readBits(24)) return null;
      let i = r.readBits(8);
      if (r.skipBits(16), 188 === i || 190 === i || 191 === i || 240 === i || 241 === i || 255 === i || 242 === i || 248 === i) return null;
      r.skipBits(8);
      let a = r.readBits(2);
      r.skipBits(14);
      let s = null;
      if (2 === a || 3 === a) s = 0, r.skipBits(4), s += 0x40000000 * r.readBits(3), r.skipBits(1), s += 32768 * r.readBits(15), r.skipBits(1), s += r.readBits(15);else if (t) throw Error(ee);
      return {
        sectionStartPos: e.startPos,
        sectionEndPos: e.endPos,
        pts: s,
        randomAccessIndicator: e.randomAccessIndicator
      };
    },
    ea = (e, t) => {
      (0, s.assert)(null !== e.endPos);
      let r = ei(e, t);
      if (!r) return null;
      let i = new R.Bitstream(e.payload);
      i.skipBits(32);
      let a = i.readBits(16);
      i.skipBits(16);
      let n = i.readBits(8),
        o = i.pos + 8 * n;
      i.pos = o;
      let l = o / 8;
      (0, s.assert)(Number.isInteger(l));
      let c = e.payload.subarray(l, a > 0 ? 6 + a : e.payload.byteLength);
      return {
        ...r,
        data: c
      };
    };
  class es {
    constructor(e) {
      this.elementaryStream = e, this.packetBuffers = new WeakMap(), this.packetSectionStarts = new WeakMap();
    }
    getId() {
      return this.elementaryStream.pid;
    }
    getNumber() {
      let e = this.elementaryStream.demuxer,
        t = this.elementaryStream.info.type,
        r = 0;
      for (let i of e.trackBackingEntries) if (i.getType() === t && r++, (0, s.assert)(i instanceof es), i.elementaryStream === this.elementaryStream) break;
      return r;
    }
    getCodec() {
      throw Error("Not implemented on base class.");
    }
    getInternalCodecId() {
      return this.elementaryStream.streamType;
    }
    getName() {
      return null;
    }
    getLanguageCode() {
      return s.UNDETERMINED_LANGUAGE;
    }
    getDisposition() {
      return {
        ...a.DEFAULT_TRACK_DISPOSITION,
        primary: !1
      };
    }
    getTimeResolution() {
      return 9e4;
    }
    isRelativeToUnixEpoch() {
      return !1;
    }
    getUnixTimeForTimestamp() {
      return null;
    }
    getPairingMask() {
      return 1n;
    }
    getBitrate() {
      return null;
    }
    getAverageBitrate() {
      return null;
    }
    async getDurationFromMetadata() {
      return null;
    }
    async getLiveRefreshInterval() {
      return null;
    }
    createEncodedPacket(e, t, r) {
      let i;
      return i = this.allPacketsAreKeyPackets() || 1 === e.randomAccessIndicator ? "key" : "delta", new n.EncodedPacket(r.metadataOnly ? n.PLACEHOLDER_DATA : e.data, i, e.pts / 9e4, Math.max(t / 9e4, 0), e.sequenceNumber, e.data.byteLength);
    }
    async getFirstPacket(e) {
      let t = this.elementaryStream.firstSection;
      (0, s.assert)(t);
      let r = ea(t, !0);
      (0, s.assert)(r);
      let i = new ed(this, new ec(this.elementaryStream, r)),
        a = await i.readNext();
      if (!a) return null;
      let n = this.createEncodedPacket(a.packet, a.duration, e);
      return this.packetBuffers.set(n, i), this.packetSectionStarts.set(n, a.packet.sectionStartPos), n;
    }
    async getNextPacket(e, t) {
      let r = this.packetBuffers.get(e);
      if (r) {
        let i = await r.readNext();
        if (!i) return null;
        this.packetBuffers.delete(e);
        let a = this.createEncodedPacket(i.packet, i.duration, t);
        return this.packetBuffers.set(a, r), this.packetSectionStarts.set(a, i.packet.sectionStartPos), a;
      }
      let i = this.packetSectionStarts.get(e);
      if (void 0 === i) throw Error("Packet was not created from this track.");
      let a = this.elementaryStream.demuxer,
        n = await a.readSection(i, !0);
      (0, s.assert)(n);
      let o = ea(n, !0);
      (0, s.assert)(o), r = new ed(this, new ec(this.elementaryStream, o));
      let l = e.sequenceNumber;
      for (;;) {
        let e = await r.readNext();
        if (!e) return null;
        if (e.packet.sequenceNumber > l) {
          let i = this.createEncodedPacket(e.packet, e.duration, t);
          return this.packetBuffers.set(i, r), this.packetSectionStarts.set(i, e.packet.sectionStartPos), i;
        }
      }
    }
    async getNextKeyPacket(e, t) {
      let r = e;
      for (;;) {
        if (!(r = await this.getNextPacket(r, t))) return null;
        if ("key" === r.type) return r;
      }
    }
    getPacket(e, t) {
      return this.doPacketLookup(e, !1, t);
    }
    getKeyPacket(e, t) {
      return this.doPacketLookup(e, !0, t);
    }
    async doPacketLookup(e, t, r) {
      let i,
        a = (0, s.roundIfAlmostInteger)(9e4 * e),
        n = this.elementaryStream.demuxer,
        {
          reader: o,
          seekChunkSize: l
        } = n,
        c = this.elementaryStream.pid,
        d = async (e, t, r) => {
          let i = e;
          for (; i < t;) {
            let e = await n.readPacketHeader(i);
            if (!e) break;
            if (e.pid === c && 1 === e.payloadUnitStartIndicator) {
              let e = await n.readSection(i, r);
              if (!e) return null;
              let t = ei(e, !1);
              if (t && null !== t.pts) return {
                pesPacketHeader: t,
                section: e
              };
            }
            i += n.packetStride;
          }
          return null;
        },
        u = this.elementaryStream.firstSection;
      (0, s.assert)(u);
      let h = ei(u, !0);
      if ((0, s.assert)(h), a < h.pts) return null;
      let f = this.elementaryStream.referencePesPackets,
        m = (0, s.binarySearchLessOrEqual)(f, a, e => e.pts),
        p = -1 !== m ? f[m] : null;
      if (p && a - p.pts < 45e3) i = p.sectionStartPos;else {
        let e = 0;
        if (null !== o.fileSize) {
          let t = Math.ceil(o.fileSize / l);
          if (t > 1) {
            let r = 0,
              i = t - 1;
            for (e = 0; r <= i;) {
              let t = Math.floor((r + i) / 2),
                o = (0, s.floorToMultiple)(t * l, n.packetStride) + h.sectionStartPos,
                c = o + l,
                u = await d(o, c, !1);
              if (!u) {
                i = t - 1;
                continue;
              }
              u.pesPacketHeader.pts <= a ? (e = t, r = t + 1) : i = t - 1;
            }
          }
        }
        i = (0, s.floorToMultiple)(e * l, n.packetStride) + h.sectionStartPos;
      }
      let g = await d(i, o.fileSize ?? 1 / 0, !1),
        b = g?.pesPacketHeader ?? null;
      b || (b = h);
      let k = this.getReorderSize(),
        y = async (e, t) => {
          let i = await n.readSection(e, !0);
          (0, s.assert)(i);
          let o = ea(i, !0);
          (0, s.assert)(o);
          let l = new ed(this, new ec(this.elementaryStream, o));
          for (; !(((0, s.last)(l.presentationOrderPackets)?.pts ?? -1 / 0) >= a) && (await l.readNextPacket()););
          let c = (0, s.findLastIndex)(l.presentationOrderPackets, t);
          if (-1 === c) return null;
          let d = l.presentationOrderPackets[c],
            u = 0 === c ? 0 : d.pts - l.presentationOrderPackets[c - 1].pts;
          for (; l.decodeOrderPackets[0] !== d;) l.decodeOrderPackets.shift();
          l.lastDuration = u;
          let h = await l.readNext();
          (0, s.assert)(h);
          let f = this.createEncodedPacket(h.packet, h.duration, r);
          return this.packetBuffers.set(f, l), this.packetSectionStarts.set(f, h.packet.sectionStartPos), f;
        };
      if (!t || this.allPacketsAreKeyPackets()) {
        e: for (;;) {
          let e = b.sectionStartPos + n.packetStride;
          for (;;) {
            let t = await n.readPacketHeader(e);
            if (!t) break e;
            if (t.pid === c && 1 === t.payloadUnitStartIndicator) {
              let t = await n.readSection(e, !1);
              if (t) {
                let e = ei(t, !1);
                if (e && null !== e.pts) {
                  if (e.pts > a) break e;
                  b = e, el(this.elementaryStream, b);
                  break;
                }
              }
            }
            e += n.packetStride;
          }
        }
        e: for (let e = 0; e < k + 1; e++) {
          let e = b.sectionStartPos - n.packetStride;
          for (; e >= n.packetOffset;) {
            let t = await n.readPacketHeader(e);
            if (!t) break e;
            if (t.pid === c && 1 === t.payloadUnitStartIndicator) {
              let t = await n.readSection(e, !1);
              if (t) {
                let e = ei(t, !1);
                if (e && null !== e.pts) {
                  b = e;
                  break;
                }
              }
            }
            e -= n.packetStride;
          }
        }
        return y(b.sectionStartPos, e => e.pts <= a);
      }
      {
        let e = i,
          t = null,
          r = !this.elementaryStream.canBeTrustedWithKeyPackets;
        for (;;) {
          let i,
            f = null,
            m = e <= h.sectionStartPos,
            p = null;
          if (m) i = h, p = u;else {
            let t = await d(e, o.fileSize ?? 1 / 0, r);
            i = t?.pesPacketHeader ?? null, p = t?.section ?? null;
          }
          let g = !1,
            b = 0;
          e: for (; i && (null === t || !(i.sectionStartPos >= t));) {
            if (i.pts <= a) {
              let e;
              if (this.elementaryStream.canBeTrustedWithKeyPackets) e = 1 === i.randomAccessIndicator;else {
                (0, s.assert)(p);
                let t = ea(p, !0);
                (0, s.assert)(t);
                let r = new ec(this.elementaryStream, t);
                await r.markNextPacket(), e = r.suppliedPacket?.randomAccessIndicator === 1;
              }
              e && (f = i);
            }
            if (i.pts > a && (g = !0), g && ++b > k) break;
            let e = i.sectionStartPos + n.packetStride;
            for (;;) {
              let t = await n.readPacketHeader(e);
              if (!t) break e;
              if (t.pid === c && 1 === t.payloadUnitStartIndicator) {
                let t = await n.readSection(e, r);
                if (t) {
                  let e = ei(t, !1);
                  if (e && null !== e.pts) {
                    i = e, p = t, el(this.elementaryStream, i);
                    break;
                  }
                }
              }
              e += n.packetStride;
            }
          }
          if (f) {
            let e = f;
            if (0 === b) e: for (let t = 0; t < k; t++) {
              let t = e.sectionStartPos - n.packetStride;
              for (; t >= n.packetOffset;) {
                let i = await n.readPacketHeader(t);
                if (!i) break e;
                if (i.pid === c && 1 === i.payloadUnitStartIndicator) {
                  let i = await n.readSection(t, r);
                  if (i) {
                    let t = ei(i, !1);
                    if (t && null !== t.pts) {
                      e = t;
                      break;
                    }
                  }
                }
                t -= n.packetStride;
              }
            }
            let t = await y(e.sectionStartPos, e => e.pts <= a && 1 === e.randomAccessIndicator);
            return (0, s.assert)(t), t;
          }
          if (m) return null;
          t = e, e = Math.max((0, s.floorToMultiple)(e - h.sectionStartPos - l, n.packetStride) + h.sectionStartPos, h.sectionStartPos);
        }
      }
    }
  }
  class en extends es {
    getType() {
      return "video";
    }
    getCodec() {
      return this.elementaryStream.info.codec;
    }
    getCodedWidth() {
      return this.elementaryStream.info.width;
    }
    getCodedHeight() {
      return this.elementaryStream.info.height;
    }
    getSquarePixelWidth() {
      return this.elementaryStream.info.squarePixelWidth;
    }
    getSquarePixelHeight() {
      return this.elementaryStream.info.squarePixelHeight;
    }
    getRotation() {
      return 0;
    }
    async getColorSpace() {
      return this.elementaryStream.info.colorSpace;
    }
    async canBeTransparent() {
      return !1;
    }
    async getDecoderConfig() {
      return (0, s.assert)(this.elementaryStream.info.decoderConfig), this.elementaryStream.info.decoderConfig;
    }
    allPacketsAreKeyPackets() {
      return !1;
    }
    getReorderSize() {
      return this.elementaryStream.info.reorderSize;
    }
  }
  class eo extends es {
    getType() {
      return "audio";
    }
    getCodec() {
      return this.elementaryStream.info.codec;
    }
    getNumberOfChannels() {
      return this.elementaryStream.info.numberOfChannels;
    }
    getSampleRate() {
      return this.elementaryStream.info.sampleRate;
    }
    async getDecoderConfig() {
      return (0, s.assert)(this.elementaryStream.info.decoderConfig), this.elementaryStream.info.decoderConfig;
    }
    allPacketsAreKeyPackets() {
      return !0;
    }
    getReorderSize() {
      return 0;
    }
  }
  let el = (e, t) => {
    let r = e.referencePesPackets,
      i = (0, s.binarySearchLessOrEqual)(r, t.sectionStartPos, e => e.sectionStartPos);
    if (i >= 0) {
      let a = r[i];
      if (t.pts <= a.pts) return !1;
      let s = e.demuxer.minReferencePointByteDistance;
      if (t.sectionStartPos - a.sectionStartPos < s) return !1;
      if (i < r.length - 1) {
        let e = r[i + 1];
        if (e.pts < t.pts || e.sectionStartPos - t.sectionStartPos < s) return !1;
      }
    }
    return r.splice(i + 1, 0, t), !0;
  };
  class ec {
    constructor(e, t) {
      this.currentPos = 0, this.pesPackets = [], this.currentPesPacketIndex = 0, this.currentPesPacketPos = 0, this.endPos = 0, this.lastSuppliedPesPacket = null, this.nextPts = null, this.suppliedPacket = null, this.elementaryStream = e, this.pid = e.pid, this.demuxer = e.demuxer, this.startingPesPacket = t;
    }
    ensureBuffered(e) {
      let t = this.endPos - this.currentPos;
      return t >= e ? e : this.bufferData(e - t).then(() => Math.min(this.endPos - this.currentPos, e));
    }
    getCurrentPesPacket() {
      let e = this.pesPackets[this.currentPesPacketIndex];
      return (0, s.assert)(e), e;
    }
    async bufferData(e) {
      let t = this.endPos + e;
      for (; this.endPos < t;) {
        let e;
        if (0 === this.pesPackets.length) e = this.startingPesPacket;else {
          let t = (0, s.last)(this.pesPackets).sectionEndPos;
          for ((0, s.assert)(null !== t);;) {
            let r = await this.demuxer.readPacketHeader(t);
            if (!r) return;
            if (r.pid === this.pid) {
              let r = await this.demuxer.readSection(t, !0);
              if (!r) return;
              let i = ea(r, !1);
              if (i) {
                e = i;
                break;
              }
            }
            t += this.demuxer.packetStride;
          }
        }
        this.pesPackets.push(e), this.endPos += e.data.byteLength;
      }
    }
    readBytes(e) {
      let t = this.getCurrentPesPacket(),
        r = this.currentPos - this.currentPesPacketPos,
        i = r + e;
      if (this.currentPos += e, i <= t.data.byteLength) return t.data.subarray(r, i);
      let a = new Uint8Array(e);
      a.set(t.data.subarray(r));
      let s = t.data.byteLength - r;
      for (;;) {
        this.advanceCurrentPacket();
        let t = this.getCurrentPesPacket(),
          r = e - s;
        if (r <= t.data.byteLength) {
          a.set(t.data.subarray(0, r), s);
          break;
        }
        a.set(t.data, s), s += t.data.byteLength;
      }
      return a;
    }
    readU8() {
      let e = this.getCurrentPesPacket(),
        t = this.currentPos - this.currentPesPacketPos;
      return (this.currentPos++, t < e.data.byteLength) ? e.data[t] : (this.advanceCurrentPacket(), (e = this.getCurrentPesPacket()).data[0]);
    }
    seekTo(e) {
      if (e !== this.currentPos) {
        if (e < this.currentPos) for (; e < this.currentPesPacketPos;) {
          this.currentPesPacketIndex--;
          let e = this.getCurrentPesPacket();
          this.currentPesPacketPos -= e.data.byteLength;
        } else for (;;) {
          let t = this.getCurrentPesPacket();
          if (e < this.currentPesPacketPos + t.data.byteLength) break;
          this.currentPesPacketPos += t.data.byteLength, this.currentPesPacketIndex++;
        }
        this.currentPos = e;
      }
    }
    skip(e) {
      this.seekTo(this.currentPos + e);
    }
    advanceCurrentPacket() {
      this.currentPesPacketPos += this.getCurrentPesPacket().data.byteLength, this.currentPesPacketIndex++;
    }
    async markNextPacket() {
      (0, s.assert)(!this.suppliedPacket);
      let e = this.elementaryStream;
      if ("video" === e.info.type) {
        let t = e.info.codec;
        if ("avc" !== t && "hevc" !== t) throw Error("Unhandled.");
        let r = "avc" === t ? 1 : 2,
          i = null,
          a = !1,
          n = 0;
        for (;;) {
          let e = this.ensureBuffered(1024);
          if (e instanceof Promise && (e = await e), 0 === e) break;
          let o = this.currentPos,
            l = this.readBytes(e),
            c = l.byteLength,
            d = 0;
          for (; d < c;) {
            let e,
              u,
              h,
              f = l.indexOf(0, d);
            if (-1 === f || f >= c) break;
            let p = o + (d = f);
            if (d + 3 >= c) {
              this.seekTo(p);
              break;
            }
            let g = l[d + 1],
              b = l[d + 2],
              k = l[d + 3],
              y = 0;
            if (0 === g && 0 === b && 1 === k ? y = 4 : 0 === g && 1 === b && (y = 3), 0 === y) {
              d++;
              continue;
            }
            i ??= p;
            let A = d + y,
              T = A + r;
            if (T + ("avc" === t ? 6 : 1) > c) {
              this.seekTo(p);
              break;
            }
            let S = l[A];
            if ("avc" === t) u = (e = (0, m.extractNalUnitTypeForAvc)(S)) === m.AvcNalUnitType.NON_IDR_SLICE || e === m.AvcNalUnitType.SLICE_DPA || e === m.AvcNalUnitType.IDR, h = e === m.AvcNalUnitType.SEI || e === m.AvcNalUnitType.SPS || e === m.AvcNalUnitType.PPS || e === m.AvcNalUnitType.AUD;else {
              if (e = (0, m.extractNalUnitTypeForHevc)(S), ((1 & S) << 5 | l[A + 1] >> 3) > 0) {
                d += y;
                continue;
              }
              u = e <= m.HevcNalUnitType.RASL_R || e >= m.HevcNalUnitType.BLA_W_LP && e <= 21, h = e >= m.HevcNalUnitType.VPS_NUT && e <= 37 || e === m.HevcNalUnitType.PREFIX_SEI_NUT || e >= 41 && e <= 44 || e >= 48 && e <= 55;
            }
            let w = !1;
            if (u) {
              let e;
              if ("avc" === t) {
                let t = l.subarray(T, T + 6),
                  r = (0, s.readExpGolomb)(new R.Bitstream(t));
                e = !a || r <= n, n = r;
              } else e = l[T] >> 7 == 1;
              e && (a ? w = !0 : a = !0);
            } else h && a && (w = !0);
            if (w) {
              let e = p - i;
              return this.seekTo(i), this.supplyPacket(e, 0);
            }
            d += y;
          }
          if (e < 1024) break;
        }
        if (null !== i && this.endPos > i) {
          let e = this.endPos - i;
          return this.seekTo(i), this.supplyPacket(e, 0);
        }
      } else {
        let t = e.info.codec;
        for (;;) {
          let r = this.ensureBuffered(128);
          r instanceof Promise && (r = await r);
          let i = this.currentPos;
          for (; this.currentPos - i < r;) {
            let r = this.readU8();
            if ("aac" === t) {
              if (255 !== r) continue;
              this.skip(-1);
              let t = this.currentPos,
                i = this.ensureBuffered(M);
              if (i instanceof Promise && (i = await i), i < M) return;
              let a = this.readBytes(M),
                s = F(c.FileSlice.tempFromBytes(a));
              if (s) {
                this.seekTo(t);
                let r = this.ensureBuffered(s.frameLength);
                return r instanceof Promise && (r = await r), this.supplyPacket(r, Math.round(9e4 * N / e.info.sampleRate));
              }
              this.seekTo(t + 1);
            } else if ("mp3" === t) {
              if (255 !== r) continue;
              this.skip(-1);
              let t = this.currentPos,
                i = this.ensureBuffered(o.MP3_FRAME_HEADER_SIZE);
              if (i instanceof Promise && (i = await i), i < o.MP3_FRAME_HEADER_SIZE) return;
              let a = this.readBytes(o.MP3_FRAME_HEADER_SIZE),
                n = (0, s.toDataView)(a).getUint32(0),
                l = (0, o.readMp3FrameHeader)(n, null);
              if (l.header) {
                this.seekTo(t);
                let r = this.ensureBuffered(l.header.totalSize);
                r instanceof Promise && (r = await r);
                let i = 9e4 * l.header.audioSamplesInFrame / e.info.sampleRate;
                return this.supplyPacket(r, Math.round(i));
              }
              this.seekTo(t + 1);
            } else if ("ac3" === t) {
              if (11 !== r) continue;
              this.skip(-1);
              let t = this.currentPos,
                i = this.ensureBuffered(5);
              if (i instanceof Promise && (i = await i), i < 5) return;
              let a = this.readBytes(5);
              if (11 !== a[0] || 119 !== a[1]) {
                this.seekTo(t + 1);
                continue;
              }
              let n = a[4] >> 6,
                o = 63 & a[4];
              if (3 === n || o > 37) {
                this.seekTo(t + 1);
                continue;
              }
              let l = m.AC3_FRAME_SIZES[3 * o + n];
              (0, s.assert)(void 0 !== l), this.seekTo(t), (i = this.ensureBuffered(l)) instanceof Promise && (i = await i);
              let c = Math.round(9e4 * m.AC3_SAMPLES_PER_FRAME / e.info.sampleRate);
              return this.supplyPacket(i, c);
            } else if ("eac3" === t) {
              if (11 !== r) continue;
              this.skip(-1);
              let t = this.currentPos,
                i = this.ensureBuffered(5);
              if (i instanceof Promise && (i = await i), i < 5) return;
              let a = this.readBytes(5);
              if (11 !== a[0] || 119 !== a[1]) {
                this.seekTo(t + 1);
                continue;
              }
              let s = (((7 & a[2]) << 8 | a[3]) + 1) * 2,
                n = 3 == a[4] >> 6 ? 3 : a[4] >> 4 & 3,
                o = m.EAC3_NUMBLKS_TABLE[n];
              this.seekTo(t), (i = this.ensureBuffered(s)) instanceof Promise && (i = await i);
              let l = Math.round(256 * o * 9e4 / e.info.sampleRate);
              return this.supplyPacket(i, l);
            } else throw Error("Unhandled.");
          }
          if (r < 128) break;
        }
      }
    }
    supplyPacket(e, t) {
      let r,
        i = this.getCurrentPesPacket();
      if (this.lastSuppliedPesPacket === i) (0, s.assert)(null !== this.nextPts), r = this.nextPts;else {
        if (null === i.pts) throw Error(ee);
        r = i.pts, el(this.elementaryStream, i);
      }
      this.lastSuppliedPesPacket = i, this.nextPts = r + t;
      let a = i.sectionStartPos,
        n = a + (this.currentPos - this.currentPesPacketPos),
        o = this.readBytes(e),
        l = i.randomAccessIndicator;
      0 === l && !this.elementaryStream.canBeTrustedWithKeyPackets && ("audio" === this.elementaryStream.info.type ? l = 1 : this.elementaryStream.info.decoderConfig && (l = Number("key" === (0, m.determineVideoPacketType)(this.elementaryStream.info.codec, this.elementaryStream.info.decoderConfig, o)))), this.suppliedPacket = {
        pts: r,
        data: o,
        sequenceNumber: n,
        sectionStartPos: a,
        randomAccessIndicator: l
      }, this.pesPackets.splice(0, this.currentPesPacketIndex), this.currentPesPacketIndex = 0;
    }
  }
  class ed {
    constructor(e, t) {
      this.decodeOrderPackets = [], this.reorderBuffer = [], this.presentationOrderPackets = [], this.reachedEnd = !1, this.lastDuration = 0, this.backing = e, this.context = t, this.reorderSize = e.getReorderSize(), (0, s.assert)(this.reorderSize >= 0);
    }
    async readNext() {
      let e;
      if (0 === this.decodeOrderPackets.length && !(await this.readNextPacket())) return null;
      await this.ensureCurrentPacketHasNext();
      let t = this.decodeOrderPackets[0],
        r = this.presentationOrderPackets.indexOf(t);
      for ((0, s.assert)(-1 !== r), r === this.presentationOrderPackets.length - 1 ? e = this.lastDuration : (e = this.presentationOrderPackets[r + 1].pts - t.pts, this.lastDuration = e), this.decodeOrderPackets.shift(); this.presentationOrderPackets.length > 0;) {
        let e = this.presentationOrderPackets[0];
        if (this.decodeOrderPackets.includes(e)) break;
        this.presentationOrderPackets.shift();
      }
      return {
        packet: t,
        duration: e
      };
    }
    async readNextPacket() {
      let e;
      return !this.reachedEnd && ((this.context.suppliedPacket || (await this.context.markNextPacket()), e = this.context.suppliedPacket, this.context.suppliedPacket = null, e) ? (this.decodeOrderPackets.push(e), this.processPacketThroughReorderBuffer(e), !0) : (this.reachedEnd = !0, this.flushReorderBuffer(), !1));
    }
    async ensureCurrentPacketHasNext() {
      let e = this.decodeOrderPackets[0];
      for ((0, s.assert)(e);;) {
        let t = this.presentationOrderPackets.indexOf(e);
        if (-1 !== t && t <= this.presentationOrderPackets.length - 2 || !(await this.readNextPacket())) break;
      }
    }
    processPacketThroughReorderBuffer(e) {
      if (this.reorderBuffer.push(e), this.reorderBuffer.length > this.reorderSize) {
        let e = 0;
        for (let t = 1; t < this.reorderBuffer.length; t++) this.reorderBuffer[t].pts < this.reorderBuffer[e].pts && (e = t);
        let t = this.reorderBuffer[e];
        this.presentationOrderPackets.push(t), this.reorderBuffer.splice(e, 1);
      }
    }
    flushReorderBuffer() {
      this.reorderBuffer.sort((e, t) => e.pts - t.pts), this.presentationOrderPackets.push(...this.reorderBuffer), this.reorderBuffer.length = 0;
    }
  }
  e.s(["AttributeList", 0, class {
    constructor(e) {
      this._attributes = {};
      let t = "",
        r = "",
        i = !1,
        a = !1;
      for (let s = 0; s < e.length; s++) {
        const n = e[s];
        '"' === n ? a = !a : "=" !== n || i || a ? "," !== n || a ? i ? r += n : t += n : (t && (this._attributes[t.trim().toLowerCase()] = r), t = "", r = "", i = !1) : i = !0;
      }
      t && (this._attributes[t.trim().toLowerCase()] = r);
    }
    get(e) {
      return this._attributes[e.toLowerCase()] ?? null;
    }
    getAsNumber(e) {
      let t = this.get(e);
      if (null === t) return null;
      let r = Number(t);
      return Number.isFinite(r) ? r : null;
    }
    merge(e) {
      Object.assign(this._attributes, e._attributes);
    }
  }, "HLS_MIME_TYPE", 0, "application/vnd.apple.mpegurl", "TAG_BYTERANGE", 0, "#EXT-X-BYTERANGE:", "TAG_DISCONTINUITY", 0, "#EXT-X-DISCONTINUITY", "TAG_ENDLIST", 0, "#EXT-X-ENDLIST", "TAG_EXTINF", 0, "#EXTINF:", "TAG_I_FRAMES_ONLY", 0, "#EXT-X-I-FRAMES-ONLY", "TAG_I_FRAME_STREAM_INF", 0, "#EXT-X-I-FRAME-STREAM-INF:", "TAG_KEY", 0, "#EXT-X-KEY:", "TAG_MAP", 0, "#EXT-X-MAP:", "TAG_MEDIA", 0, "#EXT-X-MEDIA:", "TAG_MEDIA_SEQUENCE", 0, "#EXT-X-MEDIA-SEQUENCE:", "TAG_PLAYLIST_TYPE", 0, "#EXT-X-PLAYLIST-TYPE:", "TAG_PROGRAM_DATE_TIME", 0, "#EXT-X-PROGRAM-DATE-TIME:", "TAG_STREAM_INF", 0, "#EXT-X-STREAM-INF:", "TAG_TARGETDURATION", 0, "#EXT-X-TARGETDURATION:", "canIgnoreLine", 0, e => 0 === e.length || e.startsWith("#") && !e.startsWith("#EXT")], 9984);
  class eu {
    constructor(e, t, r) {
      this.packetInfos = new WeakMap(), this.hydrationPromise = null, this.firstInputTrack = null, this.firstSegment = null, this.segmentedInput = e, this.decl = t, this.number = r;
    }
    hydrate() {
      return this.hydrationPromise ??= (async () => {
        if (this.segmentedInput.firstSegment ??= await this.segmentedInput.getFirstSegment({}), !this.segmentedInput.firstSegment) throw Error("Missing first segment, can't retrieve track.");
        let e = this.segmentedInput.firstSegment,
          t = null;
        for (; e;) {
          let r = this.segmentedInput.getInputForSegment(e);
          if (t = (await r.getTracks()).find(e => e.type === this.decl.type && e.number === this.number) ?? null) break;
          e = await this.segmentedInput.getNextSegment(e, {});
        }
        if (!t) throw Error("No matching track found in underlying media data.");
        this.firstInputTrack = t, this.firstSegment = e;
      })();
    }
    getId() {
      return this.decl.id;
    }
    getType() {
      return this.decl.type;
    }
    getNumber() {
      return this.number;
    }
    delegate(e) {
      return this.firstInputTrack ? e() : this.hydrate().then(e);
    }
    async getDecoderConfig() {
      return this.delegate(() => this.firstInputTrack._backing.getDecoderConfig());
    }
    getHasOnlyKeyPackets() {
      return this.delegate(() => this.firstInputTrack._backing.getHasOnlyKeyPackets?.() ?? null);
    }
    getPairingMask() {
      return 1n;
    }
    getCodec() {
      return this.delegate(() => this.firstInputTrack._backing.getCodec());
    }
    getInternalCodecId() {
      return this.delegate(() => this.firstInputTrack._backing.getInternalCodecId());
    }
    getDisposition() {
      return this.delegate(() => this.firstInputTrack._backing.getDisposition());
    }
    getLanguageCode() {
      return this.delegate(() => this.firstInputTrack._backing.getLanguageCode());
    }
    getName() {
      return this.delegate(() => this.firstInputTrack._backing.getName());
    }
    getTimeResolution() {
      return this.delegate(() => this.firstInputTrack._backing.getTimeResolution());
    }
    async isRelativeToUnixEpoch() {
      return await this.hydrate(), (0, s.assert)(this.segmentedInput.firstSegment), this.segmentedInput.firstSegment.unixEpochTimestamp === this.segmentedInput.firstSegment.timestamp;
    }
    getUnixTimeForTimestamp(e) {
      return this.segmentedInput.getUnixTimeForTimestamp(e);
    }
    getBitrate() {
      return this.delegate(() => this.firstInputTrack._backing.getBitrate());
    }
    getAverageBitrate() {
      return this.delegate(() => this.firstInputTrack._backing.getAverageBitrate());
    }
    getDurationFromMetadata(e) {
      return this.segmentedInput.getDurationFromMetadata(e);
    }
    getLiveRefreshInterval() {
      return this.segmentedInput.getLiveRefreshInterval();
    }
    async createAdjustedPacket(e, t, r) {
      (0, s.assert)(e.sequenceNumber >= 0), (0, s.assert)(this.segmentedInput.firstSegment);
      let i = await this.segmentedInput.getMediaOffset(t, r.input),
        a = t.timestamp - this.segmentedInput.firstSegment.timestamp,
        n = e.clone({
          timestamp: (0, s.roundToDivisor)(e.timestamp + i, await r.getTimeResolution()),
          sequenceNumber: Math.floor(1e8 * a) + e.sequenceNumber
        });
      return this.packetInfos.set(n, {
        segment: t,
        track: r,
        sourcePacket: e
      }), n;
    }
    async getFirstPacket(e) {
      await this.hydrate(), (0, s.assert)(this.firstInputTrack), (0, s.assert)(this.firstSegment);
      let t = this.firstInputTrack,
        r = this.firstSegment;
      for (;;) {
        if (t) {
          let i = await t._backing.getFirstPacket(e);
          if (i) return this.createAdjustedPacket(i, r, t);
        }
        if (!(r = await this.segmentedInput.getNextSegment(r, {
          skipLiveWait: e.skipLiveWait
        }))) break;
        let i = this.segmentedInput.getInputForSegment(r);
        t = (await i.getTracks()).find(e => e.type === this.firstInputTrack.type && e.number === this.firstInputTrack.number) ?? null;
      }
      return null;
    }
    getNextPacket(e, t) {
      return this._getNextInternal(e, t, !1);
    }
    getNextKeyPacket(e, t) {
      return this._getNextInternal(e, t, !0);
    }
    async _getNextInternal(e, t, r) {
      let i = this.packetInfos.get(e);
      if (!i) throw Error("Packet was not created from this track.");
      let a = r ? await i.track._backing.getNextKeyPacket(i.sourcePacket, t) : await i.track._backing.getNextPacket(i.sourcePacket, t);
      if (a) return this.createAdjustedPacket(a, i.segment, i.track);
      let s = i.segment;
      for (;;) {
        let e = await this.segmentedInput.getNextSegment(s, {
          skipLiveWait: t.skipLiveWait
        });
        if (!e) return null;
        let r = this.segmentedInput.getInputForSegment(e),
          a = (await r.getTracks()).find(e => e.type === i.track.type && e.number === i.track.number);
        if (!a) {
          s = e;
          continue;
        }
        let n = await a._backing.getFirstPacket(t);
        if (!n) return null;
        return this.createAdjustedPacket(n, e, a);
      }
    }
    getPacket(e, t) {
      return this._getPacketInternal(e, t, !1);
    }
    getKeyPacket(e, t) {
      return this._getPacketInternal(e, t, !0);
    }
    async _getPacketInternal(e, t, r) {
      let i = await this.segmentedInput.getSegmentAt(e, {
        skipLiveWait: t.skipLiveWait
      });
      if (!i) return null;
      for (await this.hydrate(); i;) {
        let a = this.segmentedInput.getInputForSegment(i),
          s = (await a.getTracks()).find(e => e.type === this.firstInputTrack.type && e.number === this.firstInputTrack.number);
        if (!s) {
          i = await this.segmentedInput.getPreviousSegment(i, {
            skipLiveWait: t.skipLiveWait
          });
          continue;
        }
        let n = e - (await this.segmentedInput.getMediaOffset(i, a)),
          o = r ? await s._backing.getKeyPacket(n, t) : await s._backing.getPacket(n, t);
        if (!o) {
          i = await this.segmentedInput.getPreviousSegment(i, {
            skipLiveWait: t.skipLiveWait
          });
          continue;
        }
        return this.createAdjustedPacket(o, i, s);
      }
      return null;
    }
  }
  class eh extends eu {
    getType() {
      return "video";
    }
    getCodec() {
      return this.delegate(() => this.firstInputTrack._backing.getCodec());
    }
    getCodedWidth() {
      return this.delegate(() => this.firstInputTrack._backing.getCodedWidth());
    }
    getCodedHeight() {
      return this.delegate(() => this.firstInputTrack._backing.getCodedHeight());
    }
    getSquarePixelWidth() {
      return this.delegate(() => this.firstInputTrack._backing.getSquarePixelWidth());
    }
    getSquarePixelHeight() {
      return this.delegate(() => this.firstInputTrack._backing.getSquarePixelHeight());
    }
    getRotation() {
      return this.delegate(() => this.firstInputTrack._backing.getRotation());
    }
    async getColorSpace() {
      return this.delegate(() => this.firstInputTrack._backing.getColorSpace());
    }
    async canBeTransparent() {
      return this.delegate(() => this.firstInputTrack._backing.canBeTransparent());
    }
    async getDecoderConfig() {
      return this.delegate(() => this.firstInputTrack._backing.getDecoderConfig());
    }
  }
  class ef extends eu {
    getType() {
      return "audio";
    }
    getCodec() {
      return this.delegate(() => this.firstInputTrack._backing.getCodec());
    }
    getNumberOfChannels() {
      return this.delegate(() => this.firstInputTrack._backing.getNumberOfChannels());
    }
    getSampleRate() {
      return this.delegate(() => this.firstInputTrack._backing.getSampleRate());
    }
    async getDecoderConfig() {
      return this.delegate(() => this.firstInputTrack._backing.getDecoderConfig());
    }
  }
  e.s(["SegmentedInput", 0, class {
    constructor(e, t, r) {
      this.nextInputCacheAge = 0, this.inputCache = [], this.trackBackingsPromise = null, this.firstSegment = null, this.firstSegmentFirstTimestamps = new WeakMap(), this.firstTimestampCache = new WeakMap(), this.input = e, this.path = t, this.trackDeclarations = r;
    }
    async getDurationFromMetadata(e) {
      let t = await this.getSegmentAt(1 / 0, {
        skipLiveWait: e.skipLiveWait
      });
      return t ? t.timestamp + t.duration : null;
    }
    async getUnixTimeForTimestamp(e) {
      let t = await this.getSegmentAt(e, {});
      if (!(t ??= await this.getFirstSegment({})) || null === t.unixEpochTimestamp) return null;
      let r = e - t.timestamp;
      return t.unixEpochTimestamp + r;
    }
    async getTrackBackings() {
      return this.trackBackingsPromise ??= (async () => {
        let e = [];
        if (this.trackDeclarations) {
          for (let t of this.trackDeclarations) if ("video" === t.type) {
            let r = (0, s.arrayCount)(e, e => "video" === e.getType()) + 1;
            e.push(new eh(this, t, r));
          } else if ("audio" === t.type) {
            let r = (0, s.arrayCount)(e, e => "audio" === e.getType()) + 1;
            e.push(new ef(this, t, r));
          }
        } else {
          if (this.firstSegment = await this.getFirstSegment({}), !this.firstSegment) return [];
          let t = this.getInputForSegment(this.firstSegment);
          for (let r of await t.getTracks()) if ("video" === r.type) {
            let t = (0, s.arrayCount)(e, e => "video" === e.getType()) + 1;
            e.push(new eh(this, {
              id: e.length + 1,
              type: "video"
            }, t));
          } else if ("audio" === r.type) {
            let t = (0, s.arrayCount)(e, e => "audio" === e.getType()) + 1;
            e.push(new ef(this, {
              id: e.length + 1,
              type: "audio"
            }, t));
          }
        }
        return e;
      })();
    }
    async getFirstTimestampForInput(e) {
      let t = this.firstTimestampCache.get(e);
      if (void 0 !== t) return t;
      let r = await e.getFirstTimestamp();
      return this.firstTimestampCache.set(e, r), r;
    }
    async getMediaOffset(e, t) {
      let r,
        i = e.firstSegment ?? e;
      if (this.firstSegmentFirstTimestamps.has(i)) r = this.firstSegmentFirstTimestamps.get(i);else {
        let e = this.getInputForSegment(i);
        r = await this.getFirstTimestampForInput(e), this.firstSegmentFirstTimestamps.set(i, r);
      }
      if (i === e) return i.timestamp - r;
      let a = await this.getFirstTimestampForInput(t),
        s = e.timestamp - i.timestamp;
      return Math.abs(a - r - s) <= Math.min(.25, s) ? i.timestamp - r : e.timestamp - a;
    }
    dispose() {
      for (let e of this.inputCache) e.input.dispose();
      this.inputCache.length = 0;
    }
  }], 21275);
}
