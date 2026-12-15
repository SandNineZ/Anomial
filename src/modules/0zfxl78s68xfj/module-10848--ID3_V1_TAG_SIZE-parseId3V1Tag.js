// Recovered factory; IDs 10848. Original names not inferred.
// Bundle: out/_next/static/chunks/0zfxl78s68xfj.js
e => {
  "use strict";

  e.s(["ID3_V1_TAG_SIZE", () => c, "ID3_V2_HEADER_SIZE", () => d, "Id3V2Writer", () => b, "parseId3V1Tag", () => h, "parseId3V2Tag", () => p, "readId3V2Header", () => m]);
  var t,
    r,
    i,
    a,
    s = e.i(51377),
    n = e.i(11731),
    o = e.i(60514),
    l = e.i(78421);
  (t = i || (i = {}))[t.Unsynchronisation = 128] = "Unsynchronisation", t[t.ExtendedHeader = 64] = "ExtendedHeader", t[t.ExperimentalIndicator = 32] = "ExperimentalIndicator", t[t.Footer = 16] = "Footer", (r = a || (a = {}))[r.ISO_8859_1 = 0] = "ISO_8859_1", r[r.UTF_16_WITH_BOM = 1] = "UTF_16_WITH_BOM", r[r.UTF_16_BE_NO_BOM = 2] = "UTF_16_BE_NO_BOM", r[r.UTF_8 = 3] = "UTF_8";
  let c = 128,
    d = 10,
    u = ["Blues", "Classic rock", "Country", "Dance", "Disco", "Funk", "Grunge", "Hip-hop", "Jazz", "Metal", "New age", "Oldies", "Other", "Pop", "Rhythm and blues", "Rap", "Reggae", "Rock", "Techno", "Industrial", "Alternative", "Ska", "Death metal", "Pranks", "Soundtrack", "Euro-techno", "Ambient", "Trip-hop", "Vocal", "Jazz & funk", "Fusion", "Trance", "Classical", "Instrumental", "Acid", "House", "Game", "Sound clip", "Gospel", "Noise", "Alternative rock", "Bass", "Soul", "Punk", "Space", "Meditative", "Instrumental pop", "Instrumental rock", "Ethnic", "Gothic", "Darkwave", "Techno-industrial", "Electronic", "Pop-folk", "Eurodance", "Dream", "Southern rock", "Comedy", "Cult", "Gangsta", "Top 40", "Christian rap", "Pop/funk", "Jungle music", "Native US", "Cabaret", "New wave", "Psychedelic", "Rave", "Showtunes", "Trailer", "Lo-fi", "Tribal", "Acid punk", "Acid jazz", "Polka", "Retro", "Musical", "Rock 'n' roll", "Hard rock", "Folk", "Folk rock", "National folk", "Swing", "Fast fusion", "Bebop", "Latin", "Revival", "Celtic", "Bluegrass", "Avantgarde", "Gothic rock", "Progressive rock", "Psychedelic rock", "Symphonic rock", "Slow rock", "Big band", "Chorus", "Easy listening", "Acoustic", "Humour", "Speech", "Chanson", "Opera", "Chamber music", "Sonata", "Symphony", "Booty bass", "Primus", "Porn groove", "Satire", "Slow jam", "Club", "Tango", "Samba", "Folklore", "Ballad", "Power ballad", "Rhythmic Soul", "Freestyle", "Duet", "Punk rock", "Drum solo", "A cappella", "Euro-house", "Dance hall", "Goa music", "Drum & bass", "Club-house", "Hardcore techno", "Terror", "Indie", "Britpop", "Negerpunk", "Polsk punk", "Beat", "Christian gangsta rap", "Heavy metal", "Black metal", "Crossover", "Contemporary Christian", "Christian rock", "Merengue", "Salsa", "Thrash metal", "Anime", "Jpop", "Synthpop", "Christmas", "Art rock", "Baroque", "Bhangra", "Big beat", "Breakbeat", "Chillout", "Downtempo", "Dub", "EBM", "Eclectic", "Electro", "Electroclash", "Emo", "Experimental", "Garage", "Global", "IDM", "Illbient", "Industro-Goth", "Jam Band", "Krautrock", "Leftfield", "Lounge", "Math rock", "New romantic", "Nu-breakz", "Post-punk", "Post-rock", "Psytrance", "Shoegaze", "Space rock", "Trop rock", "World music", "Neoclassical", "Audiobook", "Audio theatre", "Neue Deutsche Welle", "Podcast", "Indie rock", "G-Funk", "Dubstep", "Garage rock", "Psybient"],
    h = (e, t) => {
      let r,
        i = e.filePos;
      t.raw ??= {}, t.raw.TAG ??= (0, l.readBytes)(e, c - 3), e.filePos = i;
      let a = f(e, 30);
      a && (t.title ??= a);
      let s = f(e, 30);
      s && (t.artist ??= s);
      let n = f(e, 30);
      n && (t.album ??= n);
      let o = Number.parseInt(f(e, 4), 10);
      Number.isInteger(o) && o > 0 && (t.date ??= new Date(String(o)));
      let d = (0, l.readBytes)(e, 30);
      if (0 === d[28] && 0 !== d[29]) {
        let i = d[29];
        i > 0 && (t.trackNumber ??= i), e.skip(-30), r = f(e, 28), e.skip(2);
      } else e.skip(-30), r = f(e, 30);
      r && (t.comment ??= r);
      let h = (0, l.readU8)(e);
      h < u.length && (t.genre ??= u[h]);
    },
    f = (e, t) => {
      let r = (0, l.readBytes)(e, t),
        i = (0, o.coalesceIndex)(r.indexOf(0), r.length),
        a = r.subarray(0, i),
        s = "";
      for (let e = 0; e < a.length; e++) s += String.fromCharCode(a[e]);
      return s.trimEnd();
    },
    m = e => {
      let t = e.filePos,
        r = (0, l.readAscii)(e, 3),
        a = (0, l.readU8)(e),
        n = (0, l.readU8)(e),
        o = (0, l.readU8)(e),
        c = (0, l.readU32Be)(e);
      if ("ID3" !== r || 255 === a || 255 === n || (0x80808080 & c) != 0) return e.filePos = t, null;
      let u = (0, s.decodeSynchsafe)(c);
      return o & i.Footer && (u += d), {
        majorVersion: a,
        revision: n,
        flags: o,
        size: u
      };
    },
    p = (e, t, r) => {
      if (![2, 3, 4].includes(t.majorVersion)) return void n.Logging._warn(`Unsupported ID3v2 major version: ${t.majorVersion}`);
      let a = t.flags & i.Footer ? t.size - d : t.size,
        s = new g(t, (0, l.readBytes)(e, a));
      if (t.flags & i.Unsynchronisation && 3 === t.majorVersion && s.ununsynchronizeAll(), t.flags & i.ExtendedHeader) {
        let e = s.readU32();
        3 === t.majorVersion ? s.pos += e : s.pos += e - 4;
      }
      for (; s.pos <= s.bytes.length - s.frameHeaderSize();) {
        let e = s.readId3V2Frame();
        if (!e) break;
        let a = s.pos,
          o = s.pos + e.size,
          l = !1,
          c = !1,
          d = !1;
        if (3 === t.majorVersion ? (l = !!(64 & e.flags), c = !!(128 & e.flags)) : 4 === t.majorVersion && (l = !!(4 & e.flags), c = !!(8 & e.flags), d = !!(2 & e.flags) || !!(t.flags & i.Unsynchronisation)), l) {
          n.Logging._warn(`Skipping encrypted ID3v2 frame ${e.id}`), s.pos = o;
          continue;
        }
        if (c) {
          n.Logging._warn(`Skipping compressed ID3v2 frame ${e.id}`), s.pos = o;
          continue;
        }
        if (d && s.ununsynchronizeRegion(s.pos, o), r.raw ??= {}, "TXXX" === e.id) {
          let e = r.raw.TXXX ??= {},
            t = s.readId3V2TextEncoding(),
            i = s.readId3V2Text(t, o),
            a = s.readId3V2Text(t, o);
          e[i] ??= a;
        } else "T" === e.id[0] ? r.raw[e.id] ??= s.readId3V2EncodingAndText(o) : r.raw[e.id] ??= s.readBytes(e.size);
        switch (s.pos = a, e.id) {
          case "TIT2":
          case "TT2":
            r.title ??= s.readId3V2EncodingAndText(o);
            break;
          case "TIT3":
          case "TT3":
            r.description ??= s.readId3V2EncodingAndText(o);
            break;
          case "TPE1":
          case "TP1":
            r.artist ??= s.readId3V2EncodingAndText(o);
            break;
          case "TALB":
          case "TAL":
            r.album ??= s.readId3V2EncodingAndText(o);
            break;
          case "TPE2":
          case "TP2":
            r.albumArtist ??= s.readId3V2EncodingAndText(o);
            break;
          case "TRCK":
          case "TRK":
            {
              let e = s.readId3V2EncodingAndText(o).split("/"),
                t = Number.parseInt(e[0], 10),
                i = e[1] && Number.parseInt(e[1], 10);
              Number.isInteger(t) && t > 0 && (r.trackNumber ??= t), i && Number.isInteger(i) && i > 0 && (r.tracksTotal ??= i);
            }
            break;
          case "TPOS":
          case "TPA":
            {
              let e = s.readId3V2EncodingAndText(o).split("/"),
                t = Number.parseInt(e[0], 10),
                i = e[1] && Number.parseInt(e[1], 10);
              Number.isInteger(t) && t > 0 && (r.discNumber ??= t), i && Number.isInteger(i) && i > 0 && (r.discsTotal ??= i);
            }
            break;
          case "TCON":
          case "TCO":
            {
              let e = s.readId3V2EncodingAndText(o),
                t = /^\((\d+)\)/.exec(e);
              if (t) {
                let e = Number.parseInt(t[1]);
                if (void 0 !== u[e]) {
                  r.genre ??= u[e];
                  break;
                }
              }
              if (t = /^\d+$/.exec(e)) {
                let e = Number.parseInt(t[0]);
                if (void 0 !== u[e]) {
                  r.genre ??= u[e];
                  break;
                }
              }
              r.genre ??= e;
            }
            break;
          case "TDRC":
          case "TDAT":
            {
              let e = new Date(s.readId3V2EncodingAndText(o));
              Number.isNaN(e.getTime()) || (r.date ??= e);
            }
            break;
          case "TYER":
          case "TYE":
            {
              let e = Number.parseInt(s.readId3V2EncodingAndText(o), 10);
              Number.isInteger(e) && (r.date ??= new Date(String(e)));
            }
            break;
          case "USLT":
          case "ULT":
            {
              let e = s.readU8();
              s.pos += 3, s.readId3V2Text(e, o), r.lyrics ??= s.readId3V2Text(e, o);
            }
            break;
          case "COMM":
          case "COM":
            {
              let e = s.readU8();
              s.pos += 3, s.readId3V2Text(e, o), r.comment ??= s.readId3V2Text(e, o);
            }
            break;
          case "APIC":
          case "PIC":
            {
              let e,
                i = s.readId3V2TextEncoding();
              if (2 === t.majorVersion) {
                let t = s.readAscii(3);
                e = "PNG" === t ? "image/png" : "JPG" === t ? "image/jpeg" : "image/*";
              } else e = s.readId3V2Text(i, o);
              let a = s.readU8(),
                n = s.readId3V2Text(i, o).trimEnd(),
                l = o - s.pos;
              if (l >= 0) {
                let t = s.readBytes(l);
                r.images || (r.images = []), r.images.push({
                  data: t,
                  mimeType: e,
                  kind: 3 === a ? "coverFront" : 4 === a ? "coverBack" : "unknown",
                  description: n
                });
              }
            }
            break;
          default:
            s.pos += e.size;
        }
        s.pos = o;
      }
    };
  class g {
    constructor(e, t) {
      this.header = e, this.bytes = t, this.pos = 0, this.view = new DataView(t.buffer, t.byteOffset, t.byteLength);
    }
    frameHeaderSize() {
      return 2 === this.header.majorVersion ? 6 : 10;
    }
    ununsynchronizeAll() {
      let e = [];
      for (let t = 0; t < this.bytes.length; t++) {
        let r = this.bytes[t];
        e.push(r), 255 === r && t !== this.bytes.length - 1 && 0 === this.bytes[t] && t++;
      }
      this.bytes = new Uint8Array(e), this.view = new DataView(this.bytes.buffer);
    }
    ununsynchronizeRegion(e, t) {
      let r = [];
      for (let i = e; i < t; i++) {
        let e = this.bytes[i];
        r.push(e), 255 === e && i !== t - 1 && 0 === this.bytes[i + 1] && i++;
      }
      let i = this.bytes.subarray(0, e),
        a = this.bytes.subarray(t);
      this.bytes = new Uint8Array(i.length + r.length + a.length), this.bytes.set(i, 0), this.bytes.set(r, i.length), this.bytes.set(a, i.length + r.length), this.view = new DataView(this.bytes.buffer);
    }
    readBytes(e) {
      let t = this.bytes.subarray(this.pos, this.pos + e);
      return this.pos += e, t;
    }
    readU8() {
      let e = this.view.getUint8(this.pos);
      return this.pos += 1, e;
    }
    readU16() {
      let e = this.view.getUint16(this.pos, !1);
      return this.pos += 2, e;
    }
    readU24() {
      let e = this.view.getUint16(this.pos, !1),
        t = this.view.getUint8(this.pos + 2);
      return this.pos += 3, 256 * e + t;
    }
    readU32() {
      let e = this.view.getUint32(this.pos, !1);
      return this.pos += 4, e;
    }
    readAscii(e) {
      let t = "";
      for (let r = 0; r < e; r++) t += String.fromCharCode(this.view.getUint8(this.pos + r));
      return this.pos += e, t;
    }
    readId3V2Frame() {
      if (2 === this.header.majorVersion) {
        let e = this.readAscii(3);
        return "\0\0\0" === e ? null : {
          id: e,
          size: this.readU24(),
          flags: 0
        };
      }
      {
        let e = this.readAscii(4);
        if ("\0\0\0\0" === e) return null;
        let t = this.readU32(),
          r = 4 === this.header.majorVersion ? (0, s.decodeSynchsafe)(t) : t,
          i = this.readU16(),
          a = this.pos,
          n = e => {
            let t = this.pos + e;
            if (t > this.bytes.length) return !1;
            if (t <= this.bytes.length - this.frameHeaderSize()) {
              this.pos += e;
              let t = this.readAscii(4);
              if ("\0\0\0\0" !== t && !/[0-9A-Z]{4}/.test(t)) return !1;
            }
            return !0;
          };
        if (!n(r)) {
          let e = 4 === this.header.majorVersion ? t : (0, s.decodeSynchsafe)(t);
          n(e) && (r = e);
        }
        return this.pos = a, {
          id: e,
          size: r,
          flags: i
        };
      }
    }
    readId3V2TextEncoding() {
      let e = this.readU8();
      if (e > 3) throw Error(`Unsupported text encoding: ${e}`);
      return e;
    }
    readId3V2Text(e, t) {
      let r = this.pos,
        i = this.readBytes(t - this.pos);
      switch (e) {
        case a.ISO_8859_1:
          {
            let e = "";
            for (let t = 0; t < i.length; t++) {
              let a = i[t];
              if (0 === a) {
                this.pos = r + t + 1;
                break;
              }
              e += String.fromCharCode(a);
            }
            return e;
          }
        case a.UTF_16_WITH_BOM:
          if (255 === i[0] && 254 === i[1]) {
            let e = new TextDecoder("utf-16le"),
              t = (0, o.coalesceIndex)(i.findIndex((e, t) => 0 === e && 0 === i[t + 1] && t % 2 == 0), i.length);
            return this.pos = r + Math.min(t + 2, i.length), e.decode(i.subarray(2, t));
          }
          if (254 === i[0] && 255 === i[1]) {
            let e = new TextDecoder("utf-16be"),
              t = (0, o.coalesceIndex)(i.findIndex((e, t) => 0 === e && 0 === i[t + 1] && t % 2 == 0), i.length);
            return this.pos = r + Math.min(t + 2, i.length), e.decode(i.subarray(2, t));
          }
          {
            let e = (0, o.coalesceIndex)(i.findIndex(e => 0 === e), i.length);
            return this.pos = r + Math.min(e + 1, i.length), o.textDecoder.decode(i.subarray(0, e));
          }
        case a.UTF_16_BE_NO_BOM:
          {
            let e = new TextDecoder("utf-16be"),
              t = (0, o.coalesceIndex)(i.findIndex((e, t) => 0 === e && 0 === i[t + 1] && t % 2 == 0), i.length);
            return this.pos = r + Math.min(t + 2, i.length), e.decode(i.subarray(0, t));
          }
        case a.UTF_8:
          {
            let e = (0, o.coalesceIndex)(i.findIndex(e => 0 === e), i.length);
            return this.pos = r + Math.min(e + 1, i.length), o.textDecoder.decode(i.subarray(0, e));
          }
      }
    }
    readId3V2EncodingAndText(e) {
      if (this.pos >= e) return "";
      let t = this.readId3V2TextEncoding();
      return this.readId3V2Text(t, e);
    }
  }
  class b {
    constructor(e) {
      this.helper = new Uint8Array(8), this.helperView = (0, o.toDataView)(this.helper), this.writer = e;
    }
    writeId3V2Tag(e) {
      let t = this.writer.getPos();
      this.writeAscii("ID3"), this.writeU8(4), this.writeU8(0), this.writeU8(0), this.writeSynchsafeU32(0);
      let r = this.writer.getPos(),
        i = new Set();
      for (let {
        key: t,
        value: r
      } of (0, o.keyValueIterator)(e)) switch (t) {
        case "title":
          this.writeId3V2TextFrame("TIT2", r), i.add("TIT2");
          break;
        case "description":
          this.writeId3V2TextFrame("TIT3", r), i.add("TIT3");
          break;
        case "artist":
          this.writeId3V2TextFrame("TPE1", r), i.add("TPE1");
          break;
        case "album":
          this.writeId3V2TextFrame("TALB", r), i.add("TALB");
          break;
        case "albumArtist":
          this.writeId3V2TextFrame("TPE2", r), i.add("TPE2");
          break;
        case "trackNumber":
          {
            let t = void 0 !== e.tracksTotal ? `${r}/${e.tracksTotal}` : r.toString();
            this.writeId3V2TextFrame("TRCK", t), i.add("TRCK");
          }
          break;
        case "discNumber":
          {
            let t = void 0 !== e.discsTotal ? `${r}/${e.discsTotal}` : r.toString();
            this.writeId3V2TextFrame("TPOS", t), i.add("TPOS");
          }
          break;
        case "genre":
          this.writeId3V2TextFrame("TCON", r), i.add("TCON");
          break;
        case "date":
          this.writeId3V2TextFrame("TDRC", r.toISOString().slice(0, 10)), i.add("TDRC");
          break;
        case "lyrics":
          this.writeId3V2LyricsFrame(r), i.add("USLT");
          break;
        case "comment":
          this.writeId3V2CommentFrame(r), i.add("COMM");
          break;
        case "images":
          {
            let e = {
              coverFront: 3,
              coverBack: 4,
              unknown: 0
            };
            for (let t of r) {
              let r = e[t.kind] ?? 0,
                i = t.description ?? "";
              this.writeId3V2ApicFrame(t.mimeType, r, i, t.data);
            }
          }
          break;
        case "tracksTotal":
        case "discsTotal":
        case "raw":
          break;
        default:
          (0, o.assertNever)(t);
      }
      if (e.raw) for (let t in e.raw) {
        let r,
          s = e.raw[t];
        if (!(null == s || 4 !== t.length || i.has(t))) {
          if ("string" == typeof s) {
            if ((0, o.isIso88591Compatible)(s)) {
              (r = new Uint8Array(s.length + 2))[0] = a.ISO_8859_1;
              for (let e = 0; e < s.length; e++) r[e + 1] = s.charCodeAt(e);
            } else {
              let e = o.textEncoder.encode(s);
              (r = new Uint8Array(e.byteLength + 2))[0] = a.UTF_8, r.set(e, 1);
            }
          } else if (s instanceof Uint8Array) r = s;else {
            if (!("TXXX" === t && (0, o.isRecordStringString)(s))) continue;
            for (let e in s) {
              let t = s[e],
                r = (0, o.isIso88591Compatible)(e) && (0, o.isIso88591Compatible)(t),
                i = r ? null : o.textEncoder.encode(e),
                n = r ? null : o.textEncoder.encode(t),
                l = 1 + (r ? e.length : i.byteLength) + 1 + (r ? t.length : n.byteLength) + 1;
              this.writeAscii("TXXX"), this.writeSynchsafeU32(l), this.writeU16(0), this.writeU8(r ? a.ISO_8859_1 : a.UTF_8), r ? (this.writeIsoString(e), this.writeIsoString(t)) : (this.writer.write(i), this.writeU8(0), this.writer.write(n), this.writeU8(0));
            }
            continue;
          }
          this.writeAscii(t), this.writeSynchsafeU32(r.byteLength), this.writeU16(0), this.writer.write(r);
        }
      }
      let s = this.writer.getPos(),
        n = s - r;
      return this.writer.seek(t + 6), this.writeSynchsafeU32(n), this.writer.seek(s), n + 10;
    }
    writeU8(e) {
      this.helper[0] = e, this.writer.write(this.helper.subarray(0, 1));
    }
    writeU16(e) {
      this.helperView.setUint16(0, e, !1), this.writer.write(this.helper.subarray(0, 2));
    }
    writeU32(e) {
      this.helperView.setUint32(0, e, !1), this.writer.write(this.helper.subarray(0, 4));
    }
    writeAscii(e) {
      for (let t = 0; t < e.length; t++) this.helper[t] = e.charCodeAt(t);
      this.writer.write(this.helper.subarray(0, e.length));
    }
    writeSynchsafeU32(e) {
      this.writeU32((0, s.encodeSynchsafe)(e));
    }
    writeIsoString(e) {
      let t = new Uint8Array(e.length + 1);
      for (let r = 0; r < e.length; r++) t[r] = e.charCodeAt(r);
      this.writer.write(t);
    }
    writeUtf8String(e) {
      let t = o.textEncoder.encode(e);
      this.writer.write(t), this.writeU8(0);
    }
    writeId3V2TextFrame(e, t) {
      let r = (0, o.isIso88591Compatible)(t),
        i = r ? t.length : o.textEncoder.encode(t).byteLength;
      this.writeAscii(e), this.writeSynchsafeU32(1 + i + 1), this.writeU16(0), this.writeU8(r ? a.ISO_8859_1 : a.UTF_8), r ? this.writeIsoString(t) : this.writeUtf8String(t);
    }
    writeId3V2LyricsFrame(e) {
      let t = (0, o.isIso88591Compatible)(e),
        r = 5 + e.length + 1;
      this.writeAscii("USLT"), this.writeSynchsafeU32(r), this.writeU16(0), this.writeU8(t ? a.ISO_8859_1 : a.UTF_8), this.writeAscii("und"), t ? (this.writeIsoString(""), this.writeIsoString(e)) : (this.writeUtf8String(""), this.writeUtf8String(e));
    }
    writeId3V2CommentFrame(e) {
      let t = (0, o.isIso88591Compatible)(e),
        r = t ? e.length : o.textEncoder.encode(e).byteLength;
      this.writeAscii("COMM"), this.writeSynchsafeU32(5 + r + 1), this.writeU16(0), this.writeU8(t ? a.ISO_8859_1 : a.UTF_8), this.writeU8(117), this.writeU8(110), this.writeU8(100), t ? (this.writeIsoString(""), this.writeIsoString(e)) : (this.writeUtf8String(""), this.writeUtf8String(e));
    }
    writeId3V2ApicFrame(e, t, r, i) {
      let s = (0, o.isIso88591Compatible)(e) && (0, o.isIso88591Compatible)(r),
        n = s ? r.length : o.textEncoder.encode(r).byteLength,
        l = 1 + e.length + 1 + 1 + n + 1 + i.byteLength;
      this.writeAscii("APIC"), this.writeSynchsafeU32(l), this.writeU16(0), this.writeU8(s ? a.ISO_8859_1 : a.UTF_8), s ? this.writeIsoString(e) : this.writeUtf8String(e), this.writeU8(t), s ? this.writeIsoString(r) : this.writeUtf8String(r), this.writer.write(i);
    }
  }
}
