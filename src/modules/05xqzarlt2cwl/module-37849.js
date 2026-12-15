// Recovered factory; IDs 37849. Original names not inferred.
// Bundle: out/_next/static/chunks/05xqzarlt2cwl.js
(e, t, r) => {
  "use strict";

  e.i(5815), Object.defineProperty(r, "__esModule", {
    value: !0
  });
  var n = {
    default: function () {
      return h;
    },
    defaultHead: function () {
      return d;
    }
  };
  for (var i in n) Object.defineProperty(r, i, {
    enumerable: !0,
    get: n[i]
  });
  let a = e.r(36437),
    o = e.r(56421),
    l = e.r(88752),
    s = o._(e.r(35356)),
    u = a._(e.r(78490)),
    c = e.r(37615);
  function d() {
    return [(0, l.jsx)("meta", {
      charSet: "utf-8"
    }, "charset"), (0, l.jsx)("meta", {
      name: "viewport",
      content: "width=device-width"
    }, "viewport")];
  }
  function f(e, t) {
    return "string" == typeof t || "number" == typeof t ? e : t.type === s.default.Fragment ? e.concat(s.default.Children.toArray(t.props.children).reduce((e, t) => "string" == typeof t || "number" == typeof t ? e : e.concat(t), [])) : e.concat(t);
  }
  let p = ["name", "httpEquiv", "charSet", "itemProp"];
  function m(e) {
    let t, r, n, i;
    return e.reduce(f, []).reverse().concat(d().reverse()).filter((t = new Set(), r = new Set(), n = new Set(), i = {}, e => {
      let a = !0,
        o = !1;
      if (e.key && "number" != typeof e.key && e.key.indexOf("$") > 0) {
        o = !0;
        let r = e.key.slice(e.key.indexOf("$") + 1);
        t.has(r) ? a = !1 : t.add(r);
      }
      switch (e.type) {
        case "title":
        case "base":
          r.has(e.type) ? a = !1 : r.add(e.type);
          break;
        case "meta":
          for (let t = 0, r = p.length; t < r; t++) {
            let r = p[t];
            if (e.props.hasOwnProperty(r)) if ("charSet" === r) n.has(r) ? a = !1 : n.add(r);else {
              let t = e.props[r],
                n = i[r] || new Set();
              ("name" !== r || !o) && n.has(t) ? a = !1 : (n.add(t), i[r] = n);
            }
          }
      }
      return a;
    })).reverse().map((e, t) => {
      let r = e.key || t;
      return s.default.cloneElement(e, {
        key: r
      });
    });
  }
  let h = function ({
    children: e
  }) {
    let t = (0, s.useContext)(c.HeadManagerContext);
    return (0, l.jsx)(u.default, {
      reduceComponentsToState: m,
      headManager: t,
      children: e
    });
  };
  ("function" == typeof r.default || "object" == typeof r.default && null !== r.default) && void 0 === r.default.__esModule && (Object.defineProperty(r.default, "__esModule", {
    value: !0
  }), Object.assign(r.default, r), t.exports = r.default);
}
