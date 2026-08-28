import { useParams, useNavigate } from 'react-router-dom'
import { EVENTS, MONTHS } from '../data'

export default function EventDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const ev = EVENTS.find(e => e.id === id)

  if (!ev) {
    navigate('/events')
    return null
  }

  const d = new Date(ev.date)

  return (
    <section style={{ padding: '140px 24px 80px', background: 'radial-gradient(ellipse 60% 40% at 50% 0%,rgba(99,102,241,0.2),transparent), var(--bg)' }}>
      <div className="detail-wrap">
        <button className="back-btn" onClick={() => navigate('/events')}>
          ← Back to Events
        </button>

        <div style={{ fontSize: '5rem', marginBottom: 24 }}>{ev.emoji}</div>
        <span className="card-tag">{ev.category}</span>

        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem,5vw,3.5rem)', fontWeight: 900, margin: '16px 0' }}>
          {ev.name}
        </h1>
        <p style={{ color: 'var(--text-muted)', marginBottom: 32 }}>
          📅 {MONTHS[d.getMonth()]} {d.getDate()}, {d.getFullYear()}
        </p>

        <div className="detail-content-box">
          <h3 style={{ fontWeight: 700, marginBottom: 12, fontSize: '1.1rem' }}>About this Event</h3>
          <p style={{ color: 'var(--text-muted)', lineHeight: 1.8, marginBottom: 24 }}>{ev.description}</p>
          <p style={{ color: 'var(--text-muted)', lineHeight: 1.8 }}>{ev.details}</p>
          <hr className="detail-divider" />
          <button
            className="btn-primary"
            style={{ width: '100%', padding: 16 }}
            onClick={() => alert('Registration coming soon!')}
          >
            Register Now
          </button>
        </div>
      </div>
    </section>
  )
}
