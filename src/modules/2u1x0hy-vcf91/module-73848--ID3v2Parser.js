// Recovered factory; IDs 73848. Original names not inferred.
// Bundle: out/_next/static/chunks/2u1x0hy-vcf91.js
e => {
  "use strict";

  var t = e.i(81995),
    a = e.i(93432),
    r = e.i(57233),
    s = e.i(8964),
    i = e.i(20738),
    n = e.i(84724),
    o = e.i(34454);
  function l(e) {
    switch (e) {
      case 2:
        return 6;
      case 3:
      case 4:
        return 10;
      default:
        throw g(e);
    }
  }
  function d(e, a, i) {
    var n, l, d, c, h, m, u;
    switch (a) {
      case 2:
        let p;
        return n = e, l = a, d = i, (p = {
          id: (0, o.textDecode)(n.subarray(0, 3), "ascii"),
          length: t.UINT24_BE.get(n, 3)
        }).id.match(/^[A-Z0-9]{3}$/) || d.addWarning(`Invalid ID3v2.${l} frame-header-ID: ${p.id}`), p;
      case 3:
      case 4:
        let f;
        return c = e, h = a, m = i, (f = {
          id: (0, o.textDecode)(c.subarray(0, 4), "ascii"),
          length: (4 === h ? s.UINT32SYNCSAFE : t.UINT32_BE).get(c, 4),
          flags: (u = c.subarray(8, 10), 3 === h ? {
            status: {
              tag_alter_preservation: r.getBit(u, 0, 7),
              file_alter_preservation: r.getBit(u, 0, 6),
              read_only: r.getBit(u, 0, 5)
            },
            format: {
              compression: r.getBit(u, 1, 7),
              encryption: r.getBit(u, 1, 6),
              grouping_identity: r.getBit(u, 1, 5),
              unsynchronisation: !1,
              data_length_indicator: !1
            }
          } : {
            status: {
              tag_alter_preservation: r.getBit(u, 0, 6),
              file_alter_preservation: r.getBit(u, 0, 5),
              read_only: r.getBit(u, 0, 4)
            },
            format: {
              grouping_identity: r.getBit(u, 1, 6),
              compression: r.getBit(u, 1, 3),
              encryption: r.getBit(u, 1, 2),
              unsynchronisation: r.getBit(u, 1, 1),
              data_length_indicator: r.getBit(u, 1, 0)
            }
          })
        }).id.match(/^[A-Z0-9]{4}$/) || m.addWarning(`Invalid ID3v2.${h} frame-header-ID: ${f.id}`), f;
      default:
        throw g(a);
    }
  }
  function g(e) {
    throw new f(`Unexpected majorVer: ${e}`);
  }
  let c = (0, a.default)("music-metadata:id3v2:frame-parser"),
    h = "latin1",
    m = {
      encoding: h,
      bom: !1
    };
  function u(e) {
    return "RX" === e ? "Remix" : "CR" === e ? "Cover" : e.match(/^\d*$/) ? i.Genres[Number.parseInt(e, 10)] : void 0;
  }
  class p {
    constructor(e, t) {
      this.major = e, this.warningCollector = t;
    }
    readData(e, a, i) {
      let n;
      if (0 === e.length) return void this.warningCollector.addWarning(`id3v2.${this.major} header has empty tag type=${a}`);
      let {
          encoding: o,
          bom: g
        } = s.TextEncodingToken.get(e, 0),
        T = e.length,
        y = 0,
        b = [],
        I = p.getNullTerminatorLength(o);
      switch (c(`Parsing tag type=${a}, encoding=${o}, bom=${g}`), "TXXX" !== a && "T" === a[0] ? "T*" : a) {
        case "T*":
        case "GRP1":
        case "GP1":
        case "IPLS":
        case "MVIN":
        case "MVNM":
        case "PCS":
        case "PCST":
          {
            let t;
            try {
              t = p.trimNullPadding(r.decodeString(e.subarray(1), o));
            } catch (e) {
              if (e instanceof Error) {
                this.warningCollector.addWarning(`id3v2.${this.major} type=${a} header has invalid string value: ${e.message}`);
                break;
              }
              throw e;
            }
            switch (a) {
              case "TMCL":
              case "TIPL":
              case "IPLS":
                b = p.functionList(this.splitValue(a, t));
                break;
              case "TRK":
              case "TRCK":
              case "TPOS":
              case "TIT1":
              case "TIT2":
              case "TIT3":
                b = t;
                break;
              case "TCOM":
              case "TEXT":
              case "TOLY":
              case "TOPE":
              case "TPE1":
              case "TSRC":
                b = this.splitValue(a, t);
                break;
              case "TCO":
              case "TCON":
                b = this.splitValue(a, t).map(e => function (e) {
                  let t,
                    a = [],
                    r = "";
                  for (let s of e) if ("string" == typeof t) {
                    if ("(" === s && "" === t) r += "(", t = void 0;else if (")" === s) {
                      "" !== r && (a.push(r), r = "");
                      let e = u(t);
                      e && a.push(e), t = void 0;
                    } else t += s;
                  } else "(" === s ? t = "" : r += s;
                  return r && (0 === a.length && r.match(/^\d*$/) && (r = u(r)), r && a.push(r)), a;
                }(e)).reduce((e, t) => e.concat(t), []);
                break;
              case "PCS":
              case "PCST":
                b = Array.isArray(b = this.major >= 4 ? this.splitValue(a, t) : [t]) && "" === b[0] ? 1 : 0;
                break;
              default:
                b = this.major >= 4 ? this.splitValue(a, t) : [t];
            }
            break;
          }
        case "TXXX":
          {
            let t = p.readIdentifierAndData(e.subarray(1), o);
            b = {
              description: t.id,
              text: this.splitValue(a, r.decodeString(t.data, o).replace(/\x00+$/, ""))
            };
            break;
          }
        case "PIC":
        case "APIC":
          if (i) {
            let t = {};
            switch (e = e.subarray(1), this.major) {
              case 2:
                t.format = r.decodeString(e.subarray(0, 3), "latin1"), e = e.subarray(3);
                break;
              case 3:
              case 4:
                n = r.findZero(e, h), t.format = r.decodeString(e.subarray(0, n), h), e = e.subarray(n + 1);
                break;
              default:
                throw function (e) {
                  throw new f(`Unexpected majorVer: ${e}`);
                }(this.major);
            }
            t.format = p.fixPictureMimeType(t.format), t.type = s.AttachedPictureType[e[0]], e = e.subarray(1), n = r.findZero(e, o), t.description = r.decodeString(e.subarray(0, n), o), t.data = e = e.subarray(n + I), b = t;
          }
          break;
        case "CNT":
        case "PCNT":
          b = (0, r.decodeUintBE)(e);
          break;
        case "SYLT":
          {
            let a = s.SyncTextHeader.get(e, 0);
            e = e.subarray(s.SyncTextHeader.len);
            let r = {
                descriptor: "",
                language: a.language,
                contentType: a.contentType,
                timeStampFormat: a.timeStampFormat,
                syncText: []
              },
              i = !1;
            for (; e.length > 0;) {
              let s = p.readNullTerminatedString(e, a.encoding);
              if (e = e.subarray(s.len), i) {
                let a = t.UINT32_BE.get(e, 0);
                e = e.subarray(t.UINT32_BE.len), r.syncText.push({
                  text: s.text,
                  timestamp: a
                });
              } else r.descriptor = s.text, i = !0;
            }
            b = r;
            break;
          }
        case "ULT":
        case "USLT":
        case "COM":
        case "COMM":
          {
            let t = s.TextHeader.get(e, y);
            y += s.TextHeader.len;
            let a = p.readNullTerminatedString(e.subarray(y), t.encoding);
            y += a.len;
            let r = p.readNullTerminatedString(e.subarray(y), t.encoding);
            b = {
              language: t.language,
              descriptor: a.text,
              text: r.text
            };
            break;
          }
        case "UFID":
          {
            let t = p.readIdentifierAndData(e, h);
            b = {
              owner_identifier: t.id,
              identifier: t.data
            };
            break;
          }
        case "PRIV":
          {
            let t = p.readIdentifierAndData(e, h);
            b = {
              owner_identifier: t.id,
              data: t.data
            };
            break;
          }
        case "POPM":
          {
            e = e.subarray(y);
            let s = p.readNullTerminatedString(e, m),
              i = s.text;
            if (0 === (e = e.subarray(s.len)).length) {
              this.warningCollector.addWarning(`id3v2.${this.major} type=${a} POPM frame missing rating byte`), b = {
                email: i,
                rating: 0,
                counter: void 0
              };
              break;
            }
            let n = t.UINT8.get(e, 0),
              o = e.subarray(t.UINT8.len);
            b = {
              email: i,
              rating: n,
              counter: o.length > 0 ? (0, r.decodeUintBE)(o) : void 0
            };
            break;
          }
        case "GEOB":
          {
            let t = s.TextEncodingToken.get(e, 0);
            e = e.subarray(1);
            let a = p.readNullTerminatedString(e, m),
              r = a.text;
            e = e.subarray(a.len);
            let i = p.readNullTerminatedString(e, t),
              n = i.text;
            e = e.subarray(i.len);
            let o = p.readNullTerminatedString(e, t);
            b = {
              type: r,
              filename: n,
              description: o.text,
              data: e = e.subarray(o.len)
            };
            break;
          }
        case "WCOM":
        case "WCOP":
        case "WOAF":
        case "WOAR":
        case "WOAS":
        case "WORS":
        case "WPAY":
        case "WPUB":
          b = p.readNullTerminatedString(e, m).text;
          break;
        case "WXXX":
          {
            let t = s.TextEncodingToken.get(e, 0);
            e = e.subarray(1);
            let a = p.readNullTerminatedString(e, t),
              i = a.text;
            e = e.subarray(a.len), b = {
              description: i,
              url: p.trimNullPadding(r.decodeString(e, h))
            };
            break;
          }
        case "WFD":
        case "WFED":
          {
            let t = s.TextEncodingToken.get(e, 0);
            e = e.subarray(1), b = p.readNullTerminatedString(e, t).text;
            break;
          }
        case "MCDI":
          b = e.subarray(0, T);
          break;
        case "CHAP":
          {
            var P, k;
            let a, s;
            c("Reading CHAP"), n = r.findZero(e, h);
            let o = {
              label: r.decodeString(e.subarray(0, n), h),
              info: (P = e, k = n + 1, a = t.UINT32_BE.get(P, k + 8), s = t.UINT32_BE.get(P, k + 12), {
                startTime: t.UINT32_BE.get(P, k),
                endTime: t.UINT32_BE.get(P, k + 4),
                startOffset: 0xffffffff === a ? void 0 : a,
                endOffset: 0xffffffff === s ? void 0 : s
              }),
              frames: new Map()
            };
            for (y += n + 1 + 16; y < T;) {
              let t = d(e.subarray(y), this.major, this.warningCollector);
              y += l(this.major);
              let a = this.readData(e.subarray(y, y + t.length), t.id, i);
              y += t.length, o.frames.set(t.id, a);
            }
            b = o;
            break;
          }
        case "CTOC":
          {
            c("Reading CTOC");
            let t = r.findZero(e, h),
              a = r.decodeString(e.subarray(0, t), h);
            y = t + 1;
            let s = e[y++],
              n = e[y++],
              o = [];
            for (let t = 0; t < n && y < T; t++) {
              let t = r.findZero(e.subarray(y), h),
                a = r.decodeString(e.subarray(y, y + t), h);
              o.push(a), y += t + 1;
            }
            let g = {
              label: a,
              flags: {
                topLevel: (2 & s) != 0,
                ordered: (1 & s) != 0
              },
              childElementIds: o,
              frames: new Map()
            };
            for (; y < T;) {
              let t = d(e.subarray(y), this.major, this.warningCollector);
              y += l(this.major);
              let a = this.readData(e.subarray(y, y + t.length), t.id, i);
              y += t.length, g.frames.set(t.id, a);
            }
            b = g;
            break;
          }
        default:
          c(`Warning: unsupported id3v2-tag-type: ${a}`);
      }
      return b;
    }
    static readNullTerminatedString(e, t) {
      let a = 2 * !!t.bom,
        s = e.length,
        i = e.subarray(a),
        n = r.findZero(i, t.encoding);
      if (n >= i.length) return {
        text: r.decodeString(e, t.encoding),
        len: s
      };
      let o = e.subarray(0, a + n);
      return {
        text: r.decodeString(o, t.encoding),
        len: a + n + p.getNullTerminatorLength(t.encoding)
      };
    }
    static fixPictureMimeType(e) {
      switch (e = e.toLocaleLowerCase()) {
        case "jpg":
          return "image/jpeg";
        case "png":
          return "image/png";
      }
      return e;
    }
    static functionList(e) {
      let t = {};
      for (let a = 0; a + 1 < e.length; a += 2) {
        let r = e[a + 1].split(",");
        t[e[a]] = t[e[a]] ? t[e[a]].concat(r) : r;
      }
      return t;
    }
    splitValue(e, t) {
      let a;
      return this.major < 4 ? (a = t.split(/\x00/g)).length > 1 ? this.warningCollector.addWarning(`ID3v2.${this.major} ${e} uses non standard null-separator.`) : a = t.split(/\//g) : a = t.split(/\x00/g), p.trimArray(a);
    }
    static trimArray(e) {
      return e.map(e => p.trimNullPadding(e).trim());
    }
    static trimNullPadding(e) {
      let t = e.length;
      for (; t > 0 && 0 === e.charCodeAt(t - 1);) t--;
      return t === e.length ? e : e.slice(0, t);
    }
    static readIdentifierAndData(e, t) {
      let a = p.readNullTerminatedString(e, {
        encoding: t,
        bom: !1
      });
      return {
        id: a.text,
        data: e.subarray(a.len)
      };
    }
    static getNullTerminatorLength(e) {
      return e.startsWith("utf-16") ? 2 : 1;
    }
  }
  class f extends (0, n.makeUnexpectedFileContentError)("id3v2") {}
  class T {
    constructor() {
      this.tokenizer = void 0, this.id3Header = void 0, this.metadata = void 0, this.headerType = void 0, this.options = void 0;
    }
    static removeUnsyncBytes(e) {
      let t = 0,
        a = 0;
      for (; t < e.length - 1;) t !== a && (e[a] = e[t]), t += 255 === e[t] && 0 === e[t + 1] ? 2 : 1, a++;
      return t < e.length && (e[a++] = e[t]), e.subarray(0, a);
    }
    static readFrameData(e, t, a, r, s) {
      let i = new p(a, s);
      switch (a) {
        case 2:
          return i.readData(e, t.id, r);
        case 3:
        case 4:
          return t.flags?.format.unsynchronisation && (e = T.removeUnsyncBytes(e)), t.flags?.format.data_length_indicator && (e = e.subarray(4, e.length)), i.readData(e, t.id, r);
        default:
          throw function (e) {
            throw new f(`Unexpected majorVer: ${e}`);
          }(a);
      }
    }
    static makeDescriptionTagName(e, t) {
      return e + (t ? `:${t}` : "");
    }
    async parse(e, t, a) {
      this.tokenizer = t, this.metadata = e, this.options = a;
      let r = await this.tokenizer.readToken(s.ID3v2Header);
      if ("ID3" !== r.fileIdentifier) throw new f("expected ID3-header file-identifier 'ID3' was not found");
      this.id3Header = r, this.headerType = `ID3v2.${r.version.major}`, await (r.flags.isExtendedHeader ? this.parseExtendedHeader() : this.parseId3Data(r.size));
      let i = T.mapId3v2Chapters(this.metadata.native[this.headerType]);
      this.metadata.setFormat("chapters", i);
    }
    async parseExtendedHeader() {
      let e = await this.tokenizer.readToken(s.ExtendedHeader),
        t = e.size - s.ExtendedHeader.len;
      return t > 0 ? this.parseExtendedHeaderData(t, e.size) : this.parseId3Data(this.id3Header.size - e.size);
    }
    async parseExtendedHeaderData(e, t) {
      return await this.tokenizer.ignore(e), this.parseId3Data(this.id3Header.size - t);
    }
    async parseId3Data(e) {
      let a = await this.tokenizer.readToken(new t.Uint8ArrayType(e));
      for (let e of this.parseMetadata(a)) "TXXX" === e.id ? e.value && (await this.handleTag(e, e.value.text, () => e.value.description)) : await (Array.isArray(e.value) ? Promise.all(e.value.map(t => this.addTag(e.id, t))) : this.addTag(e.id, e.value));
    }
    async handleTag(e, t, a, r = e => e) {
      await Promise.all(t.map(t => this.addTag(T.makeDescriptionTagName(e.id, a(t)), r(t))));
    }
    async addTag(e, t) {
      await this.metadata.addTag(this.headerType, e, t);
    }
    parseMetadata(e) {
      let t = 0,
        a = [];
      for (; t !== e.length;) {
        let r = l(this.id3Header.version.major);
        if (t + r > e.length) {
          this.metadata.addWarning("Illegal ID3v2 tag length");
          break;
        }
        let s = e.subarray(t, t + r);
        t += r;
        let i = d(s, this.id3Header.version.major, this.metadata),
          n = e.subarray(t, t + i.length);
        t += i.length;
        let o = T.readFrameData(n, i, this.id3Header.version.major, !this.options.skipCovers, this.metadata);
        o && a.push({
          id: i.id,
          value: o
        });
      }
      return a;
    }
    static mapId3v2Chapters(e) {
      if (!e) return;
      let t = e.filter(e => "CHAP" === e.id);
      if (!t?.length) return;
      let a = e.filter(e => "CTOC" === e.id),
        r = a?.find(e => e.value.flags?.topLevel),
        s = new Map();
      for (let e of t) s.set(e.value.label, e.value);
      let i = r?.value.childElementIds,
        n = [];
      for (let e of i ?? [...s.keys()]) {
        let t = s.get(e);
        if (!t) continue;
        let a = t.frames,
          r = a.get("TIT2");
        r && n.push({
          id: e,
          title: r,
          url: a.get("WXXX"),
          start: t.info.startTime / 1e3,
          end: t.info.endTime / 1e3,
          image: a.get("APIC")
        });
      }
      return i || n.sort((e, t) => e.start - t.start), n.length ? n : void 0;
    }
  }
  e.s(["ID3v2Parser", 0, T], 73848);
}
