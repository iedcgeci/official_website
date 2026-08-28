import { useParams, useNavigate } from 'react-router-dom'
import { STARTUPS, SECTOR_COLORS } from '../data'

export default function StartupDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const s = STARTUPS.find(x => x.id === id)

  if (!s) {
    navigate('/startups')
    return null
  }

  return (
    <section style={{ padding: '140px 24px 80px', background: 'radial-gradient(ellipse 60% 40% at 50% 0%,rgba(6,182,212,0.15),transparent), var(--bg)' }}>
      <div className="detail-wrap">
        <button className="back-btn" onClick={() => navigate('/startups')}>
          ← Back to Startups
        </button>

        <div style={{ fontSize: '5rem', marginBottom: 16 }}>{s.emoji}</div>

        <div style={{ display: 'flex', gap: 8, marginBottom: 16, flexWrap: 'wrap' }}>
          <span className="startup-tag">{s.sector}</span>
          <span className="startup-tag">{s.stage}</span>
        </div>

        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem,5vw,3.5rem)', fontWeight: 900, margin: '16px 0 12px' }}>
          {s.name}
        </h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', marginBottom: 32 }}>{s.tagline}</p>

        <div className="detail-content-box">
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 24 }}>
            <div style={{
              width: 64, height: 64, borderRadius: 16, display: 'flex', alignItems: 'center',
              justifyContent: 'center', fontSize: '2rem',
              background: SECTOR_COLORS[s.sector] || 'rgba(99,102,241,0.1)',
              border: '1px solid var(--border)'
            }}>
              {s.emoji}
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: '1.1rem' }}>{s.name}</div>
              <div style={{ color: 'var(--accent2)', fontSize: '0.85rem', fontWeight: 600 }}>{s.sector}</div>
            </div>
          </div>

          <h3 style={{ fontWeight: 700, marginBottom: 12 }}>About {s.name}</h3>
          <p style={{ color: 'var(--text-muted)', lineHeight: 1.8 }}>{s.description}</p>

          <hr className="detail-divider" />
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <button className="btn-primary" style={{ padding: '12px 24px' }}
              onClick={() => alert('Learn more coming soon!')}>
              Learn More
            </button>
            <button className="btn-outline" style={{ padding: '12px 24px' }}
              onClick={() => navigate('/contact')}>
              Contact Us
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
