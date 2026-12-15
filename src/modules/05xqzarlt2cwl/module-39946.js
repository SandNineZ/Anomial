// Recovered factory; IDs 39946. Original names not inferred.
// Bundle: out/_next/static/chunks/05xqzarlt2cwl.js
(e, t, r) => {
  "use strict";

  Object.defineProperty(r, "__esModule", {
    value: !0
  });
  var n = {
    bindSnapshot: function () {
      return u;
    },
    createAsyncLocalStorage: function () {
      return s;
    },
    createSnapshot: function () {
      return c;
    }
  };
  for (var i in n) Object.defineProperty(r, i, {
    enumerable: !0,
    get: n[i]
  });
  let a = Object.defineProperty(Error("Invariant: AsyncLocalStorage accessed in runtime where it is not available"), "__NEXT_ERROR_CODE", {
    value: "E504",
    enumerable: !1,
    configurable: !0
  });
  class o {
    disable() {
      throw a;
    }
    getStore() {}
    run() {
      throw a;
    }
    exit() {
      throw a;
    }
    enterWith() {
      throw a;
    }
    static bind(e) {
      return e;
    }
  }
  let l = "u" > typeof globalThis && globalThis.AsyncLocalStorage;
  function s() {
    return l ? new l() : new o();
  }
  function u(e) {
    return l ? l.bind(e) : o.bind(e);
  }
  function c() {
    return l ? l.snapshot() : function (e, ...t) {
      return e(...t);
    };
  }
}
