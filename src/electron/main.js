const { app, BrowserWindow, dialog, ipcMain, Menu, Notification, protocol, net, shell } = require("electron")
const fs = require("node:fs/promises")
const { randomUUID } = require("node:crypto")
const path = require("node:path")
const { pathToFileURL, fileURLToPath } = require("node:url")
const config = require("./config")
const { registerLicenseIpc } = require("./license")
const { createRecentProjects } = require("./recent-projects")
const windowIcon = path.join(__dirname, "..", "out", "anomial-mark.png")

const deliveredProjects = new Set()
const recentProjects = createRecentProjects({
  filePath: () => path.join(app.getPath("userData"), "recent-projects.json"),
  onChange: (entries) => {
    createMenu()
    if (mainWindow && !mainWindow.isDestroyed()) mainWindow.webContents.send("project:recents-changed", entries)
  },
})

function openRecentProject(filePath) {
  return recentProjects.open(filePath, relaunchWithProject)
}

protocol.registerSchemesAsPrivileged([
  { scheme: "animoia", privileges: { standard: true, secure: true, supportFetchAPI: true, corsEnabled: true } },
])

let mainWindow = null
let splashWindow = null
let pendingProject = null
let rendererReady = false
let dirty = false



let rendering = false
let allowClose = false



let pendingRelaunchProject = null














