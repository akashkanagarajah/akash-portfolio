export const USER = 'akashkanagarajah'
const TIMEOUT_MS = 3500

async function get(url) {
  const res = await fetch(url, {
    headers: { 'User-Agent': `${USER}-portfolio-build` },
    signal: AbortSignal.timeout(TIMEOUT_MS),
  })
  if (!res.ok) throw new Error(`${url} → HTTP ${res.status}`)
  return res
}

// The calendar is an HTML table: one <td data-date id> per day, and a
// <tool-tip for=id> holding "N contributions on …" / "No contributions on …".
async function fromGitHub() {
  const html = await (await get(`https://github.com/users/${USER}/contributions`)).text()
  const idToDate = new Map()
  for (const [tag] of html.matchAll(/<td\b[^>]*\bdata-date="\d{4}-\d{2}-\d{2}"[^>]*>/g)) {
    const date = /\bdata-date="([^"]+)"/.exec(tag)[1]
    const id = /\bid="([^"]+)"/.exec(tag)?.[1]
    if (id) idToDate.set(id, date)
  }
  const counts = new Map()
  for (const [, id, text] of html.matchAll(/<tool-tip\b[^>]*\bfor="([^"]+)"[^>]*>([^<]*)<\/tool-tip>/g)) {
    const date = idToDate.get(id)
    if (!date) continue
    const n = /^\s*(\d[\d,]*)\s+contributions?\b/i.exec(text)
    if (n) counts.set(date, Number(n[1].replace(/,/g, '')))
    else if (/^\s*No contributions/i.test(text)) counts.set(date, 0)
    else throw new Error(`unrecognised tooltip text: "${text.trim()}"`)
  }
  if (counts.size !== idToDate.size) throw new Error(`matched ${counts.size} counts for ${idToDate.size} days`)
  return [...counts]
}

async function fromJogruber() {
  const data = await (await get(`https://github-contributions-api.jogruber.de/v4/${USER}?y=last`)).json()
  return data.contributions.map((d) => [d.date, d.count])
}

export function validate(days, now = Date.now()) {
  const day = 86400000
  const today = Math.floor(now / day) * day
  if (!Array.isArray(days) || days.length < 365 || days.length > 372) throw Error('Incomplete calendar')
  const sorted = [...days].sort(([a], [b]) => a.localeCompare(b))
  let last
  for (const [date, count] of sorted) {
    const t = Date.parse(date + 'T00:00:00Z')
    if (!Number.isFinite(t) || new Date(t).toISOString().slice(0, 10) !== date ||
        !Number.isSafeInteger(count) || count < 0 || (last !== undefined && t !== last + day)) {
      throw Error('Invalid or missing contribution day')
    }
    last = t
  }
  if (last < today - day || last > today + day) throw Error('Outdated calendar')
  return sorted
}

export async function fetchCalendar() {
  for (const [source, load] of [['github.com', fromGitHub], ['github-contributions-api.jogruber.de', fromJogruber]]) {
    try {
      const days = validate(await load())
      return { user: USER, source, through: days.at(-1)[0], days }
    } catch (err) {
      console.warn(`[contributions] ${source} failed: ${err.message}`)
    }
  }
  return null
}
