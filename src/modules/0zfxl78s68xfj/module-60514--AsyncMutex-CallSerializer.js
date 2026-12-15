// Recovered factory; IDs 60514. Original names not inferred.
// Bundle: out/_next/static/chunks/0zfxl78s68xfj.js
e => {
  "use strict";

  let t;
  e.s(["AsyncMutex", () => I, "COLOR_PRIMARIES_MAP", () => g, "COLOR_PRIMARIES_MAP_INVERSE", () => b, "CallSerializer", () => eo, "EventEmitter", () => eV, "HEX_STRING_REGEX", () => E, "MATRIX_COEFFICIENTS_MAP", () => A, "MATRIX_COEFFICIENTS_MAP_INVERSE", () => T, "SECOND_TO_MICROSECOND_FACTOR", () => er, "TRANSFER_CHARACTERISTICS_MAP", () => k, "TRANSFER_CHARACTERISTICS_MAP_INVERSE", () => y, "UNDETERMINED_LANGUAGE", () => j, "arrayArgmax", () => eC, "arrayArgmin", () => ev, "arrayCount", () => eP, "assert", () => i, "assertNever", () => N, "base64ToBytes", () => eA, "binarySearchExact", () => x, "binarySearchLessOrEqual", () => B, "bytesToBase64", () => eT, "bytesToHexString", () => P, "clamp", () => G, "clearIntervalUnthrottled", () => eO, "closedIntervalsOverlap", () => eb, "coalesceIndex", () => eg, "colorSpaceIsComplete", () => S, "computeRationalApproximation", () => en, "findLast", () => M, "findLastIndex", () => F, "floorToDivisor", () => Y, "floorToMultiple", () => Z, "getChromiumVersion", () => ep, "getInt24", () => V, "getUint24", () => L, "hexStringToBytes", () => v, "ilog", () => J, "imageMimeTypeToExtension", () => ey, "insertSorted", () => _, "isAllowSharedBufferSource", () => w, "isChromium", () => ef, "isFirefox", () => eu, "isIso639Dash2LanguageCode", () => et, "isIso88591Compatible", () => m, "isNumber", () => eI, "isRecordStringString", () => ez, "isU32", () => n, "isWebKit", () => ec, "joinPaths", () => eE, "keyValueIterator", () => ek, "last", () => s, "lerp", () => K, "mapAsyncGenerator", () => W, "mergeRequestInit", () => ei, "normalizeHeaders", () => ea, "normalizeRotation", () => a, "polyfillSymbolDispose", () => ew, "promiseWithResolvers", () => R, "readExpGolomb", () => o, "readSignedExpGolomb", () => l, "removeItem", () => D, "retriedFetch", () => es, "reverseBitsU32", () => C, "roundIfAlmostInteger", () => X, "roundToDivisor", () => Q, "roundToMultiple", () => $, "setInt24", () => q, "setInt64", () => H, "setIntervalUnthrottled", () => eU, "setUint24", () => z, "simplifyRational", () => ex, "textDecoder", () => h, "textEncoder", () => f, "toArray", () => eL, "toAsyncIterator", () => U, "toDataView", () => u, "toUint8Array", () => d, "uint8ArraysAreEqual", () => eS, "validateAnyIterable", () => O, "validateRectangle", () => eB, "wait", () => eN, "writeBits", () => c]);
  var r = e.i(11731);
  function i(e) {
    if (!e) throw Error("Assertion failed.");
  }
  let a = e => {
      let t = (e % 360 + 360) % 360;
      if (0 === t || 90 === t || 180 === t || 270 === t) return t;
      throw Error(`Invalid rotation ${e}.`);
    },
    s = e => e && e[e.length - 1],
    n = e => e >= 0 && e < 0x100000000,
    o = e => {
      let t = 0;
      for (; 0 === e.readBits(1) && t < 32;) t++;
      if (t >= 32) throw Error("Invalid exponential-Golomb code.");
      return (1 << t) - 1 + e.readBits(t);
    },
    l = e => {
      let t = o(e);
      return (1 & t) == 0 ? -(t >> 1) : t + 1 >> 1;
    },
    c = (e, t, r, i) => {
      for (let a = t; a < r; a++) {
        let t = Math.floor(a / 8),
          s = e[t],
          n = 7 - (7 & a);
        s &= ~(1 << n), s |= (i & 1 << r - a - 1) >> r - a - 1 << n, e[t] = s;
      }
    },
    d = e => e.constructor === Uint8Array ? e : ArrayBuffer.isView(e) ? new Uint8Array(e.buffer, e.byteOffset, e.byteLength) : new Uint8Array(e),
    u = e => e.constructor === DataView ? e : ArrayBuffer.isView(e) ? new DataView(e.buffer, e.byteOffset, e.byteLength) : new DataView(e),
    h = new TextDecoder(),
    f = new TextEncoder(),
    m = e => {
      for (let t = 0; t < e.length; t++) if (e.charCodeAt(t) > 255) return !1;
      return !0;
    },
    p = e => Object.fromEntries(Object.entries(e).map(([e, t]) => [t, e])),
    g = {
      bt709: 1,
      bt470bg: 5,
      smpte170m: 6,
      bt2020: 9,
      smpte432: 12
    },
    b = p(g),
    k = {
      bt709: 1,
      smpte170m: 6,
      linear: 8,
      "iec61966-2-1": 13,
      pq: 16,
      hlg: 18
    },
    y = p(k),
    A = {
      rgb: 0,
      bt709: 1,
      bt470bg: 5,
      smpte170m: 6,
      "bt2020-ncl": 9
    },
    T = p(A),
    S = e => !!e && !!e.primaries && !!e.transfer && !!e.matrix && void 0 !== e.fullRange,
    w = e => e instanceof ArrayBuffer || "u" > typeof SharedArrayBuffer && e instanceof SharedArrayBuffer || ArrayBuffer.isView(e);
  class I {
    constructor() {
      this.currentPromise = Promise.resolve(), this.pending = 0;
    }
    async acquire() {
      let e,
        t = new Promise(t => {
          let r = !1;
          e = () => {
            r || (t(), this.pending--, r = !0);
          };
        }),
        r = this.currentPromise;
      return this.currentPromise = t, this.pending++, await r, e;
    }
  }
  let E = /^[0-9a-fA-F]+$/,
    P = e => [...e].map(e => e.toString(16).padStart(2, "0")).join(""),
    v = e => {
      i(e.length % 2 == 0);
      let t = new Uint8Array(e.length / 2);
      for (let r = 0; r < e.length; r += 2) t[r / 2] = parseInt(e.slice(r, r + 2), 16);
      return t;
    },
    C = e => (e = (e = (e = (e = (e = e >> 1 & 0x55555555 | (0x55555555 & e) << 1) >> 2 & 0x33333333 | (0x33333333 & e) << 2) >> 4 & 0xf0f0f0f | (0xf0f0f0f & e) << 4) >> 8 & 0xff00ff | (0xff00ff & e) << 8) >> 16 & 65535 | (65535 & e) << 16) >>> 0,
    x = (e, t, r) => {
      let i = 0,
        a = e.length - 1,
        s = -1;
      for (; i <= a;) {
        let n = i + a >> 1,
          o = r(e[n]);
        o === t ? (s = n, a = n - 1) : o < t ? i = n + 1 : a = n - 1;
      }
      return s;
    },
    B = (e, t, r) => {
      let i = 0,
        a = e.length - 1,
        s = -1;
      for (; i <= a;) {
        let n = i + (a - i + 1) / 2 | 0;
        r(e[n]) <= t ? (s = n, i = n + 1) : a = n - 1;
      }
      return s;
    },
    _ = (e, t, r) => {
      let i = B(e, r(t), r);
      e.splice(i + 1, 0, t);
    },
    R = () => {
      let e, t;
      return {
        promise: new Promise((r, i) => {
          e = r, t = i;
        }),
        resolve: e,
        reject: t
      };
    },
    D = (e, t) => {
      let r = e.indexOf(t);
      -1 !== r && e.splice(r, 1);
    },
    M = (e, t) => {
      for (let r = e.length - 1; r >= 0; r--) if (t(e[r])) return e[r];
    },
    F = (e, t) => {
      for (let r = e.length - 1; r >= 0; r--) if (t(e[r])) return r;
      return -1;
    },
    U = async function* (e) {
      Symbol.iterator in e ? yield* e[Symbol.iterator]() : yield* e[Symbol.asyncIterator]();
    },
    O = e => {
      if (!(Symbol.iterator in e) && !(Symbol.asyncIterator in e)) throw TypeError("Argument must be an iterable or async iterable.");
    },
    N = e => {
      throw Error(`Unexpected value: ${e}`);
    },
    L = (e, t, r) => {
      let i = e.getUint8(t),
        a = e.getUint8(t + 1),
        s = e.getUint8(t + 2);
      return r ? i | a << 8 | s << 16 : i << 16 | a << 8 | s;
    },
    V = (e, t, r) => L(e, t, r) << 8 >> 8,
    z = (e, t, r, i) => {
      r >>>= 0, r &= 0xffffff, i ? (e.setUint8(t, 255 & r), e.setUint8(t + 1, r >>> 8 & 255), e.setUint8(t + 2, r >>> 16 & 255)) : (e.setUint8(t, r >>> 16 & 255), e.setUint8(t + 1, r >>> 8 & 255), e.setUint8(t + 2, 255 & r));
    },
    q = (e, t, r, i) => {
      (r = G(r, -8388608, 8388607)) < 0 && (r = r + 0x1000000 & 0xffffff), z(e, t, r, i);
    },
    H = (e, t, r, i) => {
      i ? (e.setUint32(t + 0, r, !0), e.setInt32(t + 4, Math.floor(r / 0x100000000), !0)) : (e.setInt32(t + 0, Math.floor(r / 0x100000000), !0), e.setUint32(t + 4, r, !0));
    },
    W = (e, t) => ({
      async next() {
        let r = await e.next();
        return r.done ? {
          value: void 0,
          done: !0
        } : {
          value: t(r.value),
          done: !1
        };
      },
      return: () => e.return(),
      throw: t => e.throw(t),
      [Symbol.asyncIterator]() {
        return this;
      }
    }),
    G = (e, t, r) => Math.max(t, Math.min(r, e)),
    K = (e, t, r) => e + (t - e) * r,
    j = "und",
    X = e => {
      let t = Math.round(e);
      return Math.abs(e / t - 1) < 10 * Number.EPSILON ? t : e;
    },
    $ = (e, t) => Math.round(e / t) * t,
    Q = (e, t) => Math.round(e * t) / t,
    Z = (e, t) => Math.floor(e / t) * t,
    Y = (e, t) => Math.floor(e * t) / t,
    J = e => {
      let t = 0;
      for (; e;) t++, e >>= 1;
      return t;
    },
    ee = /^[a-z]{3}$/,
    et = e => ee.test(e),
    er = 1e6 * (1 + Number.EPSILON),
    ei = (e, t) => {
      let r = {
        ...e,
        ...t
      };
      if (e.headers || t.headers) {
        let i = e.headers ? ea(e.headers) : {},
          a = t.headers ? ea(t.headers) : {},
          s = {
            ...i
          };
        Object.entries(a).forEach(([e, t]) => {
          let r = Object.keys(s).find(t => t.toLowerCase() === e.toLowerCase());
          r && delete s[r], s[e] = t;
        }), r.headers = s;
      }
      return r;
    },
    ea = e => {
      if (e instanceof Headers) {
        let t = {};
        return e.forEach((e, r) => {
          t[r] = e;
        }), t;
      }
      if (Array.isArray(e)) {
        let t = {};
        return e.forEach(([e, r]) => {
          t[e] = r;
        }), t;
      }
      return e;
    },
    es = async (e, t, i, a, s) => {
      let n = 0;
      for (;;) try {
        return await e(t, i);
      } catch (i) {
        if (s()) throw i;
        let e = a(++n, i, t);
        if (null === e) throw i;
        if (r.Logging._error("Retrying failed fetch. Error:", i), !Number.isFinite(e) || e < 0) throw TypeError("Retry delay must be a non-negative finite number.");
        if (e > 0 && (await eN(1e3 * e)), s()) throw i;
      }
    },
    en = (e, t) => {
      let r = e < 0 ? -1 : 1,
        i = 0,
        a = 1,
        s = 1,
        n = 0,
        o = e = Math.abs(e);
      for (;;) {
        let e = Math.floor(o),
          r = e * s + i,
          l = e * n + a;
        if (l > t || (i = s, a = n, s = r, n = l, !isFinite(o = 1 / (o - e)))) break;
      }
      return {
        num: r * s,
        den: n
      };
    };
  class eo {
    constructor() {
      this.currentPromise = Promise.resolve();
    }
    call(e) {
      return this.currentPromise = this.currentPromise.then(e);
    }
  }
  let el = null,
    ec = () => null !== el ? el : el = !!("u" > typeof navigator && (navigator.vendor?.match(/apple/i) || /AppleWebKit/.test(navigator.userAgent) && !/Chrome/.test(navigator.userAgent) || /\b(iPad|iPhone|iPod)\b/.test(navigator.userAgent))),
    ed = null,
    eu = () => null !== ed ? ed : ed = "u" > typeof navigator && navigator.userAgent?.includes("Firefox"),
    eh = null,
    ef = () => null !== eh ? eh : eh = !!("u" > typeof navigator && (navigator.vendor?.includes("Google Inc") || /Chrome/.test(navigator.userAgent))),
    em = null,
    ep = () => {
      if (null !== em) return em;
      if ("u" < typeof navigator) return null;
      let e = /\bChrome\/(\d+)/.exec(navigator.userAgent);
      return e ? em = Number(e[1]) : null;
    },
    eg = (e, t) => -1 !== e ? e : t,
    eb = (e, t, r, i) => e <= i && r <= t,
    ek = function* (e) {
      for (let t in e) {
        let r = e[t];
        void 0 !== r && (yield {
          key: t,
          value: r
        });
      }
    },
    ey = e => {
      switch (e.toLowerCase()) {
        case "image/jpeg":
        case "image/jpg":
          return ".jpg";
        case "image/png":
          return ".png";
        case "image/gif":
          return ".gif";
        case "image/webp":
          return ".webp";
        case "image/bmp":
          return ".bmp";
        case "image/svg+xml":
          return ".svg";
        case "image/tiff":
          return ".tiff";
        case "image/avif":
          return ".avif";
        case "image/x-icon":
        case "image/vnd.microsoft.icon":
          return ".ico";
        default:
          return null;
      }
    },
    eA = e => {
      let t = atob(e),
        r = new Uint8Array(t.length);
      for (let e = 0; e < t.length; e++) r[e] = t.charCodeAt(e);
      return r;
    },
    eT = e => {
      let t = "";
      for (let r = 0; r < e.length; r++) t += String.fromCharCode(e[r]);
      return btoa(t);
    },
    eS = (e, t) => {
      if (e.length !== t.length) return !1;
      for (let r = 0; r < e.length; r++) if (e[r] !== t[r]) return !1;
      return !0;
    },
    ew = () => {
      Symbol.dispose ??= Symbol("Symbol.dispose");
    },
    eI = e => "number" == typeof e && !Number.isNaN(e),
    eE = (e, t) => {
      let r;
      if (t.includes("://")) return t;
      if (e.includes("://")) {
        let t = e.indexOf("?");
        -1 !== t && (e = e.slice(0, t));
      }
      if (t.startsWith("/")) {
        let i = e.indexOf("://");
        if (-1 === i) r = t;else {
          let a = e.indexOf("/", i + 3);
          r = -1 === a ? e + t : e.slice(0, a) + t;
        }
      } else {
        let i = e.lastIndexOf("/");
        r = -1 === i ? t : e.slice(0, i + 1) + t;
      }
      let i = "",
        a = r.indexOf("://");
      if (-1 !== a) {
        let e = r.indexOf("/", a + 3);
        -1 !== e && (i = r.slice(0, e), r = r.slice(e));
      }
      let s = r.split("/"),
        n = [];
      for (let e of s) ".." === e ? n.pop() : "." !== e && n.push(e);
      return i + n.join("/");
    },
    eP = (e, t) => {
      let r = 0;
      for (let i = 0; i < e.length; i++) t(e[i]) && r++;
      return r;
    },
    ev = (e, t) => {
      let r = -1,
        i = 1 / 0;
      for (let a = 0; a < e.length; a++) {
        let s = t(e[a]);
        s < i && (i = s, r = a);
      }
      return r;
    },
    eC = (e, t) => {
      let r = -1,
        i = -1 / 0;
      for (let a = 0; a < e.length; a++) {
        let s = t(e[a]);
        s > i && (i = s, r = a);
      }
      return r;
    },
    ex = e => {
      i(Number.isInteger(e.num)), i(Number.isInteger(e.den)), i(0 !== e.den);
      let t = Math.abs(e.num),
        r = Math.abs(e.den);
      for (; 0 !== r;) {
        let e = t % r;
        t = r, r = e;
      }
      let a = t || 1;
      return {
        num: e.num / a,
        den: e.den / a
      };
    },
    eB = (e, t) => {
      if ("object" != typeof e || !e) throw TypeError(`${t} must be an object.`);
      if (!Number.isInteger(e.left) || e.left < 0) throw TypeError(`${t}.left must be a non-negative integer.`);
      if (!Number.isInteger(e.top) || e.top < 0) throw TypeError(`${t}.top must be a non-negative integer.`);
      if (!Number.isInteger(e.width) || e.width < 0) throw TypeError(`${t}.width must be a non-negative integer.`);
      if (!Number.isInteger(e.height) || e.height < 0) throw TypeError(`${t}.height must be a non-negative integer.`);
    },
    e_ = 1,
    eR = new Map(),
    eD = new Map(),
    eM = () => {
      let e = new Map(),
        t = new Map();
      self.onmessage = r => {
        let i = r.data;
        switch (i.type) {
          case "set-timeout":
            {
              let t = setTimeout(() => {
                e.delete(i.timerId), self.postMessage({
                  type: "fire",
                  timerId: i.timerId
                });
              }, i.delay);
              e.set(i.timerId, t);
            }
            break;
          case "set-interval":
            {
              let e = setInterval(() => {
                self.postMessage({
                  type: "fire",
                  timerId: i.timerId
                });
              }, i.delay);
              t.set(i.timerId, e);
            }
            break;
          case "clear-timeout":
            {
              let t = e.get(i.timerId);
              void 0 !== t && (clearTimeout(t), e.delete(i.timerId));
            }
            break;
          case "clear-interval":
            {
              let e = t.get(i.timerId);
              void 0 !== e && (clearInterval(e), t.delete(i.timerId));
            }
        }
      };
    },
    eF = () => {
      if (t) return t;
      let e = `(${eM.toString()})();`,
        r = URL.createObjectURL(new Blob([e], {
          type: "text/javascript"
        }));
      return t = new Worker(r), URL.revokeObjectURL(r), t.onmessage = e => {
        let t = e.data,
          r = eR.get(t.timerId);
        if (r) {
          eR.delete(t.timerId), r();
          return;
        }
        let i = eD.get(t.timerId);
        i && i();
      }, t;
    },
    eU = (e, t) => {
      if ("u" < typeof window) return {
        id: setInterval(e, t)
      };
      let r = e_++;
      return eD.set(r, () => {
        e();
      }), eF().postMessage({
        type: "set-interval",
        timerId: r,
        delay: t
      }), {
        id: r
      };
    },
    eO = e => {
      "u" < typeof window ? clearInterval(e.id) : (i("number" == typeof e.id), eD.delete(e.id), eF().postMessage({
        type: "clear-interval",
        timerId: e.id
      }));
    },
    eN = e => new Promise(t => setTimeout(t, e)),
    eL = e => Array.isArray(e) ? e : [e];
  class eV {
    constructor() {
      this._listeners = new Map();
    }
    on(e, t, r) {
      this._listeners.has(e) || this._listeners.set(e, new Set());
      let i = {
        fn: t,
        once: r?.once ?? !1
      };
      return this._listeners.get(e).add(i), () => {
        this._listeners.get(e)?.delete(i);
      };
    }
    _emit(...e) {
      let [t, r] = e,
        i = this._listeners.get(t);
      if (i) for (let e of i) {
        try {
          e.fn(r);
        } catch (e) {
          console.error(e);
        }
        e.once && i.delete(e);
      }
    }
  }
  let ez = e => null !== e && "object" == typeof e && Object.getPrototypeOf(e) === Object.prototype && Object.values(e).every(e => "string" == typeof e);
}
