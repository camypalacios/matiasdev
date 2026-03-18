import OpenAI from 'openai';

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export interface AIAnalysisResult {
  resumen: string;
  tipo_sistema: string;
  funcionalidades: string[];
  complejidad: 'bajo' | 'medio' | 'alto';
  horas_estimadas: number;
  precio_ia: number;
}

export async function analyzeProject(
  descripcion: string,
  tipo: string,
  opciones: Record<string, unknown>,
  precio_estimado: number
): Promise<AIAnalysisResult> {
  const tipoLabel = { landing: 'Web Informativa (Landing)', sistema: 'Sistema / App Web', ecommerce: 'Tienda Online (E-commerce)' }[tipo] ?? tipo;

  const prompt = `Eres un experto en desarrollo web. Analiza el siguiente requerimiento de cliente para un proyecto de tipo "${tipoLabel}".

Descripción del cliente:
"${descripcion}"

Configuración seleccionada en el wizard:
${JSON.stringify(opciones, null, 2)}

Precio estimado por wizard: $${precio_estimado.toLocaleString('es-AR')} ARS

Responde ÚNICAMENTE con un objeto JSON válido (sin markdown, sin bloques de código) con esta estructura exacta:
{
  "resumen": "descripción breve de lo que necesita el cliente (2-3 oraciones)",
  "tipo_sistema": "clasificación precisa del tipo de sistema",
  "funcionalidades": ["funcionalidad 1", "funcionalidad 2", "funcionalidad 3", "..."],
  "complejidad": "bajo|medio|alto",
  "horas_estimadas": número_entero,
  "precio_ia": número_entero_en_ARS
}

Para calcular precio_ia: usa horas_estimadas × 20 dólares × 1200 (tipo de cambio ARS/USD aproximado).
Sé conservador con las horas según la complejidad real del proyecto descrito.`;

  const response = await openai.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [{ role: 'user', content: prompt }],
    temperature: 0.3,
    max_tokens: 800,
  });

  const content = response.choices[0]?.message?.content ?? '{}';

  try {
    const parsed = JSON.parse(content) as AIAnalysisResult;
    return parsed;
  } catch {
    return {
      resumen: content.slice(0, 300),
      tipo_sistema: tipoLabel,
      funcionalidades: [],
      complejidad: 'medio',
      horas_estimadas: 0,
      precio_ia: precio_estimado,
    };
  }
}
