// Recovered factory; IDs 73848. Original names not inferred.
// Bundle: out/_next/static/chunks/3ygzvex4av1ro.js
e => {
  "use strict";

  var t = e.i(81995),
    a = e.i(93432),
    r = e.i(57233),
    i = e.i(8964),
    s = e.i(20738),
    n = e.i(84724),
    d = e.i(34454);
  function o(e) {
    switch (e) {
      case 2:
        return 6;
      case 3:
      case 4:
        return 10;
      default:
        throw c(e);
    }
  }
  function l(e, a, s) {
    var n, o, l, h, u, g, m;
    switch (a) {
      case 2:
        let p;
        return n = e, o = a, l = s, (p = {
          id: (0, d.textDecode)(n.subarray(0, 3), "ascii"),
          length: t.UINT24_BE.get(n, 3)
        }).id.match(/^[A-Z0-9]{3}$/) || l.addWarning(`Invalid ID3v2.${o} frame-header-ID: ${p.id}`), p;
      case 3:
      case 4:
        let f;
        return h = e, u = a, g = s, (f = {
          id: (0, d.textDecode)(h.subarray(0, 4), "ascii"),
          length: (4 === u ? i.UINT32SYNCSAFE : t.UINT32_BE).get(h, 4),
          flags: (m = h.subarray(8, 10), 3 === u ? {
            status: {
              tag_alter_preservation: r.getBit(m, 0, 7),
              file_alter_preservation: r.getBit(m, 0, 6),
              read_only: r.getBit(m, 0, 5)
            },
            format: {
              compression: r.getBit(m, 1, 7),
              encryption: r.getBit(m, 1, 6),
              grouping_identity: r.getBit(m, 1, 5),
              unsynchronisation: !1,
              data_length_indicator: !1
            }
          } : {
            status: {
              tag_alter_preservation: r.getBit(m, 0, 6),
              file_alter_preservation: r.getBit(m, 0, 5),
              read_only: r.getBit(m, 0, 4)
            },
            format: {
              grouping_identity: r.getBit(m, 1, 6),
              compression: r.getBit(m, 1, 3),
              encryption: r.getBit(m, 1, 2),
              unsynchronisation: r.getBit(m, 1, 1),
              data_length_indicator: r.getBit(m, 1, 0)
            }
          })
        }).id.match(/^[A-Z0-9]{4}$/) || g.addWarning(`Invalid ID3v2.${u} frame-header-ID: ${f.id}`), f;
      default:
        throw c(a);
    }
  }
  function c(e) {
    throw new f(`Unexpected majorVer: ${e}`);
  }
  let h = (0, a.default)("music-metadata:id3v2:frame-parser"),
    u = "latin1",
    g = {
      encoding: u,
      bom: !1
    };
  function m(e) {
    return "RX" === e ? "Remix" : "CR" === e ? "Cover" : e.match(/^\d*$/) ? s.Genres[Number.parseInt(e, 10)] : void 0;
  }
  class p {
    constructor(e, t) {
      this.major = e, this.warningCollector = t;
    }
    readData(e, a, s) {
      let n;
      if (0 === e.length) return void this.warningCollector.addWarning(`id3v2.${this.major} header has empty tag type=${a}`);
      let {
          encoding: d,
          bom: c
        } = i.TextEncodingToken.get(e, 0),
        y = e.length,
        T = 0,
        b = [],
        k = p.getNullTerminatorLength(d);
      switch (h(`Parsing tag type=${a}, encoding=${d}, bom=${c}`), "TXXX" !== a && "T" === a[0] ? "T*" : a) {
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
              t = p.trimNullPadding(r.decodeString(e.subarray(1), d));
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
                  for (let i of e) if ("string" == typeof t) {
                    if ("(" === i && "" === t) r += "(", t = void 0;else if (")" === i) {
                      "" !== r && (a.push(r), r = "");
                      let e = m(t);
                      e && a.push(e), t = void 0;
                    } else t += i;
                  } else "(" === i ? t = "" : r += i;
                  return r && (0 === a.length && r.match(/^\d*$/) && (r = m(r)), r && a.push(r)), a;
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
            let t = p.readIdentifierAndData(e.subarray(1), d);
            b = {
              description: t.id,
              text: this.splitValue(a, r.decodeString(t.data, d).replace(/\x00+$/, ""))
            };
            break;
          }
        case "PIC":
        case "APIC":
          if (s) {
            let t = {};
            switch (e = e.subarray(1), this.major) {
              case 2:
                t.format = r.decodeString(e.subarray(0, 3), "latin1"), e = e.subarray(3);
                break;
              case 3:
              case 4:
                n = r.findZero(e, u), t.format = r.decodeString(e.subarray(0, n), u), e = e.subarray(n + 1);
                break;
              default:
                throw function (e) {
                  throw new f(`Unexpected majorVer: ${e}`);
                }(this.major);
            }
            t.format = p.fixPictureMimeType(t.format), t.type = i.AttachedPictureType[e[0]], e = e.subarray(1), n = r.findZero(e, d), t.description = r.decodeString(e.subarray(0, n), d), t.data = e = e.subarray(n + k), b = t;
          }
          break;
        case "CNT":
        case "PCNT":
          b = (0, r.decodeUintBE)(e);
          break;
        case "SYLT":
          {
            let a = i.SyncTextHeader.get(e, 0);
            e = e.subarray(i.SyncTextHeader.len);
            let r = {
                descriptor: "",
                language: a.language,
                contentType: a.contentType,
                timeStampFormat: a.timeStampFormat,
                syncText: []
              },
              s = !1;
            for (; e.length > 0;) {
              let i = p.readNullTerminatedString(e, a.encoding);
              if (e = e.subarray(i.len), s) {
                let a = t.UINT32_BE.get(e, 0);
                e = e.subarray(t.UINT32_BE.len), r.syncText.push({
                  text: i.text,
                  timestamp: a
                });
              } else r.descriptor = i.text, s = !0;
            }
            b = r;
            break;
          }
        case "ULT":
        case "USLT":
        case "COM":
        case "COMM":
          {
            let t = i.TextHeader.get(e, T);
            T += i.TextHeader.len;
            let a = p.readNullTerminatedString(e.subarray(T), t.encoding);
            T += a.len;
            let r = p.readNullTerminatedString(e.subarray(T), t.encoding);
            b = {
              language: t.language,
              descriptor: a.text,
              text: r.text
            };
            break;
          }
        case "UFID":
          {
            let t = p.readIdentifierAndData(e, u);
            b = {
              owner_identifier: t.id,
              identifier: t.data
            };
            break;
          }
        case "PRIV":
          {
            let t = p.readIdentifierAndData(e, u);
            b = {
              owner_identifier: t.id,
              data: t.data
            };
            break;
          }
        case "POPM":
          {
            e = e.subarray(T);
            let i = p.readNullTerminatedString(e, g),
              s = i.text;
            if (0 === (e = e.subarray(i.len)).length) {
              this.warningCollector.addWarning(`id3v2.${this.major} type=${a} POPM frame missing rating byte`), b = {
                email: s,
                rating: 0,
                counter: void 0
              };
              break;
            }
            let n = t.UINT8.get(e, 0),
              d = e.subarray(t.UINT8.len);
            b = {
              email: s,
              rating: n,
              counter: d.length > 0 ? (0, r.decodeUintBE)(d) : void 0
            };
            break;
          }
        case "GEOB":
          {
            let t = i.TextEncodingToken.get(e, 0);
            e = e.subarray(1);
            let a = p.readNullTerminatedString(e, g),
              r = a.text;
            e = e.subarray(a.len);
            let s = p.readNullTerminatedString(e, t),
              n = s.text;
            e = e.subarray(s.len);
            let d = p.readNullTerminatedString(e, t);
            b = {
              type: r,
              filename: n,
              description: d.text,
              data: e = e.subarray(d.len)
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
          b = p.readNullTerminatedString(e, g).text;
          break;
        case "WXXX":
          {
            let t = i.TextEncodingToken.get(e, 0);
            e = e.subarray(1);
            let a = p.readNullTerminatedString(e, t),
              s = a.text;
            e = e.subarray(a.len), b = {
              description: s,
              url: p.trimNullPadding(r.decodeString(e, u))
            };
            break;
          }
        case "WFD":
        case "WFED":
          {
            let t = i.TextEncodingToken.get(e, 0);
            e = e.subarray(1), b = p.readNullTerminatedString(e, t).text;
            break;
          }
        case "MCDI":
          b = e.subarray(0, y);
          break;
        case "CHAP":
          {
            var w, v;
            let a, i;
            h("Reading CHAP"), n = r.findZero(e, u);
            let d = {
              label: r.decodeString(e.subarray(0, n), u),
              info: (w = e, v = n + 1, a = t.UINT32_BE.get(w, v + 8), i = t.UINT32_BE.get(w, v + 12), {
                startTime: t.UINT32_BE.get(w, v),
                endTime: t.UINT32_BE.get(w, v + 4),
                startOffset: 0xffffffff === a ? void 0 : a,
                endOffset: 0xffffffff === i ? void 0 : i
              }),
              frames: new Map()
            };
            for (T += n + 1 + 16; T < y;) {
              let t = l(e.subarray(T), this.major, this.warningCollector);
              T += o(this.major);
              let a = this.readData(e.subarray(T, T + t.length), t.id, s);
              T += t.length, d.frames.set(t.id, a);
            }
            b = d;
            break;
          }
        case "CTOC":
          {
            h("Reading CTOC");
            let t = r.findZero(e, u),
              a = r.decodeString(e.subarray(0, t), u);
            T = t + 1;
            let i = e[T++],
              n = e[T++],
              d = [];
            for (let t = 0; t < n && T < y; t++) {
              let t = r.findZero(e.subarray(T), u),
                a = r.decodeString(e.subarray(T, T + t), u);
              d.push(a), T += t + 1;
            }
            let c = {
              label: a,
              flags: {
                topLevel: (2 & i) != 0,
                ordered: (1 & i) != 0
              },
              childElementIds: d,
              frames: new Map()
            };
            for (; T < y;) {
              let t = l(e.subarray(T), this.major, this.warningCollector);
              T += o(this.major);
              let a = this.readData(e.subarray(T, T + t.length), t.id, s);
              T += t.length, c.frames.set(t.id, a);
            }
            b = c;
            break;
          }
        default:
          h(`Warning: unsupported id3v2-tag-type: ${a}`);
      }
      return b;
    }
    static readNullTerminatedString(e, t) {
      let a = 2 * !!t.bom,
        i = e.length,
        s = e.subarray(a),
        n = r.findZero(s, t.encoding);
      if (n >= s.length) return {
        text: r.decodeString(e, t.encoding),
        len: i
      };
      let d = e.subarray(0, a + n);
      return {
        text: r.decodeString(d, t.encoding),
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
  class y {
    constructor() {
      this.tokenizer = void 0, this.id3Header = void 0, this.metadata = void 0, this.headerType = void 0, this.options = void 0;
    }
    static removeUnsyncBytes(e) {
      let t = 0,
        a = 0;
      for (; t < e.length - 1;) t !== a && (e[a] = e[t]), t += 255 === e[t] && 0 === e[t + 1] ? 2 : 1, a++;
      return t < e.length && (e[a++] = e[t]), e.subarray(0, a);
    }
    static readFrameData(e, t, a, r, i) {
      let s = new p(a, i);
      switch (a) {
        case 2:
          return s.readData(e, t.id, r);
        case 3:
        case 4:
          return t.flags?.format.unsynchronisation && (e = y.removeUnsyncBytes(e)), t.flags?.format.data_length_indicator && (e = e.subarray(4, e.length)), s.readData(e, t.id, r);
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
      let r = await this.tokenizer.readToken(i.ID3v2Header);
      if ("ID3" !== r.fileIdentifier) throw new f("expected ID3-header file-identifier 'ID3' was not found");
      this.id3Header = r, this.headerType = `ID3v2.${r.version.major}`, await (r.flags.isExtendedHeader ? this.parseExtendedHeader() : this.parseId3Data(r.size));
      let s = y.mapId3v2Chapters(this.metadata.native[this.headerType]);
      this.metadata.setFormat("chapters", s);
    }
    async parseExtendedHeader() {
      let e = await this.tokenizer.readToken(i.ExtendedHeader),
        t = e.size - i.ExtendedHeader.len;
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
      await Promise.all(t.map(t => this.addTag(y.makeDescriptionTagName(e.id, a(t)), r(t))));
    }
    async addTag(e, t) {
      await this.metadata.addTag(this.headerType, e, t);
    }
    parseMetadata(e) {
      let t = 0,
        a = [];
      for (; t !== e.length;) {
        let r = o(this.id3Header.version.major);
        if (t + r > e.length) {
          this.metadata.addWarning("Illegal ID3v2 tag length");
          break;
        }
        let i = e.subarray(t, t + r);
        t += r;
        let s = l(i, this.id3Header.version.major, this.metadata),
          n = e.subarray(t, t + s.length);
        t += s.length;
        let d = y.readFrameData(n, s, this.id3Header.version.major, !this.options.skipCovers, this.metadata);
        d && a.push({
          id: s.id,
          value: d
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
        i = new Map();
      for (let e of t) i.set(e.value.label, e.value);
      let s = r?.value.childElementIds,
        n = [];
      for (let e of s ?? [...i.keys()]) {
        let t = i.get(e);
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
      return s || n.sort((e, t) => e.start - t.start), n.length ? n : void 0;
    }
  }
  e.s(["ID3v2Parser", 0, y], 73848);
}
