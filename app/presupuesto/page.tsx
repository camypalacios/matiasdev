import type { Metadata } from 'next';
import { WizardProvider } from '@/components/wizard/WizardContext';
import WizardShell from '@/components/wizard/WizardShell';

export const metadata: Metadata = {
  title: 'Presupuesto Online — DevSpace by Matias Quinteros',
  description: 'Calculá el precio de tu proyecto web en minutos. Sin compromiso.',
};

export default function PresupuestoPage() {
  return (
    <WizardProvider>
      <WizardShell />
    </WizardProvider>
  );
}
