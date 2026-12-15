// Recovered factory; IDs 64572. Original names not inferred.
// Bundle: out/_next/static/chunks/0zfxl78s68xfj.js
e => {
  "use strict";

  var t = e.i(13660),
    r = e.i(60514);
  let i = ["pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", "pcm-u8", "pcm-s8", "ulaw", "alaw"],
    a = ["aac", "opus", "mp3", "vorbis", "flac", "ac3", "eac3"],
    s = [...a, ...i],
    n = [{
      maxMacroblocks: 99,
      maxBitrate: 64e3,
      maxDpbMbs: 396,
      level: 10
    }, {
      maxMacroblocks: 396,
      maxBitrate: 192e3,
      maxDpbMbs: 900,
      level: 11
    }, {
      maxMacroblocks: 396,
      maxBitrate: 384e3,
      maxDpbMbs: 2376,
      level: 12
    }, {
      maxMacroblocks: 396,
      maxBitrate: 768e3,
      maxDpbMbs: 2376,
      level: 13
    }, {
      maxMacroblocks: 396,
      maxBitrate: 2e6,
      maxDpbMbs: 2376,
      level: 20
    }, {
      maxMacroblocks: 792,
      maxBitrate: 4e6,
      maxDpbMbs: 4752,
      level: 21
    }, {
      maxMacroblocks: 1620,
      maxBitrate: 4e6,
      maxDpbMbs: 8100,
      level: 22
    }, {
      maxMacroblocks: 1620,
      maxBitrate: 1e7,
      maxDpbMbs: 8100,
      level: 30
    }, {
      maxMacroblocks: 3600,
      maxBitrate: 14e6,
      maxDpbMbs: 18e3,
      level: 31
    }, {
      maxMacroblocks: 5120,
      maxBitrate: 2e7,
      maxDpbMbs: 20480,
      level: 32
    }, {
      maxMacroblocks: 8192,
      maxBitrate: 2e7,
      maxDpbMbs: 32768,
      level: 40
    }, {
      maxMacroblocks: 8192,
      maxBitrate: 5e7,
      maxDpbMbs: 32768,
      level: 41
    }, {
      maxMacroblocks: 8704,
      maxBitrate: 5e7,
      maxDpbMbs: 34816,
      level: 42
    }, {
      maxMacroblocks: 22080,
      maxBitrate: 135e6,
      maxDpbMbs: 110400,
      level: 50
    }, {
      maxMacroblocks: 36864,
      maxBitrate: 24e7,
      maxDpbMbs: 184320,
      level: 51
    }, {
      maxMacroblocks: 36864,
      maxBitrate: 24e7,
      maxDpbMbs: 184320,
      level: 52
    }, {
      maxMacroblocks: 139264,
      maxBitrate: 24e7,
      maxDpbMbs: 696320,
      level: 60
    }, {
      maxMacroblocks: 139264,
      maxBitrate: 48e7,
      maxDpbMbs: 696320,
      level: 61
    }, {
      maxMacroblocks: 139264,
      maxBitrate: 8e8,
      maxDpbMbs: 696320,
      level: 62
    }],
    o = [{
      maxPictureSize: 36864,
      maxBitrate: 128e3,
      tier: "L",
      level: 30
    }, {
      maxPictureSize: 122880,
      maxBitrate: 15e5,
      tier: "L",
      level: 60
    }, {
      maxPictureSize: 245760,
      maxBitrate: 3e6,
      tier: "L",
      level: 63
    }, {
      maxPictureSize: 552960,
      maxBitrate: 6e6,
      tier: "L",
      level: 90
    }, {
      maxPictureSize: 983040,
      maxBitrate: 1e7,
      tier: "L",
      level: 93
    }, {
      maxPictureSize: 2228224,
      maxBitrate: 12e6,
      tier: "L",
      level: 120
    }, {
      maxPictureSize: 2228224,
      maxBitrate: 3e7,
      tier: "H",
      level: 120
    }, {
      maxPictureSize: 2228224,
      maxBitrate: 2e7,
      tier: "L",
      level: 123
    }, {
      maxPictureSize: 2228224,
      maxBitrate: 5e7,
      tier: "H",
      level: 123
    }, {
      maxPictureSize: 8912896,
      maxBitrate: 25e6,
      tier: "L",
      level: 150
    }, {
      maxPictureSize: 8912896,
      maxBitrate: 1e8,
      tier: "H",
      level: 150
    }, {
      maxPictureSize: 8912896,
      maxBitrate: 4e7,
      tier: "L",
      level: 153
    }, {
      maxPictureSize: 8912896,
      maxBitrate: 16e7,
      tier: "H",
      level: 153
    }, {
      maxPictureSize: 8912896,
      maxBitrate: 6e7,
      tier: "L",
      level: 156
    }, {
      maxPictureSize: 8912896,
      maxBitrate: 24e7,
      tier: "H",
      level: 156
    }, {
      maxPictureSize: 0x2200000,
      maxBitrate: 6e7,
      tier: "L",
      level: 180
    }, {
      maxPictureSize: 0x2200000,
      maxBitrate: 24e7,
      tier: "H",
      level: 180
    }, {
      maxPictureSize: 0x2200000,
      maxBitrate: 12e7,
      tier: "L",
      level: 183
    }, {
      maxPictureSize: 0x2200000,
      maxBitrate: 48e7,
      tier: "H",
      level: 183
    }, {
      maxPictureSize: 0x2200000,
      maxBitrate: 24e7,
      tier: "L",
      level: 186
    }, {
      maxPictureSize: 0x2200000,
      maxBitrate: 8e8,
      tier: "H",
      level: 186
    }],
    l = [{
      maxPictureSize: 36864,
      maxBitrate: 2e5,
      level: 10
    }, {
      maxPictureSize: 73728,
      maxBitrate: 8e5,
      level: 11
    }, {
      maxPictureSize: 122880,
      maxBitrate: 18e5,
      level: 20
    }, {
      maxPictureSize: 245760,
      maxBitrate: 36e5,
      level: 21
    }, {
      maxPictureSize: 552960,
      maxBitrate: 72e5,
      level: 30
    }, {
      maxPictureSize: 983040,
      maxBitrate: 12e6,
      level: 31
    }, {
      maxPictureSize: 2228224,
      maxBitrate: 18e6,
      level: 40
    }, {
      maxPictureSize: 2228224,
      maxBitrate: 3e7,
      level: 41
    }, {
      maxPictureSize: 8912896,
      maxBitrate: 6e7,
      level: 50
    }, {
      maxPictureSize: 8912896,
      maxBitrate: 12e7,
      level: 51
    }, {
      maxPictureSize: 8912896,
      maxBitrate: 18e7,
      level: 52
    }, {
      maxPictureSize: 0x2200000,
      maxBitrate: 18e7,
      level: 60
    }, {
      maxPictureSize: 0x2200000,
      maxBitrate: 24e7,
      level: 61
    }, {
      maxPictureSize: 0x2200000,
      maxBitrate: 48e7,
      level: 62
    }],
    c = [{
      maxPictureSize: 147456,
      maxBitrate: 15e5,
      tier: "M",
      level: 0
    }, {
      maxPictureSize: 278784,
      maxBitrate: 3e6,
      tier: "M",
      level: 1
    }, {
      maxPictureSize: 665856,
      maxBitrate: 6e6,
      tier: "M",
      level: 4
    }, {
      maxPictureSize: 1065024,
      maxBitrate: 1e7,
      tier: "M",
      level: 5
    }, {
      maxPictureSize: 2359296,
      maxBitrate: 12e6,
      tier: "M",
      level: 8
    }, {
      maxPictureSize: 2359296,
      maxBitrate: 3e7,
      tier: "H",
      level: 8
    }, {
      maxPictureSize: 2359296,
      maxBitrate: 2e7,
      tier: "M",
      level: 9
    }, {
      maxPictureSize: 2359296,
      maxBitrate: 5e7,
      tier: "H",
      level: 9
    }, {
      maxPictureSize: 8912896,
      maxBitrate: 3e7,
      tier: "M",
      level: 12
    }, {
      maxPictureSize: 8912896,
      maxBitrate: 1e8,
      tier: "H",
      level: 12
    }, {
      maxPictureSize: 8912896,
      maxBitrate: 4e7,
      tier: "M",
      level: 13
    }, {
      maxPictureSize: 8912896,
      maxBitrate: 16e7,
      tier: "H",
      level: 13
    }, {
      maxPictureSize: 8912896,
      maxBitrate: 6e7,
      tier: "M",
      level: 14
    }, {
      maxPictureSize: 8912896,
      maxBitrate: 24e7,
      tier: "H",
      level: 14
    }, {
      maxPictureSize: 0x2200000,
      maxBitrate: 6e7,
      tier: "M",
      level: 15
    }, {
      maxPictureSize: 0x2200000,
      maxBitrate: 24e7,
      tier: "H",
      level: 15
    }, {
      maxPictureSize: 0x2200000,
      maxBitrate: 6e7,
      tier: "M",
      level: 16
    }, {
      maxPictureSize: 0x2200000,
      maxBitrate: 24e7,
      tier: "H",
      level: 16
    }, {
      maxPictureSize: 0x2200000,
      maxBitrate: 1e8,
      tier: "M",
      level: 17
    }, {
      maxPictureSize: 0x2200000,
      maxBitrate: 48e7,
      tier: "H",
      level: 17
    }, {
      maxPictureSize: 0x2200000,
      maxBitrate: 16e7,
      tier: "M",
      level: 18
    }, {
      maxPictureSize: 0x2200000,
      maxBitrate: 8e8,
      tier: "H",
      level: 18
    }, {
      maxPictureSize: 0x2200000,
      maxBitrate: 16e7,
      tier: "M",
      level: 19
    }, {
      maxPictureSize: 0x2200000,
      maxBitrate: 8e8,
      tier: "H",
      level: 19
    }],
    d = ".01.01.01.01.00",
    u = ".0.110.01.01.01.0",
    h = ["ap4x", "ap4h", "apch", "apcn", "apcs", "apco"],
    f = [{
      fourCc: "apco",
      bitrate: 45e6,
      alpha: !1
    }, {
      fourCc: "apcs",
      bitrate: 102e6,
      alpha: !1
    }, {
      fourCc: "apcn",
      bitrate: 147e6,
      alpha: !1
    }, {
      fourCc: "apch",
      bitrate: 22e7,
      alpha: !1
    }, {
      fourCc: "ap4h",
      bitrate: 33e7,
      alpha: !0
    }, {
      fourCc: "ap4x",
      bitrate: 5e8,
      alpha: !0
    }],
    m = /^pcm-([usf])(\d+)(be)?$/,
    p = e => {
      if (e.startsWith("avc1") || e.startsWith("avc3")) return "avc";
      if (e.startsWith("hev1") || e.startsWith("hvc1")) return "hevc";
      if ("vp8" === e) return "vp8";
      if (e.startsWith("vp09")) return "vp9";
      if (e.startsWith("av01")) return "av1";else if (h.includes(e)) return "prores";
      if ("mp3" === e || "mp4a.69" === e || "mp4a.6B" === e || "mp4a.6b" === e || "mp4a.40.34" === e) return "mp3";
      if (e.startsWith("mp4a.40.") || "mp4a.67" === e) return "aac";
      if ("opus" === e) return "opus";
      if ("vorbis" === e) return "vorbis";
      if ("flac" === e) return "flac";else if ("ac-3" === e || "ac3" === e) return "ac3";else if ("ec-3" === e || "eac3" === e) return "eac3";else if ("ulaw" === e) return "ulaw";else if ("alaw" === e) return "alaw";else if (m.test(e)) return e;
      return "webvtt" === e ? "webvtt" : null;
    },
    g = ["avc1", "avc3", "hev1", "hvc1", "vp8", "vp09", "av01", ...h],
    b = /^(avc1|avc3)\.[0-9a-fA-F]{6}$/,
    k = /^(hev1|hvc1)\.(?:[ABC]?\d+)\.[0-9a-fA-F]{1,8}\.[LH]\d+(?:\.[0-9a-fA-F]{1,2}){0,6}$/,
    y = /^vp09(?:\.\d{2}){3}(?:(?:\.\d{2}){5})?$/,
    A = /^av01\.\d\.\d{2}[MH]\.\d{2}(?:\.\d\.\d{3}\.\d{2}\.\d{2}\.\d{2}\.\d)?$/,
    T = ["mp4a", "mp3", "opus", "vorbis", "flac", "ulaw", "alaw", "pcm", "ac-3", "ec-3"];
  e.s(["AUDIO_CODECS", 0, s, "AVC_LEVEL_TABLE", 0, n, "NON_PCM_AUDIO_CODECS", 0, a, "OPUS_SAMPLE_RATE", 0, 48e3, "PCM_AUDIO_CODECS", 0, i, "PRORES_FOURCCS", 0, h, "SUBTITLE_CODECS", 0, ["webvtt"], "VIDEO_CODECS", 0, ["avc", "hevc", "vp9", "av1", "vp8", "prores"], "VP9_LEVEL_TABLE", 0, l, "buildAudioCodecString", 0, (e, t, r) => {
    if ("aac" === e) return t >= 2 && r <= 24e3 ? "mp4a.40.29" : r <= 24e3 ? "mp4a.40.5" : "mp4a.40.2";
    if ("mp3" === e) return "mp3";
    if ("opus" === e) return "opus";
    if ("vorbis" === e) return "vorbis";
    if ("flac" === e) return "flac";else if ("ac3" === e) return "ac-3";else if ("eac3" === e) return "ec-3";else if (i.includes(e)) return e;
    throw TypeError(`Unhandled codec '${e}'.`);
  }, "buildVideoCodecString", 0, (e, t, i, a, s) => {
    if ("avc" === e) {
      let e = Math.ceil(t / 16) * Math.ceil(i / 16),
        s = n.find(t => e <= t.maxMacroblocks && a <= t.maxBitrate) ?? (0, r.last)(n),
        o = s ? s.level : 0,
        l = "64".padStart(2, "0"),
        c = o.toString(16).padStart(2, "0");
      return `avc1.${l}00${c}`;
    }
    if ("hevc" === e) {
      let e = t * i,
        s = o.find(t => e <= t.maxPictureSize && a <= t.maxBitrate) ?? (0, r.last)(o);
      return `hev1.1.6.${s.tier}${s.level}.B0`;
    }
    if ("vp8" === e) return "vp8";
    if ("vp9" === e) {
      let e = t * i,
        s = l.find(t => e <= t.maxPictureSize && a <= t.maxBitrate) ?? (0, r.last)(l);
      return `vp09.00.${s.level.toString().padStart(2, "0")}.08`;
    }
    if ("av1" === e) {
      let e = t * i,
        s = c.find(t => e <= t.maxPictureSize && a <= t.maxBitrate) ?? (0, r.last)(c),
        n = s.level.toString().padStart(2, "0");
      return `av01.0.${n}${s.tier}.08`;
    } else if ("prores" === e) {
      let e = Math.pow(t * i / 2073600, .95),
        r = f.filter(e => e.alpha === s),
        n = r[0].fourCc,
        o = 1 / 0;
      for (let {
        fourCc: t,
        bitrate: i
      } of r) {
        let r = Math.abs(i * e - a);
        r < o && (o = r, n = t);
      }
      return n;
    } else (0, r.assertNever)(e);
    throw TypeError(`Unhandled codec '${String(e)}'.`);
  }, "extractAudioCodecString", 0, e => {
    let {
      codec: r,
      codecDescription: a,
      aacCodecInfo: s
    } = e;
    if ("aac" === r) {
      if (!s) throw TypeError("AAC codec info must be provided.");
      if (s.isMpeg2) return "mp4a.67";
      {
        let e;
        return e = null !== s.objectType ? s.objectType : (0, t.parseAacAudioSpecificConfig)(a).objectType, `mp4a.40.${e}`;
      }
    }
    if ("mp3" === r) return "mp3";
    if ("opus" === r) return "opus";
    if ("vorbis" === r) return "vorbis";
    if ("flac" === r) return "flac";else if ("ac3" === r) return "ac-3";else if ("eac3" === r) return "ec-3";else if (r && i.includes(r)) return r;
    throw TypeError(`Unhandled codec '${r}'.`);
  }, "extractVideoCodecString", 0, e => {
    let {
      codec: t,
      codecDescription: i,
      colorSpace: a,
      avcCodecInfo: s,
      hevcCodecInfo: n,
      vp9CodecInfo: o,
      av1CodecInfo: c,
      proresFormat: h
    } = e;
    if ("avc" === t) {
      if ((0, r.assert)(null !== e.avcType), s) {
        let t = new Uint8Array([s.avcProfileIndication, s.profileCompatibility, s.avcLevelIndication]);
        return `avc${e.avcType}.${(0, r.bytesToHexString)(t)}`;
      }
      if (!i || i.byteLength < 4) throw TypeError("AVC decoder description is not provided or is not at least 4 bytes long.");
      return `avc${e.avcType}.${(0, r.bytesToHexString)(i.subarray(1, 4))}`;
    }
    if ("hevc" === t) {
      let e, t, a, s, o, l;
      if (n) e = n.generalProfileSpace, t = n.generalProfileIdc, a = (0, r.reverseBitsU32)(n.generalProfileCompatibilityFlags), s = n.generalTierFlag, o = n.generalLevelIdc, l = [...n.generalConstraintIndicatorFlags];else {
        if (!i || i.byteLength < 23) throw TypeError("HEVC decoder description is not provided or is not at least 23 bytes long.");
        let n = (0, r.toDataView)(i),
          c = n.getUint8(1);
        e = c >> 6 & 3, t = 31 & c, a = (0, r.reverseBitsU32)(n.getUint32(2)), s = c >> 5 & 1, o = n.getUint8(12), l = [];
        for (let e = 0; e < 6; e++) l.push(n.getUint8(6 + e));
      }
      let c = "hev1.";
      for (c += ["", "A", "B", "C"][e] + t, c += ".", c += a.toString(16).toUpperCase(), c += ".", c += 0 === s ? "L" : "H", c += o; l.length > 0 && 0 === l[l.length - 1];) l.pop();
      return l.length > 0 && (c += ".", c += l.map(e => e.toString(16).toUpperCase()).join(".")), c;
    }
    if ("vp8" === t) return "vp8";
    if ("vp9" === t) {
      if (!o) {
        let t = e.width * e.height,
          i = (0, r.last)(l).level;
        for (let e of l) if (t <= e.maxPictureSize) {
          i = e.level;
          break;
        }
        return `vp09.00.${i.toString().padStart(2, "0")}.08`;
      }
      let t = o.profile.toString().padStart(2, "0"),
        i = o.level.toString().padStart(2, "0"),
        a = o.bitDepth.toString().padStart(2, "0"),
        s = o.chromaSubsampling.toString().padStart(2, "0"),
        n = o.colourPrimaries.toString().padStart(2, "0"),
        c = o.transferCharacteristics.toString().padStart(2, "0"),
        u = o.matrixCoefficients.toString().padStart(2, "0"),
        h = o.videoFullRangeFlag.toString().padStart(2, "0"),
        f = `vp09.${t}.${i}.${a}.${s}`;
      return (f += `.${n}.${c}.${u}.${h}`).endsWith(d) && (f = f.slice(0, -d.length)), f;
    }
    if ("av1" === t) {
      if (!c) {
        let t = e.width * e.height,
          i = (0, r.last)(l).level;
        for (let e of l) if (t <= e.maxPictureSize) {
          i = e.level;
          break;
        }
        return `av01.0.${i.toString().padStart(2, "0")}M.08`;
      }
      let t = c.profile,
        i = c.level.toString().padStart(2, "0"),
        s = c.tier ? "H" : "M",
        n = c.bitDepth.toString().padStart(2, "0"),
        o = c.monochrome ? "1" : "0",
        d = 100 * c.chromaSubsamplingX + 10 * c.chromaSubsamplingY + +(c.chromaSubsamplingX && c.chromaSubsamplingY ? c.chromaSamplePosition : 0),
        h = a?.primaries ? r.COLOR_PRIMARIES_MAP[a.primaries] : 1,
        f = a?.transfer ? r.TRANSFER_CHARACTERISTICS_MAP[a.transfer] : 1,
        m = a?.matrix ? r.MATRIX_COEFFICIENTS_MAP[a.matrix] : 1,
        p = +!!a?.fullRange,
        g = `av01.${t}.${i}${s}.${n}`;
      return g += `.${o}.${d.toString().padStart(3, "0")}`, g += `.${h.toString().padStart(2, "0")}`, g += `.${f.toString().padStart(2, "0")}`, g += `.${m.toString().padStart(2, "0")}`, (g += `.${p}`).endsWith(u) && (g = g.slice(0, -u.length)), g;
    } else {
      if ("prores" === t) return h ?? "apch";
      null !== t && (0, r.assertNever)(t);
    }
    throw TypeError(`Unhandled codec '${t}'.`);
  }, "generateAv1CodecConfigurationFromCodecString", 0, e => {
    let t = e.split("."),
      r = Number(t[1]),
      i = t[2];
    return [129, (r << 5) + Number(i.slice(0, -1)), (("H" === i.slice(-1)) << 7) + ((8 !== Number(t[3])) << 6) + 0 + ((t[4] ? Number(t[4]) : 0) << 4) + ((t[5] ? Number(t[5][0]) : 1) << 3) + ((t[5] ? Number(t[5][1]) : 1) << 2) + (t[5] ? Number(t[5][2]) : 0), 0];
  }, "generateVp9CodecConfigurationFromCodecString", 0, e => {
    let t = e.split(".");
    return [1, 1, Number(t[1]), 2, 1, Number(t[2]), 3, 1, Number(t[3]), 4, 1, t[4] ? Number(t[4]) : 1];
  }, "getAudioEncoderConfigExtension", 0, e => "aac" === e ? {
    aac: {
      format: "aac"
    }
  } : "opus" === e ? {
    opus: {
      format: "opus"
    }
  } : {}, "getVideoEncoderConfigExtension", 0, e => "avc" === e ? {
    avc: {
      format: "avc"
    }
  } : "hevc" === e ? {
    hevc: {
      format: "hevc"
    }
  } : {}, "guessDescriptionForAudio", 0, e => {
    switch (e.codec) {
      case "flac":
        {
          let t = (0, r.base64ToBytes)("ZkxhQ4AAACIQABAAAAYtACWtCsRC8AANRBhVFucAcYu5ASE2m1Dxv8tw");
          if (e.sampleRate >= 1048576 || e.numberOfChannels > 8) return !1;
          return t[18] = e.sampleRate >>> 12, t[19] = e.sampleRate >>> 4, t[20] = (15 & e.sampleRate) << 4 | e.numberOfChannels - 1 << 1, t;
        }
      case "vorbis":
        {
          let t = (0, r.base64ToBytes)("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AAAAAAAAAAAIAAAYcAAACDChDBQashIAiAIAcCiKZQHHsSzgOJYFJMmyAJYF0DyApgFEEQAIAAAocAAACLBBU2JxgEJDVgIAUQAABsWxLE0TRZKkaZoniiRJ0zxPFGma53meacLzPM80IYqiaJoQRVE0TZimaaoqME1VFQAAUOAAABBgg6bE4gCFhqwEAEICAByKYlma5nmeJ4qmqZokSdM8TxRF0TRNU1VJkqZ5niiKommapqqyLE3zPFEURdNUVVWFpnmeKIqiaaqq6sLzPE8URdE0VdV14XmeJ4qiaJqq6roQRVE0TdNUTVV1XSCKpmmaqqqqrgtETxRNU1Vd13WB54miaaqqq7ouEE3TVFVVdV1ZBpimaaqq68oyQFVV1XVdV5YBqqqqruu6sgxQVdd1XVmWZQCu67qyLMsCAAAOHAAAAoygk4wqi7DRhAsPQKEhKwKAKAAAwBimFFPKMCYhpBAaxiSEFEImJaXSUqogpFJSKRWEVEoqJaOUUmopVRBSKamUCkIqJZVSAADYgQMA2IGFUGjISgAgDwCAMEYpxhhzTiKkFGPOOScRUoox55yTSjHmnHPOSSkZc8w556SUzjnnnHNSSuacc845KaVzzjnnnJRSSuecc05KKSWEzkEnpZTSOeecEwAAVOAAABBgo8jmBCNBhYasBABSAQAMjmNZmuZ5omialiRpmud5niiapiZJmuZ5nieKqsnzPE8URdE0VZXneZ4oiqJpqirXFUXTNE1VVV2yLIqmaZqq6rowTdNUVdd1XZimaaqq67oubFtVVdV1ZRm2raqq6rqyDFzXdWXZloEsu67s2rIAAPAEBwCgAhtWRzgpGgssNGQlAJABAEAYg5BCCCFlEEIKIYSUUggJAAAYcAAACDChDBQashIASAUAAIyx1lprrbXWQGettdZaa62AzFprrbXWWmuttdZaa6211lJrrbXWWmuttdZaa6211lprrbXWWmuttdZaa6211lprrbXWWmuttdZaa6211lprrbXWWmstpZRSSimllFJKKaWUUkoppZRSSgUA+lU4APg/2LA6wknRWGChISsBgHAAAMAYpRhzDEIppVQIMeacdFRai7FCiDHnJKTUWmzFc85BKCGV1mIsnnMOQikpxVZjUSmEUlJKLbZYi0qho5JSSq3VWIwxqaTWWoutxmKMSSm01FqLMRYjbE2ptdhqq7EYY2sqLbQYY4zFCF9kbC2m2moNxggjWywt1VprMMYY3VuLpbaaizE++NpSLDHWXAAAd4MDAESCjTOsJJ0VjgYXGrISAAgJACAQUooxxhhzzjnnpFKMOeaccw5CCKFUijHGnHMOQgghlIwx5pxzEEIIIYRSSsaccxBCCCGEkFLqnHMQQgghhBBKKZ1zDkIIIYQQQimlgxBCCCGEEEoopaQUQgghhBBCCKmklEIIIYRSQighlZRSCCGEEEIpJaSUUgohhFJCCKGElFJKKYUQQgillJJSSimlEkoJJYQSUikppRRKCCGUUkpKKaVUSgmhhBJKKSWllFJKIYQQSikFAAAcOAAABBhBJxlVFmGjCRcegEJDVgIAZAAAkKKUUiktRYIipRikGEtGFXNQWoqocgxSzalSziDmJJaIMYSUk1Qy5hRCDELqHHVMKQYtlRhCxhik2HJLoXMOAAAAQQCAgJAAAAMEBTMAwOAA4XMQdAIERxsAgCBEZohEw0JweFAJEBFTAUBigkIuAFRYXKRdXECXAS7o4q4DIQQhCEEsDqCABByccMMTb3jCDU7QKSp1IAAAAAAADADwAACQXAAREdHMYWRobHB0eHyAhIiMkAgAAAAAABcAfAAAJCVAREQ0cxgZGhscHR4fICEiIyQBAIAAAgAAAAAggAAEBAQAAAAAAAIAAAAEBA=="),
            i = (0, r.toDataView)(t);
          return i.setUint8(15, e.numberOfChannels), i.setUint32(16, e.sampleRate, !0), t;
        }
      default:
        return;
    }
  }, "guessDescriptionForVideo", 0, e => {}, "inferCodecFromCodecString", 0, p, "parsePcmCodec", 0, e => {
    let t;
    if ((0, r.assert)(i.includes(e)), "ulaw" === e) return {
      dataType: "ulaw",
      sampleSize: 1,
      littleEndian: !0,
      silentValue: 255
    };
    if ("alaw" === e) return {
      dataType: "alaw",
      sampleSize: 1,
      littleEndian: !0,
      silentValue: 213
    };
    let a = m.exec(e);
    (0, r.assert)(a), t = "u" === a[1] ? "unsigned" : "s" === a[1] ? "signed" : "float";
    let s = Number(a[2]) / 8;
    return {
      dataType: t,
      sampleSize: s,
      littleEndian: "be" !== a[3],
      silentValue: 128 * ("pcm-u8" === e)
    };
  }, "validateAudioChunkMetadata", 0, (e, t) => {
    if (!e) throw TypeError("Audio chunk metadata must be provided.");
    if ("object" != typeof e) throw TypeError("Audio chunk metadata must be an object.");
    if (!e.decoderConfig) throw TypeError("Audio chunk metadata must include a decoder configuration.");
    if ("object" != typeof e.decoderConfig) throw TypeError("Audio chunk metadata decoder configuration must be an object.");
    if ("string" != typeof e.decoderConfig.codec) throw TypeError("Audio chunk metadata decoder configuration must specify a codec string.");
    if (!T.some(t => e.decoderConfig.codec.startsWith(t))) throw TypeError("Audio chunk metadata decoder configuration codec string must be a valid audio codec string as specified in the Mediabunny Codec Registry.");
    if (!Number.isInteger(e.decoderConfig.sampleRate) || e.decoderConfig.sampleRate <= 0) throw TypeError("Audio chunk metadata decoder configuration must specify a valid sampleRate (positive integer).");
    if (!Number.isInteger(e.decoderConfig.numberOfChannels) || e.decoderConfig.numberOfChannels <= 0) throw TypeError("Audio chunk metadata decoder configuration must specify a valid numberOfChannels (positive integer).");
    if (void 0 !== e.decoderConfig.description && !(0, r.isAllowSharedBufferSource)(e.decoderConfig.description)) throw TypeError("Audio chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");
    if (e.decoderConfig.codec.startsWith("mp4a") && "mp4a.69" !== e.decoderConfig.codec && "mp4a.6B" !== e.decoderConfig.codec && "mp4a.6b" !== e.decoderConfig.codec) {
      if (!["mp4a.40.2", "mp4a.40.02", "mp4a.40.5", "mp4a.40.05", "mp4a.40.29", "mp4a.67"].includes(e.decoderConfig.codec)) throw TypeError("Audio chunk metadata decoder configuration codec string for AAC must be a valid AAC codec string as specified in https://www.w3.org/TR/webcodecs-aac-codec-registration/.");
    } else if (e.decoderConfig.codec.startsWith("mp3") || e.decoderConfig.codec.startsWith("mp4a")) {
      if ("mp3" !== e.decoderConfig.codec && "mp4a.69" !== e.decoderConfig.codec && "mp4a.6B" !== e.decoderConfig.codec && "mp4a.6b" !== e.decoderConfig.codec) throw TypeError('Audio chunk metadata decoder configuration codec string for MP3 must be "mp3", "mp4a.69" or "mp4a.6B".');
    } else if (e.decoderConfig.codec.startsWith("opus")) {
      if ("opus" !== e.decoderConfig.codec) throw TypeError('Audio chunk metadata decoder configuration codec string for Opus must be "opus".');
      if (e.decoderConfig.description && e.decoderConfig.description.byteLength < 18) throw TypeError("Audio chunk metadata decoder configuration description, when specified, is expected to be an Identification Header as specified in Section 5.1 of RFC 7845.");
    } else if (e.decoderConfig.codec.startsWith("vorbis")) {
      if ("vorbis" !== e.decoderConfig.codec) throw TypeError('Audio chunk metadata decoder configuration codec string for Vorbis must be "vorbis".');
      if (!e.decoderConfig.description) throw TypeError("Audio chunk metadata decoder configuration for Vorbis must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-vorbis-codec-registration/.");
    } else if (e.decoderConfig.codec.startsWith("flac")) {
      if ("flac" !== e.decoderConfig.codec) throw TypeError('Audio chunk metadata decoder configuration codec string for FLAC must be "flac".');
      if (!e.decoderConfig.description || e.decoderConfig.description.byteLength < 42) throw TypeError("Audio chunk metadata decoder configuration for FLAC must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-flac-codec-registration/.");
    } else if (e.decoderConfig.codec.startsWith("ac-3") || e.decoderConfig.codec.startsWith("ac3")) {
      if ("ac-3" !== e.decoderConfig.codec) throw TypeError('Audio chunk metadata decoder configuration codec string for AC-3 must be "ac-3".');
    } else if (e.decoderConfig.codec.startsWith("ec-3") || e.decoderConfig.codec.startsWith("eac3")) {
      if ("ec-3" !== e.decoderConfig.codec) throw TypeError('Audio chunk metadata decoder configuration codec string for EC-3 must be "ec-3".');
    } else if ((e.decoderConfig.codec.startsWith("pcm") || e.decoderConfig.codec.startsWith("ulaw") || e.decoderConfig.codec.startsWith("alaw")) && !i.includes(e.decoderConfig.codec)) throw TypeError(`Audio chunk metadata decoder configuration codec string for PCM must be one of the supported PCM codecs (${i.join(", ")}).`);
    if (null !== t && p(e.decoderConfig.codec) !== t) throw TypeError(`Audio chunk metadata decoder configuration codec string '${e.decoderConfig.codec}' does not fit to the track codec '${t}'.`);
  }, "validateSubtitleMetadata", 0, e => {
    if (!e) throw TypeError("Subtitle metadata must be provided.");
    if ("object" != typeof e) throw TypeError("Subtitle metadata must be an object.");
    if (!e.config) throw TypeError("Subtitle metadata must include a config object.");
    if ("object" != typeof e.config) throw TypeError("Subtitle metadata config must be an object.");
    if ("string" != typeof e.config.description) throw TypeError("Subtitle metadata config description must be a string.");
  }, "validateVideoChunkMetadata", 0, (e, t) => {
    if (!e) throw TypeError("Video chunk metadata must be provided.");
    if ("object" != typeof e) throw TypeError("Video chunk metadata must be an object.");
    if (!e.decoderConfig) throw TypeError("Video chunk metadata must include a decoder configuration.");
    if ("object" != typeof e.decoderConfig) throw TypeError("Video chunk metadata decoder configuration must be an object.");
    if ("string" != typeof e.decoderConfig.codec) throw TypeError("Video chunk metadata decoder configuration must specify a codec string.");
    if (!g.some(t => e.decoderConfig.codec.startsWith(t))) throw TypeError("Video chunk metadata decoder configuration codec string must be a valid video codec string as specified in the Mediabunny Codec Registry.");
    if (!Number.isInteger(e.decoderConfig.codedWidth) || e.decoderConfig.codedWidth <= 0) throw TypeError("Video chunk metadata decoder configuration must specify a valid codedWidth (positive integer).");
    if (!Number.isInteger(e.decoderConfig.codedHeight) || e.decoderConfig.codedHeight <= 0) throw TypeError("Video chunk metadata decoder configuration must specify a valid codedHeight (positive integer).");
    if (void 0 !== e.decoderConfig.displayAspectWidth && (!Number.isInteger(e.decoderConfig.displayAspectWidth) || e.decoderConfig.displayAspectWidth <= 0)) throw TypeError("Video chunk metadata decoder configuration displayAspectWidth, when defined, must be a positive integer.");
    if (void 0 !== e.decoderConfig.displayAspectHeight && (!Number.isInteger(e.decoderConfig.displayAspectHeight) || e.decoderConfig.displayAspectHeight <= 0)) throw TypeError("Video chunk metadata decoder configuration displayAspectHeight, when defined, must be a positive integer.");
    if (void 0 !== e.decoderConfig.displayAspectWidth != (void 0 !== e.decoderConfig.displayAspectHeight)) throw TypeError("Video chunk metadata decoder configuration must specify both displayAspectWidth and displayAspectHeight, or neither.");
    if (void 0 !== e.decoderConfig.description && !(0, r.isAllowSharedBufferSource)(e.decoderConfig.description)) throw TypeError("Video chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");
    if (void 0 !== e.decoderConfig.colorSpace) {
      let {
        colorSpace: t
      } = e.decoderConfig;
      if ("object" != typeof t) throw TypeError("Video chunk metadata decoder configuration colorSpace, when provided, must be an object.");
      let i = Object.keys(r.COLOR_PRIMARIES_MAP);
      if (null != t.primaries && !i.includes(t.primaries)) throw TypeError(`Video chunk metadata decoder configuration colorSpace primaries, when defined, must be one of ${i.join(", ")}.`);
      let a = Object.keys(r.TRANSFER_CHARACTERISTICS_MAP);
      if (null != t.transfer && !a.includes(t.transfer)) throw TypeError(`Video chunk metadata decoder configuration colorSpace transfer, when defined, must be one of ${a.join(", ")}.`);
      let s = Object.keys(r.MATRIX_COEFFICIENTS_MAP);
      if (null != t.matrix && !s.includes(t.matrix)) throw TypeError(`Video chunk metadata decoder configuration colorSpace matrix, when defined, must be one of ${s.join(", ")}.`);
      if (null != t.fullRange && "boolean" != typeof t.fullRange) throw TypeError("Video chunk metadata decoder configuration colorSpace fullRange, when defined, must be a boolean.");
    }
    if (e.decoderConfig.codec.startsWith("avc1") || e.decoderConfig.codec.startsWith("avc3")) {
      if (!b.test(e.decoderConfig.codec)) throw TypeError("Video chunk metadata decoder configuration codec string for AVC must be a valid AVC codec string as specified in Section 3.4 of RFC 6381.");
    } else if (e.decoderConfig.codec.startsWith("hev1") || e.decoderConfig.codec.startsWith("hvc1")) {
      if (!k.test(e.decoderConfig.codec)) throw TypeError("Video chunk metadata decoder configuration codec string for HEVC must be a valid HEVC codec string as specified in Section E.3 of ISO 14496-15.");
    } else if (e.decoderConfig.codec.startsWith("vp8")) {
      if ("vp8" !== e.decoderConfig.codec) throw TypeError('Video chunk metadata decoder configuration codec string for VP8 must be "vp8".');
    } else if (e.decoderConfig.codec.startsWith("vp09")) {
      if (!y.test(e.decoderConfig.codec)) throw TypeError('Video chunk metadata decoder configuration codec string for VP9 must be a valid VP9 codec string as specified in Section "Codecs Parameter String" of https://www.webmproject.org/vp9/mp4/.');
    } else if (e.decoderConfig.codec.startsWith("av01")) {
      if (!A.test(e.decoderConfig.codec)) throw TypeError('Video chunk metadata decoder configuration codec string for AV1 must be a valid AV1 codec string as specified in Section "Codecs Parameter String" of https://aomediacodec.github.io/av1-isobmff/.');
    } else if (h.some(t => e.decoderConfig.codec.startsWith(t)) && !h.some(t => e.decoderConfig.codec === t)) throw TypeError(`Video chunk metadata decoder configuration codec string for ProRes must be one of the valid ProRes four-character codes: ${h.join(", ")}.`);
    if (null !== t && p(e.decoderConfig.codec) !== t) throw TypeError(`Video chunk metadata decoder configuration codec string '${e.decoderConfig.codec}' does not fit to the track codec '${t}'.`);
  }]);
}