function argToPath(arg, cwd) {
  if (/^file:\/\//i.test(arg)) {
    try {
      return fileURLToPath(arg)
    } catch {
      return null
    }
  }

  if (/^[a-z][a-z0-9+.-]*:\/\//i.test(arg)) return null
  return path.resolve(cwd, arg)
}





function projectPathFromArgv(argv, cwd = process.cwd()) {
  const args = argv.slice(app.isPackaged ? 1 : 2)
  const suffix = `.${config.projectExtension}`
  for (const arg of args) {
    if (arg.startsWith("-")) continue
    const resolved = argToPath(arg, cwd)
    if (resolved && resolved.toLowerCase().endsWith(suffix)) return resolved
  }
  return null
}






const gotSingleInstanceLock = app.requestSingleInstanceLock()
if (!gotSingleInstanceLock) {
  app.quit()
} else {
  app.on("second-instance", (_event, argv, workingDirectory) => {
    if (mainWindow) {
      if (mainWindow.isMinimized()) mainWindow.restore()







      if (!splashWindow) {
        mainWindow.show()
        mainWindow.focus()
      }
    }




    const filePath = projectPathFromArgv(argv, workingDirectory || process.cwd())
    if (filePath) void openProject(filePath)
  })
}

function sendCommand(command) {
  mainWindow?.webContents.send("menu:command", command)
}

function createMenu() {
  const template = [
    {
      label: "File",
      submenu: [


        { label: "New", click: () => sendCommand("new") },
        { type: "separator" },
        { label: "Open…", click: () => sendCommand("open") },
        {
          label: "Open Recent",
          submenu: [
            ...(recentProjects.list().length
              ? recentProjects.list().map((entry) => ({
                  label: `${entry.name} — ${entry.path}`.replace(/&/g, "&&"),
                  click: () => void openRecentProject(entry.path),
                }))
              : [{ label: "No recent projects", enabled: false }]),
            { type: "separator" },
            { label: "Clear Recent", enabled: recentProjects.list().length > 0, click: () => void recentProjects.clear() },
          ],
        },
        { type: "separator" },
        { label: "Save", click: () => sendCommand("save") },
        { label: "Save As…", click: () => sendCommand("save-as") },
        { label: "Save Increment", click: () => sendCommand("save-increment") },
        { type: "separator" },
        process.platform === "darwin" ? { role: "close" } : { role: "quit" },
      ],
    },
    {
      label: "Edit",
      submenu: [


        { label: "Undo", click: () => sendCommand("undo") },
        { label: "Redo", click: () => sendCommand("redo") },
        { type: "separator" },
        { label: "Cut", click: () => sendCommand("cut") },
        { label: "Copy", click: () => sendCommand("copy") },
        { label: "Paste", click: () => sendCommand("paste") },
        { label: "Select All", click: () => sendCommand("select-all") },
        { label: "Select Inverse", click: () => sendCommand("select-inverse") },
      ],
    },
    {
      label: "View",
      submenu: [















        { label: "Reload", click: () => mainWindow?.webContents.reload() },

        { role: "toggleDevTools" },
        { type: "separator" },
        { label: "Actual Size", click: () => setZoomFactor(1) },
        { label: "Zoom In", click: () => setZoomFactor(zoomFactor() + ZOOM_STEP) },
        { label: "Zoom Out", click: () => setZoomFactor(zoomFactor() - ZOOM_STEP) },


        { role: "togglefullscreen" },
      ],
    },
  ]
  if (process.platform === "darwin") {
    template.unshift({ role: "appMenu" })





    template.push({ role: "windowMenu" })
  }
  Menu.setApplicationMenu(Menu.buildFromTemplate(template))
}




const ZOOM_STEP = 0.05
const ZOOM_MIN = 0.5
const ZOOM_MAX = 2


function zoomFactor() {
  return mainWindow?.webContents.getZoomFactor() ?? 1
}

function setZoomFactor(factor) {
  if (!mainWindow || mainWindow.isDestroyed()) return


  const stepped = Math.round(factor / ZOOM_STEP) * ZOOM_STEP
  mainWindow.webContents.setZoomFactor(Math.min(ZOOM_MAX, Math.max(ZOOM_MIN, stepped)))
}


async function readProject(filePath) {
  const buf = await fs.readFile(filePath)

  deliveredProjects.add(filePath)
  return { path: filePath, name: path.basename(filePath), contents: new Uint8Array(buf) }
}


async function openProject(filePath) {
  if (rendererReady && mainWindow) {
    void relaunchWithProject(filePath)
    return
  }
  try {
    const payload = await readProject(filePath)
    pendingProject = payload










    if (!mainWindow && app.isReady()) {
      startEditorSession()
      return
    }




    deliverPendingProject()
  } catch (error) {
    dialog.showErrorBox("Could not open project", error instanceof Error ? error.message : String(error))


    pendingProject = null
    if (bootDone) revealMainWindow("launch document unreadable")
  }
}


function deliverPendingProject() {
  if (!pendingProject || !rendererReady || !mainWindow || mainWindow.isDestroyed()) return
  mainWindow.webContents.send("project:open", pendingProject)
  pendingProject = null
}


function relaunchArgs(filePath) {
  const suffix = `.${config.projectExtension}`
  const args = process.argv.slice(1).filter((arg) => !arg.toLowerCase().endsWith(suffix))
  args.push(filePath)
  return args
}


async function relaunchWithProject(filePath) {
  try {


    await fs.access(filePath, require("node:fs").constants.R_OK)
  } catch {
    dialog.showErrorBox("Could not open project", `${filePath} could not be read.`)
    return false
  }
  if (isRunningFromAppImageMount() && !appImageLauncher()) {
    dialog.showErrorBox("Could not open project", "The AppImage launcher is missing or was moved. Keep this session open and restart Animoia from its AppImage to open a different project.")
    return false
  }
  pendingRelaunchProject = filePath
  if (!mainWindow) {
    performPendingRelaunch()
    return true
  }








  mainWindow.close()
  return true
}


function raiseRelaunchSplash() {
  clearSplashWatchdog()
  splashStatus = { label: "Opening Project", progress: null }
  if (!splashWindow) createSplash()
  else sendSplashStatus()
}



function isRunningFromAppImageMount() {
  if (process.platform !== "linux" || !app.isPackaged) return false
  const appDir = process.env.APPDIR
  if (!appDir || !path.isAbsolute(appDir)) return false
  const fromAppDir = path.relative(appDir, process.execPath || "")
  return fromAppDir !== "" && fromAppDir !== ".." && !fromAppDir.startsWith(`..${path.sep}`) && !path.isAbsolute(fromAppDir)
}


function appImageLauncher() {
  if (!isRunningFromAppImageMount()) return null
  const appImage = process.env.APPIMAGE
  if (!appImage || !path.isAbsolute(appImage)) return null
  if (!require("node:fs").existsSync(appImage)) return null
  return appImage
}


const WAIT_FOR_EXIT_THEN_EXEC = 'while kill -0 "$0" 2>/dev/null; do sleep 0.1; done; exec "$@"'


function relaunchAppImageAfterExit(appImage, args) {
  const child = require("node:child_process").spawn(
    "/bin/sh",
    ["-c", WAIT_FOR_EXIT_THEN_EXEC, String(process.pid), appImage, ...args],
    { detached: true, stdio: "ignore" },
  )
  child.once("spawn", () => app.quit())
  child.once("error", (error) => {
    dialog.showErrorBox(`Could not restart ${config.appName}`, `The AppImage could not be restarted: ${error.message}`)
    app.quit()
  })
  child.unref()
}

function performPendingRelaunch() {
  if (!pendingRelaunchProject) return
  const args = relaunchArgs(pendingRelaunchProject)


  const appImage = appImageLauncher()
  if (appImage) {
    try {
      relaunchAppImageAfterExit(appImage, args)
    } catch (error) {
      dialog.showErrorBox(`Could not restart ${config.appName}`, `The AppImage could not be restarted: ${error instanceof Error ? error.message : String(error)}`)
      app.quit()
    }
  } else if (isRunningFromAppImageMount()) {
    dialog.showErrorBox(`Could not restart ${config.appName}`, "The AppImage launcher is no longer available. Open the AppImage again to start a new session.")
    app.quit()
  } else {
    app.relaunch({ args })
    app.quit()
  }
  pendingRelaunchProject = null
  clearSplashWatchdog()
}

function parseVramBytes(value) {




  const bytes = Number(value)
  return Number.isFinite(bytes) && bytes >= 32 * 1024 * 1024 ? bytes : null
}

function execFileText(file, args, timeout = 5000) {
  const { execFile } = require("node:child_process")
  const { promisify } = require("node:util")
  return promisify(execFile)(file, args, { windowsHide: true, timeout }).then(({ stdout }) => String(stdout).trim())
}

async function readNvidiaSmiMemoryBytes() {




  if (process.platform === "darwin") return null
  try {


    const out = await execFileText("nvidia-smi", ["--query-gpu=memory.total", "--format=csv,noheader,nounits"])
    const mib = Math.max(...out.split(/\r?\n/).map((l) => Number(l.trim())).filter((n) => Number.isFinite(n) && n > 0), 0)
    return mib > 0 ? parseVramBytes(mib * 1024 * 1024) : null
  } catch {
    return null
  }
}

async function readWindowsGpuMemoryBytes() {
  if (process.platform !== "win32") return null
  try {




    const script = [
      "$ErrorActionPreference = 'SilentlyContinue'",
      "$root = 'HKLM:\\SYSTEM\\CurrentControlSet\\Control\\Video'",
      "$values = Get-ChildItem $root -Recurse | ForEach-Object {",
      "  $v = (Get-ItemProperty $_.PSPath).'HardwareInformation.qwMemorySize'",
      "  if ($v -is [byte[]]) {",
      "    $b = New-Object byte[] 8",
      "    [Array]::Copy($v, $b, [Math]::Min($v.Length, 8))",
      "    [BitConverter]::ToUInt64($b, 0)",
      "  } elseif ($null -ne $v) { [UInt64]$v }",
      "}",
      "$values | Sort-Object -Descending | Select-Object -First 1",
    ].join("; ")
    const stdout = await execFileText("powershell.exe", ["-NoProfile", "-NonInteractive", "-Command", script])
    return parseVramBytes(stdout)
  } catch {
    return null
  }
}

async function readWindowsAdapterRamBytes() {



  if (process.platform !== "win32") return null
  try {
    const script = "(Get-CimInstance Win32_VideoController | Measure-Object -Property AdapterRAM -Maximum).Maximum"
    const stdout = await execFileText("powershell.exe", ["-NoProfile", "-NonInteractive", "-Command", script])
    return parseVramBytes(stdout)
  } catch {
    return null
  }
}


function parseMacVramString(value) {
  if (typeof value !== "string") return null
  const match = /^\s*([\d.]+)\s*(gb|mb)?\s*$/i.exec(value)
  if (!match) return null
  const n = Number(match[1])
  if (!Number.isFinite(n) || n <= 0) return null
  return /gb/i.test(match[2] ?? "") ? n * 1024 ** 3 : n * 1024 ** 2
}


async function readMacGpuMemoryBytes() {
  if (process.platform !== "darwin") return null
  try {



    const out = await execFileText("system_profiler", ["-json", "SPDisplaysDataType"], 12_000)
    const parsed = JSON.parse(out)
    const gpus = Array.isArray(parsed?.SPDisplaysDataType) ? parsed.SPDisplaysDataType : []
    let best = 0
    for (const gpu of gpus) {
      if (!gpu || typeof gpu !== "object") continue


      for (const key of ["spdisplays_vram", "_spdisplays_vram", "spdisplays_vramShared", "_spdisplays_vramShared"]) {
        const bytes = parseMacVramString(gpu[key])
        if (bytes && bytes > best) best = bytes
      }
    }
    return best > 0 ? parseVramBytes(best) : null
  } catch {
    return null
  }
}

async function detectGpuMemoryGb() {
  let bytes =
    (await readNvidiaSmiMemoryBytes()) ??
    (await readWindowsGpuMemoryBytes()) ??
    (await readWindowsAdapterRamBytes()) ??
    (await readMacGpuMemoryBytes())
  if (!bytes) {
    try {
      const info = await app.getGPUInfo("complete")
      const candidates = []
      const collect = (value) => {
        if (!value || typeof value !== "object") return
        for (const [key, child] of Object.entries(value)) {
          if (/video.?memory|dedicated.?memory|vram/i.test(key)) {
            const n = Number(child)
            if (Number.isFinite(n) && n > 0) {

              candidates.push(n < 1024 * 1024 ? n * 1024 * 1024 : n)
            }
          }
          if (child && typeof child === "object") collect(child)
        }
      }
      collect(info)
      bytes = candidates.map(parseVramBytes).filter(Boolean).sort((a, b) => b - a)[0] ?? null
    } catch {
      bytes = null
    }
  }
  return bytes ? Math.round((bytes / 2 ** 30) * 100) / 100 : null
}


let splashStatus = { label: "Starting Up", progress: null }


let rendererReportedStatus = false


function sendSplashStatus() {
  if (!splashWindow || splashWindow.isDestroyed()) return
  if (splashWindow.webContents.isLoading()) return
  splashWindow.webContents.send("splash:status", splashStatus)
}


function setSplashStatusFromMain(label) {
  if (rendererReportedStatus) return
  splashStatus = { label, progress: null }
  sendSplashStatus()
}

function createSplash() {
  splashWindow = new BrowserWindow({


    width: 420,
    height: 300,
    frame: false,
    transparent: true,
    resizable: false,
    maximizable: false,
    fullscreenable: false,
    alwaysOnTop: true,
    skipTaskbar: true,
    hasShadow: false,
    title: config.appName,
    icon: windowIcon,
    webPreferences: {
      sandbox: true,
      contextIsolation: true,
      nodeIntegration: false,

      preload: path.join(__dirname, "splash-preload.js"),
    },
  })







  splashWindow.loadFile(path.join(__dirname, "splash.html"))



  splashWindow.webContents.once("did-finish-load", sendSplashStatus)
  splashWindow.on("closed", () => { splashWindow = null })
}

function closeSplash() {
  if (!splashWindow) return
  splashWindow.destroy()
  splashWindow = null
}


let readyToShow = false
let bootDone = false


function revealMainWindow(reason = "unspecified") {
  if (!mainWindow || mainWindow.isDestroyed()) return




  void appendDiag(`reveal via ${reason} (splashUp=${Boolean(splashWindow)}, visible=${mainWindow.isVisible()})`)







  if (!mainWindow.isVisible()) {



    if (!mainWindow.isMaximized() && !mainWindow.isFullScreen()) mainWindow.maximize()
    mainWindow.show()
  }
  closeSplash()
  clearSplashWatchdog()
}


function showSplashOverEditor() {
  if (!mainWindow || mainWindow.isDestroyed()) return
  if (!splashWindow) createSplash()
  if (mainWindow.isVisible()) mainWindow.hide()
  armSplashWatchdog()
}

let splashWatchdog = null

function armSplashWatchdog() {
  clearSplashWatchdog()
  splashWatchdog = setTimeout(() => {
    splashWatchdog = null
    revealMainWindow("post-launch splash watchdog")
  }, 30_000)
}

function clearSplashWatchdog() {
  if (splashWatchdog) {
    clearTimeout(splashWatchdog)
    splashWatchdog = null
  }
}


function resetWindowSessionState() {
  allowClose = false
  readyToShow = false
  bootDone = false
  rendererReady = false
  dirty = false
  rendering = false
  rendererReportedStatus = false
  splashStatus = { label: "Starting Up", progress: null }
}


function startEditorSession() {


  if (!gotSingleInstanceLock || mainWindow || splashWindow) return
  resetWindowSessionState()
  createSplash()








  whenSplashLoaded(createWindow)
}


function whenSplashLoaded(callback) {
  let done = false
  const run = () => {
    if (done) return
    done = true
    clearTimeout(timer)
    callback()
  }
  const timer = setTimeout(run, 500)
  if (!splashWindow || splashWindow.isDestroyed()) return run()
  if (!splashWindow.webContents.isLoading()) return run()
  splashWindow.webContents.once("did-finish-load", run)
}

function createWindow() {


  void appendDiag(`--- launch: ${app.getVersion()}, ${process.platform}, packaged=${app.isPackaged} ---`)
  mainWindow = new BrowserWindow({
    ...config.window,
    title: config.appName,
    icon: windowIcon,
    frame: false,
    show: false,
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: false,



      backgroundThrottling: false,
    },
  })














  mainWindow.once("ready-to-show", () => {
    readyToShow = true
    if (bootDone) revealMainWindow("ready-to-show")
  })












  mainWindow.webContents.on("did-fail-load", (_event, _code, _desc, _url, isMainFrame) => {
    if (!isMainFrame) return
    readyToShow = true
    revealMainWindow("did-fail-load (main frame)")
  })



  mainWindow.webContents.once("did-finish-load", () => {
    readyToShow = true
    void appendDiag(`did-finish-load (bootDone=${bootDone})`)
    if (bootDone) revealMainWindow("did-finish-load")
  })
  mainWindow.webContents.on("render-process-gone", (_event, details) => {




    void appendDiag(`render-process-gone reason=${details?.reason} exitCode=${details?.exitCode}`)
    readyToShow = true
    revealMainWindow("render-process-gone")
  })



  setTimeout(() => {
    if (!mainWindow || mainWindow.isDestroyed()) return





    readyToShow = true


    void appendDiag("WARNING: 30s launch net fired — boot:done never arrived")
    revealMainWindow("30s launch safety net")
  }, 30_000)
  mainWindow.on("close", (event) => {



    if (dirty || rendering) {
      if (!allowClose) {
        event.preventDefault()
        sendCommand("close-request")
        return
      }
    }




    if (pendingRelaunchProject) raiseRelaunchSplash()
  })
  mainWindow.on("closed", () => {
    mainWindow = null





    if (pendingRelaunchProject) {
      performPendingRelaunch()
      return
    }



    closeSplash()
  })







  const sendMaximized = () => {
    if (!mainWindow) return
    mainWindow.webContents.send("window:maximized", mainWindow.isMaximized() || mainWindow.isFullScreen())
  }
  for (const event of ["maximize", "unmaximize", "enter-full-screen", "leave-full-screen"]) {
    mainWindow.on(event, sendMaximized)
  }

  const devServer = process.argv.includes("--dev-server")
  if (devServer) mainWindow.loadURL("http://localhost:3000")
  else mainWindow.loadURL("animoia://app/index.html")


  setSplashStatusFromMain("Loading Application")
  if (config.showDevTools) mainWindow.webContents.openDevTools({ mode: "detach" })
}




