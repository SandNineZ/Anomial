// Recovered factory; IDs 68026, 11250, 74703. Original names not inferred.
// Bundle: out/_next/static/chunks/2murlons8pp8y.js
e => {
  "use strict";

  var t = e.i(24773),
    r = e.i(64453);
  let i = (0, r.create)(() => ({
      message: null
    })),
    n = 1,
    a = null;
  function o(e, t = "info", r = 4e3) {
    a && clearTimeout(a);
    let s = n++;
    i.setState({
      message: {
        id: s,
        text: e,
        tone: t
      }
    }), a = setTimeout(() => {
      i.getState().message?.id === s && i.setState({
        message: null
      }), a = null;
    }, r);
  }
  e.s(["showStatusMessage", 0, o, "useStatusMessage", 0, i], 11250);
  let s = (0, r.create)(e => ({
    fileName: null,
    filePath: null,
    savedVersion: 0,
    markSaved: (t, r, i) => e(e => ({
      fileName: t,
      savedVersion: r,
      filePath: void 0 !== i ? i : e.filePath
    })),
    resetSavedFile: t => e({
      fileName: null,
      filePath: null,
      savedVersion: t
    })
  }));
  e.s(["markSavedWithMessage", 0, function (e, t, r) {
    s.getState().markSaved(e, t, r), o(`Saved ${e}`);
  }, "projectFileName", 0, function (e) {
    return `${e.replace(/[^\w-]+/g, "-").toLowerCase() || "project"}.moia`;
  }, "useSaveState", 0, s], 74703);
  let l = new Map();
  e.s(["pickerStartDirectory", 0, function (e) {
    let r = l.get(e);
    if (r) return r;
    let i = s.getState().filePath;
    return i && (0, t.dirNameOf)(i) || null;
  }, "rememberPickedDirectory", 0, function (e, t) {
    let r = t.trim();
    r && l.set(e, r);
  }], 68026);
}
