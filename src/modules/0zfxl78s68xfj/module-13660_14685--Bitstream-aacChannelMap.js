// Recovered factory; IDs 13660, 14685. Original names not inferred.
// Bundle: out/_next/static/chunks/0zfxl78s68xfj.js
e => {
  "use strict";

  class t {
    constructor(e) {
      this.bytes = e, this.pos = 0;
    }
    seekToByte(e) {
      this.pos = 8 * e;
    }
    readBit() {
      let e = Math.floor(this.pos / 8),
        t = this.bytes[e] ?? 0,
        r = 7 - (7 & this.pos);
      return this.pos++, (t & 1 << r) >> r;
    }
    readBits(e) {
      if (1 === e) return this.readBit();
      let t = 0;
      for (let r = 0; r < e; r++) t <<= 1, t |= this.readBit();
      return t;
    }
    writeBits(e, t) {
      let r = this.pos + e;
      for (let e = this.pos; e < r; e++) {
        let i = Math.floor(e / 8),
          a = this.bytes[i],
          s = 7 - (7 & e);
        a &= ~(1 << s), a |= (t & 1 << r - e - 1) >> r - e - 1 << s, this.bytes[i] = a;
      }
      this.pos = r;
    }
    readAlignedByte() {
      if (this.pos % 8 != 0) throw Error("Bitstream is not byte-aligned.");
      let e = this.pos / 8,
        t = this.bytes[e] ?? 0;
      return this.pos += 8, t;
    }
    skipBits(e) {
      this.pos += e;
    }
    getBitsLeft() {
      return 8 * this.bytes.length - this.pos;
    }
    clone() {
      let e = new t(this.bytes);
      return e.pos = this.pos, e;
    }
  }
  e.s(["Bitstream", 0, t], 14685);
  let r = [96e3, 88200, 64e3, 48e3, 44100, 32e3, 24e3, 22050, 16e3, 12e3, 11025, 8e3, 7350],
    i = [-1, 1, 2, 3, 4, 5, 6, 8];
  e.s(["aacChannelMap", 0, i, "aacFrequencyTable", 0, r, "buildAacAudioSpecificConfig", 0, e => {
    let a = r.indexOf(e.sampleRate),
      s = null;
    -1 === a && (a = 15, s = e.sampleRate);
    let n = i.indexOf(e.numberOfChannels);
    if (-1 === n) throw TypeError(`Unsupported number of channels: ${e.numberOfChannels}`);
    let o = 13;
    e.objectType >= 32 && (o += 6), 15 === a && (o += 24);
    let l = new Uint8Array(Math.ceil(o / 8)),
      c = new t(l);
    return e.objectType < 32 ? c.writeBits(5, e.objectType) : (c.writeBits(5, 31), c.writeBits(6, e.objectType - 32)), c.writeBits(4, a), 15 === a && c.writeBits(24, s), c.writeBits(4, n), l;
  }, "buildAdtsHeaderTemplate", 0, e => {
    let r = new Uint8Array(7),
      i = new t(r),
      {
        objectType: a,
        frequencyIndex: s,
        channelConfiguration: n
      } = e;
    return i.writeBits(12, 4095), i.writeBits(1, 0), i.writeBits(2, 0), i.writeBits(1, 1), i.writeBits(2, a - 1), i.writeBits(4, s), i.writeBits(1, 0), i.writeBits(3, n), i.writeBits(1, 0), i.writeBits(1, 0), i.writeBits(1, 0), i.writeBits(1, 0), i.skipBits(13), i.writeBits(11, 2047), i.writeBits(2, 0), {
      header: r,
      bitstream: i
    };
  }, "parseAacAudioSpecificConfig", 0, e => {
    if (!e || e.byteLength < 2) throw TypeError("AAC description must be at least 2 bytes long.");
    let a = new t(e),
      s = a.readBits(5);
    31 === s && (s = 32 + a.readBits(6));
    let n = a.readBits(4),
      o = null;
    15 === n ? o = a.readBits(24) : n < r.length && (o = r[n]);
    let l = a.readBits(4),
      c = null;
    return l >= 1 && l <= 7 && (c = i[l]), {
      objectType: s,
      frequencyIndex: n,
      sampleRate: o,
      channelConfiguration: l,
      numberOfChannels: c
    };
  }, "writeAdtsFrameLength", 0, (e, t) => {
    e.pos = 30, e.writeBits(13, t);
  }], 13660);
}
