
const os = require("node:os")
const fs = require("node:fs/promises")
const { createHash } = require("node:crypto")

function execFileText(file, args, timeout = 5000) {
  const { execFile } = require("node:child_process")
  const { promisify } = require("node:util")
  return promisify(execFile)(file, args, { windowsHide: true, timeout }).then(({ stdout }) => String(stdout))
}


function parseWindowsMachineGuid(stdout) {
  const match = /MachineGuid\s+REG_SZ\s+([0-9a-fA-F-]{8,})/i.exec(String(stdout))
  return match ? match[1] : null
}


function parseMacPlatformUuid(stdout) {
  const match = /"IOPlatformUUID"\s*=\s*"([^"]+)"/.exec(String(stdout))
  return match ? match[1] : null
}


function normalizeMachineId(raw) {
  const value = String(raw ?? "").trim().replace(/^\{|\}$/g, "").toLowerCase()
  return value.length >= 8 ? value : null
}

function hashDeviceId(normalized) {
  return createHash("sha256").update(normalized, "utf8").digest("hex")
}

async function readRawMachineId(platform = os.platform()) {
  if (platform === "win32") {


    const reg = process.env.SystemRoot ? `${process.env.SystemRoot}\\System32\\reg.exe` : "reg"
    const out = await execFileText(reg, ["query", "HKLM\\SOFTWARE\\Microsoft\\Cryptography", "/v", "MachineGuid"])
    return parseWindowsMachineGuid(out)
  }
  if (platform === "darwin") {
    const out = await execFileText("/usr/sbin/ioreg", ["-rd1", "-c", "IOPlatformExpertDevice"])
    return parseMacPlatformUuid(out)
  }
  if (platform === "linux") {
    for (const file of ["/etc/machine-id", "/var/lib/dbus/machine-id"]) {
      try {
        const text = (await fs.readFile(file, "utf8")).trim()
        if (text) return text
      } catch {}
    }
    return null
  }
  return null
}


async function getDeviceId(platform = os.platform()) {
  try {
    const normalized = normalizeMachineId(await readRawMachineId(platform))
    return normalized ? hashDeviceId(normalized) : null
  } catch {
    return null
  }
}


function getDeviceName() {
  const host = os.hostname().replace(/\.local$/i, "")
  const platformLabel = { win32: "Windows", darwin: "macOS", linux: "Linux" }[os.platform()] ?? os.platform()
  return `${host} (${platformLabel})`.slice(0, 120)
}

module.exports = { getDeviceId, getDeviceName, hashDeviceId, normalizeMachineId, parseMacPlatformUuid, parseWindowsMachineGuid, readRawMachineId }
