// Recovered factory; IDs 14193. Original names not inferred.
// Bundle: out/_next/static/chunks/0zfxl78s68xfj.js
e => {
  "use strict";

  e.s(["BlobSource", () => u, "CustomPathedSource", () => d, "DEFAULT_MAX_READ_POSITION", () => s, "DEFAULT_MIN_READ_POSITION", () => a, "PathedSource", () => l, "ReadableStreamSource", () => b, "Source", () => n, "SourceRef", () => o, "UrlSource", () => m, "sourceRequestsAreEqual", () => c]);
  var t = e.i(60514),
    r = e.i(18186),
    i = e.i(11731);
  (0, t.polyfillSymbolDispose)();
  let a = 0,
    s = 1 / 0;
  "u" > typeof FinalizationRegistry && new FinalizationRegistry(e => {
    e();
  });
  class n extends t.EventEmitter {
    constructor() {
      super(), this._disposed = !1, this._refCount = 0, this._usedForHls = !1, this._refFinalizationRegistry = null, this._sizePromise = null, this.onread = null, "u" > typeof FinalizationRegistry && (this._refFinalizationRegistry = new FinalizationRegistry(e => {
        e._decrementRefCount();
      }));
    }
    async getSizeOrNull() {
      if (this._disposed) throw new r.InputDisposedError();
      return this._sizePromise ??= (async () => {
        let e = this._getFileSize();
        return void 0 !== e || (await this._read(0, 1, a, s), e = this._getFileSize(), (0, t.assert)(void 0 !== e)), e;
      })();
    }
    async getSize() {
      if (this._disposed) throw new r.InputDisposedError();
      let e = await this.getSizeOrNull();
      if (null === e) throw Error("Cannot determine the size of an unsized source.");
      return e;
    }
    slice(e, t) {
      if (!Number.isInteger(e) || e < 0) throw TypeError("offset must be a non-negative integer.");
      if (void 0 !== t && (!Number.isInteger(t) || t < 0)) throw TypeError("length, when provided, must be a non-negative integer.");
      return new A(this, e, t);
    }
    _dispatchRead(e, t) {
      this.onread?.(e, t), this._emit("read", {
        start: e,
        end: t
      });
    }
    ref() {
      return new o(this);
    }
    _incrementRefCount() {
      this._refCount++;
    }
    _decrementRefCount() {
      this._refCount--, 0 === this._refCount && (this._dispose(), this._disposed = !0);
    }
  }
  class o {
    constructor(e) {
      if (this._freed = !1, e._disposed) throw Error("Cannot ref a disposed source.");
      e._incrementRefCount(), e._refFinalizationRegistry?.register(this, e, this), this._source = e;
    }
    get source() {
      if (!this._source) throw Error("Can't get source; ref has already been freed.");
      return this._source;
    }
    get freed() {
      return this._freed;
    }
    free() {
      if (this._freed) throw Error("Illegal operation: double free on SourceRef.");
      let e = this.source;
      (0, t.assert)(e._refCount > 0), e._decrementRefCount(), e._refFinalizationRegistry?.unregister(this), this._freed = !0, this._source = null;
    }
    [Symbol.dispose]() {
      this.freed || this.free();
    }
  }
  class l extends n {
    constructor(e, t) {
      if ("string" != typeof e) throw TypeError("rootPath must be a string.");
      if ("function" != typeof t) throw TypeError("requestHandler must be a function.");
      super(), this.rootPath = e, this.requestHandler = t;
    }
    _resolveRequest(e) {
      let t = this.requestHandler(e),
        r = e => {
          if (!(e instanceof n || e instanceof o)) throw TypeError("requestHandler must return or resolve to a Source or SourceRef.");
          let t = e instanceof n ? e.ref() : e;
          return t.source._usedForHls ||= this._usedForHls, t;
        };
      return t instanceof Promise ? t.then(r) : r(t);
    }
  }
  let c = (e, t) => e.path === t.path;
  class d extends l {
    constructor() {
      super(...arguments), this._root = null, this._rootRequest = null;
    }
    _read(e, r, i, a) {
      if (!this._root) {
        if (!this._rootRequest) {
          let e = this._resolveRequest({
              path: this.rootPath,
              isRoot: !0
            }),
            r = e => {
              let t = e instanceof n ? e.ref() : e;
              return this._root = t, this._rootRequest = null, t;
            };
          e instanceof Promise ? this._rootRequest = e.then(r) : (r(e), (0, t.assert)(this._root));
        }
        if (this._rootRequest) return this._rootRequest.then(t => t.source._read(e, r, i, a));
      }
      return this._root.source._read(e, r, i, a);
    }
    _getFileSize() {
      if (this._root) return this._root.source._getFileSize();
    }
    _dispose() {
      this._root ? this._root.free() : this._rootRequest && this._rootRequest.then(e => e.free());
    }
  }
  class u extends n {
    constructor(e, r = {}) {
      if (!(e instanceof Blob)) throw TypeError("blob must be a Blob.");
      if (!r || "object" != typeof r) throw TypeError("options must be an object.");
      if (void 0 !== r.maxCacheSize && (!(0, t.isNumber)(r.maxCacheSize) || r.maxCacheSize < 0)) throw TypeError("options.maxCacheSize, when provided, must be a non-negative number.");
      if (void 0 !== r.useStreamReader && "boolean" != typeof r.useStreamReader) throw TypeError("options.useStreamReader, when provided, must be a boolean.");
      super(), this._readers = new WeakMap(), this._blob = e, this._options = r, this._orchestrator = new y({
        maxCacheSize: r.maxCacheSize ?? 8388608,
        maxWorkerCount: 4,
        runWorker: this._runWorker.bind(this),
        prefetchProfile: k.fileSystem
      }), this._orchestrator.fileSize = e.size;
    }
    _getFileSize() {
      return this._orchestrator.fileSize;
    }
    _read(e, t, r, i) {
      return this._orchestrator.read(e, t, r, i);
    }
    async _runWorker(e) {
      (0, t.assert)(e.strictTarget);
      let r = this._readers.get(e);
      for (void 0 === r && (r = "stream" in this._blob && !(0, t.isWebKit)() && !1 !== this._options.useStreamReader ? this._blob.slice(e.currentPos).stream().getReader() : null, this._readers.set(e, r)); e.currentPos < e.targetPos && !e.aborted;) if (r) {
        let {
          done: t,
          value: i
        } = await r.read();
        if (t) throw this._orchestrator.onWorkerFinished(e), Error("Blob reader stopped unexpectedly before all requested data was read.");
        if (e.aborted) break;
        this._dispatchRead(e.currentPos, e.currentPos + i.length), this._orchestrator.supplyWorkerData(e, i);
      } else {
        let t = await this._blob.slice(e.currentPos, e.targetPos).arrayBuffer();
        if (e.aborted) break;
        this._dispatchRead(e.currentPos, e.currentPos + t.byteLength), this._orchestrator.supplyWorkerData(e, new Uint8Array(t));
      }
      this._orchestrator.signalWorkerStoppedRunning(e), e.aborted && (await r?.cancel());
    }
    _dispose() {
      this._orchestrator.dispose();
    }
  }
  let h = (e, t, r) => {
      if (t instanceof Error && (t.message.includes("Failed to fetch") || t.message.includes("Load failed") || t.message.includes("NetworkError when attempting to fetch resource")) && "u" > typeof window) {
        let e = null;
        try {
          "u" > typeof window && void 0 !== window.location && (e = new URL(r instanceof Request ? r.url : r, window.location.href).origin);
        } catch {}
        if (("u" < typeof navigator || "boolean" != typeof navigator.onLine || navigator.onLine) && null !== e && e !== window.location.origin) return i.Logging._warn("Request will not be retried because a CORS error was suspected due to different origins. You can modify this behavior by providing your own function for the 'getRetryDelay' option."), null;
      }
      return Math.min(2 ** (e - 2), 16);
    },
    f = new Set();
  class m extends l {
    constructor(e, r = {}) {
      if ("string" != typeof e && !(e instanceof URL) && !("u" > typeof Request && e instanceof Request)) throw TypeError("url must be a string, URL or Request.");
      if (!r || "object" != typeof r) throw TypeError("options must be an object.");
      if (void 0 !== r.requestInit && (!r.requestInit || "object" != typeof r.requestInit)) throw TypeError("options.requestInit, when provided, must be an object.");
      if (void 0 !== r.getRetryDelay && "function" != typeof r.getRetryDelay) throw TypeError("options.getRetryDelay, when provided, must be a function.");
      if (void 0 !== r.maxCacheSize && (!(0, t.isNumber)(r.maxCacheSize) || r.maxCacheSize < 0)) throw TypeError("options.maxCacheSize, when provided, must be a non-negative number.");
      if (void 0 !== r.parallelism && (!Number.isInteger(r.parallelism) || r.parallelism < 1)) throw TypeError("options.parallelism, when provided, must be a positive number.");
      if (void 0 !== r.fetchFn && "function" != typeof r.fetchFn) throw TypeError("options.fetchFn, when provided, must be a function.");
      super(e instanceof Request ? e.url : e instanceof URL ? e.href : e, e => new m(e.path, this._options)), this._offset = 0, this._length = null, this._fileSizeDetermined = !1, this._sequentialBacking = null, this._url = e, this._options = r, this._getRetryDelay = r.getRetryDelay ?? h, this._requestInit = {
        ...r.requestInit
      };
      let i = null;
      if (r.requestInit?.headers) {
        const e = {
            ...(0, t.normalizeHeaders)(r.requestInit.headers)
          },
          a = Object.keys(e).find(e => "range" === e.toLowerCase());
        void 0 !== a && (i = e[a], delete e[a], this._requestInit.headers = e);
      }
      if (e instanceof Request) {
        const t = e.headers.get("Range");
        if (null !== t) {
          i ??= t;
          const r = new Request(e);
          r.headers.delete("Range"), this._url = r;
        }
      }
      if (null !== i) {
        const e = g(i);
        e && (this._offset = e.offset, this._length = e.length);
      }
      this._orchestrator = new y({
        maxCacheSize: r.maxCacheSize ?? 0x4000000,
        maxWorkerCount: r.parallelism ?? 2,
        runWorker: this._runWorker.bind(this),
        prefetchProfile: k.network
      });
    }
    _getFileSize() {
      if (!this._fileSizeDetermined) return null !== this._length ? this._length : void 0;
      let e = this._sequentialBacking ? this._sequentialBacking._endIndex : this._orchestrator.fileSize;
      return null === e ? null !== this._length ? this._length : null : (0, t.clamp)(e - this._offset, 0, this._length ?? 1 / 0);
    }
    _read(e, t, r, i) {
      if (null !== this._length && t > this._length) return null;
      let a = this._offset,
        s = this._sequentialBacking ? this._sequentialBacking._read(a + e, a + t) : this._orchestrator.read(a + e, a + t, Math.max(a + r, a), a + Math.min(i, this._length ?? 1 / 0)),
        n = e => e ? (e.offset -= this._offset, e) : null;
      return s instanceof Promise ? s.then(n) : n(s);
    }
    async _runWorker(e) {
      for (;;) {
        let r = new AbortController(),
          a = await (0, t.retriedFetch)(this._options.fetchFn ?? fetch, this._url, (0, t.mergeRequestInit)(this._requestInit, {
            headers: {
              Range: `bytes=${e.currentPos}-`
            },
            signal: r.signal
          }), this._getRetryDelay, () => this._disposed);
        if (!a.ok) throw Error(`Error fetching ${String(this._url)}: ${a.status} ${a.statusText}`);
        a.redirected && (this.rootPath = a.url);
        e: if (null === this._orchestrator.fileSize) {
          let t = a.headers.get("Content-Range");
          if (t) {
            let e = /\/(\d+)/.exec(t);
            if (e) {
              this._orchestrator.supplyFileSize(Number(e[1]));
              break e;
            }
          }
          let r = a.headers.get("Content-Length");
          if (r) {
            let t = 206 === a.status ? e.currentPos : 0;
            this._orchestrator.supplyFileSize(t + Number(r));
          }
        }
        if (this._fileSizeDetermined = !0, !a.body) throw Error("Missing HTTP response body stream. The used fetch function must provide the response body as a ReadableStream.");
        if (206 !== a.status) {
          if (this._sequentialBacking) return void a.body.cancel();
          if (!this._usedForHls) {
            let e = new URL(this._url instanceof Request ? this._url.url : this._url, "u" > typeof window ? window.location.href : void 0);
            "null" === e.origin || e.pathname.endsWith(".m3u8") || e.pathname.endsWith(".m3u") || f.has(e.origin) || (i.Logging._warn(`HTTP server (origin ${e.origin}) did not respond to a range request with 206 Partial Content, meaning the resource will now be streamed sequentially, with old data being evicted from the cache. Reads into evicted regions will throw. To enable efficient media file streaming across a network, please make sure your server supports range requests. Alternatively, set maxCacheSize to Infinity in the UrlSource options to keep the entire resource in memory.`), f.add(e.origin));
          }
          this._transitionToSequentialMode(a.body);
          return;
        }
        let s = a.body.getReader();
        for (;;) {
          let a;
          if (e.currentPos >= e.targetPos || e.aborted) {
            r.abort(), this._orchestrator.signalWorkerStoppedRunning(e);
            return;
          }
          try {
            a = await s.read();
          } catch (r) {
            if (this._disposed) throw r;
            let e = this._getRetryDelay(1, r, this._url);
            if (null !== e) {
              i.Logging._error("Error while reading response stream. Attempting to resume.", r), await (0, t.wait)(1e3 * e);
              break;
            }
            throw r;
          }
          if (e.aborted) continue;
          let {
            done: n,
            value: o
          } = a;
          if (n) {
            if (e.currentPos >= e.targetPos || !e.strictTarget) return void this._orchestrator.onWorkerFinished(e);
            break;
          }
          this._dispatchRead(e.currentPos, e.currentPos + o.length), this._orchestrator.supplyWorkerData(e, o);
        }
      }
    }
    _transitionToSequentialMode(e) {
      let r = e.getReader(),
        a = 0,
        s = 0,
        n = new b(new ReadableStream({
          pull: async e => {
            for (;;) {
              let n;
              try {
                n = await r.read();
              } catch (o) {
                if (this._disposed) throw o;
                let e = this._getRetryDelay(1, o, this._url);
                if (null === e) throw o;
                i.Logging._error("Error while reading response stream. Attempting to resume.", o), await (0, t.wait)(1e3 * e);
                let n = await (0, t.retriedFetch)(this._options.fetchFn ?? fetch, this._url, (0, t.mergeRequestInit)(this._requestInit, {
                  headers: {
                    Range: `bytes=${a}-`
                  }
                }), this._getRetryDelay, () => this._disposed);
                if (!n.ok) throw Error(`Error fetching ${String(this._url)}: ${n.status} ${n.statusText}`);
                if (!n.body) throw Error("Missing HTTP response body stream. The used fetch function must provide the response body as a ReadableStream.");
                r = n.body.getReader(), s = 206 === n.status ? 0 : a;
                continue;
              }
              if (n.done) return void e.close();
              let o = n.value;
              if (s > 0) {
                let e = Math.min(s, o.length);
                s -= e, o = o.subarray(e);
              }
              if (0 !== o.length) {
                a += o.length, e.enqueue(o);
                return;
              }
            }
          },
          cancel: () => r.cancel()
        }), {
          maxCacheSize: this._orchestrator.options.maxCacheSize
        });
      n._endIndex = this._orchestrator.fileSize, n._cacheMissErrorMessage = "Attempted to read data from an already-evicted part of the cache. Because the HTTP server did not honor the range request, data can only be read sequentially, with old data being evicted from the cache. To fix this issue, either ensure your server responds to range requests with 206 Partial Content, or set maxCacheSize to Infinity in the UrlSource options. Note that the latter will store the entire file in the cache if needed, no matter how large.", n.on("read", ({
        start: e,
        end: t
      }) => this._dispatchRead(e, t)), this._sequentialBacking = n;
      let o = new Set();
      for (let e of this._orchestrator.workers) {
        for (let t of e.pendingSlices) o.add(t);
        e.aborted = !0, e.pendingSlices.length = 0;
      }
      for (let e of this._orchestrator.queuedReads) for (let t of e.pendingSlices) o.add(t);
      for (let e of (this._orchestrator.workers.length = 0, this._orchestrator.queuedReads.length = 0, o)) {
        let r = n._read(e.start, e.start + e.bytes.length);
        r instanceof Promise ? r.then(r => {
          r ? ((0, t.assert)(r.offset === e.start), e.resolve(r.bytes)) : e.resolve(null);
        }, t => e.reject(t)) : ((0, t.assert)(null === r), e.resolve(null));
      }
    }
    _dispose() {
      this._orchestrator.dispose(), this._sequentialBacking && (this._sequentialBacking._disposed = !0, this._sequentialBacking._dispose());
    }
  }
  let p = /^bytes=(\d+)-(\d*)$/,
    g = e => {
      let t = p.exec(e.trim());
      if (!t) return null;
      let r = Number(t[1]),
        i = "" === t[2] ? null : Number(t[2]);
      return null !== i && i < r ? null : {
        offset: r,
        length: null !== i ? i - r + 1 : null
      };
    };
  class b extends n {
    constructor(e, r = {}) {
      if (!(e instanceof ReadableStream)) throw TypeError("stream must be a ReadableStream.");
      if (!r || "object" != typeof r) throw TypeError("options must be an object.");
      if (void 0 !== r.maxCacheSize && (!(0, t.isNumber)(r.maxCacheSize) || r.maxCacheSize < 0)) throw TypeError("options.maxCacheSize, when provided, must be a non-negative number.");
      super(), this._reader = null, this._cache = [], this._pendingSlices = [], this._currentIndex = 0, this._targetIndex = 0, this._maxRequestedIndex = 0, this._endIndex = null, this._pulling = !1, this._cacheMissErrorMessage = "Attempted to read data from an already-evicted part of the cache. With ReadableStreamSource, you must access the data more sequentially or increase the size of its cache.", this._stream = e, this._maxCacheSize = r.maxCacheSize ?? 0x2000000;
    }
    _getFileSize() {
      return this._endIndex;
    }
    _read(e, r) {
      if (null !== this._endIndex && r > this._endIndex) return null;
      this._maxRequestedIndex = Math.max(this._maxRequestedIndex, r);
      let i = (0, t.binarySearchLessOrEqual)(this._cache, e, e => e.start),
        a = -1 !== i ? this._cache[i] : null;
      if (a && a.start <= e && r <= a.end) return {
        bytes: a.bytes,
        view: a.view,
        offset: a.start
      };
      let s = e,
        n = new Uint8Array(r - e);
      if (-1 !== i) for (let t = i; t < this._cache.length; t++) {
        let i = this._cache[t];
        if (i.start >= r) break;
        let a = Math.max(e, i.start);
        a > s && this._throwDueToCacheMiss();
        let o = Math.min(r, i.end);
        a < o && (n.set(i.bytes.subarray(a - i.start, o - i.start), a - e), s = o);
      }
      if (s === r) return {
        bytes: n,
        view: (0, t.toDataView)(n),
        offset: e
      };
      this._currentIndex > s && this._throwDueToCacheMiss();
      let {
        promise: o,
        resolve: l,
        reject: c
      } = (0, t.promiseWithResolvers)();
      return this._pendingSlices.push({
        start: e,
        end: r,
        bytes: n,
        resolve: l,
        reject: c
      }), this._targetIndex = Math.max(this._targetIndex, r), this._pulling || (this._pulling = !0, this._pull().catch(e => {
        if (this._pulling = !1, this._pendingSlices.length > 0) this._pendingSlices.forEach(t => t.reject(e)), this._pendingSlices.length = 0;else throw e;
      })), o;
    }
    _throwDueToCacheMiss() {
      throw Error(this._cacheMissErrorMessage);
    }
    async _pull() {
      for (this._reader ??= this._stream.getReader(); this._currentIndex < this._targetIndex && !this._disposed;) {
        let {
          done: e,
          value: r
        } = await this._reader.read();
        if (e) {
          for (let e of this._pendingSlices) e.resolve(null);
          this._pendingSlices.length = 0, this._endIndex = this._currentIndex;
          break;
        }
        let i = this._currentIndex,
          a = this._currentIndex + r.byteLength;
        this._dispatchRead(i, a);
        for (let e = 0; e < this._pendingSlices.length; e++) {
          let s = this._pendingSlices[e],
            n = Math.max(i, s.start),
            o = Math.min(a, s.end);
          n < o && (s.bytes.set(r.subarray(n - i, o - i), n - s.start), o === s.end && (s.resolve({
            bytes: s.bytes,
            view: (0, t.toDataView)(s.bytes),
            offset: s.start
          }), this._pendingSlices.splice(e, 1), e--));
        }
        for (this._cache.push({
          start: i,
          end: a,
          bytes: r,
          view: (0, t.toDataView)(r),
          age: 0
        }); this._cache.length > 0;) {
          let e = this._cache[0];
          if (this._maxRequestedIndex - e.end <= this._maxCacheSize) break;
          this._cache.shift();
        }
        this._currentIndex += r.byteLength;
      }
      this._pulling = !1;
    }
    _dispose() {
      for (let e of this._pendingSlices) e.reject(new r.InputDisposedError());
      this._pendingSlices.length = 0, this._cache.length = 0, this._reader?.cancel();
    }
  }
  let k = {
    fileSystem: (e, t) => ({
      start: e = 65536 * Math.floor((e - 65536) / 65536),
      end: t = 65536 * Math.ceil((t + 65536) / 65536)
    }),
    network: (e, r, i) => {
      for (let a of (e = Math.max(0, 65536 * Math.floor((e - 65536) / 65536)), i)) {
        let i = Math.max((a.startPos + a.targetPos) / 2, a.targetPos - 8388608);
        if ((0, t.closedIntervalsOverlap)(e, r, i, a.targetPos)) {
          let e = a.targetPos - a.startPos,
            t = 8388608 * Math.ceil((e + 1) / 8388608),
            i = Math.min(2 ** Math.ceil(Math.log2(e + 1)), t);
          r = Math.max(r, a.startPos + i);
        }
      }
      return r = Math.max(r, e + 524288), {
        start: e,
        end: r
      };
    }
  };
  class y {
    constructor(e) {
      this.options = e, this.fileSize = null, this.nextAge = 0, this.workers = [], this.cache = [], this.currentCacheSize = 0, this.disposed = !1, this.queuedReads = [];
    }
    read(e, r, i, a) {
      (0, t.assert)(!this.disposed);
      let s = this.options.prefetchProfile(e, r, this.workers),
        n = Math.max(s.start, i),
        o = Math.min(s.end, this.fileSize ?? 1 / 0, a);
      (0, t.assert)(n <= e && r <= o);
      let l = null,
        c = (0, t.binarySearchLessOrEqual)(this.cache, e, e => e.start),
        d = -1 !== c ? this.cache[c] : null;
      d && d.start <= e && r <= d.end && (d.age = this.nextAge++, l = {
        bytes: d.bytes,
        view: d.view,
        offset: d.start
      });
      let u = (0, t.binarySearchLessOrEqual)(this.cache, n, e => e.start),
        h = l ? null : new Uint8Array(r - e),
        f = 0,
        m = n,
        p = [];
      if (-1 !== u) {
        for (let i = u; i < this.cache.length; i++) {
          let a = this.cache[i];
          if (a.start >= o) break;
          if (a.end <= n) continue;
          let s = Math.max(n, a.start),
            l = Math.min(o, a.end);
          if ((0, t.assert)(s <= l), m < s && p.push({
            start: m,
            end: s
          }), m = l, h) {
            let t = Math.max(e, a.start),
              i = Math.min(r, a.end);
            if (t < i) {
              let r = t - e;
              h.set(a.bytes.subarray(t - a.start, i - a.start), r), r === f && (f = i - e);
            }
          }
          a.age = this.nextAge++;
        }
        m < o && p.push({
          start: m,
          end: o
        });
      } else p.push({
        start: n,
        end: o
      });
      if (h && f >= h.length && (l = {
        bytes: h,
        view: (0, t.toDataView)(h),
        offset: e
      }), 0 === p.length) return (0, t.assert)(l), l;
      let {
          promise: g,
          resolve: b,
          reject: k
        } = (0, t.promiseWithResolvers)(),
        y = [];
      for (let t of p) {
        let i = Math.max(e, t.start),
          a = Math.min(r, t.end);
        i === t.start && a === t.end ? y.push(t) : i < a && y.push({
          start: i,
          end: a
        });
      }
      let A = h && {
        start: e,
        bytes: h,
        holes: y,
        resolve: b,
        reject: k
      };
      e: for (let e of p) {
        for (let t of this.workers) if (this.checkHoleAgainstWorker(t, e, A ? [A] : [])) {
          this.checkQueuedReadsAgainstWorker(t);
          continue e;
        }
        let r = e.end < o || null !== this.fileSize,
          i = this.createWorker(e.start, e.end, r);
        if (i) A && (i.pendingSlices = [A]), this.runWorker(i);else {
          let i = (0, t.binarySearchLessOrEqual)(this.queuedReads, e.start, e => e.hole.start),
            a = -1 !== i ? this.queuedReads[i] : null;
          for (a && e.start <= a.hole.end ? (a.hole.end = Math.max(a.hole.end, e.end), a.strictTarget &&= r, A && a.pendingSlices.push(A)) : (i++, a = {
            hole: {
              start: e.start,
              end: e.end
            },
            strictTarget: r,
            pendingSlices: A ? [A] : [],
            age: this.nextAge++
          }, this.queuedReads.splice(i, 0, a)); i + 1 < this.queuedReads.length;) {
            let e = this.queuedReads[i + 1];
            if (e.hole.start > a.hole.end) break;
            a.hole.end = Math.max(a.hole.end, e.hole.end), a.pendingSlices.push(...e.pendingSlices), a.strictTarget &&= e.strictTarget, a.age = Math.min(a.age, e.age), this.queuedReads.splice(i + 1, 1);
          }
        }
      }
      return l ? g.catch(e => {
        if (!this.disposed) throw e;
      }) : ((0, t.assert)(h), l = g.then(r => r && {
        bytes: r,
        view: (0, t.toDataView)(r),
        offset: e
      })), l;
    }
    checkHoleAgainstWorker(e, r, i) {
      if ((0, t.closedIntervalsOverlap)(r.start - 131072, r.start, e.currentPos, e.targetPos)) {
        e.targetPos = Math.max(e.targetPos, r.end);
        for (let t = 0; t < i.length; t++) {
          let r = i[t];
          e.pendingSlices.includes(r) || e.pendingSlices.push(r);
        }
        return e.running || this.runWorker(e), !0;
      }
      return !1;
    }
    checkQueuedReadsAgainstWorker(e) {
      let t = !1;
      for (let r = 0; r < this.queuedReads.length; r++) {
        let i = this.queuedReads[r];
        if (this.checkHoleAgainstWorker(e, i.hole, i.pendingSlices)) this.queuedReads.splice(r, 1), r--, t = !0;else if (t) break;
      }
    }
    createWorker(e, r, i) {
      if (this.workers.length >= this.options.maxWorkerCount) {
        let e = null,
          r = null;
        for (let t = 0; t < this.workers.length; t++) {
          let i = this.workers[t];
          i.running || 0 !== i.pendingSlices.length || e && !(i.age < e.age) || (r = t, e = i);
        }
        if (!e) return null;
        (0, t.assert)(null !== r), (0, t.assert)(0 === e.pendingSlices.length), this.workers.splice(r, 1);
      }
      let a = {
        startPos: e,
        currentPos: e,
        targetPos: r,
        strictTarget: i,
        running: !1,
        aborted: this.disposed,
        pendingSlices: [],
        age: this.nextAge++
      };
      return this.workers.push(a), a;
    }
    runWorker(e) {
      (0, t.assert)(!e.running), (0, t.assert)(e.currentPos < e.targetPos), e.running = !0, e.age = this.nextAge++, this.options.runWorker(e).catch(t => {
        if (e.running = !1, e.pendingSlices.length > 0) e.pendingSlices.forEach(e => e.reject(t)), e.pendingSlices.length = 0;else if (!e.aborted && !this.disposed) throw t;
      }).finally(() => {
        if (!e.running && this.queuedReads.length > 0) {
          let e = 0;
          for (let t = 1; t < this.queuedReads.length; t++) this.queuedReads[t].age < this.queuedReads[e].age && (e = t);
          let t = this.queuedReads[e],
            r = this.createWorker(t.hole.start, t.hole.end, t.strictTarget);
          r && (this.queuedReads.splice(e, 1), r.pendingSlices = t.pendingSlices, this.runWorker(r));
        }
      });
    }
    supplyWorkerData(e, r) {
      (0, t.assert)(!e.aborted);
      let i = e.currentPos,
        a = i + r.length;
      this.insertIntoCache({
        start: i,
        end: a,
        bytes: r,
        view: (0, t.toDataView)(r),
        age: this.nextAge++
      }), e.currentPos += r.length, e.currentPos > e.targetPos && (e.targetPos = e.currentPos, this.checkQueuedReadsAgainstWorker(e));
      for (let t = 0; t < e.pendingSlices.length; t++) {
        let s = e.pendingSlices[t],
          n = Math.max(i, s.start),
          o = Math.min(a, s.start + s.bytes.length);
        n < o && s.bytes.set(r.subarray(n - i, o - i), n - s.start);
        for (let e = 0; e < s.holes.length; e++) {
          let t = s.holes[e];
          i <= t.start && a > t.start && (t.start = a), t.end <= t.start && (s.holes.splice(e, 1), e--);
        }
        0 === s.holes.length && (s.resolve(s.bytes), e.pendingSlices.splice(t, 1), t--);
      }
      for (let r = 0; r < this.workers.length; r++) {
        let s = this.workers[r];
        e !== s && !s.running && (0, t.closedIntervalsOverlap)(i, a, s.currentPos, s.targetPos) && (this.workers.splice(r, 1), r--);
      }
    }
    supplyFileSize(e) {
      for (let r of ((0, t.assert)(null === this.fileSize), this.fileSize = e, this.workers)) {
        r.targetPos = Math.min(r.targetPos, e), r.strictTarget = !0;
        for (let t = 0; t < r.pendingSlices.length; t++) {
          let i = r.pendingSlices[t];
          for (let a of i.holes) if (a.end > e) {
            i.resolve(null), r.pendingSlices.splice(t, 1), t--;
            break;
          }
        }
      }
      for (let t = 0; t < this.queuedReads.length; t++) {
        let r = this.queuedReads[t];
        if (r.hole.start >= e) {
          for (let e of r.pendingSlices) e.resolve(null);
          this.queuedReads.splice(t, 1), t--;
        } else if (r.hole.end > e) {
          r.hole.end = e, r.strictTarget = !0;
          for (let t = 0; t < r.pendingSlices.length; t++) {
            let i = r.pendingSlices[t];
            i.start >= e && (i.resolve(null), r.pendingSlices.splice(t, 1), t--);
          }
        }
      }
    }
    signalWorkerStoppedRunning(e) {
      e.running = !1, e.aborted || (e.pendingSlices.length = 0);
    }
    onWorkerFinished(e) {
      let r = this.workers.indexOf(e);
      for (let i of ((0, t.assert)(-1 !== r), e.running = !1, this.workers.splice(r, 1), null === this.fileSize && this.supplyFileSize(e.currentPos), e.pendingSlices)) i.resolve(null);
    }
    insertIntoCache(e) {
      if (0 === this.options.maxCacheSize) return;
      let r = (0, t.binarySearchLessOrEqual)(this.cache, e.start, e => e.start) + 1;
      if (r > 0) {
        let i = this.cache[r - 1];
        if (i.end >= e.end) return;
        if (i.end > e.start) {
          let a = new Uint8Array(e.end - i.start);
          a.set(i.bytes, 0), a.set(e.bytes, e.start - i.start), this.currentCacheSize += e.end - i.end, i.bytes = a, i.view = (0, t.toDataView)(a), i.end = e.end, r--, e = i;
        } else this.cache.splice(r, 0, e), this.currentCacheSize += e.bytes.length;
      } else this.cache.splice(r, 0, e), this.currentCacheSize += e.bytes.length;
      for (let i = r + 1; i < this.cache.length; i++) {
        let r = this.cache[i];
        if (e.end <= r.start) break;
        if (e.end >= r.end) {
          this.cache.splice(i, 1), this.currentCacheSize -= r.bytes.length, i--;
          continue;
        }
        let a = new Uint8Array(r.end - e.start);
        a.set(e.bytes, 0), a.set(r.bytes, r.start - e.start), this.currentCacheSize -= e.end - r.start, e.bytes = a, e.view = (0, t.toDataView)(a), e.end = r.end, this.cache.splice(i, 1);
        break;
      }
      for (; this.currentCacheSize > this.options.maxCacheSize;) {
        let e = 0,
          t = this.cache[0];
        for (let r = 1; r < this.cache.length; r++) {
          let i = this.cache[r];
          i.age < t.age && (e = r, t = i);
        }
        if (this.currentCacheSize - t.bytes.length <= this.options.maxCacheSize) break;
        this.cache.splice(e, 1), this.currentCacheSize -= t.bytes.length;
      }
    }
    dispose() {
      for (let e of this.workers) {
        for (let t of e.pendingSlices) t.reject(new r.InputDisposedError());
        e.pendingSlices.length = 0, e.aborted = !0;
      }
      for (let e of this.queuedReads) for (let t of e.pendingSlices) t.reject(new r.InputDisposedError());
      this.workers.length = 0, this.cache.length = 0, this.queuedReads.length = 0, this.disposed = !0;
    }
  }
  class A extends n {
    constructor(e, t, r) {
      if (super(), this._ref = null, e._disposed) throw Error("Cannot create a slice of a disposed source.");
      this._baseSource = e, this._offset = t, this._length = r ?? null;
    }
    _getFileSize() {
      let e = this._baseSource._getFileSize();
      if (void 0 === e) return null !== this._length ? this._length : void 0;
      if (null === e) if (null !== this._length) return this._length;else return null;
      return (0, t.clamp)(e - this._offset, 0, this._length ?? 1 / 0);
    }
    _read(e, t, r, i) {
      if (null !== this._length && t > this._length) return null;
      let a = this._baseSource._read(this._offset + e, this._offset + t, this._offset + r, this._offset + i),
        s = e => e ? (e.offset -= this._offset, e) : null;
      return a instanceof Promise ? a.then(s) : s(a);
    }
    _dispose() {
      this._ref?.free();
    }
    ref() {
      return this._ref ??= this._baseSource.ref(), super.ref();
    }
  }
}
