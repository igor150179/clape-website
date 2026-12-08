import { NextResponse } from "next/server";
import { Resend } from "resend";
import { CONTACT_EMAIL } from "@/lib/constants";

export const runtime = "nodejs";

type Payload = {
  name?: unknown;
  email?: unknown;
  whatsapp?: unknown;
  city?: unknown;
  interest?: unknown;
};

const MAX = 200;

function clean(value: unknown): string {
  return typeof value === "string" ? value.trim().slice(0, MAX) : "";
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/**
 * Recebe a reserva da home e manda por e-mail para o Igor.
 *
 * Nunca responde "ok" sem ter enviado de verdade: se faltar a chave do
 * Resend ou o envio falhar, devolve `delivered: false` e o formulário diz a
 * verdade para quem preencheu, em vez de fingir cadastro.
 */
export async function POST(request: Request) {
  let body: Payload;
  try {
    body = (await request.json()) as Payload;
  } catch {
    return NextResponse.json(
      { delivered: false, reason: "payload" },
      { status: 400 },
    );
  }

  const name = clean(body.name);
  const email = clean(body.email);
  const whatsapp = clean(body.whatsapp);
  const city = clean(body.city);
  const interest = clean(body.interest);

  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  if (!name || !emailOk || whatsapp.replace(/\D/g, "").length < 10 || !city) {
    return NextResponse.json(
      { delivered: false, reason: "dados" },
      { status: 400 },
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.WAITLIST_TO ?? CONTACT_EMAIL;
  const from = process.env.CALCULADORA_EMAIL_FROM ?? "Clape <acesso@clape.com.br>";

  if (!apiKey) {
    // Sem canal de e-mail configurado. Não inventa confirmação.
    return NextResponse.json({ delivered: false, reason: "sem-email" });
  }

  const linhas: [string, string][] = [
    ["Nome", name],
    ["E-mail", email],
    ["WhatsApp", whatsapp],
    ["Cidade", city],
    ["Interesse", interest || "não informado"],
  ];

  const html = `
    <div style="font-family: system-ui, sans-serif; max-width: 520px; color: #2b2b2b;">
      <p style="font-size: 1.05rem;"><strong>Nova reserva pelo site da CLAPE</strong></p>
      <table cellpadding="6" style="border-collapse: collapse; font-size: 0.95rem;">
        ${linhas
          .map(
            ([k, v]) =>
              `<tr><td style="color:#777;">${k}</td><td><strong>${escapeHtml(v)}</strong></td></tr>`,
          )
          .join("")}
      </table>
      <p style="color:#777; font-size:0.85rem;">Enviado por clape.com.br</p>
    </div>
  `;

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from,
      to,
      replyTo: email,
      subject: `Reserva CLAPE — ${name} (${city})`,
      html,
    });
    if (error) {
      console.error("[lista-espera] Resend:", error.message);
      return NextResponse.json({ delivered: false, reason: "envio" });
    }
  } catch (err) {
    console.error("[lista-espera] erro:", err);
    return NextResponse.json({ delivered: false, reason: "envio" });
  }

  return NextResponse.json({ delivered: true });
}
