import { site } from '../data/site.js'

export default function Hero() {
  return (
    <section id="hero" className="hero" aria-labelledby="hero-title">
      <div className="hero__meta hero__meta--tl" aria-hidden="true">
        <span>SV · 01</span>
        <span>Origin point</span>
      </div>
      <div className="hero__meta hero__meta--tr" aria-hidden="true">
        <span>Chennai, IN</span>
        <span>13.08° N · 80.27° E</span>
      </div>

      <div className="hero__center">
        <p className="hero__eyebrow">Welcome to my universe</p>
        <h1 id="hero-title" className="hero__name" aria-label={site.name}>
          <span className="hero__word" data-text="SHIVANI">SHIVANI</span>
          <span className="hero__initial" data-text="V">V</span>
        </h1>
        <p className="hero__tagline">{site.tagline}</p>
      </div>

      <a href="#about" className="scroll-cue" aria-label="Scroll to About">
        <span className="scroll-cue__text">Scroll to explore</span>
        <span className="scroll-cue__line" aria-hidden="true" />
      </a>
    </section>
  )
}
