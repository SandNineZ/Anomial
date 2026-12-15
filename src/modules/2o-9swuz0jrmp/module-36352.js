// Recovered factory; IDs 36352. Original names not inferred.
// Bundle: out/_next/static/chunks/2o-9swuz0jrmp.js
(e, t, r) => {
  "use strict";

  Object.defineProperty(r, "__esModule", {
    value: !0
  });
  var n,
    a,
    l,
    u = {
      FetchStrategy: function () {
        return s;
      },
      NavigationResultTag: function () {
        return i;
      },
      PrefetchPriority: function () {
        return c;
      }
    };
  for (var o in u) Object.defineProperty(r, o, {
    enumerable: !0,
    get: u[o]
  });
  var i = ((n = {})[n.MPA = 0] = "MPA", n[n.Success = 1] = "Success", n[n.NoOp = 2] = "NoOp", n[n.Async = 3] = "Async", n),
    c = ((a = {})[a.Intent = 2] = "Intent", a[a.Default = 1] = "Default", a[a.Background = 0] = "Background", a),
    s = ((l = {})[l.LoadingBoundary = 0] = "LoadingBoundary", l[l.StaticShell = 1] = "StaticShell", l[l.RuntimeShell = 2] = "RuntimeShell", l[l.PPR = 3] = "PPR", l[l.PPRRuntime = 4] = "PPRRuntime", l[l.Full = 5] = "Full", l);
  ("function" == typeof r.default || "object" == typeof r.default && null !== r.default) && void 0 === r.default.__esModule && (Object.defineProperty(r.default, "__esModule", {
    value: !0
  }), Object.assign(r.default, r), t.exports = r.default);
}
