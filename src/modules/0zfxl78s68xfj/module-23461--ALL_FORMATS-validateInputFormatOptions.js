// Recovered factory; IDs 23461. Original names not inferred.
// Bundle: out/_next/static/chunks/0zfxl78s68xfj.js
e => {
  "use strict";

  e.s(["ALL_FORMATS", () => J, "HlsInputFormat", () => q, "InputFormat", () => L, "validateInputFormatOptions", () => ee], 23461);
  var t,
    r = e.i(25989),
    i = e.i(71826),
    a = e.i(9420),
    s = e.i(46833),
    n = e.i(51377),
    o = e.i(10848),
    l = e.i(50353),
    c = e.i(47212),
    d = e.i(30163),
    u = e.i(24192),
    h = e.i(14335),
    f = e.i(78421),
    m = e.i(8108),
    p = e.i(47893),
    g = e.i(63022),
    b = e.i(64572),
    k = e.i(83561),
    y = e.i(34547),
    A = e.i(60514),
    T = e.i(9984),
    S = e.i(50123),
    w = e.i(18186),
    I = e.i(21275),
    E = e.i(14193),
    P = e.i(15620),
    v = function (e, t, r) {
      if (null != t) {
        var i, a;
        if ("object" != typeof t && "function" != typeof t) throw TypeError("Object expected.");
        if (r) {
          if (!Symbol.asyncDispose) throw TypeError("Symbol.asyncDispose is not defined.");
          i = t[Symbol.asyncDispose];
        }
        if (void 0 === i) {
          if (!Symbol.dispose) throw TypeError("Symbol.dispose is not defined.");
          i = t[Symbol.dispose], r && (a = i);
        }
        if ("function" != typeof i) throw TypeError("Object not disposable.");
        a && (i = function () {
          try {
            a.call(this);
          } catch (e) {
            return Promise.reject(e);
          }
        }), e.stack.push({
          value: t,
          dispose: i,
          async: r
        });
      } else r && e.stack.push({
        async: !0
      });
      return t;
    },
    C = (t = "function" == typeof SuppressedError ? SuppressedError : function (e, t, r) {
      var i = Error(r);
      return i.name = "SuppressedError", i.error = e, i.suppressed = t, i;
    }, function (e) {
      function r(r) {
        e.error = e.hasError ? new t(r, e.error, "An error was suppressed during disposal.") : r, e.hasError = !0;
      }
      var i,
        a = 0;
      return function t() {
        for (; i = e.stack.pop();) try {
          if (!i.async && 1 === a) return a = 0, e.stack.push(i), Promise.resolve().then(t);
          if (i.dispose) {
            var s = i.dispose.call(i.value);
            if (i.async) return a |= 2, Promise.resolve(s).then(t, function (e) {
              return r(e), t();
            });
          } else a |= 1;
        } catch (e) {
          r(e);
        }
        if (1 === a) return e.hasError ? Promise.reject(e.error) : Promise.resolve();
        if (e.hasError) throw e.error;
      }();
    });
  let x = /^0[xX][0-9a-fA-F]+$/,
    B = /^data:.*;base64,/i;
  class _ extends I.SegmentedInput {
    constructor(e, t, r, i) {
      super(e.input, t, r), this.segments = [], this.nextLines = null, this.currentUpdateSegmentsPromise = null, this.streamHasEnded = !1, this.lastSegmentUpdateTime = -1 / 0, this.refreshInterval = 5, this.rootPath = t, this.demuxer = e, this.nextLines = i;
    }
    runUpdateSegments() {
      return this.currentUpdateSegmentsPromise ??= (async () => {
        try {
          let e = this.getRemainingWaitTimeMs();
          e > 0 && (await (0, A.wait)(e)), this.lastSegmentUpdateTime = performance.now(), await this.updateSegments();
        } finally {
          this.currentUpdateSegmentsPromise = null;
        }
      })();
    }
    getRemainingWaitTimeMs() {
      let e = performance.now() - this.lastSegmentUpdateTime,
        t = Math.max(0, 1e3 * this.refreshInterval - e);
      return t <= 50 ? 0 : t;
    }
    async updateSegments() {
      let e = this.nextLines;
      if (this.nextLines = null, !e) {
        let t = {
          stack: [],
          error: void 0,
          hasError: !1
        };
        try {
          let r = v(t, await this.demuxer.input._getSourceUncached({
              path: this.rootPath,
              isRoot: !1
            }), !1),
            i = new f.Reader(r.source),
            a = await i.requestEntireFile();
          (0, A.assert)(a), e = (0, f.readAllLines)(a, a.length, {
            ignore: T.canIgnoreLine
          }), r.source instanceof E.PathedSource && (this.rootPath = r.source.rootPath);
        } catch (e) {
          t.error = e, t.hasError = !0;
        } finally {
          C(t);
        }
      }
      let t = this.input._formatOptions.hls?.offsetTimestampsByDateTime !== !1,
        r = !1,
        i = 0,
        a = null,
        s = null,
        n = null,
        o = 0,
        l = null,
        c = null,
        d = null,
        u = null,
        h = null,
        m = null,
        p = !1,
        g = (0, A.last)(this.segments) ?? null,
        b = e => {
          let t = e.indexOf("@"),
            r = Number(-1 === t ? e : e.slice(0, t));
          if (!Number.isInteger(r) || r < 0) throw Error(`Invalid #EXT-X-BYTERANGE length '${e}'.`);
          let i = null;
          if (-1 !== t && (!Number.isInteger(i = Number(e.slice(t + 1))) || i < 0)) throw Error(`Invalid #EXT-X-BYTERANGE offset '${e}'.`);
          return {
            length: r,
            offset: i
          };
        },
        k = e => {
          o = e, g && ((0, A.assert)(null !== g.sequenceNumber), g.sequenceNumber < e && (i = g.timestamp + g.duration, l = g.firstSegment, c = g.initSegment, h = g.lastProgramDateTimeSeconds, a = null !== g.unixEpochTimestamp ? g.unixEpochTimestamp + g.duration : null, g = null));
        };
      for (let f = 0; f < e.length; f++) {
        let y = e[f];
        if (!r) {
          if ("#EXTM3U" !== y) throw Error("Invalid M3U8 file; expected first line to be #EXTM3U.");
          r = !0;
          continue;
        }
        if (!y.startsWith("#")) {
          if (!g) {
            if (null === s) throw Error("Invalid M3U8 file; a segment must be preceded by an #EXTINF tag.");
            let e = n;
            if (e && "AES-128" === e.method && !e.iv) {
              let t = new Uint8Array(S.AES_128_BLOCK_SIZE),
                r = (0, A.toDataView)(t);
              r.setUint32(8, Math.floor(o / 0x100000000)), r.setUint32(12, o), e = {
                ...e,
                iv: t
              };
            }
            let t = {
                path: (0, A.joinPaths)(this.rootPath, y),
                offset: u?.offset ?? 0,
                length: u?.length ?? null
              },
              r = {
                timestamp: i,
                unixEpochTimestamp: a,
                firstSegment: l,
                sequenceNumber: o,
                location: t,
                duration: s,
                encryption: e,
                initSegment: c,
                lastProgramDateTimeSeconds: h
              };
            l ??= r, i += s, null !== a && (a += s), this.segments.push(r);
          }
          s = null, null === u ? d = null : u = null, k(o + 1);
        }
        if (y.startsWith(T.TAG_EXTINF)) {
          if (g) {
            p = !0;
            continue;
          }
          p || (null === h && o > 0 && null !== m && (i = o * m), p = !0);
          let e = y.slice(T.TAG_EXTINF.length),
            t = e.indexOf(","),
            r = -1 === t ? e : e.slice(0, t),
            a = Number(r);
          if (!Number.isFinite(a) || a < 0) throw Error(`Invalid #EXTINF tag duration '${r}'.`);
          s = a;
        } else if (y.startsWith(T.TAG_MAP)) {
          let e = new T.AttributeList(y.slice(T.TAG_MAP.length)),
            t = e.get("uri");
          if (!t) throw Error("Invalid #EXT-X-MAP tag; missing URI attribute.");
          let r = e.get("byterange"),
            o = null;
          if (null !== r && (o = b(r)), o && null === o.offset) throw Error("Invalid #EXT-X-MAP tag; BYTERANGE attribute must have a specified offset.");
          if (!g) {
            let e = {
              path: (0, A.joinPaths)(this.rootPath, t),
              offset: o?.offset ?? 0,
              length: o?.length ?? null
            };
            if (n?.method === "AES-128" && !n.iv) throw Error("IV attribute must be set on #EXT-X-KEY tag preceding the #EXT-X-MAP tag.");
            c = {
              timestamp: i,
              unixEpochTimestamp: a,
              firstSegment: null,
              sequenceNumber: null,
              location: e,
              duration: 0,
              encryption: n,
              initSegment: null,
              lastProgramDateTimeSeconds: h
            };
          }
          s = null, null === u ? d = null : u = null;
        } else if (y.startsWith(T.TAG_KEY)) {
          let e = new T.AttributeList(y.slice(T.TAG_KEY.length)),
            t = e.get("method");
          if ("NONE" === t) n = null;else if ("AES-128" === t) {
            let t = e.get("uri");
            if (!t) throw Error("Invalid #EXT-X-KEY: AES-128 requires a URI attribute.");
            let r = null,
              i = e.get("iv");
            if (i) {
              if (!x.test(i)) throw Error(`Unsupported IV format '${i}'.`);
              let e = i.slice(2);
              e = e.padStart(2 * S.AES_128_BLOCK_SIZE, "0"), r = new Uint8Array(S.AES_128_BLOCK_SIZE);
              for (let t = 0; t < S.AES_128_BLOCK_SIZE; t++) {
                let i = -(2 * S.AES_128_BLOCK_SIZE) + t;
                r[t] = parseInt(e.slice(i, i + 2), 16);
              }
            }
            let a = e.get("keyformat") ?? "identity";
            if ("identity" !== a) throw Error("For AES-128 encryption, only the 'identity' KEYFORMAT is currently supported. If you think other formats should be supported, please raise an issue.");
            n = {
              method: "AES-128",
              keyUri: (0, A.joinPaths)(this.rootPath, t),
              iv: r,
              keyFormat: a
            };
          } else if ("SAMPLE-AES" === t || "SAMPLE-AES-CTR" === t) {
            let r = e.get("uri");
            if (!r) throw Error(`Invalid #EXT-X-KEY: ${t} requires a URI attribute.`);
            if ("identity" === (e.get("keyformat") ?? "identity")) throw Error("For SAMPLE-AES and SAMPLE-AES-CTR encryption, the 'identity' KEYFORMAT is not supported. If you think this format should be supported, please raise an issue.");
            let i = null;
            if (B.test(r)) {
              let e = r.indexOf(","),
                t = (0, A.base64ToBytes)(r.slice(e + 1));
              if (t.length >= 8 && 112 === t[4] && 115 === t[5] && 115 === t[6] && 104 === t[7]) {
                let e = (0, A.toDataView)(t).getUint32(0);
                i = (0, P.parsePsshBoxContents)(t.subarray(8, Math.min(e, t.length)));
              }
            }
            n = {
              method: t,
              psshBox: i
            };
          } else throw Error(`Unsupported encryption method '${t}'. If you think this method should be supported, please raise an issue.`);
        } else if (y.startsWith(T.TAG_MEDIA_SEQUENCE)) {
          let e = y.slice(T.TAG_MEDIA_SEQUENCE.length),
            t = Number(e);
          if (!Number.isInteger(t) || t < 0) throw Error(`Invalid EXT-X-MEDIA-SEQUENCE value '${e}'.`);
          k(t);
        } else if (y.startsWith(T.TAG_BYTERANGE)) {
          let e = b(y.slice(T.TAG_BYTERANGE.length));
          if (null === e.offset) {
            if (null === d) throw Error("Invalid M3U8 file; #EXT-X-BYTERANGE without offset requires a previous byte range.");
            e.offset = d;
          }
          u = e, d = e.offset + e.length;
        } else if (y.startsWith(T.TAG_PROGRAM_DATE_TIME)) {
          if (g) continue;
          let e = Date.parse(y.slice(T.TAG_PROGRAM_DATE_TIME.length));
          if (!Number.isFinite(e)) continue;
          let r = e / 1e3;
          if (h === r) continue;
          if (null === h && this.segments.length > 0) {
            let e = (0, A.last)(this.segments),
              i = r - (e.timestamp + e.duration);
            for (let e of this.segments) e.unixEpochTimestamp = e.timestamp + i, t && (e.timestamp = e.unixEpochTimestamp);
          }
          h = r, a = r, t && (i = r);
        } else if (y === T.TAG_DISCONTINUITY) l = null;else if (y.startsWith(T.TAG_TARGETDURATION)) {
          let e = y.slice(T.TAG_TARGETDURATION.length),
            t = Number(e);
          if (!Number.isFinite(t) || t < 0) throw Error(`Invalid EXT-X-TARGETDURATION value '${e}'.`);
          this.refreshInterval = t, m = t;
        } else if (y === T.TAG_ENDLIST) {
          this.streamHasEnded = !0;
          break;
        } else y.startsWith(T.TAG_PLAYLIST_TYPE) && "vod" === y.slice(T.TAG_PLAYLIST_TYPE.length).toLowerCase() && (this.streamHasEnded = !0);
      }
      if (!r) throw Error("Invalid M3U8 file; no #EXTM3U header.");
    }
    async getFirstSegment() {
      return 0 === this.segments.length && (await this.runUpdateSegments()), this.segments[0] ?? null;
    }
    async getSegmentAt(e, t) {
      0 === this.segments.length && (await this.runUpdateSegments());
      let r = !!t.skipLiveWait && this.getRemainingWaitTimeMs() > 0;
      for (;;) {
        let i = (0, A.binarySearchLessOrEqual)(this.segments, e, e => e.timestamp);
        if (-1 === i) return null;
        if (i < this.segments.length - 1 || this.streamHasEnded || r) return this.segments[i];
        let a = this.segments[i];
        if (e < a.timestamp + a.duration) return a;
        await this.runUpdateSegments(), t.skipLiveWait && (r = !0);
      }
    }
    async getNextSegment(e, t) {
      let r = this.segments.indexOf(e);
      (0, A.assert)(-1 !== r);
      let i = r + 1,
        a = !!t.skipLiveWait && this.getRemainingWaitTimeMs() > 0;
      for (;;) {
        if (i < this.segments.length) return this.segments[i];
        if (this.streamHasEnded || a) return null;
        await this.runUpdateSegments(), t.skipLiveWait && (a = !0);
      }
    }
    async getPreviousSegment(e) {
      let t = this.segments.indexOf(e);
      return (0, A.assert)(-1 !== t), this.segments[t - 1] ?? null;
    }
    getInputForSegment(e) {
      let t = this.inputCache.find(t => t.segment === e);
      if (t) return t.age = this.nextInputCacheAge++, t.input;
      let r = null;
      (e.initSegment || e.firstSegment) && (r = this.getInputForSegment(e.initSegment ?? e.firstSegment));
      let i = {
          ...this.input._formatOptions,
          isobmff: {
            ...this.input._formatOptions.isobmff,
            resolveKeyId: this.input._formatOptions.isobmff?.resolveKeyId && (t => {
              if (!e.encryption || "SAMPLE-AES" !== e.encryption.method && "SAMPLE-AES-CTR" !== e.encryption.method || !e.encryption.psshBox) return this.input._formatOptions.isobmff.resolveKeyId(t);
              let r = t.psshBoxes,
                {
                  psshBox: i
                } = e.encryption;
              return (null === i.keyIds || i.keyIds.includes(t.keyId)) && !r.some(e => (0, P.psshBoxesAreEqual)(e, i)) && (r = [...r, i]), this.input._formatOptions.isobmff.resolveKeyId({
                ...t,
                psshBoxes: r
              });
            })
          }
        },
        a = new w.Input({
          source: new E.CustomPathedSource(e.location.path, async t => {
            let r;
            (0, A.assert)(t.isRoot);
            let i = {
                ...t,
                isRoot: !1
              },
              a = e.location.offset > 0 || null !== e.location.length;
            if (e.encryption && "SAMPLE-AES" !== e.encryption.method && "SAMPLE-AES-CTR" !== e.encryption.method) {
              if ("AES-128" === e.encryption.method) {
                let t = e.encryption;
                (0, A.assert)(t.iv);
                let s = await this.input._getSourceCached(i);
                if (a) {
                  let t = s.source.slice(e.location.offset, e.location.length ?? void 0).ref();
                  s.free(), s = t;
                }
                let n = new f.Reader(s.source),
                  o = (0, S.createAes128CbcDecryptStream)(n, async () => {
                    let e = {
                      stack: [],
                      error: void 0,
                      hasError: !1
                    };
                    try {
                      let r = v(e, await this.input._getSourceCached({
                          path: t.keyUri,
                          isRoot: !1
                        }, w.ENCRYPTION_KEY_CACHE_GROUP), !1),
                        i = new f.Reader(r.source),
                        a = await i.requestSlice(0, S.AES_128_BLOCK_SIZE);
                      if (!a) throw Error("Invalid AES-128 key; expected at least 16 bytes of data.");
                      return {
                        key: (0, f.readBytes)(a, S.AES_128_BLOCK_SIZE),
                        iv: t.iv
                      };
                    } catch (t) {
                      e.error = t, e.hasError = !0;
                    } finally {
                      C(e);
                    }
                  }, () => {
                    s.free();
                  });
                r = new E.ReadableStreamSource(o).ref();
              } else (0, A.assert)(!1);
            } else if (r = await this.input._getSourceCached(i), a) {
              let t = r.source.slice(e.location.offset, e.location.length ?? void 0).ref();
              r.free(), r = t;
            }
            return r;
          }),
          formats: this.input._formats.filter(e => !(e instanceof q)),
          initInput: r ?? void 0,
          formatOptions: i
        });
      if (a._onFormatDetermined = t => {
        if ((e.encryption?.method === "SAMPLE-AES" || e.encryption?.method === "SAMPLE-AES-CTR") && !t._isIsobmff) throw Error("The SAMPLE-AES and SAMPLE-AES-CTR encryption methods are currently only supported for ISOBMFF files.");
      }, this.inputCache.push({
        segment: e,
        input: a,
        age: this.nextInputCacheAge++
      }), this.inputCache.length > 4) {
        let e = (0, A.arrayArgmin)(this.inputCache, e => e.age);
        (0, A.assert)(-1 !== e), this.inputCache.splice(e, 1);
      }
      return a;
    }
    async getLiveRefreshInterval() {
      return 0 === this.getRemainingWaitTimeMs() && (await this.runUpdateSegments()), this.streamHasEnded ? null : this.refreshInterval;
    }
  }
  class R extends k.Demuxer {
    constructor(e) {
      super(e), this.metadataPromise = null, this.trackBackings = null, this.internalTracks = null, this.segmentedInputs = [], this.hasMasterPlaylist = !0;
    }
    readMetadata() {
      return this.metadataPromise ??= (async () => {
        (0, A.assert)(this.input._rootSource instanceof E.PathedSource);
        let e = await this.input._reader.requestEntireFile();
        (0, A.assert)(e);
        let t = (0, f.readAllLines)(e, e.length, {
            ignore: T.canIgnoreLine
          }),
          {
            rootPath: r
          } = this.input._rootSource,
          i = [],
          a = [];
        for (let e = 1; e < t.length; e++) {
          let s = t[e];
          if (s.startsWith(T.TAG_STREAM_INF)) {
            let a = e,
              n = t[++e];
            if (void 0 === n) throw Error("Incorrect M3U8 file; a line must follow the #EXT-X-STREAM-INF tag.");
            let o = (0, A.joinPaths)(r, n),
              l = new T.AttributeList(s.slice(T.TAG_STREAM_INF.length));
            if (null === l.getAsNumber("bandwidth")) throw Error("Invalid M3U8 file; #EXT-X-STREAM-INF tag requires a BANDWIDTH attribute with a valid numerical value.");
            i.push({
              fullPath: o,
              attributes: l,
              lineNumber: a,
              hasOnlyKeyPackets: !1
            });
          } else if (s.startsWith(T.TAG_I_FRAME_STREAM_INF)) {
            let t = new T.AttributeList(s.slice(T.TAG_I_FRAME_STREAM_INF.length)),
              a = t.get("uri");
            if (null === a) throw Error("Invalid M3U8 file; #EXT-X-I-FRAME-STREAM-INF tag requires a URI attribute.");
            if (null === t.getAsNumber("bandwidth")) throw Error("Invalid M3U8 file; #EXT-X-I-FRAME-STREAM-INF tag requires a BANDWIDTH attribute with a valid numerical value.");
            let n = (0, A.joinPaths)(r, a);
            i.push({
              fullPath: n,
              attributes: t,
              lineNumber: e,
              hasOnlyKeyPackets: !0
            });
          } else if (s.startsWith(T.TAG_MEDIA)) {
            let t = new T.AttributeList(s.slice(T.TAG_MEDIA.length));
            if (null === t.get("type")) throw Error("Invalid M3U8 file; #EXT-X-MEDIA tag requires a TYPE attribute.");
            if (null === t.get("group-id")) throw Error("Invalid M3U8 file; #EXT-X-MEDIA tag requires a GROUP-ID attribute.");
            let i = null,
              n = t.get("uri");
            null !== n && (i = (0, A.joinPaths)(r, n)), a.push({
              fullPath: i,
              attributes: t,
              lineNumber: e
            });
          } else if (s === T.TAG_I_FRAMES_ONLY) ;else if (s.startsWith(T.TAG_EXTINF)) {
            let e = new _(this, r, null, t);
            this.segmentedInputs = [e], this.hasMasterPlaylist = !1, this.trackBackings = await e.getTrackBackings();
            return;
          }
        }
        let s = [...new Set(a.filter(e => "video" === e.attributes.get("type").toLowerCase()).map(e => e.attributes.get("group-id")))],
          n = [...new Set(a.filter(e => "audio" === e.attributes.get("type").toLowerCase()).map(e => e.attributes.get("group-id")))],
          o = await Promise.all(i.map(async (e, t) => {
            let i,
              o = [],
              l = e.attributes.get("codecs");
            if (l) i = l.split(",").map(e => e.trim());else {
              let t = this.getSegmentedInputForPath(e.fullPath),
                r = await t.getTrackBackings(),
                a = await Promise.all(r.map(async e => ({
                  track: e,
                  codec: await e.getCodec()
                })));
              i = await Promise.all(a.filter(e => null !== e.codec).map(e => e.track.getDecoderConfig().then(e => e.codec)));
            }
            let c = e.attributes.get("video"),
              d = e.attributes.get("audio"),
              u = i.some(e => b.VIDEO_CODECS.includes((0, b.inferCodecFromCodecString)(e))),
              h = i.some(e => b.AUDIO_CODECS.includes((0, b.inferCodecFromCodecString)(e)));
            if (null !== c && !u) {
              if (!s.includes(c)) throw Error(`Invalid M3U8 file; variant stream references video group "${c}" which is not defined in any #EXT-X-MEDIA tags.`);
              let e = a.find(e => {
                let t = e.attributes.get("group-id"),
                  r = e.attributes.get("type");
                return t === c && "video" === r.toLowerCase();
              });
              e: if (e) {
                let t = e.attributes.get("uri");
                if (null === t) break e;
                let a = (0, A.joinPaths)(r, t),
                  s = this.getSegmentedInputForPath(a),
                  n = (await s.getTrackBackings()).find(e => "video" === e.getType());
                if (!n || (await n.getCodec()) === null) break e;
                let o = await n.getDecoderConfig().then(e => e?.codec ?? null);
                (0, A.assert)(null !== o), i.push(o);
              }
            }
            if (null !== d && !h) {
              if (!n.includes(d)) throw Error(`Invalid M3U8 file; variant stream references audio group "${d}" which is not defined in any #EXT-X-MEDIA tags.`);
              let e = a.find(e => {
                let t = e.attributes.get("group-id"),
                  r = e.attributes.get("type");
                return t === d && "audio" === r.toLowerCase();
              });
              e: if (e) {
                let t = e.attributes.get("uri");
                if (null === t) break e;
                let a = (0, A.joinPaths)(r, t),
                  s = this.getSegmentedInputForPath(a),
                  n = (await s.getTrackBackings()).find(e => "audio" === e.getType());
                if (!n || (await n.getCodec()) === null) break e;
                let o = await n.getDecoderConfig().then(e => e?.codec ?? null);
                (0, A.assert)(null !== o), i.push(o);
              }
            }
            i = [...new Set(i)];
            let f = null,
              m = null,
              p = e.attributes.getAsNumber("bandwidth");
            (0, A.assert)(null !== p);
            let g = e.attributes.getAsNumber("average-bandwidth"),
              k = e.attributes.get("name");
            for (let r of i) {
              let i = (0, b.inferCodecFromCodecString)(r);
              if (null !== i) {
                if (b.VIDEO_CODECS.includes(i)) {
                  if (null !== f) throw Error("Unsupported M3U8 file; multiple video codecs found in the CODECS attribute of a variant stream.");
                  f = r;
                  let i = e.attributes.get("video");
                  if (null === i) {
                    let r = e.attributes.get("resolution"),
                      i = null,
                      a = null;
                    if (r) {
                      let e = r.match(/^(\d+)x(\d+)$/);
                      e && (i = Number(e[1]), a = Number(e[2]));
                    }
                    o.push({
                      id: -1,
                      demuxer: this,
                      backingTrack: null,
                      default: !0,
                      autoselect: !0,
                      languageCode: A.UNDETERMINED_LANGUAGE,
                      lineNumber: e.lineNumber,
                      fullPath: e.fullPath,
                      fullCodecString: f,
                      pairingMask: 1n << BigInt(t),
                      peakBitrate: p,
                      averageBitrate: g,
                      name: k,
                      hasOnlyKeyPackets: e.hasOnlyKeyPackets,
                      info: {
                        type: "video",
                        width: i,
                        height: a
                      }
                    });
                  } else {
                    if (!s.includes(i)) throw Error(`Invalid M3U8 file; variant stream references video group "${i}" which is not defined in any #EXT-X-MEDIA tags.`);
                    for (let r of a) {
                      let a = r.attributes.get("group-id"),
                        s = r.attributes.get("type");
                      if (a !== i || "video" !== s.toLowerCase()) continue;
                      let n = r.attributes.get("resolution") ?? e.attributes.get("resolution"),
                        l = null,
                        c = null;
                      if (n) {
                        let e = n.match(/^(\d+)x(\d+)$/);
                        e && (l = Number(e[1]), c = Number(e[2]));
                      }
                      o.push({
                        id: -1,
                        demuxer: this,
                        backingTrack: null,
                        default: U(r.attributes),
                        autoselect: U(r.attributes) || O(r.attributes),
                        languageCode: N(r.attributes.get("language")),
                        lineNumber: r.lineNumber,
                        fullPath: r.fullPath ?? e.fullPath,
                        fullCodecString: f,
                        pairingMask: 1n << BigInt(t),
                        peakBitrate: null,
                        averageBitrate: null,
                        name: r.attributes.get("name"),
                        hasOnlyKeyPackets: e.hasOnlyKeyPackets,
                        info: {
                          type: "video",
                          width: l,
                          height: c
                        }
                      });
                    }
                  }
                } else if (b.AUDIO_CODECS.includes(i)) {
                  if (null !== m) throw Error("Unsupported M3U8 file; multiple audio codecs found in the CODECS attribute of a variant stream.");
                  m = r;
                  let i = e.attributes.get("audio");
                  if (null === i) {
                    let r = e.attributes.get("channels"),
                      i = null !== r ? Number(r.split("/")[0]) : null;
                    o.push({
                      id: -1,
                      demuxer: this,
                      backingTrack: null,
                      default: !0,
                      autoselect: !0,
                      languageCode: A.UNDETERMINED_LANGUAGE,
                      lineNumber: e.lineNumber,
                      fullPath: e.fullPath,
                      fullCodecString: m,
                      pairingMask: 1n << BigInt(t),
                      peakBitrate: p,
                      averageBitrate: g,
                      name: k,
                      hasOnlyKeyPackets: e.hasOnlyKeyPackets,
                      info: {
                        type: "audio",
                        numberOfChannels: null !== i && Number.isInteger(i) && i > 0 ? i : null
                      }
                    });
                  } else {
                    if (!n.includes(i)) throw Error(`Invalid M3U8 file; variant stream references audio group "${i}" which is not defined in any #EXT-X-MEDIA tags.`);
                    for (let r of a) {
                      let a = r.attributes.get("group-id"),
                        s = r.attributes.get("type");
                      if (a !== i || "audio" !== s.toLowerCase()) continue;
                      let n = r.attributes.get("channels") ?? e.attributes.get("channels"),
                        l = null !== n ? Number(n.split("/")[0]) : null;
                      o.push({
                        id: -1,
                        demuxer: this,
                        backingTrack: null,
                        default: U(r.attributes),
                        autoselect: U(r.attributes) || O(r.attributes),
                        languageCode: N(r.attributes.get("language")),
                        lineNumber: r.lineNumber,
                        fullPath: r.fullPath ?? e.fullPath,
                        fullCodecString: m,
                        pairingMask: 1n << BigInt(t),
                        peakBitrate: null,
                        averageBitrate: null,
                        name: r.attributes.get("name"),
                        hasOnlyKeyPackets: e.hasOnlyKeyPackets,
                        info: {
                          type: "audio",
                          numberOfChannels: null !== l && Number.isInteger(l) && l > 0 ? l : null
                        }
                      });
                    }
                  }
                }
              }
            }
            return o;
          })),
          l = [],
          c = e => {
            let t = l.find(t => t.fullPath === e.fullPath && t.info.type === e.info.type);
            t ? (t.pairingMask |= e.pairingMask, t.default ||= e.default, t.autoselect ||= e.autoselect, t.lineNumber = Math.min(t.lineNumber, e.lineNumber), null !== e.peakBitrate && (t.peakBitrate = Math.max(t.peakBitrate ?? -1 / 0, e.peakBitrate)), null !== e.averageBitrate && (t.averageBitrate = Math.max(t.averageBitrate ?? -1 / 0, e.averageBitrate)), t.languageCode === A.UNDETERMINED_LANGUAGE && (t.languageCode = e.languageCode)) : (e.id = l.length + 1, l.push(e));
          };
        for (let e of o) for (let t of e) c(t);
        for (let e of (l.sort((e, t) => e.lineNumber - t.lineNumber), this.trackBackings = [], l)) "video" === e.info.type ? this.trackBackings.push(new M(e)) : this.trackBackings.push(new F(e));
        this.internalTracks = l;
      })();
    }
    async getTrackBackings() {
      return await this.readMetadata(), (0, A.assert)(this.trackBackings), this.trackBackings;
    }
    getSegmentedInputForPath(e) {
      let t = this.segmentedInputs.find(t => t.path === e);
      if (t) return t;
      let r = null;
      return this.internalTracks && (r = this.internalTracks.filter(t => t.fullPath === e).map(e => ({
        id: e.id,
        type: e.info.type
      }))), t = new _(this, e, r, null), this.segmentedInputs.push(t), t;
    }
    async getMetadataTags() {
      return {};
    }
    async getMimeType() {
      return T.HLS_MIME_TYPE;
    }
    dispose() {
      if (this.segmentedInputs) {
        for (let e of this.segmentedInputs) e.dispose();
        this.segmentedInputs.length = 0;
      }
    }
  }
  class D {
    constructor(e) {
      this.internalTrack = e, this.hydrationPromise = null;
    }
    hydrate() {
      return this.hydrationPromise ??= (async () => {
        let e = this.internalTrack.demuxer.getSegmentedInputForPath(this.internalTrack.fullPath),
          t = null,
          r = (await e.getTrackBackings()).filter(e => e.getType() === this.getType());
        if (1 === r.length) t = r[0];else if (this instanceof M) {
          for (let e of r) if ((await e.getCodec()) === this.getCodec()) {
            t = e;
            break;
          }
        } else for (let e of ((0, A.assert)(this instanceof F), r)) if ((await e.getCodec()) === this.getCodec()) {
          t = e;
          break;
        }
        if (!t) throw Error("Could not find matching track in underlying media data.");
        this.internalTrack.backingTrack = t;
      })();
    }
    delegate(e) {
      return this.internalTrack.backingTrack ? e() : this.hydrate().then(e);
    }
    getCodec() {
      throw Error("Not implemented on base class.");
    }
    getDisposition() {
      return {
        ...y.DEFAULT_TRACK_DISPOSITION,
        default: this.internalTrack.autoselect,
        primary: this.internalTrack.default
      };
    }
    getId() {
      return this.internalTrack.id;
    }
    getPairingMask() {
      return this.internalTrack.pairingMask;
    }
    getInternalCodecId() {
      return null;
    }
    getLanguageCode() {
      return this.internalTrack.languageCode;
    }
    getName() {
      return this.internalTrack.name;
    }
    getNumber() {
      (0, A.assert)(this.internalTrack.demuxer.internalTracks);
      let e = this.internalTrack.info.type,
        t = 0;
      for (let r of this.internalTrack.demuxer.internalTracks) if (r.info.type === e && t++, r === this.internalTrack) break;
      return t;
    }
    getTimeResolution() {
      return this.delegate(() => this.internalTrack.backingTrack.getTimeResolution());
    }
    isRelativeToUnixEpoch() {
      return this.delegate(() => this.internalTrack.backingTrack.isRelativeToUnixEpoch());
    }
    getUnixTimeForTimestamp(e) {
      return this.delegate(() => this.internalTrack.backingTrack.getUnixTimeForTimestamp(e));
    }
    getBitrate() {
      return this.internalTrack.peakBitrate;
    }
    getAverageBitrate() {
      return this.internalTrack.averageBitrate;
    }
    async getDurationFromMetadata(e) {
      return await this.hydrate(), this.internalTrack.backingTrack.getDurationFromMetadata(e);
    }
    async getLiveRefreshInterval() {
      return await this.hydrate(), this.internalTrack.backingTrack.getLiveRefreshInterval();
    }
    getHasOnlyKeyPackets() {
      return this.internalTrack.hasOnlyKeyPackets || null;
    }
    async getFirstPacket(e) {
      return await this.hydrate(), this.internalTrack.backingTrack.getFirstPacket(e);
    }
    async getPacket(e, t) {
      return await this.hydrate(), this.internalTrack.backingTrack.getPacket(e, t);
    }
    async getKeyPacket(e, t) {
      return await this.hydrate(), this.internalTrack.backingTrack.getKeyPacket(e, t);
    }
    async getNextPacket(e, t) {
      return await this.hydrate(), this.internalTrack.backingTrack.getNextPacket(e, t);
    }
    async getNextKeyPacket(e, t) {
      return await this.hydrate(), this.internalTrack.backingTrack.getNextKeyPacket(e, t);
    }
  }
  class M extends D {
    constructor(e) {
      super(e);
    }
    get backingVideoTrack() {
      return this.internalTrack.backingTrack;
    }
    getType() {
      return "video";
    }
    getCodec() {
      return (0, b.inferCodecFromCodecString)(this.internalTrack.fullCodecString);
    }
    getCodedWidth() {
      return this.delegate(() => this.backingVideoTrack.getCodedWidth());
    }
    getCodedHeight() {
      return this.delegate(() => this.backingVideoTrack.getCodedHeight());
    }
    getSquarePixelWidth() {
      return this.delegate(() => this.backingVideoTrack.getSquarePixelWidth());
    }
    getSquarePixelHeight() {
      return this.delegate(() => this.backingVideoTrack.getSquarePixelHeight());
    }
    getMetadataDisplayWidth() {
      return this.backingVideoTrack ? null : this.internalTrack.info.width;
    }
    getMetadataDisplayHeight() {
      return this.backingVideoTrack ? null : this.internalTrack.info.height;
    }
    getRotation() {
      return this.delegate(() => this.backingVideoTrack.getRotation());
    }
    async getColorSpace() {
      return await this.hydrate(), this.backingVideoTrack.getColorSpace();
    }
    async canBeTransparent() {
      return await this.hydrate(), this.backingVideoTrack.canBeTransparent();
    }
    getMetadataCodecParameterString() {
      return this.backingVideoTrack ? null : this.internalTrack.fullCodecString;
    }
    async getDecoderConfig() {
      return await this.hydrate(), this.backingVideoTrack.getDecoderConfig();
    }
  }
  class F extends D {
    constructor(e) {
      super(e);
    }
    get backingAudioTrack() {
      return this.internalTrack.backingTrack;
    }
    getType() {
      return "audio";
    }
    getCodec() {
      return (0, b.inferCodecFromCodecString)(this.internalTrack.fullCodecString);
    }
    getNumberOfChannels() {
      return null !== this.internalTrack.info.numberOfChannels ? this.internalTrack.info.numberOfChannels : this.delegate(() => this.backingAudioTrack.getNumberOfChannels());
    }
    getSampleRate() {
      return this.delegate(() => this.backingAudioTrack.getSampleRate());
    }
    getMetadataCodecParameterString() {
      return this.backingAudioTrack ? null : this.internalTrack.fullCodecString;
    }
    async getDecoderConfig() {
      return await this.hydrate(), this.backingAudioTrack.getDecoderConfig();
    }
  }
  let U = e => {
      let t = e.get("default");
      if (null === t) return !1;
      let r = t.toUpperCase();
      if ("YES" === r) return !0;
      if ("NO" === r) return !1;
      throw Error(`Invalid M3U8 file; #EXT-X-MEDIA DEFAULT attribute must be YES or NO, got "${t}".`);
    },
    O = e => {
      let t = e.get("autoselect");
      if (null === t) return !1;
      let r = t.toUpperCase();
      if ("YES" === r) return !0;
      if ("NO" === r) return !1;
      throw Error(`Invalid M3U8 file; #EXT-X-MEDIA AUTOSELECT attribute must be YES or NO, got "${t}".`);
    },
    N = e => {
      if (null === e) return A.UNDETERMINED_LANGUAGE;
      let t = e.split("-")[0];
      return t || A.UNDETERMINED_LANGUAGE;
    };
  class L {
    constructor() {
      this._isIsobmff = !1;
    }
  }
  class V extends L {
    constructor() {
      super(...arguments), this._isIsobmff = !0;
    }
    async _getMajorBrand(e) {
      let t = e._reader.requestSlice(0, 12);
      if (t instanceof Promise && (t = await t), !t) return null;
      t.skip(4);
      let r = (0, f.readAscii)(t, 4);
      return "ftyp" !== r && "styp" !== r ? null : (0, f.readAscii)(t, 4);
    }
    _createDemuxer(e) {
      return new r.IsobmffDemuxer(e);
    }
  }
  class z extends L {
    async isSupportedEBMLOfDocType(e, t) {
      let r = e._reader.requestSlice(0, i.MAX_HEADER_SIZE);
      if (r instanceof Promise && (r = await r), !r) return !1;
      let a = (0, i.readVarIntSize)(r);
      if (null === a || a < 1 || a > 8 || (0, i.readUnsignedInt)(r, a) !== i.EBMLId.EBML) return !1;
      let s = (0, i.readElementSize)(r);
      if ("number" != typeof s) return !1;
      let n = e._reader.requestSlice(r.filePos, s);
      if (n instanceof Promise && (n = await n), !n) return !1;
      let o = r.filePos;
      for (; n.filePos <= o + s - i.MIN_HEADER_SIZE;) {
        let e = (0, i.readElementHeader)(n);
        if (!e) break;
        let {
            id: r,
            size: a
          } = e,
          s = n.filePos;
        if (void 0 === a) return !1;
        switch (r) {
          case i.EBMLId.EBMLVersion:
          case i.EBMLId.EBMLReadVersion:
            if (1 !== (0, i.readUnsignedInt)(n, a)) return !1;
            break;
          case i.EBMLId.DocType:
            if ((0, i.readAsciiString)(n, a) !== t) return !1;
            break;
          case i.EBMLId.DocTypeVersion:
            if ((0, i.readUnsignedInt)(n, a) > 4) return !1;
        }
        n.filePos = s + a;
      }
      return !0;
    }
    _canReadInput(e) {
      return this.isSupportedEBMLOfDocType(e, "matroska");
    }
    _createDemuxer(e) {
      return new a.MatroskaDemuxer(e);
    }
    get name() {
      return "Matroska";
    }
    get mimeType() {
      return "video/x-matroska";
    }
  }
  class q extends L {
    async _canReadInput(e) {
      let t = e._reader.requestSlice(0, 7);
      if (t instanceof Promise && (t = await t), !t || "#EXTM3U" !== (0, f.readAscii)(t, 7)) return !1;
      if (!(e._rootSource instanceof E.PathedSource)) throw TypeError("HLS inputs require `InputOptions.source` to be a PathedSource or a ref to one.");
      return e._rootSource._usedForHls = !0, !0;
    }
    _createDemuxer(e) {
      return new R(e);
    }
    get name() {
      return "HTTP Live Streaming (HLS)";
    }
    get mimeType() {
      return T.HLS_MIME_TYPE;
    }
  }
  let H = new class extends V {
      async _canReadInput(e) {
        let t = await this._getMajorBrand(e);
        if (null !== t) return "qt  " !== t;
        let r = e._reader.requestSlice(4, 4);
        if (r instanceof Promise && (r = await r), !r) return !1;
        let i = (0, f.readAscii)(r, 4);
        return "moof" === i || "sidx" === i;
      }
      get name() {
        return "MP4";
      }
      get mimeType() {
        return "video/mp4";
      }
    }(),
    W = new class extends V {
      async _canReadInput(e) {
        return "qt  " === (await this._getMajorBrand(e));
      }
      get name() {
        return "QuickTime File Format";
      }
      get mimeType() {
        return "video/quicktime";
      }
    }(),
    G = new z(),
    K = new class extends z {
      _canReadInput(e) {
        return this.isSupportedEBMLOfDocType(e, "webm");
      }
      get name() {
        return "WebM";
      }
      get mimeType() {
        return "video/webm";
      }
    }(),
    j = new class extends L {
      async _canReadInput(e) {
        let t = 0;
        for (;;) {
          let r = e._reader.requestSlice(t, o.ID3_V2_HEADER_SIZE);
          if (r instanceof Promise && (r = await r), !r) break;
          let i = (0, o.readId3V2Header)(r);
          if (!i) break;
          t = r.filePos + i.size;
        }
        let r = await (0, l.readNextMp3FrameHeader)(e._reader, t, t + 4096);
        if (!r) return !1;
        let i = r.header,
          a = (0, n.getXingOffset)(i.mpegVersionId, i.channel),
          s = e._reader.requestSlice(r.startPos + a, 4);
        if (s instanceof Promise && (s = await s), !s) return !1;
        let c = (0, f.readU32Be)(s);
        if (c === n.XING || c === n.INFO) return !0;
        t = r.startPos + r.header.totalSize;
        let d = await (0, l.readNextMp3FrameHeader)(e._reader, t, t + n.MP3_FRAME_HEADER_SIZE);
        if (!d) return !1;
        let u = d.header;
        return i.channel === u.channel && i.sampleRate === u.sampleRate;
      }
      _createDemuxer(e) {
        return new s.Mp3Demuxer(e);
      }
      get name() {
        return "MP3";
      }
      get mimeType() {
        return "audio/mpeg";
      }
    }(),
    X = new class extends L {
      async _canReadInput(e) {
        let t = e._reader.requestSlice(0, 12);
        if (t instanceof Promise && (t = await t), !t) return !1;
        let r = (0, f.readAscii)(t, 4);
        return ("RIFF" === r || "RIFX" === r || "RF64" === r) && (t.skip(4), "WAVE" === (0, f.readAscii)(t, 4));
      }
      _createDemuxer(e) {
        return new d.WaveDemuxer(e);
      }
      get name() {
        return "WAVE";
      }
      get mimeType() {
        return "audio/wav";
      }
    }(),
    $ = new class extends L {
      async _canReadInput(e) {
        let t = e._reader.requestSlice(0, 4);
        return t instanceof Promise && (t = await t), !!t && "OggS" === (0, f.readAscii)(t, 4);
      }
      _createDemuxer(e) {
        return new c.OggDemuxer(e);
      }
      get name() {
        return "Ogg";
      }
      get mimeType() {
        return "application/ogg";
      }
    }(),
    Q = new class extends L {
      async _canReadInput(e) {
        let t = 0;
        for (;;) {
          let r = e._reader.requestSlice(t, o.ID3_V2_HEADER_SIZE);
          if (r instanceof Promise && (r = await r), !r) break;
          let i = (0, o.readId3V2Header)(r);
          if (!i) break;
          t = r.filePos + i.size;
        }
        let r = e._reader.requestSliceRange(t, u.MIN_ADTS_FRAME_HEADER_SIZE, u.MAX_ADTS_FRAME_HEADER_SIZE);
        if (r instanceof Promise && (r = await r), !r) return !1;
        let i = (0, u.readAdtsFrameHeader)(r);
        if (!i || (t += i.frameLength, (r = e._reader.requestSliceRange(t, u.MIN_ADTS_FRAME_HEADER_SIZE, u.MAX_ADTS_FRAME_HEADER_SIZE)) instanceof Promise && (r = await r), !r)) return !1;
        let a = (0, u.readAdtsFrameHeader)(r);
        return !!a && i.objectType === a.objectType && i.samplingFrequencyIndex === a.samplingFrequencyIndex && i.channelConfiguration === a.channelConfiguration;
      }
      _createDemuxer(e) {
        return new h.AdtsDemuxer(e);
      }
      get name() {
        return "ADTS";
      }
      get mimeType() {
        return "audio/aac";
      }
    }(),
    Z = new class extends L {
      async _canReadInput(e) {
        let t = 0;
        for (;;) {
          let r = e._reader.requestSlice(t, o.ID3_V2_HEADER_SIZE);
          if (r instanceof Promise && (r = await r), !r) break;
          let i = (0, o.readId3V2Header)(r);
          if (!i) break;
          t = r.filePos + i.size;
        }
        let r = e._reader.requestSlice(t, 4);
        return r instanceof Promise && (r = await r), !!r && "fLaC" === (0, f.readAscii)(r, 4);
      }
      get name() {
        return "FLAC";
      }
      get mimeType() {
        return "audio/flac";
      }
      _createDemuxer(e) {
        return new m.FlacDemuxer(e);
      }
    }(),
    Y = new class extends L {
      async _canReadInput(e) {
        let t = g.TS_PACKET_SIZE + 16 + 1,
          r = e._reader.requestSlice(0, t);
        if (r instanceof Promise && (r = await r), !r) return !1;
        let i = (0, f.readBytes)(r, t);
        return 71 === i[0] && 71 === i[g.TS_PACKET_SIZE] || 71 === i[0] && 71 === i[g.TS_PACKET_SIZE + 16] || 71 === i[4] && 71 === i[4 + g.TS_PACKET_SIZE + 4] || !1;
      }
      _createDemuxer(e) {
        return new p.MpegTsDemuxer(e);
      }
      get name() {
        return "MPEG Transport Stream";
      }
      get mimeType() {
        return "video/MP2T";
      }
    }(),
    J = [new q(), H, W, G, K, X, $, Z, j, Q, Y],
    ee = (e, t) => {
      if (!e || "object" != typeof e) throw TypeError(`${t}, when provided, must be an object.`);
      if (void 0 !== e.isobmff) {
        if (!e.isobmff || "object" != typeof e.isobmff) throw TypeError(`${t}.isobmff, when provided, must be an object.`);
        if (void 0 !== e.isobmff.resolveKeyId && "function" != typeof e.isobmff.resolveKeyId) throw TypeError(`${t}.isobmff.resolveKeyId, when provided, must be a function.`);
      }
      if (void 0 !== e.hls) {
        if (!e.hls || "object" != typeof e.hls) throw TypeError(`${t}.hls, when provided, must be an object.`);
        if (void 0 !== e.hls.offsetTimestampsByDateTime && "boolean" != typeof e.hls.offsetTimestampsByDateTime) throw TypeError(`${t}.hls.offsetTimestampsByDateTime, when provided, must be a boolean.`);
      }
    };
}
