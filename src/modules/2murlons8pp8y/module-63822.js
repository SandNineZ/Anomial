// Recovered factory; IDs 63822. Original names not inferred.
// Bundle: out/_next/static/chunks/2murlons8pp8y.js
(e, t, r) => {
  !function () {
    "use strict";

    var e = {
        294: function (e) {
          var t,
            r = "object" == typeof Reflect ? Reflect : null,
            i = r && "function" == typeof r.apply ? r.apply : function (e, t, r) {
              return Function.prototype.apply.call(e, t, r);
            };
          t = r && "function" == typeof r.ownKeys ? r.ownKeys : Object.getOwnPropertySymbols ? function (e) {
            return Object.getOwnPropertyNames(e).concat(Object.getOwnPropertySymbols(e));
          } : function (e) {
            return Object.getOwnPropertyNames(e);
          };
          var n = Number.isNaN || function (e) {
            return e != e;
          };
          function a() {
            a.init.call(this);
          }
          e.exports = a, e.exports.once = function (e, t) {
            return new Promise(function (r, i) {
              var n, a, o;
              function s(r) {
                e.removeListener(t, l), i(r);
              }
              function l() {
                "function" == typeof e.removeListener && e.removeListener("error", s), r([].slice.call(arguments));
              }
              m(e, t, l, {
                once: !0
              }), "error" !== t && (n = e, a = s, o = {
                once: !0
              }, "function" == typeof n.on && m(n, "error", a, o));
            });
          }, a.EventEmitter = a, a.prototype._events = void 0, a.prototype._eventsCount = 0, a.prototype._maxListeners = void 0;
          var o = 10;
          function s(e) {
            if ("function" != typeof e) throw TypeError('The "listener" argument must be of type Function. Received type ' + typeof e);
          }
          function l(e) {
            return void 0 === e._maxListeners ? a.defaultMaxListeners : e._maxListeners;
          }
          function u(e, t, r, i) {
            if (s(r), void 0 === (a = e._events) ? (a = e._events = Object.create(null), e._eventsCount = 0) : (void 0 !== a.newListener && (e.emit("newListener", t, r.listener ? r.listener : r), a = e._events), o = a[t]), void 0 === o) o = a[t] = r, ++e._eventsCount;else if ("function" == typeof o ? o = a[t] = i ? [r, o] : [o, r] : i ? o.unshift(r) : o.push(r), (n = l(e)) > 0 && o.length > n && !o.warned) {
              o.warned = !0;
              var n,
                a,
                o,
                u = Error("Possible EventEmitter memory leak detected. " + o.length + " " + String(t) + " listeners added. Use emitter.setMaxListeners() to increase limit");
              u.name = "MaxListenersExceededWarning", u.emitter = e, u.type = t, u.count = o.length, console && console.warn && console.warn(u);
            }
            return e;
          }
          function f() {
            if (!this.fired) return (this.target.removeListener(this.type, this.wrapFn), this.fired = !0, 0 == arguments.length) ? this.listener.call(this.target) : this.listener.apply(this.target, arguments);
          }
          function h(e, t, r) {
            var i = {
                fired: !1,
                wrapFn: void 0,
                target: e,
                type: t,
                listener: r
              },
              n = f.bind(i);
            return n.listener = r, i.wrapFn = n, n;
          }
          function c(e, t, r) {
            var i = e._events;
            if (void 0 === i) return [];
            var n = i[t];
            return void 0 === n ? [] : "function" == typeof n ? r ? [n.listener || n] : [n] : r ? function (e) {
              for (var t = Array(e.length), r = 0; r < t.length; ++r) t[r] = e[r].listener || e[r];
              return t;
            }(n) : p(n, n.length);
          }
          function d(e) {
            var t = this._events;
            if (void 0 !== t) {
              var r = t[e];
              if ("function" == typeof r) return 1;
              if (void 0 !== r) return r.length;
            }
            return 0;
          }
          function p(e, t) {
            for (var r = Array(t), i = 0; i < t; ++i) r[i] = e[i];
            return r;
          }
          function m(e, t, r, i) {
            if ("function" == typeof e.on) i.once ? e.once(t, r) : e.on(t, r);else if ("function" == typeof e.addEventListener) e.addEventListener(t, function n(a) {
              i.once && e.removeEventListener(t, n), r(a);
            });else throw TypeError('The "emitter" argument must be of type EventEmitter. Received type ' + typeof e);
          }
          Object.defineProperty(a, "defaultMaxListeners", {
            enumerable: !0,
            get: function () {
              return o;
            },
            set: function (e) {
              if ("number" != typeof e || e < 0 || n(e)) throw RangeError('The value of "defaultMaxListeners" is out of range. It must be a non-negative number. Received ' + e + ".");
              o = e;
            }
          }), a.init = function () {
            (void 0 === this._events || this._events === Object.getPrototypeOf(this)._events) && (this._events = Object.create(null), this._eventsCount = 0), this._maxListeners = this._maxListeners || void 0;
          }, a.prototype.setMaxListeners = function (e) {
            if ("number" != typeof e || e < 0 || n(e)) throw RangeError('The value of "n" is out of range. It must be a non-negative number. Received ' + e + ".");
            return this._maxListeners = e, this;
          }, a.prototype.getMaxListeners = function () {
            return l(this);
          }, a.prototype.emit = function (e) {
            for (var t = [], r = 1; r < arguments.length; r++) t.push(arguments[r]);
            var n = "error" === e,
              a = this._events;
            if (void 0 !== a) n = n && void 0 === a.error;else if (!n) return !1;
            if (n) {
              if (t.length > 0 && (o = t[0]), o instanceof Error) throw o;
              var o,
                s = Error("Unhandled error." + (o ? " (" + o.message + ")" : ""));
              throw s.context = o, s;
            }
            var l = a[e];
            if (void 0 === l) return !1;
            if ("function" == typeof l) i(l, this, t);else for (var u = l.length, f = p(l, u), r = 0; r < u; ++r) i(f[r], this, t);
            return !0;
          }, a.prototype.addListener = function (e, t) {
            return u(this, e, t, !1);
          }, a.prototype.on = a.prototype.addListener, a.prototype.prependListener = function (e, t) {
            return u(this, e, t, !0);
          }, a.prototype.once = function (e, t) {
            return s(t), this.on(e, h(this, e, t)), this;
          }, a.prototype.prependOnceListener = function (e, t) {
            return s(t), this.prependListener(e, h(this, e, t)), this;
          }, a.prototype.removeListener = function (e, t) {
            var r, i, n, a, o;
            if (s(t), void 0 === (i = this._events) || void 0 === (r = i[e])) return this;
            if (r === t || r.listener === t) 0 == --this._eventsCount ? this._events = Object.create(null) : (delete i[e], i.removeListener && this.emit("removeListener", e, r.listener || t));else if ("function" != typeof r) {
              for (n = -1, a = r.length - 1; a >= 0; a--) if (r[a] === t || r[a].listener === t) {
                o = r[a].listener, n = a;
                break;
              }
              if (n < 0) return this;
              0 === n ? r.shift() : function (e, t) {
                for (; t + 1 < e.length; t++) e[t] = e[t + 1];
                e.pop();
              }(r, n), 1 === r.length && (i[e] = r[0]), void 0 !== i.removeListener && this.emit("removeListener", e, o || t);
            }
            return this;
          }, a.prototype.off = a.prototype.removeListener, a.prototype.removeAllListeners = function (e) {
            var t, r, i;
            if (void 0 === (r = this._events)) return this;
            if (void 0 === r.removeListener) return 0 == arguments.length ? (this._events = Object.create(null), this._eventsCount = 0) : void 0 !== r[e] && (0 == --this._eventsCount ? this._events = Object.create(null) : delete r[e]), this;
            if (0 == arguments.length) {
              var n,
                a = Object.keys(r);
              for (i = 0; i < a.length; ++i) "removeListener" !== (n = a[i]) && this.removeAllListeners(n);
              return this.removeAllListeners("removeListener"), this._events = Object.create(null), this._eventsCount = 0, this;
            }
            if ("function" == typeof (t = r[e])) this.removeListener(e, t);else if (void 0 !== t) for (i = t.length - 1; i >= 0; i--) this.removeListener(e, t[i]);
            return this;
          }, a.prototype.listeners = function (e) {
            return c(this, e, !0);
          }, a.prototype.rawListeners = function (e) {
            return c(this, e, !1);
          }, a.listenerCount = function (e, t) {
            return "function" == typeof e.listenerCount ? e.listenerCount(t) : d.call(e, t);
          }, a.prototype.listenerCount = d, a.prototype.eventNames = function () {
            return this._eventsCount > 0 ? t(this._events) : [];
          };
        }
      },
      r = {};
    function i(t) {
      var n = r[t];
      if (void 0 !== n) return n.exports;
      var a = r[t] = {
          exports: {}
        },
        o = !0;
      try {
        e[t](a, a.exports, i), o = !1;
      } finally {
        o && delete r[t];
      }
      return a.exports;
    }
    i.ab = "/ROOT/node_modules/.pnpm/next@16.3.3_@babel+core@7.2_0885a53fd20e1b25a89a7d5eb7b84b76/node_modules/next/dist/compiled/events/", t.exports = i(294);
  }();
}
