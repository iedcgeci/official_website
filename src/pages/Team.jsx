import ScrollReveal from '../components/ScrollReveal'
import { TEAM } from '../data'

export default function Team() {
  const faculty = TEAM.filter(m => m.year === 'Faculty')
  const execom = TEAM.filter(m => m.year !== 'Faculty')

  return (
    <>
      <div className="page-banner">
        <span className="section-label" style={{ display: 'inline-block' }}>The People</span>
        <h1>Our Team</h1>
        <p>Meet the passionate student leaders and faculty driving innovation at GECI.</p>
      </div>

      <section className="section" style={{ paddingTop: 40 }}>
        <div className="section-inner">
          {faculty.length > 0 && (
            <>
              <div className="section-header">
                <span className="section-label">Faculty</span>
                <h2 className="section-title" style={{ fontSize: '1.8rem' }}>Nodal Officers</h2>
              </div>
              <div className="team-grid" style={{ marginBottom: 64 }}>
                {faculty.map((m, i) => (
                  <ScrollReveal key={m.id} delay={i * 60}>
                    <TeamCard member={m} />
                  </ScrollReveal>
                ))}
              </div>
            </>
          )}

          <div className="section-header">
            <span className="section-label">Students</span>
            <h2 className="section-title" style={{ fontSize: '1.8rem' }}>Executive Committee</h2>
          </div>
          <div className="team-grid">
            {execom.map((m, i) => (
              <ScrollReveal key={m.id} delay={i * 50}>
                <TeamCard member={m} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

function TeamCard({ member: m }) {
  return (
    <div className="team-card">
      <div className="team-avatar">{m.initial}</div>
      <div className="team-name">{m.name}</div>
      <div className="team-role">{m.role}</div>
      <div className="team-branch">
        {m.branch}{m.year !== 'Faculty' ? ` • ${m.year}` : ''}
      </div>
    </div>
  )
}
