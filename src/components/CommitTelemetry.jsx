import { useEffect, useMemo, useRef, useState } from 'react'
import { buildCalendar, formatDay } from '../lib/contributions'
import snapshot from '../data/githubContributions.json'
import './CommitTelemetry.css'

const PROFILE_URL = `https://github.com/${snapshot.user}`
const LEVELS = [0, 1, 2, 3, 4]

export default function CommitTelemetry() {
  const [days, setDays] = useState(snapshot.days)
  const gridRef = useRef(null)
  const [tip, setTip] = useState(null)

  useEffect(() => {
    const controller = new AbortController()
    const timeout = setTimeout(() => controller.abort(), 9500)
    fetch('/api/contributions', { signal: controller.signal })
      .then(response => response.ok ? response.json() : null)
      .then(data => {
        if (data?.user !== snapshot.user || !Array.isArray(data.days) ||
            data.through < snapshot.through || data.days.at(-1)?.[0] !== data.through) return
        setTip(null)
        setDays(data.days)
      })
      .catch(() => {}) // Offline or static preview: keep the dated build snapshot.
      .finally(() => clearTimeout(timeout))
    return () => {
      clearTimeout(timeout)
      controller.abort()
    }
  }, [])

  const cal = useMemo(() => buildCalendar(days), [days])
  const range = `${formatDay(days[0][0])} – ${formatDay(days.at(-1)[0])}`

  const showTip = (e) => {
    const cell = e.target.closest('[data-date]')
    const grid = gridRef.current
    if (!cell || !grid) return setTip(null)
    const c = cell.getBoundingClientRect()
    const g = grid.getBoundingClientRect()
    const count = Number(cell.dataset.count)
    setTip({
      x: c.left - g.left + c.width / 2,
      y: c.top - g.top,
      alignEnd: c.left - g.left > g.width * 0.75,
      alignStart: c.left - g.left < g.width * 0.25,
      text: `${count === 0 ? 'No' : count.toLocaleString('en-CA')} contribution${count === 1 ? '' : 's'} · ${formatDay(cell.dataset.date)}`,
    })
  }

  const summary = `${cal.total.toLocaleString('en-CA')} GitHub contributions from ${range}, across ${cal.activeDays} active days.`

  const lamps = useMemo(
    () =>
      cal.cells.map((c) =>
        c.void ? (
          <span key={c.date} className="ct-cell is-void" style={{ gridColumn: c.col + 1, gridRow: c.row + 1 }} />
        ) : (
          <span
            key={c.date}
            className={`ct-cell${c.peak ? ' is-peak' : ''}`}
            data-level={c.level}
            data-date={c.date}
            data-count={c.count}
            style={{ gridColumn: c.col + 1, gridRow: c.row + 1 }}
          />
        )
      ),
    [cal]
  )

  return (
    <figure className="ct-panel">
      <figcaption className="ct-head">
        <div className="ct-title">
          <span className="ct-led" aria-hidden="true" />
          GitHub activity
        </div>
        <div className="ct-total" aria-hidden="true">
          <span className="ct-total__value">{cal.total.toLocaleString('en-CA')}</span>
          <span className="ct-total__label">contributions</span>
        </div>
        <span className="ct-range">{range}</span>
      </figcaption>

      <div className="ct-scroll" style={{ '--weeks': cal.weeks }}>
        <div className="ct-months" aria-hidden="true">
          {cal.months.map((m) => (
            <span key={`${m.col}-${m.label}`} style={{ gridColumn: `${m.col + 1} / span 3` }}>
              {m.label}
            </span>
          ))}
        </div>
        <div
          ref={gridRef}
          className="ct-grid"
          role="img"
          aria-label={summary}
          onPointerOver={showTip}
          onClick={showTip}
          onPointerLeave={() => setTip(null)}
        >
          {lamps}
          {tip && (
            <span
              className={`ct-tip${tip.alignEnd ? ' is-end' : ''}${tip.alignStart ? ' is-start' : ''}`}
              style={{ left: tip.x, top: tip.y }}
              aria-hidden="true"
            >
              {tip.text}
            </span>
          )}
        </div>
      </div>

      <div className="ct-foot">
        <div className="ct-legend" aria-hidden="true">
          <span>Less</span>
          {LEVELS.map((l) => (
            <span key={l} className="ct-cell ct-cell--key" data-level={l} />
          ))}
          <span>More</span>
        </div>
        <a className="ct-link" href={PROFILE_URL} target="_blank" rel="noreferrer">
          View on GitHub →
        </a>
      </div>
    </figure>
  )
}
