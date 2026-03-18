'use client';

import { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { ProjectType, ProjectOptions } from '@/lib/pricing';

export type WizardStep = 1 | 2 | 3 | 4 | 5;

export interface WizardState {
  step: WizardStep;
  leadId: number | null;
  // Paso 1
  nombre: string;
  contacto: string;
  // Paso 2
  tipoProyecto: ProjectType | null;
  // Paso 3
  opciones: ProjectOptions | null;
  precioBase: number;
  precioTotal: number;
  // Paso 4
  descripcion: string;
  // Paso 5 - resultado IA
  resumenIA: string;
  funcionalidades: string[];
  complejidad: string;
  precioIA: number;
}

interface WizardContextType {
  state: WizardState;
  setStep: (s: WizardStep) => void;
  setLeadId: (id: number) => void;
  setContactInfo: (nombre: string, contacto: string) => void;
  setTipoProyecto: (tipo: ProjectType) => void;
  setOpciones: (opts: ProjectOptions, base: number, total: number) => void;
  setDescripcion: (d: string) => void;
  setIAResult: (resumen: string, funcionalidades: string[], complejidad: string, precioIA: number) => void;
  next: () => void;
  prev: () => void;
}

const WizardContext = createContext<WizardContextType | null>(null);

const INITIAL: WizardState = {
  step: 1,
  leadId: null,
  nombre: '',
  contacto: '',
  tipoProyecto: null,
  opciones: null,
  precioBase: 0,
  precioTotal: 0,
  descripcion: '',
  resumenIA: '',
  funcionalidades: [],
  complejidad: '',
  precioIA: 0,
};

export function WizardProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<WizardState>(INITIAL);

  const setStep = useCallback((s: WizardStep) => setState((p) => ({ ...p, step: s })), []);
  const next = useCallback(() => setState((p) => ({ ...p, step: Math.min(5, p.step + 1) as WizardStep })), []);
  const prev = useCallback(() => setState((p) => ({ ...p, step: Math.max(1, p.step - 1) as WizardStep })), []);
  const setLeadId = useCallback((id: number) => setState((p) => ({ ...p, leadId: id })), []);

  const setContactInfo = useCallback((nombre: string, contacto: string) => {
    setState((p) => ({ ...p, nombre, contacto }));
  }, []);

  const setTipoProyecto = useCallback((tipo: ProjectType) => {
    setState((p) => ({ ...p, tipoProyecto: tipo }));
  }, []);

  const setOpciones = useCallback((opts: ProjectOptions, base: number, total: number) => {
    setState((p) => ({ ...p, opciones: opts, precioBase: base, precioTotal: total }));
  }, []);

  const setDescripcion = useCallback((d: string) => setState((p) => ({ ...p, descripcion: d })), []);

  const setIAResult = useCallback((resumen: string, funcionalidades: string[], complejidad: string, precioIA: number) => {
    setState((p) => ({ ...p, resumenIA: resumen, funcionalidades, complejidad, precioIA }));
  }, []);

  return (
    <WizardContext.Provider value={{ state, setStep, setLeadId, setContactInfo, setTipoProyecto, setOpciones, setDescripcion, setIAResult, next, prev }}>
      {children}
    </WizardContext.Provider>
  );
}

export function useWizard() {
  const ctx = useContext(WizardContext);
  if (!ctx) throw new Error('useWizard must be used inside WizardProvider');
  return ctx;
}
