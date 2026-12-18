import { createHmac, timingSafeEqual } from "node:crypto";

/**
 * Assinatura do webhook: HMAC-SHA1 (hex) do corpo bruto, usando o segredo.
 * Formato conhecido da Kiwify (parâmetro ?signature=), AINDA NÃO confirmado contra a
 * documentação oficial: confirme com o "enviar teste" do painel. Se não bater, o aviso
 * cai na checagem por token, e se nenhuma passar, é recusado.
 */
export function assinaturaValida(
  corpoBruto: string,
  assinatura: string | null | undefined,
  segredo: string,
): boolean {
  if (!assinatura || !segredo) return false;
  const esperado = createHmac("sha1", segredo).update(corpoBruto).digest("hex");
  const a = Buffer.from(esperado);
  const b = Buffer.from(assinatura.trim().toLowerCase());
  return a.length === b.length && timingSafeEqual(a, b);
}
