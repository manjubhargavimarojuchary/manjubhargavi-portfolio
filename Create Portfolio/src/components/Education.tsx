export default function Education() {
  return (
    <section id="education" style={{ padding: '100px 32px', borderTop: '1px solid var(--border)' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 24, marginBottom: 64 }}>
          <span className="font-mono-custom" style={{ color: 'var(--muted-foreground)', fontSize: 12, letterSpacing: 2 }}>05</span>
          <h2 style={{ fontSize: 'clamp(32px, 5vw, 56px)', fontWeight: 900, letterSpacing: -1.5 }}>Education</h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 1, background: 'var(--border)' }}>
          {/* Main education */}
          <div style={{ background: 'var(--card)', padding: '48px 40px', gridColumn: 'span 1' }}>
            <div className="font-mono-custom" style={{ color: 'var(--primary)', fontSize: 11, letterSpacing: 2, textTransform: 'uppercase', marginBottom: 12 }}>
              Current
            </div>
            <h3 style={{ fontSize: 24, fontWeight: 800, letterSpacing: -0.5, marginBottom: 8 }}>B.Tech Data Science</h3>
            <div style={{ color: 'var(--secondary-foreground)', fontSize: 15, marginBottom: 24 }}>KLH University, Hyderabad</div>
            <div style={{ display: 'flex', gap: 40 }}>
              <div>
                <div style={{ fontSize: 40, fontWeight: 900, color: 'var(--primary)', letterSpacing: -1 }}>8.89</div>
                <div className="font-mono-custom" style={{ fontSize: 10, color: 'var(--muted-foreground)', letterSpacing: 1, textTransform: 'uppercase', marginTop: 4 }}>CGPA</div>
              </div>
              <div>
                <div style={{ fontSize: 40, fontWeight: 900, color: 'var(--foreground)', letterSpacing: -1 }}>9.7</div>
                <div className="font-mono-custom" style={{ fontSize: 10, color: 'var(--muted-foreground)', letterSpacing: 1, textTransform: 'uppercase', marginTop: 4 }}>SGPA (Latest)</div>
              </div>
            </div>
          </div>

          {/* Achievement */}
          <div style={{ background: 'var(--background)', padding: '48px 40px' }}>
            <div className="font-mono-custom" style={{ color: 'var(--primary)', fontSize: 11, letterSpacing: 2, textTransform: 'uppercase', marginBottom: 12 }}>
              Achievement
            </div>
            <div style={{
              fontSize: 'clamp(18px, 2.5vw, 24px)',
              fontWeight: 900,
              letterSpacing: -0.5,
              marginBottom: 16,
              lineHeight: 1.2,
            }}>
              Winner
              <br />
              EPICS Ideathon 2024
            </div>
            <p style={{ color: 'var(--secondary-foreground)', fontSize: 14, lineHeight: 1.6 }}>
              Recognized for outstanding innovation in engineering projects in community service at the national-level EPICS (Engineering Projects in Community Service) competition.
            </p>
          </div>
        </div>

        {/* Key strengths */}
        <div style={{ marginTop: 1, background: 'var(--card)', padding: '32px 40px' }}>
          <div className="font-mono-custom" style={{ color: 'var(--muted-foreground)', fontSize: 11, letterSpacing: 2, textTransform: 'uppercase', marginBottom: 20 }}>
            Key Strengths
          </div>
          <div style={{ display: 'flex', gap: 40, flexWrap: 'wrap' }}>
            {['Rapid Prototyping & Problem Solving', 'Strong Communication & Teamwork', 'Attention to Detail'].map(s => (
              <div key={s} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <span style={{ color: 'var(--primary)', fontSize: 20, lineHeight: 1 }}>—</span>
                <span style={{ fontSize: 15, color: 'var(--foreground)', fontWeight: 500 }}>{s}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          #education .edu-grid > div {
            grid-column: span 2 !important;
          }
        }
      `}</style>
    </section>
  )
}
