const skillGroups = [
  {
    category: 'AI / ML',
    skills: ['Large Language Models', 'RAG Pipelines', 'Prompt Engineering', 'Vector Databases', 'Machine Learning', 'Data Pipelines'],
  },
  {
    category: 'Programming',
    skills: ['Python', 'SQL', 'C (Basic)'],
  },
  {
    category: 'Data & Analytics',
    skills: ['Tableau', 'Power BI', 'Excel (Advanced)', 'KPI Analysis', 'A/B Testing'],
  },
  {
    category: 'Cloud & Tools',
    skills: ['Google Cloud (GCP)', 'BigQuery', 'Vertex AI', 'GitHub', 'Compliance'],
  },
  {
    category: 'Concepts',
    skills: ['Data Structures', 'Evaluation Systems', 'Scalable AI Architecture'],
  },
]

export default function Skills() {
  return (
    <section id="skills" style={{ padding: '100px 32px', borderTop: '1px solid var(--border)' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 24, marginBottom: 64 }}>
          <span className="font-mono-custom" style={{ color: 'var(--muted-foreground)', fontSize: 12, letterSpacing: 2 }}>02</span>
          <h2 style={{ fontSize: 'clamp(32px, 5vw, 56px)', fontWeight: 900, letterSpacing: -1.5 }}>Technical Skills</h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 1, background: 'var(--border)' }}>
          {skillGroups.map(group => (
            <div
              key={group.category}
              style={{ background: 'var(--background)', padding: '32px 28px' }}
            >
              <div className="font-mono-custom" style={{ color: 'var(--primary)', fontSize: 11, letterSpacing: 2, textTransform: 'uppercase', marginBottom: 20 }}>
                {group.category}
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {group.skills.map(skill => (
                  <span
                    key={skill}
                    style={{
                      border: '1px solid var(--border)',
                      color: 'var(--foreground)',
                      padding: '5px 12px',
                      fontSize: 13,
                      fontWeight: 400,
                      transition: 'border-color 0.2s, color 0.2s',
                      cursor: 'default',
                    }}
                    onMouseEnter={e => {
                      const el = e.currentTarget as HTMLElement
                      el.style.borderColor = 'var(--primary)'
                      el.style.color = 'var(--primary)'
                    }}
                    onMouseLeave={e => {
                      const el = e.currentTarget as HTMLElement
                      el.style.borderColor = 'var(--border)'
                      el.style.color = 'var(--foreground)'
                    }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
