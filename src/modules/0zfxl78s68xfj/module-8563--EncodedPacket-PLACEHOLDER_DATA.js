// Recovered factory; IDs 8563. Original names not inferred.
// Bundle: out/_next/static/chunks/0zfxl78s68xfj.js
e => {
  "use strict";

  var t = e.i(60514);
  let r = new Uint8Array(0);
  e.s(["EncodedPacket", 0, class e {
    constructor(e, t, i, a, s = -1, n, o) {
      if (this.data = e, this.type = t, this.timestamp = i, this.duration = a, this.sequenceNumber = s, e === r && void 0 === n) throw Error("Internal error: byteLength must be explicitly provided when constructing metadata-only packets.");
      if (void 0 === n && (n = e.byteLength), !(e instanceof Uint8Array)) throw TypeError("data must be a Uint8Array.");
      if ("key" !== t && "delta" !== t) throw TypeError('type must be either "key" or "delta".');
      if (!Number.isFinite(i)) throw TypeError("timestamp must be a number.");
      if (!Number.isFinite(a) || a < 0) throw TypeError("duration must be a non-negative number.");
      if (!Number.isFinite(s)) throw TypeError("sequenceNumber must be a number.");
      if (!Number.isInteger(n) || n < 0) throw TypeError("byteLength must be a non-negative integer.");
      if (void 0 !== o && ("object" != typeof o || !o)) throw TypeError("sideData, when provided, must be an object.");
      if (o?.alpha !== void 0 && !(o.alpha instanceof Uint8Array)) throw TypeError("sideData.alpha, when provided, must be a Uint8Array.");
      if (o?.alphaByteLength !== void 0 && (!Number.isInteger(o.alphaByteLength) || o.alphaByteLength < 0)) throw TypeError("sideData.alphaByteLength, when provided, must be a non-negative integer.");
      this.byteLength = n, this.sideData = o ?? {}, this.sideData.alpha && void 0 === this.sideData.alphaByteLength && (this.sideData.alphaByteLength = this.sideData.alpha.byteLength);
    }
    get isMetadataOnly() {
      return this.data === r;
    }
    get microsecondTimestamp() {
      return Math.trunc(t.SECOND_TO_MICROSECOND_FACTOR * this.timestamp);
    }
    get microsecondDuration() {
      return Math.trunc(t.SECOND_TO_MICROSECOND_FACTOR * this.duration);
    }
    toEncodedVideoChunk() {
      if (this.isMetadataOnly) throw TypeError("Metadata-only packets cannot be converted to a video chunk.");
      if ("u" < typeof EncodedVideoChunk) throw Error("Your browser does not support EncodedVideoChunk.");
      return new EncodedVideoChunk({
        data: this.data,
        type: this.type,
        timestamp: this.microsecondTimestamp,
        duration: this.microsecondDuration
      });
    }
    alphaToEncodedVideoChunk(e = this.type) {
      if (!this.sideData.alpha) throw TypeError("This packet does not contain alpha side data.");
      if (this.isMetadataOnly) throw TypeError("Metadata-only packets cannot be converted to a video chunk.");
      if ("u" < typeof EncodedVideoChunk) throw Error("Your browser does not support EncodedVideoChunk.");
      return new EncodedVideoChunk({
        data: this.sideData.alpha,
        type: e,
        timestamp: this.microsecondTimestamp,
        duration: this.microsecondDuration
      });
    }
    toEncodedAudioChunk() {
      if (this.isMetadataOnly) throw TypeError("Metadata-only packets cannot be converted to an audio chunk.");
      if ("u" < typeof EncodedAudioChunk) throw Error("Your browser does not support EncodedAudioChunk.");
      return new EncodedAudioChunk({
        data: this.data,
        type: this.type,
        timestamp: this.microsecondTimestamp,
        duration: this.microsecondDuration
      });
    }
    static fromEncodedChunk(t, r) {
      if (!(t instanceof EncodedVideoChunk || t instanceof EncodedAudioChunk)) throw TypeError("chunk must be an EncodedVideoChunk or EncodedAudioChunk.");
      let i = new Uint8Array(t.byteLength);
      return t.copyTo(i), new e(i, t.type, t.timestamp / 1e6, (t.duration ?? 0) / 1e6, void 0, void 0, r);
    }
    clone(t) {
      if (void 0 !== t && ("object" != typeof t || null === t)) throw TypeError("options, when provided, must be an object.");
      if (t?.data !== void 0 && !(t.data instanceof Uint8Array)) throw TypeError("options.data, when provided, must be a Uint8Array.");
      if (t?.type !== void 0 && "key" !== t.type && "delta" !== t.type) throw TypeError('options.type, when provided, must be either "key" or "delta".');
      if (t?.timestamp !== void 0 && !Number.isFinite(t.timestamp)) throw TypeError("options.timestamp, when provided, must be a number.");
      if (t?.duration !== void 0 && !Number.isFinite(t.duration)) throw TypeError("options.duration, when provided, must be a number.");
      if (t?.sequenceNumber !== void 0 && !Number.isFinite(t.sequenceNumber)) throw TypeError("options.sequenceNumber, when provided, must be a number.");
      if (t?.sideData !== void 0 && ("object" != typeof t.sideData || null === t.sideData)) throw TypeError("options.sideData, when provided, must be an object.");
      return new e(t?.data ?? this.data, t?.type ?? this.type, t?.timestamp ?? this.timestamp, t?.duration ?? this.duration, t?.sequenceNumber ?? this.sequenceNumber, this.byteLength, t?.sideData ?? this.sideData);
    }
  }, "PLACEHOLDER_DATA", 0, r]);
}
