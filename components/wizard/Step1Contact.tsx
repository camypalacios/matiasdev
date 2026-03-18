'use client';

import { useState } from 'react';
import { useWizard } from './WizardContext';

export default function Step1Contact() {
  const { setContactInfo, setLeadId, next } = useWizard();
  const [nombre, setNombre] = useState('');
  const [contacto, setContacto] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleNext = async () => {
    setError('');
    if (!nombre.trim() || !contacto.trim()) {
      setError('Por favor completá tu nombre y contacto.');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('/api/leads/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nombre: nombre.trim(), contacto: contacto.trim() }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? 'Error desconocido');

      setContactInfo(nombre.trim(), contacto.trim());
      setLeadId(data.lead_id);

      // Persistir en sessionStorage por si se recarga la página
      sessionStorage.setItem('ds_lead_id', String(data.lead_id));

      next();
    } catch (err) {
      setError('No se pudo guardar tu información. Intentá de nuevo.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="ds-card" style={{ padding: '40px 36px' }}>
      <div style={{ marginBottom: 32 }}>
        <h2 style={{ color: '#fff', fontSize: '1.5rem', fontWeight: 800, marginBottom: 8 }}>
          ¿Cómo te contactamos?
        </h2>
        <p style={{ color: '#94A3B8', fontSize: '0.95rem' }}>
          Guardamos tus datos desde el primer paso para no perder tu consulta.
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        <div>
          <label style={{ display: 'block', color: '#C7D2FE', fontSize: '0.9rem', fontWeight: 600, marginBottom: 8 }}>
            Tu nombre *
          </label>
          <input
            className="ds-input"
            type="text"
            placeholder="Ej: Juan García"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleNext()}
            autoFocus
          />
        </div>

        <div>
          <label style={{ display: 'block', color: '#C7D2FE', fontSize: '0.9rem', fontWeight: 600, marginBottom: 8 }}>
            Teléfono o Email *
          </label>
          <input
            className="ds-input"
            type="text"
            placeholder="Ej: +54 9 11 1234-5678 o email@ejemplo.com"
            value={contacto}
            onChange={(e) => setContacto(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleNext()}
          />
        </div>

        {error && (
          <div style={{
            background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)',
            borderRadius: 10, padding: '12px 16px',
            color: '#FCA5A5', fontSize: '0.9rem',
          }}>
            ⚠️ {error}
          </div>
        )}

        <button
          className="btn-primary"
          style={{ width: '100%', justifyContent: 'center', fontSize: '1rem', marginTop: 8 }}
          onClick={handleNext}
          disabled={loading}
        >
          {loading ? (
            <>
              <span style={{ display: 'inline-block', width: 16, height: 16, border: '2px solid rgba(0,0,0,0.3)', borderTopColor: '#0B0F1A', borderRadius: '50%', animation: 'spin 0.6s linear infinite' }} />
              Guardando...
            </>
          ) : (
            <>Siguiente → Elegir proyecto</>
          )}
        </button>
      </div>

      {/* Nota de privacidad */}
      <p style={{ color: '#94A3B8', fontSize: '0.78rem', textAlign: 'center', marginTop: 16 }}>
        🔒 Solo Matias verá tus datos. Sin spam, sin terceros.
      </p>

      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}
