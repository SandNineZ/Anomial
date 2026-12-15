module.exports = {
  appName: "Anomial",
  projectExtension: "moia",
  
  presetExtension: "moiafx",
  window: {
    width: 1440,
    height: 900,
    minWidth: 900,
    minHeight: 620,
    backgroundColor: "#111113",
  },
  showDevTools: process.env.ANIMOIA_DEVTOOLS === "1",
  
  licenseServerUrl: process.env.ANIMOIA_LICENSE_SERVER || "https://animoia-licenses.animoia.workers.dev",
}
