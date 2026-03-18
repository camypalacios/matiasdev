'use client';

import Link from 'next/link';

export default function Hero() {
  return (
    <section
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '80px 20px 60px',
        position: 'relative',
        overflow: 'hidden',
        background: 'radial-gradient(ellipse at 50% 0%, rgba(59,130,246,0.12) 0%, transparent 70%), #0B0F1A',
      }}
    >
      {/* Decoracion de fondo */}
      <div style={{
        position: 'absolute', top: '10%', left: '5%', width: 300, height: 300,
        borderRadius: '50%', background: 'rgba(34,211,238,0.04)',
        filter: 'blur(60px)', pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute', bottom: '15%', right: '5%', width: 400, height: 400,
        borderRadius: '50%', background: 'rgba(99,102,241,0.05)',
        filter: 'blur(80px)', pointerEvents: 'none',
      }} />

      <div style={{ maxWidth: 780, width: '100%', textAlign: 'center', position: 'relative' }}>

        {/* Badge */}
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: 8,
          background: 'rgba(34,211,238,0.1)', border: '1px solid rgba(34,211,238,0.3)',
          borderRadius: 999, padding: '6px 18px', marginBottom: 28,
        }}>
          <span style={{
            width: 7, height: 7, borderRadius: '50%',
            background: '#22D3EE', animation: 'pulse-dot 1.5s ease-in-out infinite',
            display: 'inline-block',
          }} />
          <span style={{ color: '#22D3EE', fontSize: 13, fontWeight: 600 }}>
            Disponible para nuevos proyectos
          </span>
        </div>

        {/* Nombre */}
        <p style={{ color: '#94A3B8', fontSize: '1rem', letterSpacing: '3px', textTransform: 'uppercase', marginBottom: 16, fontWeight: 500 }}>
          DevSpace by Matias Quinteros
        </p>

        {/* Título principal */}
        <h1 style={{ fontSize: 'clamp(2.2rem, 6vw, 4rem)', fontWeight: 900, lineHeight: 1.1, marginBottom: 24, color: '#fff' }}>
          Desarrollo webs y{' '}
          <span className="gradient-text">sistemas a medida</span>
        </h1>

        {/* Subtítulo */}
        <p style={{ color: '#C7D2FE', fontSize: 'clamp(1rem, 2.5vw, 1.2rem)', lineHeight: 1.7, marginBottom: 40, maxWidth: 580, margin: '0 auto 40px' }}>
          Transformo tus ideas en productos digitales reales. Landing pages, apps web, e-commerce — todo con diseño profesional y entrega rápida.
        </p>

        {/* CTAs */}
        <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link href="/presupuesto">
            <button className="btn-primary" style={{ fontSize: '1.05rem', padding: '16px 32px' }}>
              💸 Solicitar presupuesto
            </button>
          </Link>
          <a href="#servicios">
            <button className="btn-secondary" style={{ fontSize: '1.05rem', padding: '16px 32px' }}>
              Ver servicios ↓
            </button>
          </a>
        </div>

        {/* Stats */}
        <div style={{
          display: 'flex', gap: 40, justifyContent: 'center', flexWrap: 'wrap',
          marginTop: 64, paddingTop: 48,
          borderTop: '1px solid rgba(59,130,246,0.15)',
        }}>
          {[
            { n: '72hs', label: 'Entrega de landing' },
            { n: '7 días', label: 'Apps y e-commerce' },
            { n: '100%', label: 'Diseño mobile-first' },
          ].map((s) => (
            <div key={s.label} style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '1.8rem', fontWeight: 800, color: '#22D3EE' }}>{s.n}</div>
              <div style={{ color: '#94A3B8', fontSize: '0.85rem', marginTop: 2 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
