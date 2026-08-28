import ScrollReveal from '../components/ScrollReveal'
import { STORIES } from '../data'

export default function Stories() {
  return (
    <>
      <div className="page-banner">
        <span className="section-label" style={{ display: 'inline-block' }}>Success Stories</span>
        <h1>Our Stories</h1>
        <p>Real journeys from real students who built, failed, learned, and succeeded through IEDC GECI.</p>
      </div>

      <section className="section" style={{ paddingTop: 40 }}>
        <div className="section-inner">
          <div className="card-grid">
            {STORIES.map((s, i) => (
              <ScrollReveal key={s.id} delay={i * 70}>
                <div className="story-card">
                  <div className="story-header">
                    <div
                      className="story-avatar"
                      style={{ background: `${s.color}30`, color: s.color }}
                    >
                      {s.initial}
                    </div>
                    <div>
                      <div className="story-author">{s.author}</div>
                      <div className="story-role-text">{s.role}</div>
                    </div>
                  </div>
                  <div className="story-quote">"</div>
                  <div className="story-text">{s.text}</div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
