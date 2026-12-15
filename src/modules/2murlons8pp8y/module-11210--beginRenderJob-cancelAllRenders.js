// Recovered factory; IDs 11210. Original names not inferred.
// Bundle: out/_next/static/chunks/2murlons8pp8y.js
e => {
  "use strict";

  let t = (0, e.i(64453).create)(() => ({
      jobs: []
    })),
    r = 1;
  function i() {
    return t.getState().jobs.length > 0;
  }
  e.s(["beginRenderJob", 0, function (e) {
    let i = r++;
    t.setState(t => ({
      jobs: [...t.jobs, {
        id: i,
        cancel: e
      }]
    }));
    let n = !1;
    return () => {
      n || (n = !0, t.setState(e => ({
        jobs: e.jobs.filter(e => e.id !== i)
      })));
    };
  }, "cancelAllRenders", 0, function () {
    for (let e of t.getState().jobs) e.cancel();
  }, "isRenderInProgress", 0, i, "subscribeRenderActive", 0, function (e) {
    let r = i();
    return t.subscribe(t => {
      let i = t.jobs.length > 0;
      i !== r && (r = i, e(i));
    });
  }]);
}
