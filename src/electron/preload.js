const { contextBridge, ipcRenderer, webFrame, webUtils } = require("electron")
const os = require("node:os")

function subscribe(channel, callback) {
  const listener = (_event, payload) => callback(payload)
  ipcRenderer.on(channel, listener)
  return () => ipcRenderer.removeListener(channel, listener)
}

contextBridge.exposeInMainWorld("animoia", {
  
  platform: process.platform,
  systemRamGb: os.totalmem() / 1024 ** 3,
  
  getGpuVramGb: () => ipcRenderer.invoke("system:gpu-memory-gb"),
  getPlaybackDiagnostics: () => ipcRenderer.invoke("system:playback-diagnostics"),



  openFile: () => ipcRenderer.invoke("file:open"),
  openCompoundAsset: () => ipcRenderer.invoke("compound-asset:open"),
  saveCompoundAsset: (name, contents) => ipcRenderer.invoke("compound-asset:save", { name, contents }),
  listRecentProjects: () => ipcRenderer.invoke("project:recents-list"),
  openRecentProject: (filePath) => ipcRenderer.invoke("project:recents-open", filePath),
  clearRecentProjects: () => ipcRenderer.invoke("project:recents-clear"),
  onRecentProjectsChanged: (callback) => subscribe("project:recents-changed", callback),
  projectLoaded: (filePath) => ipcRenderer.invoke("project:loaded", filePath),
  saveFile: (defaultName, contents, existingPath) =>
    ipcRenderer.invoke("file:save", { defaultName, contents, existingPath }),
  saveBinaryFile: (dirPath, fileName, data) =>
    ipcRenderer.invoke("file:save-binary", { dirPath, fileName, data }),


  chooseDirectory: (defaultPath) =>
    ipcRenderer.invoke("dialog:choose-directory", { defaultPath: defaultPath ?? null }),
  
  openPath: (filePath) => ipcRenderer.invoke("shell:open-path", filePath),
  getPathForFile: (file) => {
    try {
      return webUtils.getPathForFile(file) || null
    } catch {
      return null
    }
  },
  readMediaFile: (filePath) => ipcRenderer.invoke("file:read-media", filePath),
  beginMicrophoneTake: (metadata) => ipcRenderer.invoke('microphone:begin', metadata),
  appendMicrophoneTake: (id, data) => ipcRenderer.invoke('microphone:append', {id, data}),
  finishMicrophoneTake: (id) => ipcRenderer.invoke('microphone:finish', id),
  listMicrophoneTakes: () => ipcRenderer.invoke('microphone:list'),
  markMicrophoneTakeInserted: (id) => ipcRenderer.invoke('microphone:inserted', id),
  saveMicrophoneTake: (id) => ipcRenderer.invoke('microphone:save', id),
  showMicrophoneTakes: () => ipcRenderer.invoke('microphone:show'),
  
  listFontFiles: () => ipcRenderer.invoke("fonts:list-files"),
  
  readFontFile: (filePath) => ipcRenderer.invoke("fonts:read-file", filePath),
  listPresets: (dirPath) => ipcRenderer.invoke("presets:list", dirPath),
  savePreset: (dirPath, relPath, contents) => ipcRenderer.invoke("presets:save", { dirPath, relPath, contents }),
  watchPresets: (dirPath) => ipcRenderer.invoke("presets:watch", dirPath),
  onPresetsChanged: (callback) => subscribe("presets:changed", callback),
  onOpenProject: (callback) => subscribe("project:open", callback),
  onMenuCommand: (callback) => subscribe("menu:command", callback),
  rendererReady: () => ipcRenderer.send("renderer:ready"),


  bootDone: () => ipcRenderer.send("boot:done"),


  splashShow: () => ipcRenderer.send("splash:show"),





  splashStatus: (label, progress) =>
    ipcRenderer.send("splash:status", {
      label: String(label ?? ""),
      progress: typeof progress === "number" ? progress : null,
    }),
  setDirty: (dirty) => ipcRenderer.send("document:dirty", Boolean(dirty)),
  setRendering: (rendering) => ipcRenderer.send("document:rendering", Boolean(rendering)),
  setCanSaveIncrement: (enabled) => ipcRenderer.send("document:can-save-increment", Boolean(enabled)),
  setTitle: (fileName, filePath) => ipcRenderer.send("document:title", { fileName, filePath }),
  confirmClose: () => ipcRenderer.send("window:confirm-close"),



  openProjectInNewInstance: () => ipcRenderer.invoke("project:open-in-new-instance"),


  cancelClose: () => ipcRenderer.send("window:cancel-close"),
  windowControl: (action) => ipcRenderer.send("window:control", action),
  isWindowMaximized: () => ipcRenderer.invoke("window:is-maximized"),
  onWindowMaximizedChange: (callback) => subscribe("window:maximized", callback),
  notifyRenderComplete: (fileName, filePath) => ipcRenderer.send("render:complete", { fileName, filePath: filePath ?? null }),
  fileExists: (dirPath, fileName) => ipcRenderer.invoke("file:exists", { dirPath, fileName }),
  dirValid: (dirPath) => ipcRenderer.invoke("dir:valid", dirPath),






  activateLicense: (licenseKey) => ipcRenderer.invoke("license:activate", String(licenseKey ?? "")),

  deactivateLicense: (productId) => ipcRenderer.invoke("license:deactivate", String(productId ?? "")),
  licenseStatus: () => ipcRenderer.invoke("license:status"),

  openExternal: (url) => ipcRenderer.invoke("shell:open-external", String(url ?? "")),
  saveDiagnosticReport: (report) => ipcRenderer.invoke("diag:save-report", String(report)),
  diagnosticLogPath: () => ipcRenderer.invoke("diag:log-path"),
})

contextBridge.exposeInMainWorld("electronZoom", {
  setZoomFactor: (factor) => webFrame.setZoomFactor(factor),
})
