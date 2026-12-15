// Recovered factory; IDs 83957, 76958. Original names not inferred.
// Bundle: out/_next/static/chunks/0fbmk5ib9ynm1.js
e => {
  "use strict";

  let t;
  var r = e.i(46228);
  class i extends Error {}
  let n = Math.max(1, Math.min(4, ("u" > typeof navigator ? navigator.hardwareConcurrency ?? 2 : 2) - 1)),
    a = [],
    o = !1,
    s = 0,
    l = new Map(),
    u = [];
  function c(e) {
    e.onAbort && e.signal?.removeEventListener("abort", e.onAbort);
  }
  function f() {
    for (let e of a) e.worker.terminate();
    a.length = 0;
  }
  function d() {
    clearTimeout(t), 0 === l.size && (t = setTimeout(f, 3e4));
  }
  function h() {
    for (let e of (o = !0, f(), clearTimeout(t), l.values())) c(e), e.reject(new i());
    l.clear(), u.length = 0;
  }
  async function m(f, m) {
    let p = async () => {
      m?.throwIfAborted();
      let e = await f.arrayBuffer();
      m?.throwIfAborted();
      let t = await (0, r.decodeExr)(e);
      return m?.throwIfAborted(), t;
    };
    if (m?.throwIfAborted(), "u" < typeof Worker || o) return p();
    clearTimeout(t);
    try {
      return await new Promise((t, r) => {
        let i = {
          id: ++s,
          blob: f,
          resolve: t,
          reject: r,
          signal: m
        };
        i.onAbort = () => {
          c(i), r(m.reason), i.worker || (u.splice(u.indexOf(i), 1), l.delete(i.id), d());
        }, l.set(i.id, i), u.push(i), m?.addEventListener("abort", i.onAbort, {
          once: !0
        }), function t() {
          for (; u.length && !o;) {
            let r = a.find(e => !e.busy);
            try {
              if (!r && a.length < n && (r = function () {
                let r = e.r(92619)(Worker, {
                    type: "module"
                  }),
                  i = {
                    worker: r,
                    busy: !1
                  };
                return r.onmessage = e => {
                  let {
                      id: r,
                      image: n,
                      error: a
                    } = e.data,
                    o = l.get(r);
                  o && o.worker === i && (l.delete(r), c(o), i.busy = !1, o.signal?.aborted || (n ? o.resolve(n) : o.reject(Error(a ?? "Failed to decode EXR."))), t(), d());
                }, r.onerror = h, r.onmessageerror = h, a.push(i), i;
              }()), !r) return;
              let i = u.shift();
              i.worker = r, r.busy = !0, r.worker.postMessage({
                id: i.id,
                blob: i.blob
              });
            } catch {
              h();
            }
          }
        }();
      });
    } catch (e) {
      if (m?.throwIfAborted(), e instanceof i) return p();
      throw e;
    }
  }
  e.s(["EXR_WORKER_POOL_SIZE", 0, n, "decodeExrOffThread", 0, m], 83957);
  let p = new Map(),
    g = 0;
  function w(e) {
    let t = p.get(e);
    t && (clearTimeout(t.timer), g -= t.image.data.byteLength, p.delete(e));
  }
  e.s(["ExrFrameCache", 0, class {
    maxBytes;
    maxFrames;
    sources;
    lru;
    bytes;
    constructor(e = 0x8000000, t = 64) {
      this.maxBytes = e, this.maxFrames = t, this.sources = new Map(), this.lru = new Map(), this.bytes = 0;
    }
    get(e, t) {
      let r = this.sources.get(e)?.get(t);
      if (r) return this.lru.delete(r), this.lru.set(r, !0), r.image;
    }
    set(e, t, r) {
      let i = this.sources.get(e)?.get(t);
      i && this.remove(i);
      let n = r.data.byteLength;
      if (n > this.maxBytes || this.maxFrames <= 0) return;
      for (; this.lru.size && (this.bytes + n > this.maxBytes || this.lru.size >= this.maxFrames);) this.remove(this.lru.keys().next().value);
      let a = this.sources.get(e) ?? new Map(),
        o = {
          source: e,
          offset: t,
          image: r
        };
      a.set(t, o), this.sources.set(e, a), this.lru.set(o, !0), this.bytes += n;
    }
    deleteSource(e) {
      let t = this.sources.get(e);
      if (t) for (let e of t.values()) this.remove(e);
    }
    remove(e) {
      this.lru.delete(e), this.bytes -= e.image.data.byteLength;
      let t = this.sources.get(e.source);
      t.delete(e.offset), 0 === t.size && this.sources.delete(e.source);
    }
  }, "discardImportedExr", 0, w, "rememberImportedExr", 0, function (e, t) {
    w(e);
    let r = t.data.byteLength;
    if (!(r > 0x10000000)) {
      for (; g + r > 0x10000000 && p.size;) w(p.keys().next().value);
      p.set(e, {
        image: t,
        timer: setTimeout(() => w(e), 6e4)
      }), g += r;
    }
  }, "takeImportedExr", 0, function (e) {
    let t = p.get(e)?.image;
    return w(e), t;
  }], 76958);
}
