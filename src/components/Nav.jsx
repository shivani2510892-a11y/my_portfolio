import { useEffect, useState } from 'react'

const sections = [
  { id: 'hero', label: 'Origin' },
  { id: 'about', label: 'About' },
  { id: 'constellation', label: 'Constellation' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
]

// Minimal vertical scroll indicator: one dot per section, label on hover/focus.
export default function Nav() {
  const [active, setActive] = useState('hero')
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    sections.forEach((s) => { const el = document.getElementById(s.id); el && io.observe(el) })
    return () => io.disconnect()
  }, [])

  return (
    <nav className="orbit-nav" aria-label="Sections">
      <ol>
        {sections.map((s, i) => (
          <li key={s.id}>
            <a href={`#${s.id}`} aria-current={active === s.id ? 'true' : undefined}>
              <span className="orbit-nav__label">{String(i).padStart(2, '0')} · {s.label}</span>
              <span className="orbit-nav__dot" />
            </a>
          </li>
        ))}
      </ol>
    </nav>
  )
}
