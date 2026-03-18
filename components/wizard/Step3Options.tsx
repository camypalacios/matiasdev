'use client';

import { useState, useEffect } from 'react';
import { useWizard } from './WizardContext';
import {
  calcularLanding, calcularSistema, calcularEcommerce,
  LandingOptions, SistemaOptions, EcommerceOptions, PrecioDetalle, formatARS
} from '@/lib/pricing';

// ─── Subcomponente: Resumen de precio ─────────────────────────────────────────
function PrecioResumen({ detalle }: { detalle: PrecioDetalle }) {
  return (
    <div style={{
      background: 'rgba(34,211,238,0.06)', border: '1px solid rgba(34,211,238,0.2)',
      borderRadius: 14, padding: '20px 24px', marginTop: 8,
    }}>
      <p style={{ color: '#94A3B8', fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: 12 }}>Resumen del presupuesto</p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', color: '#C7D2FE', fontSize: '0.9rem' }}>
          <span>Precio base</span><span>{formatARS(detalle.base)}</span>
        </div>
        {detalle.extras.map((e) => (
          <div key={e.label} style={{ display: 'flex', justifyContent: 'space-between', color: '#C7D2FE', fontSize: '0.9rem' }}>
            <span>+ {e.label}</span><span style={{ color: '#22D3EE' }}>+{formatARS(e.valor)}</span>
          </div>
        ))}
        <div style={{ height: 1, background: 'rgba(59,130,246,0.2)', margin: '8px 0' }} />
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
          <span style={{ color: '#fff', fontWeight: 800, fontSize: '1rem' }}>TOTAL</span>
          <span style={{ color: '#22D3EE', fontWeight: 900, fontSize: '1.6rem' }}>{formatARS(detalle.total)}</span>
        </div>
        {detalle.cuotaValor && (
          <div style={{ textAlign: 'right', color: '#C7D2FE', fontSize: '0.85rem' }}>
            {detalle.cuotas}x {formatARS(detalle.cuotaValor)} / mes
          </div>
        )}
        <div style={{ textAlign: 'right', color: '#94A3B8', fontSize: '0.8rem', marginTop: 4 }}>
          ⏱ Tiempo estimado: {detalle.tiempo}
        </div>
      </div>
    </div>
  );
}

// ─── Landing Options ──────────────────────────────────────────────────────────
function LandingConfig({ onChange }: { onChange: (opts: LandingOptions, d: PrecioDetalle) => void }) {
  const [cuotas, setCuotas] = useState<1 | 3 | 6>(1);

  useEffect(() => {
    const opts: LandingOptions = { cuotas };
    onChange(opts, calcularLanding(opts));
  }, [cuotas, onChange]);

  const cuotasOptions: { val: 1 | 3 | 6; label: string; recargo: string }[] = [
    { val: 1, label: 'Pago único', recargo: 'Sin recargo' },
    { val: 3, label: '3 cuotas', recargo: '+10%' },
    { val: 6, label: '6 cuotas', recargo: '+20%' },
  ];

  const detalle = calcularLanding({ cuotas });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div>
        <label style={{ color: '#C7D2FE', fontSize: '0.9rem', fontWeight: 600, display: 'block', marginBottom: 12 }}>
          Método de pago
        </label>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          {cuotasOptions.map((c) => (
            <button
              key={c.val}
              onClick={() => setCuotas(c.val)}
              style={{
                flex: 1, minWidth: 100, padding: '14px 12px', borderRadius: 10, cursor: 'pointer',
                border: `2px solid ${cuotas === c.val ? '#22D3EE' : 'rgba(59,130,246,0.2)'}`,
                background: cuotas === c.val ? 'rgba(34,211,238,0.1)' : 'rgba(255,255,255,0.02)',
                color: cuotas === c.val ? '#22D3EE' : '#C7D2FE', fontWeight: 700, fontSize: '0.9rem',
                transition: 'all 0.2s', textAlign: 'center',
              }}
            >
              <div>{c.label}</div>
              <div style={{ fontSize: '0.75rem', color: cuotas === c.val ? '#94A3B8' : '#94A3B8', marginTop: 2 }}>{c.recargo}</div>
            </button>
          ))}
        </div>
      </div>
      <PrecioResumen detalle={detalle} />
    </div>
  );
}

