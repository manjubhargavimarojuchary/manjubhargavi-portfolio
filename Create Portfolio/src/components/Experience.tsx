export default function Experience() {
  return (
    <section id="experience" style={{ padding: '100px 32px', borderTop: '1px solid var(--border)' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 24, marginBottom: 64 }}>
          <span className="font-mono-custom" style={{ color: 'var(--muted-foreground)', fontSize: 12, letterSpacing: 2 }}>04</span>
          <h2 style={{ fontSize: 'clamp(32px, 5vw, 56px)', fontWeight: 900, letterSpacing: -1.5 }}>Experience</h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '200px 1fr', gap: '0 64px' }}>
          {/* Timeline */}
          <div style={{ position: 'relative' }}>
            <div
              className="font-mono-custom"
              style={{ color: 'var(--muted-foreground)', fontSize: 11, letterSpacing: 1, textTransform: 'uppercase', marginBottom: 8 }}
            >
              Duration
            </div>
            <div style={{ color: 'var(--primary)', fontWeight: 700, fontSize: 14, marginBottom: 4 }}>2023 – 2024</div>
            <div
              className="font-mono-custom"
              style={{ color: 'var(--muted-foreground)', fontSize: 11 }}
            >
              Internship
            </div>
          </div>

          <div>
            <div style={{ display: 'flex', gap: 12, alignItems: 'baseline', marginBottom: 8 }}>
              <h3 style={{ fontSize: 28, fontWeight: 800, letterSpacing: -0.5 }}>AI Research Intern</h3>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24 }}>
              <span
                className="font-mono-custom"
                style={{ color: 'var(--primary)', fontSize: 12, letterSpacing: 2, textTransform: 'uppercase', fontWeight: 700 }}
              >
                DRDO
              </span>
              <span style={{ color: 'var(--border)' }}>—</span>
              <span style={{ color: 'var(--muted-foreground)', fontSize: 13 }}>Defence Research and Development Organisation, India</span>
            </div>

            <p style={{ color: 'var(--secondary-foreground)', lineHeight: 1.7, fontSize: 15, maxWidth: 640, marginBottom: 32 }}>
              Worked on cutting-edge generative AI research in a high-security environment.
              Designed and implemented secure, fully offline RAG pipelines for classified document
              retrieval. Built end-to-end evaluation systems to benchmark model accuracy and
              latency under real operational conditions.
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 1, background: 'var(--border)', maxWidth: 580 }}>
              {[
                'Generative AI Research',
                'Offline RAG Pipelines',
                'Evaluation Systems',
                'Secure AI Deployment',
                'Vector Database Optimization',
                'Latency Benchmarking',
              ].map(item => (
                <div key={item} style={{ background: 'var(--card)', padding: '12px 16px' }}>
                  <span className="font-mono-custom" style={{ color: 'var(--foreground)', fontSize: 12, letterSpacing: 0.5 }}>
                    › {item}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          #experience .exp-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  )
}
