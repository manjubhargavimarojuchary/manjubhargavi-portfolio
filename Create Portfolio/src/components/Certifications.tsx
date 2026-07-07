const certs = [
  {
    title: 'Advanced Automation Certification',
    issuer: 'Professional',
    badge: 'AUTO',
  },
  {
    title: 'MongoDB Associate Developer',
    issuer: 'MongoDB',
    badge: 'MDB',
  },
  {
    title: 'Salesforce Certified Agentforce Specialist',
    issuer: 'Salesforce',
    badge: 'SF',
  },
]

export default function Certifications() {
  return (
    <section id="certifications" style={{ padding: '100px 32px', borderTop: '1px solid var(--border)' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 24, marginBottom: 64 }}>
          <span className="font-mono-custom" style={{ color: 'var(--muted-foreground)', fontSize: 12, letterSpacing: 2 }}>06</span>
          <h2 style={{ fontSize: 'clamp(32px, 5vw, 56px)', fontWeight: 900, letterSpacing: -1.5 }}>Certifications</h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 1, background: 'var(--border)' }}>
          {certs.map(cert => (
            <div
              key={cert.title}
              style={{
                background: 'var(--background)',
                padding: '40px 32px',
                display: 'flex',
                flexDirection: 'column',
                gap: 16,
                transition: 'background 0.2s',
              }}
              onMouseEnter={e => (e.currentTarget.style.background = 'var(--card)')}
              onMouseLeave={e => (e.currentTarget.style.background = 'var(--background)')}
            >
              <div
                className="font-mono-custom"
                style={{
                  width: 48, height: 48,
                  border: '2px solid var(--primary)',
                  color: 'var(--primary)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 12, fontWeight: 700, letterSpacing: 1,
                }}
              >
                {cert.badge}
              </div>
              <div>
                <h3 style={{ fontSize: 18, fontWeight: 700, letterSpacing: -0.3, lineHeight: 1.3, marginBottom: 6 }}>{cert.title}</h3>
                <span className="font-mono-custom" style={{ color: 'var(--muted-foreground)', fontSize: 11, letterSpacing: 1, textTransform: 'uppercase' }}>
                  {cert.issuer}
                </span>
              </div>
              <div style={{ marginTop: 'auto', paddingTop: 8 }}>
                <span
                  style={{
                    background: 'rgba(0,255,136,0.1)',
                    color: 'var(--primary)',
                    padding: '4px 10px',
                    fontSize: 11,
                    fontFamily: "'JetBrains Mono', monospace",
                    letterSpacing: 1,
                  }}
                >
                  CERTIFIED ✓
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
