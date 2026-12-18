import { NextResponse } from "next/server";
import { criarLink, normalizarEmail } from "../../../../lib/auth";
import { ehMembro } from "../../../../lib/membros";
import { enviarLinkDeAcesso } from "../../../../lib/email";
import { dentroDoLimite } from "../../../../lib/limite";

export const runtime = "nodejs";

// Resposta idêntica para membro e não membro: não revela quem comprou.
const OK = { ok: true, mensagem: "Se este e-mail tem acesso, enviamos um link para ele. Confira também o spam." };

function origem(req: Request): string {
  if (process.env.SITE_URL) return process.env.SITE_URL.replace(/\/$/, "");
  const h = req.headers.get("x-forwarded-host") ?? req.headers.get("host");
  const proto = req.headers.get("x-forwarded-proto") ?? "https";
  return `${proto}://${h}`;
}

export async function POST(req: Request) {
  const corpo = (await req.json().catch(() => null)) as { email?: unknown } | null;
  const email = normalizarEmail(corpo?.email);
  if (!email) return NextResponse.json({ ok: false, mensagem: "Confira o e-mail digitado." }, { status: 400 });

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "?";
  if (!dentroDoLimite(`e:${email}`) || !dentroDoLimite(`i:${ip}`, 20)) {
    return NextResponse.json({ ok: false, mensagem: "Muitas tentativas. Aguarde alguns minutos." }, { status: 429 });
  }

  try {
    if (await ehMembro(email)) {
      const link = `${origem(req)}/api/auth/verificar?token=${encodeURIComponent(criarLink(email))}`;
      await enviarLinkDeAcesso(email, link);
    }
  } catch (e) {
    console.error("solicitar acesso:", e);
    return NextResponse.json({ ok: false, mensagem: "Não foi possível enviar agora. Tente de novo em instantes." }, { status: 500 });
  }
  return NextResponse.json(OK);
}
