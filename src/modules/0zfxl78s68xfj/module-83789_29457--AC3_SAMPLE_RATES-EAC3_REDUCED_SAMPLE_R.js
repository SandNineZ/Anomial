// Recovered factory; IDs 83789, 29457. Original names not inferred.
// Bundle: out/_next/static/chunks/0zfxl78s68xfj.js
e => {
  "use strict";

  var t,
    r,
    i,
    a,
    s,
    n,
    o,
    l,
    c = e.i(64572),
    d = e.i(60514),
    u = e.i(11731);
  let h = [48e3, 44100, 32e3],
    f = [24e3, 22050, 16e3];
  e.s(["AC3_SAMPLE_RATES", 0, h, "EAC3_REDUCED_SAMPLE_RATES", 0, f], 29457);
  var m = e.i(14685);
  (t = s || (s = {}))[t.NON_IDR_SLICE = 1] = "NON_IDR_SLICE", t[t.SLICE_DPA = 2] = "SLICE_DPA", t[t.SLICE_DPB = 3] = "SLICE_DPB", t[t.SLICE_DPC = 4] = "SLICE_DPC", t[t.IDR = 5] = "IDR", t[t.SEI = 6] = "SEI", t[t.SPS = 7] = "SPS", t[t.PPS = 8] = "PPS", t[t.AUD = 9] = "AUD", t[t.SPS_EXT = 13] = "SPS_EXT", (r = n || (n = {}))[r.RASL_N = 8] = "RASL_N", r[r.RASL_R = 9] = "RASL_R", r[r.BLA_W_LP = 16] = "BLA_W_LP", r[r.RSV_IRAP_VCL23 = 23] = "RSV_IRAP_VCL23", r[r.VPS_NUT = 32] = "VPS_NUT", r[r.SPS_NUT = 33] = "SPS_NUT", r[r.PPS_NUT = 34] = "PPS_NUT", r[r.AUD_NUT = 35] = "AUD_NUT", r[r.PREFIX_SEI_NUT = 39] = "PREFIX_SEI_NUT", r[r.SUFFIX_SEI_NUT = 40] = "SUFFIX_SEI_NUT";
  let p = function* (e) {
      let t = 0,
        r = -1;
      for (; t < e.length - 2;) {
        let i = e.indexOf(0, t);
        if (-1 === i || i >= e.length - 2) break;
        let a = 0;
        if ((t = i) + 3 < e.length && 0 === e[t + 1] && 0 === e[t + 2] && 1 === e[t + 3] ? a = 4 : 0 === e[t + 1] && 1 === e[t + 2] && (a = 3), 0 === a) {
          t++;
          continue;
        }
        -1 !== r && t > r && (yield {
          offset: r,
          length: t - r
        }), t = r = t + a;
      }
      -1 !== r && r < e.length && (yield {
        offset: r,
        length: e.length - r
      });
    },
    g = function* (e, t) {
      let r = 0,
        i = new DataView(e.buffer, e.byteOffset, e.byteLength);
      for (; r + t <= e.length;) {
        let e;
        1 === t ? e = i.getUint8(r) : 2 === t ? e = i.getUint16(r, !1) : 3 === t ? e = (0, d.getUint24)(i, r, !1) : ((0, d.assert)(4 === t), e = i.getUint32(r, !1)), r += t, yield {
          offset: r,
          length: e
        }, r += e;
      }
    },
    b = (e, t) => t.description ? g(e, (3 & (0, d.toUint8Array)(t.description)[4]) + 1) : p(e),
    k = e => 31 & e,
    y = e => {
      let t = [],
        r = e.length;
      for (let i = 0; i < r; i++) i + 2 < r && 0 === e[i] && 0 === e[i + 1] && 3 === e[i + 2] ? (t.push(0, 0), i += 2) : t.push(e[i]);
      return new Uint8Array(t);
    },
    A = new Uint8Array([0, 0, 0, 1]),
    T = e => {
      let t = new Uint8Array(e.reduce((e, t) => e + A.byteLength + t.byteLength, 0)),
        r = 0;
      for (let i of e) t.set(A, r), r += A.byteLength, t.set(i, r), r += i.byteLength;
      return t;
    },
    S = (e, t) => {
      let r = new Uint8Array(e.reduce((e, r) => e + t + r.byteLength, 0)),
        i = 0;
      for (let a of e) {
        let e = new DataView(r.buffer, r.byteOffset, r.byteLength);
        switch (t) {
          case 1:
            e.setUint8(i, a.byteLength);
            break;
          case 2:
            e.setUint16(i, a.byteLength, !1);
            break;
          case 3:
            (0, d.setUint24)(e, i, a.byteLength, !1);
            break;
          case 4:
            e.setUint32(i, a.byteLength, !1);
        }
        i += t, r.set(a, i), i += a.byteLength;
      }
      return r;
    },
    w = {
      1: {
        num: 1,
        den: 1
      },
      2: {
        num: 12,
        den: 11
      },
      3: {
        num: 10,
        den: 11
      },
      4: {
        num: 16,
        den: 11
      },
      5: {
        num: 40,
        den: 33
      },
      6: {
        num: 24,
        den: 11
      },
      7: {
        num: 20,
        den: 11
      },
      8: {
        num: 32,
        den: 11
      },
      9: {
        num: 80,
        den: 33
      },
      10: {
        num: 18,
        den: 11
      },
      11: {
        num: 15,
        den: 11
      },
      12: {
        num: 64,
        den: 33
      },
      13: {
        num: 160,
        den: 99
      },
      14: {
        num: 4,
        den: 3
      },
      15: {
        num: 3,
        den: 2
      },
      16: {
        num: 2,
        den: 1
      }
    },
    I = e => {
      try {
        let t = new m.Bitstream(y(e));
        t.skipBits(1), t.skipBits(2);
        let r = t.readBits(5);
        if (7 !== r) return null;
        let i = t.readAlignedByte(),
          a = t.readAlignedByte(),
          s = t.readAlignedByte();
        (0, d.readExpGolomb)(t);
        let n = 1,
          o = 0,
          l = 0,
          u = 0;
        if ((100 === i || 110 === i || 122 === i || 244 === i || 44 === i || 83 === i || 86 === i || 118 === i || 128 === i) && (n = (0, d.readExpGolomb)(t), 3 === n && (u = t.readBits(1)), o = (0, d.readExpGolomb)(t), l = (0, d.readExpGolomb)(t), t.skipBits(1), t.readBits(1))) {
          for (let e = 0; e < (3 !== n ? 8 : 12); e++) if (t.readBits(1)) {
            let r = e < 6 ? 16 : 64,
              i = 8,
              a = 8;
            for (let e = 0; e < r; e++) {
              if (0 !== a) {
                let e = (0, d.readSignedExpGolomb)(t);
                a = (i + e + 256) % 256;
              }
              i = 0 === a ? i : a;
            }
          }
        }
        (0, d.readExpGolomb)(t);
        let h = (0, d.readExpGolomb)(t);
        if (0 === h) (0, d.readExpGolomb)(t);else if (1 === h) {
          t.skipBits(1), (0, d.readSignedExpGolomb)(t), (0, d.readSignedExpGolomb)(t);
          let e = (0, d.readExpGolomb)(t);
          for (let r = 0; r < e; r++) (0, d.readSignedExpGolomb)(t);
        }
        (0, d.readExpGolomb)(t), t.skipBits(1);
        let f = (0, d.readExpGolomb)(t),
          p = (0, d.readExpGolomb)(t),
          g = 16 * (f + 1),
          b = 16 * (p + 1),
          k = g,
          A = b,
          T = t.readBits(1);
        if (T || t.skipBits(1), t.skipBits(1), t.readBits(1)) {
          let e,
            r,
            i = (0, d.readExpGolomb)(t),
            a = (0, d.readExpGolomb)(t),
            s = (0, d.readExpGolomb)(t),
            o = (0, d.readExpGolomb)(t),
            l = 0 === u ? n : 0;
          if (0 === l) e = 1, r = 2 - T;else {
            let t = 3 === n ? 1 : 2,
              i = 1 === n ? 2 : 1;
            e = t, r = i * (2 - T);
          }
          k -= e * (i + a), A -= r * (s + o);
        }
        let S = 2,
          I = 2,
          P = 2,
          v = 0,
          C = {
            num: 1,
            den: 1
          },
          x = null,
          B = null;
        if (t.readBits(1)) {
          if (t.readBits(1)) {
            let e = t.readBits(8);
            if (255 === e) C = {
              num: t.readBits(16),
              den: t.readBits(16)
            };else {
              let t = w[e];
              t && (C = t);
            }
          }
          t.readBits(1) && t.skipBits(1), t.readBits(1) && (t.skipBits(3), v = t.readBits(1), t.readBits(1) && (S = t.readBits(8), I = t.readBits(8), P = t.readBits(8))), t.readBits(1) && ((0, d.readExpGolomb)(t), (0, d.readExpGolomb)(t)), t.readBits(1) && (t.skipBits(32), t.skipBits(32), t.skipBits(1));
          let e = t.readBits(1);
          e && E(t);
          let r = t.readBits(1);
          r && E(t), (e || r) && t.skipBits(1), t.skipBits(1), t.readBits(1) && (t.skipBits(1), (0, d.readExpGolomb)(t), (0, d.readExpGolomb)(t), (0, d.readExpGolomb)(t), (0, d.readExpGolomb)(t), x = (0, d.readExpGolomb)(t), B = (0, d.readExpGolomb)(t));
        }
        if (null === x) if ((0, d.assert)(null === B), (44 === i || 86 === i || 100 === i || 110 === i || 122 === i || 244 === i) && 16 & a) x = 0, B = 0;else {
          let e = c.AVC_LEVEL_TABLE.find(e => e.level >= s) ?? (0, d.last)(c.AVC_LEVEL_TABLE),
            t = Math.min(Math.floor(e.maxDpbMbs / ((2 - T) * (p + 1) * (f + 1))), 16);
          x = t, B = t;
        }
        return (0, d.assert)(null !== B), {
          profileIdc: i,
          constraintFlags: a,
          levelIdc: s,
          frameMbsOnlyFlag: T,
          chromaFormatIdc: n,
          bitDepthLumaMinus8: o,
          bitDepthChromaMinus8: l,
          codedWidth: g,
          codedHeight: b,
          displayWidth: k,
          displayHeight: A,
          pixelAspectRatio: C,
          colourPrimaries: S,
          matrixCoefficients: P,
          transferCharacteristics: I,
          fullRangeFlag: v,
          numReorderFrames: x,
          maxDecFrameBuffering: B
        };
      } catch (e) {
        return u.Logging._error("Error parsing AVC SPS:", e), null;
      }
    },
    E = e => {
      let t = (0, d.readExpGolomb)(e);
      e.skipBits(4), e.skipBits(4);
      for (let r = 0; r <= t; r++) (0, d.readExpGolomb)(e), (0, d.readExpGolomb)(e), e.skipBits(1);
      e.skipBits(5), e.skipBits(5), e.skipBits(5), e.skipBits(5);
    },
    P = (e, t) => t.description ? g(e, (3 & (0, d.toUint8Array)(t.description)[21]) + 1) : p(e),
    v = e => e >> 1 & 63,
    C = e => {
      try {
        let t = new m.Bitstream(y(e));
        t.skipBits(16), t.readBits(4);
        let r = t.readBits(3),
          i = t.readBits(1),
          {
            general_profile_space: a,
            general_tier_flag: s,
            general_profile_idc: n,
            general_profile_compatibility_flags: o,
            general_constraint_indicator_flags: l,
            general_level_idc: c
          } = x(t, r);
        (0, d.readExpGolomb)(t);
        let u = (0, d.readExpGolomb)(t),
          h = 0;
        3 === u && (h = t.readBits(1));
        let f = (0, d.readExpGolomb)(t),
          p = (0, d.readExpGolomb)(t),
          g = f,
          b = p;
        if (t.readBits(1)) {
          let e = (0, d.readExpGolomb)(t),
            r = (0, d.readExpGolomb)(t),
            i = (0, d.readExpGolomb)(t),
            a = (0, d.readExpGolomb)(t),
            s = 1,
            n = 1,
            o = 0 === h ? u : 0;
          1 === o ? (s = 2, n = 2) : 2 === o && (s = 2, n = 1), g -= (e + r) * s, b -= (i + a) * n;
        }
        let k = (0, d.readExpGolomb)(t),
          A = (0, d.readExpGolomb)(t);
        (0, d.readExpGolomb)(t);
        let T = t.readBits(1) ? 0 : r,
          S = 0;
        for (let e = T; e <= r; e++) (0, d.readExpGolomb)(t), S = (0, d.readExpGolomb)(t), (0, d.readExpGolomb)(t);
        (0, d.readExpGolomb)(t), (0, d.readExpGolomb)(t), (0, d.readExpGolomb)(t), (0, d.readExpGolomb)(t), (0, d.readExpGolomb)(t), (0, d.readExpGolomb)(t), t.readBits(1) && t.readBits(1) && B(t), t.skipBits(1), t.skipBits(1), t.readBits(1) && (t.skipBits(4), t.skipBits(4), (0, d.readExpGolomb)(t), (0, d.readExpGolomb)(t), t.skipBits(1));
        let w = (0, d.readExpGolomb)(t);
        if (_(t, w), t.readBits(1)) {
          let e = (0, d.readExpGolomb)(t);
          for (let r = 0; r < e; r++) (0, d.readExpGolomb)(t), t.skipBits(1);
        }
        t.skipBits(1), t.skipBits(1);
        let I = 2,
          E = 2,
          P = 2,
          v = 0,
          C = 0,
          R = {
            num: 1,
            den: 1
          };
        if (t.readBits(1)) {
          let e = D(t, r);
          R = e.pixelAspectRatio, I = e.colourPrimaries, E = e.transferCharacteristics, P = e.matrixCoefficients, v = e.fullRangeFlag, C = e.minSpatialSegmentationIdc;
        }
        return {
          displayWidth: g,
          displayHeight: b,
          pixelAspectRatio: R,
          colourPrimaries: I,
          transferCharacteristics: E,
          matrixCoefficients: P,
          fullRangeFlag: v,
          maxDecFrameBuffering: S + 1,
          spsMaxSubLayersMinus1: r,
          spsTemporalIdNestingFlag: i,
          generalProfileSpace: a,
          generalTierFlag: s,
          generalProfileIdc: n,
          generalProfileCompatibilityFlags: o,
          generalConstraintIndicatorFlags: l,
          generalLevelIdc: c,
          chromaFormatIdc: u,
          bitDepthLumaMinus8: k,
          bitDepthChromaMinus8: A,
          minSpatialSegmentationIdc: C
        };
      } catch (e) {
        return u.Logging._error("Error parsing HEVC SPS:", e), null;
      }
    },
    x = (e, t) => {
      let r = e.readBits(2),
        i = e.readBits(1),
        a = e.readBits(5),
        s = 0;
      for (let t = 0; t < 32; t++) s = s << 1 | e.readBits(1);
      let n = new Uint8Array(6);
      for (let t = 0; t < 6; t++) n[t] = e.readBits(8);
      let o = e.readBits(8),
        l = [],
        c = [];
      for (let r = 0; r < t; r++) l.push(e.readBits(1)), c.push(e.readBits(1));
      if (t > 0) for (let r = t; r < 8; r++) e.skipBits(2);
      for (let r = 0; r < t; r++) l[r] && e.skipBits(88), c[r] && e.skipBits(8);
      return {
        general_profile_space: r,
        general_tier_flag: i,
        general_profile_idc: a,
        general_profile_compatibility_flags: s,
        general_constraint_indicator_flags: n,
        general_level_idc: o
      };
    },
    B = e => {
      for (let t = 0; t < 4; t++) for (let r = 0; r < (3 === t ? 2 : 6); r++) if (e.readBits(1)) {
        let r = Math.min(64, 1 << 4 + (t << 1));
        t > 1 && (0, d.readSignedExpGolomb)(e);
        for (let t = 0; t < r; t++) (0, d.readSignedExpGolomb)(e);
      } else (0, d.readExpGolomb)(e);
    },
    _ = (e, t) => {
      let r = [];
      for (let i = 0; i < t; i++) r[i] = R(e, i, t, r);
    },
    R = (e, t, r, i) => {
      let a = 0,
        s = 0,
        n = 0;
      if (0 !== t && (s = e.readBits(1)), s) {
        n = t === r ? t - ((0, d.readExpGolomb)(e) + 1) : t - 1, e.readBits(1), (0, d.readExpGolomb)(e);
        let s = i[n] ?? 0;
        for (let t = 0; t <= s; t++) e.readBits(1) || e.readBits(1);
        a = i[n];
      } else {
        let t = (0, d.readExpGolomb)(e),
          r = (0, d.readExpGolomb)(e);
        for (let r = 0; r < t; r++) (0, d.readExpGolomb)(e), e.readBits(1);
        for (let t = 0; t < r; t++) (0, d.readExpGolomb)(e), e.readBits(1);
        a = t + r;
      }
      return a;
    },
    D = (e, t) => {
      let r = 2,
        i = 2,
        a = 2,
        s = 0,
        n = 0,
        o = {
          num: 1,
          den: 1
        };
      if (e.readBits(1)) {
        let t = e.readBits(8);
        if (255 === t) o = {
          num: e.readBits(16),
          den: e.readBits(16)
        };else {
          let e = w[t];
          e && (o = e);
        }
      }
      return e.readBits(1) && e.readBits(1), e.readBits(1) && (e.readBits(3), s = e.readBits(1), e.readBits(1) && (r = e.readBits(8), i = e.readBits(8), a = e.readBits(8))), e.readBits(1) && ((0, d.readExpGolomb)(e), (0, d.readExpGolomb)(e)), e.readBits(1), e.readBits(1), e.readBits(1), e.readBits(1) && ((0, d.readExpGolomb)(e), (0, d.readExpGolomb)(e), (0, d.readExpGolomb)(e), (0, d.readExpGolomb)(e)), e.readBits(1) && (e.readBits(32), e.readBits(32), e.readBits(1) && (0, d.readExpGolomb)(e), e.readBits(1) && M(e, !0, t)), e.readBits(1) && (e.readBits(1), e.readBits(1), e.readBits(1), n = (0, d.readExpGolomb)(e), (0, d.readExpGolomb)(e), (0, d.readExpGolomb)(e), (0, d.readExpGolomb)(e), (0, d.readExpGolomb)(e)), {
        pixelAspectRatio: o,
        colourPrimaries: r,
        transferCharacteristics: i,
        matrixCoefficients: a,
        fullRangeFlag: s,
        minSpatialSegmentationIdc: n
      };
    },
    M = (e, t, r) => {
      let i = !1,
        a = !1,
        s = !1;
      t && (i = 1 === e.readBits(1), a = 1 === e.readBits(1), (i || a) && ((s = 1 === e.readBits(1)) && (e.readBits(8), e.readBits(5), e.readBits(1), e.readBits(5)), e.readBits(4), e.readBits(4), s && e.readBits(4), e.readBits(5), e.readBits(5), e.readBits(5)));
      for (let t = 0; t <= r; t++) {
        let t = 1 === e.readBits(1),
          r = !0;
        t || (r = 1 === e.readBits(1));
        let n = !1;
        r ? (0, d.readExpGolomb)(e) : n = 1 === e.readBits(1);
        let o = 1;
        n || (o = (0, d.readExpGolomb)(e) + 1), i && F(e, o, s), a && F(e, o, s);
      }
    },
    F = (e, t, r) => {
      for (let i = 0; i < t; i++) (0, d.readExpGolomb)(e), (0, d.readExpGolomb)(e), r && ((0, d.readExpGolomb)(e), (0, d.readExpGolomb)(e)), e.readBits(1);
    };
  (i = o || (o = {}))[i.audAllowed = 0] = "audAllowed", i[i.beforeFirstVcl = 1] = "beforeFirstVcl", i[i.afterFirstVcl = 2] = "afterFirstVcl", i[i.eoBitstreamAllowed = 3] = "eoBitstreamAllowed", i[i.noMoreDataAllowed = 4] = "noMoreDataAllowed";
  let U = function* (e) {
      let t = new m.Bitstream(e),
        r = () => {
          let e = 0;
          for (let r = 0; r < 8; r++) {
            let i = t.readAlignedByte();
            if (e |= (127 & i) << 7 * r, !(128 & i)) break;
            if (7 === r && 128 & i) return null;
          }
          return e >= 0x100000000 - 1 ? null : e;
        };
      for (; t.getBitsLeft() >= 8;) {
        let i;
        t.skipBits(1);
        let a = t.readBits(4),
          s = t.readBits(1),
          n = t.readBits(1);
        if (t.skipBits(1), s && t.skipBits(8), n) {
          let e = r();
          if (null === e) return;
          i = e;
        } else i = Math.floor(t.getBitsLeft() / 8);
        (0, d.assert)(t.pos % 8 == 0), yield {
          type: a,
          data: e.subarray(t.pos / 8, t.pos / 8 + i)
        }, t.skipBits(8 * i);
      }
    },
    O = [480, 960, 1920, 2880, 480, 960, 1920, 2880, 480, 960, 1920, 2880, 480, 960, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960];
  (a = l || (l = {}))[a.STREAMINFO = 0] = "STREAMINFO", a[a.VORBIS_COMMENT = 4] = "VORBIS_COMMENT", a[a.PICTURE = 6] = "PICTURE";
  let N = [2, 1, 2, 3, 3, 4, 4, 5],
    L = new Uint8Array([5, 4, 65, 67, 45, 51]),
    V = new Uint8Array([5, 4, 69, 65, 67, 51]),
    z = [1, 2, 3, 6];
  e.s(["AC3_ACMOD_CHANNEL_COUNTS", 0, N, "AC3_FRAME_SIZES", 0, [128, 138, 192, 128, 140, 192, 160, 174, 240, 160, 176, 240, 192, 208, 288, 192, 210, 288, 224, 242, 336, 224, 244, 336, 256, 278, 384, 256, 280, 384, 320, 348, 480, 320, 350, 480, 384, 416, 576, 384, 418, 576, 448, 486, 672, 448, 488, 672, 512, 556, 768, 512, 558, 768, 640, 696, 960, 640, 698, 960, 768, 834, 1152, 768, 836, 1152, 896, 974, 1344, 896, 976, 1344, 1024, 1114, 1536, 1024, 1116, 1536, 1280, 1392, 1920, 1280, 1394, 1920, 1536, 1670, 2304, 1536, 1672, 2304, 1792, 1950, 2688, 1792, 1952, 2688, 2048, 2228, 3072, 2048, 2230, 3072, 2304, 2506, 3456, 2304, 2508, 3456, 2560, 2786, 3840, 2560, 2788, 3840], "AC3_REGISTRATION_DESCRIPTOR", 0, L, "AC3_SAMPLES_PER_FRAME", 0, 1536, "AvcNalUnitType", 0, s, "EAC3_NUMBLKS_TABLE", 0, z, "EAC3_REGISTRATION_DESCRIPTOR", 0, V, "FlacBlockType", 0, l, "HevcNalUnitType", 0, n, "concatAvcNalUnits", 0, (e, t) => t.description ? S(e, (3 & (0, d.toUint8Array)(t.description)[4]) + 1) : T(e), "concatNalUnitsInAnnexB", 0, T, "concatNalUnitsInLengthPrefixed", 0, S, "createVorbisComments", 0, (e, t, r) => {
    let i = [e],
      a = d.textEncoder.encode("Mediabunny"),
      s = new Uint8Array(4 + a.length),
      n = new DataView(s.buffer);
    n.setUint32(0, a.length, !0), s.set(a, 4), i.push(s);
    let o = new Set(),
      l = (e, t) => {
        let r = `${e}=${t}`,
          a = d.textEncoder.encode(r);
        (n = new DataView((s = new Uint8Array(4 + a.length)).buffer)).setUint32(0, a.length, !0), s.set(a, 4), i.push(s), o.add(e);
      };
    for (let {
      key: e,
      value: i
    } of (0, d.keyValueIterator)(t)) switch (e) {
      case "title":
        l("TITLE", i);
        break;
      case "description":
        l("DESCRIPTION", i);
        break;
      case "artist":
        l("ARTIST", i);
        break;
      case "album":
        l("ALBUM", i);
        break;
      case "albumArtist":
        l("ALBUMARTIST", i);
        break;
      case "genre":
        l("GENRE", i);
        break;
      case "date":
        {
          let e = t.raw?.DATE ?? t.raw?.date;
          l("DATE", e && "string" == typeof e ? e : i.toISOString().slice(0, 10));
        }
        break;
      case "comment":
        l("COMMENT", i);
        break;
      case "lyrics":
        l("LYRICS", i);
        break;
      case "trackNumber":
        l("TRACKNUMBER", i.toString());
        break;
      case "tracksTotal":
        l("TRACKTOTAL", i.toString());
        break;
      case "discNumber":
        l("DISCNUMBER", i.toString());
        break;
      case "discsTotal":
        l("DISCTOTAL", i.toString());
        break;
      case "images":
        if (!r) break;
        for (let e of i) {
          let t = "coverFront" === e.kind ? 3 : 4 * ("coverBack" === e.kind),
            r = new Uint8Array(e.mimeType.length);
          for (let t = 0; t < e.mimeType.length; t++) r[t] = e.mimeType.charCodeAt(t);
          let i = d.textEncoder.encode(e.description ?? ""),
            a = new Uint8Array(8 + r.length + 4 + i.length + 16 + 4 + e.data.length),
            s = (0, d.toDataView)(a);
          s.setUint32(0, t, !1), s.setUint32(4, r.length, !1), a.set(r, 8), s.setUint32(8 + r.length, i.length, !1), a.set(i, 12 + r.length), s.setUint32(28 + r.length + i.length, e.data.length, !1), a.set(e.data, 32 + r.length + i.length), l("METADATA_BLOCK_PICTURE", (0, d.bytesToBase64)(a));
        }
        break;
      case "raw":
        break;
      default:
        (0, d.assertNever)(e);
    }
    if (t.raw) for (let e in t.raw) {
      let r = t.raw[e] ?? t.raw[e.toLowerCase()];
      "vendor" === e || null == r || o.has(e) || "string" == typeof r && l(e, r);
    }
    let c = new Uint8Array(4);
    (0, d.toDataView)(c).setUint32(0, o.size, !0), i.splice(2, 0, c);
    let u = new Uint8Array(i.reduce((e, t) => e + t.length, 0)),
      h = 0;
    for (let e of i) u.set(e, h), h += e.length;
    return u;
  }, "deserializeAvcDecoderConfigurationRecord", 0, e => {
    try {
      let t = (0, d.toDataView)(e),
        r = 0,
        i = t.getUint8(r++),
        a = t.getUint8(r++),
        s = t.getUint8(r++),
        n = t.getUint8(r++),
        o = 3 & t.getUint8(r++),
        l = 31 & t.getUint8(r++),
        c = [];
      for (let i = 0; i < l; i++) {
        let i = t.getUint16(r, !1);
        r += 2, c.push(e.subarray(r, r + i)), r += i;
      }
      let u = t.getUint8(r++),
        h = [];
      for (let i = 0; i < u; i++) {
        let i = t.getUint16(r, !1);
        r += 2, h.push(e.subarray(r, r + i)), r += i;
      }
      let f = {
        configurationVersion: i,
        avcProfileIndication: a,
        profileCompatibility: s,
        avcLevelIndication: n,
        lengthSizeMinusOne: o,
        sequenceParameterSets: c,
        pictureParameterSets: h,
        chromaFormat: null,
        bitDepthLumaMinus8: null,
        bitDepthChromaMinus8: null,
        sequenceParameterSetExt: null
      };
      if ((100 === a || 110 === a || 122 === a || 144 === a) && r + 4 <= e.length) {
        let i = 3 & t.getUint8(r++),
          a = 7 & t.getUint8(r++),
          s = 7 & t.getUint8(r++),
          n = t.getUint8(r++);
        f.chromaFormat = i, f.bitDepthLumaMinus8 = a, f.bitDepthChromaMinus8 = s;
        let o = [];
        for (let i = 0; i < n; i++) {
          let i = t.getUint16(r, !1);
          r += 2, o.push(e.subarray(r, r + i)), r += i;
        }
        f.sequenceParameterSetExt = o;
      }
      return f;
    } catch (e) {
      return u.Logging._error("Error deserializing AVC Decoder Configuration Record:", e), null;
    }
  }, "deserializeHevcDecoderConfigurationRecord", 0, e => {
    try {
      let t = (0, d.toDataView)(e),
        r = 0,
        i = t.getUint8(r++),
        a = t.getUint8(r++),
        s = t.getUint32(r, !1);
      r += 4;
      let n = e.subarray(r, r + 6);
      r += 6;
      let o = t.getUint8(r++),
        l = (15 & t.getUint8(r++)) << 8 | t.getUint8(r++),
        c = 3 & t.getUint8(r++),
        u = 3 & t.getUint8(r++),
        h = 7 & t.getUint8(r++),
        f = 7 & t.getUint8(r++),
        m = t.getUint16(r, !1);
      r += 2;
      let p = t.getUint8(r++),
        g = t.getUint8(r++),
        b = [];
      for (let i = 0; i < g; i++) {
        let i = t.getUint8(r++),
          a = i >> 7 & 1,
          s = 63 & i,
          n = t.getUint16(r, !1);
        r += 2;
        let o = [];
        for (let i = 0; i < n; i++) {
          let i = t.getUint16(r, !1);
          r += 2, o.push(e.subarray(r, r + i)), r += i;
        }
        b.push({
          arrayCompleteness: a,
          nalUnitType: s,
          nalUnits: o
        });
      }
      return {
        configurationVersion: i,
        generalProfileSpace: a >> 6 & 3,
        generalTierFlag: a >> 5 & 1,
        generalProfileIdc: 31 & a,
        generalProfileCompatibilityFlags: s,
        generalConstraintIndicatorFlags: n,
        generalLevelIdc: o,
        minSpatialSegmentationIdc: l,
        parallelismType: c,
        chromaFormatIdc: u,
        bitDepthLumaMinus8: h,
        bitDepthChromaMinus8: f,
        avgFrameRate: m,
        constantFrameRate: p >> 6 & 3,
        numTemporalLayers: p >> 3 & 7,
        temporalIdNested: p >> 2 & 1,
        lengthSizeMinusOne: 3 & p,
        arrays: b
      };
    } catch (e) {
      return u.Logging._error("Error deserializing HEVC Decoder Configuration Record:", e), null;
    }
  }, "determineVideoPacketType", 0, (e, t, r) => {
    switch (e) {
      case "avc":
        for (let e of b(r, t)) {
          let t = k(r[e.offset]);
          if (t >= s.NON_IDR_SLICE && t <= s.SLICE_DPC) break;
          if (t === s.IDR) return "key";
          if (t === s.SEI && (!(0, d.isChromium)() || (0, d.getChromiumVersion)() >= 144)) {
            let t = y(r.subarray(e.offset, e.offset + e.length)),
              i = 1;
            do {
              let e = 0;
              for (;;) {
                let r = t[i++];
                if (void 0 === r || (e += r, r < 255)) break;
              }
              let r = 0;
              for (;;) {
                let e = t[i++];
                if (void 0 === e || (r += e, e < 255)) break;
              }
              if (6 === e) {
                let e = new m.Bitstream(t);
                e.pos = 8 * i;
                let r = (0, d.readExpGolomb)(e),
                  a = e.readBits(1);
                if (0 === r && 1 === a) return "key";
              }
              i += r;
            } while (i < t.length - 1);
          }
        }
        return "delta";
      case "hevc":
        for (let e of P(r, t)) {
          let t = v(r[e.offset]);
          if (t < n.BLA_W_LP) break;
          if (t <= n.RSV_IRAP_VCL23) return "key";
        }
        return "delta";
      case "vp8":
        return 0 == (1 & r[0]) ? "key" : "delta";
      case "vp9":
        {
          let e = new m.Bitstream(r);
          if (2 !== e.readBits(2)) return null;
          let t = e.readBits(1);
          if (3 === (e.readBits(1) << 1) + t && e.skipBits(1), e.readBits(1)) return null;
          return 0 === e.readBits(1) ? "key" : "delta";
        }
      case "av1":
        {
          let e = !1;
          for (let {
            type: t,
            data: i
          } of U(r)) if (1 === t) {
            let t = new m.Bitstream(i);
            t.skipBits(4), e = !!t.readBits(1);
          } else if (3 === t || 6 === t || 7 === t) {
            if (e) return "key";
            let t = new m.Bitstream(i);
            if (t.readBits(1)) return null;
            return 0 === t.readBits(2) ? "key" : "delta";
          }
          return null;
        }
      case "prores":
        return "key";
      default:
        (0, d.assertNever)(e), (0, d.assert)(!1);
    }
  }, "extractAv1CodecInfoFromPacket", 0, e => {
    for (let {
      type: t,
      data: r
    } of U(e)) {
      if (1 !== t) continue;
      let e = new m.Bitstream(r),
        i = e.readBits(3);
      e.readBits(1);
      let a = e.readBits(1),
        s = 0,
        n = 0,
        o = 0;
      if (a) s = e.readBits(5);else {
        if (e.readBits(1) && (e.skipBits(32), e.skipBits(32), e.readBits(1))) return null;
        let t = e.readBits(1);
        t && (o = e.readBits(5), e.skipBits(32), e.skipBits(5), e.skipBits(5));
        let r = e.readBits(5);
        for (let i = 0; i <= r; i++) {
          e.skipBits(12);
          let r = e.readBits(5);
          if (0 === i && (s = r), r > 7) {
            let t = e.readBits(1);
            0 === i && (n = t);
          }
          if (t && e.readBits(1)) {
            let t = o + 1;
            e.skipBits(t), e.skipBits(t), e.skipBits(1);
          }
          e.readBits(1) && e.skipBits(4);
        }
      }
      let l = e.readBits(4),
        c = e.readBits(4),
        d = l + 1;
      e.skipBits(d);
      let u = c + 1;
      e.skipBits(u);
      if ((a ? 0 : e.readBits(1)) && (e.skipBits(4), e.skipBits(3)), e.skipBits(1), e.skipBits(1), e.skipBits(1), !a) {
        e.skipBits(1), e.skipBits(1), e.skipBits(1), e.skipBits(1);
        let t = e.readBits(1);
        t && (e.skipBits(1), e.skipBits(1));
        let r = e.readBits(1);
        (r ? 2 : e.readBits(1)) > 0 && (e.readBits(1) || e.skipBits(1)), t && e.skipBits(3);
      }
      e.skipBits(1), e.skipBits(1), e.skipBits(1);
      let h = e.readBits(1),
        f = 8;
      2 === i && h ? f = e.readBits(1) ? 12 : 10 : i <= 2 && (f = h ? 10 : 8);
      let p = 0;
      1 !== i && (p = e.readBits(1));
      let g = 1,
        b = 1,
        k = 0;
      return !p && (0 === i ? (g = 1, b = 1) : 1 === i ? (g = 0, b = 0) : 12 === f && (g = e.readBits(1)) && (b = e.readBits(1)), g && b && (k = e.readBits(2))), {
        profile: i,
        level: s,
        tier: n,
        bitDepth: f,
        monochrome: p,
        chromaSubsamplingX: g,
        chromaSubsamplingY: b,
        chromaSamplePosition: k
      };
    }
    return null;
  }, "extractAvcDecoderConfigurationRecord", 0, e => {
    try {
      let t = [],
        r = [],
        i = [];
      for (let a of p(e)) {
        let n = e.subarray(a.offset, a.offset + a.length),
          o = k(n[0]);
        o === s.SPS ? t.push(n) : o === s.PPS ? r.push(n) : o === s.SPS_EXT && i.push(n);
      }
      if (0 === t.length || 0 === r.length) return null;
      let a = t[0],
        n = I(a);
      (0, d.assert)(null !== n);
      let o = 100 === n.profileIdc || 110 === n.profileIdc || 122 === n.profileIdc || 144 === n.profileIdc;
      return {
        configurationVersion: 1,
        avcProfileIndication: n.profileIdc,
        profileCompatibility: n.constraintFlags,
        avcLevelIndication: n.levelIdc,
        lengthSizeMinusOne: 3,
        sequenceParameterSets: t,
        pictureParameterSets: r,
        chromaFormat: o ? n.chromaFormatIdc : null,
        bitDepthLumaMinus8: o ? n.bitDepthLumaMinus8 : null,
        bitDepthChromaMinus8: o ? n.bitDepthChromaMinus8 : null,
        sequenceParameterSetExt: o ? i : null
      };
    } catch (e) {
      return u.Logging._error("Error building AVC Decoder Configuration Record:", e), null;
    }
  }, "extractHevcDecoderConfigurationRecord", 0, e => {
    try {
      let t = [],
        r = [],
        i = [],
        a = [];
      for (let s of p(e)) {
        let o = e.subarray(s.offset, s.offset + s.length),
          l = v(o[0]);
        l === n.VPS_NUT ? t.push(o) : l === n.SPS_NUT ? r.push(o) : l === n.PPS_NUT ? i.push(o) : (l === n.PREFIX_SEI_NUT || l === n.SUFFIX_SEI_NUT) && a.push(o);
      }
      if (0 === r.length || 0 === i.length) return null;
      let s = C(r[0]);
      if (!s) return null;
      let o = 0;
      if (i.length > 0) {
        let e = i[0],
          t = new m.Bitstream(y(e));
        t.skipBits(16), (0, d.readExpGolomb)(t), (0, d.readExpGolomb)(t), t.skipBits(1), t.skipBits(1), t.skipBits(3), t.skipBits(1), t.skipBits(1), (0, d.readExpGolomb)(t), (0, d.readExpGolomb)(t), (0, d.readSignedExpGolomb)(t), t.skipBits(1), t.skipBits(1), t.readBits(1) && (0, d.readExpGolomb)(t), (0, d.readSignedExpGolomb)(t), (0, d.readSignedExpGolomb)(t), t.skipBits(1), t.skipBits(1), t.skipBits(1), t.skipBits(1);
        let r = t.readBits(1),
          a = t.readBits(1);
        o = r || a ? r && !a ? 2 : !r && a ? 3 : 0 : 0;
      }
      let l = [...(t.length ? [{
        arrayCompleteness: 1,
        nalUnitType: n.VPS_NUT,
        nalUnits: t
      }] : []), ...(r.length ? [{
        arrayCompleteness: 1,
        nalUnitType: n.SPS_NUT,
        nalUnits: r
      }] : []), ...(i.length ? [{
        arrayCompleteness: 1,
        nalUnitType: n.PPS_NUT,
        nalUnits: i
      }] : []), ...(a.length ? [{
        arrayCompleteness: 1,
        nalUnitType: v(a[0][0]),
        nalUnits: a
      }] : [])];
      return {
        configurationVersion: 1,
        generalProfileSpace: s.generalProfileSpace,
        generalTierFlag: s.generalTierFlag,
        generalProfileIdc: s.generalProfileIdc,
        generalProfileCompatibilityFlags: s.generalProfileCompatibilityFlags,
        generalConstraintIndicatorFlags: s.generalConstraintIndicatorFlags,
        generalLevelIdc: s.generalLevelIdc,
        minSpatialSegmentationIdc: s.minSpatialSegmentationIdc,
        parallelismType: o,
        chromaFormatIdc: s.chromaFormatIdc,
        bitDepthLumaMinus8: s.bitDepthLumaMinus8,
        bitDepthChromaMinus8: s.bitDepthChromaMinus8,
        avgFrameRate: 0,
        constantFrameRate: 0,
        numTemporalLayers: s.spsMaxSubLayersMinus1 + 1,
        temporalIdNested: s.spsTemporalIdNestingFlag,
        lengthSizeMinusOne: 3,
        arrays: l
      };
    } catch (e) {
      return u.Logging._error("Error building HEVC Decoder Configuration Record:", e), null;
    }
  }, "extractNalUnitTypeForAvc", 0, k, "extractNalUnitTypeForHevc", 0, v, "extractVp9CodecInfoFromPacket", 0, e => {
    let t = new m.Bitstream(e);
    if (2 !== t.readBits(2)) return null;
    let r = t.readBits(1),
      i = (t.readBits(1) << 1) + r;
    if (3 === i && t.skipBits(1), 1 === t.readBits(1) || 0 !== t.readBits(1) || (t.skipBits(2), 4817730 !== t.readBits(24))) return null;
    let a = 8;
    i >= 2 && (a = t.readBits(1) ? 12 : 10);
    let s = t.readBits(3),
      n = 0,
      o = 0;
    if (7 !== s) {
      if (o = t.readBits(1), 1 === i || 3 === i) {
        let e = t.readBits(1),
          r = t.readBits(1);
        n = e || r ? e && !r ? 2 : 1 : 3, t.skipBits(1);
      } else n = 1;
    } else n = 3, o = 1;
    let l = (t.readBits(16) + 1) * (t.readBits(16) + 1),
      u = (0, d.last)(c.VP9_LEVEL_TABLE).level;
    for (let e of c.VP9_LEVEL_TABLE) if (l <= e.maxPictureSize) {
      u = e.level;
      break;
    }
    return {
      profile: i,
      level: u,
      bitDepth: a,
      chromaSubsampling: n,
      videoFullRangeFlag: o,
      colourPrimaries: 2 === s ? 1 : 1 === s ? 6 : 2,
      transferCharacteristics: 2 === s ? 1 : 1 === s ? 6 : 2,
      matrixCoefficients: 7 === s ? 0 : 2 === s ? 1 : 1 === s ? 6 : 2
    };
  }, "getEac3ChannelCount", 0, e => {
    let t = e.substreams[0];
    (0, d.assert)(t);
    let r = N[t.acmod] + t.lfeon;
    if (t.numDepSub > 0) {
      let e = [2, 2, 1, 1, 2, 2, 2, 1, 1];
      for (let i = 0; i < 9; i++) t.chanLoc & 1 << 8 - i && (r += e[i]);
    }
    return r;
  }, "getEac3SampleRate", 0, e => {
    let t = e.substreams[0];
    return ((0, d.assert)(t), t.fscod < 3) ? h[t.fscod] : null !== t.fscod2 && t.fscod2 < 3 ? f[t.fscod2] : null;
  }, "iterateAvcNalUnits", 0, b, "iterateHevcNalUnits", 0, P, "iterateNalUnitsInAnnexB", 0, p, "iterateNalUnitsInLengthPrefixed", 0, g, "parseAc3SyncFrame", 0, e => {
    if (e.length < 7 || 11 !== e[0] || 119 !== e[1]) return null;
    let t = new m.Bitstream(e);
    t.skipBits(16), t.skipBits(16);
    let r = t.readBits(2);
    if (3 === r) return null;
    let i = t.readBits(6),
      a = t.readBits(5);
    if (a > 8) return null;
    let s = t.readBits(3),
      n = t.readBits(3);
    return (1 & n) != 0 && 1 !== n && t.skipBits(2), (4 & n) != 0 && t.skipBits(2), 2 === n && t.skipBits(2), {
      fscod: r,
      bsid: a,
      bsmod: s,
      acmod: n,
      lfeon: t.readBits(1),
      bitRateCode: Math.floor(i / 2)
    };
  }, "parseAvcSps", 0, I, "parseEac3Config", 0, e => {
    if (e.length < 2) return null;
    let t = new m.Bitstream(e),
      r = t.readBits(13),
      i = t.readBits(3),
      a = [];
    for (let r = 0; r <= i && !(Math.ceil(t.pos / 8) + 3 > e.length); r++) {
      let e = t.readBits(2),
        r = t.readBits(5);
      t.skipBits(1), t.skipBits(1);
      let i = t.readBits(3),
        s = t.readBits(3),
        n = t.readBits(1);
      t.skipBits(3);
      let o = t.readBits(4),
        l = 0;
      o > 0 ? l = t.readBits(9) : t.skipBits(1), a.push({
        fscod: e,
        fscod2: null,
        bsid: r,
        bsmod: i,
        acmod: s,
        lfeon: n,
        numDepSub: o,
        chanLoc: l
      });
    }
    return 0 === a.length ? null : {
      dataRate: r,
      substreams: a
    };
  }, "parseEac3SyncFrame", 0, e => {
    let t;
    if (e.length < 6 || 11 !== e[0] || 119 !== e[1]) return null;
    let r = new m.Bitstream(e);
    r.skipBits(16);
    let i = r.readBits(2);
    if (r.skipBits(3), 0 !== i && 2 !== i) return null;
    let a = r.readBits(11),
      s = r.readBits(2),
      n = 0;
    3 === s ? (n = r.readBits(2), t = 3) : t = r.readBits(2);
    let o = r.readBits(3),
      l = r.readBits(1),
      c = r.readBits(5);
    if (c < 11 || c > 16) return null;
    let d = z[t];
    return {
      dataRate: Math.round((a + 1) * (s < 3 ? h[s] / 1e3 : f[n] / 1e3) / (16 * d)),
      substreams: [{
        fscod: s,
        fscod2: n,
        bsid: c,
        bsmod: 0,
        acmod: o,
        lfeon: l,
        numDepSub: 0,
        chanLoc: 0
      }]
    };
  }, "parseHevcSps", 0, C, "parseModesFromVorbisSetupPacket", 0, e => {
    if (e.length < 7) throw Error("Setup header is too short.");
    if (5 !== e[0]) throw Error("Wrong packet type in Setup header.");
    if ("vorbis" !== String.fromCharCode(...e.slice(1, 7))) throw Error("Invalid packet signature in Setup header.");
    let t = e.length,
      r = new Uint8Array(t);
    for (let i = 0; i < t; i++) r[i] = e[t - 1 - i];
    let i = new m.Bitstream(r),
      a = 0;
    for (; i.getBitsLeft() > 97;) if (1 === i.readBits(1)) {
      a = i.pos;
      break;
    }
    if (0 === a) throw Error("Invalid Setup header: framing bit not found.");
    let s = 0,
      n = !1,
      o = 0;
    for (; i.getBitsLeft() >= 97;) {
      let e = i.pos,
        t = i.readBits(8),
        r = i.readBits(16),
        a = i.readBits(16);
      if (t > 63 || 0 !== r || 0 !== a) {
        i.pos = e;
        break;
      }
      if (i.skipBits(1), ++s > 64) break;
      i.clone().readBits(6) + 1 === s && (n = !0, o = s);
    }
    if (!n) throw Error("Invalid Setup header: mode header not found.");
    if (o > 63) throw Error(`Unsupported mode count: ${o}.`);
    let l = o;
    i.pos = 0, i.skipBits(a);
    let c = Array(l).fill(0);
    for (let e = l - 1; e >= 0; e--) i.skipBits(40), c[e] = i.readBits(1);
    return {
      modeBlockflags: c
    };
  }, "parseOpusIdentificationHeader", 0, e => {
    let t = (0, d.toDataView)(e),
      r = t.getUint8(9),
      i = t.getUint16(10, !0),
      a = t.getUint32(12, !0),
      s = t.getInt16(16, !0),
      n = t.getUint8(18),
      o = null;
    return n && (o = e.subarray(19, 21 + r)), {
      outputChannelCount: r,
      preSkip: i,
      inputSampleRate: a,
      outputGain: s,
      channelMappingFamily: n,
      channelMappingTable: o
    };
  }, "parseOpusTocByte", 0, e => {
    let t,
      r = e[0] >> 3,
      i = 3 & e[0];
    return t = 0 === i ? 1 : 1 === i || 2 === i ? 2 : 63 & e[1], {
      durationInSamples: O[r] * t
    };
  }, "readVorbisComments", 0, (e, t) => {
    let r = (0, d.toDataView)(e),
      i = 0,
      a = r.getUint32(i, !0);
    i += 4;
    let s = d.textDecoder.decode(e.subarray(i, i + a));
    i += a, a > 0 && (t.raw ??= {}, t.raw.vendor ??= s);
    let n = r.getUint32(i, !0);
    i += 4;
    for (let a = 0; a < n; a++) {
      let a = r.getUint32(i, !0);
      i += 4;
      let s = d.textDecoder.decode(e.subarray(i, i + a));
      i += a;
      let n = s.indexOf("=");
      if (-1 === n) continue;
      let o = s.slice(0, n).toUpperCase(),
        l = s.slice(n + 1);
      switch (t.raw ??= {}, t.raw[o] ??= l, o) {
        case "TITLE":
          t.title ??= l;
          break;
        case "DESCRIPTION":
          t.description ??= l;
          break;
        case "ARTIST":
          t.artist ??= l;
          break;
        case "ALBUM":
          t.album ??= l;
          break;
        case "ALBUMARTIST":
          t.albumArtist ??= l;
          break;
        case "COMMENT":
          t.comment ??= l;
          break;
        case "LYRICS":
          t.lyrics ??= l;
          break;
        case "TRACKNUMBER":
          {
            let e = l.split("/"),
              r = Number.parseInt(e[0], 10),
              i = e[1] && Number.parseInt(e[1], 10);
            Number.isInteger(r) && r > 0 && (t.trackNumber ??= r), i && Number.isInteger(i) && i > 0 && (t.tracksTotal ??= i);
          }
          break;
        case "TRACKTOTAL":
          {
            let e = Number.parseInt(l, 10);
            Number.isInteger(e) && e > 0 && (t.tracksTotal ??= e);
          }
          break;
        case "DISCNUMBER":
          {
            let e = l.split("/"),
              r = Number.parseInt(e[0], 10),
              i = e[1] && Number.parseInt(e[1], 10);
            Number.isInteger(r) && r > 0 && (t.discNumber ??= r), i && Number.isInteger(i) && i > 0 && (t.discsTotal ??= i);
          }
          break;
        case "DISCTOTAL":
          {
            let e = Number.parseInt(l, 10);
            Number.isInteger(e) && e > 0 && (t.discsTotal ??= e);
          }
          break;
        case "DATE":
          {
            let e = new Date(l);
            Number.isNaN(e.getTime()) || (t.date ??= e);
          }
          break;
        case "GENRE":
          t.genre ??= l;
          break;
        case "METADATA_BLOCK_PICTURE":
          {
            let e = (0, d.base64ToBytes)(l),
              r = (0, d.toDataView)(e),
              i = r.getUint32(0, !1),
              a = r.getUint32(4, !1),
              s = String.fromCharCode(...e.subarray(8, 8 + a)),
              n = r.getUint32(8 + a, !1),
              o = d.textDecoder.decode(e.subarray(12 + a, 12 + a + n)),
              c = r.getUint32(a + n + 28),
              u = e.subarray(a + n + 32, a + n + 32 + c);
            t.images ??= [], t.images.push({
              data: u,
              mimeType: s,
              kind: 3 === i ? "coverFront" : 4 === i ? "coverBack" : "unknown",
              name: void 0,
              description: o || void 0
            });
          }
      }
    }
  }, "sanitizeHevcPacketForChromium", 0, (e, t) => {
    let r = new Set(),
      i = o.audAllowed;
    for (let a of P(e, t)) {
      if (i === o.noMoreDataAllowed) {
        r.add(a.offset);
        continue;
      }
      let t = v(e[a.offset]);
      if (i === o.eoBitstreamAllowed && 37 !== t) {
        r.add(a.offset);
        continue;
      }
      let s = !1;
      35 === t ? i > o.audAllowed ? s = !0 : i = o.beforeFirstVcl : t <= 31 ? i > o.afterFirstVcl ? s = !0 : i = o.afterFirstVcl : 36 === t ? i !== o.afterFirstVcl ? s = !0 : i = o.eoBitstreamAllowed : 37 === t ? i < o.afterFirstVcl ? s = !0 : i = o.noMoreDataAllowed : 32 === t || 33 === t || 34 === t || 39 === t || t >= 41 && t <= 44 || t >= 48 && t <= 55 ? i > o.beforeFirstVcl ? s = !0 : i = o.beforeFirstVcl : (38 === t || 40 === t || t >= 45 && t <= 47 || t >= 56 && t <= 63) && i < o.afterFirstVcl && (s = !0), s && r.add(a.offset);
    }
    if (0 === r.size) return null;
    let a = [];
    for (let i of P(e, t)) r.has(i.offset) || a.push(e.subarray(i.offset, i.offset + i.length));
    return t.description ? S(a, (3 & (0, d.toUint8Array)(t.description)[21]) + 1) : T(a);
  }, "serializeAvcDecoderConfigurationRecord", 0, e => {
    let t = [];
    for (let r of (t.push(e.configurationVersion), t.push(e.avcProfileIndication), t.push(e.profileCompatibility), t.push(e.avcLevelIndication), t.push(252 | 3 & e.lengthSizeMinusOne), t.push(224 | 31 & e.sequenceParameterSets.length), e.sequenceParameterSets)) {
      let e = r.byteLength;
      t.push(e >> 8), t.push(255 & e);
      for (let i = 0; i < e; i++) t.push(r[i]);
    }
    for (let r of (t.push(e.pictureParameterSets.length), e.pictureParameterSets)) {
      let e = r.byteLength;
      t.push(e >> 8), t.push(255 & e);
      for (let i = 0; i < e; i++) t.push(r[i]);
    }
    if (100 === e.avcProfileIndication || 110 === e.avcProfileIndication || 122 === e.avcProfileIndication || 144 === e.avcProfileIndication) for (let r of ((0, d.assert)(null !== e.chromaFormat), (0, d.assert)(null !== e.bitDepthLumaMinus8), (0, d.assert)(null !== e.bitDepthChromaMinus8), (0, d.assert)(null !== e.sequenceParameterSetExt), t.push(252 | 3 & e.chromaFormat), t.push(248 | 7 & e.bitDepthLumaMinus8), t.push(248 | 7 & e.bitDepthChromaMinus8), t.push(e.sequenceParameterSetExt.length), e.sequenceParameterSetExt)) {
      let e = r.byteLength;
      t.push(e >> 8), t.push(255 & e);
      for (let i = 0; i < e; i++) t.push(r[i]);
    }
    return new Uint8Array(t);
  }, "serializeHevcDecoderConfigurationRecord", 0, e => {
    let t = [];
    for (let r of (t.push(e.configurationVersion), t.push((3 & e.generalProfileSpace) << 6 | (1 & e.generalTierFlag) << 5 | 31 & e.generalProfileIdc), t.push(e.generalProfileCompatibilityFlags >>> 24 & 255), t.push(e.generalProfileCompatibilityFlags >>> 16 & 255), t.push(e.generalProfileCompatibilityFlags >>> 8 & 255), t.push(255 & e.generalProfileCompatibilityFlags), t.push(...e.generalConstraintIndicatorFlags), t.push(255 & e.generalLevelIdc), t.push(240 | e.minSpatialSegmentationIdc >> 8 & 15), t.push(255 & e.minSpatialSegmentationIdc), t.push(252 | 3 & e.parallelismType), t.push(252 | 3 & e.chromaFormatIdc), t.push(248 | 7 & e.bitDepthLumaMinus8), t.push(248 | 7 & e.bitDepthChromaMinus8), t.push(e.avgFrameRate >> 8 & 255), t.push(255 & e.avgFrameRate), t.push((3 & e.constantFrameRate) << 6 | (7 & e.numTemporalLayers) << 3 | (1 & e.temporalIdNested) << 2 | 3 & e.lengthSizeMinusOne), t.push(255 & e.arrays.length), e.arrays)) for (let e of (t.push((1 & r.arrayCompleteness) << 7 | 63 & r.nalUnitType), t.push(r.nalUnits.length >> 8 & 255), t.push(255 & r.nalUnits.length), r.nalUnits)) {
      t.push(e.length >> 8 & 255), t.push(255 & e.length);
      for (let r = 0; r < e.length; r++) t.push(e[r]);
    }
    return new Uint8Array(t);
  }], 83789);
}
