// ─── Tipos ────────────────────────────────────────────────────────────────────

export type ProjectType = 'landing' | 'sistema' | 'ecommerce';

export interface LandingOptions {
  cuotas: 1 | 3 | 6;
}

export interface SistemaOptions {
  uso: 'interno' | 'publico';
  usuarios: 'admin' | 'email' | 'google';
  multinegocio: boolean;
}

export interface EcommerceOptions {
  productos: 'hasta20' | '21a50';
  envios: boolean;
  metodoPago: 'transferencia' | 'mercadopago' | 'ambos';
}

export type ProjectOptions = LandingOptions | SistemaOptions | EcommerceOptions;

// ─── Recargos por cuotas ──────────────────────────────────────────────────────

const RECARGO_CUOTAS: Record<number, number> = {
  1: 0,
  3: 0.10, // 10%
  6: 0.20, // 20%
};

// ─── Calculadores ─────────────────────────────────────────────────────────────

export function calcularLanding(opts: LandingOptions): PrecioDetalle {
  const BASE = 135_000;
  const recargo = BASE * RECARGO_CUOTAS[opts.cuotas];
  const total = BASE + recargo;
  const cuotaValor = opts.cuotas > 1 ? total / opts.cuotas : null;

  return {
    base: BASE,
    extras: recargo > 0 ? [{ label: `Recargo financiero (${opts.cuotas} cuotas)`, valor: recargo }] : [],
    total,
    cuotas: opts.cuotas,
    cuotaValor,
    tiempo: '72 horas',
  };
}

export function calcularSistema(opts: SistemaOptions): PrecioDetalle {
  const BASE = 280_000;
  const extras: { label: string; valor: number }[] = [];

  if (opts.uso === 'publico') extras.push({ label: 'Acceso público', valor: 50_000 });

  if (opts.usuarios === 'email') extras.push({ label: 'Registro por email', valor: 40_000 });
  else if (opts.usuarios === 'google') extras.push({ label: 'Login con Google', valor: 100_000 });

  if (opts.multinegocio) extras.push({ label: 'Multinegocio (multi-tenant)', valor: 150_000 });

  const total = BASE + extras.reduce((s, e) => s + e.valor, 0);

  return { base: BASE, extras, total, cuotas: 1, cuotaValor: null, tiempo: '7 días' };
}

export function calcularEcommerce(opts: EcommerceOptions): PrecioDetalle {
  const BASE = 350_000;
  const extras: { label: string; valor: number }[] = [];

  if (opts.productos === '21a50') extras.push({ label: '21 a 50 productos', valor: 100_000 });
  if (opts.envios) extras.push({ label: 'Sistema de envíos', valor: 40_000 });

  if (opts.metodoPago === 'mercadopago') extras.push({ label: 'Integración MercadoPago', valor: 25_000 });
  else if (opts.metodoPago === 'ambos') extras.push({ label: 'Transferencia + MercadoPago', valor: 25_000 });

  const total = BASE + extras.reduce((s, e) => s + e.valor, 0);

  return { base: BASE, extras, total, cuotas: 1, cuotaValor: null, tiempo: '7 días' };
}

export function calcularPrecio(tipo: ProjectType, opts: ProjectOptions): PrecioDetalle {
  switch (tipo) {
    case 'landing':   return calcularLanding(opts as LandingOptions);
    case 'sistema':   return calcularSistema(opts as SistemaOptions);
    case 'ecommerce': return calcularEcommerce(opts as EcommerceOptions);
  }
}

// ─── Tipos de resultado ───────────────────────────────────────────────────────

export interface PrecioDetalle {
  base: number;
  extras: { label: string; valor: number }[];
  total: number;
  cuotas: number;
  cuotaValor: number | null;
  tiempo: string;
}

// ─── Utilidades de formato ────────────────────────────────────────────────────

export function formatARS(n: number): string {
  return new Intl.NumberFormat('es-AR', {
    style: 'currency',
    currency: 'ARS',
    maximumFractionDigits: 0,
  }).format(n);
}
