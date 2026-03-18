'use client';

import { useEffect, useState } from 'react';
import { useWizard } from './WizardContext';
import { formatARS } from '@/lib/pricing';

type Estado = 'analizando' | 'listo' | 'enviando' | 'enviado' | 'error';

const tipoLabels: Record<string, string> = {
  landing:   '🌐 Web Informativa (Landing)',
  sistema:   '⚙️ Sistema / App Web',
  ecommerce: '🛒 Tienda Online',
};

const complejidadColor: Record<string, string> = {
  bajo:  '#10B981',
  medio: '#F59E0B',
  alto:  '#EF4444',
};

export default function StepFinal() {
  const { state, setIAResult } = useWizard();
  const [estado, setEstado] = useState<Estado>(state.descripcion ? 'analizando' : 'listo');
  const [errorMsg, setErrorMsg] = useState('');

  // Ejecutar análisis IA si hay descripción
  useEffect(() => {
    if (!state.descripcion) return;

    const run = async () => {
      try {
        const res = await fetch('/api/analyze', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            descripcion: state.descripcion,
            tipo: state.tipoProyecto,
            opciones: state.opciones,
            precio_estimado: state.precioTotal,
          }),
        });

        if (!res.ok) throw new Error('Error en análisis IA');
        const data = await res.json();

        setIAResult(data.resumen ?? '', data.funcionalidades ?? [], data.complejidad ?? '', data.precio_ia ?? state.precioTotal);

        // Actualizar lead con resultado IA
        if (state.leadId) {
          await fetch('/api/leads/update', {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              lead_id: state.leadId,
              descripcion: state.descripcion,
              resumen_ia: data.resumen,
              complejidad: data.complejidad,
              funcionalidades: data.funcionalidades,
              precio_ia: data.precio_ia,
            }),
          });
        }

        setEstado('listo');
      } catch (err) {
        console.error(err);
        setEstado('listo'); // Continuar sin IA
      }
    };

    run();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleContactar = async () => {
    setEstado('enviando');
    try {
      const res = await fetch('/api/send-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          lead_id: state.leadId,
          nombre: state.nombre,
          contacto: state.contacto,
          tipo_proyecto: state.tipoProyecto,
          precio_estimado: state.precioTotal,
          precio_ia: state.precioIA || undefined,
          resumen_ia: state.resumenIA || undefined,
          funcionalidades: state.funcionalidades.length ? state.funcionalidades : undefined,
          descripcion: state.descripcion || undefined,
          opciones: state.opciones,
        }),
      });

      if (!res.ok) throw new Error('Error al enviar email');
      setEstado('enviado');
    } catch {
      setErrorMsg('No se pudo enviar el email. Por favor intentá de nuevo.');
      setEstado('error');
    }
  };

  // ── Loading IA
  if (estado === 'analizando') {
    return (
      <div className="ds-card" style={{ padding: '60px 32px', textAlign: 'center' }}>
        <div style={{
          width: 64, height: 64, borderRadius: '50%', margin: '0 auto 24px',
          border: '3px solid rgba(99,102,241,0.3)', borderTopColor: '#6366F1',
          animation: 'spin 0.8s linear infinite',
        }} />
        <h2 style={{ color: '#fff', fontWeight: 800, fontSize: '1.4rem', marginBottom: 8 }}>Analizando tu proyecto...</h2>
        <p style={{ color: '#94A3B8' }}>La IA está procesando tu descripción y preparando el resumen.</p>
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      </div>
    );
  }

  // ── Enviado ✅
  if (estado === 'enviado') {
    return (
      <div className="ds-card" style={{ padding: '60px 32px', textAlign: 'center' }}>
        <div style={{ fontSize: '4rem', marginBottom: 16 }}>🎉</div>
        <h2 style={{ color: '#10B981', fontWeight: 900, fontSize: '1.8rem', marginBottom: 12 }}>
          ¡Mensaje enviado!
        </h2>
        <p style={{ color: '#C7D2FE', fontSize: '1.05rem', lineHeight: 1.7, maxWidth: 440, margin: '0 auto 24px' }}>
          Gracias por contactarnos. Esto es una estimación — pronto nos comunicaremos con vos para darte una propuesta definitiva.
        </p>
        <div style={{
          background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.3)',
          borderRadius: 12, padding: '16px 20px', display: 'inline-block', marginBottom: 24,
        }}>
          <p style={{ color: '#10B981', fontWeight: 700, margin: 0 }}>
            📩 Te contactaremos por: {state.contacto}
          </p>
        </div>
        <br />
        <a href="/" style={{ textDecoration: 'none' }}>
          <button className="btn-secondary">← Volver al inicio</button>
        </a>
      </div>
    );
  }

  // ── Resultado listo
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      {/* Card resumen */}
      <div className="ds-card" style={{ padding: '32px' }}>
        <h2 style={{ color: '#fff', fontSize: '1.4rem', fontWeight: 800, marginBottom: 4 }}>Tu presupuesto</h2>
        <p style={{ color: '#94A3B8', fontSize: '0.9rem', marginBottom: 24 }}>
          Hola <strong style={{ color: '#C7D2FE' }}>{state.nombre}</strong>, este es tu estimado:
        </p>

        {/* Tipo de proyecto */}
        <div style={{
          background: 'rgba(59,130,246,0.08)', border: '1px solid rgba(59,130,246,0.2)',
          borderRadius: 10, padding: '12px 16px', marginBottom: 16,
        }}>
          <span style={{ color: '#94A3B8', fontSize: '0.78rem' }}>TIPO DE PROYECTO</span>
          <p style={{ color: '#fff', fontWeight: 700, marginTop: 2, fontSize: '1rem' }}>
            {tipoLabels[state.tipoProyecto ?? ''] ?? state.tipoProyecto}
          </p>
        </div>

        {/* Precio principal */}
        <div style={{
          background: 'linear-gradient(135deg, rgba(34,211,238,0.1), rgba(59,130,246,0.08))',
          border: '1px solid rgba(34,211,238,0.3)',
          borderRadius: 14, padding: '24px', marginBottom: 16, textAlign: 'center',
        }}>
          <p style={{ color: '#94A3B8', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '1.5px', marginBottom: 6 }}>
            Precio estimado
          </p>
          <div style={{ fontSize: '2.6rem', fontWeight: 900, color: '#22D3EE' }}>
            {formatARS(state.precioTotal)}
          </div>
          <p style={{ color: '#94A3B8', fontSize: '0.82rem', marginTop: 6 }}>
            * Estimación inicial, puede variar al verificar los detalles
          </p>
        </div>

        {/* Precio IA */}
        {state.precioIA > 0 && (
          <div style={{
            background: 'rgba(99,102,241,0.08)', border: '1px solid rgba(99,102,241,0.25)',
            borderRadius: 12, padding: '16px 20px', marginBottom: 16,
          }}>
            <p style={{ color: '#6366F1', fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: 4 }}>
              🤖 Precio recomendado por IA (a $20/hr)
            </p>
            <p style={{ color: '#fff', fontWeight: 800, fontSize: '1.3rem', margin: 0 }}>
              {formatARS(state.precioIA)}
            </p>
          </div>
        )}

        {/* Resumen IA */}
        {state.resumenIA && (
          <div style={{
            background: 'rgba(99,102,241,0.06)', borderRadius: 12,
            padding: '16px 20px', marginBottom: 16,
          }}>
            <p style={{ color: '#6366F1', fontSize: '0.78rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px', marginBottom: 8 }}>
              Resumen del proyecto
            </p>
            <p style={{ color: '#C7D2FE', fontSize: '0.92rem', lineHeight: 1.6, margin: 0 }}>{state.resumenIA}</p>
          </div>
        )}

        {/* Complejidad */}
        {state.complejidad && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
            <span style={{ color: '#94A3B8', fontSize: '0.85rem' }}>Complejidad:</span>
            <span style={{
              background: `${complejidadColor[state.complejidad] ?? '#94A3B8'}22`,
              color: complejidadColor[state.complejidad] ?? '#94A3B8',
              border: `1px solid ${complejidadColor[state.complejidad] ?? '#94A3B8'}44`,
              padding: '3px 12px', borderRadius: 999, fontSize: '0.83rem', fontWeight: 700, textTransform: 'capitalize',
            }}>
              {state.complejidad}
            </span>
          </div>
        )}

        {/* Funcionalidades */}
        {state.funcionalidades.length > 0 && (
          <div style={{ marginBottom: 8 }}>
            <p style={{ color: '#94A3B8', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: 10 }}>
              Funcionalidades detectadas
            </p>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 6 }}>
              {state.funcionalidades.map((f) => (
                <li key={f} style={{ color: '#C7D2FE', fontSize: '0.9rem', display: 'flex', gap: 8, alignItems: 'flex-start' }}>
                  <span style={{ color: '#10B981', flexShrink: 0, marginTop: 2 }}>✔</span>
                  {f}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Error */}
      {estado === 'error' && (
        <div style={{
          background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)',
          borderRadius: 10, padding: '12px 16px', color: '#FCA5A5', fontSize: '0.9rem',
        }}>
          ⚠️ {errorMsg}
        </div>
      )}

      {/* CTA contactar */}
      <div className="ds-card" style={{ padding: '28px 32px', textAlign: 'center' }}>
        <h3 style={{ color: '#fff', fontWeight: 800, fontSize: '1.2rem', marginBottom: 8 }}>
          ¿Te interesa el presupuesto?
        </h3>
        <p style={{ color: '#94A3B8', fontSize: '0.9rem', marginBottom: 20 }}>
          Hacé click y Matias se comunicará con vos a la brevedad.
        </p>
        <button
          className="btn-primary animate-glow"
          style={{ width: '100%', justifyContent: 'center', fontSize: '1.05rem', padding: '16px' }}
          onClick={handleContactar}
          disabled={estado === 'enviando'}
        >
          {estado === 'enviando' ? (
            <>
              <span style={{ display: 'inline-block', width: 16, height: 16, border: '2px solid rgba(0,0,0,0.3)', borderTopColor: '#0B0F1A', borderRadius: '50%', animation: 'spin 0.6s linear infinite' }} />
              Enviando...
            </>
          ) : '🚀 Quiero que me contacten'}
        </button>
        <p style={{ color: '#94A3B8', fontSize: '0.78rem', marginTop: 12 }}>
          Sin compromiso • Respuesta en menos de 24hs
        </p>
      </div>

      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}
