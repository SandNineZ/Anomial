// Recovered factory; IDs 12470. Original names not inferred.
// Bundle: out/_next/static/chunks/2o-9swuz0jrmp.js
(e, t, r) => {
  "use strict";

  Object.defineProperty(r, "__esModule", {
    value: !0
  });
  var n = {
    MetadataBoundary: function () {
      return o;
    },
    OutletBoundary: function () {
      return c;
    },
    RootLayoutBoundary: function () {
      return s;
    },
    ViewportBoundary: function () {
      return i;
    }
  };
  for (var a in n) Object.defineProperty(r, a, {
    enumerable: !0,
    get: n[a]
  });
  let l = e.r(24882),
    u = {
      [l.METADATA_BOUNDARY_NAME]: function ({
        children: e
      }) {
        return e;
      },
      [l.VIEWPORT_BOUNDARY_NAME]: function ({
        children: e
      }) {
        return e;
      },
      [l.OUTLET_BOUNDARY_NAME]: function ({
        children: e
      }) {
        return e;
      },
      [l.ROOT_LAYOUT_BOUNDARY_NAME]: function ({
        children: e
      }) {
        return e;
      }
    },
    o = u[l.METADATA_BOUNDARY_NAME.slice(0)],
    i = u[l.VIEWPORT_BOUNDARY_NAME.slice(0)],
    c = u[l.OUTLET_BOUNDARY_NAME.slice(0)],
    s = u[l.ROOT_LAYOUT_BOUNDARY_NAME.slice(0)];
}
