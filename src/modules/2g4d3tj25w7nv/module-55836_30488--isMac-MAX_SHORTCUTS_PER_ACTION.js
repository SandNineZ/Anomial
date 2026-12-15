// Recovered factory; IDs 55836, 30488. Original names not inferred.
// Bundle: out/_next/static/chunks/2g4d3tj25w7nv.js
e => {
  "use strict";

  var t = e.i(35356);
  function r() {
    return "darwin" === function () {
      let e,
        t = "string" == typeof (e = globalThis.animoia?.platform) && e ? e : null;
      if ("darwin" === t || "win32" === t || "linux" === t) return t;
      if (t || "u" < typeof navigator) return "unknown";
      let r = navigator.userAgentData?.platform ?? "",
        o = navigator.platform ?? "",
        a = `${r} ${o}`;
      return /mac|iphone|ipad|ipod/i.test(a) ? "darwin" : /win/i.test(a) ? "win32" : /linux|android|cros/i.test(a) ? "linux" : "unknown";
    }();
  }
  e.s(["isMac", 0, r], 30488);
  let o = (e, t, r, o, a) => ({
      id: e,
      name: t,
      category: r,
      defaultBindings: "string" == typeof o ? [o] : o,
      description: a
    }),
    a = [o("file.new", "New project", "File", "Mod+Alt+KeyN", "Create a new project"), o("file.newComp", "New composition", "File", "Mod+KeyN", "Create a new composition"), o("file.compSettings", "Composition settings", "File", "Mod+KeyK", "Edit the settings of the composition on screen"), o("file.open", "Open project", "File", "Mod+KeyO", "Open a project file"), o("file.save", "Save project", "File", "Mod+KeyS", "Save the current project"), o("file.saveAs", "Save as", "File", "Mod+Shift+KeyS", "Save the project to a new file"), o("file.saveIncrement", "Save increment", "File", "Mod+Alt+KeyS", "Save a numbered copy"), o("file.export", "Export", "File", "Mod+KeyM", "Open render and export"), o("edit.undo", "Undo", "Edit", "Mod+KeyZ", "Undo the last change"), o("edit.redo", "Redo", "Edit", ["Mod+KeyY", "Mod+Shift+KeyZ"], "Redo the last undone project change (native and custom edits)"), o("edit.copy", "Copy", "Edit", "Mod+KeyC", "Copy selected layers, effects, or keyframes"), o("edit.cut", "Cut", "Edit", "Mod+KeyX", "Cut selected items"), o("edit.paste", "Paste", "Edit", "Mod+KeyV", "Paste copied items"), o("edit.duplicate", "Duplicate", "Edit", "Mod+Shift+KeyD", "Duplicate selected layers or effects"), o("edit.delete", "Delete", "Edit", ["Backspace", "Delete"], "Delete selected items"), o("edit.selectAll", "Select all", "Edit", "Mod+KeyA", "Select all items in context"), o("edit.selectInverse", "Select Inverse", "Edit", "Mod+KeyI", "Invert the selection of items in the active context"), o("edit.rename", "Rename", "Edit", ["Enter", "F2"], "Rename the selected layer or effect"), o("playback.toggle", "Play / pause", "Playback", "Space", "Toggle preview playback (hold to pan)"), o("playback.frameBack", "Previous frame", "Playback", ["ArrowLeft", "PageUp"], "Move back one frame (Shift for 10 frames)"), o("playback.frameForward", "Next frame", "Playback", ["ArrowRight", "PageDown"], "Move forward one frame (Shift for 10 frames)"), o("playback.start", "Go to beginning", "Playback", "Home", "Jump to composition start"), o("playback.end", "Go to end", "Playback", "End", "Jump to composition end"), o("playback.prevKeyframe", "Previous keyframe", "Playback", "KeyJ", "Jump to the previous visible keyframe"), o("playback.nextKeyframe", "Next keyframe", "Playback", "KeyK", "Jump to the next visible keyframe"), o("timeline.inPoint", "Trim in point to playhead", "Timeline", "Alt+BracketLeft", "Trim selected layers' start to the playhead"), o("timeline.outPoint", "Trim out point to playhead", "Timeline", "Alt+BracketRight", "Trim selected layers' end to the playhead"), o("timeline.moveIn", "Move in point to playhead", "Timeline", "BracketLeft", "Slide selected layers so they start at the playhead"), o("timeline.moveOut", "Move out point to playhead", "Timeline", "BracketRight", "Slide selected layers so they end at the playhead"), o("timeline.split", "Split clips", "Timeline", "Mod+KeyD", "Split clips at the playhead on the selected tracks"), o("timeline.workStart", "Set work area start", "Timeline", "KeyB", "Set work area start at playhead"), o("timeline.workEnd", "Set work area end", "Timeline", "KeyN", "Set work area end at playhead"), o("timeline.workClear", "Clear work area", "Timeline", "Mod+Alt+KeyB", "Reset the work area to the full composition"), o("timeline.trimComp", "Trim comp to work area", "Timeline", "Mod+Shift+KeyX", "Shrink the composition to the work area, sliding layers to match and trimming any that extend past the new bounds"), o("layers.position", "Reveal position", "Layers", "KeyP", "Show Position property"), o("layers.scale", "Reveal scale", "Layers", "KeyS", "Show Scale property"), o("layers.rotation", "Reveal rotation", "Layers", "KeyR", "Show Rotation property"), o("layers.anchor", "Reveal anchor point", "Layers", "KeyA", "Show Anchor Point property"), o("layers.opacity", "Reveal opacity", "Layers", "KeyT", "Show Opacity property"), o("layers.keyframes", "Reveal animated properties", "Layers", "KeyU", "Show properties with keyframes (every layer when nothing is selected)"), o("layers.collapse", "Collapse layer properties", "Layers", "KeyL", "Collapse expanded properties (every layer when nothing is selected)"), o("layers.precompose", "Pre-compose", "Layers", "Mod+Shift+KeyC", "Move selected layers into a new composition"), o("layers.jumpIn", "Go to layer in point", "Layers", "KeyI", "Jump the playhead to the selected layers' start"), o("layers.jumpOut", "Go to layer out point", "Layers", "KeyO", "Jump the playhead to the selected layers' end"), o("layers.nudgeLeft", "Nudge left", "Layers", "Alt+ArrowLeft", "Move selected layers 1px left (Shift for 10px)"), o("layers.nudgeRight", "Nudge right", "Layers", "Alt+ArrowRight", "Move selected layers 1px right (Shift for 10px)"), o("layers.nudgeUp", "Nudge up", "Layers", "ArrowUp", "Move selected layers 1px up (Shift for 10px)"), o("layers.nudgeDown", "Nudge down", "Layers", "ArrowDown", "Move selected layers 1px down (Shift for 10px)"), o("layers.bringForward", "Bring layer forward", "Layers", "Mod+BracketRight", "Move selected layers one step up the layer stack"), o("layers.sendBackward", "Send layer backward", "Layers", "Mod+BracketLeft", "Move selected layers one step down the layer stack"), o("layers.bringToFront", "Bring layer to front", "Layers", "Mod+Shift+BracketRight", "Move selected layers to the top of the layer stack"), o("layers.sendToBack", "Send layer to back", "Layers", "Mod+Shift+BracketLeft", "Move selected layers to the bottom of the layer stack"), o("keyframes.easyEase", "Easy ease", "Keyframes", "F9", "Apply Easy Ease to selected keyframes"), o("keyframes.easeIn", "Ease in", "Keyframes", "Shift+F9", "Apply Ease In to selected keyframes"), o("keyframes.easeOut", "Ease out", "Keyframes", "Mod+Shift+F9", "Apply Ease Out to selected keyframes"), o("keyframes.quickIn","Quick Ease In","Keyframes","Alt+F9","Apply the incoming handle of your assigned Easing preset"), o("keyframes.quickOut","Quick Ease Out","Keyframes","Alt+Shift+F9","Apply the outgoing handle of your assigned Easing preset"), o("tools.selection", "Selection tool", "Tools", "KeyV", "Activate the selection tool"), o("tools.hand", "Hand tool", "Tools", "KeyH", "Activate the hand (pan) tool"), o("tools.rotate", "Rotate tool", "Tools", "KeyW", "Activate the rotate tool"), o("tools.anchor", "Anchor point tool", "Tools", "KeyY", "Activate the pan-behind anchor tool"), o("tools.pen", "Pen tool", "Tools", "KeyG", "Activate the pen and mask tool"), o("tools.puppet", "Puppet tool", "Tools", "KeyP", "Activate the puppet pin tool (with no layers selected)"), o("view.rulers", "Toggle rulers", "View", "Mod+KeyR", "Show or hide rulers"), o("view.linkColumn", "Toggle Parent / Stencil", "View", "KeyX", "Switch the timeline's link column between Parent and Stencil"), o("view.fxConsole", "FX Console", "View", "Mod+Space", "Search and apply effects or presets from a popup at the pointer"), o("view.graphEditor", "Toggle Graph Editor", "View", "Shift+F3", "Swap the timeline strips for a value graph of the one selected animated property"),o("timeline.rippleDelete","Ripple delete","Timeline","Shift+Delete","Delete selected clips and close gaps on their tracks"),o("timeline.rippleIn","Ripple trim start to playhead","Timeline","Mod+Alt+BracketLeft","Trim source start and close the gap"),o("timeline.rippleOut","Ripple trim end to playhead","Timeline","Mod+Alt+BracketRight","Trim end and shift following clips"),o("timeline.link","Link clips","Timeline","Mod+Alt+KeyL","Move and edit linked clips together"),o("timeline.unlink","Unlink clips","Timeline","Mod+Alt+Shift+KeyL","Remove clip links"),o("timeline.crossfade","Audio crossfade","Timeline",[],"Equal-power crossfade across adjacent cuts with available source handles")],
    n = "animoia-shortcuts-v3",
    l = "animoia-shortcuts-v2",
    s = {},
    i = new Set();
  function c(e) {
    let t = "string" == typeof e ? [e] : Array.isArray(e) ? e : [],
      r = [];
    for (let e of t) if (!("string" != typeof e || "" === e || r.includes(e)) && (r.push(e), r.length >= 3)) break;
    return r;
  }
  s = {};
  try {
    let e = localStorage.getItem(n) ?? localStorage.getItem(l),
      t = JSON.parse(e || "{}");
    for (let [e, r] of Object.entries(t)) {
      let t = c(r);
      t.length > 0 && (s[e] = t);
    }
  } catch {
    s = {};
  }
  try {
    if (localStorage.getItem("animoia:timeline-shortcuts-v4") !== "1") {
      s["timeline.split"] = ["Mod+KeyD"];
      if ((s["edit.duplicate"] ?? ["Mod+KeyD"]).includes("Mod+KeyD")) s["edit.duplicate"] = ["Mod+Shift+KeyD"];
      localStorage.setItem(n, JSON.stringify(s));
      localStorage.setItem("animoia:timeline-shortcuts-v4", "1");
    }
  } catch {}
  try {
    if (localStorage.getItem('animoia:frame-arrows-v1') !== '1') {
      for (const [id, key, fallback] of [['playback.frameBack', 'ArrowLeft', 'PageUp'], ['playback.frameForward', 'ArrowRight', 'PageDown']]) s[id] = [key, ...(s[id] ?? [fallback]).filter(binding => binding !== key)].slice(0, 3);
      for (const [id, key] of [['layers.nudgeLeft', 'ArrowLeft'], ['layers.nudgeRight', 'ArrowRight']]) if (s[id]?.includes(key)) s[id] = s[id].map(binding => binding === key ? 'Alt+' + key : binding);
      localStorage.setItem(n, JSON.stringify(s));
      localStorage.setItem('animoia:frame-arrows-v1', '1');
    }
  } catch {}
  try {
    if(localStorage.getItem('animoia:redo-shortcuts-v1')!=='1'){
      const redo=s['edit.redo'];
      if(redo){
        if(redo.length===1&&redo[0]==='Mod+Shift+KeyZ')delete s['edit.redo'];
        else s['edit.redo']=c(['Mod+KeyY',...redo,'Mod+Shift+KeyZ']);
      }
      // Ctrl+Y now belongs to Redo. Release an old user assignment of that
      // exact chord, keeping its other bindings or its original defaults.
      for(const [id,bindings] of Object.entries(s))if(id!=='edit.redo'&&bindings.includes('Mod+KeyY')){
        const rest=bindings.filter(binding=>binding!=='Mod+KeyY');if(rest.length)s[id]=rest;else delete s[id];
      }
      localStorage.setItem(n,JSON.stringify(s));
      localStorage.setItem('animoia:redo-shortcuts-v1','1');
    }
  } catch {}
  a.push(o("layers.createCompoundClip", "Create Compound Clip", "Layers", "Mod+KeyG", "Group selected clips into one editable compound clip"));
  const shortcutLabels = new Map();
  let shortcutSnapshot = JSON.stringify(s);
  const readShortcutSnapshot = () => shortcutSnapshot;
  const subscribeShortcuts = listener => { i.add(listener); return () => i.delete(listener); };
  let d = () => {
    shortcutSnapshot = JSON.stringify(s);
    shortcutLabels.clear();
    i.forEach(listener => listener());
  };
  function u(e, t) {
    let r = {
        ...s
      },
      o = c(t);
    0 === o.length ? delete r[e] : r[e] = o, s = r;
    try {
      localStorage.setItem(n, JSON.stringify(s));
    } catch {}
    d();
  }
  const defaultsById=new Map(a.map(command=>[command.id,command.defaultBindings]));
  let p = e => defaultsById.get(e) ?? [],
    m = e => s[e] ?? p(e),
    f = e => m(e)[0] ?? "",
    h = ["ControlLeft", "ControlRight", "MetaLeft", "MetaRight", "AltLeft", "AltRight", "ShiftLeft", "ShiftRight"];
  function g(e) {
    let t = [];
    return (e.metaKey || e.ctrlKey) && t.push("Mod"), e.altKey && t.push("Alt"), e.shiftKey && t.push("Shift"), h.includes(e.code) || t.push(function (e) {
      let t = e.key;
      if ("string" == typeof t && 1 === t.length) {
        let e = t.toUpperCase();
        if (/^[A-Z]$/.test(e)) return `Key${e}`;
        if (/^[0-9]$/.test(t)) return `Digit${t}`;
      }
      return e.code;
    }(e)), t.join("+");
  }
  function b(e) {
    let t = r();
    return e.split("+").map(e => "Mod" === e ? t ? "⌘" : "Ctrl" : "Alt" === e ? t ? "⌥" : "Alt" : "Shift" === e ? "⇧" : e.replace(/^Key/, "").replace(/^Digit/, "").replace("BracketLeft", "[").replace("BracketRight", "]").replace("Semicolon", ";").replace("Quote", "'").replace("Equal", "=").replace("Minus", "−").replace("Slash", "/").replace("ArrowLeft", "←").replace("ArrowRight", "→").replace("ArrowUp", "↑").replace("ArrowDown", "↓").replace(/^Delete$/, "Del")).join(t ? "" : "+");
  }
  e.s(["MAX_SHORTCUTS_PER_ACTION", 0, 3, "SHORTCUT_COMMANDS", 0, a, "eventToBinding", 0, g, "findShortcutConflict", 0, function (e, t) {
    return a.find(r => r.id !== e && m(r.id).includes(t));
  }, "formatShortcut", 0, b, "getShortcut", 0, f, "getShortcuts", 0, m, "isShortcutCustomized", 0, function (e) {
    let t = m(e),
      r = p(e);
    return t.length !== r.length || t.some((e, t) => e !== r[t]);
  }, "matchesShortcut", 0, function (e, t) {
    let r = g(e);
    return m(t).includes(r);
  }, "matchesShortcutIgnoringShift", 0, function (e, t) {
    let r = g(e).replace("Shift+", "");
    return m(t).some(e => e.replace("Shift+", "") === r);
  }, "removeShortcutAt", 0, function (e, t) {
    let r = m(e);
    r.length <= 1 || t < 0 || t >= r.length || u(e, r.filter((e, r) => r !== t));
  }, "resetAllShortcuts", 0, function () {
    s = {};
    try {
      localStorage.removeItem(n), localStorage.removeItem(l);
    } catch {}
    d();
  }, "resetShortcut", 0, function (e) {
    u(e, []);
  }, "setShortcut", 0, function (e, t, r = 0) {
    let o = m(e).filter((e, o) => e !== t || o === r);
    r >= o.length ? o.push(t) : o[r] = t, u(e, o);
  }, "shortcutLabel", 0, function (e) {
    if (!shortcutLabels.has(e)) shortcutLabels.set(e, b(f(e)));
    return shortcutLabels.get(e);
  }, "useShortcutsVersion", 0, function () {
    return (0, t.useSyncExternalStore)(subscribeShortcuts, readShortcutSnapshot, () => "");
  }], 55836);
}