if (process.platform === "win32") app.setAppUserModelId("com.animoia.app")

app.whenReady().then(async () => {
  if (!gotSingleInstanceLock) return
  await recentProjects.load()
  protocol.handle("animoia", (request) => {
    const url = new URL(request.url)
    let relativePath = decodeURIComponent(url.pathname).replace(/^\/+/, "") || "index.html"
    if (relativePath.endsWith("/")) relativePath += "index.html"
    const outputRoot = path.resolve(__dirname, "..", "out")
    const filePath = path.resolve(outputRoot, relativePath)
    if (!filePath.startsWith(outputRoot + path.sep) && filePath !== outputRoot) {
      return new Response("Forbidden", { status: 403 })
    }
    return net.fetch(pathToFileURL(filePath).toString())
  })





  const { session } = require("electron")



  session.defaultSession.setPermissionRequestHandler((_wc, _permission, callback) => callback(true))
  session.defaultSession.setPermissionCheckHandler(() => true)
  createMenu()



  const initialProject = projectPathFromArgv(process.argv)
  if (initialProject) void openProject(initialProject)

  startEditorSession()




  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length > 0) return
    startEditorSession()
  })

})


let quitRequested = false
app.on("before-quit", () => { quitRequested = true })

app.on("window-all-closed", () => {



  if (pendingRelaunchProject) {
    performPendingRelaunch()
    return
  }
  if (process.platform !== "darwin" || quitRequested) app.quit()
})
app.on("open-file", (event, filePath) => { event.preventDefault(); void openProject(filePath) })

