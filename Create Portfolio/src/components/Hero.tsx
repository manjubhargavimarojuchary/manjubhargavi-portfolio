import { useEffect, useRef } from 'react'

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animId: number
    const resize = () => {
      canvas.width = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
    }
    resize()
    window.addEventListener('resize', resize)

    const dots: { x: number; y: number; vx: number; vy: number; opacity: number }[] = []
    for (let i = 0; i < 60; i++) {
      dots.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        opacity: Math.random() * 0.5 + 0.1,
      })
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      dots.forEach(d => {
        d.x += d.vx
        d.y += d.vy
        if (d.x < 0 || d.x > canvas.width) d.vx *= -1
        if (d.y < 0 || d.y > canvas.height) d.vy *= -1
        ctx.beginPath()
        ctx.arc(d.x, d.y, 1.5, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(0,255,136,${d.opacity})`
        ctx.fill()
      })

      dots.forEach((a, i) => {
        dots.slice(i + 1).forEach(b => {
          const dist = Math.hypot(a.x - b.x, a.y - b.y)
          if (dist < 120) {
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)
            ctx.strokeStyle = `rgba(0,255,136,${0.08 * (1 - dist / 120)})`
            ctx.lineWidth = 0.5
            ctx.stroke()
          }
        })
      })

      animId = requestAnimationFrame(draw)
    }
    draw()

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <section style={{ position: 'relative', minHeight: '100vh', display: 'flex', alignItems: 'center', overflow: 'hidden' }}>
      <canvas
        ref={canvasRef}
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.4 }}
      />

      {/* Grid lines */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: 'linear-gradient(rgba(0,255,136,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(0,255,136,0.03) 1px, transparent 1px)',
        backgroundSize: '80px 80px',
      }} />

      <div style={{ position: 'relative', zIndex: 1, maxWidth: 1200, margin: '0 auto', padding: '120px 32px 80px', width: '100%' }}>
        <div className="font-mono-custom" style={{ color: 'var(--primary)', fontSize: 12, letterSpacing: 3, textTransform: 'uppercase', marginBottom: 24 }}>
          &gt; Portfolio_2024 — Data Science / AI Engineer
        </div>

        <h1 style={{
          fontSize: 'clamp(52px, 9vw, 120px)',
          fontWeight: 900,
          lineHeight: 0.9,
          letterSpacing: -3,
          marginBottom: 32,
          color: 'var(--foreground)',
        }}>
          M. MANJU
          <br />
          <span style={{ color: 'var(--primary)', WebkitTextStroke: '0px' }}>BHARGAVI</span>
        </h1>

        <p style={{
          fontSize: 18,
          color: 'var(--secondary-foreground)',
          maxWidth: 540,
          lineHeight: 1.6,
          marginBottom: 48,
          fontWeight: 300,
        }}>
          Final-year B.Tech Data Science student — building scalable AI systems,
          RAG pipelines, and generative AI solutions that move real metrics.
        </p>

        <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', marginBottom: 64 }}>
          <a
            href="#projects"
            style={{
              background: 'var(--primary)',
              color: 'var(--primary-foreground)',
              padding: '14px 36px',
              fontSize: 13,
              fontWeight: 700,
              letterSpacing: 2,
              textDecoration: 'none',
              textTransform: 'uppercase',
              fontFamily: "'JetBrains Mono', monospace",
              display: 'inline-block',
              transition: 'opacity 0.2s',
            }}
            onMouseEnter={e => (e.currentTarget.style.opacity = '0.85')}
            onMouseLeave={e => (e.currentTarget.style.opacity = '1')}
          >
            View Work
          </a>
          <a
            href="https://www.linkedin.com/in/manju-bhargavi-8a778328a/"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              border: '1px solid var(--border)',
              color: 'var(--foreground)',
              padding: '14px 36px',
              fontSize: 13,
              fontWeight: 600,
              letterSpacing: 2,
              textDecoration: 'none',
              textTransform: 'uppercase',
              fontFamily: "'JetBrains Mono', monospace",
              display: 'inline-block',
              transition: 'border-color 0.2s, color 0.2s',
            }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--primary)'; e.currentTarget.style.color = 'var(--primary)' }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--foreground)' }}
          >
            LinkedIn
          </a>
        </div>

        <div style={{ display: 'flex', gap: 48, flexWrap: 'wrap' }}>
          {[
            { value: '22%', label: 'Retrieval Accuracy Boost' },
            { value: '30%', label: 'Latency Reduction' },
            { value: '88%', label: 'ML Model Accuracy' },
            { value: '8.89', label: 'CGPA' },
          ].map(stat => (
            <div key={stat.label}>
              <div style={{ fontSize: 'clamp(28px, 4vw, 40px)', fontWeight: 900, color: 'var(--primary)', letterSpacing: -1 }}>
                {stat.value}
              </div>
              <div className="font-mono-custom" style={{ fontSize: 11, color: 'var(--muted-foreground)', letterSpacing: 1, textTransform: 'uppercase', marginTop: 4 }}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Contact strip */}
      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0,
        borderTop: '1px solid var(--border)',
        padding: '12px 32px',
        display: 'flex', gap: 32, flexWrap: 'wrap', alignItems: 'center',
        background: 'rgba(8,8,8,0.6)',
      }}>
        {[
          { label: 'Email', value: 'manjubhargavimaroju@gmail.com', href: 'mailto:manjubhargavimaroju@gmail.com' },
          { label: 'Phone', value: '+91 79811 24488', href: 'tel:+917981124488' },
          { label: 'Location', value: 'Hyderabad, India', href: null },
        ].map(c => (
          <div key={c.label} className="font-mono-custom" style={{ display: 'flex', gap: 8, alignItems: 'center', fontSize: 11 }}>
            <span style={{ color: 'var(--muted-foreground)', textTransform: 'uppercase', letterSpacing: 1 }}>{c.label}:</span>
            {c.href ? (
              <a href={c.href} style={{ color: 'var(--foreground)', textDecoration: 'none' }}
                onMouseEnter={e => (e.currentTarget.style.color = 'var(--primary)')}
                onMouseLeave={e => (e.currentTarget.style.color = 'var(--foreground)')}
              >{c.value}</a>
            ) : (
              <span style={{ color: 'var(--foreground)' }}>{c.value}</span>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}
