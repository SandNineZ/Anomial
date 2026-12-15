
const { app, net, safeStorage } = require("electron")
const fs = require("node:fs/promises")
const path = require("node:path")
const config = require("./config")
const { getDeviceId, getDeviceName } = require("./device-id")








if (process.platform === "linux") safeStorage.setUsePlainTextEncryption(true)

const CACHE_FILE = "licenses.bin"

const LEGACY_CACHE_FILE = "license.bin"
const REQUEST_TIMEOUT_MS = 15_000

function cachePath(name = CACHE_FILE) {
  return path.join(app.getPath("userData"), name)
}


function serverConfigured() {
  const url = String(config.licenseServerUrl ?? "")
  if (url.includes("<")) return false
  if (/^https:\/\/[^/]+/.test(url)) return true
  return /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?(\/|$)/.test(url)
}

async function readEncryptedJson(file) {
  try {
    const bytes = await fs.readFile(file)
    if (!safeStorage.isEncryptionAvailable()) return null
    const value = JSON.parse(safeStorage.decryptString(bytes))
    return value && typeof value === "object" ? value : null
  } catch {
    return null
  }
}


async function readCache() {
  const map = await readEncryptedJson(cachePath())
  if (map && !Array.isArray(map)) return sanitize(map)



  const legacy = await readEncryptedJson(cachePath(LEGACY_CACHE_FILE))
  if (legacy && typeof legacy.licenseKey === "string") {
    const migrated = { [String(legacy.productId ?? "unknown")]: legacy }
    try { await writeCache(migrated) } catch {}
    try { await fs.unlink(cachePath(LEGACY_CACHE_FILE)) } catch {}
    return migrated
  }
  return {}
}

function sanitize(map) {
  const out = {}
  for (const [productId, record] of Object.entries(map)) {
    if (record && typeof record === "object" && typeof record.licenseKey === "string") out[productId] = record
  }
  return out
}

async function writeCache(map) {
  if (!safeStorage.isEncryptionAvailable()) return false
  const file = cachePath()
  await fs.mkdir(path.dirname(file), { recursive: true })
  await fs.writeFile(file, safeStorage.encryptString(JSON.stringify(map)))
  return true
}


function publicEntry(productId, record) {
  return {
    productId,
    productName: record.productName ?? null,
    keyHint: `••••${String(record.licenseKey).slice(-4)}`,
    activatedAt: record.activatedAt ?? null,
    devicesUsed: record.devicesUsed ?? null,
    maxDevices: record.maxDevices ?? null,
  }
}

function publicStatus(map) {
  const licenses = Object.entries(map).map(([productId, record]) => publicEntry(productId, record))
  return { activated: licenses.length > 0, licenses }
}


async function postJson(route, body) {
  const url = `${String(config.licenseServerUrl).replace(/\/+$/, "")}${route}`
  const init = {
    method: "POST",
    headers: { "content-type": "application/json", accept: "application/json", "user-agent": `Animoia/${app.getVersion()} (${process.platform})` },
    body: JSON.stringify(body),
  }
  const direct = await attempt(() => fetch(url, { ...init, signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS) }))
  if (direct.response) return parseResponse(direct.response)
  const viaChromium = await attempt(() => net.fetch(url, { ...init, signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS) }))
  if (viaChromium.response) return parseResponse(viaChromium.response)
  const error = viaChromium.error ?? direct.error
  const timedOut = [direct.error, viaChromium.error].some((e) => e && (e.name === "TimeoutError" || e.name === "AbortError"))
  return {
    ok: false,
    code: "network_error",
    message: timedOut ? "The license server did not respond in time. Check your connection and try again." : "Could not reach the license server. Check your internet connection and try again.",
    detail: error instanceof Error ? `${error.name}: ${error.message}` : String(error),
  }
}

async function attempt(run) {
  try { return { response: await run(), error: null } } catch (error) { return { response: null, error } }
}

async function parseResponse(response) {
  const text = await response.text()
  let json = null
  try { json = JSON.parse(text) } catch {}
  if (!json || typeof json !== "object") {
    return { ok: false, code: "server_error", message: `The license server returned an unexpected response (HTTP ${response.status}).` }
  }
  return json
}

function normalizeKey(input) {
  return String(input ?? "").trim().toUpperCase()
}


async function activate(input) {
  const licenseKey = normalizeKey(input)
  if (!licenseKey) return { ok: false, code: "invalid_key", message: "Enter a license key first." }
  if (!serverConfigured()) return { ok: false, code: "not_configured", message: "No license server is configured for this build (electron/config.js → licenseServerUrl)." }
  const deviceId = await getDeviceId()
  if (!deviceId) return { ok: false, code: "no_device_id", message: "Could not identify this device, so the license cannot be locked to it." }

  const result = await postJson("/activate", { licenseKey, deviceId, deviceName: getDeviceName(), appVersion: app.getVersion() })
  if (!result.ok) return result

  const productId = String(result.productId ?? "unknown")
  const record = {
    licenseKey,
    productId,
    productName: result.productName ?? null,
    deviceId,
    devicesUsed: result.devicesUsed ?? null,
    maxDevices: result.maxDevices ?? null,
    activatedAt: result.activatedAt ?? new Date().toISOString(),
    verifiedAt: new Date().toISOString(),
  }
  let cached = false
  try {
    const map = await readCache()
    map[productId] = record
    cached = await writeCache(map)
  } catch {}
  if (!cached) {
    return {
      ok: false,
      code: "storage_error",
      productId,
      productName: record.productName,
      cached: false,
      message: "The server accepted your key, but the license could not be saved on this device. Check available disk space, app data folder permissions, and your system keychain or keyring, then retry the same key on this device. Your server activation may already occupy a device slot.",
    }
  }
  return { ...result, productId, cached: true }
}


async function deactivate(productId) {
  const map = await readCache()
  const key = String(productId ?? "")
  const record = map[key]
  if (!record) return { ok: true, code: "not_activated", message: "This device has no active license for that plug-in." }
  if (!serverConfigured()) return { ok: false, code: "not_configured", message: "No license server is configured for this build." }
  const deviceId = record.deviceId ?? (await getDeviceId())
  const result = await postJson("/deactivate", { licenseKey: record.licenseKey, deviceId })


  if (result.ok || result.code === "unknown_activation") {
    delete map[key]
    try { await writeCache(map) } catch {}
  }
  return { ...result, productId: key, productName: result.productName ?? record.productName ?? null }
}

function registerLicenseIpc(ipcMain) {
  ipcMain.handle("license:activate", (_event, key) => activate(key))
  ipcMain.handle("license:deactivate", (_event, productId) => deactivate(productId))
  ipcMain.handle("license:status", async () => publicStatus(await readCache()))
}

module.exports = { registerLicenseIpc, activate, deactivate, readCache, publicStatus }
