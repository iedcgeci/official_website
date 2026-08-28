import ScrollReveal from '../components/ScrollReveal'
import ContactForm from '../components/ContactForm'

const FEATURES = [
  { icon: '⚡', title: 'Daily Challenges', desc: 'Every day brings a new mini-challenge pushing you to learn, build and iterate at speed.' },
  { icon: '🧑‍🏫', title: 'Expert Mentorship', desc: 'Weekly 1-on-1 sessions with industry experts who guide you through blockers and decisions.' },
  { icon: '🏆', title: 'Showcase & Awards', desc: 'Demo your project at the grand finale to investors, faculty and peers. Win exciting prizes.' },
  { icon: '🔗', title: 'Network Building', desc: 'Build lasting connections with fellow participants, mentors, and IEDC\'s industry partners.' },
  { icon: '📜', title: 'Certificate & Recognition', desc: 'Earn a certificate of completion and get featured on IEDC GECI\'s official platforms.' },
  { icon: '🌐', title: 'Community Access', desc: 'Lifetime access to the Dare2Develop alumni network — a community of problem solvers.' },
]

export default function Dare2Develop() {
  const scrollToApply = () => {
    document.getElementById('d2d-apply')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      {/* HERO */}
      <div
        className="page-hero"
        style={{ background: 'radial-gradient(ellipse 70% 50% at 50% 0%,rgba(139,92,246,0.2),transparent), var(--bg)' }}
      >
        <span className="section-label" style={{ display: 'inline-block', color: '#8b5cf6' }}>
          Challenge Program
        </span>
        <h1>
          Dare<span style={{ color: '#8b5cf6' }}>2</span>Develop
        </h1>
        <p>
          A 30-day intensive challenge to build real-world projects from scratch.
          Push your limits, learn new skills, and ship something real.
        </p>
        <button
          className="btn-primary"
          style={{ background: 'linear-gradient(135deg,#8b5cf6,#6366f1)' }}
          onClick={scrollToApply}
        >
          Apply Now
        </button>
      </div>

      {/* FEATURES */}
      <section className="section">
        <div className="section-inner">
          <div className="section-header center">
            <span className="section-label" style={{ color: '#8b5cf6' }}>Program Details</span>
            <h2 className="section-title">What You'll Experience</h2>
          </div>
          <div className="feature-grid">
            {FEATURES.map((f, i) => (
              <ScrollReveal key={f.title} delay={i * 70}>
                <div className="feature-card">
                  <div className="feature-icon">{f.icon}</div>
                  <div className="feature-title">{f.title}</div>
                  <div className="feature-desc">{f.desc}</div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* APPLY FORM */}
      <section className="section section-alt" id="d2d-apply">
        <div className="section-inner" style={{ maxWidth: 640 }}>
          <div className="section-header center">
            <span className="section-label" style={{ color: '#8b5cf6' }}>Registration</span>
            <h2 className="section-title">Apply for Dare2Develop</h2>
          </div>
          <ContactForm
            submitLabel="Submit Application"
            accentGradient="linear-gradient(135deg,#8b5cf6,#6366f1)"
          />
        </div>
      </section>
    </>
  )
}
