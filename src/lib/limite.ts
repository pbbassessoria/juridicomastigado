// Limite simples em memória: no máximo 5 pedidos por chave em 15 minutos.
const marcas = new Map<string, number[]>();
export function dentroDoLimite(chave: string, max = 5, janelaMs = 15 * 60_000): boolean {
  const agora = Date.now();
  const v = (marcas.get(chave) ?? []).filter((t) => agora - t < janelaMs);
  if (v.length >= max) { marcas.set(chave, v); return false; }
  v.push(agora); marcas.set(chave, v);
  return true;
}
