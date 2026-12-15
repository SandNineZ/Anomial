// Recovered factory; IDs 11731. Original names not inferred.
// Bundle: out/_next/static/chunks/0zfxl78s68xfj.js
e => {
  "use strict";

  e.s(["Logging", () => a]);
  var t,
    r,
    i = e.i(60514);
  (t = r || (r = {}))[t.Silent = 0] = "Silent", t[t.Errors = 1] = "Errors", t[t.Warnings = 2] = "Warnings", t[t.Info = 3] = "Info";
  class a {
    static get level() {
      return a._level;
    }
    static set level(e) {
      if (e !== r.Silent && e !== r.Errors && e !== r.Warnings && e !== r.Info) throw TypeError("Invalid log level. Use one of the values of the LogLevel enum.");
      a._level = e;
    }
    static get _emitter() {
      return a._emitterInstance ??= new i.EventEmitter();
    }
    static on(e, t, r) {
      return a._emitter.on(e, t, r);
    }
    static _error(...e) {
      a._emitter._emit("error", e), a._level >= r.Errors && console.error(...e);
    }
    static _warn(...e) {
      a._emitter._emit("warn", e), a._level >= r.Warnings && console.warn(...e);
    }
    static _info(...e) {
      a._emitter._emit("info", e), a._level >= r.Info && console.info(...e);
    }
  }
  a._level = r.Info, a._emitterInstance = null;
}
