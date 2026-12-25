import { people, downloadIcs } from '../core/calendar'
import Portrait from '../components/Portrait'

const quoteParagraphs = [
  `The Jewish philosopher Spinoza said that God did not necessarily make the universe, but that God is the universe. The unfolding of the universe is God in action. Which would mean science and math are a part of God...`,
  `We are the universe. I would go so far to say that human beings, we are less of a who and more of a when. We are a moment in time - when all of our cells have come together in this body. But our atoms were many things before and they will be many things after. The air I am breathing is the same air your ancestors breathed. Even what is in my body right now - the cells, the air, the bacteria - it's not only mine. It is a point of connection with every other living thing, made up of the same kinds of particles, ruled by the same physical laws.`,
  `When you die, someone will bury you or turn your body into ashes. Eventually, you will return to the Earth. You already are a part of the Earth. What better reason do we have to take care of the Earth and everything on it than the knowledge that we are of one another? The trees need our breath, and our breath needs the trees. As scientists we call that symbiosis and that is the consequence of evolution. But the natural consequences of our connections to each other - that's God to me`,
]

export default function HomePage() {
  return (
    <>
      <header className="nav">
        <span className="nav-wordmark">THE GODLESS ALMANAC</span>
      </header>

      <main>
        <section className="hero" id="top">
          <div className="hero-copy">
            <h1>
              A holiday calendar for people who answer to the universe.
            </h1>
            <div className="cta-row">
              <button type="button" className="btn-primary" onClick={downloadIcs}>
                Add to Calendar
              </button>
              <a className="secondary-link" href="#scientists">
                The Icons →
              </a>
            </div>
            <p className="cta-note">
              Downloads one calendar file with all five yearly events. To put it
              in Google Calendar: Settings → Import &amp; export → Import, then
              choose the downloaded file.
            </p>
          </div>

          <aside className="terminal" aria-label="Secular holiday index">
            <div className="t-grid">
              {people.map((p) => (
                <div className="t-row" key={p.id}>
                  <span className="t-date">{p.shortDate}</span>
                  <span className="t-name">{p.name}</span>
                  <span className="t-meta">{p.panelMeta}</span>
                </div>
              ))}
            </div>
          </aside>
        </section>

        <section className="section" id="quote">
          <div className="section-head">
            <h2 className="section-title">From the book Atmosphere</h2>
            <span className="section-index">Taylor Jenkins Reid</span>
          </div>
          <blockquote className="quote">
            <span className="quote-glyph" aria-hidden="true">
              "
            </span>
            {quoteParagraphs.map((text, i) => (
              <p key={i}>{text}</p>
            ))}
          </blockquote>
        </section>

        <section className="section" id="scientists">
          {people.map((p) => (
            <article className="person" key={p.id}>
              <Portrait name={p.name} src={p.portrait} />
              <div className="person-content">
                <div className="person-head">
                  <h3 className="person-name">{p.name}</h3>
                  <span className="person-dates">{p.lifespan}</span>
                </div>
                <p className="person-bio">{p.bio}</p>
                <div className="belief">
                  <span className="badge">{p.stance}</span>
                  <p className="belief-text">{p.belief}</p>
                </div>
              </div>
            </article>
          ))}
        </section>
      </main>
    </>
  )
}
