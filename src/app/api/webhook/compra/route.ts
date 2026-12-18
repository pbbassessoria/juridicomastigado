import { NextResponse } from "next/server";
import { timingSafeEqual } from "node:crypto";
import { normalizarEmail } from "../../../../lib/auth";
import { liberar, revogar } from "../../../../lib/membros";
import { assinaturaValida } from "../../../../lib/assinatura";

export const runtime = "nodejs";

/**
 * Recebe o aviso da plataforma de pagamento (Kiwify, Hotmart, Eduzz).
 * Segredo: WEBHOOK_SECRET. O aviso é aceito se vier com ?signature= (HMAC-SHA1 do corpo,
 * formato da Kiwify) OU com o segredo em ?token=, nos cabeçalhos x-webhook-token /
 * x-hotmart-hottok ou no campo "token" do corpo. Sem nenhum dos dois, é recusado.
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
  if (/refund|reembols|chargeback|cancel|refused|recusad|expired|disput|subscription_late|atrasad/.test(t)) return "revogar";
  if (/\b(paid|approved|aprovad[ao]|complete[d]?|purchase_approved|order_approved|subscription_renewed|pago)\b/.test(t)) return "liberar";
  return "ignorar";
}

export async function POST(req: Request) {
  const esperado = process.env.WEBHOOK_SECRET;
  if (!esperado) return NextResponse.json({ ok: false }, { status: 503 });
  // Corpo bruto: a assinatura é calculada sobre ele, então ele não pode ser reescrito antes.
  const bruto = await req.text();
  let corpo: any = null;
  try {
    corpo = JSON.parse(bruto);
  } catch {
    /* corpo que não é JSON: só passa se a assinatura ou o token (na URL/cabeçalho) conferirem */
  }
  const url = new URL(req.url);
  const recebido =
    url.searchParams.get("token") ?? req.headers.get("x-webhook-token") ?? req.headers.get("x-hotmart-hottok") ?? (typeof corpo?.token === "string" ? corpo.token : "");
  const tokenOk = !!recebido && iguais(recebido, esperado);
  const assinaturaOk = assinaturaValida(bruto, url.searchParams.get("signature"), esperado);
  if (!tokenOk && !assinaturaOk) return NextResponse.json({ ok: false }, { status: 401 });
  if (!corpo) return NextResponse.json({ ok: false }, { status: 400 });

  const email = emailDe(corpo);
  const acao = situacao(corpo);
  if (!email || acao === "ignorar") return NextResponse.json({ ok: true, acao: "ignorada" });
  if (acao === "liberar") await liberar(email, "webhook");
  else await revogar(email);
  return NextResponse.json({ ok: true, acao });
}
