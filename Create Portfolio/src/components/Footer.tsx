export default function Footer() {
  return (
    <footer style={{ borderTop: '1px solid var(--border)', padding: '48px 32px' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 24 }}>
        <div>
          <div className="font-mono-custom" style={{ color: 'var(--primary)', fontWeight: 700, fontSize: 16, letterSpacing: 3, marginBottom: 8 }}>
            M. MANJU BHARGAVI
          </div>
          <div style={{ color: 'var(--muted-foreground)', fontSize: 13 }}>
            Data Science · Generative AI · RAG Systems
          </div>
        </div>

        <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap', alignItems: 'center' }}>
          {[
            { label: 'LinkedIn', href: 'https://www.linkedin.com/in/manju-bhargavi-8a778328a/' },
            { label: 'Email', href: 'mailto:manjubhargavimaroju@gmail.com' },
            { label: 'Phone', href: 'tel:+917981124488' },
          ].map(link => (
            <a
              key={link.label}
              href={link.href}
              target={link.href.startsWith('http') ? '_blank' : undefined}
              rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
              className="font-mono-custom"
              style={{
                color: 'var(--muted-foreground)',
                fontSize: 12,
                letterSpacing: 1,
                textDecoration: 'none',
                textTransform: 'uppercase',
                transition: 'color 0.2s',
              }}
              onMouseEnter={e => (e.currentTarget.style.color = 'var(--primary)')}
              onMouseLeave={e => (e.currentTarget.style.color = 'var(--muted-foreground)')}
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="font-mono-custom" style={{ color: 'var(--muted-foreground)', fontSize: 11, letterSpacing: 1 }}>
          © 2024 — Hyderabad, India
        </div>
      </div>
    </footer>
  )
}
