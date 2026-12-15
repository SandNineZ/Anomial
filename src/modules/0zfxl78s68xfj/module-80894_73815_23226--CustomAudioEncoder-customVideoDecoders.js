// Recovered factory; IDs 80894, 73815, 23226. Original names not inferred.
// Bundle: out/_next/static/chunks/0zfxl78s68xfj.js
e => {
  "use strict";

  e.s(["CustomAudioEncoder", () => ei, "customAudioDecoders", () => es, "customAudioEncoders", () => eo, "customVideoDecoders", () => ea, "customVideoEncoders", () => en, "registerEncoder", () => el], 80894), e.s(["buildAudioEncoderConfig", () => G, "buildQuantizerEncodeOptions", () => Z, "buildVideoEncoderConfigs", () => q, "canEncodeAudioMemo", () => L, "canEncodeVideo", () => Y, "canEncodeVideoMemo", () => N, "getFirstEncodableAudioCodec", () => et, "resolveQuality", () => ee, "validateAudioEncodingConfig", () => H, "validateVideoEncodingConfig", () => V], 23226);
  var t,
    r = e.i(64572),
    i = e.i(60514),
    a = e.i(11731),
    s = function (e, t, r) {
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
    n = (t = "function" == typeof SuppressedError ? SuppressedError : function (e, t, r) {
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
  (0, i.polyfillSymbolDispose)();
  let o = -1 / 0,
    l = -1 / 0,
    c = null;
  "u" > typeof FinalizationRegistry && (c = new FinalizationRegistry(e => {
    let t = performance.now();
    "video" === e.type ? (t - o >= 1e3 && (a.Logging._error("A VideoSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your VideoSamples as soon as you're done using them."), o = t), "u" > typeof VideoFrame && e.data instanceof VideoFrame && e.data.close()) : (t - l >= 1e3 && (a.Logging._error("An AudioSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your AudioSamples as soon as you're done using them."), l = t), "u" > typeof AudioData && e.data instanceof AudioData && e.data.close());
  }));
  class d {
    constructor() {
      this._referenceCount = 0, this._lastAllocationBuffer = null;
    }
  }
  let u = ["I420", "I420P10", "I420P12", "I420A", "I420AP10", "I420AP12", "I422", "I422P10", "I422P12", "I422A", "I422AP10", "I422AP12", "I444", "I444P10", "I444P12", "I444A", "I444AP10", "I444AP12", "NV12", "RGBA", "RGBX", "BGRA", "BGRX"],
    h = new Set(u);
  class f {
    get codedWidth() {
      return this.visibleRect.width;
    }
    get codedHeight() {
      return this.visibleRect.height;
    }
    get displayWidth() {
      return this.rotation % 180 == 0 ? this.squarePixelWidth : this.squarePixelHeight;
    }
    get displayHeight() {
      return this.rotation % 180 == 0 ? this.squarePixelHeight : this.squarePixelWidth;
    }
    get microsecondTimestamp() {
      return Math.trunc(i.SECOND_TO_MICROSECOND_FACTOR * this.timestamp);
    }
    get microsecondDuration() {
      return Math.trunc(i.SECOND_TO_MICROSECOND_FACTOR * this.duration);
    }
    get hasAlpha() {
      return this.format && this.format.includes("A");
    }
    constructor(e, t) {
      if (this._closed = !1, e instanceof ArrayBuffer || "u" > typeof SharedArrayBuffer && e instanceof SharedArrayBuffer || ArrayBuffer.isView(e)) {
        if (!t || "object" != typeof t) throw TypeError("init must be an object.");
        if (void 0 === t.format || !h.has(t.format)) throw TypeError("init.format must be one of: " + u.join(", "));
        if (!Number.isInteger(t.codedWidth) || t.codedWidth <= 0) throw TypeError("init.codedWidth must be a positive integer.");
        if (!Number.isInteger(t.codedHeight) || t.codedHeight <= 0) throw TypeError("init.codedHeight must be a positive integer.");
        if (void 0 !== t.rotation && ![0, 90, 180, 270].includes(t.rotation)) throw TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
        if (!Number.isFinite(t.timestamp)) throw TypeError("init.timestamp must be a number.");
        if (void 0 !== t.duration && (!Number.isFinite(t.duration) || t.duration < 0)) throw TypeError("init.duration, when provided, must be a non-negative number.");
        if (void 0 !== t.layout) {
          if (!Array.isArray(t.layout)) throw TypeError("init.layout, when provided, must be an array.");
          for (const e of t.layout) {
            if (!e || "object" != typeof e || Array.isArray(e)) throw TypeError("Each entry in init.layout must be an object.");
            if (!Number.isInteger(e.offset) || e.offset < 0) throw TypeError("plane.offset must be a non-negative integer.");
            if (!Number.isInteger(e.stride) || e.stride < 0) throw TypeError("plane.stride must be a non-negative integer.");
          }
        }
        if (void 0 !== t.visibleRect && (0, i.validateRectangle)(t.visibleRect, "init.visibleRect"), void 0 !== t.displayWidth && (!Number.isInteger(t.displayWidth) || t.displayWidth <= 0)) throw TypeError("init.displayWidth, when provided, must be a positive integer.");
        if (void 0 !== t.displayHeight && (!Number.isInteger(t.displayHeight) || t.displayHeight <= 0)) throw TypeError("init.displayHeight, when provided, must be a positive integer.");
        if (void 0 !== t.displayWidth != (void 0 !== t.displayHeight)) throw TypeError("init.displayWidth and init.displayHeight must be either both provided or both omitted.");
        this.format = t.format, this.rotation = t.rotation ?? 0, this.timestamp = t.timestamp, this.duration = t.duration ?? 0;
        const r = t.layout ?? w(t.format, t.codedWidth, t.codedHeight);
        let a = t.colorSpace ?? null;
        null === a && (a = "RGBA" === this.format || "RGBX" === this.format || "BGRA" === this.format || "BGRX" === this.format ? {
          primaries: "bt709",
          transfer: "iec61966-2-1",
          matrix: "rgb",
          fullRange: !0
        } : {
          primaries: "bt709",
          transfer: "bt709",
          matrix: "bt709",
          fullRange: !1
        }), this.visibleRect = {
          left: t.visibleRect?.left ?? 0,
          top: t.visibleRect?.top ?? 0,
          width: t.visibleRect?.width ?? t.codedWidth,
          height: t.visibleRect?.height ?? t.codedHeight
        }, void 0 !== t.displayWidth ? (this.squarePixelWidth = this.rotation % 180 == 0 ? t.displayWidth : t.displayHeight, this.squarePixelHeight = this.rotation % 180 == 0 ? t.displayHeight : t.displayWidth) : (this.squarePixelWidth = this.visibleRect.width, this.squarePixelHeight = this.visibleRect.height), this._data = t._doNotCopy ? (0, i.toUint8Array)(e) : (0, i.toUint8Array)(e).slice(), this._layout = r, this.colorSpace = new k(a);
      } else if ("u" > typeof VideoFrame && e instanceof VideoFrame) {
        if (t?.rotation !== void 0 && ![0, 90, 180, 270].includes(t.rotation)) throw TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
        if (t?.timestamp !== void 0 && !Number.isFinite(t?.timestamp)) throw TypeError("init.timestamp, when provided, must be a number.");
        if (t?.duration !== void 0 && (!Number.isFinite(t.duration) || t.duration < 0)) throw TypeError("init.duration, when provided, must be a non-negative number.");
        t?.visibleRect !== void 0 && (0, i.validateRectangle)(t.visibleRect, "init.visibleRect"), this._data = e, this._layout = null, this.format = e.format, this.visibleRect = {
          left: e.visibleRect?.x ?? 0,
          top: e.visibleRect?.y ?? 0,
          width: e.visibleRect?.width ?? e.codedWidth,
          height: e.visibleRect?.height ?? e.codedHeight
        }, this.rotation = t?.rotation ?? 0, this.squarePixelWidth = e.displayWidth, this.squarePixelHeight = e.displayHeight, this.timestamp = t?.timestamp ?? e.timestamp / 1e6, this.duration = t?.duration ?? (e.duration ?? 0) / 1e6, this.colorSpace = new k(e.colorSpace);
      } else if ("u" > typeof HTMLImageElement && e instanceof HTMLImageElement || "u" > typeof SVGImageElement && e instanceof SVGImageElement || "u" > typeof ImageBitmap && e instanceof ImageBitmap || "u" > typeof HTMLVideoElement && e instanceof HTMLVideoElement || "u" > typeof HTMLCanvasElement && e instanceof HTMLCanvasElement || "u" > typeof OffscreenCanvas && e instanceof OffscreenCanvas) {
        if (!t || "object" != typeof t) throw TypeError("init must be an object.");
        if (void 0 !== t.rotation && ![0, 90, 180, 270].includes(t.rotation)) throw TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
        if (!Number.isFinite(t.timestamp)) throw TypeError("init.timestamp must be a number.");
        if (void 0 !== t.duration && (!Number.isFinite(t.duration) || t.duration < 0)) throw TypeError("init.duration, when provided, must be a non-negative number.");
        if (void 0 !== t.visibleRect && (0, i.validateRectangle)(t.visibleRect, "init.visibleRect"), "u" > typeof VideoFrame) return new f(new VideoFrame(e, {
          timestamp: Math.trunc(t.timestamp * i.SECOND_TO_MICROSECOND_FACTOR),
          duration: Math.trunc((t.duration ?? 0) * i.SECOND_TO_MICROSECOND_FACTOR) || void 0,
          visibleRect: t.visibleRect && {
            x: t.visibleRect.left,
            y: t.visibleRect.top,
            width: t.visibleRect.width,
            height: t.visibleRect.height
          }
        }), t);
        let r = 0,
          a = 0;
        if ("naturalWidth" in e ? (r = e.naturalWidth, a = e.naturalHeight) : "videoWidth" in e ? (r = e.videoWidth, a = e.videoHeight) : "width" in e && (r = Number(e.width), a = Number(e.height)), !r || !a) throw TypeError("Could not determine dimensions.");
        const s = t.visibleRect ?? {
            left: 0,
            top: 0,
            width: r,
            height: a
          },
          n = new OffscreenCanvas(s.width, s.height),
          o = n.getContext("2d", {
            alpha: (0, i.isFirefox)(),
            willReadFrequently: !0
          });
        if (!o) throw Error("OffscreenCanvas must have support for the '2d' context in order to create a VideoSample from this data.");
        o.drawImage(e, -s.left, -s.top), this._data = n, this._layout = null, this.format = "RGBX", this.visibleRect = {
          left: 0,
          top: 0,
          width: s.width,
          height: s.height
        }, this.squarePixelWidth = s.width, this.squarePixelHeight = s.height, this.rotation = t.rotation ?? 0, this.timestamp = t.timestamp, this.duration = t.duration ?? 0, this.colorSpace = new k({
          matrix: "rgb",
          primaries: "bt709",
          transfer: "iec61966-2-1",
          fullRange: !0
        });
      } else if (e instanceof d) {
        if (!t || "object" != typeof t) throw TypeError("init must be an object.");
        if (void 0 !== t.rotation && ![0, 90, 180, 270].includes(t.rotation)) throw TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
        if (!Number.isFinite(t.timestamp)) throw TypeError("init.timestamp must be a number.");
        if (void 0 !== t.duration && (!Number.isFinite(t.duration) || t.duration < 0)) throw TypeError("init.duration, when provided, must be a non-negative number.");
        if (this._data = e, e._referenceCount++, this.format = e.getFormat(), null !== this.format && !u.includes(this.format)) throw TypeError("getFormat() must return a VideoSamplePixelFormat or null.");
        if (this.visibleRect = {
          left: 0,
          top: 0,
          width: e.getCodedWidth(),
          height: e.getCodedHeight()
        }, !Number.isInteger(this.visibleRect.width) || this.visibleRect.width <= 0) throw TypeError("getCodedWidth() must return a positive integer.");
        if (!Number.isInteger(this.visibleRect.height) || this.visibleRect.height <= 0) throw TypeError("getCodedHeight() must return a positive integer.");
        if (this.squarePixelWidth = e.getSquarePixelWidth(), !Number.isInteger(this.squarePixelWidth) || this.squarePixelWidth <= 0) throw TypeError("getSquarePixelWidth() must return a positive integer.");
        if (this.squarePixelHeight = e.getSquarePixelHeight(), !Number.isInteger(this.squarePixelHeight) || this.squarePixelHeight <= 0) throw TypeError("getSquarePixelHeight() must return a positive integer.");
        this.rotation = t.rotation ?? 0, this.timestamp = t.timestamp, this.duration = t.duration ?? 0, this.colorSpace = e.getColorSpace();
      } else throw TypeError("Invalid data type: Must be a BufferSource, CanvasImageSource, or VideoSampleResource.");
      this.encodeOptions = t?.encodeOptions ?? {}, this.pixelAspectRatio = (0, i.simplifyRational)({
        num: this.squarePixelWidth * this.codedHeight,
        den: this.squarePixelHeight * this.codedWidth
      }), c?.register(this, {
        type: "video",
        data: this._data
      }, this);
    }
    clone() {
      if (this._closed) throw Error("VideoSample is closed.");
      return ((0, i.assert)(null !== this._data), this._data instanceof d) ? new f(this._data, {
        timestamp: this.timestamp,
        duration: this.duration,
        rotation: this.rotation,
        encodeOptions: this.encodeOptions
      }) : y(this._data) ? new f(this._data.clone(), {
        timestamp: this.timestamp,
        duration: this.duration,
        rotation: this.rotation,
        encodeOptions: this.encodeOptions
      }) : this._data instanceof Uint8Array ? ((0, i.assert)(this._layout), new f(this._data, {
        format: this.format,
        layout: this._layout,
        codedWidth: this.codedWidth,
        codedHeight: this.codedHeight,
        timestamp: this.timestamp,
        duration: this.duration,
        colorSpace: this.colorSpace,
        rotation: this.rotation,
        visibleRect: this.visibleRect,
        displayWidth: this.displayWidth,
        displayHeight: this.displayHeight,
        encodeOptions: this.encodeOptions,
        _doNotCopy: !0
      })) : new f(this._data, {
        format: this.format,
        codedWidth: this.codedWidth,
        codedHeight: this.codedHeight,
        timestamp: this.timestamp,
        duration: this.duration,
        colorSpace: this.colorSpace,
        rotation: this.rotation,
        visibleRect: this.visibleRect,
        displayWidth: this.displayWidth,
        displayHeight: this.displayHeight,
        encodeOptions: this.encodeOptions
      });
    }
    close() {
      this._closed || (c?.unregister(this), this._data instanceof d ? (this._data._referenceCount--, 0 === this._data._referenceCount && this._data.close()) : y(this._data) ? this._data.close() : this._data = null, this._closed = !0);
    }
    allocationSize(e = {}) {
      if (S(e), this._closed) throw Error("VideoSample is closed.");
      if ((e.format ?? this.format) == null) throw Error("Cannot get allocation size when format is null.");
      return y(this._data) ? this._data.allocationSize(e) : E(this, e).allocationSize;
    }
    async copyTo(e, t = {}) {
      let r;
      if (!(0, i.isAllowSharedBufferSource)(e)) throw TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");
      if (S(t), this._closed) throw Error("VideoSample is closed.");
      if ((t.format ?? this.format) == null) throw Error("Cannot copy video sample data when format is null.");
      if ((0, i.assert)(null !== this._data), y(this._data)) return this._data.copyTo(e, t);
      if (t.format && !["RGBA", "RGBX", "BGRA", "BGRX"].includes(this.format) && ["RGBA", "RGBX", "BGRA", "BGRX"].includes(t.format)) if (this._data instanceof d) {
        let r = {
          stack: [],
          error: void 0,
          hasError: !1
        };
        try {
          let i = s(r, await this._data.toRgbSample({
            timestamp: this.timestamp,
            duration: this.duration,
            rotation: this.rotation
          }, t.colorSpace ?? "srgb"), !1);
          if (!(i instanceof f)) throw TypeError("toRgbSample() must return a VideoSample.");
          if (!["RGBA", "RGBX", "BGRA", "BGRX"].includes(i.format)) throw Error(`Sample returned by toRgbSample was expected to have an RGB format, got '${i.format}' instead.`);
          return await i.copyTo(e, t);
        } catch (e) {
          r.error = e, r.hasError = !0;
        } finally {
          n(r);
        }
      } else {
        if ("u" < typeof VideoFrame) throw Error("For this sample, converting from a non-RGB to an RGB format requires VideoFrame to be defined.");
        let r = this.toVideoFrame(),
          i = await r.copyTo(e, t);
        return r.close(), i;
      }
      let a = E(this, t);
      (0, i.assert)(this.format);
      let o = (0, i.toUint8Array)(e);
      if (o.byteLength < a.allocationSize) throw TypeError(`Destination buffer too small. Required: ${a.allocationSize}, Available: ${o.byteLength}`);
      let l = I(this.format);
      if (this._data instanceof d) {
        let e = this._data.getDataPlanes();
        if (e instanceof Promise && (e = await e), !Array.isArray(e) || e.some(e => !(e.data instanceof Uint8Array) || !Number.isInteger(e.stride) || e.stride < 0)) throw TypeError('getDataPlanes() must return an array of objects with a Uint8Array "data" property and a non-negative integer "stride" property.');
        r = e;
      } else if (this._data instanceof Uint8Array) (0, i.assert)(this._layout), (0, i.assert)(this._layout.length === l.length), r = this._layout.map((e, t) => {
        let r = Math.ceil(this.codedHeight / l[t].heightDivisor);
        return {
          data: this._data.subarray(e.offset, e.offset + e.stride * r),
          stride: e.stride
        };
      });else {
        let e = this._data.getContext("2d");
        (0, i.assert)(e);
        let t = e.getImageData(0, 0, this.codedWidth, this.codedHeight);
        r = [{
          data: (0, i.toUint8Array)(t.data),
          stride: 4 * this.codedWidth
        }];
      }
      let c = [],
        u = l.length;
      for (let e = 0; e < u; e++) {
        let t = a.computedLayouts[e],
          i = r[e].stride,
          s = r[e].data,
          n = t.sourceTop * i;
        n += t.sourceLeftBytes;
        let l = t.destinationOffset,
          d = t.sourceWidthBytes,
          u = {
            offset: l,
            stride: t.destinationStride
          };
        for (let e = 0; e < t.sourceHeight; e++) {
          if (n + d > s.byteLength) throw Error("Source buffer OOB read.");
          if (l + d > o.byteLength) throw Error("Destination buffer OOB write.");
          let e = s.subarray(n, n + d);
          o.set(e, l), n += i, l += t.destinationStride;
        }
        c.push(u);
      }
      if (void 0 !== t.format) {
        let e = this.format.startsWith("RGB") !== t.format.startsWith("RGB"),
          r = this.format.includes("X") && t.format.includes("A");
        if (e || r) for (let t = 0; t < a.allocationSize; t += 4) {
          if (e) {
            let e = o[t],
              r = o[t + 2];
            o[t] = r, o[t + 2] = e;
          }
          r && (o[t + 3] = 255);
        }
      }
      return c;
    }
    toVideoFrame() {
      if (this._closed) throw Error("VideoSample is closed.");
      if ((0, i.assert)(null !== this._data), this._data instanceof d) {
        if (null === this.format) throw Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if format is null.");
        let e = this._data.getDataPlanes();
        if (e instanceof Promise) throw Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if getDataPlanes() returns a promise.");
        let t = new Uint8Array(e.reduce((e, t) => e + t.data.byteLength, 0)),
          r = 0,
          i = [];
        for (let a of e) t.set(a.data, r), i.push(r), r += a.data.byteLength;
        return new VideoFrame(t, {
          format: this.format,
          layout: e.map((e, t) => ({
            offset: i[t],
            stride: e.stride
          })),
          codedWidth: this.codedWidth,
          codedHeight: this.codedHeight,
          timestamp: this.microsecondTimestamp,
          duration: this.microsecondDuration,
          colorSpace: this.colorSpace,
          visibleRect: this.visibleRect,
          displayWidth: this.squarePixelWidth,
          displayHeight: this.squarePixelHeight
        });
      }
      return y(this._data) ? new VideoFrame(this._data, {
        timestamp: this.microsecondTimestamp,
        duration: this.microsecondDuration || void 0
      }) : this._data instanceof Uint8Array ? ((0, i.assert)(this._layout), new VideoFrame(this._data, {
        format: this.format,
        codedWidth: this.codedWidth,
        codedHeight: this.codedHeight,
        layout: this._layout,
        timestamp: this.microsecondTimestamp,
        duration: this.microsecondDuration || void 0,
        colorSpace: this.colorSpace,
        visibleRect: this.visibleRect,
        displayWidth: this.squarePixelWidth,
        displayHeight: this.squarePixelHeight
      })) : new VideoFrame(this._data, {
        timestamp: this.microsecondTimestamp,
        duration: this.microsecondDuration || void 0
      });
    }
    draw(e, t, r, i, a, s, n, o, l) {
      let c = 0,
        d = 0,
        u = this.displayWidth,
        h = this.displayHeight,
        f = 0,
        m = 0,
        p = this.displayWidth,
        g = this.displayHeight;
      if (void 0 !== s ? (c = t, d = r, u = i, h = a, f = s, m = n, void 0 !== o ? (p = o, g = l) : (p = u, g = h)) : (f = t, m = r, void 0 !== i && (p = i, g = a)), !("u" > typeof CanvasRenderingContext2D && e instanceof CanvasRenderingContext2D || "u" > typeof OffscreenCanvasRenderingContext2D && e instanceof OffscreenCanvasRenderingContext2D)) throw TypeError("context must be a CanvasRenderingContext2D or OffscreenCanvasRenderingContext2D.");
      if (!Number.isFinite(c)) throw TypeError("sx must be a number.");
      if (!Number.isFinite(d)) throw TypeError("sy must be a number.");
      if (!Number.isFinite(u) || u < 0) throw TypeError("sWidth must be a non-negative number.");
      if (!Number.isFinite(h) || h < 0) throw TypeError("sHeight must be a non-negative number.");
      if (!Number.isFinite(f)) throw TypeError("dx must be a number.");
      if (!Number.isFinite(m)) throw TypeError("dy must be a number.");
      if (!Number.isFinite(p) || p < 0) throw TypeError("dWidth must be a non-negative number.");
      if (!Number.isFinite(g) || g < 0) throw TypeError("dHeight must be a non-negative number.");
      if (this._closed) throw Error("VideoSample is closed.");
      ({
        sx: c,
        sy: d,
        sWidth: u,
        sHeight: h
      } = this._rotateSourceRegion(c, d, u, h, this.rotation));
      let b = this.toCanvasImageSource();
      e.save();
      let k = f + p / 2,
        y = m + g / 2;
      e.translate(k, y), e.rotate(this.rotation * Math.PI / 180);
      let A = this.rotation % 180 == 0 ? 1 : p / g;
      e.scale(1 / A, A), e.drawImage(b, c, d, u, h, -p / 2, -g / 2, p, g), e.restore();
    }
    drawWithFit(e, t) {
      let r, i, a, s;
      if (!("u" > typeof CanvasRenderingContext2D && e instanceof CanvasRenderingContext2D || "u" > typeof OffscreenCanvasRenderingContext2D && e instanceof OffscreenCanvasRenderingContext2D)) throw TypeError("context must be a CanvasRenderingContext2D or OffscreenCanvasRenderingContext2D.");
      if (!t || "object" != typeof t) throw TypeError("options must be an object.");
      if (!["fill", "contain", "cover"].includes(t.fit)) throw TypeError("options.fit must be 'fill', 'contain', or 'cover'.");
      if (void 0 !== t.rotation && ![0, 90, 180, 270].includes(t.rotation)) throw TypeError("options.rotation, when provided, must be 0, 90, 180, or 270.");
      void 0 !== t.crop && T(t.crop, "options.");
      let n = e.canvas.width,
        o = e.canvas.height,
        l = t.rotation ?? this.rotation,
        [c, d] = l % 180 == 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth],
        u = t.crop;
      u && (u = A(u, c, d));
      let {
        sx: h,
        sy: f,
        sWidth: m,
        sHeight: p
      } = this._rotateSourceRegion(t.crop?.left ?? 0, t.crop?.top ?? 0, t.crop?.width ?? c, t.crop?.height ?? d, l);
      if ("fill" === t.fit) r = 0, i = 0, a = n, s = o;else {
        let [e, l] = t.crop ? [t.crop.width, t.crop.height] : [c, d],
          u = "contain" === t.fit ? Math.min(n / e, o / l) : Math.max(n / e, o / l);
        a = e * u, s = l * u, r = (n - a) / 2, i = (o - s) / 2;
      }
      e.save();
      let g = l % 180 == 0 ? 1 : a / s;
      e.translate(n / 2, o / 2), e.rotate(l * Math.PI / 180), e.scale(1 / g, g), e.translate(-n / 2, -o / 2), e.drawImage(this.toCanvasImageSource(), h, f, m, p, r, i, a, s), e.restore();
    }
    _rotateSourceRegion(e, t, r, i, a) {
      return 90 === a ? [e, t, r, i] = [t, this.squarePixelHeight - e - r, i, r] : 180 === a ? [e, t] = [this.squarePixelWidth - e - r, this.squarePixelHeight - t - i] : 270 === a && ([e, t, r, i] = [this.squarePixelWidth - t - i, e, i, r]), {
        sx: e,
        sy: t,
        sWidth: r,
        sHeight: i
      };
    }
    _drawWithFitAndMipmapping(e, t, r) {
      let i = e.width,
        a = e.height,
        [s, n] = r.rotation % 180 == 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth],
        o = r.crop ? r.crop.width : s,
        l = r.crop ? r.crop.height : n,
        c = 0;
      2 * i < o && 2 * a < l && (c = Math.floor(Math.log2(Math.min(o / i, l / a))));
      let d = i * 2 ** c,
        u = a * 2 ** c,
        {
          canvas: h,
          context: f,
          isNew: m
        } = c > 0 ? b(d, u) : {
          canvas: e,
          context: t,
          isNew: r.targetIsFresh
        };
      f.imageSmoothingQuality = "high", r.fillBlack ? (f.fillStyle = "black", f.fillRect(0, 0, d, u)) : m || f.clearRect(0, 0, d, u), this.drawWithFit(f, {
        fit: r.fit,
        rotation: r.rotation,
        crop: r.crop
      }), f.globalCompositeOperation = "copy";
      for (let e = c; e > 1; e--) {
        let t = i * 2 ** e,
          r = a * 2 ** e;
        f.drawImage(h, 0, 0, t, r, 0, 0, t / 2, r / 2);
      }
      f.globalCompositeOperation = "source-over", c > 0 && (t.imageSmoothingQuality = "high", t.globalCompositeOperation = "copy", t.drawImage(h, 0, 0, 2 * i, 2 * a, 0, 0, i, a), t.globalCompositeOperation = "source-over");
    }
    toCanvasImageSource() {
      if (this._closed) throw Error("VideoSample is closed.");
      if ((0, i.assert)(null !== this._data), !(this._data instanceof d || this._data instanceof Uint8Array)) return this._data;
      {
        let e = this.toVideoFrame();
        return queueMicrotask(() => e.close()), e;
      }
    }
    async transform(e) {
      let t, r;
      if (!e || "object" != typeof e) throw TypeError("options must be an object.");
      if (void 0 !== e.width && (!Number.isInteger(e.width) || e.width <= 0)) throw TypeError("options.width, when provided, must be a positive integer.");
      if (void 0 !== e.height && (!Number.isInteger(e.height) || e.height <= 0)) throw TypeError("options.height, when provided, must be a positive integer.");
      if (void 0 !== e.roundDimensionsTo && (!Number.isInteger(e.roundDimensionsTo) || e.roundDimensionsTo <= 0)) throw TypeError("options.roundDimensionsTo, when provided, must be a positive integer.");
      if (void 0 !== e.fit && !["fill", "contain", "cover"].includes(e.fit)) throw TypeError('options.fit, when provided, must be one of "fill", "contain", or "cover".');
      if (void 0 !== e.width && void 0 !== e.height && void 0 === e.fit) throw TypeError("When both options.width and options.height are provided, options.fit must also be provided.");
      if (void 0 !== e.rotate && ![0, 90, 180, 270].includes(e.rotate)) throw TypeError("options.rotate, when provided, must be 0, 90, 180 or 270.");
      if (void 0 !== e.crop && T(e.crop, "options."), void 0 !== e.alpha && !["keep", "discard"].includes(e.alpha)) throw TypeError("options.alpha, when provided, must be 'keep' or 'discard'.");
      let a = (0, i.normalizeRotation)(this.rotation + (e.rotate ?? 0)),
        [s, n] = a % 180 == 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth],
        o = e.crop;
      o && (o = A(o, s, n));
      let l = o ? o.width : s,
        c = o ? o.height : n,
        d = l / c;
      void 0 !== e.width && void 0 === e.height ? r = (t = e.width) / d : void 0 === e.width && void 0 !== e.height ? t = (r = e.height) * d : void 0 !== e.width && void 0 !== e.height ? (t = e.width, r = e.height) : (t = l, r = c);
      let u = {
        width: t = (0, i.roundToMultiple)(t, e.roundDimensionsTo ?? 1),
        height: r = (0, i.roundToMultiple)(r, e.roundDimensionsTo ?? 1),
        fit: e.fit ?? "fill",
        rotation: a,
        crop: o ?? {
          left: 0,
          top: 0,
          width: s,
          height: n
        },
        alpha: e.alpha ?? "keep"
      };
      for (let e of m) {
        let t = e(this, u);
        if (t instanceof Promise && (t = await t), null !== t) return t;
      }
      let {
        canvas: h,
        context: p,
        isNew: g
      } = b(u.width, u.height);
      return this._drawWithFitAndMipmapping(h, p, {
        fit: u.fit,
        rotation: u.rotation,
        crop: u.crop,
        targetIsFresh: g,
        fillBlack: "discard" === u.alpha
      }), new f(h, {
        timestamp: this.timestamp,
        duration: this.duration,
        rotation: 0
      });
    }
    setRotation(e) {
      if (![0, 90, 180, 270].includes(e)) throw TypeError("newRotation must be 0, 90, 180, or 270.");
      this.rotation = e;
    }
    setTimestamp(e) {
      if (!Number.isFinite(e)) throw TypeError("newTimestamp must be a number.");
      this.timestamp = e;
    }
    setDuration(e) {
      if (!Number.isFinite(e) || e < 0) throw TypeError("newDuration must be a non-negative number.");
      this.duration = e;
    }
    setEncodeOptions(e) {
      if (!e || "object" != typeof e) throw TypeError("newEncodeOptions must be an object.");
      this.encodeOptions = e;
    }
    [Symbol.dispose]() {
      this.close();
    }
  }
  let m = [],
    p = [],
    g = 0,
    b = (e, t) => {
      let r;
      for (let r of p) if (r.canvas.width === e && r.canvas.height === t) return r.age = g++, {
        canvas: r.canvas,
        context: r.context,
        isNew: !1
      };
      if ("u" > typeof OffscreenCanvas) r = new OffscreenCanvas(e, t);else {
        if ("u" < typeof window || "u" < typeof document) throw Error("Cannot transform VideoSamples in this environment. Either run in an environment with OffscreenCanvas or HTMLCanvasElement, or supply a custom VideoSample transformer using registerVideoSampleTransformer().");
        (r = document.createElement("canvas")).width = e, r.height = t;
      }
      let a = r.getContext("2d", {
        alpha: !0,
        willReadFrequently: !1
      });
      if (!a) throw Error("The '2d' canvas context is required to transform VideoSamples. Register a custom transformer using registerVideoSampleTransformer to work around this limitation.");
      return p.length >= 3 && p.splice((0, i.arrayArgmin)(p, e => e.age), 1), p.push({
        canvas: r,
        context: a,
        age: g++
      }), {
        canvas: r,
        context: a,
        isNew: !0
      };
    };
  class k {
    constructor(e) {
      if (void 0 !== e) {
        if (!e || "object" != typeof e) throw TypeError("init.colorSpace, when provided, must be an object.");
        const t = Object.keys(i.COLOR_PRIMARIES_MAP);
        if (null != e.primaries && !t.includes(e.primaries)) throw TypeError(`init.colorSpace.primaries, when provided, must be one of ${t.join(", ")}.`);
        const r = Object.keys(i.TRANSFER_CHARACTERISTICS_MAP);
        if (null != e.transfer && !r.includes(e.transfer)) throw TypeError(`init.colorSpace.transfer, when provided, must be one of ${r.join(", ")}.`);
        const a = Object.keys(i.MATRIX_COEFFICIENTS_MAP);
        if (null != e.matrix && !a.includes(e.matrix)) throw TypeError(`init.colorSpace.matrix, when provided, must be one of ${a.join(", ")}.`);
        if (null != e.fullRange && "boolean" != typeof e.fullRange) throw TypeError("init.colorSpace.fullRange, when provided, must be a boolean.");
      }
      this.primaries = e?.primaries ?? null, this.transfer = e?.transfer ?? null, this.matrix = e?.matrix ?? null, this.fullRange = e?.fullRange ?? null;
    }
    toJSON() {
      return {
        primaries: this.primaries,
        transfer: this.transfer,
        matrix: this.matrix,
        fullRange: this.fullRange
      };
    }
  }
  let y = e => "u" > typeof VideoFrame && e instanceof VideoFrame,
    A = (e, t, r) => {
      let a = Math.min(e.left, t),
        s = Math.min(e.top, r),
        n = Math.min(e.width, t - a),
        o = Math.min(e.height, r - s);
      return (0, i.assert)(n >= 0), (0, i.assert)(o >= 0), {
        left: a,
        top: s,
        width: n,
        height: o
      };
    },
    T = (e, t) => {
      if (!e || "object" != typeof e) throw TypeError(t + "crop, when provided, must be an object.");
      if (!Number.isInteger(e.left) || e.left < 0) throw TypeError(t + "crop.left must be a non-negative integer.");
      if (!Number.isInteger(e.top) || e.top < 0) throw TypeError(t + "crop.top must be a non-negative integer.");
      if (!Number.isInteger(e.width) || e.width < 0) throw TypeError(t + "crop.width must be a non-negative integer.");
      if (!Number.isInteger(e.height) || e.height < 0) throw TypeError(t + "crop.height must be a non-negative integer.");
    },
    S = e => {
      if (!e || "object" != typeof e) throw TypeError("options must be an object.");
      if (void 0 !== e.colorSpace && !["display-p3", "srgb"].includes(e.colorSpace)) throw TypeError("options.colorSpace, when provided, must be 'display-p3' or 'srgb'.");
      if (void 0 !== e.format && "string" != typeof e.format) throw TypeError("options.format, when provided, must be a string.");
      if (void 0 !== e.layout) {
        if (!Array.isArray(e.layout)) throw TypeError("options.layout, when provided, must be an array.");
        for (let t of e.layout) {
          if (!t || "object" != typeof t) throw TypeError("Each entry in options.layout must be an object.");
          if (!Number.isInteger(t.offset) || t.offset < 0) throw TypeError("plane.offset must be a non-negative integer.");
          if (!Number.isInteger(t.stride) || t.stride < 0) throw TypeError("plane.stride must be a non-negative integer.");
        }
      }
      if (void 0 !== e.rect) {
        if (!e.rect || "object" != typeof e.rect) throw TypeError("options.rect, when provided, must be an object.");
        if (void 0 !== e.rect.x && (!Number.isInteger(e.rect.x) || e.rect.x < 0)) throw TypeError("options.rect.x, when provided, must be a non-negative integer.");
        if (void 0 !== e.rect.y && (!Number.isInteger(e.rect.y) || e.rect.y < 0)) throw TypeError("options.rect.y, when provided, must be a non-negative integer.");
        if (void 0 !== e.rect.width && (!Number.isInteger(e.rect.width) || e.rect.width < 0)) throw TypeError("options.rect.width, when provided, must be a non-negative integer.");
        if (void 0 !== e.rect.height && (!Number.isInteger(e.rect.height) || e.rect.height < 0)) throw TypeError("options.rect.height, when provided, must be a non-negative integer.");
      }
    },
    w = (e, t, r) => {
      let i = I(e),
        a = [],
        s = 0;
      for (let e of i) {
        let i = Math.ceil(t / e.widthDivisor),
          n = Math.ceil(r / e.heightDivisor),
          o = i * e.sampleBytes,
          l = o * n;
        a.push({
          offset: s,
          stride: o
        }), s += l;
      }
      return a;
    },
    I = e => {
      let t = (e, t, r, i, a) => {
        let s = [{
          sampleBytes: e,
          widthDivisor: 1,
          heightDivisor: 1
        }, {
          sampleBytes: t,
          widthDivisor: r,
          heightDivisor: i
        }, {
          sampleBytes: t,
          widthDivisor: r,
          heightDivisor: i
        }];
        return a && s.push({
          sampleBytes: e,
          widthDivisor: 1,
          heightDivisor: 1
        }), s;
      };
      switch (e) {
        case "I420":
          return t(1, 1, 2, 2, !1);
        case "I420P10":
        case "I420P12":
          return t(2, 2, 2, 2, !1);
        case "I420A":
          return t(1, 1, 2, 2, !0);
        case "I420AP10":
        case "I420AP12":
          return t(2, 2, 2, 2, !0);
        case "I422":
          return t(1, 1, 2, 1, !1);
        case "I422P10":
        case "I422P12":
          return t(2, 2, 2, 1, !1);
        case "I422A":
          return t(1, 1, 2, 1, !0);
        case "I422AP10":
        case "I422AP12":
          return t(2, 2, 2, 1, !0);
        case "I444":
          return t(1, 1, 1, 1, !1);
        case "I444P10":
        case "I444P12":
          return t(2, 2, 1, 1, !1);
        case "I444A":
          return t(1, 1, 1, 1, !0);
        case "I444AP10":
        case "I444AP12":
          return t(2, 2, 1, 1, !0);
        case "NV12":
          return [{
            sampleBytes: 1,
            widthDivisor: 1,
            heightDivisor: 1
          }, {
            sampleBytes: 2,
            widthDivisor: 2,
            heightDivisor: 2
          }];
        case "RGBA":
        case "RGBX":
        case "BGRA":
        case "BGRX":
          return [{
            sampleBytes: 4,
            widthDivisor: 1,
            heightDivisor: 1
          }];
        default:
          (0, i.assertNever)(e), (0, i.assert)(!1);
      }
    },
    E = (e, t) => {
      let r,
        i = P({
          left: 0,
          top: 0,
          width: e.codedWidth,
          height: e.codedHeight
        }, t.rect, e.codedWidth, e.codedHeight, e.format),
        a = t.layout;
      if (t.format && t.format !== e.format) {
        if (["RGBA", "RGBX", "BGRA", "BGRX"].includes(t.format)) r = t.format;else throw Error("NotSupportedError: Invalid destination format.");
      } else r = e.format;
      return C(i, r, a);
    },
    P = (e, t, r, i, a) => {
      let s = {
        ...e
      };
      if (void 0 !== t) {
        if (0 === t.width || 0 === t.height) throw TypeError("visibleRect dimensions cannot be zero.");
        if ((t.x || 0) + (t.width || 0) > r) throw TypeError("visibleRect exceeds codedWidth.");
        if ((t.y || 0) + (t.height || 0) > i) throw TypeError("visibleRect exceeds codedHeight.");
        s.x = t.x || 0, s.y = t.y || 0, s.width = t.width || 0, s.height = t.height || 0;
      }
      if (!v(a, s)) throw TypeError("visibleRect alignment is invalid for the format.");
      return s;
    },
    v = (e, t) => {
      if (null === e) return !0;
      let r = I(e);
      for (let e = 0; e < r.length; e++) {
        let i = r[e],
          a = i.widthDivisor,
          s = i.heightDivisor;
        if ((t.x || 0) % a != 0 || (t.y || 0) % s != 0) return !1;
      }
      return !0;
    },
    C = (e, t, r) => {
      let i = I(t),
        a = i.length;
      if (void 0 !== r && r.length !== a) throw TypeError(`Layout must have ${a} planes.`);
      let s = 0,
        n = [],
        o = [];
      for (let t = 0; t < a; t++) {
        let a = i[t],
          l = a.sampleBytes,
          c = a.widthDivisor,
          d = a.heightDivisor,
          u = {
            destinationOffset: 0,
            destinationStride: 0,
            sourceTop: 0,
            sourceHeight: 0,
            sourceLeftBytes: 0,
            sourceWidthBytes: 0
          };
        if (u.sourceTop = Math.ceil(Math.trunc(e.y || 0) / d), u.sourceHeight = Math.ceil(Math.trunc(e.height || 0) / d), u.sourceLeftBytes = Math.floor(Math.trunc(e.x || 0) / c) * l, u.sourceWidthBytes = Math.floor(Math.trunc(e.width || 0) / c) * l, void 0 !== r) {
          let e = r[t];
          if (e.stride < u.sourceWidthBytes) throw TypeError(`Stride for plane ${t} is too small.`);
          u.destinationOffset = e.offset, u.destinationStride = e.stride;
        } else u.destinationOffset = s, u.destinationStride = u.sourceWidthBytes;
        let h = u.destinationStride * u.sourceHeight + u.destinationOffset;
        if (h > 0xffffffff) throw TypeError("Allocation size exceeds limit.");
        o.push(h), s = Math.max(s, h);
        for (let e = 0; e < t; e++) {
          let r = n[e];
          if (!(o[t] <= r.destinationOffset) && !(o[e] <= u.destinationOffset)) throw TypeError("Planes overlap.");
        }
        n.push(u);
      }
      return {
        allocationSize: s,
        computedLayouts: n
      };
    },
    x = new Set(["f32", "f32-planar", "s16", "s16-planar", "s32", "s32-planar", "u8", "u8-planar"]);
  class B {
    constructor() {
      this._referenceCount = 0;
    }
  }
  class _ {
    get microsecondTimestamp() {
      return Math.trunc(i.SECOND_TO_MICROSECOND_FACTOR * this.timestamp);
    }
    get microsecondDuration() {
      return Math.trunc(i.SECOND_TO_MICROSECOND_FACTOR * this.duration);
    }
    constructor(e) {
      if (this._closed = !1, U(e)) {
        if (null === e.format) throw TypeError("AudioData with null format is not supported.");
        this._data = e, this.format = e.format, this.sampleRate = e.sampleRate, this.numberOfFrames = e.numberOfFrames, this.numberOfChannels = e.numberOfChannels, this.timestamp = e.timestamp / 1e6, this.duration = e.numberOfFrames / e.sampleRate;
      } else if (e instanceof B) {
        if (this._data = e, e._referenceCount++, this.format = e.getFormat(), !x.has(this.format)) throw TypeError("getFormat() must return an AudioSampleFormat.");
        if (this.sampleRate = e.getSampleRate(), !Number.isInteger(this.sampleRate) || this.sampleRate <= 0) throw TypeError("getSampleRate() must return a positive integer.");
        if (this.numberOfFrames = e.getNumberOfFrames(), !Number.isInteger(this.numberOfFrames) || this.numberOfFrames < 0) throw TypeError("getNumberOfFrames() must return a non-negative integer.");
        if (this.numberOfChannels = e.getNumberOfChannels(), !Number.isInteger(this.numberOfChannels) || this.numberOfChannels <= 0) throw TypeError("getNumberOfChannels() must return a positive integer.");
        if (this.timestamp = e.getTimestamp(), !Number.isFinite(this.timestamp)) throw TypeError("getTimestamp() must return a finite number.");
        this.duration = this.numberOfFrames / this.sampleRate;
      } else {
        let t;
        if (!e || "object" != typeof e) throw TypeError("Invalid AudioDataInit: must be an object.");
        if (!x.has(e.format)) throw TypeError("Invalid AudioDataInit: invalid format.");
        if (!Number.isFinite(e.sampleRate) || e.sampleRate <= 0) throw TypeError("Invalid AudioDataInit: sampleRate must be > 0.");
        if (!Number.isInteger(e.numberOfChannels) || 0 === e.numberOfChannels) throw TypeError("Invalid AudioDataInit: numberOfChannels must be an integer > 0.");
        if (!Number.isFinite(e?.timestamp)) throw TypeError("init.timestamp must be a number.");
        const r = e.data.byteLength / (R(e.format) * e.numberOfChannels);
        if (!Number.isInteger(r)) throw TypeError("Invalid AudioDataInit: data size is not a multiple of frame size.");
        if (this.format = e.format, this.sampleRate = e.sampleRate, this.numberOfFrames = r, this.numberOfChannels = e.numberOfChannels, this.timestamp = e.timestamp, this.duration = r / e.sampleRate, e.data instanceof ArrayBuffer) t = new Uint8Array(e.data);else if (ArrayBuffer.isView(e.data)) t = new Uint8Array(e.data.buffer, e.data.byteOffset, e.data.byteLength);else throw TypeError("Invalid AudioDataInit: data is not a BufferSource.");
        const i = this.numberOfFrames * this.numberOfChannels * R(this.format);
        if (t.byteLength < i) throw TypeError("Invalid AudioDataInit: insufficient data size.");
        this._data = t;
      }
      c?.register(this, {
        type: "audio",
        data: this._data
      }, this);
    }
    allocationSize(e) {
      if (!e || "object" != typeof e) throw TypeError("options must be an object.");
      if (!Number.isInteger(e.planeIndex) || e.planeIndex < 0) throw TypeError("planeIndex must be a non-negative integer.");
      if (void 0 !== e.format && !x.has(e.format)) throw TypeError("Invalid format.");
      if (void 0 !== e.frameOffset && (!Number.isInteger(e.frameOffset) || e.frameOffset < 0)) throw TypeError("frameOffset must be a non-negative integer.");
      if (void 0 !== e.frameCount && (!Number.isInteger(e.frameCount) || e.frameCount < 0)) throw TypeError("frameCount must be a non-negative integer.");
      if (this._closed) throw Error("AudioSample is closed.");
      let t = e.format ?? this.format,
        r = e.frameOffset ?? 0;
      if (r >= this.numberOfFrames) throw RangeError("frameOffset out of range");
      let i = void 0 !== e.frameCount ? e.frameCount : this.numberOfFrames - r;
      if (i > this.numberOfFrames - r) throw RangeError("frameCount out of range");
      let a = R(t),
        s = D(t);
      if (s && e.planeIndex >= this.numberOfChannels || !s && 0 !== e.planeIndex) throw RangeError("planeIndex out of range");
      return (s ? i : i * this.numberOfChannels) * a;
    }
    copyTo(e, t) {
      if (!(0, i.isAllowSharedBufferSource)(e)) throw TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");
      if (!t || "object" != typeof t) throw TypeError("options must be an object.");
      if (!Number.isInteger(t.planeIndex) || t.planeIndex < 0) throw TypeError("planeIndex must be a non-negative integer.");
      if (void 0 !== t.format && !x.has(t.format)) throw TypeError("Invalid format.");
      if (void 0 !== t.frameOffset && (!Number.isInteger(t.frameOffset) || t.frameOffset < 0)) throw TypeError("frameOffset must be a non-negative integer.");
      if (void 0 !== t.frameCount && (!Number.isInteger(t.frameCount) || t.frameCount < 0)) throw TypeError("frameCount must be a non-negative integer.");
      if (this._closed) throw Error("AudioSample is closed.");
      let {
          format: r,
          frameCount: a,
          frameOffset: s
        } = t,
        {
          planeIndex: n
        } = t,
        o = this.format,
        l = r ?? this.format;
      if (!l) throw Error("Destination format not determined");
      let c = this.numberOfFrames,
        d = this.numberOfChannels,
        u = s ?? 0;
      if (u >= c) throw RangeError("frameOffset out of range");
      let h = void 0 !== a ? a : c - u;
      if (h > c - u) throw RangeError("frameCount out of range");
      let f = R(l),
        m = D(l);
      if (m && n >= d || !m && 0 !== n) throw RangeError("planeIndex out of range");
      let p = m ? h : h * d;
      if (e.byteLength < p * f) throw RangeError("Destination buffer is too small");
      let g = (0, i.toDataView)(e),
        b = F(l);
      if (U(this._data)) (0, i.isWebKit)() && d > 2 && l !== o ? O(this._data, g, o, l, d, n, u, h) : this._data.copyTo(e, {
        planeIndex: n,
        frameOffset: u,
        frameCount: h,
        format: l
      });else {
        let e,
          t = M(o),
          r = R(o),
          a = D(o);
        if (this._data instanceof B) {
          let t = e => {
            let t = this._data.getDataPlane(e);
            if (!(t instanceof Uint8Array)) throw TypeError("getDataPlane() must return a Uint8Array.");
            let i = c * r * (a ? 1 : d);
            if (t.byteLength !== i) throw TypeError(`Data plane ${e} has invalid size. Expected exactly ${i} bytes, got ${t.byteLength} bytes.`);
            return t;
          };
          if (a) {
            if (m) e = t(n), n = 0;else {
              e = new Uint8Array(c * r * d);
              for (let i = 0; i < d; i++) {
                let a = t(i);
                e.set(a, i * c * r);
              }
            }
          } else e = t(0);
        } else e = this._data;
        let s = (0, i.toDataView)(e);
        for (let e = 0; e < h; e++) if (m) b(g, e * f, t(s, a ? (n * c + (e + u)) * r : ((e + u) * d + n) * r));else for (let i = 0; i < d; i++) b(g, (e * d + i) * f, t(s, a ? (i * c + (e + u)) * r : ((e + u) * d + i) * r));
      }
    }
    clone() {
      if (this._closed) throw Error("AudioSample is closed.");
      if (this._data instanceof B) {
        let e = new _(this._data);
        return e.setTimestamp(this.timestamp), e;
      }
      if (!U(this._data)) return new _({
        format: this.format,
        sampleRate: this.sampleRate,
        numberOfFrames: this.numberOfFrames,
        numberOfChannels: this.numberOfChannels,
        timestamp: this.timestamp,
        data: this._data
      });
      {
        let e = new _(this._data.clone());
        return e.setTimestamp(this.timestamp), e;
      }
    }
    trim(e, t = this.numberOfFrames) {
      let r;
      if (!Number.isInteger(e) || e < 0) throw TypeError("startSample must be a non-negative integer.");
      if (!Number.isInteger(t) || t < 0) throw TypeError("endSample must be a non-negative integer.");
      if (e > this.numberOfFrames) throw RangeError("startSample out of range.");
      if (t > this.numberOfFrames) throw RangeError("endSample out of range.");
      if (t < e) throw RangeError("endSample must not be less than startSample.");
      if (this._closed) throw Error("AudioSample is closed.");
      let i = t - e,
        a = R(this.format);
      if (D(this.format)) {
        let t = i * a;
        if (r = new Uint8Array(t * this.numberOfChannels), i > 0) for (let a = 0; a < this.numberOfChannels; a++) this.copyTo(r.subarray(a * t, (a + 1) * t), {
          planeIndex: a,
          format: this.format,
          frameOffset: e,
          frameCount: i
        });
      } else r = new Uint8Array(i * this.numberOfChannels * a), i > 0 && this.copyTo(r, {
        planeIndex: 0,
        format: this.format,
        frameOffset: e,
        frameCount: i
      });
      return new _({
        data: r,
        format: this.format,
        sampleRate: this.sampleRate,
        numberOfChannels: this.numberOfChannels,
        timestamp: this.timestamp + e / this.sampleRate
      });
    }
    close() {
      this._closed || (c?.unregister(this), this._data instanceof B ? (this._data._referenceCount--, 0 === this._data._referenceCount && this._data.close()) : U(this._data) ? this._data.close() : this._data = new Uint8Array(0), this._closed = !0);
    }
    toAudioData() {
      if (this._closed) throw Error("AudioSample is closed.");
      return this._data instanceof B ? this._createAudioDataFromData() : U(this._data) ? this._data.timestamp === this.microsecondTimestamp ? this._data.clone() : this._createAudioDataFromData() : new AudioData({
        format: this.format,
        sampleRate: this.sampleRate,
        numberOfFrames: this.numberOfFrames,
        numberOfChannels: this.numberOfChannels,
        timestamp: this.microsecondTimestamp,
        data: this._data.buffer instanceof ArrayBuffer ? this._data.buffer : this._data.slice()
      });
    }
    _createAudioDataFromData() {
      if (D(this.format)) {
        let e = this.allocationSize({
            planeIndex: 0,
            format: this.format
          }),
          t = new ArrayBuffer(e * this.numberOfChannels);
        for (let r = 0; r < this.numberOfChannels; r++) this.copyTo(new Uint8Array(t, r * e, e), {
          planeIndex: r,
          format: this.format
        });
        return new AudioData({
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfFrames: this.numberOfFrames,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.microsecondTimestamp,
          data: t
        });
      }
      {
        let e = new ArrayBuffer(this.allocationSize({
          planeIndex: 0,
          format: this.format
        }));
        return this.copyTo(e, {
          planeIndex: 0,
          format: this.format
        }), new AudioData({
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfFrames: this.numberOfFrames,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.microsecondTimestamp,
          data: e
        });
      }
    }
    toAudioBuffer() {
      if (this._closed) throw Error("AudioSample is closed.");
      let e = new AudioBuffer({
          numberOfChannels: this.numberOfChannels,
          length: this.numberOfFrames,
          sampleRate: this.sampleRate
        }),
        t = new Float32Array(this.allocationSize({
          planeIndex: 0,
          format: "f32-planar"
        }) / 4);
      for (let r = 0; r < this.numberOfChannels; r++) this.copyTo(t, {
        planeIndex: r,
        format: "f32-planar"
      }), e.copyToChannel(t, r);
      return e;
    }
    setTimestamp(e) {
      if (!Number.isFinite(e)) throw TypeError("newTimestamp must be a number.");
      this.timestamp = e;
    }
    [Symbol.dispose]() {
      this.close();
    }
    static *_fromAudioBuffer(e, t) {
      if (!(e instanceof AudioBuffer)) throw TypeError("audioBuffer must be an AudioBuffer.");
      let r = e.numberOfChannels,
        i = e.sampleRate,
        a = e.length,
        s = Math.floor(24e4 / r),
        n = 0,
        o = a;
      for (; o > 0;) {
        let a = Math.min(s, o),
          l = new Float32Array(r * a);
        for (let t = 0; t < r; t++) e.copyFromChannel(l.subarray(t * a, (t + 1) * a), t, n);
        yield new _({
          format: "f32-planar",
          sampleRate: i,
          numberOfFrames: a,
          numberOfChannels: r,
          timestamp: t + n / i,
          data: l
        }), n += a, o -= a;
      }
    }
    static fromAudioBuffer(e, t) {
      if (!(e instanceof AudioBuffer)) throw TypeError("audioBuffer must be an AudioBuffer.");
      let r = e.numberOfChannels,
        i = e.sampleRate,
        a = e.length,
        s = Math.floor(24e4 / r),
        n = 0,
        o = a,
        l = [];
      for (; o > 0;) {
        let a = Math.min(s, o),
          c = new Float32Array(r * a);
        for (let t = 0; t < r; t++) e.copyFromChannel(c.subarray(t * a, (t + 1) * a), t, n);
        let d = new _({
          format: "f32-planar",
          sampleRate: i,
          numberOfFrames: a,
          numberOfChannels: r,
          timestamp: t + n / i,
          data: c
        });
        l.push(d), n += a, o -= a;
      }
      return l;
    }
  }
  let R = e => {
      switch (e) {
        case "u8":
        case "u8-planar":
          return 1;
        case "s16":
        case "s16-planar":
          return 2;
        case "s32":
        case "s32-planar":
        case "f32":
        case "f32-planar":
          return 4;
        default:
          throw Error("Unknown AudioSampleFormat");
      }
    },
    D = e => {
      switch (e) {
        case "u8-planar":
        case "s16-planar":
        case "s32-planar":
        case "f32-planar":
          return !0;
        default:
          return !1;
      }
    },
    M = e => {
      switch (e) {
        case "u8":
        case "u8-planar":
          return (e, t) => (e.getUint8(t) - 128) / 128;
        case "s16":
        case "s16-planar":
          return (e, t) => e.getInt16(t, !0) / 32768;
        case "s32":
        case "s32-planar":
          return (e, t) => e.getInt32(t, !0) / 0x80000000;
        case "f32":
        case "f32-planar":
          return (e, t) => e.getFloat32(t, !0);
      }
    },
    F = e => {
      switch (e) {
        case "u8":
        case "u8-planar":
          return (e, t, r) => e.setUint8(t, (0, i.clamp)((r + 1) * 127.5, 0, 255));
        case "s16":
        case "s16-planar":
          return (e, t, r) => e.setInt16(t, (0, i.clamp)(Math.round(32767 * r), -32768, 32767), !0);
        case "s32":
        case "s32-planar":
          return (e, t, r) => e.setInt32(t, (0, i.clamp)(Math.round(0x7fffffff * r), -0x80000000, 0x7fffffff), !0);
        case "f32":
        case "f32-planar":
          return (e, t, r) => e.setFloat32(t, r, !0);
      }
    },
    U = e => "u" > typeof AudioData && e instanceof AudioData,
    O = (e, t, r, a, s, n, o, l) => {
      let c = M(r),
        d = F(a),
        u = R(r),
        h = R(a),
        f = D(r);
      if (D(a)) {
        if (f) {
          let a = new ArrayBuffer(l * u),
            s = (0, i.toDataView)(a);
          e.copyTo(a, {
            planeIndex: n,
            frameOffset: o,
            frameCount: l,
            format: r
          });
          for (let e = 0; e < l; e++) {
            let r = e * u;
            d(t, e * h, c(s, r));
          }
        } else {
          let a = new ArrayBuffer(l * s * u),
            f = (0, i.toDataView)(a);
          e.copyTo(a, {
            planeIndex: 0,
            frameOffset: o,
            frameCount: l,
            format: r
          });
          for (let e = 0; e < l; e++) {
            let r = (e * s + n) * u;
            d(t, e * h, c(f, r));
          }
        }
      } else if (f) {
        let a = new ArrayBuffer(l * u),
          n = (0, i.toDataView)(a);
        for (let i = 0; i < s; i++) {
          e.copyTo(a, {
            planeIndex: i,
            frameOffset: o,
            frameCount: l,
            format: r
          });
          for (let e = 0; e < l; e++) {
            let r = e * u;
            d(t, (e * s + i) * h, c(n, r));
          }
        }
      } else {
        let a = new ArrayBuffer(l * s * u),
          n = (0, i.toDataView)(a);
        e.copyTo(a, {
          planeIndex: 0,
          frameOffset: o,
          frameCount: l,
          format: r
        });
        for (let e = 0; e < l; e++) for (let r = 0; r < s; r++) {
          let i = e * s + r,
            a = i * u;
          d(t, i * h, c(n, a));
        }
      }
    };
  e.s(["AudioSample", 0, _, "VideoSample", 0, f, "audioSampleToInterleavedFormat", 0, (e, t) => {
    let r = new ArrayBuffer(e.allocationSize({
      format: t,
      planeIndex: 0
    }));
    return e.copyTo(r, {
      format: t,
      planeIndex: 0
    }), new _({
      data: r,
      format: t,
      numberOfChannels: e.numberOfChannels,
      sampleRate: e.sampleRate,
      timestamp: e.timestamp,
      duration: e.duration
    });
  }, "clampCropRectangle", 0, A, "toInterleavedAudioFormat", 0, e => {
    switch (e) {
      case "u8-planar":
        return "u8";
      case "s16-planar":
        return "s16";
      case "s32-planar":
        return "s32";
      case "f32-planar":
        return "f32";
      default:
        return e;
    }
  }, "validateCropRectangle", 0, T], 73815);
  let N = new Map(),
    L = new Map(),
    V = e => {
      if (!e || "object" != typeof e) throw TypeError("Encoding config must be an object.");
      if (!r.VIDEO_CODECS.includes(e.codec)) throw TypeError(`Invalid video codec '${e.codec}'. Must be one of: ${r.VIDEO_CODECS.join(", ")}.`);
      let t = e.bitrate;
      if (void 0 === e.quality && void 0 === t) throw TypeError("config.quality must be provided.");
      if (void 0 !== e.quality && void 0 !== t) throw TypeError("config.quality and config.bitrate cannot both be provided.");
      if (void 0 !== e.quality && !(e.quality instanceof K)) throw TypeError("config.quality, when provided, must be a Quality.");
      if (void 0 !== t && !(t instanceof K) && (!Number.isInteger(t) || t <= 0)) throw TypeError("config.bitrate, when provided, must be a positive integer or a quality.");
      if (void 0 !== e.keyFrameInterval && (!Number.isFinite(e.keyFrameInterval) || e.keyFrameInterval < 0)) throw TypeError("config.keyFrameInterval, when provided, must be a non-negative number.");
      if (void 0 !== e.sizeChangeBehavior && !["deny", "passThrough", "fill", "contain", "cover"].includes(e.sizeChangeBehavior)) throw TypeError("config.sizeChangeBehavior, when provided, must be 'deny', 'passThrough', 'fill', 'contain' or 'cover'.");
      if (void 0 !== e.transform) {
        if ("object" != typeof e.transform || !e.transform) throw TypeError("config.transform, when provided, must be an object.");
        if (void 0 !== e.transform.width && (!Number.isInteger(e.transform.width) || e.transform.width <= 0)) throw TypeError("config.transform.width, when provided, must be a positive integer.");
        if (void 0 !== e.transform.height && (!Number.isInteger(e.transform.height) || e.transform.height <= 0)) throw TypeError("config.transform.height, when provided, must be a positive integer.");
        if (void 0 !== e.transform.fit && !["fill", "contain", "cover"].includes(e.transform.fit)) throw TypeError('config.transform.fit, when provided, must be one of "fill", "contain", or "cover".');
        if (void 0 !== e.transform.width && void 0 !== e.transform.height && void 0 === e.transform.fit && !["fill", "contain", "cover"].includes(e.sizeChangeBehavior)) throw TypeError("When both config.transform.width and config.transform.height are provided, config.transform.fit must also be provided.");
        if (void 0 !== e.transform.fit && ["fill", "contain", "cover"].includes(e.sizeChangeBehavior) && e.transform.fit !== e.sizeChangeBehavior) throw TypeError("config.transform.fit, when provided, cannot differ from config.sizeChangeBehavior when config.sizeChangeBehavior is 'fill', 'contain' or 'cover', as sizeChangeBehavior already determines the fitting algorithm.");
        if (void 0 !== e.transform.rotate && ![0, 90, 180, 270].includes(e.transform.rotate)) throw TypeError("config.transform.rotate, when provided, must be 0, 90, 180 or 270.");
        if (void 0 !== e.transform.crop && T(e.transform.crop, "config.transform."), void 0 !== e.transform.process && "function" != typeof e.transform.process) throw TypeError("config.transform.process, when provided, must be a function.");
        if (void 0 !== e.transform.frameRate && (!Number.isFinite(e.transform.frameRate) || e.transform.frameRate <= 0)) throw TypeError("config.transform.frameRate, when provided, must be a finite positive number.");
        if (void 0 !== e.transform.force && "boolean" != typeof e.transform.force) throw TypeError("config.transform.force, when provided, must be a boolean.");
      }
      if (void 0 !== e.onEncodedPacket && "function" != typeof e.onEncodedPacket) throw TypeError("config.onEncodedPacket, when provided, must be a function.");
      if (void 0 !== e.onEncoderConfig && "function" != typeof e.onEncoderConfig) throw TypeError("config.onEncoderConfig, when provided, must be a function.");
      if (void 0 !== e.onEncodedSample && "function" != typeof e.onEncodedSample) throw TypeError("config.onEncodedSample, when provided, must be a function.");
      z(e.codec, e);
    },
    z = (e, t) => {
      if (!t || "object" != typeof t) throw TypeError("Encoding options must be an object.");
      if (void 0 !== t.alpha && !["discard", "keep"].includes(t.alpha)) throw TypeError("options.alpha, when provided, must be 'discard' or 'keep'.");
      let i = t.bitrateMode;
      if (void 0 !== i && !["constant", "variable"].includes(i)) throw TypeError("bitrateMode, when provided, must be 'constant' or 'variable'.");
      if (void 0 !== t.latencyMode && !["quality", "realtime"].includes(t.latencyMode)) throw TypeError("latencyMode, when provided, must be 'quality' or 'realtime'.");
      if (void 0 !== t.fullCodecString && "string" != typeof t.fullCodecString) throw TypeError("fullCodecString, when provided, must be a string.");
      if (void 0 !== t.fullCodecString && (0, r.inferCodecFromCodecString)(t.fullCodecString) !== e) throw TypeError(`fullCodecString, when provided, must be a string that matches the specified codec (${e}).`);
      if (void 0 !== t.hardwareAcceleration && !["no-preference", "prefer-hardware", "prefer-software"].includes(t.hardwareAcceleration)) throw TypeError("hardwareAcceleration, when provided, must be 'no-preference', 'prefer-hardware' or 'prefer-software'.");
      if (void 0 !== t.scalabilityMode && "string" != typeof t.scalabilityMode) throw TypeError("scalabilityMode, when provided, must be a string.");
      if (void 0 !== t.contentHint && "string" != typeof t.contentHint) throw TypeError("contentHint, when provided, must be a string.");
    },
    q = e => {
      let t = e.bitrateMode,
        a = e.quality._toVideoRateControl(e.codec, e.width, e.height, t),
        s = (t, i, a) => ({
          codec: e.fullCodecString ?? (0, r.buildVideoCodecString)(e.codec, e.width, e.height, a, "keep" === e.alpha),
          width: e.width,
          height: e.height,
          displayWidth: e.squarePixelWidth,
          displayHeight: e.squarePixelHeight,
          bitrate: t,
          bitrateMode: i,
          alpha: e.alpha ?? "discard",
          framerate: e.framerate,
          latencyMode: e.latencyMode,
          hardwareAcceleration: e.hardwareAcceleration,
          scalabilityMode: e.scalabilityMode,
          contentHint: e.contentHint,
          ...(0, r.getVideoEncoderConfigExtension)(e.codec)
        }),
        n = [];
      return null !== a.quantizer && n.push({
        config: s(void 0, "quantizer", a.bitrate),
        quantizer: a.quantizer
      }), "quantizer" !== a.bitrateMode && n.push({
        config: s(a.bitrate, a.bitrateMode, a.bitrate),
        quantizer: null
      }), (0, i.assert)(n.length > 0), n;
    },
    H = e => {
      if (!e || "object" != typeof e) throw TypeError("Encoding config must be an object.");
      if (!r.AUDIO_CODECS.includes(e.codec)) throw TypeError(`Invalid audio codec '${e.codec}'. Must be one of: ${r.AUDIO_CODECS.join(", ")}.`);
      let t = e.bitrate;
      if (void 0 === e.quality && void 0 === t && !(r.PCM_AUDIO_CODECS.includes(e.codec) || "flac" === e.codec)) throw TypeError("config.quality must be provided for compressed audio codecs.");
      if (void 0 !== e.quality && void 0 !== t) throw TypeError("config.quality and config.bitrate cannot both be provided.");
      if (void 0 !== e.quality && !(e.quality instanceof K)) throw TypeError("config.quality, when provided, must be a Quality.");
      if (void 0 !== t && !(t instanceof K) && (!Number.isInteger(t) || t <= 0)) throw TypeError("config.bitrate, when provided, must be a positive integer or a quality.");
      if (void 0 !== e.transform) {
        if ("object" != typeof e.transform || !e.transform) throw TypeError("config.transform, when provided, must be an object.");
        if (void 0 !== e.transform.numberOfChannels && (!Number.isInteger(e.transform.numberOfChannels) || e.transform.numberOfChannels <= 0)) throw TypeError("config.transform.numberOfChannels, when provided, must be a positive integer.");
        if (void 0 !== e.transform.sampleRate && (!Number.isInteger(e.transform.sampleRate) || e.transform.sampleRate <= 0)) throw TypeError("config.transform.sampleRate, when provided, must be a positive integer.");
        if (void 0 !== e.transform.sampleFormat && !["u8", "s16", "s32", "f32"].includes(e.transform.sampleFormat)) throw TypeError("config.transform.sampleFormat, when provided, must be one of: u8, s16, s32, f32.");
        if (void 0 !== e.transform.process && "function" != typeof e.transform.process) throw TypeError("config.transform.process, when provided, must be a function.");
      }
      if (void 0 !== e.onEncodedPacket && "function" != typeof e.onEncodedPacket) throw TypeError("config.onEncodedPacket, when provided, must be a function.");
      if (void 0 !== e.onEncoderConfig && "function" != typeof e.onEncoderConfig) throw TypeError("config.onEncoderConfig, when provided, must be a function.");
      if (void 0 !== e.onEncodedSample && "function" != typeof e.onEncodedSample) throw TypeError("config.onEncodedSample, when provided, must be a function.");
      W(e.codec, e);
    },
    W = (e, t) => {
      if (!t || "object" != typeof t) throw TypeError("Encoding options must be an object.");
      let i = t.bitrateMode;
      if (void 0 !== i && !["constant", "variable"].includes(i)) throw TypeError("bitrateMode, when provided, must be 'constant' or 'variable'.");
      if (void 0 !== t.fullCodecString && "string" != typeof t.fullCodecString) throw TypeError("fullCodecString, when provided, must be a string.");
      if (void 0 !== t.fullCodecString && (0, r.inferCodecFromCodecString)(t.fullCodecString) !== e) throw TypeError(`fullCodecString, when provided, must be a string that matches the specified codec (${e}).`);
    },
    G = e => {
      let t = e.bitrateMode;
      return {
        codec: e.fullCodecString ?? (0, r.buildAudioCodecString)(e.codec, e.numberOfChannels, e.sampleRate),
        numberOfChannels: e.numberOfChannels,
        sampleRate: e.sampleRate,
        bitrate: e.quality?._toAudioBitrate(e.codec),
        bitrateMode: e.quality?._bitrateMode ?? t,
        ...(0, r.getAudioEncoderConfigExtension)(e.codec)
      };
    };
  class K {
    constructor(e) {
      if (("number" == typeof e || "string" == typeof e) && (e = {
        quality: e
      }), !e || "object" != typeof e) throw TypeError("options must be an object.");
      if (void 0 !== e.bitrateMode && !["constant", "variable"].includes(e.bitrateMode)) throw TypeError("options.bitrateMode, when provided, must be 'constant' or 'variable'.");
      if ("quality" in e) {
        if ("string" == typeof e.quality ? !(e.quality in j) : "number" != typeof e.quality || Number.isNaN(e.quality)) throw TypeError("options.quality must be a number, or one of 'very-low', 'low', 'medium', 'high' or 'very-high'.");
        if (void 0 !== e.preferBitrate && "boolean" != typeof e.preferBitrate) throw TypeError("options.preferBitrate, when provided, must be a boolean.");
        if ("bitrate" in e || "quantizer" in e) throw TypeError("options.quality cannot be combined with options.bitrate or options.quantizer.");
        this._quality = "string" == typeof e.quality ? j[e.quality] : e.quality, this._preferBitrate = e.preferBitrate ?? !1, this._bitrate = void 0, this._quantizer = void 0;
      } else {
        if (void 0 !== e.bitrate && (!Number.isInteger(e.bitrate) || e.bitrate <= 0)) throw TypeError("options.bitrate, when provided, must be a positive integer.");
        if (void 0 !== e.quantizer && (!Number.isInteger(e.quantizer) || e.quantizer < 0)) throw TypeError("options.quantizer, when provided, must be a non-negative integer.");
        if (void 0 === e.bitrate && void 0 === e.quantizer) throw TypeError("At least one of options.bitrate or options.quantizer must be set.");
        if ("preferBitrate" in e) throw TypeError("options.preferBitrate can only be combined with options.quality.");
        this._quality = void 0, this._preferBitrate = !1, this._bitrate = e.bitrate, this._quantizer = e.quantizer;
      }
      this._bitrateMode = e.bitrateMode;
    }
    _toVideoRateControl(e, t, r, a) {
      let s,
        n = X[e],
        o = null,
        l = this._bitrateMode ?? a ?? "variable";
      if (void 0 !== this._quantizer) {
        if (n) {
          if (this._quantizer < n.min || this._quantizer > n.max) {
            if (void 0 === this._bitrate) throw Error(`Quantizer ${this._quantizer} is out of range for codec '${e}'; must be between ${n.min} and ${n.max}.`);
          } else o = this._quantizer, void 0 === this._bitrate && (l = "quantizer");
        } else if (void 0 === this._bitrate) throw Error(`Codec '${e}' does not support quantizer-based encoding. Provide a bitrate in the Quality to define a fallback.`);
      } else void 0 === this._bitrate && n && !this._preferBitrate && ((0, i.assert)(void 0 !== this._quality), o = (0, i.clamp)(Math.round((0, i.lerp)(n.worst, n.best, this._quality)), n.min, n.max));
      if (void 0 !== this._bitrate) s = this._bitrate;else {
        let a = this._quality;
        void 0 === a && ((0, i.assert)(null !== o && n), a = (0, i.clamp)((o - n.worst) / (n.best - n.worst), 0, 1)), s = Q(e, t, r, $(a));
      }
      return {
        quantizer: o,
        bitrate: s,
        bitrateMode: l
      };
    }
    _toVideoBitrate(e, t, r) {
      return void 0 !== this._bitrate ? this._bitrate : ((0, i.assert)(void 0 !== this._quality), Q(e, t, r, $(this._quality)));
    }
    _toAudioBitrate(e) {
      if (r.PCM_AUDIO_CODECS.includes(e) || "flac" === e) return;
      if (void 0 !== this._bitrate) return this._bitrate;
      if (void 0 === this._quality) throw Error("This Quality defines neither a quality level nor a bitrate and therefore cannot be used for audio encoding.");
      let t = $(this._quality),
        i = {
          aac: 128e3,
          opus: 64e3,
          mp3: 16e4,
          vorbis: 64e3,
          ac3: 384e3,
          eac3: 192e3
        }[e];
      if (!i) throw Error(`Unhandled codec: ${e}`);
      let a = i * t;
      return "aac" === e ? a = [96e3, 128e3, 16e4, 192e3].reduce((e, t) => Math.abs(t - a) < Math.abs(e - a) ? t : e) : "opus" === e || "vorbis" === e ? a = Math.max(6e3, a) : "mp3" === e && (a = [8e3, 16e3, 24e3, 32e3, 4e4, 48e3, 64e3, 8e4, 96e3, 112e3, 128e3, 16e4, 192e3, 224e3, 256e3, 32e4].reduce((e, t) => Math.abs(t - a) < Math.abs(e - a) ? t : e)), 1e3 * Math.round(a / 1e3);
    }
  }
  let j = {
      "very-low": 0,
      low: .25,
      medium: .5,
      high: .75,
      "very-high": 1
    },
    X = {
      avc: {
        min: 0,
        max: 51,
        worst: 41,
        best: 16
      },
      hevc: {
        min: 0,
        max: 51,
        worst: 41,
        best: 16
      },
      vp9: {
        min: 0,
        max: 63,
        worst: 52,
        best: 20
      },
      av1: {
        min: 0,
        max: 255,
        worst: 208,
        best: 80
      }
    },
    $ = e => .3 * Math.exp(2.5538 * e),
    Q = (e, t, r, i) => 1e3 * Math.ceil(3e6 * Math.pow(t * r / 2073600, .95) * {
      avc: 1,
      hevc: .6,
      vp9: .6,
      av1: .4,
      vp8: 1.2,
      prores: 73.33333333333333
    }[e] * i / 1e3),
    Z = (e, t) => "avc" === e ? {
      avc: {
        quantizer: t
      }
    } : "hevc" === e ? {
      hevc: {
        quantizer: t
      }
    } : "vp9" === e ? {
      vp9: {
        quantizer: t
      }
    } : "av1" === e ? {
      av1: {
        quantizer: t
      }
    } : void (0, i.assert)(!1),
    Y = async (e, t = {}) => {
      let a,
        {
          width: s = 1280,
          height: n = 720,
          quality: o,
          bitrate: l,
          ...c
        } = t;
      if (!r.VIDEO_CODECS.includes(e)) return !1;
      if (!Number.isInteger(s) || s <= 0) throw TypeError("width must be a positive integer.");
      if (!Number.isInteger(n) || n <= 0) throw TypeError("height must be a positive integer.");
      if (void 0 !== o && !(o instanceof K)) throw TypeError("quality, when provided, must be a Quality.");
      if (void 0 !== o && void 0 !== l) throw TypeError("quality and bitrate cannot both be provided.");
      if (void 0 !== l && !(l instanceof K) && (!Number.isInteger(l) || l <= 0)) throw TypeError("bitrate must be a positive integer or a quality.");
      z(e, c);
      let d = ee(o, l) ?? new K({
        bitrate: 1e6
      });
      try {
        a = q({
          codec: e,
          width: s,
          height: n,
          quality: d,
          framerate: void 0,
          ...c,
          alpha: "discard"
        });
      } catch {
        return !1;
      }
      let u = JSON.stringify(a),
        h = N.get(u);
      if (h) return h;
      let f = (async () => {
        for (let {
          config: t
        } of a) if (en.some(r => r.supports(e, t))) return !0;
        if ("u" < typeof VideoEncoder || (s % 2 == 1 || n % 2 == 1) && ("avc" === e || "hevc" === e)) return !1;
        for (let {
          config: t,
          quantizer: r
        } of a) {
          try {
            if (!(await VideoEncoder.isConfigSupported(t)).supported) continue;
          } catch {
            continue;
          }
          if (!(0, i.isFirefox)() || (await new Promise(async i => {
            try {
              let a = new VideoEncoder({
                output: () => {},
                error: () => i(!1)
              });
              a.configure(t);
              let o = new Uint8Array(s * n * 4),
                l = new VideoFrame(o, {
                  format: "RGBA",
                  codedWidth: s,
                  codedHeight: n,
                  timestamp: 0
                });
              a.encode(l, null !== r ? Z(e, r) : void 0), l.close(), await a.flush(), i(!0);
            } catch {
              i(!1);
            }
          }))) return !0;
        }
        return !1;
      })();
      return N.set(u, f), f;
    },
    J = async (e, t = {}) => {
      let {
        numberOfChannels: i = 2,
        sampleRate: a = 48e3,
        quality: s,
        bitrate: n,
        ...o
      } = t;
      if (!r.AUDIO_CODECS.includes(e)) return !1;
      if (!Number.isInteger(i) || i <= 0) throw TypeError("numberOfChannels must be a positive integer.");
      if (!Number.isInteger(a) || a <= 0) throw TypeError("sampleRate must be a positive integer.");
      if (void 0 !== s && !(s instanceof K)) throw TypeError("quality, when provided, must be a Quality.");
      if (void 0 !== s && void 0 !== n) throw TypeError("quality and bitrate cannot both be provided.");
      if (void 0 !== n && !(n instanceof K) && (!Number.isInteger(n) || n <= 0)) throw TypeError("bitrate must be a positive integer.");
      W(e, o);
      let l = G({
          codec: e,
          numberOfChannels: i,
          sampleRate: a,
          quality: ee(s, n) ?? new K({
            bitrate: 128e3
          }),
          ...o
        }),
        c = JSON.stringify(l),
        d = L.get(c);
      if (d) return d;
      let u = (async () => {
        if (eo.some(t => t.supports(e, l)) || r.PCM_AUDIO_CODECS.includes(e)) return !0;
        if ("u" < typeof AudioEncoder) return !1;
        try {
          let e = await AudioEncoder.isConfigSupported(l);
          return !0 === e.supported;
        } catch {
          return !1;
        }
      })();
      return L.set(c, u), u;
    },
    ee = (e, t) => void 0 !== e ? e : void 0 !== t ? t instanceof K ? t : new K({
      bitrate: t
    }) : void 0,
    et = async (e, t) => {
      for (let r of e) if (await J(r, t)) return r;
      return null;
    };
  class er {
    static supports(e, t) {
      return !1;
    }
  }
  class ei {
    static supports(e, t) {
      return !1;
    }
  }
  let ea = [],
    es = [],
    en = [],
    eo = [],
    el = e => {
      if (e.prototype instanceof er) {
        if (en.includes(e)) return void a.Logging._warn("Video encoder already registered.");
        en.push(e), N.clear();
      } else if (e.prototype instanceof ei) {
        if (eo.includes(e)) return void a.Logging._warn("Audio encoder already registered.");
        eo.push(e), L.clear();
      } else throw TypeError("Encoder must be a CustomVideoEncoder or CustomAudioEncoder.");
    };
}
