// Recovered factory; IDs 25661. Original names not inferred.
// Bundle: out/_next/static/chunks/12a4_xgy92vup.js
(e, t, r) => {
  "use strict";

  var n = e.r(35356),
    i = "function" == typeof Object.is ? Object.is : function (e, t) {
      return e === t && (0 !== e || 1 / e == 1 / t) || e != e && t != t;
    },
    a = n.useState,
    o = n.useEffect,
    l = n.useLayoutEffect,
    s = n.useDebugValue;
  function u(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var r = t();
      return !i(e, r);
    } catch (e) {
      return !0;
    }
  }
  var c = "u" < typeof window || void 0 === window.document || void 0 === window.document.createElement ? function (e, t) {
    return t();
  } : function (e, t) {
    var r = t(),
      n = a({
        inst: {
          value: r,
          getSnapshot: t
        }
      }),
      i = n[0].inst,
      c = n[1];
    return l(function () {
      i.value = r, i.getSnapshot = t, u(i) && c({
        inst: i
      });
    }, [e, r, t]), o(function () {
      return u(i) && c({
        inst: i
      }), e(function () {
        u(i) && c({
          inst: i
        });
      });
    }, [e]), s(r), r;
  };
  r.useSyncExternalStore = void 0 !== n.useSyncExternalStore ? n.useSyncExternalStore : c;
}
