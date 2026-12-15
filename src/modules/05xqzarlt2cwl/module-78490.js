// Recovered factory; IDs 78490. Original names not inferred.
// Bundle: out/_next/static/chunks/05xqzarlt2cwl.js
(e, t, r) => {
  "use strict";

  Object.defineProperty(r, "__esModule", {
    value: !0
  }), Object.defineProperty(r, "default", {
    enumerable: !0,
    get: function () {
      return l;
    }
  });
  let n = e.r(35356),
    i = "u" < typeof window,
    a = i ? () => {} : n.useLayoutEffect,
    o = i ? () => {} : n.useEffect;
  function l(e) {
    let {
      headManager: t,
      reduceComponentsToState: r
    } = e;
    function l() {
      if (t && t.mountedInstances) {
        let e = n.Children.toArray(Array.from(t.mountedInstances).filter(Boolean));
        t.updateHead(r(e));
      }
    }
    return i && (t?.mountedInstances?.add(e.children), l()), a(() => (t?.mountedInstances?.add(e.children), () => {
      t?.mountedInstances?.delete(e.children);
    })), a(() => (t && (t._pendingUpdate = l), () => {
      t && (t._pendingUpdate = l);
    })), o(() => (t && t._pendingUpdate && (t._pendingUpdate(), t._pendingUpdate = null), () => {
      t && t._pendingUpdate && (t._pendingUpdate(), t._pendingUpdate = null);
    })), null;
  }
}
