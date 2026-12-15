// Recovered factory; IDs 81995, 34454. Original names not inferred.
// Bundle: out/_next/static/chunks/2m_f4lexa8oso.js
e => {
  "use strict";

  let t, r;
  var n = e.i(62866);
  let i = {
      128: "€",
      130: "‚",
      131: "ƒ",
      132: "„",
      133: "…",
      134: "†",
      135: "‡",
      136: "ˆ",
      137: "‰",
      138: "Š",
      139: "‹",
      140: "Œ",
      142: "Ž",
      145: "‘",
      146: "’",
      147: "“",
      148: "”",
      149: "•",
      150: "–",
      151: "—",
      152: "˜",
      153: "™",
      154: "š",
      155: "›",
      156: "œ",
      158: "ž",
      159: "Ÿ"
    },
    s = {};
  for (let [e, t] of Object.entries(i)) s[t] = Number.parseInt(e, 10);
  function o(e, r = "utf-8") {
    switch (r.toLowerCase()) {
      case "utf-8":
      case "utf8":
        {
          let r = function () {
            if (void 0 !== globalThis.TextDecoder) return null != t ? t : t = new globalThis.TextDecoder("utf-8");
          }();
          return r ? r.decode(e) : function (e) {
            let t = [],
              r = [],
              n = 0;
            for (e.length >= 3 && 239 === e[0] && 187 === e[1] && 191 === e[2] && (n = 3); n < e.length;) {
              var i;
              let s = e[n];
              if (s <= 127) {
                l(t, r, s), n++;
                continue;
              }
              if (s < 194 || s > 244) {
                l(t, r, 65533), n++;
                continue;
              }
              if (s <= 223) {
                if (n + 1 >= e.length) {
                  l(t, r, 65533), n++;
                  continue;
                }
                let i = e[n + 1];
                if ((192 & i) != 128) {
                  l(t, r, 65533), n++;
                  continue;
                }
                l(t, r, (31 & s) << 6 | 63 & i), n += 2;
                continue;
              }
              if (s <= 239) {
                if (n + 2 >= e.length) {
                  l(t, r, 65533), n++;
                  continue;
                }
                let i = e[n + 1],
                  o = e[n + 2];
                if ((192 & i) != 128 || (192 & o) != 128 || 224 === s && i < 160 || 237 === s && i >= 160) {
                  l(t, r, 65533), n++;
                  continue;
                }
                l(t, r, (15 & s) << 12 | (63 & i) << 6 | 63 & o), n += 3;
                continue;
              }
              if (n + 3 >= e.length) {
                l(t, r, 65533), n++;
                continue;
              }
              let o = e[n + 1],
                a = e[n + 2],
                u = e[n + 3];
              if ((192 & o) != 128 || (192 & a) != 128 || (192 & u) != 128 || 240 === s && o < 144 || 244 === s && o > 143) {
                l(t, r, 65533), n++;
                continue;
              }
              (i = (7 & s) << 18 | (63 & o) << 12 | (63 & a) << 6 | 63 & u) <= 65535 ? l(t, r, i) : (l(t, r, 55296 + ((i -= 65536) >> 10)), l(t, r, 56320 + (1023 & i))), n += 4;
            }
            return a(t, r), t.join("");
          }(e);
        }
      case "utf-16le":
        return function (e) {
          let t = [],
            r = [],
            n = e.length,
            i = 0;
          for (; i + 1 < n;) {
            let s = e[i] | e[i + 1] << 8;
            if (i += 2, s >= 55296 && s <= 56319) {
              if (i + 1 < n) {
                let n = e[i] | e[i + 1] << 8;
                n >= 56320 && n <= 57343 ? (l(t, r, s), l(t, r, n), i += 2) : l(t, r, 65533);
              } else l(t, r, 65533);
              continue;
            }
            if (s >= 56320 && s <= 57343) {
              l(t, r, 65533);
              continue;
            }
            l(t, r, s);
          }
          return i < n && l(t, r, 65533), a(t, r), t.join("");
        }(e);
      case "us-ascii":
      case "ascii":
        return function (e) {
          let t = [];
          for (let r = 0; r < e.length; r += 32768) {
            let n = Math.min(e.length, r + 32768),
              i = Array(n - r);
            for (let t = r, s = 0; t < n; t++, s++) i[s] = 127 & e[t];
            t.push(String.fromCharCode.apply(null, i));
          }
          return t.join("");
        }(e);
      case "latin1":
      case "iso-8859-1":
        return function (e) {
          let t = [];
          for (let r = 0; r < e.length; r += 32768) {
            let n = Math.min(e.length, r + 32768),
              i = Array(n - r);
            for (let t = r, s = 0; t < n; t++, s++) i[s] = e[t];
            t.push(String.fromCharCode.apply(null, i));
          }
          return t.join("");
        }(e);
      case "windows-1252":
        return function (e) {
          let t = [],
            r = "";
          for (let n = 0; n < e.length; n++) {
            let s = e[n],
              o = s >= 128 && s <= 159 ? i[s] : void 0;
            (r += null != o ? o : String.fromCharCode(s)).length >= 32768 && (t.push(r), r = "");
          }
          return r && t.push(r), t.join("");
        }(e);
      default:
        throw RangeError(`Encoding '${r}' not supported`);
    }
  }
  function a(e, t) {
    0 !== t.length && (e.push(String.fromCharCode.apply(null, t)), t.length = 0);
  }
  function l(e, t, r) {
    t.push(r), t.length >= 32768 && a(e, t);
  }
  function u(e) {
    return new DataView(e.buffer, e.byteOffset);
  }
  e.s(["textDecode", 0, o, "textEncode", 0, function (e = "", t = "utf-8") {
    switch (t.toLowerCase()) {
      case "utf-8":
      case "utf8":
        {
          let t = function () {
            if (void 0 !== globalThis.TextEncoder) return null != r ? r : r = new globalThis.TextEncoder();
          }();
          return t ? t.encode(e) : function (e) {
            let t = [];
            for (let r = 0; r < e.length; r++) {
              let n = e.charCodeAt(r);
              if (n >= 55296 && n <= 56319) {
                if (r + 1 < e.length) {
                  let t = e.charCodeAt(r + 1);
                  t >= 56320 && t <= 57343 ? (n = 65536 + (n - 55296 << 10) + (t - 56320), r++) : n = 65533;
                } else n = 65533;
              } else n >= 56320 && n <= 57343 && (n = 65533);
              n < 128 ? t.push(n) : n < 2048 ? t.push(192 | n >> 6, 128 | 63 & n) : n < 65536 ? t.push(224 | n >> 12, 128 | n >> 6 & 63, 128 | 63 & n) : t.push(240 | n >> 18, 128 | n >> 12 & 63, 128 | n >> 6 & 63, 128 | 63 & n);
            }
            return new Uint8Array(t);
          }(e);
        }
      case "utf-16le":
        return function (e) {
          let t = [];
          for (let r = 0; r < e.length; r++) {
            let n = e.charCodeAt(r);
            if (n >= 55296 && n <= 56319) {
              if (r + 1 < e.length) {
                let i = e.charCodeAt(r + 1);
                i >= 56320 && i <= 57343 ? (t.push(n, i), r++) : t.push(65533);
              } else t.push(65533);
              continue;
            }
            if (n >= 56320 && n <= 57343) {
              t.push(65533);
              continue;
            }
            t.push(n);
          }
          let r = new Uint8Array(2 * t.length);
          for (let e = 0; e < t.length; e++) {
            let n = t[e],
              i = 2 * e;
            r[i] = 255 & n, r[i + 1] = n >>> 8;
          }
          return r;
        }(e);
      case "us-ascii":
      case "ascii":
        var n = e;
        let i = new Uint8Array(n.length);
        for (let e = 0; e < n.length; e++) i[e] = 127 & n.charCodeAt(e);
        return i;
      case "latin1":
      case "iso-8859-1":
        var o = e;
        let a = new Uint8Array(o.length);
        for (let e = 0; e < o.length; e++) a[e] = 255 & o.charCodeAt(e);
        return a;
      case "windows-1252":
        var l = e;
        let u = new Uint8Array(l.length);
        for (let e = 0; e < l.length; e++) {
          let t = l[e],
            r = t.charCodeAt(0);
          if (void 0 !== s[t]) {
            u[e] = s[t];
            continue;
          }
          if (r >= 0 && r <= 127 || r >= 160 && r <= 255) {
            u[e] = r;
            continue;
          }
          u[e] = 63;
        }
        return u;
      default:
        throw RangeError(`Encoding '${t}' not supported`);
    }
  }], 34454);
  let c = {
      len: 3,
      get(e, t) {
        let r = u(e);
        return r.getUint8(t) + (r.getUint16(t + 1, !0) << 8);
      },
      put(e, t, r) {
        let n = u(e);
        return n.setUint8(t, 255 & r), n.setUint16(t + 1, r >> 8, !0), t + 3;
      }
    },
    f = {
      len: 3,
      get(e, t) {
        let r = u(e);
        return (r.getUint16(t) << 8) + r.getUint8(t + 2);
      },
      put(e, t, r) {
        let n = u(e);
        return n.setUint16(t, r >> 8), n.setUint8(t + 2, 255 & r), t + 3;
      }
    };
  class h {
    constructor(e, t) {
      this.len = e, this.encoding = t;
    }
    get(e, t = 0) {
      return o(e.subarray(t, t + this.len), this.encoding);
    }
  }
  e.s(["AnsiStringType", 0, class extends h {
    constructor(e) {
      super(e, "windows-1252");
    }
  }, "Float16_BE", 0, {
    len: 2,
    get(e, t) {
      return n.read(e, t, !1, 10, this.len);
    },
    put(e, t, r) {
      return n.write(e, r, t, !1, 10, this.len), t + this.len;
    }
  }, "Float16_LE", 0, {
    len: 2,
    get(e, t) {
      return n.read(e, t, !0, 10, this.len);
    },
    put(e, t, r) {
      return n.write(e, r, t, !0, 10, this.len), t + this.len;
    }
  }, "Float32_BE", 0, {
    len: 4,
    get: (e, t) => u(e).getFloat32(t),
    put: (e, t, r) => (u(e).setFloat32(t, r), t + 4)
  }, "Float32_LE", 0, {
    len: 4,
    get: (e, t) => u(e).getFloat32(t, !0),
    put: (e, t, r) => (u(e).setFloat32(t, r, !0), t + 4)
  }, "Float64_BE", 0, {
    len: 8,
    get: (e, t) => u(e).getFloat64(t),
    put: (e, t, r) => (u(e).setFloat64(t, r), t + 8)
  }, "Float64_LE", 0, {
    len: 8,
    get: (e, t) => u(e).getFloat64(t, !0),
    put: (e, t, r) => (u(e).setFloat64(t, r, !0), t + 8)
  }, "Float80_BE", 0, {
    len: 10,
    get(e, t) {
      return n.read(e, t, !1, 63, this.len);
    },
    put(e, t, r) {
      return n.write(e, r, t, !1, 63, this.len), t + this.len;
    }
  }, "Float80_LE", 0, {
    len: 10,
    get(e, t) {
      return n.read(e, t, !0, 63, this.len);
    },
    put(e, t, r) {
      return n.write(e, r, t, !0, 63, this.len), t + this.len;
    }
  }, "INT16_BE", 0, {
    len: 2,
    get: (e, t) => u(e).getInt16(t),
    put: (e, t, r) => (u(e).setInt16(t, r), t + 2)
  }, "INT16_LE", 0, {
    len: 2,
    get: (e, t) => u(e).getInt16(t, !0),
    put: (e, t, r) => (u(e).setInt16(t, r, !0), t + 2)
  }, "INT24_BE", 0, {
    len: 3,
    get(e, t) {
      let r = f.get(e, t);
      return r > 8388607 ? r - 0x1000000 : r;
    },
    put(e, t, r) {
      let n = u(e);
      return n.setUint16(t, r >> 8), n.setUint8(t + 2, 255 & r), t + 3;
    }
  }, "INT24_LE", 0, {
    len: 3,
    get(e, t) {
      let r = c.get(e, t);
      return r > 8388607 ? r - 0x1000000 : r;
    },
    put(e, t, r) {
      let n = u(e);
      return n.setUint8(t, 255 & r), n.setUint16(t + 1, r >> 8, !0), t + 3;
    }
  }, "INT32_BE", 0, {
    len: 4,
    get: (e, t) => u(e).getInt32(t),
    put: (e, t, r) => (u(e).setInt32(t, r), t + 4)
  }, "INT32_LE", 0, {
    len: 4,
    get: (e, t) => u(e).getInt32(t, !0),
    put: (e, t, r) => (u(e).setInt32(t, r, !0), t + 4)
  }, "INT64_BE", 0, {
    len: 8,
    get: (e, t) => u(e).getBigInt64(t),
    put: (e, t, r) => (u(e).setBigInt64(t, r), t + 8)
  }, "INT64_LE", 0, {
    len: 8,
    get: (e, t) => u(e).getBigInt64(t, !0),
    put: (e, t, r) => (u(e).setBigInt64(t, r, !0), t + 8)
  }, "INT8", 0, {
    len: 1,
    get: (e, t) => u(e).getInt8(t),
    put: (e, t, r) => (u(e).setInt8(t, r), t + 1)
  }, "IgnoreType", 0, class {
    constructor(e) {
      this.len = e;
    }
    get(e, t) {}
  }, "StringType", 0, h, "UINT16_BE", 0, {
    len: 2,
    get: (e, t) => u(e).getUint16(t),
    put: (e, t, r) => (u(e).setUint16(t, r), t + 2)
  }, "UINT16_LE", 0, {
    len: 2,
    get: (e, t) => u(e).getUint16(t, !0),
    put: (e, t, r) => (u(e).setUint16(t, r, !0), t + 2)
  }, "UINT24_BE", 0, f, "UINT24_LE", 0, c, "UINT32_BE", 0, {
    len: 4,
    get: (e, t) => u(e).getUint32(t),
    put: (e, t, r) => (u(e).setUint32(t, r), t + 4)
  }, "UINT32_LE", 0, {
    len: 4,
    get: (e, t) => u(e).getUint32(t, !0),
    put: (e, t, r) => (u(e).setUint32(t, r, !0), t + 4)
  }, "UINT64_BE", 0, {
    len: 8,
    get: (e, t) => u(e).getBigUint64(t),
    put: (e, t, r) => (u(e).setBigUint64(t, r), t + 8)
  }, "UINT64_LE", 0, {
    len: 8,
    get: (e, t) => u(e).getBigUint64(t, !0),
    put: (e, t, r) => (u(e).setBigUint64(t, r, !0), t + 8)
  }, "UINT8", 0, {
    len: 1,
    get: (e, t) => u(e).getUint8(t),
    put: (e, t, r) => (u(e).setUint8(t, r), t + 1)
  }, "Uint8ArrayType", 0, class {
    constructor(e) {
      this.len = e;
    }
    get(e, t) {
      return e.subarray(t, t + this.len);
    }
  }], 81995);
}
