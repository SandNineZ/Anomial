










const { contextBridge, ipcRenderer } = require("electron")

contextBridge.exposeInMainWorld("animoiaSplash", {
  onStatus: (callback) => {
    ipcRenderer.on("splash:status", (_event, payload) => {
      callback(payload)
    })
  },
})
