// Recovered factory; IDs 18186, 80861. Original names not inferred.
// Bundle: out/_next/static/chunks/0zfxl78s68xfj.js
e => {
  "use strict";

  e.s(["ENCRYPTION_KEY_CACHE_GROUP", () => D, "Input", () => M, "InputDisposedError", () => U], 18186), e.s(["AudioBufferSink", () => A, "EncodedPacketSink", () => f], 80861);
  var t = e.i(23461),
    r = e.i(83789),
    i = e.i(80894),
    a = e.i(11731),
    s = e.i(64572),
    n = e.i(60514),
    o = e.i(8563),
    l = e.i(88013),
    c = e.i(73815);
  let d = e => {
      if (!e || "object" != typeof e) throw TypeError("options must be an object.");
      if (void 0 !== e.metadataOnly && "boolean" != typeof e.metadataOnly) throw TypeError("options.metadataOnly, when defined, must be a boolean.");
      if (void 0 !== e.verifyKeyPackets && "boolean" != typeof e.verifyKeyPackets) throw TypeError("options.verifyKeyPackets, when defined, must be a boolean.");
      if (e.verifyKeyPackets && e.metadataOnly) throw TypeError("options.verifyKeyPackets and options.metadataOnly cannot be enabled together.");
      if (void 0 !== e.skipLiveWait && "boolean" != typeof e.skipLiveWait) throw TypeError("options.skipLiveWait, when defined, must be a boolean.");
    },
    u = e => {
      if (!(0, n.isNumber)(e)) throw TypeError("timestamp must be a number.");
    },
    h = (e, t, r) => r.verifyKeyPackets ? t.then(async t => {
      if (!t || "delta" === t.type) return t;
      let r = await e.determinePacketType(t);
      return r && (t.type = r), t;
    }) : t;
  class f {
    constructor(e) {
      if (!(e instanceof T)) throw TypeError("track must be an InputTrack.");
      this._track = e;
    }
    async getFirstPacket(e = {}) {
      if (d(e), this._track.input._disposed) throw new U();
      return h(this._track, this._track._backing.getFirstPacket(e), e);
    }
    async getFirstKeyPacket(e = {}) {
      d(e);
      let t = await this.getFirstPacket(e);
      return t ? "key" === t.type ? t : this.getNextKeyPacket(t, e) : null;
    }
    async getPacket(e, t = {}) {
      if (u(e), d(t), this._track.input._disposed) throw new U();
      return h(this._track, this._track._backing.getPacket(e, t), t);
    }
    async getNextPacket(e, t = {}) {
      if (!(e instanceof o.EncodedPacket)) throw TypeError("packet must be an EncodedPacket.");
      if (d(t), this._track.input._disposed) throw new U();
      return h(this._track, this._track._backing.getNextPacket(e, t), t);
    }
    async getKeyPacket(e, t = {}) {
      if (u(e), d(t), this._track.input._disposed) throw new U();
      if (!t.verifyKeyPackets) return this._track._backing.getKeyPacket(e, t);
      let r = await this._track._backing.getKeyPacket(e, t);
      return r && ((0, n.assert)("key" === r.type), "delta" === (await this._track.determinePacketType(r))) ? this.getKeyPacket(r.timestamp - 1 / (await this._track.getTimeResolution()), t) : r;
    }
    async getNextKeyPacket(e, t = {}) {
      if (!(e instanceof o.EncodedPacket)) throw TypeError("packet must be an EncodedPacket.");
      if (d(t), this._track.input._disposed) throw new U();
      if (!t.verifyKeyPackets) return this._track._backing.getNextKeyPacket(e, t);
      let r = await this._track._backing.getNextKeyPacket(e, t);
      return r && ((0, n.assert)("key" === r.type), "delta" === (await this._track.determinePacketType(r))) ? this.getNextKeyPacket(r, t) : r;
    }
    packets(e, t, r = {}) {
      if (void 0 !== e && !(e instanceof o.EncodedPacket)) throw TypeError("startPacket must be an EncodedPacket.");
      if (void 0 !== e && e.isMetadataOnly && !r?.metadataOnly) throw TypeError("startPacket can only be metadata-only if options.metadataOnly is enabled.");
      if (void 0 !== t && !(t instanceof o.EncodedPacket)) throw TypeError("endPacket must be an EncodedPacket.");
      if (d(r), this._track.input._disposed) throw new U();
      let i = [],
        {
          promise: a,
          resolve: s
        } = (0, n.promiseWithResolvers)(),
        {
          promise: l,
          resolve: c
        } = (0, n.promiseWithResolvers)(),
        u = !1,
        h = !1,
        f = null,
        m = !1,
        p = [],
        g = () => Math.max(2, p.length);
      (async () => {
        let o = e ?? (await this.getFirstPacket(r));
        for (; o && !h && !this._track.input._disposed && !(t && o.sequenceNumber >= t?.sequenceNumber);) {
          if (i.length > g()) {
            ({
              promise: l,
              resolve: c
            } = (0, n.promiseWithResolvers)()), await l;
            continue;
          }
          i.push(o), s(), {
            promise: a,
            resolve: s
          } = (0, n.promiseWithResolvers)(), o = await this.getNextPacket(o, r);
        }
        u = !0, s();
      })().catch(e => {
        m || (f = e, m = !0, s());
      });
      let b = this._track;
      return {
        async next() {
          for (;;) if (b.input._disposed) throw new U();else if (h) return {
            value: void 0,
            done: !0
          };else if (m) throw f;else if (i.length > 0) {
            let e = i.shift(),
              t = performance.now();
            for (p.push(t); p.length > 0 && t - p[0] >= 1e3;) p.shift();
            return c(), {
              value: e,
              done: !1
            };
          } else {
            if (u) return {
              value: void 0,
              done: !0
            };
            await a;
          }
        },
        return: async () => (h = !0, c(), s(), {
          value: void 0,
          done: !0
        }),
        async throw(e) {
          throw e;
        },
        [Symbol.asyncIterator]() {
          return this;
        }
      };
    }
  }
  class m {
    constructor(e, t) {
      this.onSample = e, this.onError = t;
    }
  }
  class p {
    mediaSamplesInRange(e = -1 / 0, t = 1 / 0, r) {
      u(e), u(t);
      let i = [],
        a = !1,
        s = null,
        {
          promise: o,
          resolve: l
        } = (0, n.promiseWithResolvers)(),
        {
          promise: c,
          resolve: d
        } = (0, n.promiseWithResolvers)(),
        h = !1,
        f = !1,
        m = !1,
        p = null,
        b = null,
        k = !1,
        y = {
          ...r,
          verifyKeyPackets: !0,
          metadataOnly: !1
        };
      (async () => {
        p = await this._createDecoder(r => {
          (d(), r.timestamp >= t && (f = !0), f) ? r.close() : (s && (r.timestamp > e ? (i.push(s), a = !0) : s.close()), r.timestamp >= e && (i.push(r), a = !0), s = a ? null : r, i.length > 0 && (l(), {
            promise: o,
            resolve: l
          } = (0, n.promiseWithResolvers)()));
        }, e => {
          k || (b = e, k = !0, l());
        });
        let r = this._createPacketSink(),
          u = (await r.getKeyPacket(e, y)) ?? (await r.getFirstKeyPacket(y)),
          A = u,
          T = r.packets(u ?? void 0, void 0, y);
        for (await T.next(); A && !f && !this._track.input._disposed;) {
          let e = g(i.length);
          if (i.length + p.getDecodeQueueSize() > e) {
            ({
              promise: c,
              resolve: d
            } = (0, n.promiseWithResolvers)()), await c;
            continue;
          }
          p.decode(A);
          let t = await T.next();
          if (t.done) break;
          A = t.value;
        }
        await T.return(), m || this._track.input._disposed || (await p.flush()), !a && s && i.push(s), h = !0, l();
      })().catch(e => {
        k || (b = e, k = !0, l());
      }).finally(() => {
        p?.close();
      });
      let A = this._track,
        T = () => {
          for (let e of (s?.close(), i)) e.close();
        };
      return {
        async next() {
          for (;;) if (A.input._disposed) throw T(), new U();else if (m) return {
            value: void 0,
            done: !0
          };else if (k) throw T(), b;else if (i.length > 0) {
            let e = i.shift();
            return d(), {
              value: e,
              done: !1
            };
          } else {
            if (h) return {
              value: void 0,
              done: !0
            };
            await o;
          }
        },
        return: async () => (m = !0, f = !0, d(), l(), T(), {
          value: void 0,
          done: !0
        }),
        async throw(e) {
          throw e;
        },
        [Symbol.asyncIterator]() {
          return this;
        }
      };
    }
    mediaSamplesAtTimestamps(e, t) {
      (0, n.validateAnyIterable)(e);
      let r = (0, n.toAsyncIterator)(e),
        i = [],
        a = [],
        {
          promise: s,
          resolve: o
        } = (0, n.promiseWithResolvers)(),
        {
          promise: l,
          resolve: c
        } = (0, n.promiseWithResolvers)(),
        d = !1,
        h = !1,
        f = null,
        m = null,
        p = !1,
        b = e => {
          a.push(e), o(), {
            promise: s,
            resolve: o
          } = (0, n.promiseWithResolvers)();
        },
        k = {
          ...t,
          verifyKeyPackets: !0,
          metadataOnly: !1
        };
      (async () => {
        f = await this._createDecoder(e => {
          if (c(), h) return void e.close();
          let t = 0;
          for (; i.length > 0 && e.timestamp - i[0] > -1e-10;) t++, i.shift();
          if (t > 0) for (let r = 0; r < t; r++) b(r < t - 1 ? e.clone() : e);else e.close();
        }, e => {
          p || (m = e, p = !0, o());
        });
        let e = this._createPacketSink(),
          t = null,
          s = null,
          y = -1,
          A = async () => {
            (0, n.assert)(s), (0, n.assert)(f);
            let t = s;
            for (f.decode(t); t.sequenceNumber < y;) {
              let r = g(a.length);
              for (; a.length + f.getDecodeQueueSize() > r && !h;) ({
                promise: l,
                resolve: c
              } = (0, n.promiseWithResolvers)()), await l;
              if (h) break;
              let i = await e.getNextPacket(t, k);
              (0, n.assert)(i), f.decode(i), t = i;
            }
            y = -1;
          },
          T = async () => {
            (0, n.assert)(f), await f.flush();
            for (let e = 0; e < i.length; e++) b(null);
            i.length = 0;
          };
        for await (let a of r) {
          if (u(a), h || this._track.input._disposed) break;
          let r = await e.getPacket(a, k),
            n = r && (await e.getKeyPacket(a, k));
          if (!n) {
            -1 !== y && (await A(), await T()), b(null), t = null;
            continue;
          }
          t && (n.sequenceNumber !== s.sequenceNumber || r.timestamp < t.timestamp) && (await A(), await T()), i.push(r.timestamp), y = Math.max(r.sequenceNumber, y), t = r, s = n;
        }
        h || this._track.input._disposed || (-1 !== y && (await A()), await T()), d = !0, o();
      })().catch(e => {
        p || (m = e, p = !0, o());
      }).finally(() => {
        f?.close();
      });
      let y = this._track,
        A = () => {
          for (let e of a) e?.close();
        };
      return {
        async next() {
          for (;;) if (y.input._disposed) throw A(), new U();else if (h) return {
            value: void 0,
            done: !0
          };else if (p) throw A(), m;else if (a.length > 0) {
            let e = a.shift();
            return (0, n.assert)(void 0 !== e), c(), {
              value: e,
              done: !1
            };
          } else {
            if (d) return {
              value: void 0,
              done: !0
            };
            await s;
          }
        },
        return: async () => (h = !0, c(), o(), A(), {
          value: void 0,
          done: !0
        }),
        async throw(e) {
          throw e;
        },
        [Symbol.asyncIterator]() {
          return this;
        }
      };
    }
  }
  let g = e => 0 === e ? 40 : 8;
  class b extends m {
    constructor(e, t, r, a) {
      super(e, t), this.decoder = null, this.customDecoder = null, this.customDecoderCallSerializer = new n.CallSerializer(), this.customDecoderQueueSize = 0, this.currentTimestamp = null, this.expectedFirstTimestamp = null, this.timestampOffset = 0;
      const s = t => {
          let r = t.timestamp;
          this.expectedFirstTimestamp && null === this.currentTimestamp && (this.timestampOffset = this.expectedFirstTimestamp - r), r += this.timestampOffset, (null === this.currentTimestamp || Math.abs(r - this.currentTimestamp) >= t.duration) && (this.currentTimestamp = r);
          let i = this.currentTimestamp;
          if (this.currentTimestamp += t.duration, 0 === t.numberOfFrames) return void t.close();
          let s = a.sampleRate;
          t.setTimestamp(Math.round(i * s) / s), e(t);
        },
        o = i.customAudioDecoders.find(e => e.supports(r, a));
      if (o) this.customDecoder = new o(), this.customDecoder.codec = r, this.customDecoder.config = a, this.customDecoder.onSample = e => {
        if (!(e instanceof c.AudioSample)) throw TypeError("The argument passed to onSample must be an AudioSample.");
        s(e);
      }, this.customDecoder.onError = e => {
        t(e);
      }, this.customDecoderCallSerializer.call(() => this.customDecoder.init()).catch(e => t(e));else {
        const e = Error("Decoding error").stack;
        this.decoder = new AudioDecoder({
          output: e => {
            try {
              s(new c.AudioSample(e));
            } catch (e) {
              this.onError(e);
            }
          },
          error: t => {
            t.stack = e, this.onError(t);
          }
        }), this.decoder.configure(a);
      }
    }
    getDecodeQueueSize() {
      return this.customDecoder ? this.customDecoderQueueSize : ((0, n.assert)(this.decoder), this.decoder.decodeQueueSize);
    }
    decode(e) {
      this.customDecoder ? (this.customDecoderQueueSize++, this.customDecoderCallSerializer.call(() => this.customDecoder.decode(e)).catch(e => this.onError(e)).finally(() => this.customDecoderQueueSize--)) : ((0, n.assert)(this.decoder), this.expectedFirstTimestamp ??= e.timestamp, this.decoder.decode(e.toEncodedAudioChunk()));
    }
    async flush() {
      this.customDecoder ? await this.customDecoderCallSerializer.call(() => this.customDecoder.flush()) : ((0, n.assert)(this.decoder), await this.decoder.flush()), this.currentTimestamp = null, this.expectedFirstTimestamp = null, this.timestampOffset = 0;
    }
    close() {
      this.customDecoder ? this.customDecoderCallSerializer.call(() => this.customDecoder.close()) : ((0, n.assert)(this.decoder), this.decoder.close());
    }
  }
  class k extends m {
    constructor(e, t, r) {
      super(e, t), this.decoderConfig = r, this.currentTimestamp = null, (0, n.assert)(s.PCM_AUDIO_CODECS.includes(r.codec)), this.codec = r.codec;
      const {
        dataType: i,
        sampleSize: a,
        littleEndian: o
      } = (0, s.parsePcmCodec)(this.codec);
      switch (this.inputSampleSize = a, a) {
        case 1:
          "unsigned" === i ? this.readInputValue = (e, t) => e.getUint8(t) - 128 : "signed" === i ? this.readInputValue = (e, t) => e.getInt8(t) : "ulaw" === i ? this.readInputValue = (e, t) => (0, l.fromUlaw)(e.getUint8(t)) : "alaw" === i ? this.readInputValue = (e, t) => (0, l.fromAlaw)(e.getUint8(t)) : (0, n.assert)(!1);
          break;
        case 2:
          "unsigned" === i ? this.readInputValue = (e, t) => e.getUint16(t, o) - 32768 : "signed" === i ? this.readInputValue = (e, t) => e.getInt16(t, o) : (0, n.assert)(!1);
          break;
        case 3:
          "unsigned" === i ? this.readInputValue = (e, t) => (0, n.getUint24)(e, t, o) - 8388608 : "signed" === i ? this.readInputValue = (e, t) => (0, n.getInt24)(e, t, o) : (0, n.assert)(!1);
          break;
        case 4:
          "unsigned" === i ? this.readInputValue = (e, t) => e.getUint32(t, o) - 0x80000000 : "signed" === i ? this.readInputValue = (e, t) => e.getInt32(t, o) : "float" === i ? this.readInputValue = (e, t) => e.getFloat32(t, o) : (0, n.assert)(!1);
          break;
        case 8:
          "float" === i ? this.readInputValue = (e, t) => e.getFloat64(t, o) : (0, n.assert)(!1);
          break;
        default:
          (0, n.assertNever)(a), (0, n.assert)(!1);
      }
      switch (a) {
        case 1:
          "ulaw" === i || "alaw" === i ? (this.outputSampleSize = 2, this.outputFormat = "s16", this.writeOutputValue = (e, t, r) => e.setInt16(t, r, !0)) : (this.outputSampleSize = 1, this.outputFormat = "u8", this.writeOutputValue = (e, t, r) => e.setUint8(t, r + 128));
          break;
        case 2:
          this.outputSampleSize = 2, this.outputFormat = "s16", this.writeOutputValue = (e, t, r) => e.setInt16(t, r, !0);
          break;
        case 3:
          this.outputSampleSize = 4, this.outputFormat = "s32", this.writeOutputValue = (e, t, r) => e.setInt32(t, r << 8, !0);
          break;
        case 4:
          this.outputSampleSize = 4, "float" === i ? (this.outputFormat = "f32", this.writeOutputValue = (e, t, r) => e.setFloat32(t, r, !0)) : (this.outputFormat = "s32", this.writeOutputValue = (e, t, r) => e.setInt32(t, r, !0));
          break;
        case 8:
          this.outputSampleSize = 4, this.outputFormat = "f32", this.writeOutputValue = (e, t, r) => e.setFloat32(t, r, !0);
          break;
        default:
          (0, n.assertNever)(a), (0, n.assert)(!1);
      }
    }
    getDecodeQueueSize() {
      return 0;
    }
    decode(e) {
      let t = (0, n.toDataView)(e.data),
        r = e.byteLength / this.decoderConfig.numberOfChannels / this.inputSampleSize,
        i = new ArrayBuffer(r * this.decoderConfig.numberOfChannels * this.outputSampleSize),
        a = new DataView(i);
      for (let e = 0; e < r * this.decoderConfig.numberOfChannels; e++) {
        let r = e * this.inputSampleSize,
          i = e * this.outputSampleSize,
          s = this.readInputValue(t, r);
        this.writeOutputValue(a, i, s);
      }
      let s = r / this.decoderConfig.sampleRate;
      (null === this.currentTimestamp || Math.abs(e.timestamp - this.currentTimestamp) >= s) && (this.currentTimestamp = e.timestamp);
      let o = this.currentTimestamp;
      this.currentTimestamp += s;
      let l = new c.AudioSample({
        format: this.outputFormat,
        data: i,
        numberOfChannels: this.decoderConfig.numberOfChannels,
        sampleRate: this.decoderConfig.sampleRate,
        numberOfFrames: r,
        timestamp: o
      });
      this.onSample(l);
    }
    async flush() {}
    close() {}
  }
  class y extends p {
    constructor(e) {
      if (!(e instanceof E)) throw TypeError("audioTrack must be an InputAudioTrack.");
      super(), this._track = e;
    }
    async _createDecoder(e, t) {
      if (!(await this._track.canDecode())) throw Error("This audio track cannot be decoded by this browser. Make sure to check decodability before using a track.");
      let r = await this._track.getCodec(),
        i = await this._track.getDecoderConfig();
      return ((0, n.assert)(r && i), s.PCM_AUDIO_CODECS.includes(i.codec)) ? new k(e, t, i) : new b(e, t, r, i);
    }
    _createPacketSink() {
      return new f(this._track);
    }
    async getSample(e, t = {}) {
      for await (let r of (u(e), this.mediaSamplesAtTimestamps([e], t))) return r;
      throw Error("Internal error: Iterator returned nothing.");
    }
    samples(e, t, r = {}) {
      return this.mediaSamplesInRange(e, t, r);
    }
    samplesAtTimestamps(e, t = {}) {
      return this.mediaSamplesAtTimestamps(e, t);
    }
  }
  class A {
    constructor(e) {
      if (!(e instanceof E)) throw TypeError("audioTrack must be an InputAudioTrack.");
      this._audioSampleSink = new y(e);
    }
    _audioSampleToWrappedArrayBuffer(e) {
      let t = {
        buffer: e.toAudioBuffer(),
        timestamp: e.timestamp,
        duration: e.duration
      };
      return e.close(), t;
    }
    async getBuffer(e, t) {
      u(e);
      let r = await this._audioSampleSink.getSample(e, t);
      return r && this._audioSampleToWrappedArrayBuffer(r);
    }
    buffers(e, t, r) {
      return (0, n.mapAsyncGenerator)(this._audioSampleSink.samples(e, t, r), e => this._audioSampleToWrappedArrayBuffer(e));
    }
    buffersAtTimestamps(e, t) {
      return (0, n.mapAsyncGenerator)(this._audioSampleSink.samplesAtTimestamps(e, t), e => e && this._audioSampleToWrappedArrayBuffer(e));
    }
  }
  class T {
    constructor(e, t) {
      this.input = e, this._backing = t;
    }
    isVideoTrack() {
      return this instanceof I;
    }
    isAudioTrack() {
      return this instanceof E;
    }
    get id() {
      return this._backing.getId();
    }
    get number() {
      return this._backing.getNumber();
    }
    async getInternalCodecId() {
      return this._backing.getInternalCodecId();
    }
    get internalCodecId() {
      return S(this._backing.getInternalCodecId(), "internalCodecId", "getInternalCodecId");
    }
    async getLanguageCode() {
      return this._backing.getLanguageCode();
    }
    get languageCode() {
      return S(this._backing.getLanguageCode(), "languageCode", "getLanguageCode");
    }
    async getName() {
      return this._backing.getName();
    }
    get name() {
      return S(this._backing.getName(), "name", "getName");
    }
    async getTimeResolution() {
      return this._backing.getTimeResolution();
    }
    get timeResolution() {
      return S(this._backing.getTimeResolution(), "timeResolution", "getTimeResolution");
    }
    async isRelativeToUnixEpoch() {
      return this._backing.isRelativeToUnixEpoch();
    }
    async getUnixTimeForTimestamp(e) {
      return this._backing.getUnixTimeForTimestamp(e);
    }
    async hasUnixTimeMapping() {
      return (await this._backing.getUnixTimeForTimestamp(await this.getFirstTimestamp())) !== null;
    }
    async getDisposition() {
      return this._backing.getDisposition();
    }
    get disposition() {
      return S(this._backing.getDisposition(), "disposition", "getDisposition");
    }
    async getBitrate() {
      return this._backing.getBitrate();
    }
    async getAverageBitrate() {
      return this._backing.getAverageBitrate();
    }
    async getFirstTimestamp() {
      let e = await this._backing.getFirstPacket({
        metadataOnly: !0
      });
      return e?.timestamp ?? 0;
    }
    async computeDuration(e) {
      let t = await this._backing.getPacket(1 / 0, {
          metadataOnly: !0,
          ...e
        }),
        r = (t?.timestamp ?? 0) + (t?.duration ?? 0);
      return (0, n.roundToDivisor)(r, await this.getTimeResolution());
    }
    async getDurationFromMetadata(e = {}) {
      return this._backing.getDurationFromMetadata(e);
    }
    async computePacketStats(e = 1 / 0, t) {
      let r = new f(this),
        i = 1 / 0,
        a = -1 / 0,
        s = 0,
        n = 0;
      for await (let o of r.packets(void 0, void 0, {
        metadataOnly: !0,
        ...t
      })) {
        if (s >= e && o.timestamp >= a) break;
        i = Math.min(i, o.timestamp), a = Math.max(a, o.timestamp + o.duration), s++, n += o.byteLength;
      }
      return {
        packetCount: s,
        averagePacketRate: s ? Number((s / (a - i)).toPrecision(16)) : 0,
        averageBitrate: s ? Number((8 * n / (a - i)).toPrecision(16)) : 0
      };
    }
    async isLive() {
      return (await this._backing.getLiveRefreshInterval()) !== null;
    }
    async getLiveRefreshInterval() {
      return this._backing.getLiveRefreshInterval();
    }
    canBePairedWith(e) {
      if (!(e instanceof T)) throw TypeError("other must be an InputTrack.");
      return this.input === e.input && this !== e && (this._backing.getPairingMask() & e._backing.getPairingMask()) !== 0n;
    }
    async getPairableTracks(e) {
      return this.input.getTracks(C({
        filter: e => e.canBePairedWith(this)
      }, e));
    }
    async getPairableVideoTracks(e) {
      return this.input.getVideoTracks(C({
        filter: e => e.canBePairedWith(this)
      }, e));
    }
    async getPairableAudioTracks(e) {
      return this.input.getAudioTracks(C({
        filter: e => e.canBePairedWith(this)
      }, e));
    }
    async getPrimaryPairableVideoTrack(e) {
      return this.input.getPrimaryVideoTrack(C({
        filter: e => e.canBePairedWith(this)
      }, e));
    }
    async getPrimaryPairableAudioTrack(e) {
      return this.input.getPrimaryAudioTrack(C({
        filter: e => e.canBePairedWith(this)
      }, e));
    }
    async hasPairableTrack(e) {
      for (let t of (e &&= w(e), await this.input.getTracks())) if (this.canBePairedWith(t) && (!e || (await e(t)))) return !0;
      return !1;
    }
    hasPairableVideoTrack(e) {
      return e &&= w(e), this.hasPairableTrack(async t => t.isVideoTrack() && (!e || (await e(t))));
    }
    hasPairableAudioTrack(e) {
      return e &&= w(e), this.hasPairableTrack(async t => t.isAudioTrack() && (!e || (await e(t))));
    }
  }
  let S = (e, t, r) => {
      if (e instanceof Promise) throw Error(`'${t}' is deprecated and not available synchronously for this track. Use the preferred '${r}()' instead.`);
      return e;
    },
    w = e => {
      if (void 0 !== e && "function" != typeof e) throw TypeError("predicate, when provided, must be a function.");
      return e ? t => {
        let r = e => {
            if ("boolean" != typeof e) throw TypeError("predicate must return or resolve to a boolean value.");
            return e;
          },
          i = e(t);
        return i instanceof Promise ? i.then(r) : r(i);
      } : void 0;
    };
  class I extends T {
    constructor(e, t) {
      super(e, t), this._pixelAspectRatioCache = null, this._backing = t;
    }
    get type() {
      return "video";
    }
    async getCodec() {
      return this._backing.getCodec();
    }
    get codec() {
      return S(this._backing.getCodec(), "codec", "getCodec");
    }
    async hasOnlyKeyPackets() {
      return (await this._backing.getHasOnlyKeyPackets?.()) ?? (await this._backing.getCodec()) === "prores";
    }
    async getCodedWidth() {
      return this._backing.getCodedWidth();
    }
    get codedWidth() {
      return S(this._backing.getCodedWidth(), "codedWidth", "getCodedWidth");
    }
    async getCodedHeight() {
      return this._backing.getCodedHeight();
    }
    get codedHeight() {
      return S(this._backing.getCodedHeight(), "codedHeight", "getCodedHeight");
    }
    async getRotation() {
      return this._backing.getRotation();
    }
    get rotation() {
      return S(this._backing.getRotation(), "rotation", "getRotation");
    }
    async getSquarePixelWidth() {
      return this._backing.getSquarePixelWidth();
    }
    get squarePixelWidth() {
      return S(this._backing.getSquarePixelWidth(), "squarePixelWidth", "getSquarePixelWidth");
    }
    async getSquarePixelHeight() {
      return this._backing.getSquarePixelHeight();
    }
    get squarePixelHeight() {
      return S(this._backing.getSquarePixelHeight(), "squarePixelHeight", "getSquarePixelHeight");
    }
    async getPixelAspectRatio() {
      return this._pixelAspectRatioCache ??= (0, n.simplifyRational)({
        num: (await this.getSquarePixelWidth()) * (await this.getCodedHeight()),
        den: (await this.getSquarePixelHeight()) * (await this.getCodedWidth())
      });
    }
    get pixelAspectRatio() {
      return this._pixelAspectRatioCache ??= (0, n.simplifyRational)({
        num: S(this._backing.getSquarePixelWidth(), "pixelAspectRatio", "getPixelAspectRatio") * S(this._backing.getCodedHeight(), "pixelAspectRatio", "getPixelAspectRatio"),
        den: S(this._backing.getSquarePixelHeight(), "pixelAspectRatio", "getPixelAspectRatio") * S(this._backing.getCodedWidth(), "pixelAspectRatio", "getPixelAspectRatio")
      });
    }
    async getDisplayWidth() {
      let e = await this._backing.getMetadataDisplayWidth?.();
      return null != e ? e : (await this.getRotation()) % 180 == 0 ? this.getSquarePixelWidth() : this.getSquarePixelHeight();
    }
    get displayWidth() {
      let e = this._backing.getMetadataDisplayWidth?.();
      if (void 0 !== e) {
        let t = S(e, "displayWidth", "getDisplayWidth");
        if (null !== t) return t;
      }
      let t = S(this._backing.getRotation(), "displayWidth", "getDisplayWidth") % 180 == 0 ? this._backing.getSquarePixelWidth() : this._backing.getSquarePixelHeight();
      return S(t, "displayWidth", "getDisplayWidth");
    }
    async getDisplayHeight() {
      let e = await this._backing.getMetadataDisplayHeight?.();
      return null != e ? e : (await this.getRotation()) % 180 == 0 ? this.getSquarePixelHeight() : this.getSquarePixelWidth();
    }
    get displayHeight() {
      let e = this._backing.getMetadataDisplayHeight?.();
      if (void 0 !== e) {
        let t = S(e, "displayHeight", "getDisplayHeight");
        if (null !== t) return t;
      }
      let t = S(this._backing.getRotation(), "displayHeight", "getDisplayHeight") % 180 == 0 ? this._backing.getSquarePixelHeight() : this._backing.getSquarePixelWidth();
      return S(t, "displayHeight", "getDisplayHeight");
    }
    async getColorSpace() {
      return this._backing.getColorSpace();
    }
    async hasHighDynamicRange() {
      let e = await this._backing.getColorSpace();
      return "bt2020" === e.primaries || "smpte432" === e.primaries || "pq" === e.transfer || "hlg" === e.transfer || "bt2020-ncl" === e.matrix;
    }
    async canBeTransparent() {
      return this._backing.canBeTransparent();
    }
    async getDecoderConfig() {
      return this._backing.getDecoderConfig();
    }
    async getCodecParameterString() {
      let e = await this._backing.getMetadataCodecParameterString?.();
      if (null != e) return e;
      let t = await this._backing.getDecoderConfig();
      return t?.codec ?? null;
    }
    async canDecode() {
      try {
        let e = await this._backing.getDecoderConfig();
        if (!e) return !1;
        let t = await this._backing.getCodec();
        if ((0, n.assert)(null !== t), i.customVideoDecoders.some(r => r.supports(t, e))) return !0;
        if ("u" < typeof VideoDecoder) return !1;
        let r = await VideoDecoder.isConfigSupported(e);
        return !0 === r.supported;
      } catch (e) {
        return a.Logging._error("Error during decodability check:", e), !1;
      }
    }
    async determinePacketType(e) {
      if (!(e instanceof o.EncodedPacket)) throw TypeError("packet must be an EncodedPacket.");
      if (e.isMetadataOnly) throw TypeError("packet must not be metadata-only to determine its type.");
      let t = await this.getCodec();
      if (null === t) return null;
      let i = await this.getDecoderConfig();
      return (0, n.assert)(i), (0, r.determineVideoPacketType)(t, i, e.data);
    }
  }
  class E extends T {
    constructor(e, t) {
      super(e, t), this._backing = t;
    }
    get type() {
      return "audio";
    }
    async getCodec() {
      return this._backing.getCodec();
    }
    get codec() {
      return S(this._backing.getCodec(), "codec", "getCodec");
    }
    async hasOnlyKeyPackets() {
      return (await this._backing.getHasOnlyKeyPackets?.()) ?? !0;
    }
    async getNumberOfChannels() {
      return this._backing.getNumberOfChannels();
    }
    get numberOfChannels() {
      return S(this._backing.getNumberOfChannels(), "numberOfChannels", "getNumberOfChannels");
    }
    async getSampleRate() {
      return this._backing.getSampleRate();
    }
    get sampleRate() {
      return S(this._backing.getSampleRate(), "sampleRate", "getSampleRate");
    }
    async getDecoderConfig() {
      return this._backing.getDecoderConfig();
    }
    async getCodecParameterString() {
      let e = await this._backing.getMetadataCodecParameterString?.();
      if (null != e) return e;
      let t = await this._backing.getDecoderConfig();
      return t?.codec ?? null;
    }
    async canDecode() {
      try {
        let e = await this._backing.getDecoderConfig();
        if (!e) return !1;
        let t = await this._backing.getCodec();
        if ((0, n.assert)(null !== t), i.customAudioDecoders.some(r => r.supports(t, e)) || e.codec.startsWith("pcm-")) return !0;
        {
          if ("u" < typeof AudioDecoder) return !1;
          let t = await AudioDecoder.isConfigSupported(e);
          return !0 === t.supported;
        }
      } catch (e) {
        return a.Logging._error("Error during decodability check:", e), !1;
      }
    }
    async determinePacketType(e) {
      if (!(e instanceof o.EncodedPacket)) throw TypeError("packet must be an EncodedPacket.");
      return (await this.getCodec()) === null ? null : "key";
    }
  }
  let P = e => -(e ?? -1 / 0),
    v = e => {
      if ("object" != typeof e || !e) throw TypeError("query must be an object.");
      if (void 0 !== e.filter && "function" != typeof e.filter) throw TypeError("query.filter, when provided, must be a function.");
      if (void 0 !== e.sortBy && "function" != typeof e.sortBy) throw TypeError("query.sortBy, when provided, must be a function.");
      return {
        filter: e.filter ? t => {
          let r = e => {
              if ("boolean" != typeof e) throw TypeError("query.filter must return or resolve to a boolean.");
              return e;
            },
            i = e.filter(t);
          return i instanceof Promise ? i.then(r) : r(i);
        } : void 0,
        sortBy: e.sortBy ? t => {
          let r = e => {
              if ("number" != typeof e && (!Array.isArray(e) || !e.every(e => "number" == typeof e))) throw TypeError("query.sortBy must return or resolve to a number or an array of numbers.");
              return e;
            },
            i = e.sortBy(t);
          return i instanceof Promise ? i.then(r) : r(i);
        } : void 0
      };
    },
    C = (e, t) => ({
      filter: e?.filter || t?.filter ? r => {
        let i = e?.filter?.(r) ?? !0,
          a = e => !1 !== e && (t?.filter?.(r) ?? !0);
        return i instanceof Promise ? i.then(a) : a(i);
      } : void 0,
      sortBy: e?.sortBy || t?.sortBy ? r => {
        let i = e?.sortBy?.(r) ?? [],
          a = t?.sortBy?.(r) ?? [],
          s = (e, t) => [...(Array.isArray(e) ? e : [e]), ...(Array.isArray(t) ? t : [t])];
        return i instanceof Promise || a instanceof Promise ? Promise.all([i, a]).then(([e, t]) => s(e, t)) : s(i, a);
      } : void 0
    }),
    x = async (e, t) => {
      let r = e;
      if (t?.filter) {
        let i = e.map(e => t.filter(e));
        if (i.some(e => e instanceof Promise)) {
          let t = await Promise.all(i);
          r = e.filter((e, r) => t[r]);
        } else r = e.filter((e, t) => i[t]);
      }
      if (!t?.sortBy) return r;
      let i = r.map(e => t.sortBy(e)),
        a = i.some(e => e instanceof Promise) ? await Promise.all(i) : i;
      return r.map((e, t) => ({
        track: e,
        sortValue: a[t]
      })).sort((e, t) => {
        let r = Array.isArray(e.sortValue) ? e.sortValue : [e.sortValue],
          i = Array.isArray(t.sortValue) ? t.sortValue : [t.sortValue],
          a = Math.max(r.length, i.length);
        for (let e = 0; e < a; e++) {
          let t = r[e] ?? 0,
            a = i[e] ?? 0;
          if (t !== a) return t - a;
        }
        return 0;
      }).map(e => e.track);
    };
  var B = n,
    _ = e.i(78421),
    R = e.i(14193);
  (0, B.polyfillSymbolDispose)();
  let D = 2;
  class M extends B.EventEmitter {
    get disposed() {
      return this._disposed;
    }
    constructor(e) {
      if (super(), this._demuxerPromise = null, this._format = null, this._trackBackingsCache = null, this._backingToTrack = new Map(), this._disposed = !1, this._nextSourceCacheAge = 0, this._sourceRefs = [], this._sourceCache = [], this._sourceCachePromises = [], this._onFormatDetermined = null, !e || "object" != typeof e) throw TypeError("options must be an object.");
      if (!Array.isArray(e.formats) || e.formats.some(e => !(e instanceof t.InputFormat))) throw TypeError("options.formats must be an array of InputFormat.");
      if (!(e.source instanceof R.Source || e.source instanceof R.SourceRef)) throw TypeError("options.source must be a Source or SourceRef.");
      if (e.source instanceof R.Source && e.source._disposed) throw TypeError("options.source must not be a disposed Source.");
      if (void 0 !== e.initInput && !(e.initInput instanceof M)) throw TypeError("options.initInput, when provided, must be an Input.");
      void 0 !== e.formatOptions && (0, t.validateInputFormatOptions)(e.formatOptions, "formatOptions"), this._formats = e.formats, this._initInput = e.initInput ?? null, this._formatOptions = e.formatOptions ?? {}, e.source instanceof R.Source ? this._rootRef = e.source.ref() : this._rootRef = e.source, this._sourceRefs.push(this._rootRef);
    }
    get _rootSource() {
      return this._rootRef.source;
    }
    async _getSourceUncached(e) {
      (0, B.assert)(this._rootSource instanceof R.PathedSource);
      let t = await this._rootSource._resolveRequest(e);
      return this._emit("source", {
        source: t.source,
        request: e,
        isRoot: e.isRoot
      }), t;
    }
    _getSourceCached(e, t = 1) {
      let r = this._sourceCache.find(r => r.cacheGroup === t && (0, R.sourceRequestsAreEqual)(r.request, e));
      if (r) return r.age++, Promise.resolve(r.sourceRef.source.ref());
      let i = this._sourceCachePromises.find(r => r.cacheGroup === t && (0, R.sourceRequestsAreEqual)(r.request, e));
      if (i) return i.promise.then(e => e.sourceRef.source.ref());
      let a = (async () => {
        let r = await this._getSourceUncached(e);
        if ((0, B.arrayCount)(this._sourceCache, e => e.cacheGroup === t && 1 === e.sourceRef.source._refCount) >= 4) {
          let e = (0, B.arrayArgmin)(this._sourceCache, e => e.cacheGroup === t && 1 === e.sourceRef.source._refCount ? e.age : 1 / 0);
          (0, B.assert)(-1 !== e);
          let r = this._sourceCache[e];
          this._sourceCache.splice(e, 1), r.sourceRef.free(), (0, B.removeItem)(this._sourceRefs, r.sourceRef);
        }
        this._sourceRefs.push(r);
        let i = this._sourceCachePromises.findIndex(t => t.request === e);
        return (0, B.assert)(-1 !== i), this._sourceCachePromises.splice(i, 1), {
          request: e,
          sourceRef: r,
          age: this._nextSourceCacheAge++,
          cacheGroup: t
        };
      })();
      return this._sourceCachePromises.push({
        request: e,
        cacheGroup: t,
        promise: a
      }), a.then(e => {
        let t = e.sourceRef.source.ref();
        return this._sourceCache.push(e), t;
      });
    }
    _getDemuxer() {
      return this._demuxerPromise ??= (async () => {
        for (let e of (this._reader = new _.Reader(this._rootSource), this._emit("source", {
          source: this._rootSource,
          request: null,
          isRoot: !0
        }), this._formats)) if (await e._canReadInput(this)) return this._format = e, this._onFormatDetermined?.(e), e._createDemuxer(this);
        throw new F();
      })();
    }
    get source() {
      return this._rootSource;
    }
    async getFormat() {
      return await this._getDemuxer(), (0, B.assert)(this._format), this._format;
    }
    async canRead() {
      try {
        return await this._getDemuxer(), !0;
      } catch (e) {
        if (e instanceof F) return !1;
        throw e;
      }
    }
    async getFirstTimestamp(e) {
      let t = (e ??= await this.getTracks()).filter(e => null !== e);
      if (0 === t.length) return 0;
      let r = Math.min(...(await Promise.all(t.map(e => e._backing.getFirstPacket({
        metadataOnly: !0
      })))).map(e => e?.timestamp ?? 1 / 0));
      return r === 1 / 0 ? 0 : r;
    }
    async computeDuration(e, t) {
      let r = (e ??= await this.getTracks()).filter(e => null !== e);
      return 0 === r.length ? 0 : Math.max(...(await Promise.all(r.map(e => e.computeDuration(t)))));
    }
    async getDurationFromMetadata(e, t) {
      let r = (e ??= await this.getTracks()).filter(e => null !== e),
        i = (await Promise.all(r.map(e => e.getDurationFromMetadata(t)))).filter(e => null !== e);
      return 0 === i.length ? null : Math.max(...i);
    }
    async getTracks(e) {
      return e &&= v(e), x((await this._getTrackBackings()).map(e => this._wrapBackingAsTrack(e)), e);
    }
    async getVideoTracks(e) {
      return e &&= v(e), x((await this.getTracks()).filter(e => e.isVideoTrack()), e);
    }
    async getAudioTracks(e) {
      return e &&= v(e), x((await this.getTracks()).filter(e => e.isAudioTrack()), e);
    }
    async getPrimaryVideoTrack(e) {
      let t = C(e &&= v(e), {
        sortBy: async e => [-(await e.getDisposition()).default, -(await e.hasPairableAudioTrack()), -!(await e.hasOnlyKeyPackets()), P(await e.getBitrate())]
      });
      return (await this.getVideoTracks(t))[0] ?? null;
    }
    async getPrimaryAudioTrack(e) {
      e &&= v(e);
      let t = await this.getPrimaryVideoTrack(),
        r = C(e, {
          sortBy: async e => [-(!t || e.canBePairedWith(t)), -(await e.getDisposition()).default, P(await e.getBitrate())]
        });
      return (await this.getAudioTracks(r))[0] ?? null;
    }
    async _getTrackBackings() {
      let e = await this._getDemuxer();
      return this._trackBackingsCache ??= await e.getTrackBackings();
    }
    _wrapBackingAsTrack(e) {
      let t = this._backingToTrack.get(e);
      if (t) return t;
      let r = "video" === e.getType() ? new I(this, e) : new E(this, e);
      return this._backingToTrack.set(e, r), r;
    }
    async getMimeType() {
      return (await this._getDemuxer()).getMimeType();
    }
    async getMetadataTags() {
      return (await this._getDemuxer()).getMetadataTags();
    }
    dispose() {
      if (!this._disposed) {
        for (let e of (this._disposed = !0, this._sourceRefs)) e.free();
        this._sourceRefs.length = 0, this._demuxerPromise && this._demuxerPromise.then(e => e.dispose()).catch(() => {});
      }
    }
    [Symbol.dispose]() {
      this.dispose();
    }
  }
  class F extends Error {
    constructor(e = "Input has an unsupported or unrecognizable format.") {
      super(e), this.name = "UnsupportedInputFormatError";
    }
  }
  class U extends Error {
    constructor(e = "Input has been disposed.") {
      super(e), this.name = "InputDisposedError";
    }
  }
}
