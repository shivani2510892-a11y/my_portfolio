// GitHub project discovery. Runs at build time (and on demand with `npm run discover`).
// - Fetches public repos for the configured user (forks skipped).
// - Writes src/data/projects.json with ONLY featured + approved repos (curated text from content/projects.json).
// - Writes content/pending-review.json listing new repos that are neither approved nor excluded.
// The optional GITHUB_TOKEN stays on the build machine; it is never bundled into the site.
import { readFile, writeFile } from 'node:fs/promises'

const soft = process.argv.includes('--soft') // on build: never fail, keep last good data
const root = new URL('..', import.meta.url)
const cfg = JSON.parse(await readFile(new URL('content/projects.json', root), 'utf8'))
const headers = { Accept: 'application/vnd.github+json', 'User-Agent': 'portfolio-discovery' }
if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`

async function gh(path) {
  const res = await fetch(`https://api.github.com${path}`, { headers })
  if (!res.ok) throw new Error(`GitHub ${res.status} for ${path}`)
  return res.json()
}

try {
  const repos = (await gh(`/users/${cfg.githubUser}/repos?per_page=100&sort=pushed`)).filter((r) => !r.fork && !r.archived)
  const shown = [...cfg.featured, ...cfg.approved]
  const known = new Set([...shown, ...cfg.excluded])

  const projects = []
  for (const name of shown) {
    const repo = repos.find((r) => r.name === name)
    if (!repo) { console.warn(`! ${name} is listed but not found as a public repo; skipped`); continue }
    const languages = Object.keys(await gh(`/repos/${cfg.githubUser}/${name}/languages`).catch(() => ({})))
    const o = cfg.overrides[name] || {}
    projects.push({
      id: name,
      title: o.title || name,
      tagline: o.tagline || repo.description || '',
      summary: o.summary || repo.description || '',
      stack: o.stack || languages,
      languages,
      highlights: o.highlights || [],
      contribution: o.contribution || '',
      repo: repo.html_url,
      live: o.live || repo.homepage || '',
      updated: repo.pushed_at,
      featured: cfg.featured.includes(name),
    })
  }

  const pending = repos
    .filter((r) => !known.has(r.name))
    .map((r) => ({ name: r.name, description: r.description, language: r.language, url: r.html_url, created: r.created_at, pushed: r.pushed_at }))

  await writeFile(new URL('src/data/projects.json', root), JSON.stringify({ generatedAt: new Date().toISOString(), projects }, null, 2) + '\n')
  await writeFile(new URL('content/pending-review.json', root), JSON.stringify({ checkedAt: new Date().toISOString(), pending }, null, 2) + '\n')
  console.log(`✓ ${projects.length} projects published, ${pending.length} pending review`)
  for (const p of pending) console.log(`  pending: ${p.name}  (add to "approved" or "excluded" in content/projects.json)`)
} catch (err) {
  console.warn(`! Discovery failed: ${err.message}`)
  if (!soft) process.exit(1)
  console.warn('  Keeping the last generated src/data/projects.json')
}
