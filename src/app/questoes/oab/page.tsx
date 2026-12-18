import type { Metadata } from "next";
import Link from "next/link";
import AreaShell from "../../../components/AreaShell";
import Contagem from "../../../components/Contagem";
import { emailDaSessao } from "../../../lib/sessao";
import { lerPerfil } from "../../../lib/perfis";
import { MATERIAS_OAB } from "../../../data/concursos";

export const metadata: Metadata = { title: "OAB | Jurídico Mastigado", robots: { index: false } };

export default async function Page() {
  const perfil = await lerPerfil(await emailDaSessao());
  const data = perfil.oab?.dataProva;

  return (
    <AreaShell voltar={{ href: "/questoes", rotulo: "Escolher outra área" }}>
      <h1>OAB · 1ª fase</h1>
      <Contagem data={data} />

      <Link className="pg-btn hub-cta" href="/questoes/resolver">
        Resolver questões
      </Link>

      <h2>Matérias</h2>
      <ul className="hub-chips">
        {MATERIAS_OAB.map((m) => (
          <li key={m}>{m}</li>
        ))}
      </ul>

      <h2>Data da sua prova</h2>
      <form className="hub-form" method="post" action="/api/perfil">
        <input type="hidden" name="tipo" value="oab" />
        <label>
          Quando é o seu exame? <small>(opcional)</small>
          <input type="date" name="dataProva" defaultValue={data ?? ""} />
        </label>
        <button className="pg-btn" type="submit">Salvar data</button>
      </form>
    </AreaShell>
  );
}
