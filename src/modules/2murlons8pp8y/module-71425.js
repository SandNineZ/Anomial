// Recovered factory; IDs 71425. Original names not inferred.
// Bundle: out/_next/static/chunks/2murlons8pp8y.js
(e, t, r) => {
  "use strict";

  var i = e.r(45369);
  function n() {}
  var a = {},
    o = ["REJECTED"],
    s = ["FULFILLED"],
    l = ["PENDING"];
  function u(e) {
    if ("function" != typeof e) throw TypeError("resolver must be a function");
    this.state = l, this.queue = [], this.outcome = void 0, e !== n && d(this, e);
  }
  function f(e, t, r) {
    this.promise = e, "function" == typeof t && (this.onFulfilled = t, this.callFulfilled = this.otherCallFulfilled), "function" == typeof r && (this.onRejected = r, this.callRejected = this.otherCallRejected);
  }
  function h(e, t, r) {
    i(function () {
      var i;
      try {
        i = t(r);
      } catch (t) {
        return a.reject(e, t);
      }
      i === e ? a.reject(e, TypeError("Cannot resolve promise with itself")) : a.resolve(e, i);
    });
  }
  function c(e) {
    var t = e && e.then;
    if (e && ("object" == typeof e || "function" == typeof e) && "function" == typeof t) return function () {
      t.apply(e, arguments);
    };
  }
  function d(e, t) {
    var r = !1;
    function i(t) {
      r || (r = !0, a.reject(e, t));
    }
    function n(t) {
      r || (r = !0, a.resolve(e, t));
    }
    var o = p(function () {
      t(n, i);
    });
    "error" === o.status && i(o.value);
  }
  function p(e, t) {
    var r = {};
    try {
      r.value = e(t), r.status = "success";
    } catch (e) {
      r.status = "error", r.value = e;
    }
    return r;
  }
  t.exports = u, u.prototype.finally = function (e) {
    if ("function" != typeof e) return this;
    var t = this.constructor;
    return this.then(function (r) {
      return t.resolve(e()).then(function () {
        return r;
      });
    }, function (r) {
      return t.resolve(e()).then(function () {
        throw r;
      });
    });
  }, u.prototype.catch = function (e) {
    return this.then(null, e);
  }, u.prototype.then = function (e, t) {
    if ("function" != typeof e && this.state === s || "function" != typeof t && this.state === o) return this;
    var r = new this.constructor(n);
    return this.state !== l ? h(r, this.state === s ? e : t, this.outcome) : this.queue.push(new f(r, e, t)), r;
  }, f.prototype.callFulfilled = function (e) {
    a.resolve(this.promise, e);
  }, f.prototype.otherCallFulfilled = function (e) {
    h(this.promise, this.onFulfilled, e);
  }, f.prototype.callRejected = function (e) {
    a.reject(this.promise, e);
  }, f.prototype.otherCallRejected = function (e) {
    h(this.promise, this.onRejected, e);
  }, a.resolve = function (e, t) {
    var r = p(c, t);
    if ("error" === r.status) return a.reject(e, r.value);
    var i = r.value;
    if (i) d(e, i);else {
      e.state = s, e.outcome = t;
      for (var n = -1, o = e.queue.length; ++n < o;) e.queue[n].callFulfilled(t);
    }
    return e;
  }, a.reject = function (e, t) {
    e.state = o, e.outcome = t;
    for (var r = -1, i = e.queue.length; ++r < i;) e.queue[r].callRejected(t);
    return e;
  }, u.resolve = function (e) {
    return e instanceof this ? e : a.resolve(new this(n), e);
  }, u.reject = function (e) {
    var t = new this(n);
    return a.reject(t, e);
  }, u.all = function (e) {
    var t = this;
    if ("[object Array]" !== Object.prototype.toString.call(e)) return this.reject(TypeError("must be an array"));
    var r = e.length,
      i = !1;
    if (!r) return this.resolve([]);
    for (var o = Array(r), s = 0, l = -1, u = new this(n); ++l < r;) !function (e, n) {
      t.resolve(e).then(function (e) {
        o[n] = e, ++s !== r || i || (i = !0, a.resolve(u, o));
      }, function (e) {
        i || (i = !0, a.reject(u, e));
      });
    }(e[l], l);
    return u;
  }, u.race = function (e) {
    var t,
      r = this;
    if ("[object Array]" !== Object.prototype.toString.call(e)) return this.reject(TypeError("must be an array"));
    var i = e.length,
      o = !1;
    if (!i) return this.resolve([]);
    for (var s = -1, l = new this(n); ++s < i;) {
      t = e[s], r.resolve(t).then(function (e) {
        o || (o = !0, a.resolve(l, e));
      }, function (e) {
        o || (o = !0, a.reject(l, e));
      });
    }
    return l;
  };
}
