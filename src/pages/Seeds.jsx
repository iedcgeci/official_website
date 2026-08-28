import ScrollReveal from '../components/ScrollReveal'
import ContactForm from '../components/ContactForm'

const BENEFITS = [
  { icon: '💰', title: 'Seed Funding', desc: 'Access to KSUM and IEDC grant funds to prototype and validate your product idea.' },
  { icon: '🏢', title: 'Workspace', desc: 'Dedicated co-working space, lab access, server resources and maker library tools.' },
  { icon: '🧭', title: 'Structured Mentoring', desc: 'Weekly sessions with domain experts, successful entrepreneurs, and investor networks.' },
  { icon: '📋', title: 'Business Model', desc: 'Guided workshops on product-market fit, business model canvas, and go-to-market strategy.' },
  { icon: '⚖️', title: 'Legal & IP Support', desc: 'Assistance with company registration, IP filings, patents, and compliance requirements.' },
  { icon: '🔗', title: 'Investor Connect', desc: 'Demo days with angel investors, VCs, and government funding bodies like KSUM and DST.' },
]

const ROADMAP = [
  { month: 'Month 1', title: 'Ideation & Validation', desc: 'Define your problem, conduct customer interviews, validate assumptions, and finalize the business model.', emoji: '💡', color: '#10b981' },
  { month: 'Month 2', title: 'Prototype & Build', desc: 'Build your MVP with maker library access, technical mentorship, and weekly design sprints.', emoji: '🔨', color: '#10b981' },
  { month: 'Month 3', title: 'Launch & Pitch', desc: 'Polish product, craft go-to-market strategy, and pitch to investors at the Seeds Demo Day.', emoji: '🚀', color: '#10b981' },
]

export default function Seeds() {
  const scrollToApply = () => {
    document.getElementById('seeds-apply')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      {/* HERO */}
      <div
        className="page-hero"
        style={{ background: 'radial-gradient(ellipse 70% 50% at 50% 0%,rgba(16,185,129,0.2),transparent), var(--bg)' }}
      >
        <span className="section-label" style={{ display: 'inline-block', color: '#10b981' }}>
          Incubation Program
        </span>
        <h1>
          <span style={{ color: '#10b981' }}>Seeds</span> Program
        </h1>
        <p>
          A structured 3-month early-stage startup incubation program. We water your ideas,
          provide resources, and help them grow into thriving ventures.
        </p>
        <button
          className="btn-primary"
          style={{ background: 'linear-gradient(135deg,#10b981,#059669)' }}
          onClick={scrollToApply}
        >
          Apply Your Idea
        </button>
      </div>

      {/* BENEFITS */}
      <section className="section">
        <div className="section-inner">
          <div className="section-header center">
            <span className="section-label" style={{ color: '#10b981' }}>What We Offer</span>
            <h2 className="section-title">Seeds Program Benefits</h2>
          </div>
          <div className="feature-grid">
            {BENEFITS.map((b, i) => (
              <ScrollReveal key={b.title} delay={i * 70}>
                <div className="feature-card">
                  <div className="feature-icon">{b.icon}</div>
                  <div className="feature-title">{b.title}</div>
                  <div className="feature-desc">{b.desc}</div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ROADMAP */}
      <section className="section section-alt">
        <div className="section-inner">
          <div className="section-header center">
            <span className="section-label" style={{ color: '#10b981' }}>The Journey</span>
            <h2 className="section-title">3-Month Roadmap</h2>
          </div>
          <div className="roadmap">
            {ROADMAP.map((r, i) => (
              <ScrollReveal key={r.month} delay={i * 100}>
                <div className="roadmap-item">
                  <div
                    className="roadmap-icon"
                    style={{ background: 'rgba(16,185,129,0.15)', border: '2px solid rgba(16,185,129,0.3)' }}
                  >
                    {r.emoji}
                  </div>
                  <div>
                    <div className="roadmap-month" style={{ color: '#10b981' }}>{r.month}</div>
                    <div className="roadmap-title">{r.title}</div>
                    <div className="roadmap-desc">{r.desc}</div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* APPLY */}
      <section className="section" id="seeds-apply">
        <div className="section-inner" style={{ maxWidth: 640 }}>
          <div className="section-header center">
            <span className="section-label" style={{ color: '#10b981' }}>Registration</span>
            <h2 className="section-title">Apply for Seeds</h2>
          </div>
          <ContactForm
            submitLabel="Submit Application"
            accentGradient="linear-gradient(135deg,#10b981,#059669)"
          />
        </div>
      </section>
    </>
  )
}