ipcMain.handle("system:gpu-memory-gb", () => detectGpuMemoryGb())

ipcMain.handle("file:open", async () => {
  const result = await dialog.showOpenDialog(mainWindow, { properties: ["openFile"], filters: [{ name: `${config.appName} Project`, extensions: [config.projectExtension] }] })
  return result.canceled ? null : readProject(result.filePaths[0])
})

async function compoundAssetDirectory() {
  const directory = path.join(app.getPath("userData"), "Assets")
  await fs.mkdir(directory, { recursive: true })
  return directory
}

const compoundAssetFilters = [{ name: `${config.appName} asset`, extensions: [config.projectExtension] }]

ipcMain.handle("compound-asset:open", async () => {
  const result = await dialog.showOpenDialog(mainWindow, {
    title: "Import from Assets",
    defaultPath: await compoundAssetDirectory(),
    properties: ["openFile"],
    filters: compoundAssetFilters,
  })
  if (result.canceled || !result.filePaths.length) return null
  const filePath = result.filePaths[0]
  return { path: filePath, name: path.basename(filePath), contents: new Uint8Array(await fs.readFile(filePath)) }
})

ipcMain.handle("compound-asset:save", async (_event, { name, contents } = {}) => {
  const defaultName = typeof name === "string" ? name.replace(/[^\p{L}\p{N}_ -]/gu, "").trim().slice(0, 100) : ""
  if (!ArrayBuffer.isView(contents) || !contents.byteLength) throw Error("Empty compound asset")
  const result = await dialog.showSaveDialog(mainWindow, {
    title: "Save Compound Clip to Assets",
    defaultPath: path.join(await compoundAssetDirectory(), safeBasename((defaultName || "Compound Clip") + ".moia")),
    filters: compoundAssetFilters,
  })
  if (result.canceled || !result.filePath) return null
  const temporary = path.join(path.dirname(result.filePath), ".compound-" + randomUUID() + ".tmp")
  try {
    await fs.writeFile(temporary, contents, { flag: "wx" })
    await fs.rename(temporary, result.filePath)
  } finally {
    await fs.unlink(temporary).catch(() => {})
  }
  return result.filePath
})

