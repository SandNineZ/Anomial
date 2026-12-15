// Recovered factory; IDs 51377. Original names not inferred.
// Bundle: out/_next/static/chunks/0zfxl78s68xfj.js
e => {
  "use strict";

  var t, r;
  let i = [44100, 48e3, 32e3],
    a = [-1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 32, 40, 48, 56, 64, 80, 96, 112, 128, 160, 192, 224, 256, 320, -1, -1, 32, 48, 56, 64, 80, 96, 112, 128, 160, 192, 224, 256, 320, 384, -1, -1, 32, 64, 96, 128, 160, 192, 224, 256, 288, 320, 352, 384, 416, 448, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 8, 16, 24, 32, 40, 48, 56, 64, 80, 96, 112, 128, 144, 160, -1, -1, 8, 16, 24, 32, 40, 48, 56, 64, 80, 96, 112, 128, 144, 160, -1, -1, 32, 48, 56, 64, 80, 96, 112, 128, 144, 160, 176, 192, 224, 256, -1],
    s = (e, t, r, i, a) => 0 === t ? 0 : 1 === t ? Math.floor(144 * r / (i << e)) + a : 2 === t ? Math.floor(144 * r / i) + a : (Math.floor(12 * r / i) + a) * 4;
  (r = t || (t = {}))[r.FrameCount = 1] = "FrameCount", r[r.FileSize = 2] = "FileSize", r[r.Toc = 4] = "Toc", e.s(["INFO", 0, 0x496e666f, "KILOBIT_RATES", 0, a, "MP3_FRAME_HEADER_SIZE", 0, 4, "SAMPLING_RATES", 0, i, "XING", 0, 0x58696e67, "XingFlags", 0, t, "computeAverageMp3FrameSize", 0, (e, t, r, i) => 0 === t ? 0 : 1 === t ? 144 * r / (i << e) : 2 === t ? 144 * r / i : 12 * r / i * 4, "computeMp3FrameSize", 0, s, "decodeSynchsafe", 0, e => {
    let t = 0x7f000000,
      r = 0;
    for (; 0 !== t;) r >>= 1, r |= e & t, t >>= 8;
    return r;
  }, "encodeSynchsafe", 0, e => {
    let t = 127,
      r = 0,
      i = e;
    for (; (0x7fffffff ^ t) != 0;) r = (i & ~t) << 1 | i & t, t = (t + 1 << 8) - 1, i = r;
    return r;
  }, "getMp3ChannelCount", 0, e => 3 === e ? 1 : 2, "getXingOffset", 0, (e, t) => 3 === e ? 3 === t ? 21 : 36 : 3 === t ? 13 : 21, "readMp3FrameHeader", 0, (e, t) => {
    let r,
      n = e >>> 24,
      o = e >>> 16 & 255,
      l = e >>> 8 & 255,
      c = 255 & e;
    if (255 !== n && 255 !== o && 255 !== l && 255 !== c) return {
      header: null,
      bytesAdvanced: 4
    };
    if (255 !== n || (224 & o) != 224) return {
      header: null,
      bytesAdvanced: 1
    };
    let d = 0,
      u = 0;
    16 & o ? d = 8 & o ? 0 : 1 : (d = 1, u = 1);
    let h = o >> 3 & 3,
      f = o >> 1 & 3,
      m = (l >> 2 & 3) % 3,
      p = a[16 * d * 4 + 16 * f + (l >> 4 & 15)];
    if (-1 === p) return {
      header: null,
      bytesAdvanced: 1
    };
    let g = 1e3 * p,
      b = i[m] >> d + u,
      k = s(d, f, g, b, l >> 1 & 1);
    return null !== t && t < k ? {
      header: null,
      bytesAdvanced: 1
    } : (r = 3 === h ? 3 === f ? 384 : 1152 : 3 === f ? 384 : 2 === f ? 1152 : 576, {
      header: {
        totalSize: k,
        mpegVersionId: h,
        lowSamplingFrequency: d,
        layer: f,
        bitrate: g,
        frequencyIndex: m,
        sampleRate: b,
        channel: c >> 6 & 3,
        modeExtension: c >> 4 & 3,
        copyright: c >> 3 & 1,
        original: c >> 2 & 1,
        emphasis: 3 & c,
        audioSamplesInFrame: r
      },
      bytesAdvanced: 1
    });
  }]);
}
