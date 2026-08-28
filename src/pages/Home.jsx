import { useNavigate } from 'react-router-dom'
import StatCounter from '../components/StatCounter'
import ScrollReveal from '../components/ScrollReveal'
import { EVENTS, STARTUPS, TEAM, STORIES, INITIATIVES, MONTHS_SHORT, SECTOR_COLORS } from '../data'

const EVENT_GRADS = [
  'linear-gradient(135deg,rgba(99,102,241,0.3),rgba(6,182,212,0.1))',
  'linear-gradient(135deg,rgba(6,182,212,0.3),rgba(99,102,241,0.1))',
  'linear-gradient(135deg,rgba(139,92,246,0.3),rgba(99,102,241,0.1))',
]

export default function Home() {
  const navigate = useNavigate()

  return (
    <>
      {/* ── HERO ─────────────────────────────────────────── */}
      <section className="hero">
        <div className="hero-bg" />
        <div className="hero-grid" />
        <div className="hero-content">
          <div className="hero-badge">
            <span className="hero-badge-dot" />
            Innovation &amp; Entrepreneurship Development Cell
          </div>
          <h1>Where <span>Ideas</span> Become <span>Ventures</span></h1>
          <p>
            IEDC GECI fosters a culture of innovation, transforming student ideas into
            impactful startups and nurturing the next generation of technological entrepreneurs.
          </p>
          <div className="hero-cta">
            <button className="btn-primary" onClick={() => navigate('/events')}>Explore Events</button>
            <button className="btn-outline" onClick={() => navigate('/startups')}>Our Startups</button>
          </div>
        </div>
        <div className="hero-scroll">
          <span>Scroll</span>
          <div className="hero-scroll-line" />
        </div>
      </section>

      {/* ── STATS ────────────────────────────────────────── */}
      <section className="stats-section">
        <div className="stats-grid">
          {[
            { target: 500, suffix: '+', label: 'Active Members' },
            { target: 50, suffix: '+', label: 'Events Conducted' },
            { target: 20, suffix: '+', label: 'Startups Incubated' },
            { target: 15, suffix: '+', label: 'Industry Partners' },
            { target: 8, suffix: '+', label: 'Patents Filed' },
          ].map(({ target, suffix, label }) => (
            <div key={label} className="stat-item">
              <StatCounter target={target} suffix={suffix} />
              <div className="stat-label">{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── ABOUT ────────────────────────────────────────── */}
      <section className="section">
        <div className="section-inner">
          <div className="about-grid">
            <ScrollReveal>
              <div className="about-visual">
                <div className="about-glow" />
                <div className="about-visual-text">IEDC</div>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={100}>
              <div>
                <span className="section-label">About IEDC GECI</span>
                <h2 className="section-title">
                  Transforming Students into{' '}
                  <span className="text-gradient">Entrepreneurs</span>
                </h2>
                <p style={{ color: 'var(--text-muted)', marginBottom: 32, lineHeight: 1.8 }}>
                  The Innovation and Entrepreneurship Development Cell of GECI is a Government of
                  Kerala initiative, established under Kerala Startup Mission (KSUM), aimed at
                  creating an entrepreneurial ecosystem within engineering colleges.
                </p>
                <div className="about-pillars">
                  {[
                    { icon: '🎯', title: 'Our Vision', desc: 'To be the premier hub for innovation, transforming GECI into a launchpad for world-class startups.' },
                    { icon: '🚀', title: 'Our Mission', desc: 'Foster entrepreneurial mindset, provide resources, mentorship and opportunities for students to build impactful ventures.' },
                    { icon: '💡', title: 'Our Approach', desc: 'Learn by doing — through hackathons, bootcamps, pre-incubation and direct industry exposure.' },
                  ].map(p => (
                    <div className="pillar" key={p.title}>
                      <div className="pillar-icon">{p.icon}</div>
                      <div>
                        <div className="pillar-title">{p.title}</div>
                        <div className="pillar-desc">{p.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ── INITIATIVES ──────────────────────────────────── */}
      <section className="section section-alt">
        <div className="section-inner">
          <div className="section-header center">
            <span className="section-label">What We Do</span>
            <h2 className="section-title">Our Initiatives</h2>
            <p className="section-desc">From ideation to incubation, we support every stage of your entrepreneurial journey.</p>
          </div>
          <div className="initiatives-grid">
            {INITIATIVES.map((item, i) => (
              <ScrollReveal key={item.title} delay={i * 60}>
                <div className="initiative-card">
                  <div className="initiative-icon">{item.icon}</div>
                  <div className="initiative-title">{item.title}</div>
                  <div className="initiative-desc">{item.desc}</div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── EVENTS PREVIEW ───────────────────────────────── */}
      <section className="section">
        <div className="section-inner">
          <div className="section-header row">
            <div>
              <span className="section-label">Latest</span>
              <h2 className="section-title" style={{ marginBottom: 0 }}>Recent Events</h2>
            </div>
            <button className="btn-outline btn-sm" onClick={() => navigate('/events')}>
              View All Events →
            </button>
          </div>
          <div className="card-grid">
            {EVENTS.slice(0, 3).map((ev, i) => {
              const d = new Date(ev.date)
              return (
                <ScrollReveal key={ev.id} delay={i * 80}>
                  <div className="card" onClick={() => navigate(`/events/${ev.id}`)}>
                    <div className="card-img" style={{ background: EVENT_GRADS[i % 3] }}>{ev.emoji}</div>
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

      {/* ── STARTUPS PREVIEW ─────────────────────────────── */}
      <section className="section section-alt">
        <div className="section-inner">
          <div className="section-header row">
            <div>
              <span className="section-label">E-Cell</span>
              <h2 className="section-title" style={{ marginBottom: 0 }}>Our Startups</h2>
            </div>
            <button className="btn-outline btn-sm" onClick={() => navigate('/startups')}>View All →</button>
          </div>
          <div className="card-grid">
            {STARTUPS.slice(0, 3).map((s, i) => (
              <ScrollReveal key={s.id} delay={i * 80}>
                <div className="startup-card" onClick={() => navigate(`/startups/${s.id}`)}>
                  <div className="startup-logo" style={{ background: SECTOR_COLORS[s.sector] || 'rgba(99,102,241,0.1)' }}>{s.emoji}</div>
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

      {/* ── TEAM PREVIEW ─────────────────────────────────── */}
      <section className="section">
        <div className="section-inner">
          <div className="section-header center">
            <span className="section-label">The People</span>
            <h2 className="section-title">Executive Committee</h2>
            <p className="section-desc">Meet the passionate team driving IEDC GECI forward.</p>
          </div>
          <div className="team-grid">
            {TEAM.slice(0, 8).map((m, i) => (
              <ScrollReveal key={m.id} delay={i * 50}>
                <div className="team-card">
                  <div className="team-avatar">{m.initial}</div>
                  <div className="team-name">{m.name}</div>
                  <div className="team-role">{m.role}</div>
                  <div className="team-branch">{m.branch}{m.year !== 'Faculty' ? ` • ${m.year}` : ''}</div>
                </div>
              </ScrollReveal>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: 40 }}>
            <button className="btn-outline" style={{ padding: '12px 28px' }} onClick={() => navigate('/team')}>
              Meet the Full Team →
            </button>
          </div>
        </div>
      </section>

      {/* ── STORIES PREVIEW ──────────────────────────────── */}
      <section className="section section-alt">
        <div className="section-inner">
          <div className="section-header center">
            <span className="section-label">Testimonials</span>
            <h2 className="section-title">Success Stories</h2>
            <p className="section-desc">Hear from our community members who turned their dreams into reality.</p>
          </div>
          <div className="card-grid">
            {STORIES.slice(0, 3).map((s, i) => (
              <ScrollReveal key={s.id} delay={i * 80}>
                <div className="story-card">
                  <div className="story-header">
                    <div className="story-avatar" style={{ background: `${s.color}30`, color: s.color }}>{s.initial}</div>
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
          <div style={{ textAlign: 'center', marginTop: 40 }}>
            <button className="btn-outline" style={{ padding: '12px 28px' }} onClick={() => navigate('/stories')}>
              Read All Stories →
            </button>
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ───────────────────────────────────── */}
      <section className="section" style={{ padding: '80px 24px' }}>
        <div className="section-inner">
          <ScrollReveal>
            <div className="cta-banner">
              <span className="section-label" style={{ justifyContent: 'center', display: 'flex' }}>Join Us</span>
              <h2>Ready to Start Your <span className="text-gradient">Journey?</span></h2>
              <p>Become an IEDC member and get access to exclusive events, mentors, resources and a thriving community.</p>
              <div className="hero-cta" style={{ justifyContent: 'center' }}>
                <button className="btn-primary" onClick={() => navigate('/contact')}>Get in Touch</button>
                <button className="btn-outline" onClick={() => navigate('/events')}>Upcoming Events</button>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  )
}
