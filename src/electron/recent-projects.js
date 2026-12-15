const nodePath = require("node:path")
const disk = require("node:fs/promises")

function createRecentProjects({ filePath, platform = process.platform, fs = disk, onChange = () => {} }) {
  const path = platform === "win32" ? nodePath.win32 : nodePath.posix
  let entries = []
  let loading
  let writes = Promise.resolve()
  const key = (value) => platform === "win32" ? value.toLowerCase() : value
  const normalize = (value) => {
    if (typeof value !== "string" || value.includes("\0") || !path.isAbsolute(value) || !/\.moia$/i.test(value)) return null
    return path.normalize(value)
  }
  const sanitize = (values) => {
    const seen = new Set()
    return (Array.isArray(values) ? values : []).flatMap((value) => {
      const normalized = normalize(value)
      if (!normalized || seen.has(key(normalized))) return []
      seen.add(key(normalized))
      return [normalized]
    }).slice(0, 10)
  }
  const list = () => entries.map((file) => ({ path: file, name: path.basename(file) }))
  const load = () => loading ??= (async () => {
    try { entries = sanitize(JSON.parse(await fs.readFile(filePath(), "utf8"))) } catch { entries = [] }
    return list()
  })()
  const persist = () => {
    const contents = JSON.stringify(entries)
    writes = writes.then(async () => {
      const target = filePath()
      const temporary = `${target}.tmp`
      try {
        await fs.mkdir(nodePath.dirname(target), { recursive: true })
        await fs.writeFile(temporary, contents, "utf8")
        await fs.rename(temporary, target)
      } catch {

        await fs.unlink(temporary).catch(() => {})
      }
    }).catch(() => {})
    onChange(list())
    return writes
  }
  return {
    load,
    list,
    async record(value) {
      await load()
      const normalized = normalize(value)
      if (!normalized) return
      entries = sanitize([normalized, ...entries])
      await persist()
    },
    async clear() {
      await load()
      entries = []
      await persist()
    },
    async open(value, reopen) {
      await load()
      const normalized = normalize(value)
      const stored = normalized && entries.find((entry) => key(entry) === key(normalized))
      return stored ? reopen(stored) : false
    },
  }
}

module.exports = { createRecentProjects }
