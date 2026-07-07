const projects = [
  {
    index: '01',
    title: 'Secure Offline RAG System',
    client: 'DRDO',
    tags: ['RAG', 'Vector DB', 'Python', 'GCP'],
    description:
      'Built a fully offline Retrieval-Augmented Generation system for DRDO\'s sensitive document workflows. Improved retrieval accuracy by 22% and reduced end-to-end query latency by 30% through optimized chunking strategies and embedding models.',
    metrics: [
      { value: '+22%', label: 'Retrieval Accuracy' },
      { value: '-30%', label: 'Latency' },
    ],
    highlight: true,
  },
  {
    index: '02',
    title: 'Customer Churn Prediction',
    client: 'ML Project',
    tags: ['Machine Learning', 'SQL', 'Tableau', 'Python'],
    description:
      'End-to-end ML pipeline predicting customer churn with 88% model accuracy. Built SQL data pipelines for feature engineering and interactive Tableau dashboards for business stakeholders to monitor churn risk in real-time.',
    metrics: [
      { value: '88%', label: 'Model Accuracy' },
    ],
    highlight: false,
  },
  {
    index: '03',
    title: 'AI Multi-Agent Q&A System',
    client: 'Research Project',
    tags: ['LLMs', 'Prompt Engineering', 'Multi-Agent', 'Python'],
    description:
      'Designed a multi-agent question-answering architecture that improved response relevance by 25% and reduced hallucination rate by 20% through agent specialization, cross-validation, and structured prompt chaining.',
    metrics: [
      { value: '+25%', label: 'Response Relevance' },
      { value: '-20%', label: 'Hallucination Rate' },
    ],
    highlight: false,
  },
]

export default function Projects() {
  return (
    <section id="projects" style={{ padding: '100px 32px', borderTop: '1px solid var(--border)' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 24, marginBottom: 64 }}>
          <span className="font-mono-custom" style={{ color: 'var(--muted-foreground)', fontSize: 12, letterSpacing: 2 }}>03</span>
          <h2 style={{ fontSize: 'clamp(32px, 5vw, 56px)', fontWeight: 900, letterSpacing: -1.5 }}>Projects</h2>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 1, background: 'var(--border)' }}>
          {projects.map(p => (
            <div
              key={p.index}
              style={{
                background: p.highlight ? 'var(--card)' : 'var(--background)',
                padding: '48px 40px',
                display: 'grid',
                gridTemplateColumns: '1fr auto',
                gap: 40,
                transition: 'background 0.2s',
              }}
              onMouseEnter={e => (e.currentTarget.style.background = 'var(--card)')}
              onMouseLeave={e => (e.currentTarget.style.background = p.highlight ? 'var(--card)' : 'var(--background)')}
            >
              <div>
                <div style={{ display: 'flex', gap: 16, alignItems: 'center', marginBottom: 16 }}>
                  <span className="font-mono-custom" style={{ color: 'var(--muted-foreground)', fontSize: 12 }}>{p.index}</span>
                  <span className="font-mono-custom" style={{ color: 'var(--primary)', fontSize: 11, letterSpacing: 2, textTransform: 'uppercase' }}>{p.client}</span>
                </div>
                <h3 style={{ fontSize: 'clamp(22px, 3vw, 32px)', fontWeight: 800, letterSpacing: -0.5, marginBottom: 16 }}>{p.title}</h3>
                <p style={{ color: 'var(--secondary-foreground)', lineHeight: 1.65, fontSize: 15, maxWidth: 640, marginBottom: 20 }}>{p.description}</p>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  {p.tags.map(t => (
                    <span
                      key={t}
                      className="font-mono-custom"
                      style={{ background: 'rgba(0,255,136,0.08)', color: 'var(--primary)', padding: '3px 10px', fontSize: 11, letterSpacing: 1 }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 24, alignItems: 'flex-end', justifyContent: 'center', minWidth: 120 }}>
                {p.metrics.map(m => (
                  <div key={m.label} style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: 36, fontWeight: 900, color: 'var(--primary)', letterSpacing: -1 }}>{m.value}</div>
                    <div className="font-mono-custom" style={{ fontSize: 10, color: 'var(--muted-foreground)', letterSpacing: 1, textTransform: 'uppercase' }}>{m.label}</div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
