// Recovered factory; IDs 8964. Original names not inferred.
// Bundle: out/_next/static/chunks/2n9s5cuyk79jz.js
e => {
  "use strict";

  var t = e.i(81995),
    a = e.i(57233);
  let o = {
      get: (e, t) => 127 & e[t + 3] | e[t + 2] << 7 | e[t + 1] << 14 | e[t] << 21,
      len: 4
    },
    i = {
      len: 1,
      get: (e, t) => {
        switch (e[t]) {
          case 0:
            return {
              encoding: "latin1"
            };
          case 1:
            return {
              encoding: "utf-16le",
              bom: !0
            };
          case 2:
            return {
              encoding: "utf-16be",
              bom: !1
            };
          default:
            return {
              encoding: "utf8",
              bom: !1
            };
        }
      }
    },
    n = {
      len: 4,
      get: (e, a) => ({
        encoding: i.get(e, a),
        language: new t.StringType(3, "latin1").get(e, a + 1)
      })
    };
  e.s(["AttachedPictureType", 0, {
    0: "Other",
    1: "32x32 pixels 'file icon' (PNG only)",
    2: "Other file icon",
    3: "Cover (front)",
    4: "Cover (back)",
    5: "Leaflet page",
    6: "Media (e.g. label side of CD)",
    7: "Lead artist/lead performer/soloist",
    8: "Artist/performer",
    9: "Conductor",
    10: "Band/Orchestra",
    11: "Composer",
    12: "Lyricist/text writer",
    13: "Recording Location",
    14: "During recording",
    15: "During performance",
    16: "Movie/video screen capture",
    17: "A bright coloured fish",
    18: "Illustration",
    19: "Band/artist logotype",
    20: "Publisher/Studio logotype"
  }, "ExtendedHeader", 0, {
    len: 10,
    get: (e, o) => ({
      size: t.UINT32_BE.get(e, o),
      extendedFlags: t.UINT16_BE.get(e, o + 4),
      sizeOfPadding: t.UINT32_BE.get(e, o + 6),
      crcDataPresent: a.getBit(e, o + 4, 31)
    })
  }, "ID3v2Header", 0, {
    len: 10,
    get: (e, i) => ({
      fileIdentifier: new t.StringType(3, "ascii").get(e, i),
      version: {
        major: t.INT8.get(e, i + 3),
        revision: t.INT8.get(e, i + 4)
      },
      flags: {
        unsynchronisation: a.getBit(e, i + 5, 7),
        isExtendedHeader: a.getBit(e, i + 5, 6),
        expIndicator: a.getBit(e, i + 5, 5),
        footer: a.getBit(e, i + 5, 4)
      },
      size: o.get(e, i + 6)
    })
  }, "LyricsContentType", 0, {
    other: 0,
    lyrics: 1,
    text: 2,
    movement_part: 3,
    events: 4,
    chord: 5,
    trivia_pop: 6
  }, "SyncTextHeader", 0, {
    len: 6,
    get: (e, a) => {
      let o = n.get(e, a);
      return {
        encoding: o.encoding,
        language: o.language,
        timeStampFormat: t.UINT8.get(e, a + 4),
        contentType: t.UINT8.get(e, a + 5)
      };
    }
  }, "TextEncodingToken", 0, i, "TextHeader", 0, n, "TimestampFormat", 0, {
    notSynchronized: 0,
    mpegFrameNumber: 1,
    milliseconds: 2
  }, "UINT32SYNCSAFE", 0, o]);
}
