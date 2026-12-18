import { NextResponse } from "next/server";
import { timingSafeEqual } from "node:crypto";
import { normalizarEmail } from "../../../../lib/auth";
import { liberar, revogar } from "../../../../lib/membros";

export const runtime = "nodejs";

/**
 * Recebe o aviso da plataforma de pagamento (Kiwify, Hotmart, Eduzz).
 * Segredo: WEBHOOK_SECRET, aceito em ?token=, nos cabeçalhos x-webhook-token /
 * x-hotmart-hottok ou no campo "token" do corpo.
 * AJUSTAR depois de escolher a plataforma: confira o formato real do payload
 * no painel dela e use o envio de teste. Os campos abaixo cobrem os formatos comuns.
 */
const iguais = (a: string, b: string) => a.length === b.length && timingSafeEqual(Buffer.from(a), Buffer.from(b));

/* eslint-disable @typescript-eslint/no-explicit-any */
function emailDe(b: any): string | null {
  return normalizarEmail(
    b?.Customer?.email ?? b?.customer?.email ?? b?.data?.buyer?.email ?? b?.buyer?.email ?? b?.data?.customer?.email ?? b?.data?.email ?? b?.email,
  );
}

function situacao(b: any): "liberar" | "revogar" | "ignorar" {
  const t = [b?.order_status, b?.webhook_event_type, b?.event, b?.status, b?.data?.purchase?.status, b?.data?.status]
    .filter((x) => typeof x === "string").join(" ").toLowerCase();
  if (/refund|reembols|chargeback|cancel|refused|recusad|expired|disput/.test(t)) return "revogar";
  if (/\b(paid|approved|aprovad[ao]|complete[d]?|purchase_approved|order_approved|pago)\b/.test(t)) return "liberar";
  return "ignorar";
}

export async function POST(req: Request) {
  const esperado = process.env.WEBHOOK_SECRET;
  if (!esperado) return NextResponse.json({ ok: false }, { status: 503 });
  const corpo = (await req.json().catch(() => null)) as any;
  const url = new URL(req.url);
  const recebido =
    url.searchParams.get("token") ?? req.headers.get("x-webhook-token") ?? req.headers.get("x-hotmart-hottok") ?? (typeof corpo?.token === "string" ? corpo.token : "");
  if (!recebido || !iguais(recebido, esperado)) return NextResponse.json({ ok: false }, { status: 401 });

  const email = emailDe(corpo);
  const acao = situacao(corpo);
  if (!email || acao === "ignorar") return NextResponse.json({ ok: true, acao: "ignorada" });
  if (acao === "liberar") await liberar(email, "webhook");
  else await revogar(email);
  return NextResponse.json({ ok: true, acao });
}
