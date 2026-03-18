import { NextRequest, NextResponse } from 'next/server';
import { sendLeadEmail, LeadEmailData } from '@/lib/email';
import pool from '@/lib/db';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json() as LeadEmailData & { lead_id?: number };

    if (!body.nombre || !body.contacto || !body.tipo_proyecto) {
      return NextResponse.json({ error: 'Datos incompletos' }, { status: 400 });
    }

    // Actualizar estado del lead a "completado"
    if (body.lead_id) {
      await pool.execute(
        'UPDATE leads SET estado = ? WHERE id = ?',
        ['completado', body.lead_id]
      );
    }

    await sendLeadEmail(body);

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error('[send-email]', err);
    return NextResponse.json({ error: 'Error al enviar email' }, { status: 500 });
  }
}