// ─── Sistema Options ──────────────────────────────────────────────────────────
function SistemaConfig({ onChange }: { onChange: (opts: SistemaOptions, d: PrecioDetalle) => void }) {
  const [uso, setUso] = useState<'interno' | 'publico'>('interno');
  const [usuarios, setUsuarios] = useState<'admin' | 'email' | 'google'>('admin');
  const [multinegocio, setMultinegocio] = useState(false);

  useEffect(() => {
    const opts: SistemaOptions = { uso, usuarios, multinegocio };
    onChange(opts, calcularSistema(opts));
  }, [uso, usuarios, multinegocio, onChange]);

  const detalle = calcularSistema({ uso, usuarios, multinegocio });

  const RadioGroup = ({ label, options, value, setValue }: {
    label: string;
    options: { val: string; label: string; extra: string }[];
    value: string;
    setValue: (v: never) => void;
  }) => (
    <div>
      <p style={{ color: '#C7D2FE', fontWeight: 600, fontSize: '0.9rem', marginBottom: 10 }}>{label}</p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {options.map((o) => (
          <button
            key={o.val}
            onClick={() => setValue(o.val as never)}
            style={{
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
              padding: '12px 16px', borderRadius: 10, cursor: 'pointer', textAlign: 'left',
              border: `2px solid ${value === o.val ? '#6366F1' : 'rgba(59,130,246,0.15)'}`,
              background: value === o.val ? 'rgba(99,102,241,0.1)' : 'rgba(255,255,255,0.02)',
              color: value === o.val ? '#fff' : '#C7D2FE', fontWeight: 600, fontSize: '0.9rem',
              transition: 'all 0.2s', width: '100%',
            }}
          >
            <span>{o.label}</span>
            <span style={{ color: o.extra === '+$0' ? '#94A3B8' : '#22D3EE', fontSize: '0.85rem' }}>{o.extra}</span>
          </button>
        ))}
      </div>
    </div>
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <RadioGroup
        label="¿Cómo será el acceso?"
        value={uso}
        setValue={setUso as (v: never) => void}
        options={[
          { val: 'interno', label: 'Solo uso interno (empresa / equipo)', extra: '+$0' },
          { val: 'publico', label: 'Acceso público (cualquiera puede usarlo)', extra: '+$50.000' },
        ]}
      />
      <RadioGroup
        label="¿Cómo se crean los usuarios?"
        value={usuarios}
        setValue={setUsuarios as (v: never) => void}
        options={[
          { val: 'admin',  label: 'Solo creados por el administrador', extra: '+$0' },
          { val: 'email',  label: 'Registro por email',                extra: '+$40.000' },
          { val: 'google', label: 'Login con Google',                  extra: '+$100.000' },
        ]}
      />
      <div>
        <p style={{ color: '#C7D2FE', fontWeight: 600, fontSize: '0.9rem', marginBottom: 10 }}>¿Es multinegocio? (múltiples cuentas separadas)</p>
        <div style={{ display: 'flex', gap: 10 }}>
          {[{ v: false, l: 'No', e: '+$0' }, { v: true, l: 'Sí', e: '+$150.000' }].map((b) => (
            <button
              key={String(b.v)}
              onClick={() => setMultinegocio(b.v)}
              style={{
                flex: 1, padding: '12px', borderRadius: 10, cursor: 'pointer',
                border: `2px solid ${multinegocio === b.v ? '#6366F1' : 'rgba(59,130,246,0.15)'}`,
                background: multinegocio === b.v ? 'rgba(99,102,241,0.1)' : 'rgba(255,255,255,0.02)',
                color: multinegocio === b.v ? '#fff' : '#C7D2FE', fontWeight: 700,
                transition: 'all 0.2s',
              }}
            >
              {b.l} <span style={{ color: b.e === '+$0' ? '#94A3B8' : '#22D3EE', fontSize: '0.8rem' }}>{b.e}</span>
            </button>
          ))}
        </div>
      </div>
      <PrecioResumen detalle={detalle} />
    </div>
  );
}

