'use client';

import { useWizard } from './WizardContext';
import Step1Contact from './Step1Contact';
import Step2ProjectType from './Step2ProjectType';
import Step3Options from './Step3Options';
import Step4Description from './Step4Description';
import StepFinal from './StepFinal';

const STEPS = [
  { label: 'Contacto' },
  { label: 'Proyecto' },
  { label: 'Configurar' },
  { label: 'Descripción' },
  { label: 'Resultado' },
];

export default function WizardShell() {
  const { state } = useWizard();
  const { step } = state;
  const totalSteps = STEPS.length;
  const progress = ((step - 1) / (totalSteps - 1)) * 100;

  return (
    <div style={{
      minHeight: '100vh',
      background: '#0B0F1A',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      padding: '40px 20px 80px',
    }}>
      {/* Header */}
      <div style={{ maxWidth: 640, width: '100%', marginBottom: 40 }}>
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <p style={{ color: '#94A3B8', fontSize: '0.85rem', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: 8 }}>
            DevSpace — Presupuesto
          </p>
          <h1 style={{ color: '#fff', fontSize: 'clamp(1.4rem, 4vw, 2rem)', fontWeight: 800, margin: 0 }}>
            Calculá el precio de tu proyecto
          </h1>
        </div>

        {/* Barra de progreso */}
        <div style={{ marginBottom: 12 }}>
          <div style={{
            height: 6, background: '#1A2238', borderRadius: 99,
            overflow: 'hidden',
          }}>
            <div style={{
              height: '100%', width: `${progress}%`,
              background: 'linear-gradient(90deg, #3B82F6, #22D3EE)',
              borderRadius: 99,
              transition: 'width 0.4s ease',
            }} />
          </div>
        </div>

        {/* Labels de pasos */}
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          {STEPS.map((s, i) => {
            const num = i + 1;
            const isActive = num === step;
            const isDone = num < step;
            return (
              <div key={s.label} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
                <div style={{
                  width: 28, height: 28, borderRadius: '50%', fontSize: '0.75rem', fontWeight: 700,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  background: isDone ? '#10B981' : isActive ? 'linear-gradient(135deg,#3B82F6,#22D3EE)' : '#1A2238',
                  color: isDone || isActive ? '#fff' : '#94A3B8',
                  border: `2px solid ${isDone ? '#10B981' : isActive ? '#22D3EE' : 'rgba(59,130,246,0.2)'}`,
                  transition: 'all 0.3s',
                }}>
                  {isDone ? '✓' : num}
                </div>
                <span style={{
                  fontSize: '0.68rem', color: isActive ? '#22D3EE' : '#94A3B8',
                  fontWeight: isActive ? 700 : 400,
                  display: 'none',
                  // Show on larger screens would require media query; keeping minimal here
                }}>
                  {s.label}
                </span>
              </div>
            );
          })}
        </div>

        {/* Texto de paso */}
        <div style={{ textAlign: 'center', marginTop: 12 }}>
          <span style={{ color: '#94A3B8', fontSize: '0.85rem' }}>
            Paso {step} de {totalSteps} — <span style={{ color: '#22D3EE', fontWeight: 600 }}>{STEPS[step - 1].label}</span>
          </span>
        </div>
      </div>

      {/* Contenido del paso */}
      <div style={{ maxWidth: 640, width: '100%' }}>
        {step === 1 && <Step1Contact />}
        {step === 2 && <Step2ProjectType />}
        {step === 3 && <Step3Options />}
        {step === 4 && <Step4Description />}
        {step === 5 && <StepFinal />}
      </div>
    </div>
  );
}
