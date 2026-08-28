import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import ScrollReveal from '../components/ScrollReveal'
import { STARTUPS, SECTOR_COLORS } from '../data'

export default function Startups() {
  const navigate = useNavigate()
  const stages = ['All', ...new Set(STARTUPS.map(s => s.stage))]
  const [active, setActive] = useState('All')
  const filtered = active === 'All' ? STARTUPS : STARTUPS.filter(s => s.stage === active)

  return (
    <>
      <div className="page-banner">
        <span className="section-label" style={{ display: 'inline-block' }}>E-Cell</span>
        <h1>Our Startups</h1>
        <p>From pre-incubation to graduation — meet the ventures born in IEDC GECI.</p>
      </div>

      <section className="section" style={{ paddingTop: 40 }}>
        <div className="section-inner">
          <div className="filter-tabs">
            {stages.map(stage => (
              <button
                key={stage}
                className={`filter-tab${active === stage ? ' active' : ''}`}
                onClick={() => setActive(stage)}
              >
                {stage}
              </button>
            ))}
          </div>

          <div className="card-grid">
            {filtered.map((s, i) => (
              <ScrollReveal key={s.id} delay={i * 60}>
                <div className="startup-card" onClick={() => navigate(`/startups/${s.id}`)}>
                  <div className="startup-logo" style={{ background: SECTOR_COLORS[s.sector] || 'rgba(99,102,241,0.1)' }}>
                    {s.emoji}
                  </div>
                  <div className="startup-info">
                    <div className="startup-name">{s.name}</div>
                    <div className="startup-tagline">{s.tagline}</div>
                    <div className="startup-tags">
                      <span className="startup-tag">{s.sector}</span>
                      <span className="startup-tag">{s.stage}</span>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
