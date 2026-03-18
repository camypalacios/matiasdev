'use client';

import Link from 'next/link';

const services = [
  {
    icon: '🌐',
    title: 'Web Informativa',
    subtitle: 'Landing Page',
    description: 'Ideal para presencia online rápida y profesional.',
    features: ['Página moderna y atractiva', 'Adaptada a celular (mobile-first)', 'Formulario de contacto', 'Entrega en 72 horas'],
    precio: '$135.000',
    tiempo: '72 horas',
    color: '#3B82F6',
    glowColor: 'rgba(59,130,246,0.2)',
    badge: 'Más rápido',
  },
  {
    icon: '⚙️',
    title: 'Sistema / App Web',
    subtitle: 'Aplicación a medida',
    description: 'Ideal para digitalizar procesos o crear herramientas a medida.',
    features: ['Sistemas personalizados', 'Automatización de procesos', 'Gestión de usuarios', 'Escalable a futuro'],
    precio: 'Desde $280.000',
    tiempo: '7 días',
    color: '#6366F1',
    glowColor: 'rgba(99,102,241,0.2)',
    badge: 'Más popular',
    highlight: true,
  },
  {
    icon: '🛒',
    title: 'Tienda Online',
    subtitle: 'E-commerce',
    description: 'Ideal para vender productos en internet de forma profesional.',
    features: ['Catálogo de productos', 'Carrito de compras', 'Pagos con MercadoPago', 'Panel de administración'],
    precio: 'Desde $350.000',
    tiempo: '7 días',
    color: '#22D3EE',
    glowColor: 'rgba(34,211,238,0.2)',
    badge: 'Venta online',
  },
];

export default function Services() {
  return (
    <section
      id="servicios"
      style={{
        padding: '100px 20px',
        background: '#121826',
        position: 'relative',
      }}
    >
      {/* Decoración */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: 1,
        background: 'linear-gradient(90deg, transparent, rgba(59,130,246,0.4), transparent)',
      }} />

      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: 64 }}>
          <p style={{ color: '#22D3EE', fontSize: '0.85rem', letterSpacing: '3px', textTransform: 'uppercase', fontWeight: 600, marginBottom: 12 }}>
            Servicios
          </p>
          <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', fontWeight: 800, color: '#fff', marginBottom: 16 }}>
            ¿Qué necesitás construir?
          </h2>
          <p style={{ color: '#94A3B8', maxWidth: 480, margin: '0 auto', fontSize: '1rem', lineHeight: 1.6 }}>
            Cada proyecto es único. Elegí el servicio que mejor se adapta a tu negocio y calculá el precio al instante.
          </p>
        </div>

        {/* Cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: 24,
        }}>
          {services.map((s) => (
            <div
              key={s.title}
              className="ds-card"
              style={{
                padding: 32,
                display: 'flex',
                flexDirection: 'column',
                gap: 20,
                position: 'relative',
                ...(s.highlight ? {
                  borderColor: 'rgba(99,102,241,0.5)',
                  boxShadow: `0 0 40px ${s.glowColor}`,
                } : {}),
              }}
            >
              {/* Badge */}
              <div style={{
                position: 'absolute', top: -13, left: 24,
                background: s.color, color: '#fff',
                fontSize: '0.72rem', fontWeight: 700, letterSpacing: '1px',
                padding: '4px 14px', borderRadius: 999,
              }}>
                {s.badge}
              </div>

              {/* Icono y título */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                <div style={{
                  width: 52, height: 52, borderRadius: 14,
                  background: `linear-gradient(135deg, ${s.glowColor}, transparent)`,
                  border: `1px solid ${s.color}33`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '1.6rem',
                }}>
                  {s.icon}
                </div>
                <div>
                  <h3 style={{ color: '#fff', fontWeight: 800, fontSize: '1.15rem', margin: 0 }}>{s.title}</h3>
                  <p style={{ color: s.color, fontSize: '0.8rem', margin: 0 }}>{s.subtitle}</p>
                </div>
              </div>

              {/* Descripción */}
              <p style={{ color: '#C7D2FE', lineHeight: 1.6, fontSize: '0.95rem', margin: 0 }}>{s.description}</p>

              {/* Features */}
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 8 }}>
                {s.features.map((f) => (
                  <li key={f} style={{ display: 'flex', alignItems: 'center', gap: 10, color: '#C7D2FE', fontSize: '0.9rem' }}>
                    <span style={{ color: '#10B981', flexShrink: 0 }}>✔</span>
                    {f}
                  </li>
                ))}
              </ul>

              {/* Precio y tiempo */}
              <div style={{
                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                paddingTop: 16, borderTop: '1px solid rgba(59,130,246,0.1)',
              }}>
                <div>
                  <div style={{ color: '#22D3EE', fontSize: '1.3rem', fontWeight: 800 }}>{s.precio}</div>
                  <div style={{ color: '#94A3B8', fontSize: '0.8rem' }}>⏱ {s.tiempo}</div>
                </div>
              </div>

              {/* Botón */}
              <Link href="/presupuesto" style={{ textDecoration: 'none' }}>
                <button
                  className="btn-primary"
                  style={{ width: '100%', justifyContent: 'center', fontSize: '0.95rem' }}
                >
                  💸 Calcular precio
                </button>
              </Link>
            </div>
          ))}
        </div>

        {/* CTA final */}
        <div style={{ textAlign: 'center', marginTop: 64 }}>
          <p style={{ color: '#94A3B8', marginBottom: 20 }}>¿No sabés qué necesitás? Te ayudamos a definirlo.</p>
          <Link href="/presupuesto">
            <button className="btn-primary" style={{ fontSize: '1.05rem', padding: '16px 36px' }}>
              🚀 Empezar ahora — es gratis
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
}