ipcMain.handle("file:save", async (_event, { defaultName, contents, existingPath }) => {
  let filePath = existingPath
  if (!filePath) {
    const result = await dialog.showSaveDialog(mainWindow, { defaultPath: defaultName, filters: [{ name: `${config.appName} Project`, extensions: [config.projectExtension] }] })
    if (result.canceled || !result.filePath) return null
    filePath = result.filePath
  }




  const size = contents?.byteLength ?? contents?.length ?? 0
  void appendDiag(`file:save begin bytes=${size} path=${filePath}`)
  try {
    await fs.writeFile(filePath, Buffer.from(contents))
  } catch (error) {
    void appendDiag(`file:save FAILED (${error && error.code}) :: ${error instanceof Error ? error.message : String(error)}`)
    throw error
  }
  void appendDiag(`file:save done bytes=${size}`)
  await recentProjects.record(filePath)
  return filePath
})


async function existingDirectory(dirPath) {
  if (typeof dirPath !== "string" || !dirPath.trim()) return null
  const normalized = path.normalize(dirPath)
  try {
    const stat = await fs.stat(normalized)
    return stat.isDirectory() ? normalized : null
  } catch {
    return null
  }
}

ipcMain.handle("dialog:choose-directory", async (_event, payload) => {

  const requested = typeof payload === "string" ? payload : payload?.defaultPath
  const options = { properties: ["openDirectory", "createDirectory"] }
  const startDir = await existingDirectory(requested)
  if (startDir) options.defaultPath = startDir
  const result = await dialog.showOpenDialog(mainWindow, options)
  return result.canceled || result.filePaths.length === 0 ? null : result.filePaths[0]
})


const WIN_RESERVED = /^(con|prn|aux|nul|com[1-9]|lpt[1-9])$/i
function safeBasename(name, platform = process.platform) {
  let ext = path.extname(name)
  let stem = name.slice(0, name.length - ext.length)




  if (!ext && /^\.+[^.]+$/.test(stem)) {
    ext = stem.slice(stem.lastIndexOf("."))
    stem = ""
  }


  stem = stem.replace(/[\u0000-\u001f]/g, "")
  if (platform === "win32") stem = stem.replace(/[. ]+$/, "")
  if (!stem || /^\.+$/.test(stem)) stem = "render"
  if (platform === "win32" && WIN_RESERVED.test(stem)) stem = `${stem}_`
  return stem + ext
}


function longPath(p) {
  if (process.platform !== "win32") return p
  const abs = path.resolve(p)
  if (abs.startsWith("\\\\?\\")) return abs
  if (abs.startsWith("\\\\")) return `\\\\?\\UNC\\${abs.slice(2)}`
  return `\\\\?\\${abs}`
}

ipcMain.handle("file:save-binary", async (_event, { dirPath, fileName, data }) => {
  const filePath = path.join(dirPath, safeBasename(path.basename(fileName)))
  const buf = Buffer.from(data)





  let lastError = null
  for (let attempt = 0; attempt < 4; attempt++) {
    try {
      await fs.mkdir(longPath(dirPath), { recursive: true })
      await fs.writeFile(longPath(filePath), buf)
      return { ok: true, path: filePath }
    } catch (error) {
      lastError = error
      const code = error && error.code
      if (code !== "EBUSY" && code !== "EPERM" && code !== "EACCES") break
      await new Promise((r) => setTimeout(r, 150 * 2 ** attempt))
    }
  }
  const code = (lastError && lastError.code) || "UNKNOWN"
  const message = lastError instanceof Error ? lastError.message : String(lastError)


  await appendDiag(`render save failed (${code}) len=${filePath.length} path=${filePath} :: ${message}`)
  return { ok: false, path: filePath, code, error: message }
})


ipcMain.handle("shell:open-path", async (_event, filePath) => {
  if (typeof filePath !== "string" || filePath.length === 0) return { ok: false }
  try {

    const failure = await shell.openPath(filePath)
    if (!failure) return { ok: true, revealed: false }
    shell.showItemInFolder(filePath)
    return { ok: true, revealed: true }
  } catch {
    try {
      shell.showItemInFolder(filePath)
      return { ok: true, revealed: true }
    } catch {
      return { ok: false }
    }
  }
})





const PRESET_EXT = `.${config.presetExtension}`


const PRESET_MAX_DEPTH = 8

async function scanPresets(root, rel = "", out = [], depth = 0) {
  if (depth > PRESET_MAX_DEPTH) return out
  let entries
  try {
    entries = await fs.readdir(path.join(root, rel), { withFileTypes: true })
  } catch {
    return out
  }
  for (const entry of entries) {
    if (entry.name.startsWith(".")) continue
    const childRel = rel ? path.join(rel, entry.name) : entry.name
    if (entry.isDirectory()) {
      await scanPresets(root, childRel, out, depth + 1)
    } else if (entry.isFile() && entry.name.toLowerCase().endsWith(PRESET_EXT)) {
      try {
        const contents = await fs.readFile(path.join(root, childRel), "utf8")

        out.push({ relPath: childRel.split(path.sep).join("/"), contents })
      } catch {

      }
    }
  }
  return out
}

ipcMain.handle("presets:list", (_event, dirPath) => (dirPath ? scanPresets(dirPath) : []))

ipcMain.handle("presets:save", async (_event, { dirPath, relPath, contents }) => {
  try {
    const root = path.resolve(dirPath)
    const target = path.resolve(root, relPath)

    if (target !== root && !target.startsWith(root + path.sep)) return null
    await fs.mkdir(path.dirname(target), { recursive: true })
    await fs.writeFile(target, contents, "utf8")
    return target
  } catch {
    return null
  }
})

let presetWatcher = null
let presetNotifyTimer = null

