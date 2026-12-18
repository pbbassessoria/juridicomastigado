import type { Metadata } from "next";
import Link from "next/link";
import AreaShell from "../../../components/AreaShell";
import Contagem from "../../../components/Contagem";
import { emailDaSessao } from "../../../lib/sessao";
import { lerPerfil } from "../../../lib/perfis";
import { EXAMES_OAB, disciplinasOab, totalOab } from "../../../data/oab";

export const metadata: Metadata = { title: "OAB | Jurídico Mastigado", robots: { index: false } };

const href = (p: Record<string, string>) => `/questoes/resolver?${new URLSearchParams({ area: "oab", ...p })}`;

export default async function Page() {
  const perfil = await lerPerfil(await emailDaSessao());
  const data = perfil.oab?.dataProva;
  const disciplinas = disciplinasOab();

  return (
    <AreaShell voltar={{ href: "/questoes", rotulo: "Escolher outra área" }}>
      <h1>OAB · 1ª fase</h1>
      <p className="hub-sub">{totalOab()} questões dos exames 41 a 47, com o gabarito definitivo.</p>
      <Contagem data={data} />

      <Link className="pg-btn hub-cta" href={href({})}>
        Rodada mista (10 questões)
      </Link>

      <h2>Por disciplina</h2>
      <ul className="hub-lista">
        {disciplinas.map((d) => (
          <li key={d.nome}>
            <Link href={href({ disc: d.nome })}>
              <span>{d.nome}</span>
              <small>{d.total}</small>
            </Link>
          </li>
        ))}
      </ul>

      <h2>Por exame</h2>
      <ul className="hub-chips">
        {[...EXAMES_OAB].reverse().map((e) => (
          <li key={e}>
            <Link href={href({ exame: String(e) })}>{e}º Exame</Link>
          </li>
        ))}
      </ul>
      <p className="hub-aviso">
        As explicações alternativa por alternativa estão sendo preparadas. Por enquanto, cada
        questão mostra o gabarito definitivo da banca. Questões anuladas ficam de fora.
      </p>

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
