import { useEffect, useRef } from 'react'
import { useReducedMotion } from '../hooks/useReducedMotion.js'

// Full-page cosmic background. Intensity (density, glow, glitter, streaks) fades as the
// visitor scrolls, from a bright emerald universe to a calm midnight sky.
// Also publishes scroll progress as the CSS variable --scroll (0..1) for the gradient layers.
export default function Starfield() {
  const canvasRef = useRef(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const root = document.documentElement
    let w, h, dpr, stars, motes, raf, streak = null
    let progress = 0

    const rand = (a, b) => a + Math.random() * (b - a)

    function build() {
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = window.innerWidth
      h = window.innerHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      canvas.style.width = w + 'px'
      canvas.style.height = h + 'px'
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const area = (w * h) / 9000
      stars = Array.from({ length: Math.round(area * 1.6) }, () => ({
        x: Math.random() * w,
        y: Math.random() * h * 1.4,
        r: Math.random() < 0.08 ? rand(1, 1.6) : rand(0.25, 0.9),
        depth: rand(0.1, 1), // parallax + fade order
        phase: Math.random() * Math.PI * 2,
        speed: rand(0.4, 1.4),
        tint: Math.random() < 0.25 ? 'teal' : Math.random() < 0.5 ? 'champagne' : 'silver',
      }))
      motes = Array.from({ length: Math.round(area * 0.18) }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: rand(0.8, 2.2),
        vx: rand(-0.08, 0.08),
        vy: rand(-0.18, -0.04),
        phase: Math.random() * Math.PI * 2,
      }))
    }

    const colors = { teal: '120, 200, 196', champagne: '232, 223, 201', silver: '200, 215, 215' }

    function onScroll() {
      const max = document.documentElement.scrollHeight - window.innerHeight
      progress = max > 0 ? Math.min(1, window.scrollY / max) : 0
      root.style.setProperty('--scroll', progress.toFixed(3))
      if (reduced) draw(0)
    }

    function draw(t) {
      ctx.clearRect(0, 0, w, h)
      const k = 1 - progress * 0.82 // overall intensity
      const visibleShare = 0.35 + 0.65 * k // fraction of stars still shown deeper down
      const scrollY = window.scrollY

      for (const s of stars) {
        if (s.depth > visibleShare) continue
        const y = ((s.y - scrollY * s.depth * 0.15) % (h * 1.4) + h * 1.4) % (h * 1.4) - h * 0.2
        const tw = reduced ? 0.8 : 0.55 + 0.45 * Math.sin(t * 0.001 * s.speed + s.phase)
        const a = tw * (0.35 + 0.65 * k) * (s.r > 1 ? 1 : 0.8)
        ctx.fillStyle = `rgba(${colors[s.tint]}, ${a})`
        ctx.beginPath()
        ctx.arc(s.x, y, s.r, 0, Math.PI * 2)
        ctx.fill()
        // glitter: brief cross-shaped sparkle on a few bright stars
        if (!reduced && s.r > 1 && k > 0.35 && tw > 0.97) {
          ctx.strokeStyle = `rgba(232, 223, 201, ${0.5 * k})`
          ctx.lineWidth = 0.6
          ctx.beginPath()
          ctx.moveTo(s.x - 5, y); ctx.lineTo(s.x + 5, y)
          ctx.moveTo(s.x, y - 5); ctx.lineTo(s.x, y + 5)
          ctx.stroke()
        }
      }

      // floating glowing particles, thinning out as you scroll
      const moteCount = Math.round(motes.length * Math.max(0.1, k))
      for (let i = 0; i < moteCount; i++) {
        const m = motes[i]
        if (!reduced) {
          m.x += m.vx; m.y += m.vy
          if (m.y < -10) { m.y = h + 10; m.x = Math.random() * w }
          if (m.x < -10) m.x = w + 10
          if (m.x > w + 10) m.x = -10
        }
        const glow = (reduced ? 0.6 : 0.5 + 0.5 * Math.sin(t * 0.0012 + m.phase)) * 0.55 * k
        const g = ctx.createRadialGradient(m.x, m.y, 0, m.x, m.y, m.r * 5)
        g.addColorStop(0, `rgba(160, 225, 215, ${glow})`)
        g.addColorStop(1, 'rgba(160, 225, 215, 0)')
        ctx.fillStyle = g
        ctx.beginPath()
        ctx.arc(m.x, m.y, m.r * 5, 0, Math.PI * 2)
        ctx.fill()
      }

      // soft teal light streak, only in the brighter upper universe
      if (!reduced) {
        if (!streak && k > 0.6 && Math.random() < 0.0025) {
          streak = { x: rand(w * 0.2, w), y: rand(0, h * 0.5), life: 0, len: rand(120, 220) }
        }
        if (streak) {
          streak.life += 1
          const p = streak.life / 90
          const x = streak.x - p * 260, y = streak.y + p * 110
          const a = Math.sin(Math.PI * p) * 0.45 * k
          const g = ctx.createLinearGradient(x, y, x + streak.len, y - streak.len * 0.42)
          g.addColorStop(0, `rgba(170, 235, 225, ${a})`)
          g.addColorStop(1, 'rgba(170, 235, 225, 0)')
          ctx.strokeStyle = g
          ctx.lineWidth = 1
          ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + streak.len, y - streak.len * 0.42); ctx.stroke()
          if (p >= 1) streak = null
        }
      }
    }

    function loop(t) {
      draw(t)
      raf = requestAnimationFrame(loop)
    }

    build()
    onScroll()
    window.addEventListener('resize', build)
    window.addEventListener('scroll', onScroll, { passive: true })
    if (reduced) draw(0)
    else raf = requestAnimationFrame(loop)

    const onVis = () => {
      if (reduced) return
      if (document.hidden) cancelAnimationFrame(raf)
      else raf = requestAnimationFrame(loop)
    }
    document.addEventListener('visibilitychange', onVis)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', build)
      window.removeEventListener('scroll', onScroll)
      document.removeEventListener('visibilitychange', onVis)
    }
  }, [reduced])

  return (
    <div className="cosmos" aria-hidden="true">
      <div className="cosmos__gradient" />
      <div className="cosmos__nebula" />
      <canvas ref={canvasRef} className="cosmos__stars" />
    </div>
  )
}
