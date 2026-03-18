'use client';

import { useState } from 'react';
import { useWizard } from './WizardContext';

export default function Step4Description() {
  const { state, setDescripcion, next, prev } = useWizard();
  const [texto, setTexto] = useState(state.descripcion);
  const MAX = 1000;

  const handleNext = () => {
    setDescripcion(texto.trim());
    next();
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div className="ds-card" style={{ padding: '36px 32px' }}>
        <div style={{ marginBottom: 24 }}>
          <h2 style={{ color: '#fff', fontSize: '1.4rem', fontWeight: 800, marginBottom: 8 }}>
            Contanos qué necesitás
          </h2>
          <p style={{ color: '#94A3B8', fontSize: '0.95rem', lineHeight: 1.6 }}>
            Opcional pero muy útil — nos ayuda a entender mejor tu proyecto y la IA analizará tu descripción para darte una estimación más precisa.
          </p>
        </div>

        <div style={{ position: 'relative' }}>
          <textarea
            className="ds-input"
            placeholder="Ej: Necesito un sistema para gestionar turnos de mi peluquería. Quiero que los clientes puedan reservar online, recibir recordatorio por WhatsApp y que yo pueda ver el calendario completo..."
            value={texto}
            onChange={(e) => setTexto(e.target.value.slice(0, MAX))}
            rows={7}
            style={{ resize: 'vertical', lineHeight: 1.6 }}
          />
          <div style={{
            textAlign: 'right', color: texto.length > MAX * 0.8 ? '#F59E0B' : '#94A3B8',
            fontSize: '0.78rem', marginTop: 6,
          }}>
            {texto.length} / {MAX}
          </div>
        </div>

        {/* Info IA */}
        <div style={{
          display: 'flex', gap: 12, alignItems: 'flex-start',
          background: 'rgba(99,102,241,0.08)', border: '1px solid rgba(99,102,241,0.2)',
          borderRadius: 10, padding: '14px 16px', marginTop: 16,
        }}>
          <span style={{ fontSize: '1.2rem', flexShrink: 0 }}>🤖</span>
          <div>
            <p style={{ color: '#C7D2FE', fontSize: '0.85rem', fontWeight: 600, margin: '0 0 2px' }}>Análisis inteligente</p>
            <p style={{ color: '#94A3B8', fontSize: '0.82rem', margin: 0 }}>
              Si completás este campo, nuestra IA analizará tu requerimiento y te mostrará un resumen, funcionalidades detectadas y una estimación de precio por horas.
            </p>
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', gap: 12 }}>
        <button className="btn-secondary" style={{ flex: 1 }} onClick={prev}>← Volver</button>
        <button className="btn-primary" style={{ flex: 2, justifyContent: 'center' }} onClick={handleNext}>
          {texto.trim() ? '🤖 Analizar con IA →' : 'Omitir y ver resultado →'}
        </button>
      </div>
    </div>
  );
}
