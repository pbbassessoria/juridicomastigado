/** Hoje, no fuso de Brasília, como AAAA-MM-DD. */
export function hojeBR(): string {
  return new Date().toLocaleDateString("sv-SE", { timeZone: "America/Sao_Paulo" });
}

/** Aceita só uma data real no formato AAAA-MM-DD, de ontem até 5 anos à frente. */
export function dataValida(v: unknown): string | undefined {
  if (typeof v !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(v)) return undefined;
  const t = Date.parse(`${v}T00:00:00Z`);
  if (Number.isNaN(t) || new Date(t).toISOString().slice(0, 10) !== v) return undefined;
  const h = Date.parse(`${hojeBR()}T00:00:00Z`);
  const dias = Math.round((t - h) / 86_400_000);
  return dias >= -1 && dias <= 365 * 5 ? v : undefined;
}

/** Dias que faltam até a data (negativo se já passou). */
export function diasAte(v: string): number {
  return Math.round((Date.parse(`${v}T00:00:00Z`) - Date.parse(`${hojeBR()}T00:00:00Z`)) / 86_400_000);
}

export function formatarData(v: string): string {
  const [a, m, d] = v.split("-");
  return `${d}/${m}/${a}`;
}
