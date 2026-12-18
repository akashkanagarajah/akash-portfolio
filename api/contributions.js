import { fetchCalendar } from '../lib/github-calendar.mjs'

export default async function handler(req, res) {
  const calendar = await fetchCalendar()
  if (!calendar) return res.status(503).json({ error: 'Calendar unavailable' })
  res.setHeader('Cache-Control', 'public, max-age=300, s-maxage=3600, stale-while-revalidate=3600')
  return res.status(200).json(calendar)
}
