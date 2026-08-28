import ScrollReveal from '../components/ScrollReveal'
import ContactForm from '../components/ContactForm'

const DETAILS = [
  { icon: '📧', label: 'Email', value: 'iedc@geci.ac.in' },
  { icon: '📍', label: 'Address', value: 'GECI Campus, Ernakulam, Kerala - 683112' },
  { icon: '📞', label: 'WhatsApp', value: '+91 92074 08109' },
  { icon: '🕐', label: 'Office Hours', value: 'Mon–Fri, 9:00 AM – 5:00 PM' },
]

export default function Contact() {
  return (
    <>
      <div className="page-banner">
        <span className="section-label" style={{ display: 'inline-block' }}>Get In Touch</span>
        <h1>Contact Us</h1>
        <p>Have a question, idea or partnership proposal? We'd love to hear from you.</p>
      </div>

      <section className="section" style={{ paddingTop: 40 }}>
        <div className="section-inner">
          <div className="contact-grid">
            {/* Info */}
            <ScrollReveal>
              <div className="contact-info">
                <span className="section-label">Reach Out</span>
                <h2>
                  Let's build something{' '}
                  <span className="text-gradient">amazing</span> together
                </h2>
                <p>
                  Whether you're a student with an idea, an industry mentor, or an investor —
                  IEDC GECI's doors are always open. Reach out and let's start the conversation.
                </p>
                <div className="contact-details">
                  {DETAILS.map(d => (
                    <div key={d.label} className="contact-detail">
                      <div className="contact-icon">{d.icon}</div>
                      <div className="contact-text">
                        <strong>{d.label}</strong>
                        <span>{d.value}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>

            {/* Form */}
            <ScrollReveal delay={100}>
              <ContactForm submitLabel="Send Message" />
            </ScrollReveal>
          </div>
        </div>
      </section>
    </>
  )
}
