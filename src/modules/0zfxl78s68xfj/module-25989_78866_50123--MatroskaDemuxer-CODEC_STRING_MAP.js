// Recovered factory; IDs 25989, 78866, 50123, 71826, 82465, 9420. Original names not inferred.
// Bundle: out/_next/static/chunks/0zfxl78s68xfj.js
e => {
  "use strict";

  e.s(["MatroskaDemuxer", () => eM], 9420), e.s(["CODEC_STRING_MAP", () => ex, "EBMLFloat32", () => ei, "EBMLFloat64", () => ea, "EBMLId", () => s, "EBMLSignedInt", () => es, "EBMLUnicodeString", () => en, "EBMLWriter", () => em, "LEVEL_0_AND_1_EBML_IDS", () => ec, "LEVEL_1_EBML_IDS", () => el, "MAX_HEADER_SIZE", () => eg, "MIN_HEADER_SIZE", () => ep, "assertDefinedSize", () => eB, "readAsciiString", () => eI, "readElementHeader", () => ew, "readElementId", () => eT, "readElementSize", () => eS, "readFloat", () => eP, "readUnicodeString", () => eE, "readUnsignedBigInt", () => eA, "readUnsignedInt", () => ey, "readVarInt", () => ek, "readVarIntSize", () => eb, "resync", () => eC, "searchForNextElementId", () => ev], 71826), e.s(["IsobmffDemuxer", () => V], 25989), e.s(["MAX_BOX_HEADER_SIZE", () => y, "MIN_BOX_HEADER_SIZE", () => k, "readBoxHeader", () => A, "readDataBox", () => E, "readFixed_16_16", () => T, "readFixed_2_30", () => S, "readIsomVariableInteger", () => w, "readMetadataStringShort", () => I], 78866), e.s(["AES_128_BLOCK_SIZE", () => C, "Aes128CbcContext", () => O, "createAes128CbcDecryptStream", () => N], 50123);
  var t,
    r,
    i,
    a,
    s,
    n,
    o,
    l,
    c = e.i(13660),
    d = e.i(64572),
    u = e.i(83789),
    h = e.i(83561),
    f = e.i(60514),
    m = e.i(8563),
    p = e.i(15620),
    g = e.i(34547),
    b = e.i(78421);
  let k = 8,
    y = 16,
    A = e => {
      let t = (0, b.readU32Be)(e),
        r = (0, b.readAscii)(e, 4),
        i = 8;
      1 === t && (t = (0, b.readU64Be)(e), i = 16);
      let a = t - i;
      return a < 0 ? null : {
        name: r,
        totalSize: t,
        headerSize: i,
        contentSize: a
      };
    },
    T = e => (0, b.readI32Be)(e) / 65536,
    S = e => (0, b.readI32Be)(e) / 0x40000000,
    w = e => {
      let t = 0;
      for (let r = 0; r < 4; r++) {
        t <<= 7;
        let r = (0, b.readU8)(e);
        if (t |= 127 & r, (128 & r) == 0) break;
      }
      return t;
    },
    I = e => {
      let t = (0, b.readU16Be)(e);
      return e.skip(2), t = Math.min(t, e.remainingLength), f.textDecoder.decode((0, b.readBytes)(e, t));
    },
    E = e => {
      let t = A(e);
      if (!t || "data" !== t.name || e.remainingLength < 8) return null;
      let r = (0, b.readU32Be)(e);
      e.skip(4);
      let i = (0, b.readBytes)(e, t.contentSize - 8);
      switch (r) {
        case 1:
          return f.textDecoder.decode(i);
        case 2:
          return new TextDecoder("utf-16be").decode(i);
        case 13:
          return new g.RichImageData(i, "image/jpeg");
        case 14:
          return new g.RichImageData(i, "image/png");
        case 27:
          return new g.RichImageData(i, "image/bmp");
        default:
          return i;
      }
    };
  var P = e.i(29457),
    v = e.i(14685);
  let C = 16,
    x = new Uint32Array(256),
    B = new Uint32Array(256),
    _ = new Uint32Array(256),
    R = new Uint32Array(256),
    D = new Uint32Array(256),
    M = new Uint32Array(256),
    F = new Uint32Array(10),
    U = !1;
  class O {
    constructor() {
      this.roundkey = new Uint32Array(44), this.iv = new Uint32Array(C / Uint32Array.BYTES_PER_ELEMENT), this.in = new Uint8Array(C), this.out = new Uint8Array(C), this.inView = new DataView(this.in.buffer), this.outView = new DataView(this.out.buffer);
    }
    init({
      key: e,
      iv: t
    }) {
      (0, f.assert)(16 === e.byteLength), (0, f.assert)(16 === t.byteLength), U || (() => {
        let e = new Uint8Array(256),
          t = new Uint8Array(256),
          r = new Uint8Array(256);
        for (let e = 0, i = 1; e < 256; e++) r[e] = i, t[i] = e, i = i ^ i << 1 ^ (128 & i ? 283 : 0);
        let i = (e, i) => e && i ? r[(t[e] + t[i]) % 255] : 0;
        e[0] = 99;
        for (let i = 1; i < 256; i++) {
          let a = r[255 - t[i]],
            s = a ^ a << 1 ^ a << 2 ^ a << 3 ^ a << 4;
          s = s >>> 8 ^ 255 & s ^ 99, e[i] = s;
        }
        for (let t = 0; t < 256; t++) {
          let r = e[t],
            a = e.indexOf(t);
          x[t] = r << 24 | r << 16 | r << 8 | r, M[t] = a << 24 | a << 16 | a << 8 | a;
          let s = i(a, 14) << 24 | i(a, 9) << 16 | i(a, 13) << 8 | i(a, 11);
          B[t] = s, _[t] = s >>> 8 | s << 24, R[t] = s >>> 16 | s << 16, D[t] = s >>> 24 | s << 8;
        }
        let a = 1;
        for (let e = 0; e < 10; e++) F[e] = a << 24, a = a << 1 ^ (128 & a ? 283 : 0);
        U = !0;
      })();
      let r = new DataView(e.buffer, e.byteOffset, e.byteLength),
        i = new DataView(t.buffer, t.byteOffset, t.byteLength);
      this.roundkey[0] = r.getUint32(0, !1), this.roundkey[1] = r.getUint32(4, !1), this.roundkey[2] = r.getUint32(8, !1), this.roundkey[3] = r.getUint32(12, !1), this.iv[0] = i.getUint32(0, !1), this.iv[1] = i.getUint32(4, !1), this.iv[2] = i.getUint32(8, !1), this.iv[3] = i.getUint32(12, !1);
      for (let e = 4; e < 44; e += 4) {
        let t = this.roundkey[e - 1];
        this.roundkey[e] = this.roundkey[e - 4] ^ 0xff000000 & x[t >>> 16 & 255] ^ 0xff0000 & x[t >>> 8 & 255] ^ 65280 & x[t >>> 0 & 255] ^ 255 & x[t >>> 24 & 255] ^ F[e / 4 - 1], this.roundkey[e + 1] = this.roundkey[e - 3] ^ this.roundkey[e], this.roundkey[e + 2] = this.roundkey[e - 2] ^ this.roundkey[e + 1], this.roundkey[e + 3] = this.roundkey[e - 1] ^ this.roundkey[e + 2];
      }
      for (let e = 0, t = 40; e < t; e += 4, t -= 4) for (let r = 0; r < 4; r++) {
        let i = this.roundkey[e + r];
        this.roundkey[e + r] = this.roundkey[t + r], this.roundkey[t + r] = i;
      }
      for (let e = 4; e < 40; e += 4) for (let t = 0; t < 4; t++) {
        let r = this.roundkey[e + t];
        this.roundkey[e + t] = B[255 & x[r >>> 24 & 255]] ^ _[255 & x[r >>> 16 & 255]] ^ R[255 & x[r >>> 8 & 255]] ^ D[255 & x[r >>> 0 & 255]];
      }
    }
    decrypt() {
      let e,
        t,
        r,
        i,
        a = this.inView.getUint32(0, !1) ^ this.roundkey[0],
        s = this.inView.getUint32(4, !1) ^ this.roundkey[1],
        n = this.inView.getUint32(8, !1) ^ this.roundkey[2],
        o = this.inView.getUint32(12, !1) ^ this.roundkey[3],
        l = this.inView.getUint32(0, !1),
        c = this.inView.getUint32(4, !1),
        d = this.inView.getUint32(8, !1),
        u = this.inView.getUint32(12, !1);
      for (let l = 1; l < 10; l++) {
        let c = 4 * l;
        e = B[a >>> 24] ^ _[o >>> 16 & 255] ^ R[n >>> 8 & 255] ^ D[255 & s] ^ this.roundkey[c], t = B[s >>> 24] ^ _[a >>> 16 & 255] ^ R[o >>> 8 & 255] ^ D[255 & n] ^ this.roundkey[c + 1], r = B[n >>> 24] ^ _[s >>> 16 & 255] ^ R[a >>> 8 & 255] ^ D[255 & o] ^ this.roundkey[c + 2], i = B[o >>> 24] ^ _[n >>> 16 & 255] ^ R[s >>> 8 & 255] ^ D[255 & a] ^ this.roundkey[c + 3], a = e, s = t, n = r, o = i;
      }
      let h = 0xff000000 & M[a >>> 24 & 255] ^ 0xff0000 & M[o >>> 16 & 255] ^ 65280 & M[n >>> 8 & 255] ^ 255 & M[s >>> 0 & 255] ^ this.roundkey[40],
        f = 0xff000000 & M[s >>> 24 & 255] ^ 0xff0000 & M[a >>> 16 & 255] ^ 65280 & M[o >>> 8 & 255] ^ 255 & M[n >>> 0 & 255] ^ this.roundkey[41],
        m = 0xff000000 & M[n >>> 24 & 255] ^ 0xff0000 & M[s >>> 16 & 255] ^ 65280 & M[a >>> 8 & 255] ^ 255 & M[o >>> 0 & 255] ^ this.roundkey[42],
        p = 0xff000000 & M[o >>> 24 & 255] ^ 0xff0000 & M[n >>> 16 & 255] ^ 65280 & M[s >>> 8 & 255] ^ 255 & M[a >>> 0 & 255] ^ this.roundkey[43];
      this.outView.setUint32(0, h ^ this.iv[0], !1), this.outView.setUint32(4, f ^ this.iv[1], !1), this.outView.setUint32(8, m ^ this.iv[2], !1), this.outView.setUint32(12, p ^ this.iv[3], !1), this.iv[0] = l, this.iv[1] = c, this.iv[2] = d, this.iv[3] = u;
    }
  }
  let N = (e, t, r) => {
    let i = !1,
      a = 0,
      s = new O();
    return new ReadableStream({
      pull: async n => {
        i || (s.init(await t()), i = !0);
        let o = e.requestSliceRange(a, 0, 65552);
        if (o instanceof Promise && (o = await o), !o || 0 === o.length) throw Error("Invalid ciphertext.");
        let l = o.length;
        if (l % 16 != 0) throw Error("Invalid ciphertext.");
        let c = 65552 === l ? l - 16 : l,
          d = (0, b.readBytes)(o, c),
          u = new Uint8Array(c);
        for (let e = 0; e < c; e += 16) s.in.set(d.subarray(e, e + 16)), s.decrypt(), u.set(s.out, e);
        if (c < l) n.enqueue(u), a += c;else {
          let e = u[c - 1];
          if (0 === e || e > 16) throw Error("Invalid PKCS#7 padding. Incorrect key or corrupted data.");
          let t = u.subarray(0, c - e);
          n.enqueue(t), n.close(), r();
        }
      },
      cancel: () => {
        r();
      }
    });
  };
  var L = e.i(11731);
  class V extends h.Demuxer {
    constructor(e) {
      super(e), this.moovSlice = null, this.currentTrack = null, this.tracks = [], this.metadataPromise = null, this.movieTimescale = -1, this.movieDurationInTimescale = -1, this.isQuickTime = !1, this.metadataTags = {}, this.currentMetadataKeys = null, this.isFragmented = !1, this.fragmentTrackDefaults = [], this.psshBoxes = [], this.currentFragment = null, this.lastReadFragment = null, this.decryptionKeyCache = new Map(), this.reader = e._reader;
    }
    async getTrackBackings() {
      return await this.readMetadata(), this.tracks.map(e => e.trackBacking);
    }
    async getMimeType() {
      await this.readMetadata();
      let e = await this.getTrackBackings(),
        t = await Promise.all(e.map(e => e.getDecoderConfig().then(e => e?.codec ?? null)));
      return (0, p.buildIsobmffMimeType)({
        isQuickTime: this.isQuickTime,
        hasVideo: this.tracks.some(e => e.info?.type === "video"),
        hasAudio: this.tracks.some(e => e.info?.type === "audio"),
        codecStrings: t.filter(Boolean)
      });
    }
    async getMetadataTags() {
      return await this.readMetadata(), this.metadataTags;
    }
    readMetadata() {
      return this.metadataPromise ??= (async () => {
        let e = 0,
          t = !1,
          r = !1;
        for (;;) {
          let i = this.reader.requestSliceRange(e, k, y);
          if (i instanceof Promise && (i = await i), !i) break;
          let a = e,
            s = A(i);
          if (!s) break;
          if ("ftyp" === s.name || "styp" === s.name) {
            let e = (0, b.readAscii)(i, 4);
            this.isQuickTime = "qt  " === e;
          } else if ("moov" === s.name) {
            let e = this.reader.requestSlice(i.filePos, s.contentSize);
            if (e instanceof Promise && (e = await e), !e) break;
            for (let t of (this.moovSlice = e, this.readContiguousBoxes(this.moovSlice), this.tracks)) {
              let e = t.editListPreviousSegmentDurations / this.movieTimescale;
              t.editListOffset -= Math.round(e * t.timescale);
            }
            t = this.isFragmented && null !== this.reader.fileSize && this.reader.fileSize > a + s.totalSize, r = !0;
            break;
          } else if ("moof" === s.name) {
            if (!this.input._initInput) throw Error('"moof" box encountered with no "moov" box present; this file is likely a Segment as described in ISO/IEC 14496-12 Section 8.16. A separate init file that contains a "moov" box is required to read this file, please provide it using InputOptions.initInput.');
            await this.copyMetadataFromInitInput(this.input._initInput), t = !1, r = !0;
            break;
          }
          e = a + s.totalSize;
        }
        if (!r && this.input._initInput && (await this.copyMetadataFromInitInput(this.input._initInput)), t) {
          (0, f.assert)(null !== this.reader.fileSize);
          let e = this.reader.requestSlice(this.reader.fileSize - 4, 4);
          e instanceof Promise && (e = await e), (0, f.assert)(e);
          let t = (0, b.readU32Be)(e),
            r = this.reader.fileSize - t;
          if (r >= 0 && r <= this.reader.fileSize - y) {
            let e = this.reader.requestSliceRange(r, k, y);
            if (e instanceof Promise && (e = await e), e) {
              let t = A(e);
              if (t && "mfra" === t.name) {
                let r = this.reader.requestSlice(e.filePos, t.contentSize);
                r instanceof Promise && (r = await r), r && this.readContiguousBoxes(r);
              }
            }
          }
        }
      })();
    }
    async copyMetadataFromInitInput(e) {
      let t = await e._getDemuxer();
      if (t.constructor !== V) throw Error("Init input must match the input's format.");
      for (let e of (await t.readMetadata(), this.movieTimescale = t.movieTimescale, this.movieDurationInTimescale = t.movieDurationInTimescale, this.metadataTags = t.metadataTags, this.isFragmented = !0, this.fragmentTrackDefaults = t.fragmentTrackDefaults, this.psshBoxes = t.psshBoxes, t.tracks)) {
        let t = {
          id: e.id,
          demuxer: this,
          trackBacking: null,
          disposition: e.disposition,
          timescale: e.timescale,
          durationInMediaTimescale: e.durationInMediaTimescale,
          durationInMovieTimescale: e.durationInMovieTimescale,
          rotation: e.rotation,
          internalCodecId: e.internalCodecId,
          name: e.name,
          languageCode: e.languageCode,
          sampleTableByteOffset: null,
          sampleTable: null,
          fragmentLookupTable: [],
          currentFragmentState: null,
          fragmentPositionCache: [],
          editListPreviousSegmentDurations: e.editListPreviousSegmentDurations,
          editListOffset: e.editListOffset,
          encryptionInfo: e.encryptionInfo,
          encryptionAuxInfo: null,
          frmaCodecString: null,
          info: e.info
        };
        e.trackBacking && ((0, f.assert)(t.info), "video" === t.info.type && -1 !== t.info.width ? (t.trackBacking = new q(t), this.tracks.push(t)) : "audio" === t.info.type && -1 !== t.info.numberOfChannels && (t.trackBacking = new H(t), this.tracks.push(t)));
      }
    }
    getSampleTableForTrack(e) {
      if (e.sampleTable) return e.sampleTable;
      let t = {
        sampleTimingEntries: [],
        sampleCompositionTimeOffsets: [],
        sampleSizes: [],
        keySampleIndices: null,
        chunkOffsets: [],
        sampleToChunk: [],
        presentationTimestamps: null,
        presentationTimestampIndexMap: null
      };
      if (e.sampleTable = t, null === e.sampleTableByteOffset) return t;
      (0, f.assert)(this.moovSlice);
      let r = this.moovSlice.slice(e.sampleTableByteOffset);
      if (this.currentTrack = e, this.traverseBox(r), this.currentTrack = null, e.info?.type === "audio" && e.info.codec && d.PCM_AUDIO_CODECS.includes(e.info.codec) && 0 === t.sampleCompositionTimeOffsets.length) {
        (0, f.assert)(e.info?.type === "audio");
        let r = (0, d.parsePcmCodec)(e.info.codec),
          i = [],
          a = [];
        for (let s = 0; s < t.sampleToChunk.length; s++) {
          let n = t.sampleToChunk[s],
            o = t.sampleToChunk[s + 1],
            l = (o ? o.startChunkIndex : t.chunkOffsets.length) - n.startChunkIndex;
          for (let s = 0; s < l; s++) {
            let o = n.startSampleIndex + s * n.samplesPerChunk,
              l = o + n.samplesPerChunk,
              c = (0, f.binarySearchLessOrEqual)(t.sampleTimingEntries, o, e => e.startIndex),
              d = t.sampleTimingEntries[c],
              u = (0, f.binarySearchLessOrEqual)(t.sampleTimingEntries, l, e => e.startIndex),
              h = t.sampleTimingEntries[u],
              m = d.startDecodeTimestamp + (o - d.startIndex) * d.delta,
              p = h.startDecodeTimestamp + (l - h.startIndex) * h.delta - m,
              g = (0, f.last)(i);
            g && g.delta === p ? g.count++ : i.push({
              startIndex: n.startChunkIndex + s,
              startDecodeTimestamp: m,
              count: 1,
              delta: p
            });
            let b = n.samplesPerChunk * r.sampleSize * e.info.numberOfChannels;
            a.push(b);
          }
          n.startSampleIndex = n.startChunkIndex, n.samplesPerChunk = 1;
        }
        t.sampleTimingEntries = i, t.sampleSizes = a;
      }
      if (t.sampleCompositionTimeOffsets.length > 0) {
        for (let e of (t.presentationTimestamps = [], t.sampleTimingEntries)) for (let r = 0; r < e.count; r++) t.presentationTimestamps.push({
          presentationTimestamp: e.startDecodeTimestamp + r * e.delta,
          sampleIndex: e.startIndex + r
        });
        for (let e of t.sampleCompositionTimeOffsets) for (let r = 0; r < e.count; r++) {
          let i = e.startIndex + r,
            a = t.presentationTimestamps[i];
          a && (a.presentationTimestamp += e.offset);
        }
        t.presentationTimestamps.sort((e, t) => e.presentationTimestamp - t.presentationTimestamp), t.presentationTimestampIndexMap = Array(t.presentationTimestamps.length).fill(-1);
        for (let e = 0; e < t.presentationTimestamps.length; e++) t.presentationTimestampIndexMap[t.presentationTimestamps[e].sampleIndex] = e;
      }
      return t;
    }
    async readFragment(e) {
      if (this.lastReadFragment?.moofOffset === e) return this.lastReadFragment;
      let t = this.reader.requestSliceRange(e, k, y);
      t instanceof Promise && (t = await t), (0, f.assert)(t);
      let r = A(t);
      (0, f.assert)(r?.name === "moof");
      let i = this.reader.requestSlice(e, r.totalSize);
      i instanceof Promise && (i = await i), (0, f.assert)(i), this.traverseBox(i);
      let a = this.lastReadFragment;
      for (let [, t] of ((0, f.assert)(a && a.moofOffset === e), a.trackData)) {
        let e = t.track,
          {
            fragmentPositionCache: r
          } = e;
        if (!t.startTimestampIsFinal) {
          let i = e.fragmentLookupTable.find(e => e.moofOffset === a.moofOffset);
          if (i) X(t, i.timestamp);else {
            let e = (0, f.binarySearchLessOrEqual)(r, a.moofOffset - 1, e => e.moofOffset);
            -1 !== e && X(t, r[e].endTimestamp);
          }
          t.startTimestampIsFinal = !0;
        }
        let i = (0, f.binarySearchLessOrEqual)(r, t.startTimestamp, e => e.startTimestamp);
        if ((-1 === i || r[i].moofOffset !== a.moofOffset) && r.splice(i + 1, 0, {
          moofOffset: a.moofOffset,
          startTimestamp: t.startTimestamp,
          endTimestamp: t.endTimestamp
        }), t.encryptionAuxInfo && e.encryptionInfo) {
          let r = await Y(this.reader, e.encryptionInfo, t.encryptionAuxInfo);
          for (let e = 0; e < Math.min(t.samples.length, r.length); e++) {
            let i = r[e];
            t.samples[e].encryption = i;
          }
        }
      }
      return a;
    }
    readContiguousBoxes(e) {
      let t = e.filePos;
      for (; e.filePos - t <= e.length - k && this.traverseBox(e););
    }
    *iterateContiguousBoxes(e) {
      let t = e.filePos;
      for (; e.filePos - t <= e.length - k;) {
        let t = e.filePos,
          r = A(e);
        if (!r) break;
        yield {
          boxInfo: r,
          slice: e
        }, e.filePos = t + r.totalSize;
      }
    }
    traverseBox(e) {
      let t = e.filePos,
        r = A(e);
      if (!r) return !1;
      let i = e.filePos,
        a = t + r.totalSize;
      switch (r.name) {
        case "mdia":
        case "minf":
        case "dinf":
        case "mfra":
        case "edts":
        case "sinf":
        case "schi":
        case "wave":
          this.readContiguousBoxes(e.slice(i, r.contentSize));
          break;
        case "mvhd":
          {
            let t = (0, b.readU8)(e);
            e.skip(3), 1 === t ? (e.skip(16), this.movieTimescale = (0, b.readU32Be)(e), this.movieDurationInTimescale = (0, b.readU64Be)(e)) : (e.skip(8), this.movieTimescale = (0, b.readU32Be)(e), this.movieDurationInTimescale = (0, b.readU32Be)(e));
          }
          break;
        case "trak":
          {
            let t = {
              id: -1,
              demuxer: this,
              trackBacking: null,
              disposition: {
                ...g.DEFAULT_TRACK_DISPOSITION,
                primary: !1
              },
              info: null,
              timescale: -1,
              durationInMovieTimescale: -1,
              durationInMediaTimescale: -1,
              rotation: 0,
              internalCodecId: null,
              name: null,
              languageCode: f.UNDETERMINED_LANGUAGE,
              sampleTableByteOffset: -1,
              sampleTable: null,
              fragmentLookupTable: [],
              currentFragmentState: null,
              fragmentPositionCache: [],
              editListPreviousSegmentDurations: 0,
              editListOffset: 0,
              encryptionInfo: null,
              encryptionAuxInfo: null,
              frmaCodecString: null
            };
            this.currentTrack = t, this.readContiguousBoxes(e.slice(i, r.contentSize)), -1 !== t.id && -1 !== t.timescale && null !== t.info && ("video" === t.info.type && -1 !== t.info.width ? (t.trackBacking = new q(t), this.tracks.push(t)) : "audio" === t.info.type && -1 !== t.info.numberOfChannels && (t.trackBacking = new H(t), this.tracks.push(t))), this.currentTrack = null;
          }
          break;
        case "tkhd":
          {
            let t = this.currentTrack;
            if (!t) break;
            let r = (0, b.readU8)(e),
              i = (0, b.readU24Be)(e);
            if (t.disposition.default = !!(1 & i), 0 === r) e.skip(8), t.id = (0, b.readU32Be)(e), e.skip(4), t.durationInMovieTimescale = (0, b.readU32Be)(e);else if (1 === r) e.skip(16), t.id = (0, b.readU32Be)(e), e.skip(4), t.durationInMovieTimescale = (0, b.readU64Be)(e);else throw Error(`Incorrect track header version ${r}.`);
            e.skip(16);
            let a = [T(e), T(e), S(e), T(e), T(e), S(e), T(e), T(e), S(e)],
              s = (0, f.normalizeRotation)((0, f.roundToMultiple)($(a), 90));
            (0, f.assert)(0 === s || 90 === s || 180 === s || 270 === s), t.rotation = s;
          }
          break;
        case "elst":
          {
            let t = this.currentTrack;
            if (!t) break;
            let r = (0, b.readU8)(e);
            e.skip(3);
            let i = !1,
              a = 0,
              s = (0, b.readU32Be)(e);
            for (let n = 0; n < s; n++) {
              let s = 1 === r ? (0, b.readU64Be)(e) : (0, b.readU32Be)(e),
                n = 1 === r ? (0, b.readI64Be)(e) : (0, b.readI32Be)(e),
                o = T(e);
              if (0 !== s) {
                if (i) {
                  L.Logging._warn("Unsupported edit list: multiple edits are not currently supported. Only using first edit.");
                  break;
                }
                if (-1 === n) {
                  a += s;
                  continue;
                }
                if (1 !== o) {
                  L.Logging._warn("Unsupported edit list entry: media rate must be 1.");
                  break;
                }
                t.editListPreviousSegmentDurations = a, t.editListOffset = n, i = !0;
              }
            }
          }
          break;
        case "mdhd":
          {
            let t = this.currentTrack;
            if (!t) break;
            let r = (0, b.readU8)(e);
            e.skip(3), 0 === r ? (e.skip(8), t.timescale = (0, b.readU32Be)(e), t.durationInMediaTimescale = (0, b.readU32Be)(e)) : 1 === r && (e.skip(16), t.timescale = (0, b.readU32Be)(e), t.durationInMediaTimescale = (0, b.readU64Be)(e));
            let i = (0, b.readU16Be)(e);
            if (i > 0) {
              t.languageCode = "";
              for (let e = 0; e < 3; e++) t.languageCode = String.fromCharCode(96 + (31 & i)) + t.languageCode, i >>= 5;
              (0, f.isIso639Dash2LanguageCode)(t.languageCode) || (t.languageCode = f.UNDETERMINED_LANGUAGE);
            }
          }
          break;
        case "hdlr":
          {
            let t = this.currentTrack;
            if (!t) break;
            e.skip(8);
            let r = (0, b.readAscii)(e, 4);
            "vide" === r ? t.info = {
              type: "video",
              width: -1,
              height: -1,
              squarePixelWidth: -1,
              squarePixelHeight: -1,
              codec: null,
              codecDescription: null,
              colorSpace: null,
              avcType: null,
              avcCodecInfo: null,
              hevcCodecInfo: null,
              vp9CodecInfo: null,
              av1CodecInfo: null,
              proresFormat: null
            } : "soun" === r && (t.info = {
              type: "audio",
              numberOfChannels: -1,
              sampleRate: -1,
              codec: null,
              codecDescription: null,
              aacCodecInfo: null,
              pcmLittleEndian: !1,
              pcmSampleSize: null
            });
          }
          break;
        case "stbl":
          {
            let a = this.currentTrack;
            if (!a) break;
            a.sampleTableByteOffset = t, this.readContiguousBoxes(e.slice(i, r.contentSize));
          }
          break;
        case "stsd":
          {
            let t = this.currentTrack;
            if (!t || null === t.info || t.sampleTable) break;
            let r = (0, b.readU8)(e);
            e.skip(3);
            let i = (0, b.readU32Be)(e);
            for (let a = 0; a < i; a++) {
              let i = e.filePos,
                a = A(e);
              if (!a) break;
              t.internalCodecId = a.name;
              let s = a.name.toLowerCase();
              if ("video" === t.info.type) {
                e.skip(24), t.info.width = (0, b.readU16Be)(e), t.info.height = (0, b.readU16Be)(e), t.info.squarePixelWidth = t.info.width, t.info.squarePixelHeight = t.info.height, e.skip(50), t.frmaCodecString = null, this.readContiguousBoxes(e.slice(e.filePos, i + a.totalSize - e.filePos));
                let r = "encv" === s ? t.frmaCodecString : s;
                t.frmaCodecString = null, "avc1" === r || "avc3" === r ? (t.info.codec = "avc", t.info.avcType = "avc1" === r ? 1 : 3) : "hvc1" === r || "hev1" === r ? t.info.codec = "hevc" : "vp08" === r ? t.info.codec = "vp8" : "vp09" === r ? t.info.codec = "vp9" : "av01" === r ? t.info.codec = "av1" : d.PRORES_FOURCCS.includes(s) ? (t.info.codec = "prores", t.info.proresFormat = s) : null === r ? L.Logging._warn("Unknown encrypted video codec due to missing frma box.") : L.Logging._warn(`Unsupported video codec (sample entry type '${a.name}').`);
              } else {
                e.skip(8);
                let n = (0, b.readU16Be)(e);
                e.skip(6);
                let o = (0, b.readU16Be)(e),
                  l = (0, b.readU16Be)(e);
                e.skip(4);
                let c = (0, b.readU32Be)(e) / 65536,
                  u = null;
                0 === r && n > 0 && (1 === n ? (e.skip(4), l = 8 * (0, b.readU32Be)(e), e.skip(8)) : 2 === n && (e.skip(4), c = (0, b.readF64Be)(e), o = (0, b.readU32Be)(e), e.skip(4), l = (0, b.readU32Be)(e), u = (0, b.readU32Be)(e), e.skip(8))), t.info.numberOfChannels = o, t.info.sampleRate = c, t.frmaCodecString = null, this.readContiguousBoxes(e.slice(e.filePos, i + a.totalSize - e.filePos));
                let h = "enca" === s ? t.frmaCodecString : s;
                if (t.frmaCodecString = null, "mp4a" === h) ;else if ("opus" === h) t.info.codec = "opus", t.info.sampleRate = d.OPUS_SAMPLE_RATE;else if ("flac" === h) t.info.codec = "flac";else if ("ulaw" === h) t.info.codec = "ulaw";else if ("alaw" === h) t.info.codec = "alaw";else if ("ac-3" === h) t.info.codec = "ac3";else if ("ec-3" === h) t.info.codec = "eac3";else if ("twos" === h) 8 === l ? t.info.codec = "pcm-s8" : 16 === l ? t.info.codec = t.info.pcmLittleEndian ? "pcm-s16" : "pcm-s16be" : (L.Logging._warn(`Unsupported sample size ${l} for codec 'twos'.`), t.info.codec = null);else if ("sowt" === h) 8 === l ? t.info.codec = "pcm-s8" : 16 === l ? t.info.codec = "pcm-s16" : (L.Logging._warn(`Unsupported sample size ${l} for codec 'sowt'.`), t.info.codec = null);else if ("raw " === h) t.info.codec = "pcm-u8";else if ("in24" === h) t.info.codec = t.info.pcmLittleEndian ? "pcm-s24" : "pcm-s24be";else if ("in32" === h) t.info.codec = t.info.pcmLittleEndian ? "pcm-s32" : "pcm-s32be";else if ("fl32" === h) t.info.codec = t.info.pcmLittleEndian ? "pcm-f32" : "pcm-f32be";else if ("fl64" === h) t.info.codec = t.info.pcmLittleEndian ? "pcm-f64" : "pcm-f64be";else if ("ipcm" === h) {
                  let e = t.info.pcmSampleSize;
                  t.info.pcmLittleEndian ? 16 === e ? t.info.codec = "pcm-s16" : 24 === e ? t.info.codec = "pcm-s24" : 32 === e ? t.info.codec = "pcm-s32" : (L.Logging._warn(`Invalid ipcm sample size ${e}.`), t.info.codec = null) : 16 === e ? t.info.codec = "pcm-s16be" : 24 === e ? t.info.codec = "pcm-s24be" : 32 === e ? t.info.codec = "pcm-s32be" : (L.Logging._warn(`Invalid ipcm sample size ${e}.`), t.info.codec = null);
                } else if ("fpcm" === h) {
                  let e = t.info.pcmSampleSize;
                  t.info.pcmLittleEndian ? 32 === e ? t.info.codec = "pcm-f32" : 64 === e ? t.info.codec = "pcm-f64" : (L.Logging._warn(`Invalid fpcm sample size ${e}.`), t.info.codec = null) : 32 === e ? t.info.codec = "pcm-f32be" : 64 === e ? t.info.codec = "pcm-f64be" : (L.Logging._warn(`Invalid fpcm sample size ${e}.`), t.info.codec = null);
                } else if ("lpcm" === h && null !== u) {
                  let e = l + 7 >> 3,
                    r = !!(1 & u),
                    i = !!(2 & u),
                    a = 4 & u ? -1 : 0;
                  l > 0 && l <= 64 && (r ? 32 === l && (t.info.codec = i ? "pcm-f32be" : "pcm-f32") : a & 1 << e - 1 ? 1 === e ? t.info.codec = "pcm-s8" : 2 === e ? t.info.codec = i ? "pcm-s16be" : "pcm-s16" : 3 === e ? t.info.codec = i ? "pcm-s24be" : "pcm-s24" : 4 === e && (t.info.codec = i ? "pcm-s32be" : "pcm-s32") : 1 === e && (t.info.codec = "pcm-u8")), null === t.info.codec && L.Logging._warn("Unsupported PCM format.");
                } else null === h ? L.Logging._warn("Unknown encrypted audio codec due to missing frma box.") : L.Logging._warn(`Unsupported audio codec (sample entry type '${a.name}').`);
              }
              e.filePos = i + a.totalSize;
            }
          }
          break;
        case "frma":
          {
            let t = this.currentTrack;
            if (!t) break;
            t.frmaCodecString = (0, b.readAscii)(e, 4).toLowerCase();
          }
          break;
        case "schm":
          {
            let t = this.currentTrack;
            if (!t) break;
            e.skip(4);
            let r = (0, b.readAscii)(e, 4);
            "cenc" === r || "cens" === r || "cbcs" === r ? t.encryptionInfo = {
              scheme: r,
              defaultKid: null,
              defaultIsProtected: null,
              defaultPerSampleIvSize: null,
              defaultConstantIv: null,
              defaultCryptByteBlock: null,
              defaultSkipByteBlock: null
            } : L.Logging._warn(`Unsupported encryption scheme '${r}'.`);
          }
          break;
        case "tenc":
          {
            let t = this.currentTrack;
            if (!t || !t.encryptionInfo) break;
            let r = (0, b.readU8)(e);
            e.skip(3), e.skip(1);
            let i = (0, b.readU8)(e);
            if (r > 0 ? (t.encryptionInfo.defaultCryptByteBlock = i >> 4, t.encryptionInfo.defaultSkipByteBlock = 15 & i) : (t.encryptionInfo.defaultCryptByteBlock = 0, t.encryptionInfo.defaultSkipByteBlock = 0), t.encryptionInfo.defaultIsProtected = 0 !== (0, b.readU8)(e), t.encryptionInfo.defaultPerSampleIvSize = (0, b.readU8)(e), t.encryptionInfo.defaultKid = (0, f.bytesToHexString)((0, b.readBytes)(e, 16)), t.encryptionInfo.defaultIsProtected && 0 === t.encryptionInfo.defaultPerSampleIvSize) {
              let r = (0, b.readU8)(e),
                i = new Uint8Array(16);
              i.set((0, b.readBytes)(e, r), 0), t.encryptionInfo.defaultConstantIv = i;
            }
          }
          break;
        case "avcC":
          {
            let t = this.currentTrack;
            if (!t) break;
            (0, f.assert)(t.info), t.info.codecDescription = (0, b.readBytes)(e, r.contentSize);
          }
          break;
        case "hvcC":
          {
            let t = this.currentTrack;
            if (!t) break;
            (0, f.assert)(t.info), t.info.codecDescription = (0, b.readBytes)(e, r.contentSize);
          }
          break;
        case "vpcC":
          {
            let t = this.currentTrack;
            if (!t) break;
            (0, f.assert)(t.info?.type === "video"), e.skip(4);
            let r = (0, b.readU8)(e),
              i = (0, b.readU8)(e),
              a = (0, b.readU8)(e),
              s = (0, b.readU8)(e),
              n = (0, b.readU8)(e),
              o = (0, b.readU8)(e);
            t.info.vp9CodecInfo = {
              profile: r,
              level: i,
              bitDepth: a >> 4,
              chromaSubsampling: a >> 1 & 7,
              videoFullRangeFlag: 1 & a,
              colourPrimaries: s,
              transferCharacteristics: n,
              matrixCoefficients: o
            };
          }
          break;
        case "av1C":
          {
            let t = this.currentTrack;
            if (!t) break;
            (0, f.assert)(t.info?.type === "video"), e.skip(1);
            let r = (0, b.readU8)(e),
              i = r >> 5,
              a = (0, b.readU8)(e),
              s = a >> 6 & 1;
            t.info.av1CodecInfo = {
              profile: i,
              level: 31 & r,
              tier: a >> 7,
              bitDepth: 2 === i && s ? a >> 5 & 1 ? 12 : 10 : s ? 10 : 8,
              monochrome: a >> 4 & 1,
              chromaSubsamplingX: a >> 3 & 1,
              chromaSubsamplingY: a >> 2 & 1,
              chromaSamplePosition: 3 & a
            };
          }
          break;
        case "colr":
          {
            let t,
              r = this.currentTrack;
            if (!r) break;
            (0, f.assert)(r.info?.type === "video");
            let i = (0, b.readAscii)(e, 4);
            if ("nclx" !== i && "nclc" !== i) break;
            let a = (0, b.readU16Be)(e),
              s = (0, b.readU16Be)(e),
              n = (0, b.readU16Be)(e);
            "nclx" === i && (t = !!(128 & (0, b.readU8)(e))), r.info.colorSpace = {
              primaries: f.COLOR_PRIMARIES_MAP_INVERSE[a],
              transfer: f.TRANSFER_CHARACTERISTICS_MAP_INVERSE[s],
              matrix: f.MATRIX_COEFFICIENTS_MAP_INVERSE[n],
              fullRange: t
            };
          }
          break;
        case "pasp":
          {
            let t = this.currentTrack;
            if (!t) break;
            (0, f.assert)(t.info?.type === "video");
            let r = (0, b.readU32Be)(e),
              i = (0, b.readU32Be)(e);
            r > 0 && i > 0 && (r > i ? t.info.squarePixelWidth = Math.round(t.info.width * r / i) : t.info.squarePixelHeight = Math.round(t.info.height * i / r));
          }
          break;
        case "esds":
          {
            let t = this.currentTrack;
            if (!t) break;
            (0, f.assert)(t.info?.type === "audio"), e.skip(4);
            let r = (0, b.readU8)(e);
            (0, f.assert)(3 === r), w(e), e.skip(2);
            let i = (0, b.readU8)(e);
            if ((128 & i) != 0 && e.skip(2), (64 & i) != 0) {
              let t = (0, b.readU8)(e);
              e.skip(t);
            }
            (32 & i) != 0 && e.skip(2);
            let a = (0, b.readU8)(e);
            (0, f.assert)(4 === a);
            let s = w(e),
              n = e.filePos,
              o = (0, b.readU8)(e);
            if (64 === o || 103 === o ? (t.info.codec = "aac", t.info.aacCodecInfo = {
              isMpeg2: 103 === o,
              objectType: null
            }) : 105 === o || 107 === o ? t.info.codec = "mp3" : 221 === o ? t.info.codec = "vorbis" : L.Logging._warn(`Unsupported audio codec (objectTypeIndication ${o}) - discarding track.`), e.skip(12), s > e.filePos - n) {
              let r = (0, b.readU8)(e);
              (0, f.assert)(5 === r);
              let i = w(e);
              if (t.info.codecDescription = (0, b.readBytes)(e, i), "aac" === t.info.codec) {
                let e = (0, c.parseAacAudioSpecificConfig)(t.info.codecDescription);
                null !== e.numberOfChannels && (t.info.numberOfChannels = e.numberOfChannels), null !== e.sampleRate && (t.info.sampleRate = e.sampleRate);
              }
            }
          }
          break;
        case "enda":
          {
            let t = this.currentTrack;
            if (!t) break;
            (0, f.assert)(t.info?.type === "audio"), t.info.pcmLittleEndian = !!(255 & (0, b.readU16Be)(e));
          }
          break;
        case "pcmC":
          {
            let t = this.currentTrack;
            if (!t) break;
            (0, f.assert)(t.info?.type === "audio"), e.skip(4);
            let r = (0, b.readU8)(e);
            t.info.pcmLittleEndian = !!(1 & r), t.info.pcmSampleSize = (0, b.readU8)(e);
          }
          break;
        case "dOps":
          {
            let t,
              r = this.currentTrack;
            if (!r) break;
            (0, f.assert)(r.info?.type === "audio"), e.skip(1);
            let i = (0, b.readU8)(e),
              a = (0, b.readU16Be)(e),
              s = (0, b.readU32Be)(e),
              n = (0, b.readI16Be)(e),
              o = (0, b.readU8)(e);
            t = 0 !== o ? (0, b.readBytes)(e, 2 + i) : new Uint8Array(0);
            let l = new Uint8Array(19 + t.byteLength),
              c = new DataView(l.buffer);
            c.setUint32(0, 0x4f707573, !1), c.setUint32(4, 0x48656164, !1), c.setUint8(8, 1), c.setUint8(9, i), c.setUint16(10, a, !0), c.setUint32(12, s, !0), c.setInt16(16, n, !0), c.setUint8(18, o), l.set(t, 19), r.info.codecDescription = l, r.info.numberOfChannels = i;
          }
          break;
        case "dfLa":
          {
            let t = this.currentTrack;
            if (!t) break;
            (0, f.assert)(t.info?.type === "audio"), e.skip(4);
            let r = e.filePos;
            for (; e.filePos < a;) {
              let r = (0, b.readU8)(e),
                i = (0, b.readU24Be)(e);
              if ((127 & r) === u.FlacBlockType.STREAMINFO) {
                e.skip(10);
                let r = (0, b.readU32Be)(e),
                  i = r >>> 12,
                  a = (r >> 9 & 7) + 1;
                t.info.sampleRate = i, t.info.numberOfChannels = a, e.skip(20);
              } else e.skip(i);
              if (128 & r) break;
            }
            let i = e.filePos;
            e.filePos = r;
            let s = (0, b.readBytes)(e, i - r),
              n = new Uint8Array(4 + s.byteLength);
            new DataView(n.buffer).setUint32(0, 0x664c6143, !1), n.set(s, 4), t.info.codecDescription = n;
          }
          break;
        case "dac3":
          {
            let t = this.currentTrack;
            if (!t) break;
            (0, f.assert)(t.info?.type === "audio");
            let r = (0, b.readBytes)(e, 3),
              i = new v.Bitstream(r),
              a = i.readBits(2);
            i.skipBits(8);
            let s = i.readBits(3),
              n = i.readBits(1);
            a < 3 && (t.info.sampleRate = P.AC3_SAMPLE_RATES[a]), t.info.numberOfChannels = u.AC3_ACMOD_CHANNEL_COUNTS[s] + n;
          }
          break;
        case "dec3":
          {
            let t = this.currentTrack;
            if (!t) break;
            (0, f.assert)(t.info?.type === "audio");
            let i = (0, b.readBytes)(e, r.contentSize),
              a = (0, u.parseEac3Config)(i);
            if (!a) {
              L.Logging._warn("Invalid dec3 box contents, ignoring.");
              break;
            }
            let s = (0, u.getEac3SampleRate)(a);
            null !== s && (t.info.sampleRate = s), t.info.numberOfChannels = (0, u.getEac3ChannelCount)(a);
          }
          break;
        case "stts":
          {
            let t = this.currentTrack;
            if (!t || !t.sampleTable) break;
            e.skip(4);
            let r = (0, b.readU32Be)(e),
              i = 0,
              a = 0;
            for (let s = 0; s < r; s++) {
              let r = (0, b.readU32Be)(e),
                s = (0, b.readU32Be)(e);
              t.sampleTable.sampleTimingEntries.push({
                startIndex: i,
                startDecodeTimestamp: a,
                count: r,
                delta: s
              }), i += r, a += r * s;
            }
          }
          break;
        case "ctts":
          {
            let t = this.currentTrack;
            if (!t || !t.sampleTable) break;
            e.skip(4);
            let r = (0, b.readU32Be)(e),
              i = 0;
            for (let a = 0; a < r; a++) {
              let r = (0, b.readU32Be)(e),
                a = (0, b.readI32Be)(e);
              t.sampleTable.sampleCompositionTimeOffsets.push({
                startIndex: i,
                count: r,
                offset: a
              }), i += r;
            }
          }
          break;
        case "stsz":
          {
            let t = this.currentTrack;
            if (!t || !t.sampleTable) break;
            e.skip(4);
            let r = (0, b.readU32Be)(e),
              i = (0, b.readU32Be)(e);
            if (0 === r) for (let r = 0; r < i; r++) {
              let r = (0, b.readU32Be)(e);
              t.sampleTable.sampleSizes.push(r);
            } else t.sampleTable.sampleSizes.push(r);
          }
          break;
        case "stz2":
          {
            let t = this.currentTrack;
            if (!t || !t.sampleTable) break;
            e.skip(4), e.skip(3);
            let r = (0, b.readU8)(e),
              i = (0, b.readU32Be)(e),
              a = (0, b.readBytes)(e, Math.ceil(i * r / 8)),
              s = new v.Bitstream(a);
            for (let e = 0; e < i; e++) {
              let e = s.readBits(r);
              t.sampleTable.sampleSizes.push(e);
            }
          }
          break;
        case "stss":
          {
            let t = this.currentTrack;
            if (!t || !t.sampleTable) break;
            e.skip(4), t.sampleTable.keySampleIndices = [];
            let r = (0, b.readU32Be)(e);
            for (let i = 0; i < r; i++) {
              let r = (0, b.readU32Be)(e) - 1;
              t.sampleTable.keySampleIndices.push(r);
            }
            0 !== t.sampleTable.keySampleIndices[0] && t.sampleTable.keySampleIndices.unshift(0);
          }
          break;
        case "stsc":
          {
            let t = this.currentTrack;
            if (!t || !t.sampleTable) break;
            e.skip(4);
            let r = (0, b.readU32Be)(e);
            for (let i = 0; i < r; i++) {
              let r = (0, b.readU32Be)(e) - 1,
                i = (0, b.readU32Be)(e),
                a = (0, b.readU32Be)(e);
              t.sampleTable.sampleToChunk.push({
                startSampleIndex: -1,
                startChunkIndex: r,
                samplesPerChunk: i,
                sampleDescriptionIndex: a
              });
            }
            let i = 0;
            for (let e = 0; e < t.sampleTable.sampleToChunk.length; e++) t.sampleTable.sampleToChunk[e].startSampleIndex = i, e < t.sampleTable.sampleToChunk.length - 1 && (i += (t.sampleTable.sampleToChunk[e + 1].startChunkIndex - t.sampleTable.sampleToChunk[e].startChunkIndex) * t.sampleTable.sampleToChunk[e].samplesPerChunk);
          }
          break;
        case "stco":
          {
            let t = this.currentTrack;
            if (!t || !t.sampleTable) break;
            e.skip(4);
            let r = (0, b.readU32Be)(e);
            for (let i = 0; i < r; i++) {
              let r = (0, b.readU32Be)(e);
              t.sampleTable.chunkOffsets.push(r);
            }
          }
          break;
        case "co64":
          {
            let t = this.currentTrack;
            if (!t || !t.sampleTable) break;
            e.skip(4);
            let r = (0, b.readU32Be)(e);
            for (let i = 0; i < r; i++) {
              let r = (0, b.readU64Be)(e);
              t.sampleTable.chunkOffsets.push(r);
            }
          }
          break;
        case "mvex":
          this.isFragmented = !0, this.readContiguousBoxes(e.slice(i, r.contentSize));
          break;
        case "mehd":
          {
            let t = (0, b.readU8)(e);
            e.skip(3);
            let r = 1 === t ? (0, b.readU64Be)(e) : (0, b.readU32Be)(e);
            this.movieDurationInTimescale = r;
          }
          break;
        case "trex":
          {
            e.skip(4);
            let t = (0, b.readU32Be)(e),
              r = (0, b.readU32Be)(e),
              i = (0, b.readU32Be)(e),
              a = (0, b.readU32Be)(e),
              s = (0, b.readU32Be)(e);
            this.fragmentTrackDefaults.push({
              trackId: t,
              defaultSampleDescriptionIndex: r,
              defaultSampleDuration: i,
              defaultSampleSize: a,
              defaultSampleFlags: s
            });
          }
          break;
        case "tfra":
          {
            let t = (0, b.readU8)(e);
            e.skip(3);
            let r = (0, b.readU32Be)(e),
              i = this.tracks.find(e => e.id === r);
            if (!i) break;
            let a = (0, b.readU32Be)(e),
              s = [b.readU8, b.readU16Be, b.readU24Be, b.readU32Be],
              n = s[(48 & a) >> 4],
              o = s[(12 & a) >> 2],
              l = s[3 & a],
              c = (0, b.readU32Be)(e);
            for (let r = 0; r < c; r++) {
              let r = 1 === t ? (0, b.readU64Be)(e) : (0, b.readU32Be)(e),
                a = 1 === t ? (0, b.readU64Be)(e) : (0, b.readU32Be)(e);
              n(e), o(e), l(e), i.fragmentLookupTable.push({
                timestamp: r,
                moofOffset: a
              });
            }
            i.fragmentLookupTable.sort((e, t) => e.timestamp - t.timestamp);
            for (let e = 0; e < i.fragmentLookupTable.length - 1; e++) {
              let t = i.fragmentLookupTable[e],
                r = i.fragmentLookupTable[e + 1];
              t.timestamp === r.timestamp && (i.fragmentLookupTable.splice(e + 1, 1), e--);
            }
          }
          break;
        case "moof":
          this.currentFragment = {
            moofOffset: t,
            moofSize: r.totalSize,
            implicitBaseDataOffset: t,
            trackData: new Map(),
            psshBoxes: []
          }, this.readContiguousBoxes(e.slice(i, r.contentSize)), this.lastReadFragment = this.currentFragment, this.currentFragment = null;
          break;
        case "traf":
          if ((0, f.assert)(this.currentFragment), this.readContiguousBoxes(e.slice(i, r.contentSize)), this.currentTrack) {
            let e = this.currentFragment.trackData.get(this.currentTrack.id);
            t: if (e) {
              if (0 === e.samples.length) {
                this.currentFragment.trackData.delete(this.currentTrack.id);
                break t;
              }
              e.presentationTimestamps = e.samples.map((e, t) => ({
                presentationTimestamp: e.presentationTimestamp,
                sampleIndex: t
              })).sort((e, t) => e.presentationTimestamp - t.presentationTimestamp);
              for (let t = 0; t < e.presentationTimestamps.length; t++) {
                let r = e.presentationTimestamps[t],
                  i = e.samples[r.sampleIndex];
                null === e.firstKeyFrameTimestamp && i.isKeyFrame && (e.firstKeyFrameTimestamp = i.presentationTimestamp), t < e.presentationTimestamps.length - 1 && (i.duration = e.presentationTimestamps[t + 1].presentationTimestamp - r.presentationTimestamp);
              }
              let t = e.samples[e.presentationTimestamps[0].sampleIndex],
                r = e.samples[(0, f.last)(e.presentationTimestamps).sampleIndex];
              e.startTimestamp = t.presentationTimestamp, e.endTimestamp = r.presentationTimestamp + r.duration;
              let {
                currentFragmentState: i
              } = this.currentTrack;
              (0, f.assert)(i), null !== i.startTimestamp && (X(e, i.startTimestamp), e.startTimestampIsFinal = !0), i.encryptionAuxInfo && !e.samples[0].encryption && (e.encryptionAuxInfo = i.encryptionAuxInfo);
            }
            this.currentTrack.currentFragmentState = null, this.currentTrack = null;
          }
          break;
        case "pssh":
          {
            if (this.input._formatOptions.isobmff?._suppressPsshParsing) break;
            let t = (0, p.parsePsshBoxContents)((0, b.readBytes)(e, r.contentSize));
            this.currentFragment ? this.currentFragment.psshBoxes.push(t) : this.currentTrack || this.psshBoxes.push(t);
          }
          break;
        case "tfhd":
          {
            (0, f.assert)(this.currentFragment), e.skip(1);
            let t = (0, b.readU24Be)(e),
              r = (0, b.readU32Be)(e),
              i = this.tracks.find(e => e.id === r);
            if (!i) break;
            let a = this.fragmentTrackDefaults.find(e => e.trackId === r);
            this.currentTrack = i, i.currentFragmentState = {
              baseDataOffset: this.currentFragment.implicitBaseDataOffset,
              sampleDescriptionIndex: a?.defaultSampleDescriptionIndex ?? null,
              defaultSampleDuration: a?.defaultSampleDuration ?? null,
              defaultSampleSize: a?.defaultSampleSize ?? null,
              defaultSampleFlags: a?.defaultSampleFlags ?? null,
              startTimestamp: null,
              encryptionAuxInfo: null
            }, 1 & t ? i.currentFragmentState.baseDataOffset = (0, b.readU64Be)(e) : 131072 & t && (i.currentFragmentState.baseDataOffset = this.currentFragment.moofOffset), 2 & t && (i.currentFragmentState.sampleDescriptionIndex = (0, b.readU32Be)(e)), 8 & t && (i.currentFragmentState.defaultSampleDuration = (0, b.readU32Be)(e)), 16 & t && (i.currentFragmentState.defaultSampleSize = (0, b.readU32Be)(e)), 32 & t && (i.currentFragmentState.defaultSampleFlags = (0, b.readU32Be)(e)), 65536 & t && (i.currentFragmentState.defaultSampleDuration = 0);
          }
          break;
        case "tfdt":
          {
            let t = this.currentTrack;
            if (!t) break;
            (0, f.assert)(t.currentFragmentState);
            let r = (0, b.readU8)(e);
            e.skip(3);
            let i = 0 === r ? (0, b.readU32Be)(e) : (0, b.readU64Be)(e);
            t.currentFragmentState.startTimestamp = i;
          }
          break;
        case "trun":
          {
            let t,
              r = this.currentTrack;
            if (!r) break;
            (0, f.assert)(this.currentFragment), (0, f.assert)(r.currentFragmentState);
            let i = (0, b.readU8)(e),
              a = (0, b.readU24Be)(e),
              s = !!(256 & a),
              n = !!(512 & a),
              o = !!(1024 & a),
              l = !!(2048 & a),
              c = (0, b.readU32Be)(e),
              d = null;
            1 & a && (d = (0, b.readI32Be)(e));
            let u = null;
            4 & a && (u = (0, b.readU32Be)(e)), this.currentFragment.trackData.has(r.id) ? (t = this.currentFragment.trackData.get(r.id), null !== d && (t.currentOffset = r.currentFragmentState.baseDataOffset + d)) : (t = {
              track: r,
              currentTimestamp: 0,
              currentOffset: r.currentFragmentState.baseDataOffset + (d ?? 0),
              startTimestamp: 0,
              endTimestamp: 0,
              firstKeyFrameTimestamp: null,
              samples: [],
              presentationTimestamps: [],
              startTimestampIsFinal: !1,
              encryptionAuxInfo: null
            }, this.currentFragment.trackData.set(r.id, t));
            for (let a = 0; a < c; a++) {
              let c, d, h;
              s ? c = (0, b.readU32Be)(e) : ((0, f.assert)(null !== r.currentFragmentState.defaultSampleDuration), c = r.currentFragmentState.defaultSampleDuration), n ? d = (0, b.readU32Be)(e) : ((0, f.assert)(null !== r.currentFragmentState.defaultSampleSize), d = r.currentFragmentState.defaultSampleSize), o ? h = (0, b.readU32Be)(e) : ((0, f.assert)(null !== r.currentFragmentState.defaultSampleFlags), h = r.currentFragmentState.defaultSampleFlags), 0 === a && null !== u && (h = u);
              let m = 0;
              l && (m = 0 === i ? (0, b.readU32Be)(e) : (0, b.readI32Be)(e));
              let p = !(65536 & h);
              t.samples.push({
                presentationTimestamp: t.currentTimestamp + m,
                duration: c,
                byteOffset: t.currentOffset,
                byteSize: d,
                isKeyFrame: p,
                encryption: null
              }), t.currentOffset += d, t.currentTimestamp += c;
            }
            this.currentFragment.implicitBaseDataOffset = t.currentOffset;
          }
          break;
        case "saiz":
          {
            let t = this.currentTrack;
            if (!t || !t.encryptionInfo) break;
            if (e.skip(1), 1 & (0, b.readU24Be)(e)) {
              let r = (0, b.readAscii)(e, 4),
                i = (0, b.readU32Be)(e);
              if (r !== t.encryptionInfo.scheme || 0 !== i) break;
            }
            let r = (0, b.readU8)(e),
              i = (0, b.readU32Be)(e),
              a = null;
            0 === r && i > 0 && (a = (0, b.readBytes)(e, i));
            let s = Z(t);
            s.defaultSampleInfoSize = r, s.sampleSizes = a, s.sampleCount = i;
          }
          break;
        case "saio":
          {
            let t = this.currentTrack;
            if (!t || !t.encryptionInfo) break;
            let r = (0, b.readU8)(e);
            if (1 & (0, b.readU24Be)(e)) {
              let r = (0, b.readAscii)(e, 4),
                i = (0, b.readU32Be)(e);
              if (r !== t.encryptionInfo.scheme || 0 !== i) break;
            }
            let i = (0, b.readU32Be)(e);
            if (0 === i) break;
            i > 1 && L.Logging._warn("Multiple saio entries are not supported; using the first offset only.");
            let a = 0 === r ? (0, b.readU32Be)(e) : Number((0, b.readU64Be)(e));
            this.currentFragment && (a += this.currentFragment.moofOffset), Z(t).offset = a;
          }
          break;
        case "senc":
          {
            let t = this.currentTrack;
            if (!t || !t.encryptionInfo) break;
            (0, f.assert)(this.currentFragment);
            let r = this.currentFragment.trackData.get(t.id);
            if (!r) break;
            e.skip(1);
            let i = !!(2 & (0, b.readU24Be)(e)),
              a = (0, b.readU32Be)(e),
              s = t.encryptionInfo.defaultPerSampleIvSize;
            (0, f.assert)(null !== s);
            for (let n = 0; n < Math.min(a, r.samples.length); n++) {
              let a = new Uint8Array(16);
              s > 0 ? a.set((0, b.readBytes)(e, s), 0) : a.set(t.encryptionInfo.defaultConstantIv, 0);
              let o = null;
              if (i) {
                let t = (0, b.readU16Be)(e);
                o = [];
                for (let r = 0; r < t; r++) {
                  let t = (0, b.readU16Be)(e),
                    r = (0, b.readU32Be)(e);
                  o.push({
                    clearLen: t,
                    protectedLen: r
                  });
                }
              }
              r.samples[n].encryption = {
                iv: a,
                subsamples: o
              };
            }
          }
          break;
        case "udta":
          for (let {
            boxInfo: t,
            slice: a
          } of this.iterateContiguousBoxes(e.slice(i, r.contentSize))) {
            if ("meta" !== t.name && !this.currentTrack) {
              let e = a.filePos;
              this.metadataTags.raw ??= {}, "©" === t.name[0] ? this.metadataTags.raw[t.name] ??= I(a) : this.metadataTags.raw[t.name] ??= (0, b.readBytes)(a, t.contentSize), a.filePos = e;
            }
            switch (t.name) {
              case "meta":
                a.skip(-t.headerSize), this.traverseBox(a);
                break;
              case "©nam":
              case "name":
                this.currentTrack ? this.currentTrack.name = f.textDecoder.decode((0, b.readBytes)(a, t.contentSize)) : this.metadataTags.title ??= I(a);
                break;
              case "©des":
                this.currentTrack || (this.metadataTags.description ??= I(a));
                break;
              case "©ART":
                this.currentTrack || (this.metadataTags.artist ??= I(a));
                break;
              case "©alb":
                this.currentTrack || (this.metadataTags.album ??= I(a));
                break;
              case "albr":
                this.currentTrack || (this.metadataTags.albumArtist ??= I(a));
                break;
              case "©gen":
                this.currentTrack || (this.metadataTags.genre ??= I(a));
                break;
              case "©day":
                if (!this.currentTrack) {
                  let e = new Date(I(a));
                  Number.isNaN(e.getTime()) || (this.metadataTags.date ??= e);
                }
                break;
              case "©cmt":
                this.currentTrack || (this.metadataTags.comment ??= I(a));
                break;
              case "©lyr":
                this.currentTrack || (this.metadataTags.lyrics ??= I(a));
            }
          }
          break;
        case "meta":
          {
            if (this.currentTrack) break;
            let t = (0, b.readU32Be)(e);
            this.currentMetadataKeys = new Map(), 0 !== t ? this.readContiguousBoxes(e.slice(i, r.contentSize)) : this.readContiguousBoxes(e.slice(i + 4, r.contentSize - 4)), this.currentMetadataKeys = null;
          }
          break;
        case "keys":
          {
            if (!this.currentMetadataKeys) break;
            e.skip(4);
            let t = (0, b.readU32Be)(e);
            for (let r = 0; r < t; r++) {
              let t = (0, b.readU32Be)(e);
              e.skip(4);
              let i = f.textDecoder.decode((0, b.readBytes)(e, t - 8));
              this.currentMetadataKeys.set(r + 1, i);
            }
          }
          break;
        case "ilst":
          if (!this.currentMetadataKeys) break;
          for (let {
            boxInfo: t,
            slice: a
          } of this.iterateContiguousBoxes(e.slice(i, r.contentSize))) {
            let e = t.name,
              r = (e.charCodeAt(0) << 24) + (e.charCodeAt(1) << 16) + (e.charCodeAt(2) << 8) + e.charCodeAt(3);
            this.currentMetadataKeys.has(r) && (e = this.currentMetadataKeys.get(r));
            let i = E(a);
            switch (this.metadataTags.raw ??= {}, this.metadataTags.raw[e] ??= i, e) {
              case "©nam":
              case "titl":
              case "com.apple.quicktime.title":
              case "title":
                "string" == typeof i && (this.metadataTags.title ??= i);
                break;
              case "©des":
              case "desc":
              case "dscp":
              case "com.apple.quicktime.description":
              case "description":
                "string" == typeof i && (this.metadataTags.description ??= i);
                break;
              case "©ART":
              case "com.apple.quicktime.artist":
              case "artist":
                "string" == typeof i && (this.metadataTags.artist ??= i);
                break;
              case "©alb":
              case "albm":
              case "com.apple.quicktime.album":
              case "album":
                "string" == typeof i && (this.metadataTags.album ??= i);
                break;
              case "aART":
              case "album_artist":
                "string" == typeof i && (this.metadataTags.albumArtist ??= i);
                break;
              case "©cmt":
              case "com.apple.quicktime.comment":
              case "comment":
                "string" == typeof i && (this.metadataTags.comment ??= i);
                break;
              case "©gen":
              case "gnre":
              case "com.apple.quicktime.genre":
              case "genre":
                "string" == typeof i && (this.metadataTags.genre ??= i);
                break;
              case "©lyr":
              case "lyrics":
                "string" == typeof i && (this.metadataTags.lyrics ??= i);
                break;
              case "©day":
              case "rldt":
              case "com.apple.quicktime.creationdate":
              case "date":
                if ("string" == typeof i) {
                  let e = new Date(i);
                  Number.isNaN(e.getTime()) || (this.metadataTags.date ??= e);
                }
                break;
              case "covr":
              case "com.apple.quicktime.artwork":
                i instanceof g.RichImageData ? (this.metadataTags.images ??= [], this.metadataTags.images.push({
                  data: i.data,
                  kind: "coverFront",
                  mimeType: i.mimeType
                })) : i instanceof Uint8Array && (this.metadataTags.images ??= [], this.metadataTags.images.push({
                  data: i,
                  kind: "coverFront",
                  mimeType: "image/*"
                }));
                break;
              case "track":
                if ("string" == typeof i) {
                  let e = i.split("/"),
                    t = Number.parseInt(e[0], 10),
                    r = e[1] && Number.parseInt(e[1], 10);
                  Number.isInteger(t) && t > 0 && (this.metadataTags.trackNumber ??= t), r && Number.isInteger(r) && r > 0 && (this.metadataTags.tracksTotal ??= r);
                }
                break;
              case "trkn":
                if (i instanceof Uint8Array && i.length >= 6) {
                  let e = (0, f.toDataView)(i),
                    t = e.getUint16(2, !1),
                    r = e.getUint16(4, !1);
                  t > 0 && (this.metadataTags.trackNumber ??= t), r > 0 && (this.metadataTags.tracksTotal ??= r);
                }
                break;
              case "disc":
              case "disk":
                if (i instanceof Uint8Array && i.length >= 6) {
                  let e = (0, f.toDataView)(i),
                    t = e.getUint16(2, !1),
                    r = e.getUint16(4, !1);
                  t > 0 && (this.metadataTags.discNumber ??= t), r > 0 && (this.metadataTags.discsTotal ??= r);
                }
            }
          }
      }
      return e.filePos = a, !0;
    }
  }
  class z {
    constructor(e) {
      this.internalTrack = e, this.packetToSampleIndex = new WeakMap(), this.packetToFragmentLocation = new WeakMap();
    }
    getId() {
      return this.internalTrack.id;
    }
    getNumber() {
      let e = this.internalTrack.demuxer,
        t = this.internalTrack.trackBacking.getType(),
        r = 0;
      for (let i of e.tracks) if (i.trackBacking.getType() === t && r++, i === this.internalTrack) break;
      return r;
    }
    getCodec() {
      throw Error("Not implemented on base class.");
    }
    getInternalCodecId() {
      return this.internalTrack.internalCodecId;
    }
    getName() {
      return this.internalTrack.name;
    }
    getLanguageCode() {
      return this.internalTrack.languageCode;
    }
    getTimeResolution() {
      return this.internalTrack.timescale;
    }
    isRelativeToUnixEpoch() {
      return !1;
    }
    getUnixTimeForTimestamp() {
      return null;
    }
    getDisposition() {
      return this.internalTrack.disposition;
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
      let e = this.internalTrack;
      if (e.durationInMediaTimescale <= 0) return null;
      (0, f.assert)(e.trackBacking);
      let t = await e.trackBacking.getFirstPacket({
        metadataOnly: !0
      });
      return (t?.timestamp ?? 0) + e.durationInMediaTimescale / e.timescale;
    }
    async getLiveRefreshInterval() {
      return null;
    }
    async getFirstPacket(e) {
      let t = await this.fetchPacketForSampleIndex(0, e);
      return t || !this.internalTrack.demuxer.isFragmented ? t : this.performFragmentedLookup(null, e => e.trackData.get(this.internalTrack.id) ? {
        sampleIndex: 0,
        correctSampleFound: !0
      } : {
        sampleIndex: -1,
        correctSampleFound: !1
      }, -1 / 0, 1 / 0, e);
    }
    mapTimestampIntoTimescale(e) {
      return (0, f.roundIfAlmostInteger)(e * this.internalTrack.timescale) + this.internalTrack.editListOffset;
    }
    async getPacket(e, t) {
      let r = this.mapTimestampIntoTimescale(e),
        i = this.internalTrack.demuxer.getSampleTableForTrack(this.internalTrack),
        a = W(i, r),
        s = await this.fetchPacketForSampleIndex(a, t);
      return Q(i) && this.internalTrack.demuxer.isFragmented ? this.performFragmentedLookup(null, e => {
        let t = e.trackData.get(this.internalTrack.id);
        if (!t) return {
          sampleIndex: -1,
          correctSampleFound: !1
        };
        let i = (0, f.binarySearchLessOrEqual)(t.presentationTimestamps, r, e => e.presentationTimestamp);
        return {
          sampleIndex: -1 !== i ? t.presentationTimestamps[i].sampleIndex : -1,
          correctSampleFound: -1 !== i && r < t.endTimestamp
        };
      }, r, r, t) : s;
    }
    async getNextPacket(e, t) {
      let r = this.packetToSampleIndex.get(e);
      if (void 0 !== r) return this.fetchPacketForSampleIndex(r + 1, t);
      let i = this.packetToFragmentLocation.get(e);
      if (void 0 === i) throw Error("Packet was not created from this track.");
      return this.performFragmentedLookup(i.fragment, e => {
        if (e === i.fragment) {
          let t = e.trackData.get(this.internalTrack.id);
          if (i.sampleIndex + 1 < t.samples.length) return {
            sampleIndex: i.sampleIndex + 1,
            correctSampleFound: !0
          };
        } else if (e.trackData.get(this.internalTrack.id)) return {
          sampleIndex: 0,
          correctSampleFound: !0
        };
        return {
          sampleIndex: -1,
          correctSampleFound: !1
        };
      }, -1 / 0, 1 / 0, t);
    }
    async getKeyPacket(e, t) {
      let r = this.mapTimestampIntoTimescale(e),
        i = this.internalTrack.demuxer.getSampleTableForTrack(this.internalTrack),
        a = G(i, r),
        s = await this.fetchPacketForSampleIndex(a, t);
      return Q(i) && this.internalTrack.demuxer.isFragmented ? this.performFragmentedLookup(null, e => {
        let t = e.trackData.get(this.internalTrack.id);
        if (!t) return {
          sampleIndex: -1,
          correctSampleFound: !1
        };
        let i = (0, f.findLastIndex)(t.presentationTimestamps, e => t.samples[e.sampleIndex].isKeyFrame && e.presentationTimestamp <= r);
        return {
          sampleIndex: -1 !== i ? t.presentationTimestamps[i].sampleIndex : -1,
          correctSampleFound: -1 !== i && r < t.endTimestamp
        };
      }, r, r, t) : s;
    }
    async getNextKeyPacket(e, t) {
      let r = this.packetToSampleIndex.get(e);
      if (void 0 !== r) {
        let e = j(this.internalTrack.demuxer.getSampleTableForTrack(this.internalTrack), r);
        return this.fetchPacketForSampleIndex(e, t);
      }
      let i = this.packetToFragmentLocation.get(e);
      if (void 0 === i) throw Error("Packet was not created from this track.");
      return this.performFragmentedLookup(i.fragment, e => {
        if (e === i.fragment) {
          let t = e.trackData.get(this.internalTrack.id).samples.findIndex((e, t) => e.isKeyFrame && t > i.sampleIndex);
          if (-1 !== t) return {
            sampleIndex: t,
            correctSampleFound: !0
          };
        } else {
          let t = e.trackData.get(this.internalTrack.id);
          if (t && null !== t.firstKeyFrameTimestamp) {
            let e = t.samples.findIndex(e => e.isKeyFrame);
            return (0, f.assert)(-1 !== e), {
              sampleIndex: e,
              correctSampleFound: !0
            };
          }
        }
        return {
          sampleIndex: -1,
          correctSampleFound: !1
        };
      }, -1 / 0, 1 / 0, t);
    }
    async fetchPacketForSampleIndex(e, t) {
      let r;
      if (-1 === e) return null;
      let i = K(this.internalTrack.demuxer.getSampleTableForTrack(this.internalTrack), e);
      if (!i) return null;
      if (t.metadataOnly) r = m.PLACEHOLDER_DATA;else {
        let t = this.internalTrack.demuxer.reader.requestSlice(i.sampleOffset, i.sampleSize);
        if (t instanceof Promise && (t = await t), !t) return null;
        if (r = (0, b.readBytes)(t, i.sampleSize), this.internalTrack.encryptionAuxInfo) {
          (0, f.assert)(this.internalTrack.encryptionInfo);
          let t = await Y(this.internalTrack.demuxer.reader, this.internalTrack.encryptionInfo, this.internalTrack.encryptionAuxInfo);
          e < t.length && (r = await J(this.internalTrack, t[e], r, null));
        }
      }
      let a = (i.presentationTimestamp - this.internalTrack.editListOffset) / this.internalTrack.timescale,
        s = i.duration / this.internalTrack.timescale,
        n = new m.EncodedPacket(r, i.isKeyFrame ? "key" : "delta", a, s, e, i.sampleSize);
      return this.packetToSampleIndex.set(n, e), n;
    }
    async fetchPacketInFragment(e, t, r) {
      let i;
      if (-1 === t) return null;
      let a = e.trackData.get(this.internalTrack.id).samples[t];
      if ((0, f.assert)(a), r.metadataOnly) i = m.PLACEHOLDER_DATA;else {
        let t = this.internalTrack.demuxer.reader.requestSlice(a.byteOffset, a.byteSize);
        if (t instanceof Promise && (t = await t), !t) return null;
        i = (0, b.readBytes)(t, a.byteSize), a.encryption && (i = await J(this.internalTrack, a.encryption, i, e));
      }
      let s = (a.presentationTimestamp - this.internalTrack.editListOffset) / this.internalTrack.timescale,
        n = a.duration / this.internalTrack.timescale,
        o = new m.EncodedPacket(i, a.isKeyFrame ? "key" : "delta", s, n, e.moofOffset + t, a.byteSize);
      return this.packetToFragmentLocation.set(o, {
        fragment: e,
        sampleIndex: t
      }), o;
    }
    async performFragmentedLookup(e, t, r, i, a) {
      let s,
        n = this.internalTrack.demuxer,
        o = null,
        l = null,
        c = -1;
      if (e) {
        let {
          sampleIndex: r,
          correctSampleFound: i
        } = t(e);
        if (i) return this.fetchPacketInFragment(e, r, a);
        -1 !== r && (l = e, c = r);
      }
      let d = (0, f.binarySearchLessOrEqual)(this.internalTrack.fragmentLookupTable, r, e => e.timestamp),
        u = -1 !== d ? this.internalTrack.fragmentLookupTable[d] : null,
        h = (0, f.binarySearchLessOrEqual)(this.internalTrack.fragmentPositionCache, r, e => e.startTimestamp),
        m = -1 !== h ? this.internalTrack.fragmentPositionCache[h] : null,
        p = Math.max(u?.moofOffset ?? 0, m?.moofOffset ?? 0) || null;
      for (e ? null === p || e.moofOffset >= p ? (s = e.moofOffset + e.moofSize, o = e) : s = p : s = p ?? 0;;) {
        if (o) {
          let e = o.trackData.get(this.internalTrack.id);
          if (e && e.startTimestamp > i) break;
        }
        let e = n.reader.requestSliceRange(s, k, y);
        if (e instanceof Promise && (e = await e), !e) break;
        let r = s,
          d = A(e);
        if (!d) break;
        if ("moof" === d.name) {
          let {
            sampleIndex: e,
            correctSampleFound: i
          } = t(o = await n.readFragment(r));
          if (i) return this.fetchPacketInFragment(o, e, a);
          -1 !== e && (l = o, c = e);
        }
        s = r + d.totalSize;
      }
      if (u && (!l || l.moofOffset < u.moofOffset)) {
        let e = this.internalTrack.fragmentLookupTable[d - 1];
        (0, f.assert)(!e || e.timestamp < u.timestamp);
        let r = e?.timestamp ?? -1 / 0;
        return this.performFragmentedLookup(null, t, r, i, a);
      }
      return l ? this.fetchPacketInFragment(l, c, a) : null;
    }
  }
  class q extends z {
    constructor(e) {
      super(e), this.decoderConfigPromise = null, this.internalTrack = e;
    }
    getType() {
      return "video";
    }
    getCodec() {
      return this.internalTrack.info.codec;
    }
    getCodedWidth() {
      return this.internalTrack.info.width;
    }
    getCodedHeight() {
      return this.internalTrack.info.height;
    }
    getSquarePixelWidth() {
      return this.internalTrack.info.squarePixelWidth;
    }
    getSquarePixelHeight() {
      return this.internalTrack.info.squarePixelHeight;
    }
    getRotation() {
      return this.internalTrack.rotation;
    }
    async getColorSpace() {
      return {
        primaries: this.internalTrack.info.colorSpace?.primaries,
        transfer: this.internalTrack.info.colorSpace?.transfer,
        matrix: this.internalTrack.info.colorSpace?.matrix,
        fullRange: this.internalTrack.info.colorSpace?.fullRange
      };
    }
    async canBeTransparent() {
      return "prores" === this.internalTrack.info.codec && ("ap4h" === this.internalTrack.info.proresFormat || "ap4x" === this.internalTrack.info.proresFormat);
    }
    async getDecoderConfig() {
      return this.internalTrack.info.codec ? this.decoderConfigPromise ??= (async () => {
        if ("vp9" !== this.internalTrack.info.codec || this.internalTrack.info.vp9CodecInfo) {
          if ("av1" === this.internalTrack.info.codec && !this.internalTrack.info.av1CodecInfo) {
            let e = await this.getFirstPacket({});
            this.internalTrack.info.av1CodecInfo = e && (0, u.extractAv1CodecInfoFromPacket)(e.data);
          }
        } else {
          let e = await this.getFirstPacket({});
          this.internalTrack.info.vp9CodecInfo = e && (0, u.extractVp9CodecInfoFromPacket)(e.data);
        }
        let e = {
          codec: (0, d.extractVideoCodecString)(this.internalTrack.info),
          codedWidth: this.internalTrack.info.width,
          codedHeight: this.internalTrack.info.height,
          description: this.internalTrack.info.codecDescription ?? void 0,
          colorSpace: this.internalTrack.info.colorSpace ?? void 0
        };
        return (this.internalTrack.info.width !== this.internalTrack.info.squarePixelWidth || this.internalTrack.info.height !== this.internalTrack.info.squarePixelHeight) && (e.displayAspectWidth = this.internalTrack.info.squarePixelWidth, e.displayAspectHeight = this.internalTrack.info.squarePixelHeight), e;
      })() : null;
    }
  }
  class H extends z {
    constructor(e) {
      super(e), this.decoderConfig = null, this.internalTrack = e;
    }
    getType() {
      return "audio";
    }
    getCodec() {
      return this.internalTrack.info.codec;
    }
    getNumberOfChannels() {
      return this.internalTrack.info.numberOfChannels;
    }
    getSampleRate() {
      return this.internalTrack.info.sampleRate;
    }
    async getDecoderConfig() {
      return this.internalTrack.info.codec ? this.decoderConfig ??= {
        codec: (0, d.extractAudioCodecString)(this.internalTrack.info),
        numberOfChannels: this.internalTrack.info.numberOfChannels,
        sampleRate: this.internalTrack.info.sampleRate,
        description: this.internalTrack.info.codecDescription ?? void 0
      } : null;
    }
  }
  let W = (e, t) => {
      if (e.presentationTimestamps) {
        let r = (0, f.binarySearchLessOrEqual)(e.presentationTimestamps, t, e => e.presentationTimestamp);
        return -1 === r ? -1 : e.presentationTimestamps[r].sampleIndex;
      }
      {
        let r = (0, f.binarySearchLessOrEqual)(e.sampleTimingEntries, t, e => e.startDecodeTimestamp);
        if (-1 === r) return -1;
        let i = e.sampleTimingEntries[r];
        return i.startIndex + Math.min(Math.floor((t - i.startDecodeTimestamp) / i.delta), i.count - 1);
      }
    },
    G = (e, t) => {
      if (!e.keySampleIndices) return W(e, t);
      if (e.presentationTimestamps) {
        let r = (0, f.binarySearchLessOrEqual)(e.presentationTimestamps, t, e => e.presentationTimestamp);
        if (-1 === r) return -1;
        for (let t = r; t >= 0; t--) {
          let r = e.presentationTimestamps[t].sampleIndex;
          if (-1 !== (0, f.binarySearchExact)(e.keySampleIndices, r, e => e)) return r;
        }
        return -1;
      }
      {
        let r = W(e, t),
          i = (0, f.binarySearchLessOrEqual)(e.keySampleIndices, r, e => e);
        return e.keySampleIndices[i] ?? -1;
      }
    },
    K = (e, t) => {
      let r = (0, f.binarySearchLessOrEqual)(e.sampleTimingEntries, t, e => e.startIndex),
        i = e.sampleTimingEntries[r];
      if (!i || i.startIndex + i.count <= t) return null;
      let a = i.startDecodeTimestamp + (t - i.startIndex) * i.delta,
        s = (0, f.binarySearchLessOrEqual)(e.sampleCompositionTimeOffsets, t, e => e.startIndex),
        n = e.sampleCompositionTimeOffsets[s];
      n && t - n.startIndex < n.count && (a += n.offset);
      let o = e.sampleSizes[Math.min(t, e.sampleSizes.length - 1)],
        l = (0, f.binarySearchLessOrEqual)(e.sampleToChunk, t, e => e.startSampleIndex),
        c = e.sampleToChunk[l];
      (0, f.assert)(c);
      let d = c.startChunkIndex + Math.floor((t - c.startSampleIndex) / c.samplesPerChunk),
        u = e.chunkOffsets[d],
        h = c.startSampleIndex + (d - c.startChunkIndex) * c.samplesPerChunk,
        m = 0,
        p = u;
      if (1 === e.sampleSizes.length) p += o * (t - h), m += o * c.samplesPerChunk;else for (let r = h; r < h + c.samplesPerChunk; r++) {
        let i = e.sampleSizes[r];
        r < t && (p += i), m += i;
      }
      let g = i.delta;
      if (e.presentationTimestamps) {
        let r = e.presentationTimestampIndexMap[t];
        (0, f.assert)(void 0 !== r), r < e.presentationTimestamps.length - 1 && (g = e.presentationTimestamps[r + 1].presentationTimestamp - a);
      }
      return {
        presentationTimestamp: a,
        duration: g,
        sampleOffset: p,
        sampleSize: o,
        chunkOffset: u,
        chunkSize: m,
        isKeyFrame: !e.keySampleIndices || -1 !== (0, f.binarySearchExact)(e.keySampleIndices, t, e => e)
      };
    },
    j = (e, t) => {
      if (!e.keySampleIndices) return t + 1;
      let r = (0, f.binarySearchLessOrEqual)(e.keySampleIndices, t, e => e);
      return e.keySampleIndices[r + 1] ?? -1;
    },
    X = (e, t) => {
      for (let r of (e.startTimestamp += t, e.endTimestamp += t, e.samples)) r.presentationTimestamp += t;
      for (let r of e.presentationTimestamps) r.presentationTimestamp += t;
    },
    $ = e => {
      let [t, r] = e,
        i = Math.atan2(r, t);
      return Number.isFinite(i) ? 180 / Math.PI * i : 0;
    },
    Q = e => 0 === e.sampleSizes.length,
    Z = e => e.currentFragmentState ? e.currentFragmentState.encryptionAuxInfo ??= {
      defaultSampleInfoSize: 0,
      sampleSizes: null,
      sampleCount: 0,
      offset: null,
      resolved: null
    } : e.encryptionAuxInfo ??= {
      defaultSampleInfoSize: 0,
      sampleSizes: null,
      sampleCount: 0,
      offset: null,
      resolved: null
    },
    Y = async (e, t, r) => {
      if (r.resolved) return r.resolved;
      if (null === r.offset || 0 === r.sampleCount) throw Error("Incomplete saiz/saio info; cannot resolve encryption data.");
      let i = 0;
      if (r.defaultSampleInfoSize > 0) i = r.defaultSampleInfoSize * r.sampleCount;else {
        (0, f.assert)(r.sampleSizes);
        for (let e = 0; e < r.sampleCount; e++) i += r.sampleSizes[e];
      }
      let a = e.requestSlice(r.offset, i);
      if (a instanceof Promise && (a = await a), !a) throw Error("Failed to read auxiliary encryption info.");
      let s = t.defaultPerSampleIvSize;
      (0, f.assert)(null !== s);
      let n = [];
      for (let e = 0; e < r.sampleCount; e++) {
        let i = r.defaultSampleInfoSize > 0 ? r.defaultSampleInfoSize : r.sampleSizes[e],
          o = new Uint8Array(16);
        s > 0 ? o.set((0, b.readBytes)(a, s), 0) : o.set(t.defaultConstantIv, 0);
        let l = null;
        if (i > s) {
          let e = (0, b.readU16Be)(a);
          l = [];
          for (let t = 0; t < e; t++) {
            let e = (0, b.readU16Be)(a),
              t = (0, b.readU32Be)(a);
            l.push({
              clearLen: e,
              protectedLen: t
            });
          }
        }
        n.push({
          iv: o,
          subsamples: l
        });
      }
      return r.resolved = n, n;
    },
    J = async (e, t, r, i) => {
      let a;
      (0, f.assert)(e.encryptionInfo);
      let s = e.encryptionInfo;
      (0, f.assert)(null !== s.defaultKid);
      let n = s.defaultKid,
        o = e.demuxer.decryptionKeyCache.get(n);
      if (o) a = await o;else {
        if (!e.demuxer.input._formatOptions.isobmff?.resolveKeyId) throw Error("Encrypted media samples encountered. To decrypt them, please provide a callback for InputOptions.formatOptions.isobmff.resolveKeyId.");
        let t = (async () => {
          let t = e.demuxer.psshBoxes;
          if (i) {
            t = [...t, ...i.psshBoxes].filter(e => null === e.keyIds || e.keyIds.includes(n));
            for (let e = 0; e < t.length - 1; e++) for (let r = e + 1; r < t.length; r++) (0, p.psshBoxesAreEqual)(t[e], t[r]) && (t.splice(r, 1), r--);
          }
          let r = await e.demuxer.input._formatOptions.isobmff.resolveKeyId({
            keyId: n,
            psshBoxes: t
          });
          if (!("string" == typeof r && 32 === r.length && f.HEX_STRING_REGEX.test(r) || r instanceof Uint8Array && 16 === r.byteLength)) throw TypeError("resolveKeyId must return a 32-character hex string or a 16-byte Uint8Array containing the decryption key.");
          return r instanceof Uint8Array ? r : (0, f.hexStringToBytes)(r);
        })();
        e.demuxer.decryptionKeyCache.set(n, t), a = await t;
      }
      return "cenc" === s.scheme || "cens" === s.scheme ? ee(a, s, t, r) : et(a, s, t, r);
    },
    ee = async (e, t, r, i) => {
      let a = new Uint8Array(16);
      a.set(r.iv, 0);
      let s = await crypto.subtle.importKey("raw", e, {
          name: "AES-CTR"
        }, !1, ["decrypt"]),
        n = async e => new Uint8Array(await crypto.subtle.decrypt({
          name: "AES-CTR",
          counter: a,
          length: 64
        }, s, e));
      if (!r.subsamples) return n(i);
      (0, f.assert)(null !== t.defaultCryptByteBlock && null !== t.defaultSkipByteBlock);
      let o = er(r.subsamples, t.defaultCryptByteBlock, t.defaultSkipByteBlock),
        l = 0;
      for (let e of o) for (let t of e.perSubsample) l += t.length;
      let c = new Uint8Array(l),
        d = 0;
      for (let e of o) for (let t of e.perSubsample) c.set(i.subarray(t.offset, t.offset + t.length), d), d += t.length;
      let u = await n(c),
        h = new Uint8Array(i),
        m = 0;
      for (let e of o) for (let t of e.perSubsample) h.set(u.subarray(m, m + t.length), t.offset), m += t.length;
      return h;
    },
    et = (e, t, r, i) => {
      let a = new O();
      a.init({
        key: e,
        iv: r.iv
      });
      let s = t.defaultCryptByteBlock,
        n = t.defaultSkipByteBlock;
      if ((0, f.assert)(null !== s && null !== n), !r.subsamples) {
        let e = new Uint8Array(i),
          t = Math.floor(i.length / 16);
        for (let r = 0; r < t; r++) {
          let t = 16 * r;
          a.in.set(i.subarray(t, t + 16)), a.decrypt(), e.set(a.out, t);
        }
        return e;
      }
      if (0 === s && 0 === n) throw Error("cbcs with subsamples requires pattern encryption.");
      let o = new Uint8Array(i),
        l = er(r.subsamples, s, n),
        c = new DataView(r.iv.buffer, r.iv.byteOffset, 16);
      for (let e of l) for (let t of (a.iv[0] = c.getUint32(0, !1), a.iv[1] = c.getUint32(4, !1), a.iv[2] = c.getUint32(8, !1), a.iv[3] = c.getUint32(12, !1), e.perSubsample)) {
        let e = t.length / 16;
        for (let r = 0; r < e; r++) {
          let e = t.offset + 16 * r;
          a.in.set(i.subarray(e, e + 16)), a.decrypt(), o.set(a.out, e);
        }
      }
      return o;
    },
    er = (e, t, r) => {
      let i = [],
        a = 0 !== t || 0 !== r,
        s = 0;
      for (let n of e) {
        s += n.clearLen;
        let e = [];
        if (a) {
          let i = n.protectedLen,
            a = s;
          for (; i > 0 && !(i < 16 * t);) {
            let s = 16 * t;
            e.push({
              offset: a,
              length: s
            }), a += s;
            let n = Math.min(16 * r, i -= s);
            a += n, i -= n;
          }
          s += n.protectedLen;
        } else n.protectedLen > 0 && e.push({
          offset: s,
          length: n.protectedLen
        }), s += n.protectedLen;
        i.push({
          perSubsample: e
        });
      }
      return i;
    };
  class ei {
    constructor(e) {
      this.value = e;
    }
  }
  class ea {
    constructor(e) {
      this.value = e;
    }
  }
  class es {
    constructor(e) {
      this.value = e;
    }
  }
  class en {
    constructor(e) {
      this.value = e;
    }
  }
  (t = s || (s = {}))[t.EBML = 0x1a45dfa3] = "EBML", t[t.EBMLVersion = 17030] = "EBMLVersion", t[t.EBMLReadVersion = 17143] = "EBMLReadVersion", t[t.EBMLMaxIDLength = 17138] = "EBMLMaxIDLength", t[t.EBMLMaxSizeLength = 17139] = "EBMLMaxSizeLength", t[t.DocType = 17026] = "DocType", t[t.DocTypeVersion = 17031] = "DocTypeVersion", t[t.DocTypeReadVersion = 17029] = "DocTypeReadVersion", t[t.Void = 236] = "Void", t[t.Segment = 0x18538067] = "Segment", t[t.SeekHead = 0x114d9b74] = "SeekHead", t[t.Seek = 19899] = "Seek", t[t.SeekID = 21419] = "SeekID", t[t.SeekPosition = 21420] = "SeekPosition", t[t.Duration = 17545] = "Duration", t[t.Info = 0x1549a966] = "Info", t[t.TimestampScale = 2807729] = "TimestampScale", t[t.MuxingApp = 19840] = "MuxingApp", t[t.WritingApp = 22337] = "WritingApp", t[t.Tracks = 0x1654ae6b] = "Tracks", t[t.TrackEntry = 174] = "TrackEntry", t[t.TrackNumber = 215] = "TrackNumber", t[t.TrackUID = 29637] = "TrackUID", t[t.TrackType = 131] = "TrackType", t[t.FlagEnabled = 185] = "FlagEnabled", t[t.FlagDefault = 136] = "FlagDefault", t[t.FlagForced = 21930] = "FlagForced", t[t.FlagOriginal = 21934] = "FlagOriginal", t[t.FlagHearingImpaired = 21931] = "FlagHearingImpaired", t[t.FlagVisualImpaired = 21932] = "FlagVisualImpaired", t[t.FlagCommentary = 21935] = "FlagCommentary", t[t.FlagLacing = 156] = "FlagLacing", t[t.Name = 21358] = "Name", t[t.Language = 2274716] = "Language", t[t.LanguageBCP47 = 2274717] = "LanguageBCP47", t[t.CodecID = 134] = "CodecID", t[t.CodecPrivate = 25506] = "CodecPrivate", t[t.CodecDelay = 22186] = "CodecDelay", t[t.SeekPreRoll = 22203] = "SeekPreRoll", t[t.DefaultDuration = 2352003] = "DefaultDuration", t[t.Video = 224] = "Video", t[t.PixelWidth = 176] = "PixelWidth", t[t.PixelHeight = 186] = "PixelHeight", t[t.DisplayWidth = 21680] = "DisplayWidth", t[t.DisplayHeight = 21690] = "DisplayHeight", t[t.DisplayUnit = 21682] = "DisplayUnit", t[t.AlphaMode = 21440] = "AlphaMode", t[t.Audio = 225] = "Audio", t[t.SamplingFrequency = 181] = "SamplingFrequency", t[t.Channels = 159] = "Channels", t[t.BitDepth = 25188] = "BitDepth", t[t.SimpleBlock = 163] = "SimpleBlock", t[t.BlockGroup = 160] = "BlockGroup", t[t.Block = 161] = "Block", t[t.BlockAdditions = 30113] = "BlockAdditions", t[t.BlockMore = 166] = "BlockMore", t[t.BlockAdditional = 165] = "BlockAdditional", t[t.BlockAddID = 238] = "BlockAddID", t[t.BlockDuration = 155] = "BlockDuration", t[t.ReferenceBlock = 251] = "ReferenceBlock", t[t.Cluster = 0x1f43b675] = "Cluster", t[t.Timestamp = 231] = "Timestamp", t[t.Cues = 0x1c53bb6b] = "Cues", t[t.CuePoint = 187] = "CuePoint", t[t.CueTime = 179] = "CueTime", t[t.CueTrackPositions = 183] = "CueTrackPositions", t[t.CueTrack = 247] = "CueTrack", t[t.CueClusterPosition = 241] = "CueClusterPosition", t[t.Colour = 21936] = "Colour", t[t.MatrixCoefficients = 21937] = "MatrixCoefficients", t[t.TransferCharacteristics = 21946] = "TransferCharacteristics", t[t.Primaries = 21947] = "Primaries", t[t.Range = 21945] = "Range", t[t.Projection = 30320] = "Projection", t[t.ProjectionType = 30321] = "ProjectionType", t[t.ProjectionPoseRoll = 30325] = "ProjectionPoseRoll", t[t.Attachments = 0x1941a469] = "Attachments", t[t.AttachedFile = 24999] = "AttachedFile", t[t.FileDescription = 18046] = "FileDescription", t[t.FileName = 18030] = "FileName", t[t.FileMediaType = 18016] = "FileMediaType", t[t.FileData = 18012] = "FileData", t[t.FileUID = 18094] = "FileUID", t[t.Chapters = 0x1043a770] = "Chapters", t[t.Tags = 0x1254c367] = "Tags", t[t.Tag = 29555] = "Tag", t[t.Targets = 25536] = "Targets", t[t.TargetTypeValue = 26826] = "TargetTypeValue", t[t.TargetType = 25546] = "TargetType", t[t.TagTrackUID = 25541] = "TagTrackUID", t[t.TagEditionUID = 25545] = "TagEditionUID", t[t.TagChapterUID = 25540] = "TagChapterUID", t[t.TagAttachmentUID = 25542] = "TagAttachmentUID", t[t.SimpleTag = 26568] = "SimpleTag", t[t.TagName = 17827] = "TagName", t[t.TagLanguage = 17530] = "TagLanguage", t[t.TagString = 17543] = "TagString", t[t.TagBinary = 17541] = "TagBinary", t[t.ContentEncodings = 28032] = "ContentEncodings", t[t.ContentEncoding = 25152] = "ContentEncoding", t[t.ContentEncodingOrder = 20529] = "ContentEncodingOrder", t[t.ContentEncodingScope = 20530] = "ContentEncodingScope", t[t.ContentCompression = 20532] = "ContentCompression", t[t.ContentCompAlgo = 16980] = "ContentCompAlgo", t[t.ContentCompSettings = 16981] = "ContentCompSettings", t[t.ContentEncryption = 20533] = "ContentEncryption";
  let eo = [s.EBML, s.Segment],
    el = [s.SeekHead, s.Info, s.Cluster, s.Tracks, s.Cues, s.Attachments, s.Chapters, s.Tags],
    ec = [...eo, ...el],
    ed = e => {
      if (e < 256) return 1;
      if (e < 65536) return 2;
      if (e < 0x1000000) return 3;
      if (e < 0x100000000) return 4;
      if (e < 0x10000000000) return 5;else return 6;
    },
    eu = e => {
      if (e < 1n << 8n) return 1;
      if (e < 1n << 16n) return 2;
      if (e < 1n << 24n) return 3;
      if (e < 1n << 32n) return 4;
      if (e < 1n << 40n) return 5;else if (e < 1n << 48n) return 6;else if (e < 1n << 56n) return 7;else return 8;
    },
    eh = e => {
      if (e >= -64 && e < 64) return 1;
      if (e >= -8192 && e < 8192) return 2;
      if (e >= -1048576 && e < 1048576) return 3;
      if (e >= -0x8000000 && e < 0x8000000) return 4;
      if (e >= -0x400000000 && e < 0x400000000) return 5;else return 6;
    },
    ef = e => {
      if (e < 127) return 1;
      if (e < 16383) return 2;
      if (e < 2097151) return 3;
      if (e < 0xfffffff) return 4;
      if (e < 0x800000000 - 1) return 5;else if (e < 0x40000000000 - 1) return 6;else throw Error("EBML varint size not supported " + e);
    };
  class em {
    constructor(e) {
      this.writer = e, this.helper = new Uint8Array(8), this.helperView = new DataView(this.helper.buffer), this.offsets = new WeakMap(), this.dataOffsets = new WeakMap();
    }
    writeByte(e) {
      this.helperView.setUint8(0, e), this.writer.write(this.helper.subarray(0, 1));
    }
    writeFloat32(e) {
      this.helperView.setFloat32(0, e, !1), this.writer.write(this.helper.subarray(0, 4));
    }
    writeFloat64(e) {
      this.helperView.setFloat64(0, e, !1), this.writer.write(this.helper);
    }
    writeUnsignedInt(e, t = ed(e)) {
      let r = 0;
      switch (t) {
        case 6:
          this.helperView.setUint8(r++, e / 0x10000000000 | 0);
        case 5:
          this.helperView.setUint8(r++, e / 0x100000000 | 0);
        case 4:
          this.helperView.setUint8(r++, e >> 24);
        case 3:
          this.helperView.setUint8(r++, e >> 16);
        case 2:
          this.helperView.setUint8(r++, e >> 8);
        case 1:
          this.helperView.setUint8(r++, e);
          break;
        default:
          throw Error("Bad unsigned int size " + t);
      }
      this.writer.write(this.helper.subarray(0, r));
    }
    writeUnsignedBigInt(e, t = eu(e)) {
      let r = 0;
      for (let i = t - 1; i >= 0; i--) this.helperView.setUint8(r++, Number(e >> BigInt(8 * i) & 255n));
      this.writer.write(this.helper.subarray(0, r));
    }
    writeSignedInt(e, t = eh(e)) {
      e < 0 && (e += 2 ** (8 * t)), this.writeUnsignedInt(e, t);
    }
    writeVarInt(e, t = ef(e)) {
      let r = 0;
      switch (t) {
        case 1:
          this.helperView.setUint8(r++, 128 | e);
          break;
        case 2:
          this.helperView.setUint8(r++, 64 | e >> 8), this.helperView.setUint8(r++, e);
          break;
        case 3:
          this.helperView.setUint8(r++, 32 | e >> 16), this.helperView.setUint8(r++, e >> 8), this.helperView.setUint8(r++, e);
          break;
        case 4:
          this.helperView.setUint8(r++, 16 | e >> 24), this.helperView.setUint8(r++, e >> 16), this.helperView.setUint8(r++, e >> 8), this.helperView.setUint8(r++, e);
          break;
        case 5:
          this.helperView.setUint8(r++, 8 | e / 0x100000000 & 7), this.helperView.setUint8(r++, e >> 24), this.helperView.setUint8(r++, e >> 16), this.helperView.setUint8(r++, e >> 8), this.helperView.setUint8(r++, e);
          break;
        case 6:
          this.helperView.setUint8(r++, 4 | e / 0x10000000000 & 3), this.helperView.setUint8(r++, e / 0x100000000 | 0), this.helperView.setUint8(r++, e >> 24), this.helperView.setUint8(r++, e >> 16), this.helperView.setUint8(r++, e >> 8), this.helperView.setUint8(r++, e);
          break;
        default:
          throw Error("Bad EBML varint size " + t);
      }
      this.writer.write(this.helper.subarray(0, r));
    }
    writeAsciiString(e) {
      this.writer.write(new Uint8Array(e.split("").map(e => e.charCodeAt(0))));
    }
    writeEBML(e) {
      if (null !== e) if (e instanceof Uint8Array) this.writer.write(e);else if (Array.isArray(e)) for (let t of e) this.writeEBML(t);else if (this.offsets.set(e, this.writer.getPos()), this.writeUnsignedInt(e.id), Array.isArray(e.data)) {
        let t = this.writer.getPos(),
          r = -1 === e.size ? 1 : e.size ?? 4;
        -1 === e.size ? this.writeByte(255) : this.writer.seek(this.writer.getPos() + r);
        let i = this.writer.getPos();
        if (this.dataOffsets.set(e, i), this.writeEBML(e.data), -1 !== e.size) {
          let e = this.writer.getPos() - i,
            a = this.writer.getPos();
          this.writer.seek(t), this.writeVarInt(e, r), this.writer.seek(a);
        }
      } else if ("number" == typeof e.data) {
        let t = e.size ?? ed(e.data);
        this.writeVarInt(t), this.writeUnsignedInt(e.data, t);
      } else if ("bigint" == typeof e.data) {
        let t = e.size ?? eu(e.data);
        this.writeVarInt(t), this.writeUnsignedBigInt(e.data, t);
      } else if ("string" == typeof e.data) this.writeVarInt(e.data.length), this.writeAsciiString(e.data);else if (e.data instanceof Uint8Array) this.writeVarInt(e.data.byteLength, e.size), this.writer.write(e.data);else if (e.data instanceof ei) this.writeVarInt(4), this.writeFloat32(e.data.value);else if (e.data instanceof ea) this.writeVarInt(8), this.writeFloat64(e.data.value);else if (e.data instanceof es) {
        let t = e.size ?? eh(e.data.value);
        this.writeVarInt(t), this.writeSignedInt(e.data.value, t);
      } else if (e.data instanceof en) {
        let t = f.textEncoder.encode(e.data.value);
        this.writeVarInt(t.length), this.writer.write(t);
      } else (0, f.assertNever)(e.data);
    }
  }
  let ep = 2,
    eg = 16,
    eb = e => {
      if (e.remainingLength < 1) return null;
      let t = (0, b.readU8)(e);
      if (e.skip(-1), 0 === t) return null;
      let r = 1,
        i = 128;
      for (; (t & i) == 0;) r++, i >>= 1;
      return e.remainingLength < r ? null : r;
    },
    ek = e => {
      if (e.remainingLength < 1) return null;
      let t = (0, b.readU8)(e);
      if (0 === t) return null;
      let r = 1,
        i = 128;
      for (; (t & i) == 0;) r++, i >>= 1;
      if (e.remainingLength < r - 1) return null;
      let a = t & i - 1;
      for (let t = 1; t < r; t++) a *= 256, a += (0, b.readU8)(e);
      return a;
    },
    ey = (e, t) => {
      if (t < 1 || t > 8) throw Error("Bad unsigned int size " + t);
      let r = 0;
      for (let i = 0; i < t; i++) r *= 256, r += (0, b.readU8)(e);
      return r;
    },
    eA = (e, t) => {
      if (t < 1) throw Error("Bad unsigned int size " + t);
      let r = 0n;
      for (let i = 0; i < t; i++) r <<= 8n, r += BigInt((0, b.readU8)(e));
      return r;
    },
    eT = e => {
      let t = eb(e);
      return null === t || e.remainingLength < t ? null : ey(e, t);
    },
    eS = e => {
      if (e.remainingLength < 1) return null;
      if (255 === (0, b.readU8)(e)) return;
      e.skip(-1);
      let t = ek(e);
      return null === t ? null : 0x100000000000000 !== t ? t : void 0;
    },
    ew = e => {
      (0, f.assert)(e.remainingLength >= ep);
      let t = eT(e);
      if (null === t) return null;
      let r = eS(e);
      return null === r ? null : {
        id: t,
        size: r
      };
    },
    eI = (e, t) => {
      let r = (0, b.readBytes)(e, t),
        i = 0;
      for (; i < t && 0 !== r[i];) i += 1;
      return String.fromCharCode(...r.subarray(0, i));
    },
    eE = (e, t) => {
      let r = (0, b.readBytes)(e, t),
        i = 0;
      for (; i < t && 0 !== r[i];) i += 1;
      return f.textDecoder.decode(r.subarray(0, i));
    },
    eP = (e, t) => {
      if (0 === t) return 0;
      if (4 !== t && 8 !== t) throw Error("Bad float size " + t);
      return 4 === t ? (0, b.readF32Be)(e) : (0, b.readF64Be)(e);
    },
    ev = async (e, t, r, i) => {
      let a = new Set(r),
        s = t;
      for (; null === i || s < i;) {
        let t = e.requestSliceRange(s, ep, eg);
        if (t instanceof Promise && (t = await t), !t) break;
        let r = ew(t);
        if (!r) break;
        if (a.has(r.id)) return {
          pos: s,
          found: !0
        };
        eB(r.size), s = t.filePos + r.size;
      }
      return {
        pos: null !== i && i > s ? i : s,
        found: !1
      };
    },
    eC = async (e, t, r, i) => {
      let a = new Set(r),
        s = t;
      for (; s < i;) {
        let t = e.requestSliceRange(s, 0, Math.min(65536, i - s));
        if (t instanceof Promise && (t = await t), !t || t.length < 8) break;
        for (let e = 0; e < t.length - 8; e++) {
          t.filePos = s;
          let e = eT(t);
          if (null !== e && a.has(e)) return s;
          s++;
        }
      }
      return null;
    },
    ex = {
      avc: "V_MPEG4/ISO/AVC",
      hevc: "V_MPEGH/ISO/HEVC",
      vp8: "V_VP8",
      vp9: "V_VP9",
      av1: "V_AV1",
      prores: "V_PRORES",
      aac: "A_AAC",
      mp3: "A_MPEG/L3",
      opus: "A_OPUS",
      vorbis: "A_VORBIS",
      flac: "A_FLAC",
      ac3: "A_AC3",
      eac3: "A_EAC3",
      "pcm-u8": "A_PCM/INT/LIT",
      "pcm-s16": "A_PCM/INT/LIT",
      "pcm-s16be": "A_PCM/INT/BIG",
      "pcm-s24": "A_PCM/INT/LIT",
      "pcm-s24be": "A_PCM/INT/BIG",
      "pcm-s32": "A_PCM/INT/LIT",
      "pcm-s32be": "A_PCM/INT/BIG",
      "pcm-f32": "A_PCM/FLOAT/IEEE",
      "pcm-f64": "A_PCM/FLOAT/IEEE",
      webvtt: "S_TEXT/WEBVTT"
    };
  function eB(e) {
    if (void 0 === e) throw Error("Undefined element size is used in a place where it is not supported.");
  }
  var e_ = h;
  let eR = e => {
    let t = (e.hasVideo ? "video/" : e.hasAudio ? "audio/" : "application/") + (e.isWebM ? "webm" : "x-matroska");
    if (e.codecStrings.length > 0) {
      let r = [...new Set(e.codecStrings.filter(Boolean))];
      t += `; codecs="${r.join(", ")}"`;
    }
    return t;
  };
  e.s(["buildMatroskaMimeType", 0, eR], 82465), (r = n || (n = {}))[r.None = 0] = "None", r[r.Xiph = 1] = "Xiph", r[r.FixedSize = 2] = "FixedSize", r[r.Ebml = 3] = "Ebml", (i = o || (o = {}))[i.Block = 1] = "Block", i[i.Private = 2] = "Private", i[i.Next = 4] = "Next", (a = l || (l = {}))[a.Zlib = 0] = "Zlib", a[a.Bzlib = 1] = "Bzlib", a[a.lzo1x = 2] = "lzo1x", a[a.HeaderStripping = 3] = "HeaderStripping";
  let eD = [{
    id: s.SeekHead,
    flag: "seekHeadSeen"
  }, {
    id: s.Info,
    flag: "infoSeen"
  }, {
    id: s.Tracks,
    flag: "tracksSeen"
  }, {
    id: s.Cues,
    flag: "cuesSeen"
  }];
  class eM extends e_.Demuxer {
    constructor(e) {
      super(e), this.readMetadataPromise = null, this.segments = [], this.currentSegment = null, this.currentTrack = null, this.currentCluster = null, this.currentBlock = null, this.currentBlockAdditional = null, this.currentCueTime = null, this.currentDecodingInstruction = null, this.currentTagTargetIsMovie = !0, this.currentSimpleTagName = null, this.currentAttachedFile = null, this.isWebM = !1, this.reader = e._reader;
    }
    async getTrackBackings() {
      return await this.readMetadata(), this.segments.flatMap(e => e.tracks.map(e => e.trackBacking));
    }
    async getMimeType() {
      await this.readMetadata();
      let e = await this.getTrackBackings(),
        t = await Promise.all(e.map(e => e.getDecoderConfig().then(e => e?.codec ?? null)));
      return eR({
        isWebM: this.isWebM,
        hasVideo: this.segments.some(e => e.tracks.some(e => e.info?.type === "video")),
        hasAudio: this.segments.some(e => e.tracks.some(e => e.info?.type === "audio")),
        codecStrings: t.filter(Boolean)
      });
    }
    async getMetadataTags() {
      for (let e of (await this.readMetadata(), this.segments)) e.metadataTagsCollected || (null !== this.reader.fileSize && (await this.loadSegmentMetadata(e)), e.metadataTagsCollected = !0);
      let e = {};
      for (let t of this.segments) e = {
        ...e,
        ...t.metadataTags
      };
      return e;
    }
    readMetadata() {
      return this.readMetadataPromise ??= (async () => {
        let e = 0;
        for (;;) {
          let t = this.reader.requestSliceRange(e, ep, eg);
          if (t instanceof Promise && (t = await t), !t) break;
          let r = ew(t);
          if (!r) break;
          let i = r.id,
            a = r.size,
            n = t.filePos;
          if (i === s.EBML) {
            eB(a);
            let e = this.reader.requestSlice(n, a);
            if (e instanceof Promise && (e = await e), !e) break;
            this.readContiguousElements(e);
          } else if (i === s.Segment) {
            if (await this.readSegment(n, a), void 0 === a || null === this.reader.fileSize) break;
          } else if (i === s.Cluster) {
            if (null === this.reader.fileSize) break;
            void 0 === a && (a = (await ev(this.reader, n, ec, this.reader.fileSize)).pos - n);
            let e = (0, f.last)(this.segments);
            e && (e.elementEndPos = n + a);
          }
          eB(a), e = n + a;
        }
      })();
    }
    async readSegment(e, t) {
      this.currentSegment = {
        seekHeadSeen: !1,
        infoSeen: !1,
        tracksSeen: !1,
        cuesSeen: !1,
        tagsSeen: !1,
        attachmentsSeen: !1,
        timestampScale: -1,
        timestampFactor: -1,
        duration: -1,
        seekEntries: [],
        tracks: [],
        cuePoints: [],
        dataStartPos: e,
        elementEndPos: void 0 === t ? null : e + t,
        clusterSeekStartPos: e,
        lastReadCluster: null,
        metadataTags: {},
        metadataTagsCollected: !1
      }, this.segments.push(this.currentSegment);
      let r = e;
      for (; null === this.currentSegment.elementEndPos || r < this.currentSegment.elementEndPos;) {
        let e = this.reader.requestSliceRange(r, ep, eg);
        if (e instanceof Promise && (e = await e), !e) break;
        let t = r,
          i = ew(e);
        if (!i || !el.includes(i.id) && i.id !== s.Void) {
          let e = await eC(this.reader, t, el, Math.min(this.currentSegment.elementEndPos ?? 1 / 0, t + 0xa00000));
          if (e) {
            r = e;
            continue;
          }
          break;
        }
        let {
            id: a,
            size: n
          } = i,
          o = e.filePos,
          l = eD.findIndex(e => e.id === a);
        if (-1 !== l) {
          let e = eD[l].flag;
          this.currentSegment[e] = !0, eB(n);
          let t = this.reader.requestSlice(o, n);
          t instanceof Promise && (t = await t), t && this.readContiguousElements(t);
        } else if (a === s.Tags || a === s.Attachments) {
          a === s.Tags ? this.currentSegment.tagsSeen = !0 : this.currentSegment.attachmentsSeen = !0, eB(n);
          let e = this.reader.requestSlice(o, n);
          e instanceof Promise && (e = await e), e && this.readContiguousElements(e);
        } else if (a === s.Cluster) {
          this.currentSegment.clusterSeekStartPos = t;
          break;
        }
        if (void 0 === n) break;
        r = o + n;
      }
      if (this.currentSegment.seekEntries.sort((e, t) => e.segmentPosition - t.segmentPosition), null !== this.reader.fileSize) for (let t of this.currentSegment.seekEntries) {
        let r = eD.find(e => e.id === t.id);
        if (!r || this.currentSegment[r.flag]) continue;
        let i = this.reader.requestSliceRange(e + t.segmentPosition, ep, eg);
        if (i instanceof Promise && (i = await i), !i) continue;
        let a = ew(i);
        if (!a) continue;
        let {
          id: s,
          size: n
        } = a;
        if (s !== r.id) continue;
        eB(n), this.currentSegment[r.flag] = !0;
        let o = this.reader.requestSlice(i.filePos, n);
        o instanceof Promise && (o = await o), o && this.readContiguousElements(o);
      }
      for (let e of (-1 === this.currentSegment.timestampScale && (this.currentSegment.timestampScale = 1e6, this.currentSegment.timestampFactor = 1e3), this.currentSegment.tracks)) null !== e.defaultDurationNs && (e.defaultDuration = this.currentSegment.timestampFactor * e.defaultDurationNs / 1e9);
      let i = new Map(this.currentSegment.tracks.map(e => [e.id, e]));
      for (let e of this.currentSegment.cuePoints) {
        let t = i.get(e.trackId);
        t && t.cuePoints.push(e);
      }
      for (let e of this.currentSegment.tracks) {
        e.cuePoints.sort((e, t) => e.time - t.time);
        for (let t = 0; t < e.cuePoints.length - 1; t++) {
          let r = e.cuePoints[t],
            i = e.cuePoints[t + 1];
          r.time === i.time && (e.cuePoints.splice(t + 1, 1), t--);
        }
      }
      let a = null,
        n = -1 / 0;
      for (let e of this.currentSegment.tracks) e.cuePoints.length > n && (n = e.cuePoints.length, a = e);
      for (let e of this.currentSegment.tracks) 0 === e.cuePoints.length && (e.cuePoints = a.cuePoints);
      this.currentSegment = null;
    }
    async readCluster(e, t) {
      if (t.lastReadCluster?.elementStartPos === e) return t.lastReadCluster;
      let r = this.reader.requestSliceRange(e, ep, eg);
      r instanceof Promise && (r = await r), (0, f.assert)(r);
      let i = ew(r);
      (0, f.assert)(i);
      let a = i.id;
      (0, f.assert)(a === s.Cluster);
      let o = i.size,
        l = r.filePos;
      void 0 === o && (o = (await ev(this.reader, l, ec, t.elementEndPos)).pos - l);
      let c = this.reader.requestSlice(l, o);
      c instanceof Promise && (c = await c);
      let d = {
        segment: t,
        elementStartPos: e,
        elementEndPos: l + o,
        dataStartPos: l,
        timestamp: -1,
        trackData: new Map()
      };
      for (let [, t] of (this.currentCluster = d, c && (d.elementEndPos = this.readContiguousElements(c, ec)), d.trackData)) {
        let r = t.track;
        (0, f.assert)(t.blocks.length > 0);
        let i = !1;
        for (let e = 0; e < t.blocks.length; e++) {
          let r = t.blocks[e];
          r.timestamp += d.timestamp, i ||= r.lacing !== n.None;
        }
        t.presentationTimestamps = t.blocks.map((e, t) => ({
          timestamp: e.timestamp,
          blockIndex: t
        })).sort((e, t) => e.timestamp - t.timestamp);
        for (let e = 0; e < t.presentationTimestamps.length; e++) {
          let i = t.presentationTimestamps[e],
            a = t.blocks[i.blockIndex];
          null === t.firstKeyFrameTimestamp && a.isKeyFrame && (t.firstKeyFrameTimestamp = a.timestamp), e < t.presentationTimestamps.length - 1 ? a.duration = t.presentationTimestamps[e + 1].timestamp - a.timestamp : 0 === a.duration && null != r.defaultDuration && a.lacing === n.None && (a.duration = r.defaultDuration);
        }
        i && (this.expandLacedBlocks(t.blocks, r), t.presentationTimestamps = t.blocks.map((e, t) => ({
          timestamp: e.timestamp,
          blockIndex: t
        })).sort((e, t) => e.timestamp - t.timestamp));
        let a = t.blocks[t.presentationTimestamps[0].blockIndex],
          s = t.blocks[(0, f.last)(t.presentationTimestamps).blockIndex];
        t.startTimestamp = a.timestamp, t.endTimestamp = s.timestamp + s.duration;
        let o = (0, f.binarySearchLessOrEqual)(r.clusterPositionCache, t.startTimestamp, e => e.startTimestamp);
        (-1 === o || r.clusterPositionCache[o].elementStartPos !== e) && r.clusterPositionCache.splice(o + 1, 0, {
          elementStartPos: d.elementStartPos,
          startTimestamp: t.startTimestamp
        });
      }
      return t.lastReadCluster = d, d;
    }
    getTrackDataInCluster(e, t) {
      let r = e.trackData.get(t);
      if (!r) {
        let i = e.segment.tracks.find(e => e.id === t);
        if (!i) return null;
        r = {
          track: i,
          startTimestamp: 0,
          endTimestamp: 0,
          firstKeyFrameTimestamp: null,
          blocks: [],
          presentationTimestamps: []
        }, e.trackData.set(t, r);
      }
      return r;
    }
    expandLacedBlocks(e, t) {
      for (let r = 0; r < e.length; r++) {
        let i = e[r];
        if (i.lacing === n.None) continue;
        i.decoded || (i.data = this.decodeBlockData(t, i.data), i.decoded = !0);
        let a = b.FileSlice.tempFromBytes(i.data),
          s = [],
          o = (0, b.readU8)(a) + 1;
        switch (i.lacing) {
          case n.Xiph:
            {
              let e = 0;
              for (let t = 0; t < o - 1; t++) {
                let t = 0;
                for (; a.bufferPos < a.length;) {
                  let r = (0, b.readU8)(a);
                  if (t += r, r < 255) {
                    s.push(t), e += t;
                    break;
                  }
                }
              }
              s.push(a.length - (a.bufferPos + e));
            }
            break;
          case n.FixedSize:
            {
              let e = Math.floor((a.length - 1) / o);
              for (let t = 0; t < o; t++) s.push(e);
            }
            break;
          case n.Ebml:
            {
              let e = ek(a);
              (0, f.assert)(null !== e);
              let t = e;
              s.push(t);
              let r = t;
              for (let e = 1; e < o - 1; e++) {
                let e = a.bufferPos,
                  i = ek(a);
                (0, f.assert)(null !== i), t += i - ((1 << 7 * (a.bufferPos - e) - 1) - 1), s.push(t), r += t;
              }
              s.push(a.length - (a.bufferPos + r));
            }
            break;
          default:
            (0, f.assert)(!1);
        }
        (0, f.assert)(s.length === o), e.splice(r, 1);
        let l = i.duration || o * (t.defaultDuration ?? 0);
        for (let t = 0; t < o; t++) {
          let c = s[t],
            d = (0, b.readBytes)(a, c),
            u = i.timestamp + l * t / o,
            h = l / o;
          e.splice(r + t, 0, {
            timestamp: u,
            duration: h,
            isKeyFrame: i.isKeyFrame,
            data: d,
            lacing: n.None,
            decoded: !0,
            postProcessed: !1,
            mainAdditional: i.mainAdditional
          });
        }
        r += o, r--;
      }
    }
    async loadSegmentMetadata(e) {
      for (let t of e.seekEntries) {
        if ((t.id !== s.Tags || e.tagsSeen) && (t.id !== s.Attachments || e.attachmentsSeen)) continue;
        let r = this.reader.requestSliceRange(e.dataStartPos + t.segmentPosition, ep, eg);
        if (r instanceof Promise && (r = await r), !r) continue;
        let i = ew(r);
        if (!i || i.id !== t.id) continue;
        let {
          size: a
        } = i;
        eB(a), (0, f.assert)(!this.currentSegment), this.currentSegment = e;
        let n = this.reader.requestSlice(r.filePos, a);
        n instanceof Promise && (n = await n), n && this.readContiguousElements(n), this.currentSegment = null, t.id === s.Tags ? e.tagsSeen = !0 : t.id === s.Attachments && (e.attachmentsSeen = !0);
      }
    }
    readContiguousElements(e, t) {
      for (; e.remainingLength >= ep;) {
        let r = e.filePos;
        if (!this.traverseElement(e, t)) return r;
      }
      return e.filePos;
    }
    traverseElement(e, t) {
      let r = ew(e);
      if (!r || t && t.includes(r.id)) return !1;
      let {
          id: i,
          size: a
        } = r,
        n = e.filePos;
      switch (eB(a), i) {
        case s.DocType:
          this.isWebM = "webm" === eI(e, a);
          break;
        case s.Seek:
          {
            if (!this.currentSegment) break;
            let t = {
              id: -1,
              segmentPosition: -1
            };
            this.currentSegment.seekEntries.push(t), this.readContiguousElements(e.slice(n, a)), (-1 === t.id || -1 === t.segmentPosition) && this.currentSegment.seekEntries.pop();
          }
          break;
        case s.SeekID:
          {
            let t = this.currentSegment?.seekEntries[this.currentSegment.seekEntries.length - 1];
            if (!t) break;
            t.id = ey(e, a);
          }
          break;
        case s.SeekPosition:
          {
            let t = this.currentSegment?.seekEntries[this.currentSegment.seekEntries.length - 1];
            if (!t) break;
            t.segmentPosition = ey(e, a);
          }
          break;
        case s.TimestampScale:
          if (!this.currentSegment) break;
          this.currentSegment.timestampScale = ey(e, a), this.currentSegment.timestampFactor = 1e9 / this.currentSegment.timestampScale;
          break;
        case s.Duration:
          if (!this.currentSegment) break;
          this.currentSegment.duration = eP(e, a);
          break;
        case s.TrackEntry:
          if (!this.currentSegment || (this.currentTrack = {
            id: -1,
            segment: this.currentSegment,
            demuxer: this,
            clusterPositionCache: [],
            cuePoints: [],
            disposition: {
              ...g.DEFAULT_TRACK_DISPOSITION,
              primary: !1
            },
            trackBacking: null,
            codecId: null,
            codecPrivate: null,
            defaultDuration: null,
            defaultDurationNs: null,
            name: null,
            languageCode: "eng",
            hasLanguageBcp47: !1,
            decodingInstructions: [],
            info: null
          }, this.readContiguousElements(e.slice(n, a)), !this.currentTrack)) break;
          if (this.currentTrack.decodingInstructions.some(e => e.data?.type !== "decompress" || e.scope !== o.Block || e.data.algorithm !== l.HeaderStripping) && (L.Logging._warn(`Track #${this.currentTrack.id} has an unsupported content encoding; dropping.`), this.currentTrack = null), this.currentTrack && -1 !== this.currentTrack.id && this.currentTrack.codecId && this.currentTrack.info) {
            let e = this.currentTrack.codecId.indexOf("/"),
              t = -1 === e ? this.currentTrack.codecId : this.currentTrack.codecId.slice(0, e);
            if ("video" === this.currentTrack.info.type && -1 !== this.currentTrack.info.width && -1 !== this.currentTrack.info.height) {
              if (this.currentTrack.info.squarePixelWidth = this.currentTrack.info.width, this.currentTrack.info.squarePixelHeight = this.currentTrack.info.height, null !== this.currentTrack.info.displayWidth && null !== this.currentTrack.info.displayHeight) {
                let e = this.currentTrack.info.displayWidth * this.currentTrack.info.height,
                  t = this.currentTrack.info.displayHeight * this.currentTrack.info.width;
                e > 0 && t > 0 && (e > t ? this.currentTrack.info.squarePixelWidth = Math.round(this.currentTrack.info.width * e / t) : this.currentTrack.info.squarePixelHeight = Math.round(this.currentTrack.info.height * t / e));
              }
              if (this.currentTrack.codecId === ex.avc) this.currentTrack.info.codec = "avc", this.currentTrack.info.codecDescription = this.currentTrack.codecPrivate;else if (this.currentTrack.codecId === ex.hevc) this.currentTrack.info.codec = "hevc", this.currentTrack.info.codecDescription = this.currentTrack.codecPrivate;else if (t === ex.vp8) this.currentTrack.info.codec = "vp8";else if (t === ex.vp9) this.currentTrack.info.codec = "vp9";else if (t === ex.av1) this.currentTrack.info.codec = "av1";else if (t === ex.prores) {
                let e = this.currentTrack.codecPrivate ? f.textDecoder.decode(this.currentTrack.codecPrivate) : "";
                d.PRORES_FOURCCS.includes(e) && (this.currentTrack.info.codec = "prores", this.currentTrack.info.proresFormat = e);
              }
              let e = this.currentTrack;
              this.currentTrack.trackBacking = new eU(e), this.currentSegment.tracks.push(this.currentTrack);
            } else if ("audio" === this.currentTrack.info.type) {
              t === ex.aac ? (this.currentTrack.info.codec = "aac", this.currentTrack.info.aacCodecInfo = {
                isMpeg2: this.currentTrack.codecId.includes("MPEG2"),
                objectType: null
              }, this.currentTrack.info.codecDescription = this.currentTrack.codecPrivate) : this.currentTrack.codecId === ex.mp3 ? this.currentTrack.info.codec = "mp3" : t === ex.opus ? (this.currentTrack.info.codec = "opus", this.currentTrack.info.codecDescription = this.currentTrack.codecPrivate, this.currentTrack.info.sampleRate = d.OPUS_SAMPLE_RATE) : t === ex.vorbis ? (this.currentTrack.info.codec = "vorbis", this.currentTrack.info.codecDescription = this.currentTrack.codecPrivate) : t === ex.flac ? (this.currentTrack.info.codec = "flac", this.currentTrack.info.codecDescription = this.currentTrack.codecPrivate) : t === ex.ac3 ? (this.currentTrack.info.codec = "ac3", this.currentTrack.info.codecDescription = this.currentTrack.codecPrivate) : t === ex.eac3 ? (this.currentTrack.info.codec = "eac3", this.currentTrack.info.codecDescription = this.currentTrack.codecPrivate) : "A_PCM/INT/LIT" === this.currentTrack.codecId ? 8 === this.currentTrack.info.bitDepth ? this.currentTrack.info.codec = "pcm-u8" : 16 === this.currentTrack.info.bitDepth ? this.currentTrack.info.codec = "pcm-s16" : 24 === this.currentTrack.info.bitDepth ? this.currentTrack.info.codec = "pcm-s24" : 32 === this.currentTrack.info.bitDepth && (this.currentTrack.info.codec = "pcm-s32") : "A_PCM/INT/BIG" === this.currentTrack.codecId ? 8 === this.currentTrack.info.bitDepth ? this.currentTrack.info.codec = "pcm-u8" : 16 === this.currentTrack.info.bitDepth ? this.currentTrack.info.codec = "pcm-s16be" : 24 === this.currentTrack.info.bitDepth ? this.currentTrack.info.codec = "pcm-s24be" : 32 === this.currentTrack.info.bitDepth && (this.currentTrack.info.codec = "pcm-s32be") : "A_PCM/FLOAT/IEEE" === this.currentTrack.codecId && (32 === this.currentTrack.info.bitDepth ? this.currentTrack.info.codec = "pcm-f32" : 64 === this.currentTrack.info.bitDepth && (this.currentTrack.info.codec = "pcm-f64"));
              let e = this.currentTrack;
              this.currentTrack.trackBacking = new eO(e), this.currentSegment.tracks.push(this.currentTrack);
            }
          }
          this.currentTrack = null;
          break;
        case s.TrackNumber:
          if (!this.currentTrack) break;
          this.currentTrack.id = ey(e, a);
          break;
        case s.TrackType:
          {
            if (!this.currentTrack) break;
            let t = ey(e, a);
            1 === t ? this.currentTrack.info = {
              type: "video",
              width: -1,
              height: -1,
              displayWidth: null,
              displayHeight: null,
              displayUnit: null,
              squarePixelWidth: -1,
              squarePixelHeight: -1,
              rotation: 0,
              codec: null,
              codecDescription: null,
              colorSpace: null,
              alphaMode: !1,
              proresFormat: null
            } : 2 === t && (this.currentTrack.info = {
              type: "audio",
              numberOfChannels: 1,
              sampleRate: 8e3,
              bitDepth: -1,
              codec: null,
              codecDescription: null,
              aacCodecInfo: null
            });
          }
          break;
        case s.FlagEnabled:
          if (!this.currentTrack) break;
          ey(e, a) || (this.currentTrack = null);
          break;
        case s.FlagDefault:
          if (!this.currentTrack) break;
          this.currentTrack.disposition.default = !!ey(e, a);
          break;
        case s.FlagForced:
          if (!this.currentTrack) break;
          this.currentTrack.disposition.forced = !!ey(e, a);
          break;
        case s.FlagOriginal:
          if (!this.currentTrack) break;
          this.currentTrack.disposition.original = !!ey(e, a);
          break;
        case s.FlagHearingImpaired:
          if (!this.currentTrack) break;
          this.currentTrack.disposition.hearingImpaired = !!ey(e, a);
          break;
        case s.FlagVisualImpaired:
          if (!this.currentTrack) break;
          this.currentTrack.disposition.visuallyImpaired = !!ey(e, a);
          break;
        case s.FlagCommentary:
          if (!this.currentTrack) break;
          this.currentTrack.disposition.commentary = !!ey(e, a);
          break;
        case s.CodecID:
          if (!this.currentTrack) break;
          this.currentTrack.codecId = eI(e, a);
          break;
        case s.CodecPrivate:
          if (!this.currentTrack) break;
          this.currentTrack.codecPrivate = (0, b.readBytes)(e, a);
          break;
        case s.DefaultDuration:
          if (!this.currentTrack) break;
          this.currentTrack.defaultDurationNs = ey(e, a);
          break;
        case s.Name:
          if (!this.currentTrack) break;
          this.currentTrack.name = eE(e, a);
          break;
        case s.Language:
          if (!this.currentTrack || this.currentTrack.hasLanguageBcp47) break;
          this.currentTrack.languageCode = eI(e, a), (0, f.isIso639Dash2LanguageCode)(this.currentTrack.languageCode) || (this.currentTrack.languageCode = f.UNDETERMINED_LANGUAGE);
          break;
        case s.LanguageBCP47:
          {
            if (!this.currentTrack) break;
            let t = eI(e, a).split("-")[0];
            t ? this.currentTrack.languageCode = t : this.currentTrack.languageCode = f.UNDETERMINED_LANGUAGE, this.currentTrack.hasLanguageBcp47 = !0;
          }
          break;
        case s.Video:
          if (this.currentTrack?.info?.type !== "video") break;
          this.readContiguousElements(e.slice(n, a));
          break;
        case s.PixelWidth:
          if (this.currentTrack?.info?.type !== "video") break;
          this.currentTrack.info.width = ey(e, a);
          break;
        case s.PixelHeight:
          if (this.currentTrack?.info?.type !== "video") break;
          this.currentTrack.info.height = ey(e, a);
          break;
        case s.DisplayWidth:
          if (this.currentTrack?.info?.type !== "video") break;
          this.currentTrack.info.displayWidth = ey(e, a);
          break;
        case s.DisplayHeight:
          if (this.currentTrack?.info?.type !== "video") break;
          this.currentTrack.info.displayHeight = ey(e, a);
          break;
        case s.DisplayUnit:
          if (this.currentTrack?.info?.type !== "video") break;
          this.currentTrack.info.displayUnit = ey(e, a);
          break;
        case s.AlphaMode:
          if (this.currentTrack?.info?.type !== "video") break;
          this.currentTrack.info.alphaMode = 1 === ey(e, a);
          break;
        case s.Colour:
          if (this.currentTrack?.info?.type !== "video") break;
          this.currentTrack.info.colorSpace = {}, this.readContiguousElements(e.slice(n, a));
          break;
        case s.MatrixCoefficients:
          {
            if (this.currentTrack?.info?.type !== "video" || !this.currentTrack.info.colorSpace) break;
            let t = ey(e, a),
              r = f.MATRIX_COEFFICIENTS_MAP_INVERSE[t] ?? null;
            this.currentTrack.info.colorSpace.matrix = r;
          }
          break;
        case s.Range:
          if (this.currentTrack?.info?.type !== "video" || !this.currentTrack.info.colorSpace) break;
          this.currentTrack.info.colorSpace.fullRange = 2 === ey(e, a);
          break;
        case s.TransferCharacteristics:
          {
            if (this.currentTrack?.info?.type !== "video" || !this.currentTrack.info.colorSpace) break;
            let t = ey(e, a),
              r = f.TRANSFER_CHARACTERISTICS_MAP_INVERSE[t] ?? null;
            this.currentTrack.info.colorSpace.transfer = r;
          }
          break;
        case s.Primaries:
          {
            if (this.currentTrack?.info?.type !== "video" || !this.currentTrack.info.colorSpace) break;
            let t = ey(e, a),
              r = f.COLOR_PRIMARIES_MAP_INVERSE[t] ?? null;
            this.currentTrack.info.colorSpace.primaries = r;
          }
          break;
        case s.Projection:
          if (this.currentTrack?.info?.type !== "video") break;
          this.readContiguousElements(e.slice(n, a));
          break;
        case s.ProjectionPoseRoll:
          {
            if (this.currentTrack?.info?.type !== "video") break;
            let t = eP(e, a);
            try {
              this.currentTrack.info.rotation = (0, f.normalizeRotation)(-t);
            } catch {}
          }
          break;
        case s.Audio:
          if (this.currentTrack?.info?.type !== "audio") break;
          this.readContiguousElements(e.slice(n, a));
          break;
        case s.SamplingFrequency:
          if (this.currentTrack?.info?.type !== "audio") break;
          this.currentTrack.info.sampleRate = eP(e, a);
          break;
        case s.Channels:
          if (this.currentTrack?.info?.type !== "audio") break;
          this.currentTrack.info.numberOfChannels = ey(e, a);
          break;
        case s.BitDepth:
          if (this.currentTrack?.info?.type !== "audio") break;
          this.currentTrack.info.bitDepth = ey(e, a);
          break;
        case s.CuePoint:
          if (!this.currentSegment) break;
          this.readContiguousElements(e.slice(n, a)), this.currentCueTime = null;
          break;
        case s.CueTime:
          this.currentCueTime = ey(e, a);
          break;
        case s.CueTrackPositions:
          {
            if (null === this.currentCueTime) break;
            (0, f.assert)(this.currentSegment);
            let t = {
              time: this.currentCueTime,
              trackId: -1,
              clusterPosition: -1
            };
            this.currentSegment.cuePoints.push(t), this.readContiguousElements(e.slice(n, a)), (-1 === t.trackId || -1 === t.clusterPosition) && this.currentSegment.cuePoints.pop();
          }
          break;
        case s.CueTrack:
          {
            let t = this.currentSegment?.cuePoints[this.currentSegment.cuePoints.length - 1];
            if (!t) break;
            t.trackId = ey(e, a);
          }
          break;
        case s.CueClusterPosition:
          {
            let t = this.currentSegment?.cuePoints[this.currentSegment.cuePoints.length - 1];
            if (!t) break;
            (0, f.assert)(this.currentSegment), t.clusterPosition = this.currentSegment.dataStartPos + ey(e, a);
          }
          break;
        case s.Timestamp:
          if (!this.currentCluster) break;
          this.currentCluster.timestamp = ey(e, a);
          break;
        case s.SimpleBlock:
          {
            if (!this.currentCluster) break;
            let t = ek(e);
            if (null === t) break;
            let r = this.getTrackDataInCluster(this.currentCluster, t);
            if (!r) break;
            let i = (0, b.readI16Be)(e),
              s = (0, b.readU8)(e),
              o = !!(128 & s);
            r.track.info?.type === "audio" && r.track.info.codec && (o = !0);
            let l = (0, b.readBytes)(e, a - (e.filePos - n)),
              c = r.track.decodingInstructions.length > 0;
            r.blocks.push({
              timestamp: i,
              duration: 0,
              isKeyFrame: o,
              data: l,
              lacing: s >> 1 & 3,
              decoded: !c,
              postProcessed: !1,
              mainAdditional: null
            });
          }
          break;
        case s.BlockGroup:
          if (!this.currentCluster) break;
          this.readContiguousElements(e.slice(n, a)), this.currentBlock = null;
          break;
        case s.Block:
          {
            if (!this.currentCluster) break;
            let t = ek(e);
            if (null === t) break;
            let r = this.getTrackDataInCluster(this.currentCluster, t);
            if (!r) break;
            let i = (0, b.readI16Be)(e),
              s = (0, b.readU8)(e),
              o = (0, b.readBytes)(e, a - (e.filePos - n)),
              l = r.track.decodingInstructions.length > 0;
            this.currentBlock = {
              timestamp: i,
              duration: 0,
              isKeyFrame: !0,
              data: o,
              lacing: s >> 1 & 3,
              decoded: !l,
              postProcessed: !1,
              mainAdditional: null
            }, r.blocks.push(this.currentBlock);
          }
          break;
        case s.BlockAdditions:
          this.readContiguousElements(e.slice(n, a));
          break;
        case s.BlockMore:
          if (!this.currentBlock) break;
          this.currentBlockAdditional = {
            addId: 1,
            data: null
          }, this.readContiguousElements(e.slice(n, a)), this.currentBlockAdditional.data && 1 === this.currentBlockAdditional.addId && (this.currentBlock.mainAdditional = this.currentBlockAdditional.data), this.currentBlockAdditional = null;
          break;
        case s.BlockAdditional:
          if (!this.currentBlockAdditional) break;
          this.currentBlockAdditional.data = (0, b.readBytes)(e, a);
          break;
        case s.BlockAddID:
          if (!this.currentBlockAdditional) break;
          this.currentBlockAdditional.addId = ey(e, a);
          break;
        case s.BlockDuration:
          if (!this.currentBlock) break;
          this.currentBlock.duration = ey(e, a);
          break;
        case s.ReferenceBlock:
          if (!this.currentBlock) break;
          this.currentBlock.isKeyFrame = !1;
          break;
        case s.Tag:
          this.currentTagTargetIsMovie = !0, this.readContiguousElements(e.slice(n, a));
          break;
        case s.Targets:
          this.readContiguousElements(e.slice(n, a));
          break;
        case s.TargetTypeValue:
          50 !== ey(e, a) && (this.currentTagTargetIsMovie = !1);
          break;
        case s.TagTrackUID:
        case s.TagEditionUID:
        case s.TagChapterUID:
        case s.TagAttachmentUID:
          this.currentTagTargetIsMovie = !1;
          break;
        case s.SimpleTag:
          if (!this.currentTagTargetIsMovie) break;
          this.currentSimpleTagName = null, this.readContiguousElements(e.slice(n, a));
          break;
        case s.TagName:
          this.currentSimpleTagName = eE(e, a);
          break;
        case s.TagString:
          {
            if (!this.currentSimpleTagName) break;
            let t = eE(e, a);
            this.processTagValue(this.currentSimpleTagName, t);
          }
          break;
        case s.TagBinary:
          {
            if (!this.currentSimpleTagName) break;
            let t = (0, b.readBytes)(e, a);
            this.processTagValue(this.currentSimpleTagName, t);
          }
          break;
        case s.AttachedFile:
          {
            if (!this.currentSegment) break;
            this.currentAttachedFile = {
              fileUid: null,
              fileName: null,
              fileMediaType: null,
              fileData: null,
              fileDescription: null
            }, this.readContiguousElements(e.slice(n, a));
            let t = this.currentSegment.metadataTags;
            if (this.currentAttachedFile.fileUid && this.currentAttachedFile.fileData && (t.raw ??= {}, t.raw[this.currentAttachedFile.fileUid.toString()] = new g.AttachedFile(this.currentAttachedFile.fileData, this.currentAttachedFile.fileMediaType ?? void 0, this.currentAttachedFile.fileName ?? void 0, this.currentAttachedFile.fileDescription ?? void 0)), this.currentAttachedFile.fileMediaType?.startsWith("image/") && this.currentAttachedFile.fileData) {
              let e = this.currentAttachedFile.fileName,
                r = "unknown";
              if (e) {
                let t = e.toLowerCase();
                t.startsWith("cover.") ? r = "coverFront" : t.startsWith("back.") && (r = "coverBack");
              }
              t.images ??= [], t.images.push({
                data: this.currentAttachedFile.fileData,
                mimeType: this.currentAttachedFile.fileMediaType,
                kind: r,
                name: this.currentAttachedFile.fileName ?? void 0,
                description: this.currentAttachedFile.fileDescription ?? void 0
              });
            }
            this.currentAttachedFile = null;
          }
          break;
        case s.FileUID:
          if (!this.currentAttachedFile) break;
          this.currentAttachedFile.fileUid = eA(e, a);
          break;
        case s.FileName:
          if (!this.currentAttachedFile) break;
          this.currentAttachedFile.fileName = eE(e, a);
          break;
        case s.FileMediaType:
          if (!this.currentAttachedFile) break;
          this.currentAttachedFile.fileMediaType = eI(e, a);
          break;
        case s.FileData:
          if (!this.currentAttachedFile) break;
          this.currentAttachedFile.fileData = (0, b.readBytes)(e, a);
          break;
        case s.FileDescription:
          if (!this.currentAttachedFile) break;
          this.currentAttachedFile.fileDescription = eE(e, a);
          break;
        case s.ContentEncodings:
          if (!this.currentTrack) break;
          this.readContiguousElements(e.slice(n, a)), this.currentTrack.decodingInstructions.sort((e, t) => t.order - e.order);
          break;
        case s.ContentEncoding:
          this.currentDecodingInstruction = {
            order: 0,
            scope: o.Block,
            data: null
          }, this.readContiguousElements(e.slice(n, a)), this.currentDecodingInstruction.data && this.currentTrack.decodingInstructions.push(this.currentDecodingInstruction), this.currentDecodingInstruction = null;
          break;
        case s.ContentEncodingOrder:
          if (!this.currentDecodingInstruction) break;
          this.currentDecodingInstruction.order = ey(e, a);
          break;
        case s.ContentEncodingScope:
          if (!this.currentDecodingInstruction) break;
          this.currentDecodingInstruction.scope = ey(e, a);
          break;
        case s.ContentCompression:
          if (!this.currentDecodingInstruction) break;
          this.currentDecodingInstruction.data = {
            type: "decompress",
            algorithm: l.Zlib,
            settings: null
          }, this.readContiguousElements(e.slice(n, a));
          break;
        case s.ContentCompAlgo:
          if (this.currentDecodingInstruction?.data?.type !== "decompress") break;
          this.currentDecodingInstruction.data.algorithm = ey(e, a);
          break;
        case s.ContentCompSettings:
          if (this.currentDecodingInstruction?.data?.type !== "decompress") break;
          this.currentDecodingInstruction.data.settings = (0, b.readBytes)(e, a);
          break;
        case s.ContentEncryption:
          if (!this.currentDecodingInstruction) break;
          this.currentDecodingInstruction.data = {
            type: "decrypt"
          };
      }
      return e.filePos = n + a, !0;
    }
    decodeBlockData(e, t) {
      (0, f.assert)(e.decodingInstructions.length > 0);
      let r = t;
      for (let t of e.decodingInstructions) if ((0, f.assert)(t.data), "decompress" === t.data.type && t.data.algorithm === l.HeaderStripping && t.data.settings && t.data.settings.length > 0) {
        let e = t.data.settings,
          i = new Uint8Array(e.length + r.length);
        i.set(e, 0), i.set(r, e.length), r = i;
      }
      return r;
    }
    processTagValue(e, t) {
      if (!this.currentSegment?.metadataTags) return;
      let r = this.currentSegment.metadataTags;
      if (r.raw ??= {}, r.raw[e] ??= t, "string" == typeof t) switch (e.toLowerCase()) {
        case "title":
          r.title ??= t;
          break;
        case "description":
          r.description ??= t;
          break;
        case "artist":
          r.artist ??= t;
          break;
        case "album":
          r.album ??= t;
          break;
        case "album_artist":
          r.albumArtist ??= t;
          break;
        case "genre":
          r.genre ??= t;
          break;
        case "comment":
          r.comment ??= t;
          break;
        case "lyrics":
          r.lyrics ??= t;
          break;
        case "date":
          {
            let e = new Date(t);
            Number.isNaN(e.getTime()) || (r.date ??= e);
          }
          break;
        case "track_number":
        case "part_number":
          {
            let e = t.split("/"),
              i = Number.parseInt(e[0], 10),
              a = e[1] && Number.parseInt(e[1], 10);
            Number.isInteger(i) && i > 0 && (r.trackNumber ??= i), a && Number.isInteger(a) && a > 0 && (r.tracksTotal ??= a);
          }
          break;
        case "disc_number":
        case "disc":
          {
            let e = t.split("/"),
              i = Number.parseInt(e[0], 10),
              a = e[1] && Number.parseInt(e[1], 10);
            Number.isInteger(i) && i > 0 && (r.discNumber ??= i), a && Number.isInteger(a) && a > 0 && (r.discsTotal ??= a);
          }
      }
    }
  }
  class eF {
    constructor(e) {
      this.internalTrack = e, this.packetToClusterLocation = new WeakMap();
    }
    getId() {
      return this.internalTrack.id;
    }
    getNumber() {
      let e = this.internalTrack.demuxer,
        t = this.internalTrack.trackBacking.getType(),
        r = 0;
      for (let i of e.segments) for (let e of i.tracks) if (e.trackBacking.getType() === t && r++, e === this.internalTrack) break;
      return r;
    }
    getCodec() {
      throw Error("Not implemented on base class.");
    }
    getInternalCodecId() {
      return this.internalTrack.codecId;
    }
    getName() {
      return this.internalTrack.name;
    }
    getLanguageCode() {
      return this.internalTrack.languageCode;
    }
    getTimeResolution() {
      return this.internalTrack.segment.timestampFactor;
    }
    isRelativeToUnixEpoch() {
      return !1;
    }
    getUnixTimeForTimestamp() {
      return null;
    }
    getDisposition() {
      return this.internalTrack.disposition;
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
      let e = this.internalTrack.segment;
      if (e.duration <= 0) return null;
      let t = e.duration / e.timestampFactor,
        r = await this.getFirstPacket({
          metadataOnly: !0
        });
      return t + (r?.timestamp ?? 0);
    }
    async getLiveRefreshInterval() {
      return null;
    }
    async getFirstPacket(e) {
      return this.performClusterLookup(null, e => e.trackData.get(this.internalTrack.id) ? {
        blockIndex: 0,
        correctBlockFound: !0
      } : {
        blockIndex: -1,
        correctBlockFound: !1
      }, -1 / 0, 1 / 0, e);
    }
    intoTimescale(e) {
      return (0, f.roundIfAlmostInteger)(e * this.internalTrack.segment.timestampFactor);
    }
    async getPacket(e, t) {
      let r = this.intoTimescale(e);
      return this.performClusterLookup(null, e => {
        let t = e.trackData.get(this.internalTrack.id);
        if (!t) return {
          blockIndex: -1,
          correctBlockFound: !1
        };
        let i = (0, f.binarySearchLessOrEqual)(t.presentationTimestamps, r, e => e.timestamp);
        return {
          blockIndex: -1 !== i ? t.presentationTimestamps[i].blockIndex : -1,
          correctBlockFound: -1 !== i && r < t.endTimestamp
        };
      }, r, r, t);
    }
    async getNextPacket(e, t) {
      let r = this.packetToClusterLocation.get(e);
      if (void 0 === r) throw Error("Packet was not created from this track.");
      return this.performClusterLookup(r.cluster, e => {
        if (e === r.cluster) {
          let t = e.trackData.get(this.internalTrack.id);
          if (r.blockIndex + 1 < t.blocks.length) return {
            blockIndex: r.blockIndex + 1,
            correctBlockFound: !0
          };
        } else if (e.trackData.get(this.internalTrack.id)) return {
          blockIndex: 0,
          correctBlockFound: !0
        };
        return {
          blockIndex: -1,
          correctBlockFound: !1
        };
      }, -1 / 0, 1 / 0, t);
    }
    async getKeyPacket(e, t) {
      let r = this.intoTimescale(e);
      return this.performClusterLookup(null, e => {
        let t = e.trackData.get(this.internalTrack.id);
        if (!t) return {
          blockIndex: -1,
          correctBlockFound: !1
        };
        let i = (0, f.findLastIndex)(t.presentationTimestamps, e => t.blocks[e.blockIndex].isKeyFrame && e.timestamp <= r);
        return {
          blockIndex: -1 !== i ? t.presentationTimestamps[i].blockIndex : -1,
          correctBlockFound: -1 !== i && r < t.endTimestamp
        };
      }, r, r, t);
    }
    async getNextKeyPacket(e, t) {
      let r = this.packetToClusterLocation.get(e);
      if (void 0 === r) throw Error("Packet was not created from this track.");
      return this.performClusterLookup(r.cluster, e => {
        if (e === r.cluster) {
          let t = e.trackData.get(this.internalTrack.id).blocks.findIndex((e, t) => e.isKeyFrame && t > r.blockIndex);
          if (-1 !== t) return {
            blockIndex: t,
            correctBlockFound: !0
          };
        } else {
          let t = e.trackData.get(this.internalTrack.id);
          if (t && null !== t.firstKeyFrameTimestamp) {
            let e = t.blocks.findIndex(e => e.isKeyFrame);
            return (0, f.assert)(-1 !== e), {
              blockIndex: e,
              correctBlockFound: !0
            };
          }
        }
        return {
          blockIndex: -1,
          correctBlockFound: !1
        };
      }, -1 / 0, 1 / 0, t);
    }
    async fetchPacketInCluster(e, t, r) {
      if (-1 === t) return null;
      let i = e.trackData.get(this.internalTrack.id).blocks[t];
      if ((0, f.assert)(i), i.decoded || (i.data = this.internalTrack.demuxer.decodeBlockData(this.internalTrack, i.data), i.decoded = !0), !i.postProcessed) {
        if (this.internalTrack.info?.codec === "prores" && !(i.data.length >= 8 && 105 === i.data[4] && 99 === i.data[5] && 112 === i.data[6] && 102 === i.data[7])) {
          let e = new Uint8Array(i.data.length + 8);
          (0, f.toDataView)(e).setUint32(0, e.length, !1), e[4] = 105, e[5] = 99, e[6] = 112, e[7] = 102, e.set(i.data, 8), i.data = e;
        }
        i.postProcessed = !0;
      }
      let a = r.metadataOnly ? m.PLACEHOLDER_DATA : i.data,
        s = i.timestamp / this.internalTrack.segment.timestampFactor,
        n = i.duration / this.internalTrack.segment.timestampFactor,
        o = {};
      i.mainAdditional && this.internalTrack.info?.type === "video" && this.internalTrack.info.alphaMode && (o.alpha = r.metadataOnly ? m.PLACEHOLDER_DATA : i.mainAdditional, o.alphaByteLength = i.mainAdditional.byteLength);
      let l = new m.EncodedPacket(a, i.isKeyFrame ? "key" : "delta", s, n, e.dataStartPos + t, i.data.byteLength, o);
      return this.packetToClusterLocation.set(l, {
        cluster: e,
        blockIndex: t
      }), l;
    }
    async performClusterLookup(e, t, r, i, a) {
      let n,
        {
          demuxer: o,
          segment: l
        } = this.internalTrack,
        c = null,
        d = null,
        u = -1;
      if (e) {
        let {
          blockIndex: r,
          correctBlockFound: i
        } = t(e);
        if (i) return this.fetchPacketInCluster(e, r, a);
        -1 !== r && (d = e, u = r);
      }
      let h = (0, f.binarySearchLessOrEqual)(this.internalTrack.cuePoints, r, e => e.time),
        m = -1 !== h ? this.internalTrack.cuePoints[h] : null,
        p = (0, f.binarySearchLessOrEqual)(this.internalTrack.clusterPositionCache, r, e => e.startTimestamp),
        g = -1 !== p ? this.internalTrack.clusterPositionCache[p] : null,
        b = Math.max(m?.clusterPosition ?? 0, g?.elementStartPos ?? 0) || null;
      for (e ? null === b || e.elementStartPos >= b ? (n = e.elementEndPos, c = e) : n = b : n = b ?? l.clusterSeekStartPos; null === l.elementEndPos || n <= l.elementEndPos - ep;) {
        if (c) {
          let e = c.trackData.get(this.internalTrack.id);
          if (e && e.startTimestamp > i) break;
        }
        let e = o.reader.requestSliceRange(n, ep, eg);
        if (e instanceof Promise && (e = await e), !e) break;
        let r = n,
          h = ew(e);
        if (!h || !el.includes(h.id) && h.id !== s.Void) {
          let e = await eC(o.reader, r, el, Math.min(l.elementEndPos ?? 1 / 0, r + 0xa00000));
          if (e) {
            n = e;
            continue;
          }
          break;
        }
        let m = h.id,
          p = h.size,
          g = e.filePos;
        if (m === s.Cluster) {
          p = (c = await o.readCluster(r, l)).elementEndPos - g;
          let {
            blockIndex: e,
            correctBlockFound: i
          } = t(c);
          if (i) return this.fetchPacketInCluster(c, e, a);
          -1 !== e && (d = c, u = e);
        }
        void 0 === p && ((0, f.assert)(m !== s.Cluster), p = (await ev(o.reader, g, ec, l.elementEndPos)).pos - g);
        let b = g + p;
        if (null === l.elementEndPos) {
          let e = o.reader.requestSliceRange(b, ep, eg);
          if (e instanceof Promise && (e = await e), !e) break;
          if (eT(e) === s.Segment) {
            l.elementEndPos = b;
            break;
          }
        }
        n = b;
      }
      if (m && (!d || d.elementStartPos < m.clusterPosition)) {
        let e = this.internalTrack.cuePoints[h - 1];
        (0, f.assert)(!e || e.time < m.time);
        let r = e?.time ?? -1 / 0;
        return this.performClusterLookup(null, t, r, i, a);
      }
      return d ? this.fetchPacketInCluster(d, u, a) : null;
    }
  }
  class eU extends eF {
    constructor(e) {
      super(e), this.decoderConfigPromise = null, this.internalTrack = e;
    }
    getType() {
      return "video";
    }
    getCodec() {
      return this.internalTrack.info.codec;
    }
    getCodedWidth() {
      return this.internalTrack.info.width;
    }
    getCodedHeight() {
      return this.internalTrack.info.height;
    }
    getSquarePixelWidth() {
      return this.internalTrack.info.squarePixelWidth;
    }
    getSquarePixelHeight() {
      return this.internalTrack.info.squarePixelHeight;
    }
    getRotation() {
      return this.internalTrack.info.rotation;
    }
    async getColorSpace() {
      return {
        primaries: this.internalTrack.info.colorSpace?.primaries,
        transfer: this.internalTrack.info.colorSpace?.transfer,
        matrix: this.internalTrack.info.colorSpace?.matrix,
        fullRange: this.internalTrack.info.colorSpace?.fullRange
      };
    }
    async canBeTransparent() {
      return this.internalTrack.info.alphaMode || "prores" === this.internalTrack.info.codec && ("ap4h" === this.internalTrack.info.proresFormat || "ap4x" === this.internalTrack.info.proresFormat);
    }
    async getDecoderConfig() {
      return this.internalTrack.info.codec ? this.decoderConfigPromise ??= (async () => {
        let e = null;
        "vp9" !== this.internalTrack.info.codec && "av1" !== this.internalTrack.info.codec && ("avc" !== this.internalTrack.info.codec || this.internalTrack.info.codecDescription) && ("hevc" !== this.internalTrack.info.codec || this.internalTrack.info.codecDescription) || (e = await this.getFirstPacket({}));
        let t = {
          codec: (0, d.extractVideoCodecString)({
            width: this.internalTrack.info.width,
            height: this.internalTrack.info.height,
            codec: this.internalTrack.info.codec,
            codecDescription: this.internalTrack.info.codecDescription,
            colorSpace: this.internalTrack.info.colorSpace,
            avcType: 1,
            avcCodecInfo: "avc" === this.internalTrack.info.codec && e ? (0, u.extractAvcDecoderConfigurationRecord)(e.data) : null,
            hevcCodecInfo: "hevc" === this.internalTrack.info.codec && e ? (0, u.extractHevcDecoderConfigurationRecord)(e.data) : null,
            vp9CodecInfo: "vp9" === this.internalTrack.info.codec && e ? (0, u.extractVp9CodecInfoFromPacket)(e.data) : null,
            av1CodecInfo: "av1" === this.internalTrack.info.codec && e ? (0, u.extractAv1CodecInfoFromPacket)(e.data) : null,
            proresFormat: this.internalTrack.info.proresFormat
          }),
          codedWidth: this.internalTrack.info.width,
          codedHeight: this.internalTrack.info.height,
          description: this.internalTrack.info.codecDescription ?? void 0,
          colorSpace: this.internalTrack.info.colorSpace ?? void 0
        };
        return (this.internalTrack.info.width !== this.internalTrack.info.squarePixelWidth || this.internalTrack.info.height !== this.internalTrack.info.squarePixelHeight) && (t.displayAspectWidth = this.internalTrack.info.squarePixelWidth, t.displayAspectHeight = this.internalTrack.info.squarePixelHeight), t;
      })() : null;
    }
  }
  class eO extends eF {
    constructor(e) {
      super(e), this.decoderConfig = null, this.internalTrack = e;
    }
    getType() {
      return "audio";
    }
    getCodec() {
      return this.internalTrack.info.codec;
    }
    getNumberOfChannels() {
      return this.internalTrack.info.numberOfChannels;
    }
    getSampleRate() {
      return this.internalTrack.info.sampleRate;
    }
    async getDecoderConfig() {
      return this.internalTrack.info.codec ? this.decoderConfig ??= {
        codec: (0, d.extractAudioCodecString)({
          codec: this.internalTrack.info.codec,
          codecDescription: this.internalTrack.info.codecDescription,
          aacCodecInfo: this.internalTrack.info.aacCodecInfo
        }),
        numberOfChannels: this.internalTrack.info.numberOfChannels,
        sampleRate: this.internalTrack.info.sampleRate,
        description: this.internalTrack.info.codecDescription ?? void 0
      } : null;
    }
  }
}