// ─── Ecommerce Options ────────────────────────────────────────────────────────
function EcommerceConfig({ onChange }: { onChange: (opts: EcommerceOptions, d: PrecioDetalle) => void }) {
  const [productos, setProductos] = useState<'hasta20' | '21a50'>('hasta20');
  const [envios, setEnvios] = useState(false);
  const [metodoPago, setMetodoPago] = useState<'transferencia' | 'mercadopago' | 'ambos'>('transferencia');

  useEffect(() => {
    const opts: EcommerceOptions = { productos, envios, metodoPago };
    onChange(opts, calcularEcommerce(opts));
  }, [productos, envios, metodoPago, onChange]);

  const detalle = calcularEcommerce({ productos, envios, metodoPago });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div>
        <p style={{ color: '#C7D2FE', fontWeight: 600, fontSize: '0.9rem', marginBottom: 10 }}>Cantidad de productos</p>
        <div style={{ display: 'flex', gap: 10 }}>
          {[
            { v: 'hasta20', l: 'Hasta 20 productos', e: 'Incluido' },
            { v: '21a50',   l: '21 a 50 productos',  e: '+$100.000' },
          ].map((b) => (
            <button
              key={b.v}
              onClick={() => setProductos(b.v as 'hasta20' | '21a50')}
              style={{
                flex: 1, padding: '14px 10px', borderRadius: 10, cursor: 'pointer',
                border: `2px solid ${productos === b.v ? '#22D3EE' : 'rgba(59,130,246,0.15)'}`,
                background: productos === b.v ? 'rgba(34,211,238,0.1)' : 'rgba(255,255,255,0.02)',
                color: productos === b.v ? '#fff' : '#C7D2FE', fontWeight: 700, fontSize: '0.85rem',
                transition: 'all 0.2s', textAlign: 'center',
              }}
            >
              <div>{b.l}</div>
              <div style={{ color: b.e === 'Incluido' ? '#10B981' : '#22D3EE', fontSize: '0.78rem', marginTop: 4 }}>{b.e}</div>
            </button>
          ))}
        </div>
      </div>

      <div>
        <p style={{ color: '#C7D2FE', fontWeight: 600, fontSize: '0.9rem', marginBottom: 10 }}>¿Necesitás sistema de envíos?</p>
        <div style={{ display: 'flex', gap: 10 }}>
          {[{ v: false, l: 'No', e: '+$0' }, { v: true, l: 'Sí', e: '+$40.000' }].map((b) => (
            <button
              key={String(b.v)}
              onClick={() => setEnvios(b.v)}
              style={{
                flex: 1, padding: '12px', borderRadius: 10, cursor: 'pointer',
                border: `2px solid ${envios === b.v ? '#22D3EE' : 'rgba(59,130,246,0.15)'}`,
                background: envios === b.v ? 'rgba(34,211,238,0.1)' : 'rgba(255,255,255,0.02)',
                color: envios === b.v ? '#fff' : '#C7D2FE', fontWeight: 700,
                transition: 'all 0.2s',
              }}
            >
              {b.l} <span style={{ color: b.e === '+$0' ? '#94A3B8' : '#22D3EE', fontSize: '0.8rem' }}>{b.e}</span>
            </button>
          ))}
        </div>
      </div>

      <div>
        <p style={{ color: '#C7D2FE', fontWeight: 600, fontSize: '0.9rem', marginBottom: 10 }}>Método de cobro</p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {([
            { v: 'transferencia', l: 'Transferencia bancaria', e: 'Incluido' },
            { v: 'mercadopago',   l: 'MercadoPago',            e: '+$25.000' },
            { v: 'ambos',         l: 'Transferencia + MercadoPago', e: '+$25.000' },
          ] as const).map((b) => (
            <button
              key={b.v}
              onClick={() => setMetodoPago(b.v)}
              style={{
                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                padding: '12px 16px', borderRadius: 10, cursor: 'pointer',
                border: `2px solid ${metodoPago === b.v ? '#22D3EE' : 'rgba(59,130,246,0.15)'}`,
                background: metodoPago === b.v ? 'rgba(34,211,238,0.1)' : 'rgba(255,255,255,0.02)',
                color: metodoPago === b.v ? '#fff' : '#C7D2FE', fontWeight: 700, fontSize: '0.9rem',
                transition: 'all 0.2s', width: '100%',
              }}
            >
              <span>{b.l}</span>
              <span style={{ color: b.e === 'Incluido' ? '#10B981' : '#22D3EE', fontSize: '0.85rem' }}>{b.e}</span>
            </button>
          ))}
        </div>
      </div>

      <PrecioResumen detalle={detalle} />
    </div>
  );
}

