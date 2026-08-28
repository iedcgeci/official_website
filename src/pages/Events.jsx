import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import ScrollReveal from '../components/ScrollReveal'
import { EVENTS, MONTHS_SHORT } from '../data'

const GRADS = [
  'linear-gradient(135deg,rgba(99,102,241,0.3),rgba(6,182,212,0.1))',
  'linear-gradient(135deg,rgba(6,182,212,0.3),rgba(99,102,241,0.1))',
  'linear-gradient(135deg,rgba(139,92,246,0.3),rgba(99,102,241,0.1))',
]

export default function Events() {
  const navigate = useNavigate()
  const categories = ['All', ...new Set(EVENTS.map(e => e.category))]
  const [active, setActive] = useState('All')
  const filtered = active === 'All' ? EVENTS : EVENTS.filter(e => e.category === active)

  return (
    <>
      <div className="page-banner">
        <span className="section-label" style={{ display: 'inline-block' }}>Events &amp; Programs</span>
        <h1>All Events</h1>
        <p>Hackathons, workshops, conferences and competitions — explore everything IEDC GECI has to offer.</p>
      </div>

      <section className="section" style={{ paddingTop: 40 }}>
        <div className="section-inner">
          <div className="filter-tabs">
            {categories.map(cat => (
              <button
                key={cat}
                className={`filter-tab${active === cat ? ' active' : ''}`}
                onClick={() => setActive(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="card-grid">
            {filtered.map((ev, i) => {
              const d = new Date(ev.date)
              return (
                <ScrollReveal key={ev.id} delay={i * 60}>
                  <div className="card" onClick={() => navigate(`/events/${ev.id}`)}>
                    <div className="card-img" style={{ background: GRADS[i % 3] }}>{ev.emoji}</div>
                    <div className="card-body">
                      <div className="card-date">{d.getDate()} {MONTHS_SHORT[d.getMonth()]} {d.getFullYear()}</div>
                      <div className="card-title">{ev.name}</div>
                      <div className="card-desc">{ev.description.slice(0, 110)}…</div>
                      <span className="card-tag">{ev.category}</span>
                    </div>
                  </div>
                </ScrollReveal>
              )
            })}
          </div>
        </div>
      </section>
    </>
  )
}
