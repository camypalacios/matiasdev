import { NextRequest, NextResponse } from 'next/server';
import { analyzeProject } from '@/lib/openai';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { descripcion, tipo, opciones, precio_estimado } = body as {
      descripcion: string;
      tipo: string;
      opciones: Record<string, unknown>;
      precio_estimado: number;
    };

    if (!tipo) {
      return NextResponse.json({ error: 'tipo de proyecto requerido' }, { status: 400 });
    }

    const result = await analyzeProject(
      descripcion || 'Sin descripción proporcionada',
      tipo,
      opciones,
      precio_estimado
    );

    return NextResponse.json(result);
  } catch (err) {
    console.error('[analyze]', err);
    return NextResponse.json({ error: 'Error al analizar con IA' }, { status: 500 });
  }
}
