'use client';

import { useState } from 'react';
import { useWizard } from './WizardContext';
import { ProjectType } from '@/lib/pricing';

const options: { type: ProjectType; icon: string; title: string; sub: string; color: string; desc: string }[] = [
  { type: 'landing',   icon: '🌐', title: 'Web Informativa',        sub: 'Landing Page',         color: '#3B82F6', desc: 'Presencia online, portfolio o página de negocio.' },
  { type: 'sistema',   icon: '⚙️', title: 'Sistema / App Web',      sub: 'Aplicación a medida',  color: '#6366F1', desc: 'Panel, gestión, herramienta, sistema interno o público.' },
  { type: 'ecommerce', icon: '🛒', title: 'Tienda Online',           sub: 'E-commerce',           color: '#22D3EE', desc: 'Vendé tus productos con catálogo y pagos online.' },
];

export default function Step2ProjectType() {
  const { state, setTipoProyecto, next, prev } = useWizard();
  const [selected, setSelected] = useState<ProjectType | null>(state.tipoProyecto);
  const [loading, setLoading] = useState(false);

  const handleNext = async () => {
    if (!selected) return;
    setLoading(true);
    setTipoProyecto(selected);

    // Actualizar lead en DB
    if (state.leadId) {
      try {
        await fetch('/api/leads/update', {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ lead_id: state.leadId, tipo_proyecto: selected, estado: 'tipo_seleccionado' }),
        });
      } catch (e) { console.error(e); }
    }

    setLoading(false);
    next();
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div className="ds-card" style={{ padding: '32px 32px 24px' }}>
        <h2 style={{ color: '#fff', fontSize: '1.5rem', fontWeight: 800, marginBottom: 8 }}>¿Qué necesitás?</h2>
        <p style={{ color: '#94A3B8', fontSize: '0.95rem', marginBottom: 24 }}>Seleccioná el tipo de proyecto que mejor describe lo que buscás.</p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {options.map((o) => {
            const active = selected === o.type;
            return (
              <button
                key={o.type}
                onClick={() => setSelected(o.type)}
                style={{
                  display: 'flex', alignItems: 'center', gap: 16,
                  background: active ? `rgba(${o.color === '#3B82F6' ? '59,130,246' : o.color === '#6366F1' ? '99,102,241' : '34,211,238'},0.12)` : 'rgba(255,255,255,0.02)',
                  border: `2px solid ${active ? o.color : 'rgba(59,130,246,0.15)'}`,
                  borderRadius: 12, padding: '18px 20px',
                  cursor: 'pointer', textAlign: 'left', width: '100%',
                  transition: 'all 0.2s',
                }}
              >
                <div style={{
                  width: 48, height: 48, borderRadius: 12, flexShrink: 0,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  background: `${o.color}22`, fontSize: '1.5rem',
                }}>
                  {o.icon}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
                    <span style={{ color: '#fff', fontWeight: 700, fontSize: '1rem' }}>{o.title}</span>
                    <span style={{ color: o.color, fontSize: '0.78rem' }}>— {o.sub}</span>
                  </div>
                  <div style={{ color: '#94A3B8', fontSize: '0.85rem', marginTop: 2 }}>{o.desc}</div>
                </div>
                {active && (
                  <div style={{
                    width: 24, height: 24, borderRadius: '50%', flexShrink: 0,
                    background: o.color, display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: '#fff', fontSize: '0.75rem', fontWeight: 800,
                  }}>✓</div>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Navegación */}
      <div style={{ display: 'flex', gap: 12 }}>
        <button className="btn-secondary" style={{ flex: 1 }} onClick={prev}>← Volver</button>
        <button
          className="btn-primary"
          style={{ flex: 2, justifyContent: 'center' }}
          onClick={handleNext}
          disabled={!selected || loading}
        >
          {loading ? 'Guardando...' : 'Siguiente → Configurar precio'}
        </button>
      </div>
    </div>
  );
}
