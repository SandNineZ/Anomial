// Recovered factory; IDs 50810, 92743, 54549, 67387, 24773, 80270, 81454, 12827, 56346, 4755, 76176, 81561. Original names not inferred.
// Bundle: out/_next/static/chunks/0fbmk5ib9ynm1.js
e => {
  "use strict";

  let t;
  var r = e.i(35356),
    i = e.i(64453),
    n = e.i(62749),
    a = e.i(14139);
  function o(e) {
    return new Promise((t, r) => {
      e.oncomplete = e.onsuccess = () => t(e.result), e.onabort = e.onerror = () => r(e.error);
    });
  }
  function s() {
    var e;
    let r;
    return t || (e = "keyval", t = (t, i) => (() => {
      if (r) return r;
      let t = indexedDB.open("keyval-store");
      return t.onupgradeneeded = () => t.result.createObjectStore(e), (r = o(t)).then(e => {
        e.onclose = () => r = void 0;
      }, () => {
        r = void 0;
      }), r;
    })().then(r => i(r.transaction(e, t).objectStore(e)))), t;
  }
  function l(e, t = s()) {
    return t("readonly", t => o(t.get(e)));
  }
  function u(e, t, r = s()) {
    return r("readwrite", r => (r.put(t, e), o(r.transaction)));
  }
  function c(e, t = s()) {
    return t("readwrite", t => (t.delete(e), o(t.transaction)));
  }
  e.s(["del", 0, c, "get", 0, l, "set", 0, u], 92743);
  var f = e.i(94948),
    d = e.i(31712);
  let h = new Set();
  function m(e) {
    for (let t of h) t(e);
  }
  function p() {
    return window.animoia ?? null;
  }
  function g(e) {
    try {
      return p()?.getPathForFile?.(e) ?? null;
    } catch {
      return null;
    }
  }
  async function w(e) {
    let t = p();
    if (!t?.readMediaFile) return null;
    try {
      return await t.readMediaFile(e);
    } catch {
      return null;
    }
  }
  function y(e) {
    let t = Math.max(e.lastIndexOf("/"), e.lastIndexOf("\\"));
    if (t < 0) return "";
    let r = e.slice(0, t);
    return "" === r ? e.slice(0, 1) : /^[a-zA-Z]:$/.test(r) ? r + e[t] : r;
  }
  function b(e) {
    let t = Math.max(e.lastIndexOf("/"), e.lastIndexOf("\\"));
    return t >= 0 ? e.slice(t + 1) : e;
  }
  function v(e, t) {
    let r = e.replace(/[\\/]+$/, ""),
      i = Math.max(r.lastIndexOf("/"), r.lastIndexOf("\\")),
      n = i >= 0 ? r[i] : /^[a-zA-Z]:$/.test(r) ? "\\" : "/";
    return `${r}${n}${t}`;
  }
  e.s(["evictMediaForAsset", 0, m, "registerMediaEvictor", 0, function (e) {
    return h.add(e), () => h.delete(e);
  }], 54549), e.s(["filePathForFile", 0, g, "hasDesktopBridge", 0, function () {
    return null !== p();
  }, "readMediaFromDisk", 0, w], 67387);
  let E = {
    png: "image/png",
    jpg: "image/jpeg",
    jpeg: "image/jpeg",
    gif: "image/gif",
    webp: "image/webp",
    bmp: "image/bmp",
    avif: "image/avif",
    tif: "image/tiff",
    tiff: "image/tiff",
    mp4: "video/mp4",
    m4v: "video/mp4",
    mov: "video/quicktime",
    webm: "video/webm",
    mkv: "video/x-matroska",
    avi: "video/x-msvideo",
    mp3: "audio/mpeg",
    wav: "audio/wav",
    m4a: "audio/mp4",
    aac: "audio/aac",
    ogg: "audio/ogg",
    oga: "audio/ogg",
    opus: "audio/opus",
    flac: "audio/flac"
  };
  function x(e) {
    if (0 === e.length) return null;
    let t = [];
    for (let r of e) {
      let e = g(r);
      if (!e) return null;
      t.push(e);
    }
    var r = t;
    if (0 === r.length) return null;
    let i = y(r[0]);
    if (!i) return null;
    for (let e of r) if (y(e) !== i) return null;
    return {
      dir: i,
      files: r.map(b)
    };
  }
  function A(e, t) {
    if (/^(?:[a-zA-Z]:[\\/]|\\\\|\/)/.test(e)) return e;
    if (!t) return null;
    let r = y(t);
    if (!r) return null;
    let i = r.includes("\\") ? "\\" : "/";
    return v(r, e.replace(/^[\\/]+/, "").split(/[\\/]+/).join(i));
  }
  function S(e) {
    let t = e.sequence;
    return t?.dir && t.files && 0 !== t.files.length ? {
      dir: t.dir,
      files: t.files
    } : null;
  }
  async function j(e, t) {
    let r = Array(e.files.length).fill(null),
      i = 0,
      n = !1,
      a = async () => {
        for (; !n;) {
          let t = i++;
          if (t >= e.files.length) return;
          let a = await w(v(e.dir, e.files[t]));
          if (!a) {
            n = !0;
            return;
          }
          r[t] = a;
        }
      };
    return (await Promise.all(Array.from({
      length: Math.min(4, e.files.length)
    }, a)), n || r.some(e => null === e)) ? null : {
      blob: new Blob(r, {
        type: t
      }),
      sizes: r.map(e => e.byteLength)
    };
  }
  e.s(["baseNameOf", 0, b, "dirNameOf", 0, y, "joinPath", 0, v, "mimeForFileName", 0, function (e) {
    return E[e.slice(e.lastIndexOf(".") + 1).toLowerCase()] ?? "";
  }, "relinkCandidates", 0, function (e, t) {
    let r = [];
    for (let i of e) {
      if (i.id === t || i.objectUrl || i.vector || i.sequence) continue;
      let e = i.filePath ? b(i.filePath) : i.name;
      e && r.push({
        assetId: i.id,
        assetName: i.name,
        fileName: e
      });
    }
    return r;
  }], 24773), e.s(["readSequenceFromDisk", 0, j, "resolveSequenceDir", 0, A, "sequenceFrameExtension", 0, function (e) {
    return /^image\/(?:x-)?exr$|^image\/aces$/i.test(e) ? "exr" : /jpe?g/i.test(e) ? "jpg" : /webp/i.test(e) ? "webp" : "png";
  }, "sequenceFrameNames", 0, function (e, t, r) {
    let i = Math.max(4, String(t).length);
    return Array.from({
      length: t
    }, (t, n) => `${e}_${String(n + 1).padStart(i, "0")}.${r}`);
  }, "sequenceSourceOf", 0, x, "sequenceSourceOfAsset", 0, S, "sliceSequenceFrames", 0, function (e, t) {
    let r = [],
      i = 0;
    for (let n of t) r.push(e.slice(i, i + n, e.type)), i += n;
    return r;
  }], 80270);
  var U = e.i(22283);
  function k(e) {
    return Array.from(new Uint8Array(e), e => e.toString(16).padStart(2, "0")).join("");
  }
  async function R(e) {
    let t = [];
    for (let r = 0; r < e.size; r += 4194304) t.push(k(await crypto.subtle.digest("SHA-256", await e.slice(r, r + 4194304).arrayBuffer())));
    let r = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(t.join("")));
    return `${e.size}:${k(r)}`;
  }
  let T = new WeakMap();
  function I(e) {
    let t = T.get(e);
    return t || (t = R(e).then(e => `file:${e}`), T.set(e, t)), t;
  }
  async function P(e) {
    let t = new Set(),
      r = [];
    for (let i of e) {
      let e = JSON.stringify([i.name, await I(i)]);
      t.has(e) || (t.add(e), r.push(i));
    }
    return r;
  }
  async function F(e) {
    return `sequence:${e.map(e => e.size).join(",")}:${await R(new Blob(e))}`;
  }
  e.s(["blobFingerprint", 0, R, "fileImportKey", 0, I, "sequenceImportKey", 0, F, "uniqueImportFiles", 0, P], 81454);
  var M = e.i(46228),
    L = e.i(83957),
    B = e.i(76958),
    z = e.i(36873);
  let C = "motion-asset-",
    O = new Map();
  async function q(e, t) {
    let r = O.get(e);
    r && ((0, B.discardImportedExr)(r), URL.revokeObjectURL(r), O.delete(e)), await u(C + e, t);
  }
  async function $(e) {
    let t = O.get(e);
    t && ((0, B.discardImportedExr)(t), URL.revokeObjectURL(t), O.delete(e)), await c(C + e);
  }
  async function modStoreImportedBlob(id,blob) {
    await q(id,blob);
    const url=URL.createObjectURL(blob);O.set(id,url);return url;
  }
  async function D(e) {
    let t = O.get(e);
    if (t) return t;
    let r = await l(C + e);
    if (!r) return null;
    let i = URL.createObjectURL(r);
    return O.set(e, i), i;
  }
  function X(e) {
    for (let [t, r] of [...O]) e.has(t) || ((0, B.discardImportedExr)(r), URL.revokeObjectURL(r), O.delete(t));
  }
  let N = /\.(mov|mp4|m4v|webm|ogv|avi|mkv)$/i,
    W = /\.(png|jpe?g|gif|webp|avif|bmp|svg)$/i,
    _ = /\.(mp3|wav|ogg|m4a|aac|flac)$/i;
  function V(e) {
    return (0, M.isExrFile)(e) || e.type.startsWith("image/") ? "image" : e.type.startsWith("video/") ? "video" : e.type.startsWith("audio/") ? "audio" : N.test(e.name) ? "video" : W.test(e.name) ? "image" : _.test(e.name) ? "audio" : null;
  }
  async function G(e, t) {
    if ("image" === t && (0, M.isExrFile)(e)) {
      let t = document.createElement("canvas").getContext("webgl2");
      if (!t) throw Error("HDR EXR import requires WebGL 2.");
      try {
        (0, z.requireHdrRendering)(t);
        let r = await (0, L.decodeExrOffThread)(e);
        if (Math.max(r.width, r.height) > t.getParameter(t.MAX_TEXTURE_SIZE)) throw Error("EXR exceeds this GPU's maximum texture size.");
        return {
          width: r.width,
          height: r.height,
          exrImage: r,
          hdr: {
            format: "exr",
            bitDepth: r.bitDepth,
            thumbnail: (0, M.exrThumbnail)(r)
          }
        };
      } finally {
        t.getExtension("WEBGL_lose_context")?.loseContext();
      }
    }
    let r = URL.createObjectURL(e),media=null;
    try {
      if ("image" === t) {
        let e = new Image();
        return e.crossOrigin = "anonymous", await new Promise((t, i) => {
          e.onload = () => t(), e.onerror = () => i(Error("Failed to decode image")), e.src = r;
        }), {
          width: e.naturalWidth,
          height: e.naturalHeight
        };
      }
      if ("audio" === t) {
        let e = document.createElement("audio");
        media=e;
        return e.preload = "metadata", await new Promise((t, i) => {
          e.onloadedmetadata = () => t(), e.onerror = () => i(Error("Failed to read audio metadata")), e.src = r;
        }), {
          width: 0,
          height: 0,
          duration: e.duration,
          hasAudio: !0
        };
      }
      let i = document.createElement("video");
      media=i;
      i.preload = "metadata", i.muted = !0;
      try {
        await new Promise((e, t) => {
          i.onloadedmetadata = () => e(), i.onerror = () => t(Error("Failed to read video metadata")), i.src = r;
        });
      } catch (r) {
        let t = (0, d.parseImageSequenceMov)(await e.arrayBuffer());
        if (!t) throw r;
        return {
          width: t.width,
          height: t.height,
          duration: t.duration,
          hasAudio: !1
        };
      }
      return {
        width: i.videoWidth,
        height: i.videoHeight,
        duration: i.duration,
        hasAudio: "boolean" == typeof i.mozHasAudio ? i.mozHasAudio : i.audioTracks ? i.audioTracks.length > 0 : ("number" == typeof i.webkitAudioDecodedByteCount && i.webkitAudioDecodedByteCount, !0),
        fps: await (0, U.probeSourceFrameRate)(r).catch(() => void 0)
      };
    } finally {
      if(media){media.onloadedmetadata=media.onerror=null;media.removeAttribute('src');media.load()}
      URL.revokeObjectURL(r);
    }
  }
  async function H(e) {
    let t = "image/gif" === e.type || /\.gif$/i.test(e.name) ? "image/gif" : "image/webp" === e.type || /\.webp$/i.test(e.name) ? "image/webp" : null;
    if (!t || "u" < typeof ImageDecoder) return null;
    let r = null,
      i = null;
    try {
      r = new ImageDecoder({
        data: await e.arrayBuffer(),
        type: t
      }), await r.tracks.ready;
      let n = r.tracks.selectedTrack;
      if (!n || !n.animated || n.frameCount <= 1) return null;
      i = (0, f.beginBackgroundTask)("Converting animated image to video", 0);
      let a = [],
        o = 0,
        s = 0,
        l = 0;
      for (let e = 0; e < n.frameCount; e++) {
        let {
          image: t
        } = await r.decode({
          frameIndex: e
        });
        s = t.displayWidth, l = t.displayHeight, o += t.duration && t.duration > 0 ? t.duration : 1e5;
        let u = new OffscreenCanvas(s, l),
          c = u.getContext("2d");
        if (!c) return null;
        c.drawImage(t, 0, 0), t.close(), a.push(await u.convertToBlob({
          type: "image/png"
        })), i.update((e + 1) / n.frameCount);
      }
      let u = o / 1e6,
        c = Math.max(1, Math.min(60, Math.round(a.length / u) || 12));
      return {
        frames: a,
        fps: c,
        width: s,
        height: l
      };
    } catch {
      return null;
    } finally {
      i?.done(), r?.close();
    }
  }
  async function K(e, t) {
    let r = V(e);
    if (!r) return null;
    let i = crypto.randomUUID();
    if ("image" === r) {
      let r = await H(e);
      if (r) {
        t ??= await I(e);
        const n=await modStoreImportedBlob(i, new Blob(r.frames, {
          type: "image/png"
        }));
        return {
          id: i,
          importKey: t,
          name: e.name.replace(/\.[^.]+$/, ""),
          type: "video",
          objectUrl: n ?? void 0,
          width: r.width,
          height: r.height,
          duration: r.frames.length / r.fps,
          hasAudio: !1,
          sequence: {
            origin: "animation", fps: r.fps,
            sizes: r.frames.map(e => e.size),
            mime: "image/png"
          }
        };
      }
    }
    let n;[t,n]=await Promise.all([t??I(e),G(e,r)]);
    const sourceUrl=await modStoreImportedBlob(i, (0, M.isExrFile)(e) ? new Blob([e], {
      type: M.EXR_MIME
    }) : e);
    return sourceUrl && n.exrImage && (0, B.rememberImportedExr)(sourceUrl, n.exrImage), {
      id: i,
      importKey: t,
      name: e.name.replace(/\.[^.]+$/, ""),
      type: r,
      objectUrl: sourceUrl ?? void 0,
      width: n.width,
      height: n.height,
      duration: n.duration,
      hasAudio: n.hasAudio,
      fps: n.fps,
      hdr: n.hdr,
      filePath: g(e) ?? void 0
    };
  }
  let Z = /^(.*?)(\d{2,})\.(png|jpe?g|webp|exr)$/i;
  function J(e) {
    let t = new Map(),
      r = [];
    for (let i of e) {
      let e = Z.exec(i.name);
      if (e && (i.type.startsWith("image/") || (0, M.isExrFile)(i))) {
        let r = `${e[1]}|${e[3].toLowerCase()}`,
          n = t.get(r) ?? [];
        n.push({
          file: i,
          num: Number.parseInt(e[2], 10)
        }), t.set(r, n);
      } else r.push(i);
    }
    let i = [];
    for (let [e, n] of t) {
      if (n.length < 2) {
        r.push(...n.map(e => e.file));
        continue;
      }
      n.sort((e, t) => e.num - t.num);
      let t = e.split("|")[0].replace(/[-_. ]+$/, "");
      i.push({
        name: t || n[0].file.name.replace(/\.[^.]+$/, ""),
        files: n.map(e => e.file)
      });
    }
    return {
      sequences: i,
      rest: r
    };
  }
  async function Y(e, t, r = 30, i) {
    if (e.length < 2) return null;
    if (e.some(M.isExrFile) && !e.every(M.isExrFile)) throw Error("An EXR sequence must contain only EXR frames.");
    let n = await G(e[0], "image"),
      a = crypto.randomUUID(),
      o = (0, M.isExrFile)(e[0]) ? M.EXR_MIME : e[0].type || "image/png";
    const s=await modStoreImportedBlob(a, new Blob(e, {
      type: o
    }));
    return {
      id: a,
      importKey: i ?? (await F(e)),
      name: t,
      type: "video",
      objectUrl: s ?? void 0,
      width: n.width,
      height: n.height,
      duration: e.length / r,
      hasAudio: !1,
      hdr: n.hdr,
      sequence: {
        fps: r,
        sizes: e.map(e => e.size),
        mime: o,
        ...(x(e) ?? {})
      }
    };
  }
  async function Q(e, t, r) {
    if (t.length < 2) return null;
    if (t.some(M.isExrFile) && !t.every(M.isExrFile)) throw Error("An EXR sequence must contain only EXR frames.");
    let i = await G(t[0], "image"),
      n = (0, M.isExrFile)(t[0]) ? M.EXR_MIME : t[0].type || "image/png",
      a = O.get(e);
    a && ((0, B.discardImportedExr)(a), URL.revokeObjectURL(a), O.delete(e));const o=await modStoreImportedBlob(e, new Blob(t, {
      type: n
    }));
    return m(e), {
      type: "video",
      importKey: await F(t),
      objectUrl: o ?? void 0,
      width: i.width,
      height: i.height,
      duration: t.length / r,
      hasAudio: !1,
      hdr: i.hdr,
      fps: void 0,
      filePath: void 0,
      sequence: {
        fps: r,
        sizes: t.map(e => e.size),
        mime: n,
        ...(x(t) ?? {})
      }
    };
  }
  async function ee(e, t) {
    let r = V(t);
    if (!r) return null;
    let i = "image" === r ? await H(t) : null,
      n = i ? new Blob(i.frames, {
        type: "image/png"
      }) : (0, M.isExrFile)(t) ? new Blob([t], {
        type: M.EXR_MIME
      }) : t,
      a = i ? {
        width: i.width,
        height: i.height,
        duration: i.frames.length / i.fps,
        hasAudio: !1
      } : await G(t, r),
      o = O.get(e);
    o && ((0, B.discardImportedExr)(o), URL.revokeObjectURL(o), O.delete(e));const s=await modStoreImportedBlob(e,n);
    return m(e), {
      importKey: await I(t),
      type: i ? "video" : r,
      objectUrl: s ?? void 0,
      width: a.width,
      height: a.height,
      duration: a.duration,
      hasAudio: a.hasAudio,
      fps: a.fps,
      hdr: "hdr" in a ? a.hdr : void 0,
      sequence: i ? {
        origin: "animation", fps: i.fps,
        sizes: i.frames.map(e => e.size),
        mime: "image/png"
      } : void 0,
      filePath: i ? void 0 : g(t) ?? void 0
    };
  }
  async function et(e) {
    return (await l(C + e)) ?? null;
  }
  async function er(e, t, r) {
    for (let i of e) {
      if (i.importKey === t) return i;
      if (i.importKey) continue;
      let e = t.startsWith("sequence:");
      if (!!i.sequence !== e) continue;
      let n = await et(i.id);
      if (n && n.size === r && (e ? `sequence:${i.sequence.sizes.join(",")}:${await R(n)}` : await I(n)) === t) return i;
    }
  }
  async function ei(e) {
    return Promise.all(e.map(async e => ({
      ...e,
      objectUrl: (await D(e.id)) ?? void 0
    })));
  }
  e.s(["deleteAssetBlob", 0, $, "findImportedAsset", 0, er, "getAssetBlob", 0, et, "groupImageSequences", 0, J, "importImageSequence", 0, Y, "importMediaFile", 0, K, "pickSequenceFrames", 0, function (e) {
    let {
      sequences: t,
      rest: r
    } = J(e);
    if (t.length > 0) return t.reduce((e, t) => t.files.length > e.files.length ? t : e).files;
    let i = r.filter(e => "image" === V(e)),
      n = new Intl.Collator(void 0, {
        numeric: !0,
        sensitivity: "base"
      });
    return i.sort((e, t) => n.compare(e.name, t.name));
  }, "rehydrateAssetUrls", 0, ei, "releaseAssetUrlsExcept", 0, X, "replaceAssetFile", 0, ee, "replaceSequenceFrames", 0, Q, "resolveAssetUrl", 0, D, "storeAssetBlob", 0, q], 12827);
  let en = new Set();
  function ea(e) {
    let t = new Set(e.assets.map(e => e.id));
    for (let e of en) e(t);
    (0, a.releaseAudioAnalysis)(t), X(t);
  }
  function eo(e, t, r) {
    let i;
    return Promise.race([e, new Promise((e, n) => {
      i = setTimeout(() => n(Error(`[boot] ${t} exceeded its ${r}ms budget`)), r);
    })]).finally(() => clearTimeout(i));
  }
  e.s(["registerDocumentReleaser", 0, function (e) {
    return en.add(e), () => en.delete(e);
  }, "releaseDocumentMemory", 0, ea], 56346);
  var es = e.i(57782),
    el = e.i(61320),
    eu = e.i(32821),
    ec = e.i(14763);
  let ef = (0, i.create)(e => ({
      info: null,
      show: t => e({
        info: t
      }),
      dismiss: () => e({
        info: null
      })
    })),
    ed = null;
  class eh extends Error {
    constructor(e = "Project load cancelled") {
      super(e), this.name = "ProjectLoadCancelled";
    }
  }
  function em(e) {
    let t = e.trim().replace(/^v/i, "").split(/[-+]/, 1)[0];
    if (!t) return null;
    let r = t.split(".").map(e => Number(e));
    return r.some(e => !Number.isFinite(e)) ? null : r;
  }
  let ep = 0,
    eg = "";
  async function ew() {
    return await e.A(60731);
  }
  async function ey(e) {
    let t = await ew();
    await t.whenStartupSettled(), ep = t.suspendBootScreen(), eg = "import" === e ? "Importing Project" : "Opening Project";
  }
  async function eb(e) {
    let t = ep;
    ep = 0, t <= 0 || (await ew()).resumeBootScreen(t, e ? eg : void 0);
  }
  async function ev(e, t, r = "open") {
    if (!function (e, t = ec.APP_VERSION) {
      if (!e) return !1;
      let r = em(e),
        i = em(t);
      if (!r || !i) return !1;
      for (let e = 0; e < Math.max(r.length, i.length); e++) {
        let t = r[e] ?? 0,
          n = i[e] ?? 0;
        if (t !== n) return t > n;
      }
      return !1;
    }(e)) return !0;
    ed?.(!1), ed = null, await ey(r), ef.getState().show({
      fileVersion: e,
      name: t,
      mode: r
    });
    let i = await new Promise(e => {
      ed = e;
    });
    return await eb(i), i;
  }
  e.s(["ProjectLoadCancelled", 0, eh, "confirmFutureVersionLoad", 0, ev, "isProjectLoadCancelled", 0, function (e) {
    return e instanceof Error && "ProjectLoadCancelled" === e.name;
  }, "respondToFutureVersionPrompt", 0, function (e) {
    let t = ed;
    ed = null, ef.getState().dismiss(), t?.(e);
  }, "useFutureVersionPrompt", 0, ef], 4755);
  let eE = new Uint8Array([65, 78, 73, 77, 79, 73, 65, 1]),
    ex = eE.length + 1 + 1 + 12,
    eA = null;
  function eS() {
    let e = globalThis.crypto;
    if (!e?.subtle) throw Error("Secure cryptography is unavailable in this environment, so Animoia project files cannot be read or written.");
    return e.subtle;
  }
  function ej() {
    return eA || (eA = (async () => {
      let e = new TextEncoder(),
        t = await eS().importKey("raw", e.encode("animoia.project.container/v1/V0dTKq3mZ8xJ4fLpR7nHcB2yE5sA9uWi"), "HKDF", !1, ["deriveKey"]);
      return eS().deriveKey({
        name: "HKDF",
        hash: "SHA-256",
        salt: e.encode("animoia.moia.container.salt.v1"),
        info: e.encode("moia-file-encryption-key")
      }, t, {
        name: "AES-GCM",
        length: 256
      }, !1, ["encrypt", "decrypt"]);
    })().catch(e => {
      throw eA = null, e;
    })), eA;
  }
  function eU(e) {
    return e.slice().buffer;
  }
  async function ek(e) {
    if ("u" < typeof CompressionStream) return null;
    try {
      let t = new Blob([eU(e)]).stream().pipeThrough(new CompressionStream("gzip"));
      return new Uint8Array(await new Response(t).arrayBuffer());
    } catch {
      return null;
    }
  }
  async function eR(e) {
    if ("u" < typeof DecompressionStream) throw Error("This build cannot decompress Animoia project files.");
    let t = new Blob([eU(e)]).stream().pipeThrough(new DecompressionStream("gzip"));
    return new Uint8Array(await new Response(t).arrayBuffer());
  }
  async function eT(e) {
    let t = await ej(),
      r = new TextEncoder().encode(e),
      i = await ek(r),
      n = new Uint8Array(12);
    crypto.getRandomValues(n);
    let a = new Uint8Array(ex);
    a.set(eE, 0), a[eE.length] = 1, a[eE.length + 1] = +!!i, a.set(n, eE.length + 2);
    let o = new Uint8Array(await eS().encrypt({
        name: "AES-GCM",
        iv: n,
        additionalData: eU(a)
      }, t, eU(i ?? r))),
      s = new Uint8Array(a.length + o.length);
    return s.set(a, 0), s.set(o, a.length), s;
  }
  async function eI(e) {
    let t;
    if (!function (e) {
      if (e.length < ex) return !1;
      for (let t = 0; t < eE.length; t++) if (e[t] !== eE[t]) return !1;
      return !0;
    }(e)) throw Error("Not a valid Animoia project file.");
    let r = e[eE.length];
    if (1 !== r) throw Error(`This project file was written by a different version of Animoia (format ${r}) and cannot be opened.`);
    let i = e[eE.length + 1],
      n = e.subarray(0, ex),
      a = e.subarray(eE.length + 2, ex),
      o = e.subarray(ex);
    try {
      t = new Uint8Array(await eS().decrypt({
        name: "AES-GCM",
        iv: eU(a),
        additionalData: eU(n)
      }, await ej(), eU(o)));
    } catch {
      throw Error("This project file is damaged or incomplete and could not be opened.");
    }
    try {
      let e = (1 & i) != 0 ? await eR(t) : t;
      return new TextDecoder().decode(e);
    } catch {
      throw Error("This project file is damaged and could not be decompressed.");
    }
  }
  function eP(e) {
    return Error(`“${e}” is too large to embed in this project. The project was not saved. Link the media from disk in the desktop app or use a smaller file.`);
  }
  async function eF(e, t, r) {
    let i = e.stream().pipeThrough(new CompressionStream("gzip")).getReader(),
      n = [],
      a = 0;
    try {
      for (;;) {
        let {
          done: e,
          value: o
        } = await i.read();
        if (e) break;
        if ((a += o.byteLength) > t) throw eP(r);
        n.push(o);
      }
      return new Blob(n);
    } catch (e) {
      throw await i.cancel().catch(() => {}), e;
    } finally {
      i.releaseLock();
    }
  }
  async function eM(e, t, r = 0x3000000) {
    let i,
      n = 3 * Math.floor(r / 4);
    if (n <= 0 && e.size > 0) throw eP(t);
    let a = e;
    if (e.size >= 1048576 && "u" > typeof CompressionStream) {
      let r = await eF(e, n, t);
      r.size < e.size && (a = r, i = "gzip");
    }
    if (a.size > n) throw eP(t);
    let o = [];
    for (let e = 0; e < a.size; e += 49152) {
      let t = new Uint8Array(await a.slice(e, e + 49152).arrayBuffer());
      o.push(btoa(String.fromCharCode(...t)));
    }
    return {
      mime: e.type,
      data: o.join(""),
      ...(i ? {
        compression: i,
        originalSize: e.size
      } : {})
    };
  }
  async function eL(e) {
    if (void 0 !== e.compression && "gzip" !== e.compression) throw Error("This project uses an unsupported media compression format.");
    let t = [];
    for (let r = 0; r < e.data.length; r += 65536) {
      let i = atob(e.data.slice(r, r + 65536)),
        n = new Uint8Array(i.length);
      for (let e = 0; e < i.length; e++) n[e] = i.charCodeAt(e);
      t.push(n);
    }
    let r = e.mime || "application/octet-stream",
      i = new Blob(t, {
        type: r
      });
    if (!e.compression) return i;
    if ("u" < typeof DecompressionStream) throw Error("This build cannot decompress embedded project media.");
    if (!Number.isSafeInteger(e.originalSize) || e.originalSize < 0) throw Error("The embedded media size is invalid.");
    let n = 0,
      a = i.stream().pipeThrough(new DecompressionStream("gzip")).pipeThrough(new TransformStream({
        transform(t, r) {
          if ((n += t.byteLength) > e.originalSize) throw Error("The embedded media size is incorrect.");
          r.enqueue(t);
        }
      })),
      o = await new Response(a).blob();
    if (o.size !== e.originalSize) throw Error("The embedded media is incomplete.");
    return o.slice(0, o.size, r);
  }
  let eB = "animoia-project";
  function ez(e) {
    for (let t of e.compositions) for (let e of t.layers) e.effects?.length && (e.effects = (0, es.groupEffects)(e.effects)), "precomp" !== e.type || void 0 === e.continuousRaster && (e.continuousRaster = !1 === e.rasterize, delete e.rasterize);
    return !function (e) {
      for (let t of e.compositions) for (let r of t.layers) {
        let i = r.props;
        if ("video" !== i.type) continue;
        let n = i.video.tracking;
        if (!n || n.sourceSize) continue;
        let a = e.assets.find(e => e.id === i.video.assetId);
        if (!a || !(a.width > 0) || !(a.height > 0)) continue;
        n.sourceSize = {
          x: a.width,
          y: a.height
        };
        let o = {
          x: a.width / 2,
          y: a.height / 2
        };
        for (let e of t.layers) {
          if (e.parentId !== r.id || !e.parentTrackerId) continue;
          let t = e.transform.position;
          for (let e of ((0, el.isVec2)(t.value) && (t.value = {
            x: t.value.x + o.x,
            y: t.value.y + o.y
          }), t.keyframes)) (0, el.isVec2)(e.value) && (e.value = {
            x: e.value.x + o.x,
            y: e.value.y + o.y
          });
        }
      }
    }(e), (0, eu.clampAllLayersToSources)(e), e;
  }
  function eC(e) {
    return {
      ...e,
      assets: e.assets.map(({
        objectUrl: e,
        ...t
      }) => t)
    };
  }
  async function eO(e) {
    await u(eB, eC(e));
  }
  async function eq() {
    let e = await l(eB);
    return e ? ez({
      ...e,
      assets: await ei(e.assets)
    }) : null;
  }
  async function e$() {
    try {
      return (await s()("readonly", store => o(store.getKey(eB)))) !== undefined;
    } catch {
      return !1;
    }
  }
  let eD = "application/vnd.animoia.project";
  async function eX(e, {
    embedAllMedia: t = !1,
    sequenceRefs: r,
    requireAllMedia = false
  } = {}) {
    let i = eC(e);
    i.appVersion = ec.APP_VERSION;
    let n = {},
      a = 0x3000000,
      o = {},
      s = "animoia" in window && !t;
    for (let l of e.assets) {
      let e = r?.[l.id];
      if (e && l.sequence) {
        let t = i.assets.find(e => e.id === l.id);
        t?.sequence && (t.sequence = {
          ...t.sequence,
          ...e
        });
        continue;
      }
      if (s && l.filePath && !l.modMicrophoneRecording && !l.sequence && !l.vector) {
        let e = await et(l.id);
        o[l.id] = {
          path: l.filePath,
          mime: e?.type ?? ""
        };
        continue;
      }
      if (s && S(l)) continue;
      let u = await et(l.id);
      if (!u && l.modMicrophoneRecording) throw Error(`Recorded audio “${l.name}” is missing from the project media store. The project was not saved.`);
      if (!u && t && l.sequence && S(l)) {
        u = (await j(S(l), l.sequence.mime))?.blob;
      }
      if (!u && t && l.filePath && !l.sequence) {
        let e = await w(l.filePath);
        e && (u = new Blob([e], {
          type: "application/octet-stream"
        }));
      }
      if (!u && requireAllMedia) throw Error(`“${l.name}” is offline. Relink it before saving this asset.`);
      if (u) {
        // Recorded audio lives inside the project, including takes larger than the linked-media embed budget.
        let e = await eM(u, l.name, l.modMicrophoneRecording ? Math.max(a, Math.ceil((u.size * 1.01 + 65536) / 3) * 4) : a);
        n[l.id] = e;
        if (!l.modMicrophoneRecording) a -= e.data.length;
      }
    }
    return i.media = n, Object.keys(o).length > 0 && (i.mediaPaths = o), eT(JSON.stringify(i));
  }
  async function eN(e, t) {
    let r = new Blob([(await eX(e)).slice().buffer], {
        type: eD
      }),
      i = t ?? `${e.name.replace(/[^\w-]+/g, "-").toLowerCase() || "project"}.moia`,
      n = window.showSaveFilePicker;
    if (n) try {
      let e = await n({
          suggestedName: i,
          types: [{
            description: "Animoia project",
            accept: {
              [eD]: [".moia"]
            }
          }]
        }),
        t = await e.createWritable();
      return await t.write(r), await t.close(), !0;
    } catch (e) {
      if (e instanceof DOMException && "AbortError" === e.name) return !1;
    }
    let a = URL.createObjectURL(r),
      o = document.createElement("a");
    return o.href = a, o.download = i, o.click(), URL.revokeObjectURL(a), !0;
  }
  async function eW(e) {
    return e_(new Uint8Array(await e.arrayBuffer()), {
      fileName: e.name,
      filePath: g(e) ?? void 0
    });
  }
  async function e_(e, {
    fileName: t,
    mode: r = "open",
    filePath: i,
    freshAssetIds = false
  } = {}) {
    let n;
    try {
      n = JSON.parse(await eI(e));
    } catch (e) {
      if (e instanceof Error && e.message) throw e;
      throw Error("The file could not be read — it is corrupted or not an Animoia project file.");
    }
    if (!n || "object" != typeof n || !Array.isArray(n.compositions)) throw Error("Not a valid Animoia project file");
    if (!n.compositions.every(e => e && "object" == typeof e && Array.isArray(e.layers))) throw Error("Project file has malformed compositions");
    if (!(await ev(n.appVersion, t ?? n.name ?? "This project", r))) throw new eh();
    try {
      let {
        media: e,
        mediaPaths: t,
        appVersion: r,
        ...a
      } = n;
      if (freshAssetIds) {
        const ids = new Map((a.assets ?? []).map(asset => [asset.id, "asset_" + crypto.randomUUID()]));
        const remap = media => Object.fromEntries(Object.entries(media ?? {}).filter(([id]) => ids.has(id)).map(([id, value]) => [ids.get(id), value]));
        e = remap(e);
        t = remap(t);
        for (const asset of a.assets ?? []) asset.id = ids.get(asset.id);
        for (const comp of a.compositions) for (const layer of comp.layers) {
          const props = layer.props?.[layer.props.type];
          if (ids.has(props?.assetId)) props.assetId = ids.get(props.assetId);
        }
      }
      if (e) for (let [t, r] of Object.entries(e)) await q(t, await eL(r));
      if (t) for (let [e, r] of Object.entries(t)) {
        let t = await w(r.path);
        t && (await q(e, new Blob([t], {
          type: r.mime || "application/octet-stream"
        })));
      }
      for (let t of a.assets ?? []) {
        let r = S(t);
        if (!r || !t.sequence || e?.[t.id]) continue;
        let n = A(r.dir, i);
        if (!n) continue;
        t.sequence.dir = n;
        let a = await j({
          dir: n,
          files: r.files
        }, t.sequence.mime);
        a && (t.sequence.sizes = a.sizes, await q(t.id, a.blob));
      }
      return ez({
        ...a,
        assets: await ei(a.assets ?? [])
      });
    } catch (e) {
      throw console.error("[persistence] project file parse failed:", e), Error("The project file appears to be damaged and could not be loaded.");
    }
  }
  e.s(["buildProjectFileBytes", 0, eX, "exportProjectFile", 0, eN, "hasSavedSession", 0, e$, "importProjectFile", 0, eW, "loadProject", 0, eq, "parseProjectFileBytes", 0, e_, "saveProject", 0, eO], 76176);
  let eV = (0, i.create)(e => ({
    error: null,
    show: t => e({
      error: t
    }),
    dismiss: () => e({
      error: null
    })
  }));
  function eG(e, t) {
    eV.getState().show({
      title: e,
      message: t
    });
  }
  e.s(["showErrorDialog", 0, eG, "useErrorDialog", 0, eV], 81561);
  let eH = (0, i.create)(() => ({
      active: !0,
      label: "Starting Up",
      progress: 0
    })),
    eK = {
      starting: 0,
      fonts: 1,
      session: 2,
      tasks: 3,
      finishing: 4
    },
    eZ = Object.keys(eK).length,
    eJ = 0;
  function eY(e, t, r = 0) {
    e1(t, eJ = Math.max(eJ, (e + Math.max(0, Math.min(1, r))) / eZ));
  }
  function eQ() {
    return window.animoia;
  }
  let e0 = 1;
  function e1(e, t = null) {
    eH.setState({
      active: !0,
      label: e,
      progress: t
    }), eQ()?.splashStatus?.(e, t);
  }
  function e2(e) {
    let t = e0 > 0;
    e0++, e1(e), t || eQ()?.splashShow?.();
  }
  function e3() {
    0 === e0 || --e0 > 0 || e7();
  }
  let e4 = !1,
    e8 = [],
    e6 = (0, i.create)(() => ({
      available: !1
    }));
  async function e5() {
    e2("Restoring Last Session");
    let e = null;
    try {
      e = await eq();
    } catch (e) {
      return console.error("[boot] session restore failed:", e), e3(), eG("Could not restore last session", "The autosaved project data could not be read — it may be corrupted. Your current project is unchanged, and project files you saved to disk are unaffected."), !1;
    }
    if (!e) return e6.setState({
      available: !1
    }), e3(), !1;
    e1("Loading Project Assets");
    try {
      ea(e), n.useEditor.getState().setProject(e);
    } catch (e) {
      return console.error("[boot] restored project could not be applied:", e), e3(), eG("Could not restore last session", "The autosaved project appears to be damaged and could not be opened. Your current project is unchanged."), !1;
    }
    e6.setState({
      available: !1
    });
    try {
      await to(e);
    } finally {
      e3();
    }
    return !0;
  }
  function e7() {
    eH.setState({
      active: !1,
      progress: 1
    }), eQ()?.bootDone?.();
  }
  let e9 = e => new Promise(t => setTimeout(t, e));
  async function te(e = e1) {
    let t = () => f.useBackgroundTasks.getState().tasks;
    if (0 === t().length) return;
    let r = () => {
      let [r, ...i] = t();
      if (!r) return;
      let n = i.length > 0 ? ` (+${i.length} more)` : "";
      e(`${r.label}${n}`, r.progress);
    };
    r(), await new Promise(e => {
      let i = f.useBackgroundTasks.subscribe(() => {
        if (0 === t().length) {
          i(), e();
          return;
        }
        r();
      });
      0 === t().length && (i(), e());
    });
  }
  async function tt(e = e1) {
    for (;;) if (await te(e), await e9(150), 0 === f.useBackgroundTasks.getState().tasks.length) return;
  }
  async function ti() {
    try {
      await eo(tt((label, progress) => eY(eK.tasks, label, progress ?? 0)), "startup tasks", 20000);
    } catch (error) {
      console.error("[boot] waiting for startup tasks:", error, f.useBackgroundTasks.getState().tasks.map(task => task.label));
    }
    eY(eK.finishing, "Finishing Startup", 1);
  }
  function tn(e) {
    return e.assets.filter(e => e.objectUrl && ("audio" === e.type || "video" === e.type && !1 !== e.hasAudio));
  }
  async function ta(e, t) {
    let r = tn(e),
      i = 0;
    for (let e of (t?.(0, r.length), r)) await (0, a.preloadWaveformPeaks)(e.id, e.objectUrl), t?.(++i, r.length);
  }
  async function to(e) {
    let t = tn(e).length > 0;
    if (t || 0 !== f.useBackgroundTasks.getState().tasks.length) {
      e2("Generating Audio Waveforms");
      try {
        t && (e1("Generating Audio Waveforms", 0), await ta(e, (e, t) => e1(`Generating Audio Waveforms (${e}/${t})`, t > 0 ? e / t : null))), await tt();
      } finally {
        e3();
      }
    }
  }
  let ts = !1;
  e.s(["beginBlockingLoad", 0, function (e) {
    e2(e);
  }, "blockingWaveformLoad", 0, to, "endBlockingLoad", 0, function () {
    e3();
  }, "restoreLastSession", 0, e5, "resumeBootScreen", 0, function (e, t) {
    if (e <= 0) return;
    let r = e0 > 0;
    e0 += e, void 0 !== t && (e1(t), r || eQ()?.splashShow?.());
  }, "suspendBootScreen", 0, function () {
    let e = e0;
    return 0 === e ? 0 : (e0 = 0, e7(), e);
  }, "useAppBoot", 0, function () {
    (0, r.useEffect)(() => {
      if (ts) return;
      ts = !0;
      let e = null;
      (async () => {
        try {
          eY(eK.fonts, "Loading Fonts");
          const sessionAvailable = eo(e$(), "session check", 4000).catch(error => {
            console.error("[boot] could not check for a previous session:", error);
            return false;
          });
          try {
            await eo(document.fonts.ready, "font loading", 4e3);
          } catch {}
          eY(eK.session, "Checking For Previous Session");
          e6.setState({ available: await sessionAvailable });
          await ti();
        } catch (e) {
          console.error("[boot] startup failed:", e);
        } finally {
          e3(), function () {
            if (!e4) for (let e of (e4 = !0, e8.splice(0))) e();
          }();
        }
        let t = n.useEditor.getState().docVersion;
        n.useEditor.subscribe(r => {
          if (r.docVersion !== t) {
            if ((0, n.isHoverPreviewActive)()) {
              e && clearTimeout(e);
              return;
            }
            e && clearTimeout(e), e = setTimeout(() => {
              t = n.useEditor.getState().docVersion, eO(n.useEditor.getState().project).catch(e => console.error("[persistence] save failed:", e));
            }, 800);
          }
        });
      })();
    }, []);
  }, "useBootScreen", 0, eH, "useRestorableSession", 0, e6, "whenStartupSettled", 0, function () {
    return e4 ? Promise.resolve() : new Promise(e => {
      e8.push(e);
    });
  }], 50810);
}
