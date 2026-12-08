import { site } from '../data/site.js'

const interests = ['Agentic AI', 'AI-powered software', 'Practical AI apps', 'Research workflows', 'Problem-solving']

export default function About() {
  return (
    <section id="about" className="about section" aria-labelledby="about-title">
      <div className="section__index" aria-hidden="true">01 / About</div>

      <div className="about__grid">
        <h2 id="about-title" className="about__lead" data-reveal>
          Hello, I'm Shivani V. <em>I enjoy understanding how ideas translate into practical solutions.</em>
        </h2>

        <div className="about__body" data-reveal>
          <p>
            I'm currently pursuing Information Technology at SSN College of Engineering, and I enjoy exploring
            technology and building things.
          </p>
          <p>
            Right now I'm exploring the intersection of software development and Artificial Intelligence, particularly
            Agentic AI, and how intelligent systems can make research, problem-solving and everyday workflows more efficient.
          </p>
        </div>

        <dl className="about__facts" data-reveal>
          <div>
            <dt>Studying</dt>
            <dd>{site.degree}<br /><span>{site.college}</span><br /><span>{site.stage}</span></dd>
          </div>
          <div>
            <dt>Exploring</dt>
            <dd>
              <ul className="about__orbit">
                {interests.map((i) => <li key={i} tabIndex={0}>{i}</li>)}
              </ul>
            </dd>
          </div>
        </dl>

        <blockquote className="about__approach" data-reveal>
          <p>“I'm still discovering the areas I want to pursue, and I believe experimenting, building and learning are the best ways to get there.”</p>
          <footer>Approach to learning &amp; building</footer>
        </blockquote>
      </div>
    </section>
  )
}