// ─── Step 3 principal ─────────────────────────────────────────────────────────
export default function Step3Options() {
  const { state, setOpciones, next, prev } = useWizard();
  const [loading, setLoading] = useState(false);
  const [currentDetalle, setCurrentDetalle] = useState<PrecioDetalle | null>(null);
  const [currentOpts, setCurrentOpts] = useState<LandingOptions | SistemaOptions | EcommerceOptions | null>(null);

  const handleChange = (opts: LandingOptions | SistemaOptions | EcommerceOptions, detalle: PrecioDetalle) => {
    setCurrentOpts(opts);
    setCurrentDetalle(detalle);
  };

  const handleNext = async () => {
    if (!currentDetalle || !currentOpts) return;
    setLoading(true);

    setOpciones(currentOpts, currentDetalle.base, currentDetalle.total);

    if (state.leadId) {
      try {
        await fetch('/api/leads/update', {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            lead_id: state.leadId,
            opciones: currentOpts,
            precio_base: currentDetalle.base,
            precio_total: currentDetalle.total,
            estado: 'configurado',
          }),
        });
      } catch (e) { console.error(e); }
    }

    setLoading(false);
    next();
  };

  const tipo = state.tipoProyecto;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div className="ds-card" style={{ padding: '32px' }}>
        <h2 style={{ color: '#fff', fontSize: '1.4rem', fontWeight: 800, marginBottom: 6 }}>
          Configurá tu {tipo === 'landing' ? 'web' : tipo === 'sistema' ? 'sistema' : 'tienda'}
        </h2>
        <p style={{ color: '#94A3B8', fontSize: '0.9rem', marginBottom: 24 }}>
          El precio se actualiza mientras vas eligiendo las opciones.
        </p>

        {tipo === 'landing'   && <LandingConfig   onChange={(o, d) => handleChange(o, d)} />}
        {tipo === 'sistema'   && <SistemaConfig   onChange={(o, d) => handleChange(o, d)} />}
        {tipo === 'ecommerce' && <EcommerceConfig onChange={(o, d) => handleChange(o, d)} />}
      </div>

      <div style={{ display: 'flex', gap: 12 }}>
        <button className="btn-secondary" style={{ flex: 1 }} onClick={prev}>← Volver</button>
        <button
          className="btn-primary"
          style={{ flex: 2, justifyContent: 'center' }}
          onClick={handleNext}
          disabled={loading}
        >
          {loading ? 'Guardando...' : 'Siguiente →'}
        </button>
      </div>
    </div>
  );
}