ipcMain.handle("presets:watch", (_event, dirPath) => {
  try {
    presetWatcher?.close()
  } catch {

  }
  presetWatcher = null
  if (!dirPath) return false
  try {



    presetWatcher = require("node:fs").watch(dirPath, { recursive: true }, () => {
      if (presetNotifyTimer) clearTimeout(presetNotifyTimer)
      presetNotifyTimer = setTimeout(() => mainWindow?.webContents.send("presets:changed"), 200)
    })
    return true
  } catch {


    return false
  }
})

// Microphone recording storage. Temporary WAVs survive interrupted capture, then move into the project.
const microphoneTakes = new Map()
const microphoneRoot = () => path.join(app.getPath('userData'), 'Recordings')
function microphonePath(id, extension) {
  if (typeof id !== 'string' || !/^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/i.test(id)) throw Error('Invalid recording ID.')
  return path.join(microphoneRoot(), id + extension)
}
function microphoneHeader(bytes, sampleRate) {
  if (!Number.isSafeInteger(bytes) || bytes < 0 || bytes % 2 || bytes > 0xffffffff - 36 || !Number.isInteger(sampleRate) || sampleRate < 8000 || sampleRate > 384000) throw Error('Invalid recording format or size.')
  const header = Buffer.alloc(44)
  header.write('RIFF', 0); header.writeUInt32LE(bytes + 36, 4); header.write('WAVEfmt ', 8)
  header.writeUInt32LE(16, 16); header.writeUInt16LE(1, 20); header.writeUInt16LE(1, 22)
  header.writeUInt32LE(sampleRate, 24); header.writeUInt32LE(sampleRate * 2, 28)
  header.writeUInt16LE(2, 32); header.writeUInt16LE(16, 34); header.write('data', 36); header.writeUInt32LE(bytes, 40)
  return header
}
async function microphoneWrite(handle, buffer, position) {
  let offset = 0
  while (offset < buffer.length) {
    const {bytesWritten} = await handle.write(buffer, offset, buffer.length - offset, position + offset)
    if (!bytesWritten) throw Error('Recording storage stopped writing.')
    offset += bytesWritten
  }
}
async function microphoneMetadata(meta) {
  const destination = microphonePath(meta.id, '.json'), temporary = destination + '.tmp'
  const handle = await fs.open(temporary, 'w')
  try {await handle.writeFile(JSON.stringify(meta)); await handle.sync()} finally {await handle.close()}
  await fs.rename(temporary, destination)
}
async function microphoneDescribe(id) {
  const meta = JSON.parse(await fs.readFile(microphonePath(id, '.json'), 'utf8'))
  if (meta.id !== id) throw Error('Invalid recording metadata.')
  const filePath = microphonePath(id, '.wav'), handle = await fs.open(filePath, 'r+')
  let bytes
  try {
    // Recover from physical length, even if a crash left the WAV header stale.
    bytes = Math.floor(Math.max(0, (await handle.stat()).size - 44) / 2) * 2
    await microphoneWrite(handle, microphoneHeader(bytes, meta.sampleRate), 0)
    await handle.truncate(44 + bytes); await handle.sync()
  } finally {await handle.close()}
  return {...meta, filePath, samples: bytes / 2, duration: bytes / 2 / meta.sampleRate}
}
async function microphoneRemoveTemporary(id) {
  // UUID-only paths restrict cleanup to this recording's two files.
  await fs.rm(microphonePath(id, '.wav'), {force: true})
  await fs.rm(microphonePath(id, '.json'), {force: true})
}
ipcMain.handle('microphone:begin', async (event, metadata) => {
  if (!metadata || !Number.isFinite(metadata.start) || metadata.start < 0 || !Number.isFinite(metadata.fps) || metadata.fps <= 0 || metadata.fps > 2400 || !['projectId', 'compId', 'trackId'].every(key => typeof metadata[key] === 'string' && metadata[key].length > 0 && metadata[key].length < 256)) throw Error('Invalid recording destination.')
  microphoneHeader(0, metadata.sampleRate)
  if (microphoneTakes.size) throw Error('Another microphone take is still being saved.')
  await fs.mkdir(microphoneRoot(), {recursive: true})
  const id = require('node:crypto').randomUUID(), meta = {id, name: 'Recording ' + new Date().toISOString().replace(/[.:]/g, '-') + '.wav', createdAt: Date.now(), sampleRate: metadata.sampleRate, projectId: metadata.projectId, compId: metadata.compId, trackId: metadata.trackId, start: metadata.start, fps: metadata.fps, mode: metadata.mode === 'insert' ? 'insert' : 'overwrite', inserted: false}
  await microphoneMetadata(meta)
  const handle = await fs.open(microphonePath(id, '.wav'), 'wx')
  try {await microphoneWrite(handle, microphoneHeader(0, meta.sampleRate), 0); await handle.sync()}
  catch (error) {await handle.close(); throw error}
  const take = {handle, owner: event.sender.id, bytes: 0, lastSync: Date.now(), queue: Promise.resolve(), error: null, finishing: false}
  const interrupted = () => {
    if (take.finishing) return
    take.finishing = true; take.cleanup()
    take.queue.then(async () => {
      try {await handle.sync()} finally {await handle.close(); microphoneTakes.delete(id)}
      await microphoneDescribe(id)
    }).catch(error => console.error('[microphone] interrupted take retained on disk', error.message))
  }
  const navigating = (_event, _url, inPlace, mainFrame) => {if (mainFrame && !inPlace) interrupted()}
  take.cleanup = () => {
    event.sender.removeListener('render-process-gone', interrupted)
    event.sender.removeListener('destroyed', interrupted)
    event.sender.removeListener('did-start-navigation', navigating)
  }
  event.sender.once('render-process-gone', interrupted)
  event.sender.once('destroyed', interrupted)
  event.sender.on('did-start-navigation', navigating)
  microphoneTakes.set(id, take)
  if (event.sender.isDestroyed?.() || event.sender.isCrashed?.()) interrupted()
  return {id}
})
ipcMain.handle('microphone:append', (event, {id, data} = {}) => {
  const take = microphoneTakes.get(id)
  if (!take || take.owner !== event.sender.id || take.finishing || !ArrayBuffer.isView(data) || !data.byteLength || data.byteLength % 2 || data.byteLength > 65536) throw Error('Invalid recording chunk.')
  const buffer = Buffer.from(data.buffer, data.byteOffset, data.byteLength)
  const write = take.queue.then(async () => {
    if (take.error) throw take.error
    if (take.bytes + buffer.length > 0xffffffff - 36) throw Error('The WAV size limit was reached.')
    try {
      await microphoneWrite(take.handle, buffer, 44 + take.bytes)
      take.bytes += buffer.length
      if (Date.now() - take.lastSync >= 250) {await take.handle.datasync(); take.lastSync = Date.now()}
    } catch (error) {take.error = error; throw error}
    return take.bytes
  })
  take.queue = write.catch(() => {})
  return write
})
ipcMain.handle('microphone:finish', async (event, id) => {
  const take = microphoneTakes.get(id)
  if (take) {
    if (take.owner !== event.sender.id || take.finishing) throw Error('Recording is already finishing.')
    take.finishing = true; take.cleanup()
    await take.queue
    try {await take.handle.sync()} finally {await take.handle.close(); microphoneTakes.delete(id)}
  }
  return microphoneDescribe(id)
})
ipcMain.handle('microphone:list', async () => {
  await fs.mkdir(microphoneRoot(), {recursive: true})
  const takes = []
  for (const name of await fs.readdir(microphoneRoot())) {
    if (!name.endsWith('.json')) continue
    const id = name.slice(0, -5)
    if (microphoneTakes.has(id)) continue
    try {
      const meta = JSON.parse(await fs.readFile(microphonePath(id, '.json'), 'utf8'))
      if (meta.cleanup === true) {await microphoneRemoveTemporary(id); continue}
      if (meta.inserted) continue
      const take = await microphoneDescribe(id)
      if (take.samples) takes.push(take)
    } catch (error) {console.error('[microphone] recovery entry unavailable', name, error.message)}
  }
  return takes.sort((a, b) => b.createdAt - a.createdAt)
})
ipcMain.handle('microphone:inserted', async (_event, id) => {
  if (microphoneTakes.has(id)) throw Error('Finish the recording first.')
  const meta = JSON.parse(await fs.readFile(microphonePath(id, '.json'), 'utf8'))
  if (meta.id !== id) throw Error('Invalid recording metadata.')
  await microphoneMetadata({...meta, inserted: true, cleanup: true})
  await microphoneRemoveTemporary(id)
})
ipcMain.handle('microphone:save', async (_event, id) => {
  if (microphoneTakes.has(id)) throw Error('Finish the recording first.')
  const take = await microphoneDescribe(id)
  const result = await dialog.showSaveDialog(mainWindow, {defaultPath: take.name, filters: [{name: 'WAV audio', extensions: ['wav']}]})
  if (result.canceled || !result.filePath) return false
  const normalized = value => process.platform === 'win32' ? path.resolve(value).toLowerCase() : path.resolve(value)
  if (normalized(result.filePath) === normalized(take.filePath)) throw Error('Choose a different file: the temporary recording is removed after saving.')
  await fs.copyFile(take.filePath, result.filePath)
  const saved = await fs.open(result.filePath, 'r+')
  try {await saved.sync()} finally {await saved.close()}
  return true
})
ipcMain.handle('microphone:show', async () => {
  await fs.mkdir(microphoneRoot(), {recursive: true})
  const error = await shell.openPath(microphoneRoot())
  if (error) throw Error(error)
})
// End microphone recording storage.

