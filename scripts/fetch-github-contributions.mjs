// Refreshes src/data/githubContributions.json — the snapshot behind the
// "commit telemetry" panel at the end of About. Runs before every `npm run build`
// (prebuild) and on demand with `npm run contributions`.
//
// Source: GitHub's own public contribution calendar (no token needed), with
// the jogruber contributions API as a fallback. If neither is reachable the
// committed snapshot is kept and the build carries on, so an offline build
// never fails. The file is only rewritten when the data actually changed,
// which keeps the working tree clean on repeat builds.

import { readFile, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'

import { USER, fetchCalendar } from '../lib/github-calendar.mjs'

const OUT = fileURLToPath(new URL('../src/data/githubContributions.json', import.meta.url))

function serialise(source, days) {
  const rows = days.map((d) => JSON.stringify(d)).join(',\n    ')
  return `{\n  "user": "${USER}",\n  "source": "${source}",\n  "through": "${days.at(-1)[0]}",\n  "days": [\n    ${rows}\n  ]\n}\n`
}

async function main() {
  const result = await fetchCalendar()
  const prev = await readFile(OUT, 'utf8').catch(() => '')
  if (!result) {
    console.warn(
      prev
        ? '[contributions] keeping the committed snapshot'
        : `[contributions] no snapshot at ${OUT} and no source reachable — the panel's import will fail until one is fetched`
    )
    return
  }
  const next = serialise(result.source, result.days)
  // Compare the day data only, so a source switch alone doesn't churn the file.
  const daysOf = (text) => text.slice(text.indexOf('"days"'))
  if (prev && daysOf(prev) === daysOf(next)) {
    console.log(`[contributions] unchanged (through ${result.days.at(-1)[0]})`)
    return
  }
  await writeFile(OUT, next)
  const total = result.days.reduce((s, [, n]) => s + n, 0)
  console.log(`[contributions] ${total} contributions through ${result.days.at(-1)[0]} (from ${result.source})`)
}

main().catch((err) => {
  // Never fail the build over this panel.
  console.warn(`[contributions] ${err.message}; keeping the committed snapshot`)
})
