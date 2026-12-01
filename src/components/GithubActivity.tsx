import { githubActivity } from '../data/github'
import { Arrow, GithubMark } from './Icons'
import './GithubActivity.css'

const DAY = 86_400_000
const dateLabel = new Intl.DateTimeFormat('en-US', {
  timeZone: 'UTC',
  month: 'short',
  day: 'numeric',
  year: 'numeric',
})
const monthLabel = new Intl.DateTimeFormat('en-US', {
  timeZone: 'UTC',
  month: 'short',
})

export function GithubActivity() {
  const { counts, levels, total, from, to, url, username } = githubActivity
  const start = new Date(`${from}T00:00:00Z`)
  const end = new Date(`${to}T00:00:00Z`)
  const startDay = start.getUTCDay()
  const weeks = Math.floor((startDay + counts.length - 1) / 7) + 1

  const days = counts.map((count, index) => {
    const date = new Date(start.getTime() + index * DAY)
    return {
      count,
      level: levels[index],
      date,
      week: Math.floor((startDay + index) / 7),
      weekday: date.getUTCDay(),
    }
  })

  const monthCounts = new Map<string, number>()
  for (const day of days) {
    const key = `${day.date.getUTCFullYear()}-${day.date.getUTCMonth()}`
    monthCounts.set(key, (monthCounts.get(key) ?? 0) + 1)
  }

  const months: Array<{ label: string; week: number }> = []
  const seenMonths = new Set<string>()

  for (const day of days) {
    if (day.date.getUTCDate() !== 1) continue
    const key = `${day.date.getUTCFullYear()}-${day.date.getUTCMonth()}`
    if ((monthCounts.get(key) ?? 0) < 7) continue
    if (seenMonths.has(key)) continue
    seenMonths.add(key)
    months.push({ label: monthLabel.format(day.date), week: day.week })
  }

  const gridTemplate = `repeat(${weeks}, minmax(0, 1fr))`
  const range = `${dateLabel.format(start)} — ${dateLabel.format(end)}`

  return (
    <section
      className="github-panel"
      aria-labelledby="github-activity-title"
      data-reveal
    >
      <div className="github-head">
        <span className="github-kicker">
          <GithubMark />
          GitHub / @{username}
        </span>
        <a
          className="github-link"
          href={url}
          target="_blank"
          rel="noreferrer"
          aria-label={`View ${username} on GitHub`}
          data-cursor-label="GitHub"
        >
          View profile
          <Arrow />
        </a>
      </div>

      <div className="github-body">
        <div className="github-summary">
          <h3 id="github-activity-title" className="github-line">
            Consistency, in <em>public</em>.
          </h3>
          <p className="github-count">
            <strong>{total.toLocaleString('en-US')}</strong>
            <span>
              contributions
              <br />
              in the last year
            </span>
          </p>
          <span className="github-range">{range}</span>
        </div>

        <figure className="github-chart">
          <div
            className="github-months"
            style={{ gridTemplateColumns: gridTemplate }}
            aria-hidden="true"
          >
            {months.map((month) => (
              <span
                key={`${month.label}-${month.week}`}
                style={{ gridColumnStart: month.week + 1 }}
              >
                {month.label}
              </span>
            ))}
          </div>

          <div
            className="github-grid"
            style={{
              gridTemplateColumns: gridTemplate,
              gridTemplateRows: 'repeat(7, 1fr)',
            }}
            role="img"
            aria-label={`${username} has ${total} public GitHub contributions from ${dateLabel.format(start)} to ${dateLabel.format(end)}.`}
          >
            {days.map((day) => (
              <span
                key={day.date.toISOString()}
                className={`github-day level-${day.level}`}
                style={{
                  gridColumn: day.week + 1,
                  gridRow: day.weekday + 1,
                }}
                title={
                  day.count === 0
                    ? `No contributions on ${dateLabel.format(day.date)}`
                    : `${day.count} contribution${day.count === 1 ? '' : 's'} on ${dateLabel.format(day.date)}`
                }
                aria-hidden="true"
              />
            ))}
          </div>

          <figcaption className="github-legend">
            <span>Public activity · via GitHub</span>
            <span className="github-scale" aria-hidden="true">
              Less
              <span className="github-legend-cells">
                {[0, 1, 2, 3, 4].map((level) => (
                  <span
                    className={`github-legend-cell level-${level}`}
                    key={level}
                  />
                ))}
              </span>
              More
            </span>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
