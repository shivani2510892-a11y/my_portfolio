import { site } from '../data/site.js'

const fmt = (d) => new Date(d).toLocaleDateString('en-IN', { month: 'short', year: 'numeric' })

export default function Projects({ projects }) {
  return (
    <section id="projects" className="projects section" aria-labelledby="projects-title">
      <div className="section__index" aria-hidden="true">03 / Projects</div>
      <header className="projects__head" data-reveal>
        <h2 id="projects-title">All projects</h2>
        <p>Pulled from my GitHub and reviewed before they appear here.</p>
      </header>

      {projects.length === 0 ? (
        <p className="projects__empty">New work is on its way. Meanwhile, see <a href={site.github}>my GitHub</a>.</p>
      ) : (
        <ol className="project-list">
          {projects.map((p, i) => (
            <li key={p.id} className="project" data-reveal>
              <span className="project__num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
              <div className="project__main">
                <h3>{p.title}</h3>
                <p>{p.tagline}</p>
              </div>
              <ul className="tags project__tags">{p.stack.slice(0, 4).map((t) => <li key={t}>{t}</li>)}</ul>
              <div className="project__side">
                <span className="project__date">Updated {fmt(p.updated)}</span>
                <span className="project__links">
                  <a href={p.repo} target="_blank" rel="noreferrer" aria-label={`${p.title} on GitHub`}>Code ↗</a>
                  {p.live && <a href={p.live} target="_blank" rel="noreferrer" aria-label={`${p.title} live app`}>Live ↗</a>}
                </span>
              </div>
            </li>
          ))}
        </ol>
      )}
    </section>
  )
}
