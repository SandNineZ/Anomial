// Recovered factory; IDs 73848. Original names not inferred.
// Bundle: out/_next/static/chunks/3l1xywni4axa_.js
e => {
  "use strict";

  var t = e.i(81995),
    a = e.i(93432),
    i = e.i(57233),
    r = e.i(8964),
    s = e.i(20738),
    n = e.i(84724),
    l = e.i(34454);
  function o(e) {
    switch (e) {
      case 2:
        return 6;
      case 3:
      case 4:
        return 10;
      default:
        throw h(e);
    }
  }
  function d(e, a, s) {
    var n, o, d, m, c, u, f;
    switch (a) {
      case 2:
        let g;
        return n = e, o = a, d = s, (g = {
          id: (0, l.textDecode)(n.subarray(0, 3), "ascii"),
          length: t.UINT24_BE.get(n, 3)
        }).id.match(/^[A-Z0-9]{3}$/) || d.addWarning(`Invalid ID3v2.${o} frame-header-ID: ${g.id}`), g;
      case 3:
      case 4:
        let p;
        return m = e, c = a, u = s, (p = {
          id: (0, l.textDecode)(m.subarray(0, 4), "ascii"),
          length: (4 === c ? r.UINT32SYNCSAFE : t.UINT32_BE).get(m, 4),
          flags: (f = m.subarray(8, 10), 3 === c ? {
            status: {
              tag_alter_preservation: i.getBit(f, 0, 7),
              file_alter_preservation: i.getBit(f, 0, 6),
              read_only: i.getBit(f, 0, 5)
            },
            format: {
              compression: i.getBit(f, 1, 7),
              encryption: i.getBit(f, 1, 6),
              grouping_identity: i.getBit(f, 1, 5),
              unsynchronisation: !1,
              data_length_indicator: !1
            }
          } : {
            status: {
              tag_alter_preservation: i.getBit(f, 0, 6),
              file_alter_preservation: i.getBit(f, 0, 5),
              read_only: i.getBit(f, 0, 4)
            },
            format: {
              grouping_identity: i.getBit(f, 1, 6),
              compression: i.getBit(f, 1, 3),
              encryption: i.getBit(f, 1, 2),
              unsynchronisation: i.getBit(f, 1, 1),
              data_length_indicator: i.getBit(f, 1, 0)
            }
          })
        }).id.match(/^[A-Z0-9]{4}$/) || u.addWarning(`Invalid ID3v2.${c} frame-header-ID: ${p.id}`), p;
      default:
        throw h(a);
    }
  }
  function h(e) {
    throw new p(`Unexpected majorVer: ${e}`);
  }
  let m = (0, a.default)("music-metadata:id3v2:frame-parser"),
    c = "latin1",
    u = {
      encoding: c,
      bom: !1
    };
  function f(e) {
    return "RX" === e ? "Remix" : "CR" === e ? "Cover" : e.match(/^\d*$/) ? s.Genres[Number.parseInt(e, 10)] : void 0;
  }
  class g {
    constructor(e, t) {
      this.major = e, this.warningCollector = t;
    }
    readData(e, a, s) {
      let n;
      if (0 === e.length) return void this.warningCollector.addWarning(`id3v2.${this.major} header has empty tag type=${a}`);
      let {
          encoding: l,
          bom: h
        } = r.TextEncodingToken.get(e, 0),
        y = e.length,
        b = 0,
        T = [],
        k = g.getNullTerminatorLength(l);
      switch (m(`Parsing tag type=${a}, encoding=${l}, bom=${h}`), "TXXX" !== a && "T" === a[0] ? "T*" : a) {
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
              t = g.trimNullPadding(i.decodeString(e.subarray(1), l));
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
                T = g.functionList(this.splitValue(a, t));
                break;
              case "TRK":
              case "TRCK":
              case "TPOS":
              case "TIT1":
              case "TIT2":
              case "TIT3":
                T = t;
                break;
              case "TCOM":
              case "TEXT":
              case "TOLY":
              case "TOPE":
              case "TPE1":
              case "TSRC":
                T = this.splitValue(a, t);
                break;
              case "TCO":
              case "TCON":
                T = this.splitValue(a, t).map(e => function (e) {
                  let t,
                    a = [],
                    i = "";
                  for (let r of e) if ("string" == typeof t) {
                    if ("(" === r && "" === t) i += "(", t = void 0;else if (")" === r) {
                      "" !== i && (a.push(i), i = "");
                      let e = f(t);
                      e && a.push(e), t = void 0;
                    } else t += r;
                  } else "(" === r ? t = "" : i += r;
                  return i && (0 === a.length && i.match(/^\d*$/) && (i = f(i)), i && a.push(i)), a;
                }(e)).reduce((e, t) => e.concat(t), []);
                break;
              case "PCS":
              case "PCST":
                T = Array.isArray(T = this.major >= 4 ? this.splitValue(a, t) : [t]) && "" === T[0] ? 1 : 0;
                break;
              default:
                T = this.major >= 4 ? this.splitValue(a, t) : [t];
            }
            break;
          }
        case "TXXX":
          {
            let t = g.readIdentifierAndData(e.subarray(1), l);
            T = {
              description: t.id,
              text: this.splitValue(a, i.decodeString(t.data, l).replace(/\x00+$/, ""))
            };
            break;
          }
        case "PIC":
        case "APIC":
          if (s) {
            let t = {};
            switch (e = e.subarray(1), this.major) {
              case 2:
                t.format = i.decodeString(e.subarray(0, 3), "latin1"), e = e.subarray(3);
                break;
              case 3:
              case 4:
                n = i.findZero(e, c), t.format = i.decodeString(e.subarray(0, n), c), e = e.subarray(n + 1);
                break;
              default:
                throw function (e) {
                  throw new p(`Unexpected majorVer: ${e}`);
                }(this.major);
            }
            t.format = g.fixPictureMimeType(t.format), t.type = r.AttachedPictureType[e[0]], e = e.subarray(1), n = i.findZero(e, l), t.description = i.decodeString(e.subarray(0, n), l), t.data = e = e.subarray(n + k), T = t;
          }
          break;
        case "CNT":
        case "PCNT":
          T = (0, i.decodeUintBE)(e);
          break;
        case "SYLT":
          {
            let a = r.SyncTextHeader.get(e, 0);
            e = e.subarray(r.SyncTextHeader.len);
            let i = {
                descriptor: "",
                language: a.language,
                contentType: a.contentType,
                timeStampFormat: a.timeStampFormat,
                syncText: []
              },
              s = !1;
            for (; e.length > 0;) {
              let r = g.readNullTerminatedString(e, a.encoding);
              if (e = e.subarray(r.len), s) {
                let a = t.UINT32_BE.get(e, 0);
                e = e.subarray(t.UINT32_BE.len), i.syncText.push({
                  text: r.text,
                  timestamp: a
                });
              } else i.descriptor = r.text, s = !0;
            }
            T = i;
            break;
          }
        case "ULT":
        case "USLT":
        case "COM":
        case "COMM":
          {
            let t = r.TextHeader.get(e, b);
            b += r.TextHeader.len;
            let a = g.readNullTerminatedString(e.subarray(b), t.encoding);
            b += a.len;
            let i = g.readNullTerminatedString(e.subarray(b), t.encoding);
            T = {
              language: t.language,
              descriptor: a.text,
              text: i.text
            };
            break;
          }
        case "UFID":
          {
            let t = g.readIdentifierAndData(e, c);
            T = {
              owner_identifier: t.id,
              identifier: t.data
            };
            break;
          }
        case "PRIV":
          {
            let t = g.readIdentifierAndData(e, c);
            T = {
              owner_identifier: t.id,
              data: t.data
            };
            break;
          }
        case "POPM":
          {
            e = e.subarray(b);
            let r = g.readNullTerminatedString(e, u),
              s = r.text;
            if (0 === (e = e.subarray(r.len)).length) {
              this.warningCollector.addWarning(`id3v2.${this.major} type=${a} POPM frame missing rating byte`), T = {
                email: s,
                rating: 0,
                counter: void 0
              };
              break;
            }
            let n = t.UINT8.get(e, 0),
              l = e.subarray(t.UINT8.len);
            T = {
              email: s,
              rating: n,
              counter: l.length > 0 ? (0, i.decodeUintBE)(l) : void 0
            };
            break;
          }
        case "GEOB":
          {
            let t = r.TextEncodingToken.get(e, 0);
            e = e.subarray(1);
            let a = g.readNullTerminatedString(e, u),
              i = a.text;
            e = e.subarray(a.len);
            let s = g.readNullTerminatedString(e, t),
              n = s.text;
            e = e.subarray(s.len);
            let l = g.readNullTerminatedString(e, t);
            T = {
              type: i,
              filename: n,
              description: l.text,
              data: e = e.subarray(l.len)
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
          T = g.readNullTerminatedString(e, u).text;
          break;
        case "WXXX":
          {
            let t = r.TextEncodingToken.get(e, 0);
            e = e.subarray(1);
            let a = g.readNullTerminatedString(e, t),
              s = a.text;
            e = e.subarray(a.len), T = {
              description: s,
              url: g.trimNullPadding(i.decodeString(e, c))
            };
            break;
          }
        case "WFD":
        case "WFED":
          {
            let t = r.TextEncodingToken.get(e, 0);
            e = e.subarray(1), T = g.readNullTerminatedString(e, t).text;
            break;
          }
        case "MCDI":
          T = e.subarray(0, y);
          break;
        case "CHAP":
          {
            var I, v;
            let a, r;
            m("Reading CHAP"), n = i.findZero(e, c);
            let l = {
              label: i.decodeString(e.subarray(0, n), c),
              info: (I = e, v = n + 1, a = t.UINT32_BE.get(I, v + 8), r = t.UINT32_BE.get(I, v + 12), {
                startTime: t.UINT32_BE.get(I, v),
                endTime: t.UINT32_BE.get(I, v + 4),
                startOffset: 0xffffffff === a ? void 0 : a,
                endOffset: 0xffffffff === r ? void 0 : r
              }),
              frames: new Map()
            };
            for (b += n + 1 + 16; b < y;) {
              let t = d(e.subarray(b), this.major, this.warningCollector);
              b += o(this.major);
              let a = this.readData(e.subarray(b, b + t.length), t.id, s);
              b += t.length, l.frames.set(t.id, a);
            }
            T = l;
            break;
          }
        case "CTOC":
          {
            m("Reading CTOC");
            let t = i.findZero(e, c),
              a = i.decodeString(e.subarray(0, t), c);
            b = t + 1;
            let r = e[b++],
              n = e[b++],
              l = [];
            for (let t = 0; t < n && b < y; t++) {
              let t = i.findZero(e.subarray(b), c),
                a = i.decodeString(e.subarray(b, b + t), c);
              l.push(a), b += t + 1;
            }
            let h = {
              label: a,
              flags: {
                topLevel: (2 & r) != 0,
                ordered: (1 & r) != 0
              },
              childElementIds: l,
              frames: new Map()
            };
            for (; b < y;) {
              let t = d(e.subarray(b), this.major, this.warningCollector);
              b += o(this.major);
              let a = this.readData(e.subarray(b, b + t.length), t.id, s);
              b += t.length, h.frames.set(t.id, a);
            }
            T = h;
            break;
          }
        default:
          m(`Warning: unsupported id3v2-tag-type: ${a}`);
      }
      return T;
    }
    static readNullTerminatedString(e, t) {
      let a = 2 * !!t.bom,
        r = e.length,
        s = e.subarray(a),
        n = i.findZero(s, t.encoding);
      if (n >= s.length) return {
        text: i.decodeString(e, t.encoding),
        len: r
      };
      let l = e.subarray(0, a + n);
      return {
        text: i.decodeString(l, t.encoding),
        len: a + n + g.getNullTerminatorLength(t.encoding)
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
        let i = e[a + 1].split(",");
        t[e[a]] = t[e[a]] ? t[e[a]].concat(i) : i;
      }
      return t;
    }
    splitValue(e, t) {
      let a;
      return this.major < 4 ? (a = t.split(/\x00/g)).length > 1 ? this.warningCollector.addWarning(`ID3v2.${this.major} ${e} uses non standard null-separator.`) : a = t.split(/\//g) : a = t.split(/\x00/g), g.trimArray(a);
    }
    static trimArray(e) {
      return e.map(e => g.trimNullPadding(e).trim());
    }
    static trimNullPadding(e) {
      let t = e.length;
      for (; t > 0 && 0 === e.charCodeAt(t - 1);) t--;
      return t === e.length ? e : e.slice(0, t);
    }
    static readIdentifierAndData(e, t) {
      let a = g.readNullTerminatedString(e, {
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
  class p extends (0, n.makeUnexpectedFileContentError)("id3v2") {}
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
    static readFrameData(e, t, a, i, r) {
      let s = new g(a, r);
      switch (a) {
        case 2:
          return s.readData(e, t.id, i);
        case 3:
        case 4:
          return t.flags?.format.unsynchronisation && (e = y.removeUnsyncBytes(e)), t.flags?.format.data_length_indicator && (e = e.subarray(4, e.length)), s.readData(e, t.id, i);
        default:
          throw function (e) {
            throw new p(`Unexpected majorVer: ${e}`);
          }(a);
      }
    }
    static makeDescriptionTagName(e, t) {
      return e + (t ? `:${t}` : "");
    }
    async parse(e, t, a) {
      this.tokenizer = t, this.metadata = e, this.options = a;
      let i = await this.tokenizer.readToken(r.ID3v2Header);
      if ("ID3" !== i.fileIdentifier) throw new p("expected ID3-header file-identifier 'ID3' was not found");
      this.id3Header = i, this.headerType = `ID3v2.${i.version.major}`, await (i.flags.isExtendedHeader ? this.parseExtendedHeader() : this.parseId3Data(i.size));
      let s = y.mapId3v2Chapters(this.metadata.native[this.headerType]);
      this.metadata.setFormat("chapters", s);
    }
    async parseExtendedHeader() {
      let e = await this.tokenizer.readToken(r.ExtendedHeader),
        t = e.size - r.ExtendedHeader.len;
      return t > 0 ? this.parseExtendedHeaderData(t, e.size) : this.parseId3Data(this.id3Header.size - e.size);
    }
    async parseExtendedHeaderData(e, t) {
      return await this.tokenizer.ignore(e), this.parseId3Data(this.id3Header.size - t);
    }
    async parseId3Data(e) {
      let a = await this.tokenizer.readToken(new t.Uint8ArrayType(e));
      for (let e of this.parseMetadata(a)) "TXXX" === e.id ? e.value && (await this.handleTag(e, e.value.text, () => e.value.description)) : await (Array.isArray(e.value) ? Promise.all(e.value.map(t => this.addTag(e.id, t))) : this.addTag(e.id, e.value));
    }
    async handleTag(e, t, a, i = e => e) {
      await Promise.all(t.map(t => this.addTag(y.makeDescriptionTagName(e.id, a(t)), i(t))));
    }
    async addTag(e, t) {
      await this.metadata.addTag(this.headerType, e, t);
    }
    parseMetadata(e) {
      let t = 0,
        a = [];
      for (; t !== e.length;) {
        let i = o(this.id3Header.version.major);
        if (t + i > e.length) {
          this.metadata.addWarning("Illegal ID3v2 tag length");
          break;
        }
        let r = e.subarray(t, t + i);
        t += i;
        let s = d(r, this.id3Header.version.major, this.metadata),
          n = e.subarray(t, t + s.length);
        t += s.length;
        let l = y.readFrameData(n, s, this.id3Header.version.major, !this.options.skipCovers, this.metadata);
        l && a.push({
          id: s.id,
          value: l
        });
      }
      return a;
    }
    static mapId3v2Chapters(e) {
      if (!e) return;
      let t = e.filter(e => "CHAP" === e.id);
      if (!t?.length) return;
      let a = e.filter(e => "CTOC" === e.id),
        i = a?.find(e => e.value.flags?.topLevel),
        r = new Map();
      for (let e of t) r.set(e.value.label, e.value);
      let s = i?.value.childElementIds,
        n = [];
      for (let e of s ?? [...r.keys()]) {
        let t = r.get(e);
        if (!t) continue;
        let a = t.frames,
          i = a.get("TIT2");
        i && n.push({
          id: e,
          title: i,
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
