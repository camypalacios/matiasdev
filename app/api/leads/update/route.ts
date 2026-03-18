import { NextRequest, NextResponse } from 'next/server';
import pool from '@/lib/db';

type UpdateBody = {
  lead_id: number;
  estado?: string;
  tipo_proyecto?: string;
  opciones?: Record<string, unknown>;
  precio_base?: number;
  precio_total?: number;
  descripcion?: string;
  resumen_ia?: string;
  complejidad?: string;
  funcionalidades?: string[];
  precio_ia?: number;
};

export async function PUT(req: NextRequest) {
  try {
    const body = await req.json() as UpdateBody;
    const { lead_id, ...fields } = body;

    if (!lead_id) {
      return NextResponse.json({ error: 'lead_id requerido' }, { status: 400 });
    }

    const allowed = ['estado', 'tipo_proyecto', 'opciones', 'precio_base', 'precio_total', 'descripcion', 'resumen_ia', 'complejidad', 'funcionalidades', 'precio_ia'];
    const sets: string[] = [];
    const values: unknown[] = [];

    for (const key of allowed) {
      if (key in fields && fields[key as keyof typeof fields] !== undefined) {
        sets.push(`${key} = ?`);
        const val = fields[key as keyof typeof fields];
        values.push(typeof val === 'object' ? JSON.stringify(val) : val);
      }
    }

    if (sets.length === 0) {
      return NextResponse.json({ error: 'Nada que actualizar' }, { status: 400 });
    }

    values.push(lead_id);
    await pool.execute(`UPDATE leads SET ${sets.join(', ')} WHERE id = ?`, values as Array<string | number | null>);

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error('[leads/update]', err);
    return NextResponse.json({ error: 'Error interno del servidor' }, { status: 500 });
  }
}
