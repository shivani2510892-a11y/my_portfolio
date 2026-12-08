import { useEffect, useId, useRef, useState } from 'react'

// Star chart coordinates in a 1000 x 640 frame. Order matches content/projects.json "featured".
const POS = [
  { x: 230, y: 150, dir: 'NW', code: 'α' },
  { x: 770, y: 170, dir: 'NE', code: 'β' },
  { x: 510, y: 560, dir: 'S', code: 'γ' },
]
const CENTER = { x: 500, y: 330 }

export default function Constellation({ projects }) {
  const [active, setActive] = useState(null)
  const panelRef = useRef(null)
  const titleId = useId()
  const stars = projects.slice(0, 3).map((p, i) => ({ ...p, ...POS[i] }))
  const current = stars.find((s) => s.id === active)

  useEffect(() => {
    if (!active) return
    const onKey = (e) => e.key === 'Escape' && setActive(null)
    window.addEventListener('keydown', onKey)
    if (window.matchMedia('(max-width: 820px)').matches) panelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
    return () => window.removeEventListener('keydown', onKey)
  }, [active])

  const pct = (v, total) => `${(v / total) * 100}%`

  return (
    <section id="constellation" className="constellation section" aria-labelledby="const-title">
      <div className="section__index" aria-hidden="true">02 / Constellation</div>
      <header className="constellation__head" data-reveal>
        <h2 id="const-title">The constellation</h2>
        <p>Three stars, three things I've built. Select a star to explore it.</p>
      </header>

      <div className={`constellation__stage ${current ? 'has-active' : ''}`}>
        <div className="chart" data-reveal>
          <svg className="chart__svg" viewBox="0 0 1000 640" aria-hidden="true">
            <defs>
              <radialGradient id="core" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="40%" stopColor="#dfe8e8" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#B8C7C7" stopOpacity="0" />
              </radialGradient>
              <linearGradient id="beam" x1="0" x2="1">
                <stop offset="0%" stopColor="#7fd1c9" stopOpacity="0.05" />
                <stop offset="50%" stopColor="#a8e3da" stopOpacity="0.55" />
                <stop offset="100%" stopColor="#7fd1c9" stopOpacity="0.05" />
              </linearGradient>
            </defs>

            {/* observatory grid */}
            <g className="chart__grid">
              {[90, 170, 250, 330].map((r) => <circle key={r} cx={CENTER.x} cy={CENTER.y} r={r} />)}
              {Array.from({ length: 24 }, (_, i) => {
                const a = (i / 24) * Math.PI * 2
                const r1 = 335, r2 = i % 6 === 0 ? 350 : 342
                return <line key={i} x1={CENTER.x + Math.cos(a) * r1} y1={CENTER.y + Math.sin(a) * r1} x2={CENTER.x + Math.cos(a) * r2} y2={CENTER.y + Math.sin(a) * r2} />
              })}
              <line x1={CENTER.x - 360} y1={CENTER.y} x2={CENTER.x + 360} y2={CENTER.y} className="chart__axis" />
              <line x1={CENTER.x} y1={CENTER.y - 330} x2={CENTER.x} y2={CENTER.y + 330} className="chart__axis" />
            </g>
            <g className="chart__labels">
              <text x={CENTER.x + 6} y={CENTER.y - 338}>N 000°</text>
              <text x={CENTER.x + 362} y={CENTER.y - 6}>E 090°</text>
              <text x={CENTER.x + 6} y={CENTER.y + 346}>S 180°</text>
              <text x={CENTER.x - 410} y={CENTER.y - 6}>W 270°</text>
            </g>

            {/* constellation lines */}
            <g className="chart__lines">
              {stars.map((s, i) => {
                const n = stars[(i + 1) % stars.length]
                return <line key={`r${s.id}`} x1={s.x} y1={s.y} x2={n.x} y2={n.y} className="chart__ring-line" />
              })}
              {stars.map((s) => (
                <line key={`c${s.id}`} x1={CENTER.x} y1={CENTER.y} x2={s.x} y2={s.y} stroke="url(#beam)" className={`chart__spoke ${active === s.id ? 'is-active' : ''}`} />
              ))}
            </g>

            {/* central star: a tiny silver-white point */}
            <g className="chart__core">
              <circle cx={CENTER.x} cy={CENTER.y} r="16" fill="url(#core)" className="chart__core-glow" />
              <circle cx={CENTER.x} cy={CENTER.y} r="2.4" fill="#fff" />
              <text x={CENTER.x} y={CENTER.y + 30} textAnchor="middle" className="chart__core-label">SV</text>
            </g>
          </svg>

          {stars.map((s) => (
            <button
              key={s.id}
              type="button"
              className={`star ${active === s.id ? 'is-active' : ''} star--${s.dir.toLowerCase()}`}
              style={{ left: pct(s.x, 1000), top: pct(s.y, 640) }}
              aria-expanded={active === s.id}
              aria-controls="star-panel"
              onClick={() => setActive(active === s.id ? null : s.id)}
            >
              <span className="star__body" aria-hidden="true" />
              <span className="star__label">
                <span className="star__code">{s.code} · {s.dir}</span>
                <span className="star__name">{s.title}</span>
              </span>
            </button>
          ))}
        </div>

        <aside id="star-panel" ref={panelRef} className={`star-panel ${current ? 'is-open' : ''}`} aria-live="polite" aria-labelledby={current ? titleId : undefined}>
          {current ? (
            <div className="star-panel__inner" key={current.id}>
              <div className="star-panel__code">{current.code} · {current.dir} · PROJECT</div>
              <h3 id={titleId}>{current.title}</h3>
              <p className="star-panel__summary">{current.summary}</p>
              {current.highlights?.length > 0 && (
                <ul className="star-panel__highlights">
                  {current.highlights.map((h) => <li key={h}>{h}</li>)}
                </ul>
              )}
              <div className="star-panel__block">
                <h4>Built with</h4>
                <ul className="tags">{current.stack.map((t) => <li key={t}>{t}</li>)}</ul>
              </div>
              {current.contribution && (
                <div className="star-panel__block">
                  <h4>My role</h4>
                  <p>{current.contribution}</p>
                </div>
              )}
              <div className="star-panel__links">
                <a href={current.repo} target="_blank" rel="noreferrer">GitHub repository ↗</a>
                {current.live && <a href={current.live} target="_blank" rel="noreferrer">Live app ↗</a>}
              </div>
              <button type="button" className="star-panel__close" onClick={() => setActive(null)}>Close</button>
            </div>
          ) : (
            <div className="star-panel__empty">
              <span className="star-panel__code">AWAITING SELECTION</span>
              <p>Choose a star to read its story.</p>
            </div>
          )}
        </aside>
      </div>
    </section>
  )
}
