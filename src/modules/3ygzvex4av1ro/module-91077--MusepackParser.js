// Recovered factory; IDs 91077. Original names not inferred.
// Bundle: out/_next/static/chunks/3ygzvex4av1ro.js
e => {
  "use strict";

  var t = e.i(93432),
    a = e.i(81995),
    r = e.i(29244),
    i = e.i(80713),
    s = e.i(18001),
    n = e.i(32248),
    d = e.i(57233);
  let o = (0, t.default)("music-metadata:parser:musepack:sv8"),
    l = new a.StringType(2, "latin1"),
    c = {
      len: 5,
      get: (e, t) => ({
        crc: a.UINT32_LE.get(e, t),
        streamVersion: a.UINT8.get(e, t + 4)
      })
    },
    h = {
      len: 2,
      get: (e, t) => ({
        sampleFrequency: [44100, 48e3, 37800, 32e3][d.getBitAllignedNumber(e, t, 0, 3)],
        maxUsedBands: d.getBitAllignedNumber(e, t, 3, 5),
        channelCount: d.getBitAllignedNumber(e, t + 1, 0, 4) + 1,
        msUsed: d.isBitSet(e, t + 1, 4),
        audioBlockFrames: d.getBitAllignedNumber(e, t + 1, 5, 3)
      })
    };
  class u {
    get tokenizer() {
      return this._tokenizer;
    }
    set tokenizer(e) {
      this._tokenizer = e;
    }
    constructor(e) {
      this._tokenizer = e;
    }
    async readPacketHeader() {
      let e = await this.tokenizer.readToken(l),
        t = await this.readVariableSizeField();
      return {
        key: e,
        payloadLength: t.value - 2 - t.len
      };
    }
    async readStreamHeader(e) {
      let t = {};
      o(`Reading SH at offset=${this.tokenizer.position}`);
      let a = await this.tokenizer.readToken(c);
      e -= c.len, Object.assign(t, a), o(`SH.streamVersion = ${a.streamVersion}`);
      let r = await this.readVariableSizeField();
      e -= r.len, t.sampleCount = r.value;
      let i = await this.readVariableSizeField();
      e -= i.len, t.beginningOfSilence = i.value;
      let s = await this.tokenizer.readToken(h);
      return e -= h.len, Object.assign(t, s), await this.tokenizer.ignore(e), t;
    }
    async readVariableSizeField(e = 1, t = 0) {
      let r = await this.tokenizer.readNumber(a.UINT8);
      return (128 & r) == 0 ? {
        len: e,
        value: t + r
      } : (r &= 127, r += t, this.readVariableSizeField(e + 1, r << 7));
    }
  }
  var g = e.i(84724);
  class m extends (0, g.makeUnexpectedFileContentError)("Musepack") {}
  let p = (0, t.default)("music-metadata:parser:musepack");
  class f extends i.BasicParser {
    constructor() {
      super(...arguments), this.audioLength = 0;
    }
    async parse() {
      if ("MPCK" !== (await this.tokenizer.readToken(n.FourCcToken))) throw new m("Invalid Magic number");
      return this.metadata.setFormat("container", "Musepack, SV8"), this.parsePacket();
    }
    async parsePacket() {
      let e = new u(this.tokenizer);
      for (;;) {
        let t = await e.readPacketHeader();
        switch (p(`packet-header key=${t.key}, payloadLength=${t.payloadLength}`), t.key) {
          case "SH":
            {
              let a = await e.readStreamHeader(t.payloadLength);
              this.metadata.setFormat("numberOfSamples", a.sampleCount), this.metadata.setFormat("sampleRate", a.sampleFrequency), this.metadata.setFormat("duration", a.sampleCount / a.sampleFrequency), this.metadata.setFormat("numberOfChannels", a.channelCount);
              break;
            }
          case "AP":
            this.audioLength += t.payloadLength, await this.tokenizer.ignore(t.payloadLength);
            break;
          case "RG":
          case "EI":
          case "SO":
          case "ST":
          case "CT":
            await this.tokenizer.ignore(t.payloadLength);
            break;
          case "SE":
            return this.metadata.format.duration && this.metadata.setFormat("bitrate", 8 * this.audioLength / this.metadata.format.duration), (0, s.tryParseApeHeader)(this.metadata, this.tokenizer, this.options);
          default:
            throw new m(`Unexpected header: ${t.key}`);
        }
      }
    }
  }
  var y = i;
  class T {
    constructor(e) {
      this.pos = 0, this.dword = null, this.tokenizer = e;
    }
    async read(e) {
      for (; null === this.dword;) this.dword = await this.tokenizer.readToken(a.UINT32_LE);
      let t = this.dword;
      return (this.pos += e, this.pos < 32) ? (t >>>= 32 - this.pos) & (1 << e) - 1 : ((this.pos -= 32, 0 === this.pos) ? this.dword = null : (this.dword = await this.tokenizer.readToken(a.UINT32_LE), this.pos && (t <<= this.pos, t |= this.dword >>> 32 - this.pos)), t & (1 << e) - 1);
    }
    async ignore(e) {
      if (this.pos > 0) {
        let t = 32 - this.pos;
        this.dword = null, e -= t, this.pos = 0;
      }
      let t = e % 32,
        a = (e - t) / 32;
      return await this.tokenizer.ignore(4 * a), this.read(t);
    }
  }
  var b = e.i(34454);
  let k = {
      len: 24,
      get: (e, t) => {
        let r = {
          signature: (0, b.textDecode)(e.subarray(t, t + 3), "latin1"),
          streamMinorVersion: d.getBitAllignedNumber(e, t + 3, 0, 4),
          streamMajorVersion: d.getBitAllignedNumber(e, t + 3, 4, 4),
          frameCount: a.UINT32_LE.get(e, t + 4),
          maxLevel: a.UINT16_LE.get(e, t + 8),
          sampleFrequency: [44100, 48e3, 37800, 32e3][d.getBitAllignedNumber(e, t + 10, 0, 2)],
          link: d.getBitAllignedNumber(e, t + 10, 2, 2),
          profile: d.getBitAllignedNumber(e, t + 10, 4, 4),
          maxBand: d.getBitAllignedNumber(e, t + 11, 0, 6),
          intensityStereo: d.isBitSet(e, t + 11, 6),
          midSideStereo: d.isBitSet(e, t + 11, 7),
          titlePeak: a.UINT16_LE.get(e, t + 12),
          titleGain: a.UINT16_LE.get(e, t + 14),
          albumPeak: a.UINT16_LE.get(e, t + 16),
          albumGain: a.UINT16_LE.get(e, t + 18),
          lastFrameLength: a.UINT32_LE.get(e, t + 20) >>> 20 & 2047,
          trueGapless: d.isBitSet(e, t + 23, 0)
        };
        return r.lastFrameLength = r.trueGapless ? a.UINT32_LE.get(e, 20) >>> 20 & 2047 : 0, r;
      }
    },
    w = (0, t.default)("music-metadata:parser:musepack");
  class v extends y.BasicParser {
    constructor() {
      super(...arguments), this.bitreader = null, this.audioLength = 0, this.duration = null;
    }
    async parse() {
      let e = await this.tokenizer.readToken(k);
      if ("MP+" !== e.signature) throw new m("Unexpected magic number");
      w(`stream-version=${e.streamMajorVersion}.${e.streamMinorVersion}`), this.metadata.setFormat("container", "Musepack, SV7"), this.metadata.setFormat("sampleRate", e.sampleFrequency);
      let t = 1152 * (e.frameCount - 1) + e.lastFrameLength;
      this.metadata.setFormat("numberOfSamples", t), this.duration = t / e.sampleFrequency, this.metadata.setFormat("duration", this.duration), this.bitreader = new T(this.tokenizer), this.metadata.setFormat("numberOfChannels", e.midSideStereo || e.intensityStereo ? 2 : 1);
      let a = await this.bitreader.read(8);
      return this.metadata.setFormat("codec", (a / 100).toFixed(2)), await this.skipAudioData(e.frameCount), w(`End of audio stream, switching to APEv2, offset=${this.tokenizer.position}`), (0, s.tryParseApeHeader)(this.metadata, this.tokenizer, this.options);
    }
    async skipAudioData(e) {
      for (; e-- > 0;) {
        let e = await this.bitreader.read(20);
        this.audioLength += 20 + e, await this.bitreader.ignore(e);
      }
      let t = await this.bitreader.read(11);
      this.audioLength += t, null !== this.duration && this.metadata.setFormat("bitrate", this.audioLength / this.duration);
    }
  }
  let I = (0, t.default)("music-metadata:parser:musepack");
  class S extends r.AbstractID3Parser {
    async postId3v2Parse() {
      let e;
      switch (await this.tokenizer.peekToken(new a.StringType(3, "latin1"))) {
        case "MP+":
          I("Stream-version 7"), e = new v(this.metadata, this.tokenizer, this.options);
          break;
        case "MPC":
          I("Stream-version 8"), e = new f(this.metadata, this.tokenizer, this.options);
          break;
        default:
          throw new m("Invalid signature prefix");
      }
      return this.metadata.setAudioOnly(), e.parse();
    }
  }
  e.s(["MusepackParser", 0, S], 91077);
}
