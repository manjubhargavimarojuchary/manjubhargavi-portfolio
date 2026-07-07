import { useState, useEffect } from 'react'

const links = ['Skills', 'Projects', 'Experience', 'Education', 'Certifications']

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <nav
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        borderBottom: scrolled ? '1px solid #222' : '1px solid transparent',
        background: scrolled ? 'rgba(8,8,8,0.95)' : 'transparent',
        backdropFilter: scrolled ? 'blur(10px)' : 'none',
        transition: 'all 0.3s',
        padding: '0 32px',
      }}
    >
      <div style={{ maxWidth: 1200, margin: '0 auto', height: 64, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <a
          href="#"
          className="font-mono-custom"
          style={{ color: 'var(--primary)', fontWeight: 700, fontSize: 14, letterSpacing: 2, textDecoration: 'none' }}
        >
          MMB/
        </a>

        <div style={{ display: 'flex', gap: 32 }} className="hidden-mobile">
          {links.map(l => (
            <a
              key={l}
              href={`#${l.toLowerCase()}`}
              className="font-mono-custom"
              style={{
                color: 'var(--secondary-foreground)',
                fontSize: 12,
                letterSpacing: 1,
                textDecoration: 'none',
                textTransform: 'uppercase',
                transition: 'color 0.2s',
              }}
              onMouseEnter={e => (e.currentTarget.style.color = 'var(--primary)')}
              onMouseLeave={e => (e.currentTarget.style.color = 'var(--secondary-foreground)')}
            >
              {l}
            </a>
          ))}
        </div>

        <a
          href="mailto:manjubhargavimaroju@gmail.com"
          style={{
            background: 'var(--primary)',
            color: 'var(--primary-foreground)',
            padding: '8px 20px',
            fontSize: 12,
            fontWeight: 700,
            letterSpacing: 1,
            textDecoration: 'none',
            textTransform: 'uppercase',
            fontFamily: "'JetBrains Mono', monospace",
            transition: 'opacity 0.2s',
          }}
          onMouseEnter={e => (e.currentTarget.style.opacity = '0.8')}
          onMouseLeave={e => (e.currentTarget.style.opacity = '1')}
        >
          Hire Me
        </a>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .hidden-mobile { display: none !important; }
        }
      `}</style>
    </nav>
  )
}
