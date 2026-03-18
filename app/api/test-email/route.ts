import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

async function tryConfig(label: string, host: string, port: number, secure: boolean, user: string, pass: string, extra?: object) {
  try {
    const t = nodemailer.createTransport({ host, port, secure, auth: { user, pass }, ...extra });
    await t.verify();
    return { label, ok: true };
  } catch (err: unknown) {
    const e = err as { message?: string; code?: string; responseCode?: number };
    return { label, ok: false, error: e.message, code: e.code, responseCode: e.responseCode };
  }
}

export async function GET() {
  const user = process.env.SMTP_USER ?? "";
  const pass = process.env.SMTP_PASS ?? "";

  const results = await Promise.all([
    tryConfig("465/SSL",      "smtp.hostinger.com", 465,  true,  user, pass),
    tryConfig("587/STARTTLS", "smtp.hostinger.com", 587,  false, user, pass, { requireTLS: true }),
    tryConfig("587/plain",    "smtp.hostinger.com", 587,  false, user, pass),
    tryConfig("2525/plain",   "smtp.hostinger.com", 2525, false, user, pass),
  ]);

  const working = results.find(r => r.ok);

  if (working) {
    const port = Number(working.label.split("/")[0]);
    const secure = working.label.includes("SSL");
    const t = nodemailer.createTransport({ host: "smtp.hostinger.com", port, secure, auth: { user, pass } });
    const info = await t.sendMail({
      from: process.env.SMTP_FROM,
      to:   process.env.SMTP_TO,
      subject: "Test DevSpace SMTP OK",
      html: "<h2>SMTP funcionando!</h2><p>Config: " + working.label + "</p>",
    });
    return NextResponse.json({ success: true, configUsada: working.label, messageId: info.messageId, todos: results });
  }

  return NextResponse.json({
    success: false,
    message: "Ninguna config funciono. Verificar credenciales en Hostinger.",
    passwordLength: pass.length,
    results,
  }, { status: 500 });
}