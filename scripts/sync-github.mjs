// Refresh src/data/github.ts from the public GitHub contribution calendar.
// Usage: npm run sync:github
import { writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const username = 'devnicetry'
const endpoint = `https://github.com/users/${username}/contributions`
const root = join(dirname(fileURLToPath(import.meta.url)), '..')

const response = await fetch(endpoint, {
  headers: {
    'user-agent': 'wijayadev.com contribution snapshot',
    accept: 'text/html',
  },
})

if (!response.ok) {
  throw new Error(`GitHub returned ${response.status} for ${endpoint}`)
}

const html = await response.text()
const cells = [
  ...html.matchAll(
    /<td[^>]*data-date="(\d{4}-\d{2}-\d{2})"[^>]*data-level="(\d)"[^>]*>[\s\S]*?<tool-tip[^>]*>([^<]*)<\/tool-tip>/g,
  ),
].map((match) => {
  const countMatch = match[3].match(/([0-9,]+) contributions?/)
  return {
    date: match[1],
    level: Number(match[2]),
    count: countMatch ? Number(countMatch[1].replace(/,/g, '')) : 0,
  }
})

if (cells.length === 0) {
  throw new Error('Could not read contribution cells from GitHub response')
}

const days = [...cells].sort((a, b) => a.date.localeCompare(b.date))
const start = new Date(`${days[0].date}T00:00:00Z`)
const end = new Date(`${days.at(-1).date}T00:00:00Z`)
const expected = Math.round((end - start) / 86400000) + 1

if (days.length !== expected) {
  throw new Error(`Contribution calendar has gaps (${days.length}/${expected})`)
}

const total = days.reduce((sum, day) => sum + day.count, 0)
const counts = days.map((day) => day.count)
const levels = days.map((day) => day.level)

const output = `// Public contribution snapshot for github.com/${username}.
// Range: ${days[0].date} to ${days.at(-1).date}
// Total: ${total} contributions. Update by running \`npm run sync:github\`.
export const githubActivity = {
  username: '${username}',
  url: 'https://github.com/${username}',
  total: ${total},
  from: '${days[0].date}',
  to: '${days.at(-1).date}',
  counts: [${counts.join(', ')}],
  levels: [${levels.join(', ')}],
} as const
`

writeFileSync(join(root, 'src/data/github.ts'), output)
console.log(
  `Wrote src/data/github.ts — ${days.length} days, ${total} contributions`,
)