ipcMain.handle("file:read-media", async (_event, filePath) => {
  try { return new Uint8Array(await fs.readFile(filePath)) } catch { return null }
})














const FONT_EXTENSIONS = new Set([".ttf", ".otf", ".ttc", ".otc"])
const FONT_MAX_DEPTH = 4


const FONT_MAX_BYTES = 64 * 1024 * 1024


function fontDirectories() {
  const home = app.getPath("home")
  if (process.platform === "darwin") {
    return [path.join(home, "Library/Fonts"), "/Library/Fonts", "/System/Library/Fonts"]
  }
  if (process.platform === "win32") {
    const localAppData = process.env.LOCALAPPDATA
    const windir = process.env.WINDIR || "C:\\Windows"
    return [


      ...(localAppData ? [path.join(localAppData, "Microsoft\\Windows\\Fonts")] : []),
      path.join(windir, "Fonts"),
    ]
  }
  return [
    path.join(home, ".local/share/fonts"),
    path.join(home, ".fonts"),
    "/usr/local/share/fonts",
    "/usr/share/fonts",
  ]
}

async function scanFontDir(root, out, seen, depth = 0) {
  if (depth > FONT_MAX_DEPTH) return
  let entries
  try {
    entries = await fs.readdir(root, { withFileTypes: true })
  } catch {
    return
  }
  for (const entry of entries) {
    if (entry.name.startsWith(".")) continue
    const full = path.join(root, entry.name)
    if (entry.isDirectory()) {
      await scanFontDir(full, out, seen, depth + 1)
      continue
    }

    if (!entry.isFile()) continue
    if (!FONT_EXTENSIONS.has(path.extname(entry.name).toLowerCase())) continue

    if (seen.has(full)) continue
    seen.add(full)
    try {
      const stat = await fs.stat(full)
      if (stat.size > 0 && stat.size <= FONT_MAX_BYTES) out.push({ path: full, size: stat.size })
    } catch {

    }
  }
}

let fontFileIndex = null

ipcMain.handle("fonts:list-files", async () => {


  if (fontFileIndex) return fontFileIndex
  const out = []
  const seen = new Set()
  for (const dir of fontDirectories()) await scanFontDir(dir, out, seen)
  fontFileIndex = out
  return out
})

