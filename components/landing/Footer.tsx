export default function Footer() {
  return (
    <footer style={{
      background: '#0B0F1A',
      borderTop: '1px solid rgba(59,130,246,0.1)',
      padding: '48px 20px',
    }}>
      <div style={{ maxWidth: 1100, margin: '0 auto', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16, textAlign: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{ fontSize: '1.4rem' }}>🚀</span>
          <span style={{ fontSize: '1.1rem', fontWeight: 800, color: '#fff' }}>DevSpace</span>
          <span style={{ color: '#94A3B8', fontSize: '0.9rem' }}>by Matias Quinteros</span>
        </div>
        <p style={{ color: '#94A3B8', fontSize: '0.85rem', maxWidth: 400 }}>
          Desarrollo de aplicaciones web, sistemas a medida y tiendas online. Argentina.
        </p>
        <p style={{ color: '#94A3B8', fontSize: '0.8rem' }}>
          © {new Date().getFullYear()} DevSpace — Todos los derechos reservados
        </p>
      </div>
    </footer>
  );
}
