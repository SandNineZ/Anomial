// Recovered factory; IDs 45369. Original names not inferred.
// Bundle: out/_next/static/chunks/2murlons8pp8y.js
(e, t, r) => {
  "use strict";

  var i,
    n,
    a = e.g.MutationObserver || e.g.WebKitMutationObserver;
  if (a) {
    var o = 0,
      s = new a(h),
      l = e.g.document.createTextNode("");
    s.observe(l, {
      characterData: !0
    }), i = function () {
      l.data = o = ++o % 2;
    };
  } else if (e.g.setImmediate || void 0 === e.g.MessageChannel) i = "document" in e.g && "onreadystatechange" in e.g.document.createElement("script") ? function () {
    var t = e.g.document.createElement("script");
    t.onreadystatechange = function () {
      h(), t.onreadystatechange = null, t.parentNode.removeChild(t), t = null;
    }, e.g.document.documentElement.appendChild(t);
  } : function () {
    setTimeout(h, 0);
  };else {
    var u = new e.g.MessageChannel();
    u.port1.onmessage = h, i = function () {
      u.port2.postMessage(0);
    };
  }
  var f = [];
  function h() {
    n = !0;
    for (var e, t, r = f.length; r;) {
      for (t = f, f = [], e = -1; ++e < r;) t[e]();
      r = f.length;
    }
    n = !1;
  }
  t.exports = function (e) {
    1 !== f.push(e) || n || i();
  };
}
