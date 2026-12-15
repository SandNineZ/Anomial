// Recovered factory; IDs 63444. Original names not inferred.
// Bundle: out/_next/static/chunks/2m_f4lexa8oso.js
(e, t, r) => {
  t.exports = function (t) {
    function r(e) {
      let t,
        i,
        s,
        o = null;
      function a(...e) {
        if (!a.enabled) return;
        let n = Number(new Date());
        a.diff = n - (t || n), a.prev = t, a.curr = n, t = n, e[0] = r.coerce(e[0]), "string" != typeof e[0] && e.unshift("%O");
        let i = 0;
        e[0] = e[0].replace(/%([a-zA-Z%])/g, (t, n) => {
          if ("%%" === t) return "%";
          i++;
          let s = r.formatters[n];
          if ("function" == typeof s) {
            let r = e[i];
            t = s.call(a, r), e.splice(i, 1), i--;
          }
          return t;
        }), r.formatArgs.call(a, e), (a.log || r.log).apply(a, e);
      }
      return a.namespace = e, a.useColors = r.useColors(), a.color = r.selectColor(e), a.extend = n, a.destroy = r.destroy, Object.defineProperty(a, "enabled", {
        enumerable: !0,
        configurable: !1,
        get: () => null !== o ? o : (i !== r.namespaces && (i = r.namespaces, s = r.enabled(e)), s),
        set: e => {
          o = e;
        }
      }), "function" == typeof r.init && r.init(a), a;
    }
    function n(e, t) {
      let n = r(this.namespace + (void 0 === t ? ":" : t) + e);
      return n.log = this.log, n;
    }
    function i(e, t) {
      let r = 0,
        n = 0,
        i = -1,
        s = 0;
      for (; r < e.length;) if (n < t.length && (t[n] === e[r] || "*" === t[n])) "*" === t[n] ? (i = n, s = r) : r++, n++;else {
        if (-1 === i) return !1;
        n = i + 1, r = ++s;
      }
      for (; n < t.length && "*" === t[n];) n++;
      return n === t.length;
    }
    return r.debug = r, r.default = r, r.coerce = function (e) {
      return e instanceof Error ? e.stack || e.message : e;
    }, r.disable = function () {
      let e = [...r.names, ...r.skips.map(e => "-" + e)].join(",");
      return r.enable(""), e;
    }, r.enable = function (e) {
      for (let t of (r.save(e), r.namespaces = e, r.names = [], r.skips = [], ("string" == typeof e ? e : "").trim().replace(/\s+/g, ",").split(",").filter(Boolean))) "-" === t[0] ? r.skips.push(t.slice(1)) : r.names.push(t);
    }, r.enabled = function (e) {
      for (let t of r.skips) if (i(e, t)) return !1;
      for (let t of r.names) if (i(e, t)) return !0;
      return !1;
    }, r.humanize = e.r(95018), r.destroy = function () {
      console.warn("Instance method `debug.destroy()` is deprecated and no longer does anything. It will be removed in the next major version of `debug`.");
    }, Object.keys(t).forEach(e => {
      r[e] = t[e];
    }), r.names = [], r.skips = [], r.formatters = {}, r.selectColor = function (e) {
      let t = 0;
      for (let r = 0; r < e.length; r++) t = (t << 5) - t + e.charCodeAt(r) | 0;
      return r.colors[Math.abs(t) % r.colors.length];
    }, r.enable(r.load()), r;
  };
}
