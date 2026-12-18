import type { Metadata } from "next";
import Resolver from "../../../components/Resolver";
import { EXAMES_OAB, disciplinasOab, sortearOab } from "../../../data/oab";

export const metadata: Metadata = { title: "Questões | Jurídico Mastigado", robots: { index: false } };
export const dynamic = "force-dynamic";

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ area?: string; disc?: string; exame?: string }>;
}) {
  const { area, disc, exame } = await searchParams;

  if (area !== "oab") return <Resolver />; // questões de exemplo (usadas por Concursos por enquanto)

  const disciplina = disciplinasOab().some((d) => d.nome === disc) ? disc : undefined;
  const nExame = Number(exame);
  const filtro = { disciplina, exame: EXAMES_OAB.includes(nExame) ? nExame : undefined };
  const q = new URLSearchParams({ area: "oab" });
  if (filtro.disciplina) q.set("disc", filtro.disciplina);
  if (filtro.exame) q.set("exame", String(filtro.exame));

  return <Resolver questoes={sortearOab(filtro, 10)} novaRodadaHref={`/questoes/resolver?${q}`} />;
}
