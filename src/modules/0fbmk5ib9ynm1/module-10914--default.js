// Recovered factory; IDs 10914. Original names not inferred.
// Bundle: out/_next/static/chunks/0fbmk5ib9ynm1.js
e => {
  "use strict";

  e.s(["default", 0, function (t, r) {
    return (i, n) => function (t, r, i, n) {
      let a = "SharedWorker" === t.name,
        o = e.b,
        s = [i.map(t => e.h("string" == typeof t ? t : t.path, o)).reverse(), e.X, o],
        l = ["NEXT_DEPLOYMENT_ID", "NEXT_CLIENT_ASSET_SUFFIX"];
      for (let e = 0; e < l.length; e++) s.push(globalThis[l[e]]);
      let u = new URL(e.h(r, o), location.origin),
        c = JSON.stringify(s);
      return a ? u.searchParams.set("params", c) : u.hash = "#params=" + encodeURIComponent(c), new t(u, n ? {
        ...n,
        type: void 0
      } : void 0);
    }(i, t, r, n);
  }]);
}
