import { useState } from 'react'

export default function ContactForm({ submitLabel = 'Send Message', accentGradient = 'linear-gradient(135deg,#6366f1,#4f46e5)' }) {
  const [status, setStatus] = useState('idle') // idle | loading | done

  const handleSubmit = (e) => {
    e.preventDefault()
    setStatus('loading')
    setTimeout(() => {
      setStatus('done')
      e.target.reset()
      setTimeout(() => setStatus('idle'), 3000)
    }, 1200)
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="cf-name">Full Name *</label>
        <input id="cf-name" type="text" className="form-input" placeholder="Your full name" required />
      </div>
      <div className="form-group">
        <label htmlFor="cf-email">Email Address *</label>
        <input id="cf-email" type="email" className="form-input" placeholder="your@email.com" required />
      </div>
      <div className="form-group">
        <label htmlFor="cf-subject">Subject *</label>
        <select id="cf-subject" className="form-select form-input">
          <option value="">Select a subject</option>
          <option value="membership">Membership Inquiry</option>
          <option value="event">Event Registration</option>
          <option value="startup">Startup / Pre-Incubation</option>
          <option value="partnership">Industry Partnership</option>
          <option value="other">Other</option>
        </select>
      </div>
      <div className="form-group">
        <label htmlFor="cf-message">Message *</label>
        <textarea id="cf-message" className="form-textarea" placeholder="Tell us how we can help..." required />
      </div>
      <button
        type="submit"
        className="form-submit"
        disabled={status === 'loading'}
        style={{
          background: status === 'done'
            ? 'linear-gradient(135deg,#10b981,#059669)'
            : accentGradient,
          boxShadow: '0 0 24px rgba(99,102,241,0.3)',
        }}
      >
        {status === 'loading' ? 'Sending...' : status === 'done' ? '✓ Sent!' : submitLabel}
      </button>
    </form>
  )
}
