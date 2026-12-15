// Recovered factory; IDs 15620, 34547. Original names not inferred.
// Bundle: out/_next/static/chunks/0zfxl78s68xfj.js
e => {
  "use strict";

  var t = e.i(60514);
  e.s(["buildIsobmffMimeType", 0, e => {
    let t = (e.hasVideo ? "video/" : e.hasAudio ? "audio/" : "application/") + (e.isQuickTime ? "quicktime" : "mp4");
    if (e.codecStrings.length > 0) {
      let r = [...new Set(e.codecStrings)];
      t += `; codecs="${r.join(", ")}"`;
    }
    return t;
  }, "parsePsshBoxContents", 0, e => {
    let r = (0, t.toDataView)(e),
      i = 0,
      a = r.getUint8(i);
    i += 4;
    let s = (0, t.bytesToHexString)(e.subarray(i, i + 16));
    i += 16;
    let n = null;
    if (a > 0) {
      let a = r.getUint32(i);
      if (i += 4, a > 0) {
        n = [];
        for (let r = 0; r < a; r++) n.push((0, t.bytesToHexString)(e.subarray(i, i + 16))), i += 16;
      }
    }
    let o = r.getUint32(i);
    return i += 4, {
      systemId: s,
      keyIds: n,
      data: e.slice(i, i + o)
    };
  }, "psshBoxesAreEqual", 0, (e, r) => e.systemId === r.systemId && (0, t.uint8ArraysAreEqual)(e.data, r.data)], 15620);
  class r {
    constructor(e, t) {
      if (this.data = e, this.mimeType = t, !(e instanceof Uint8Array)) throw TypeError("data must be a Uint8Array.");
      if ("string" != typeof t) throw TypeError("mimeType must be a string.");
    }
  }
  class i {
    constructor(e, t, r, i) {
      if (this.data = e, this.mimeType = t, this.name = r, this.description = i, !(e instanceof Uint8Array)) throw TypeError("data must be a Uint8Array.");
      if (void 0 !== t && "string" != typeof t) throw TypeError("mimeType, when provided, must be a string.");
      if (void 0 !== r && "string" != typeof r) throw TypeError("name, when provided, must be a string.");
      if (void 0 !== i && "string" != typeof i) throw TypeError("description, when provided, must be a string.");
    }
  }
  e.s(["AttachedFile", 0, i, "DEFAULT_TRACK_DISPOSITION", 0, {
    default: !0,
    primary: !0,
    forced: !1,
    original: !1,
    commentary: !1,
    hearingImpaired: !1,
    visuallyImpaired: !1
  }, "RichImageData", 0, r, "metadataTagsAreEmpty", 0, e => void 0 === e.title && void 0 === e.description && void 0 === e.artist && void 0 === e.album && void 0 === e.albumArtist && void 0 === e.trackNumber && void 0 === e.tracksTotal && void 0 === e.discNumber && void 0 === e.discsTotal && void 0 === e.genre && void 0 === e.date && void 0 === e.lyrics && (!e.images || 0 === e.images.length) && void 0 === e.comment && (void 0 === e.raw || 0 === Object.keys(e.raw).length), "validateMetadataTags", 0, e => {
    if (!e || "object" != typeof e) throw TypeError("tags must be an object.");
    if (void 0 !== e.title && "string" != typeof e.title) throw TypeError("tags.title, when provided, must be a string.");
    if (void 0 !== e.description && "string" != typeof e.description) throw TypeError("tags.description, when provided, must be a string.");
    if (void 0 !== e.artist && "string" != typeof e.artist) throw TypeError("tags.artist, when provided, must be a string.");
    if (void 0 !== e.album && "string" != typeof e.album) throw TypeError("tags.album, when provided, must be a string.");
    if (void 0 !== e.albumArtist && "string" != typeof e.albumArtist) throw TypeError("tags.albumArtist, when provided, must be a string.");
    if (void 0 !== e.trackNumber && (!Number.isInteger(e.trackNumber) || e.trackNumber <= 0)) throw TypeError("tags.trackNumber, when provided, must be a positive integer.");
    if (void 0 !== e.tracksTotal && (!Number.isInteger(e.tracksTotal) || e.tracksTotal <= 0)) throw TypeError("tags.tracksTotal, when provided, must be a positive integer.");
    if (void 0 !== e.discNumber && (!Number.isInteger(e.discNumber) || e.discNumber <= 0)) throw TypeError("tags.discNumber, when provided, must be a positive integer.");
    if (void 0 !== e.discsTotal && (!Number.isInteger(e.discsTotal) || e.discsTotal <= 0)) throw TypeError("tags.discsTotal, when provided, must be a positive integer.");
    if (void 0 !== e.genre && "string" != typeof e.genre) throw TypeError("tags.genre, when provided, must be a string.");
    if (void 0 !== e.date && (!(e.date instanceof Date) || Number.isNaN(e.date.getTime()))) throw TypeError("tags.date, when provided, must be a valid Date.");
    if (void 0 !== e.lyrics && "string" != typeof e.lyrics) throw TypeError("tags.lyrics, when provided, must be a string.");
    if (void 0 !== e.images) {
      if (!Array.isArray(e.images)) throw TypeError("tags.images, when provided, must be an array.");
      for (let t of e.images) {
        if (!t || "object" != typeof t) throw TypeError("Each image in tags.images must be an object.");
        if (!(t.data instanceof Uint8Array)) throw TypeError("Each image.data must be a Uint8Array.");
        if ("string" != typeof t.mimeType) throw TypeError("Each image.mimeType must be a string.");
        if (!["coverFront", "coverBack", "unknown"].includes(t.kind)) throw TypeError("Each image.kind must be 'coverFront', 'coverBack', or 'unknown'.");
      }
    }
    if (void 0 !== e.comment && "string" != typeof e.comment) throw TypeError("tags.comment, when provided, must be a string.");
    if (void 0 !== e.raw) {
      if (!e.raw || "object" != typeof e.raw) throw TypeError("tags.raw, when provided, must be an object.");
      for (let a of Object.values(e.raw)) if (null !== a && "string" != typeof a && !(a instanceof Uint8Array) && !(a instanceof r) && !(a instanceof i) && !(0, t.isRecordStringString)(a)) throw TypeError("Each value in tags.raw must be a string, Uint8Array, RichImageData, AttachedFile, Record<string, string>, or null.");
    }
  }, "validateTrackDisposition", 0, e => {
    if (!e || "object" != typeof e) throw TypeError("disposition must be an object.");
    if (void 0 !== e.default && "boolean" != typeof e.default) throw TypeError("disposition.default must be a boolean.");
    if (void 0 !== e.primary && "boolean" != typeof e.primary) throw TypeError("disposition.primary must be a boolean.");
    if (void 0 !== e.forced && "boolean" != typeof e.forced) throw TypeError("disposition.forced must be a boolean.");
    if (void 0 !== e.original && "boolean" != typeof e.original) throw TypeError("disposition.original must be a boolean.");
    if (void 0 !== e.commentary && "boolean" != typeof e.commentary) throw TypeError("disposition.commentary must be a boolean.");
    if (void 0 !== e.hearingImpaired && "boolean" != typeof e.hearingImpaired) throw TypeError("disposition.hearingImpaired must be a boolean.");
    if (void 0 !== e.visuallyImpaired && "boolean" != typeof e.visuallyImpaired) throw TypeError("disposition.visuallyImpaired must be a boolean.");
  }], 34547);
}
