import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT) || 465,
  secure: process.env.SMTP_SECURE === 'true',
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

export interface LeadEmailData {
  nombre: string;
  contacto: string;
  tipo_proyecto: string;
  precio_estimado: number;
  precio_ia?: number;
  resumen_ia?: string;
  funcionalidades?: string[];
  descripcion?: string;
  opciones: Record<string, unknown>;
}

export async function sendLeadEmail(data: LeadEmailData) {
  const tipoLabels: Record<string, string> = {
    landing: '🌐 Web Informativa (Landing)',
    sistema: '⚙️ Sistema / Aplicación Web',
    ecommerce: '🛒 Tienda Online (E-commerce)',
  };

  const precioFormateado = new Intl.NumberFormat('es-AR', {
    style: 'currency',
    currency: 'ARS',
    maximumFractionDigits: 0,
  }).format(data.precio_estimado);

  const precioIAFormateado = data.precio_ia
    ? new Intl.NumberFormat('es-AR', {
        style: 'currency',
        currency: 'ARS',
        maximumFractionDigits: 0,
      }).format(data.precio_ia)
    : 'No calculado';

  const funcionalidadesHtml = data.funcionalidades?.length
    ? data.funcionalidades.map((f) => `<li style="margin-bottom:4px;">✅ ${f}</li>`).join('')
    : '<li>Sin análisis IA disponible</li>';

  const html = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <style>
    body { font-family: system-ui, sans-serif; background: #0B0F1A; color: #fff; margin: 0; padding: 0; }
    .container { max-width: 640px; margin: 0 auto; padding: 32px 16px; }
    .header { background: linear-gradient(135deg, #121826, #1A2238); border-radius: 16px; padding: 32px; margin-bottom: 24px; border: 1px solid rgba(59,130,246,0.3); }
    .title { font-size: 28px; font-weight: 800; margin: 0 0 8px; }
    .badge { display: inline-block; background: #22D3EE; color: #0B0F1A; padding: 4px 12px; border-radius: 999px; font-size: 13px; font-weight: 700; }
    .card { background: #1A2238; border-radius: 12px; padding: 20px; margin-bottom: 16px; border: 1px solid rgba(59,130,246,0.15); }
    .label { color: #94A3B8; font-size: 12px; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 4px; }
    .value { font-size: 16px; color: #fff; font-weight: 600; }
    .price-big { font-size: 32px; font-weight: 800; color: #22D3EE; }
    .price-ia { font-size: 20px; font-weight: 700; color: #10B981; }
    ul { padding-left: 20px; color: #C7D2FE; }
    .footer { text-align: center; color: #94A3B8; font-size: 12px; margin-top: 32px; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <div class="badge">Nuevo Lead 🚀</div>
      <h1 class="title" style="margin-top:12px;">DevSpace — Nuevo Presupuesto</h1>
      <p style="color:#C7D2FE;margin:0;">Un cliente completó el wizard de presupuestos</p>
    </div>

    <div class="card">
      <div class="label">Cliente</div>
      <div class="value">${data.nombre}</div>
    </div>

    <div class="card">
      <div class="label">Contacto (Tel / Email)</div>
      <div class="value">${data.contacto}</div>
    </div>

    <div class="card">
      <div class="label">Tipo de Proyecto</div>
      <div class="value">${tipoLabels[data.tipo_proyecto] ?? data.tipo_proyecto}</div>
    </div>

    <div class="card">
      <div class="label">Precio Estimado (Wizard)</div>
      <div class="price-big">${precioFormateado}</div>
    </div>

    <div class="card">
      <div class="label">Precio Recomendado por IA (base $20/hr)</div>
      <div class="price-ia">${precioIAFormateado}</div>
    </div>

    ${data.resumen_ia ? `
    <div class="card">
      <div class="label">Resumen IA</div>
      <div class="value" style="color:#C7D2FE;font-weight:400;">${data.resumen_ia}</div>
    </div>` : ''}

    ${data.funcionalidades?.length ? `
    <div class="card">
      <div class="label">Funcionalidades Clave</div>
      <ul>${funcionalidadesHtml}</ul>
    </div>` : ''}

    ${data.descripcion ? `
    <div class="card">
      <div class="label">Descripción del Cliente</div>
      <div class="value" style="color:#C7D2FE;font-weight:400;white-space:pre-wrap;">${data.descripcion}</div>
    </div>` : ''}

    <div class="footer">
      <p>DevSpace by Matias Quinteros — Sistema de Presupuestos Automático</p>
    </div>
  </div>
</body>
</html>`;

  await transporter.sendMail({
    from: process.env.SMTP_FROM,
    to: process.env.SMTP_TO,
    subject: `🚀 Nuevo Lead: ${data.nombre} — ${tipoLabels[data.tipo_proyecto] ?? data.tipo_proyecto}`,
    html,
  });
}
