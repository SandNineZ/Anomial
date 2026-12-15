// Recovered factory; IDs 3816. Original names not inferred.
// Bundle: out/_next/static/chunks/05udf8_2pohu4.js
(e, t, i) => {
  "use strict";

  let r;
  Object.defineProperty(i, "__esModule", {
    value: !0
  }), i.format = function (e) {
    let {
      type: t,
      parameters: i
    } = e;
    if (!t || !o.test(t)) throw TypeError(`Invalid type: ${t}`);
    let r = t;
    if (i) for (let e of Object.keys(i)) {
      if (!n.test(e)) throw TypeError(`Invalid parameter name: ${e}`);
      r += `; ${e}=${function (e) {
        if (n.test(e)) return e;
        if (a.test(e)) return `"${e.replace(s, "\\$&")}"`;
        throw TypeError(`Invalid parameter value: ${e}`);
      }(i[e])}`;
    }
    return r;
  }, i.parse = function (e, t) {
    let i = e.length,
      r = l(e, 0, i),
      a = r;
    r = m(e, r, i);
    let n = u(e, a, r);
    return {
      type: e.slice(a, n).toLowerCase(),
      parameters: t?.parameters === !1 ? new c() : function (e, t, i) {
        let r = new c();
        e: for (; t < i;) {
          let a = t = l(e, t + 1, i);
          for (; t < i;) {
            let n = e.charCodeAt(t);
            if (59 === n) continue e;
            if (61 === n) {
              let n = u(e, a, t),
                s = e.slice(a, n).toLowerCase();
              if ((t = l(e, t + 1, i)) < i && 34 === e.charCodeAt(t)) {
                t++;
                let a = "";
                for (; t < i;) {
                  let n = e.charCodeAt(t++);
                  if (34 === n) {
                    t = m(e, t, i), void 0 === r[s] && (r[s] = a);
                    break;
                  }
                  if (92 === n && t < i) {
                    a += e[t++];
                    continue;
                  }
                  a += String.fromCharCode(n);
                }
                continue e;
              }
              let o = t;
              if (t = m(e, t, i), void 0 === r[s]) {
                let i = u(e, o, t);
                r[s] = e.slice(o, i);
              }
              continue e;
            }
            t++;
          }
        }
        return r;
      }(e, r, i)
    };
  };
  let a = /^[\u0009\u0020-\u007e\u0080-\u00ff]*$/,
    n = /^[!#$%&'*+.^_`|~0-9A-Za-z-]+$/,
    s = /[\\"]/g,
    o = /^[!#$%&'*+.^_`|~0-9A-Za-z-]+\/[!#$%&'*+.^_`|~0-9A-Za-z-]+$/,
    c = ((r = function () {}).prototype = Object.create(null), r);
  function m(e, t, i) {
    for (; t < i && 59 !== e.charCodeAt(t);) t++;
    return t;
  }
  function l(e, t, i) {
    for (; t < i;) {
      let i = e.charCodeAt(t);
      if (32 !== i && 9 !== i) break;
      t++;
    }
    return t;
  }
  function u(e, t, i) {
    for (; i > t;) {
      let t = e.charCodeAt(i - 1);
      if (32 !== t && 9 !== t) break;
      i--;
    }
    return i;
  }
}
