// Recovered factory; IDs 8499, 16791. Original names not inferred.
// Bundle: out/_next/static/chunks/2murlons8pp8y.js
e => {
  "use strict";

  var t = e.i(35356),
    r = e.i(64453),
    i = e.i(62749),
    n = e.i(56346),
    a = e.i(50810),
    o = e.i(81561),
    s = e.i(4755),
    l = e.i(76176),
    u = e.i(68026),
    f = e.i(11210),
    h = e.i(74703),
    c = e.i(55836);
  let d = new Map();
  function p(e) {
    if (e.startsWith('file.') && globalThis.AnimoiaMicrophone?.isActive()) {
      globalThis.AnimoiaMicrophone.stop().then(saved => {if (saved) p(e);});
      return true;
    }
    let t = d.get(e);
    return !!t && (t(), !0);
  }
  async function m(e, t) {
    let r = v();
    if (!r?.fileExists) return !1;
    try {
      return await r.fileExists(e, t);
    } catch {
      return !1;
    }
  }
  async function y(e) {
    let t = v();
    if (!t?.dirValid) return !0;
    try {
      return await t.dirValid(e);
    } catch {
      return !1;
    }
  }
  e.s(["isCommandAvailable", 0, function (e) {
    return d.has(e);
  }, "registerCommand", 0, function (e, t) {
    return d.set(e, t), () => {
      d.get(e) === t && d.delete(e);
    };
  }, "runCommand", 0, p], 16791);
  let g = (0, r.create)(e => ({
      open: !1,
      setOpen: t => e({
        open: t
      })
    })),
    b = (0, r.create)(e => ({
      open: !1,
      setOpen: t => e({
        open: t
      })
    }));
  function v() {
    return window.animoia ?? null;
  }
  async function x() {
    return (await v()?.listRecentProjects?.()) ?? [];
  }
  async function w(e) {
    return (await v()?.openRecentProject?.(e)) ?? !1;
  }
  async function _() {
    await v()?.clearRecentProjects?.();
  }
  async function S(e) {
    let t = v();
    if (!t?.chooseDirectory) return null;
    try {
      let r = e ? (0, u.pickerStartDirectory)(e) : null,
        i = await t.chooseDirectory(r);
      return i && e && (0, u.rememberPickedDirectory)(e, i), i;
    } catch {
      return null;
    }
  }
  async function M(e) {
    let t = v();
    if (!t?.openPath || !e) return !1;
    try {
      let r = await t.openPath(e);
      return r?.ok === !0;
    } catch {
      return !1;
    }
  }
  async function E(e) {
    let t = v();
    if (!t?.listPresets || !e) return [];
    try {
      return await t.listPresets(e);
    } catch {
      return [];
    }
  }
  async function A(e, t, r) {
    let i = v();
    if (!i?.savePreset || !e) return null;
    try {
      return await i.savePreset(e, t, r);
    } catch {
      return null;
    }
  }
  async function T(e) {
    let t = v();
    if (!t?.watchPresets) return !1;
    try {
      return await t.watchPresets(e);
    } catch {
      return !1;
    }
  }
  async function k(e, t, r) {
    let i = v();
    if (!i?.saveBinaryFile || !e) return {
      path: null,
      reason: null
    };
    try {
      let n = new Uint8Array(await r.arrayBuffer()),
        a = await i.saveBinaryFile(e, t, n);
      if ("string" == typeof a) return {
        path: a,
        reason: null
      };
      if (a && "object" == typeof a) return a.ok ? {
        path: a.path,
        reason: null
      } : {
        path: null,
        reason: a.code ?? "write failed"
      };
      return {
        path: null,
        reason: "write failed"
      };
    } catch (e) {
      return {
        path: null,
        reason: e instanceof Error ? e.message : String(e)
      };
    }
  }
  async function P({
    saveAs: e = !1
  } = {}) {
    let t = v();
    if (!t) return !1;
    let r = i.useEditor.getState(),
      n = h.useSaveState.getState(),
      a = await (0, l.buildProjectFileBytes)(r.project),
      o = n.fileName ?? (0, h.projectFileName)(r.project.name),
      s = e ? null : n.filePath,
      u = await t.saveFile(o, a, s);
    return !!u && ((0, h.markSavedWithMessage)(I(u), i.useEditor.getState().docVersion, u), !0);
  }
  function R(e) {
    let t = e.match(/^(.*?)(\d+)(\.moia)$/);
    return t ? `${t[1]}${Number(t[2]) + 1}${t[3]}` : e.replace(/\.moia$/i, "") + " 2.moia";
  }
  async function F() {
    let e = v();
    if (!e) return !1;
    let t = i.useEditor.getState(),
      r = h.useSaveState.getState();
    if (null === r.fileName) return !1;
    let n = await (0, l.buildProjectFileBytes)(t.project),
      a = R(r.fileName),
      o = null;
    if (r.filePath) {
      let e = Math.max(r.filePath.lastIndexOf("/"), r.filePath.lastIndexOf("\\"));
      o = e >= 0 ? r.filePath.slice(0, e + 1) + a : a;
    }
    let s = await e.saveFile(a, n, o);
    return !!s && ((0, h.markSavedWithMessage)(I(s), i.useEditor.getState().docVersion, s), !0);
  }
  async function O() {
    let e = v();
    if (!e) return !1;
    if (e.openProjectInNewInstance) return await e.openProjectInNewInstance();
    let t = await e.openFile();
    return !!t && (await C(t), !0);
  }
  async function C(e) {
    if (globalThis.AnimoiaMicrophone?.isActive() && !await globalThis.AnimoiaMicrophone.stop()) return;
    (0, a.beginBlockingLoad)(`Opening ${e.name}`);
    try {
      let t = await (0, l.parseProjectFileBytes)(new Uint8Array(e.contents), {
        fileName: e.name,
        filePath: e.path
      });
      (0, n.releaseDocumentMemory)(t), i.useEditor.getState().setProject(t), h.useSaveState.getState().markSaved(e.name, i.useEditor.getState().docVersion, e.path), await v()?.projectLoaded?.(e.path).catch(() => {}), await (0, a.blockingWaveformLoad)(t);
    } catch (e) {
      (0, s.isProjectLoadCancelled)(e) || (0, o.showErrorDialog)("Could not open project", e instanceof Error ? e.message : "The file could not be read as an Animoia project.");
    } finally {
      (0, a.endBlockingLoad)();
    }
  }
  function I(e) {
    let t = Math.max(e.lastIndexOf("/"), e.lastIndexOf("\\"));
    return t >= 0 ? e.slice(t + 1) : e;
  }
  e.s(["chooseDirectoryNative", 0, S, "clearRecentProjectsNative", 0, _, "dirValidNative", 0, y, "fileExistsNative", 0, m, "incrementFileName", 0, R, "isElectron", 0, function () {
    return null !== v();
  }, "listPresetsNative", 0, E, "listRecentProjectsNative", 0, x, "notifyRenderComplete", 0, function (e, t) {
    v()?.notifyRenderComplete?.(e, t ?? null);
  }, "onPresetsChangedNative", 0, function (e) {
    let t = v();
    if (!t?.onPresetsChanged) return () => {};
    try {
      return t.onPresetsChanged(e);
    } catch {
      return () => {};
    }
  }, "openPathNative", 0, M, "openProjectNative", 0, O, "openRecentProjectNative", 0, w, "respondToClosePrompt", 0, function (e) {
    g.getState().setOpen(!1);
    let t = v();
    if ("cancel" === e) return void t?.cancelClose?.();
    if (t) {
      if ("discard" === e) return void t.confirmClose();
      P().then(e => {
        e && t.confirmClose();
      });
    }
  }, "respondToRenderClosePrompt", 0, function (e) {
    if (b.getState().setOpen(!1), "cancel" === e) return void v()?.cancelClose?.();
    (0, f.cancelAllRenders)();
    let t = v();
    if (t) {
      if (i.useEditor.getState().docVersion > h.useSaveState.getState().savedVersion) return void g.getState().setOpen(!0);
      t.confirmClose();
    }
  }, "savePresetNative", 0, A, "saveProjectIncrementNative", 0, F, "saveProjectNative", 0, P, "saveSnapshotToPreferredDir", 0, k, "subscribeRecentProjects", 0, function (e) {
    return v()?.onRecentProjectsChanged?.(e) ?? (() => {});
  }, "supportsRecentProjects", 0, function () {
    let e = v();
    return !!(e?.listRecentProjects && e.openRecentProject && e.clearRecentProjects);
  }, "useClosePrompt", 0, g, "useElectronBridge", 0, function () {
    (0, t.useEffect)(() => {
      let e = v();
      if (!e) return;
      let t = e.onMenuCommand(async e => {
          if (['new', 'open', 'save', 'save-as', 'save-increment', 'undo', 'redo', 'close-request'].includes(e) && globalThis.AnimoiaMicrophone?.isActive() && !await globalThis.AnimoiaMicrophone.stop()) {
            window.dispatchEvent(new Event('animoia:recording-open'));
            if (e === 'close-request') v()?.cancelClose?.();
            return;
          }
          if ("new" === e) p("file.new");else if ("save" === e) P();else if ("save-as" === e) P({
            saveAs: !0
          });else if ("open" === e) O();else if ("save-increment" === e) F();else if ("undo" === e) i.useEditor.getState().undo();else if ("redo" === e) i.useEditor.getState().redo();else if ("select-all" === e || "select-inverse" === e) {
            let t = document.activeElement;
            if (t?.matches("input, textarea, select") || t?.isContentEditable) {
              "select-all" === e && document.execCommand("selectAll");
              return;
            }
            let r = (0, c.getShortcut)("select-all" === e ? "edit.selectAll" : "edit.selectInverse").split("+"),
              i = r[r.length - 1];
            (t ?? document.body).dispatchEvent(new KeyboardEvent("keydown", {
              key: i.startsWith("Key") ? i.slice(3).toLowerCase() : i.startsWith("Digit") ? i.slice(5) : i,
              code: i,
              ctrlKey: r.includes("Mod"),
              altKey: r.includes("Alt"),
              shiftKey: r.includes("Shift"),
              bubbles: !0,
              cancelable: !0
            }));
          } else ["cut", "copy", "paste"].includes(e) ? document.execCommand(e) : "close-request" === e && ((0, f.isRenderInProgress)() ? b.getState().setOpen(!0) : g.getState().setOpen(!0));
        }),
        r = e.onOpenProject(e => void C(e));
      return e.rendererReady(), () => {
        t(), r();
      };
    }, []);
    let e = (0, i.useEditor)(e => e.docVersion),
      r = (0, i.useEditor)(e => e.project.name),
      n = (0, h.useSaveState)(e => e.fileName),
      a = (0, h.useSaveState)(e => e.filePath),
      o = (0, h.useSaveState)(e => e.savedVersion);
    (0, t.useEffect)(() => {
      let t = v();
      t && (t.setDirty(e > o), t.setCanSaveIncrement(null !== n), t.setTitle(n ?? (0, h.projectFileName)(r), a));
    }, [e, o, n, a, r]), (0, t.useEffect)(() => {
      let e = () => v()?.setRendering?.((0, f.isRenderInProgress)() || !!globalThis.AnimoiaMicrophone?.isActive());
      e((0, f.isRenderInProgress)());
      let t = (0, f.subscribeRenderActive)(e),
        r = e => {
          ((0, f.isRenderInProgress)() || globalThis.AnimoiaMicrophone?.isActive()) && (e.preventDefault(), e.returnValue = "");
        };
      return window.addEventListener("beforeunload", r), window.addEventListener('animoia:recording-state', e), () => {
        t(), window.removeEventListener("beforeunload", r), window.removeEventListener('animoia:recording-state', e), v()?.setRendering?.(!1);
      };
    }, []);
  }, "useRenderClosePrompt", 0, b, "watchPresetsNative", 0, T, "windowControl", 0, function (e) {
    v()?.windowControl?.(e);
  }], 8499);
}
