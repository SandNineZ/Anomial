// Recovered factory; IDs 60910. Original names not inferred.
// Bundle: out/_next/static/chunks/0snqeqci9d_nb.js
e => {
  "use strict";

  var t = e.i(35356);
  let r = {
      held: !1,
      panned: !1
    },
    n = new Set();
  function i(e) {
    return n.add(e), () => {
      n.delete(e);
    };
  }
  e.s(["spacePan", 0, {
    get held() {
      return r.held;
    },
    get panned() {
      return r.panned;
    },
    setHeld(e) {
      r.held !== e && (r.held = e, n.forEach(e => e()));
    },
    markPanned() {
      r.panned = !0;
    },
    resetPanned() {
      r.panned = !1;
    }
  }, "useSpaceHeld", 0, function () {
    return (0, t.useSyncExternalStore)(i, () => r.held, () => !1);
  }]);
}
