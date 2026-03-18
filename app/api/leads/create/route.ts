import { NextRequest, NextResponse } from 'next/server';
import pool, { initDB } from '@/lib/db';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { nombre, contacto } = body as { nombre: string; contacto: string };

    if (!nombre?.trim() || !contacto?.trim()) {
      return NextResponse.json({ error: 'Nombre y contacto son requeridos' }, { status: 400 });
    }

    await initDB();

    const [result] = await pool.execute(
      'INSERT INTO leads (nombre, contacto, estado) VALUES (?, ?, ?)',
      [nombre.trim(), contacto.trim(), 'iniciado']
    );

    const insertResult = result as { insertId: number };

    return NextResponse.json({ lead_id: insertResult.insertId, success: true });
  } catch (err) {
    console.error('[leads/create]', err);
    return NextResponse.json({ error: 'Error interno del servidor' }, { status: 500 });
  }
}
