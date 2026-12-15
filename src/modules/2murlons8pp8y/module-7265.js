// Recovered factory; IDs 7265. Original names not inferred.
// Bundle: out/_next/static/chunks/2murlons8pp8y.js
(e, t, r) => {
  var i = e.i(5815);
  "u" > typeof __nccwpck_require__ && (__nccwpck_require__.ab = "/ROOT/node_modules/.pnpm/next@16.3.3_@babel+core@7.2_0885a53fd20e1b25a89a7d5eb7b84b76/node_modules/next/dist/compiled/setimmediate/"), {
    166: function () {
      !function (e) {
        "use strict";

        if (!e.setImmediate) {
          var t,
            r,
            n,
            a,
            o,
            s = 1,
            l = {},
            u = !1,
            f = e.document,
            h = Object.getPrototypeOf && Object.getPrototypeOf(e);
          h = h && h.setTimeout ? h : e, "[object process]" === {}.toString.call(e.process) ? o = function (e) {
            i.default.nextTick(function () {
              d(e);
            });
          } : function () {
            if (e.postMessage && !e.importScripts) {
              var t = !0,
                r = e.onmessage;
              return e.onmessage = function () {
                t = !1;
              }, e.postMessage("", "*"), e.onmessage = r, t;
            }
          }() ? (t = "setImmediate$" + Math.random() + "$", r = function (r) {
            r.source === e && "string" == typeof r.data && 0 === r.data.indexOf(t) && d(+r.data.slice(t.length));
          }, e.addEventListener ? e.addEventListener("message", r, !1) : e.attachEvent("onmessage", r), o = function (r) {
            e.postMessage(t + r, "*");
          }) : e.MessageChannel ? ((n = new MessageChannel()).port1.onmessage = function (e) {
            d(e.data);
          }, o = function (e) {
            n.port2.postMessage(e);
          }) : f && "onreadystatechange" in f.createElement("script") ? (a = f.documentElement, o = function (e) {
            var t = f.createElement("script");
            t.onreadystatechange = function () {
              d(e), t.onreadystatechange = null, a.removeChild(t), t = null;
            }, a.appendChild(t);
          }) : o = function (e) {
            setTimeout(d, 0, e);
          }, h.setImmediate = function (e) {
            "function" != typeof e && (e = Function("" + e));
            for (var t = Array(arguments.length - 1), r = 0; r < t.length; r++) t[r] = arguments[r + 1];
            var i = {
              callback: e,
              args: t
            };
            return l[s] = i, o(s), s++;
          }, h.clearImmediate = c;
        }
        function c(e) {
          delete l[e];
        }
        function d(e) {
          if (u) setTimeout(d, 0, e);else {
            var t = l[e];
            if (t) {
              u = !0;
              try {
                var r = t.callback,
                  i = t.args;
                switch (i.length) {
                  case 0:
                    r();
                    break;
                  case 1:
                    r(i[0]);
                    break;
                  case 2:
                    r(i[0], i[1]);
                    break;
                  case 3:
                    r(i[0], i[1], i[2]);
                    break;
                  default:
                    r.apply(void 0, i);
                }
              } finally {
                c(e), u = !1;
              }
            }
          }
        }
      }("u" < typeof self ? e.g : self);
    }
  }[166](), t.exports = {};
}
