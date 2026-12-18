import { test } from 'node:test'
import assert from 'node:assert/strict'
import { validate } from '../lib/github-calendar.mjs'
import { buildCalendar } from '../src/lib/contributions.js'

const day = 86400000
const first = Date.UTC(2023, 11, 31)
const days = Array.from({ length: 367 }, (_, i) => [
  new Date(first + day * i).toISOString().slice(0, 10), i % 6,
])
const now = first + 366 * day

test('includes both partial weeks across a leap year', () => {
  const cal = buildCalendar(validate([...days].reverse(), now))
  assert.equal(cal.cells.filter(c => !c.void).length, days.length)
  assert.equal(cal.total, days.reduce((sum, [, n]) => sum + n, 0))
  assert.equal(cal.cells.at(-1).date, days.at(-1)[0])
})

test('does not silently accept broken or stale calendars', () => {
  assert.throws(() => validate(days, now + 4 * day))
  assert.throws(() => validate(days.filter((_, i) => i !== 200), now))
  assert.throws(() => validate([...days, days[0]], now))
  assert.throws(() => validate([[days[0][0], -1], ...days.slice(1)], now))
})
