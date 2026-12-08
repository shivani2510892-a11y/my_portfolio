# Shivani V · Portfolio

Personal portfolio built with React + Vite. Hosted on Netlify.

## Run locally
```
npm install
npm run dev
```

## Projects and GitHub discovery
- `content/projects.json` is the curated list. Only repos in `featured` (the 3 constellation stars, in order NW, NE, S) or `approved` appear on the site. Write-ups for each live under `overrides`.
- `npm run discover` fetches public repos from GitHub, rebuilds `src/data/projects.json`, and lists any new repos in `content/pending-review.json`. New repos stay hidden until you add them to `approved` (or `excluded`).
- Discovery also runs before every build. If GitHub can't be reached, the last good data is kept.
- Optional: set `GITHUB_TOKEN` in Netlify's environment variables for a higher rate limit. It is only used at build time and never shipped to the browser.
- Daily refresh: create a Netlify build hook and save it as the repo secret `NETLIFY_BUILD_HOOK`; `.github/workflows/refresh-projects.yml` triggers it every day.