ipcMain.handle("fonts:read-file", async (_event, filePath) => {
  try {
    if (typeof filePath !== "string" || !filePath) return null
    const resolved = path.resolve(filePath)



    const allowed = fontDirectories().some((dir) => {
      const root = path.resolve(dir)
      return resolved === root || resolved.startsWith(root + path.sep)
    })
    if (!allowed) return null
    if (!FONT_EXTENSIONS.has(path.extname(resolved).toLowerCase())) return null
    const stat = await fs.stat(resolved)
    if (!stat.isFile() || stat.size > FONT_MAX_BYTES) return null
    return new Uint8Array(await fs.readFile(resolved))
  } catch {
    return null
  }
})















ipcMain.on("boot:done", () => {
  bootDone = true
  readyToShow = true







  if (pendingProject) {
    void appendDiag("boot:done while the launch document is still undelivered — holding the splash")
    return
  }


  if (pendingRelaunchProject) return
  revealMainWindow("boot:done")
})





ipcMain.on("splash:show", () => {
  if (!bootDone) return



  if (pendingRelaunchProject) return
  showSplashOverEditor()
})





ipcMain.on("splash:status", (_event, payload) => {
  const label = typeof payload?.label === "string" ? payload.label : ""
  if (!label) return
  rendererReportedStatus = true
  splashStatus = {
    label,
    progress: typeof payload.progress === "number" ? payload.progress : null,
  }
  sendSplashStatus()
})

ipcMain.on("renderer:ready", () => {
  rendererReady = true



  rendering = false
  deliverPendingProject()
})
ipcMain.on("document:dirty", (_event, value) => { dirty = value })
ipcMain.on("document:rendering", (_event, value) => { rendering = Boolean(value) })
ipcMain.on("document:can-save-increment", () => {})
ipcMain.on("document:title", (_event, { fileName, filePath }) => {
  const title = fileName ? `${dirty ? "• " : ""}${fileName} — ${config.appName}` : config.appName
  mainWindow?.setTitle(title)
  if (filePath && process.platform === "darwin") mainWindow?.setRepresentedFilename(filePath)
})
ipcMain.on("window:confirm-close", () => { allowClose = true; mainWindow?.close() })









ipcMain.on("window:cancel-close", () => {
  pendingRelaunchProject = null
  quitRequested = false
})


ipcMain.handle("project:open-in-new-instance", async () => {
  const result = await dialog.showOpenDialog(mainWindow, {
    properties: ["openFile"],
    filters: [{ name: `${config.appName} Project`, extensions: [config.projectExtension] }],
  })
  if (result.canceled || !result.filePaths[0]) return false
  return relaunchWithProject(result.filePaths[0])
})
ipcMain.handle("project:recents-list", async () => {
  await recentProjects.load()
  return recentProjects.list()
})
ipcMain.handle("project:recents-clear", () => recentProjects.clear())
ipcMain.handle("project:recents-open", (_event, filePath) => openRecentProject(filePath))
ipcMain.handle("project:loaded", async (_event, filePath) => {
  if (!deliveredProjects.delete(filePath)) return
  await recentProjects.record(filePath)
})

ipcMain.on("window:control", (_event, action) => {
  if (!mainWindow) return
  if (action === "minimize") mainWindow.minimize()
  else if (action === "maximize") mainWindow.isMaximized() ? mainWindow.unmaximize() : mainWindow.maximize()
  else if (action === "close") mainWindow.close()
})


ipcMain.handle("window:is-maximized", () => Boolean(mainWindow?.isMaximized() || mainWindow?.isFullScreen()))
ipcMain.on("render:complete", (_event, payload) => {

  const fileName = payload?.fileName
  const filePath = payload?.filePath ?? null
  if (!Notification.isSupported()) return
  const notification = new Notification({ title: config.appName, body: `${fileName} finished rendering.` })
  if (filePath) {


    notification.on("click", () => shell.showItemInFolder(filePath))
  }
  notification.show()
})

ipcMain.handle("file:exists", async (_event, { dirPath, fileName }) => {
  try {
    await fs.access(path.join(dirPath, path.basename(fileName)))
    return true
  } catch { return false }
})


function diagLogPath() {
  return path.join(app.getPath("logs"), "diagnostics.txt")
}


async function appendDiag(line) {
  try {
    const file = diagLogPath()
    await fs.mkdir(path.dirname(file), { recursive: true })
    await fs.appendFile(file, `[${new Date().toISOString()}] ${line}\n`, "utf8")
  } catch {}
}


ipcMain.handle("diag:save-report", async (_event, report) => {
  const file = diagLogPath()
  try {
    await fs.mkdir(path.dirname(file), { recursive: true })


    await fs.appendFile(file, `\n${"=".repeat(72)}\n${String(report)}\n`, "utf8")
    const failure = await shell.openPath(file)
    if (failure) shell.showItemInFolder(file)
    return { ok: true, path: file }
  } catch (error) {
    return { ok: false, path: file, error: error instanceof Error ? error.message : String(error) }
  }
})



ipcMain.handle("diag:log-path", () => diagLogPath())



registerLicenseIpc(ipcMain)





ipcMain.handle("shell:open-external", async (_event, url) => {
  let parsed
  try { parsed = new URL(String(url)) } catch { return false }
  if (parsed.protocol !== "https:") return false
  await shell.openExternal(parsed.toString())
  return true
})

ipcMain.handle("dir:valid", async (_event, dirPath) => {


  try {
    const stat = await fs.stat(dirPath)
    if (!stat.isDirectory()) return false
    await fs.access(dirPath, require("node:fs").constants.W_OK)
    return true
  } catch { return false }
})

// Read-only runtime diagnostics for playback memory and feature support.
ipcMain.handle("system:playback-diagnostics",()=>{const os=require("node:os");let gpu=null;try{gpu=app.getGPUFeatureStatus()}catch{}return{memory:{totalBytes:os.totalmem(),freeBytes:os.freemem()},gpu}})
