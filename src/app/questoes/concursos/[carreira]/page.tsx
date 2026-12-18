import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import AreaShell from "../../../../components/AreaShell";
import Contagem from "../../../../components/Contagem";
import { emailDaSessao } from "../../../../lib/sessao";
import { lerPerfil } from "../../../../lib/perfis";
import { carreiraPorId, rotuloUf } from "../../../../data/concursos";

export const metadata: Metadata = { title: "Concurso | Jurídico Mastigado", robots: { index: false } };

export default async function Page({
  params,
  searchParams,
}: {
  params: Promise<{ carreira: string }>;
  searchParams: Promise<{ editar?: string }>;
}) {
  const { carreira: id } = await params;
  const { editar } = await searchParams;
  const c = carreiraPorId(id);
  if (!c) notFound();

  const perfil = await lerPerfil(await emailDaSessao());
  const meu = perfil.concurso?.carreira === c.id ? perfil.concurso : undefined;

  // Primeira vez nesta carreira (ou "editar"): mostra o formulário de personalização.
  if (!meu || editar === "1") {
    return (
      <AreaShell voltar={{ href: "/questoes/concursos", rotulo: "Outros concursos" }}>
        <div className="hub-ico grande">{c.icone}</div>
        <h1>{c.nome}</h1>
        <p className="hub-sub">Conte um pouco do seu concurso para personalizarmos o seu estudo.</p>

        <form className="hub-form" method="post" action="/api/perfil">
          <input type="hidden" name="tipo" value="concurso" />
          <input type="hidden" name="carreira" value={c.id} />

          <label>
            Estado
            <select name="uf" required defaultValue={meu?.uf ?? (c.ufs.length === 1 ? c.ufs[0] : "")}>
              {c.ufs.length > 1 && <option value="" disabled>Escolha</option>}
              {c.ufs.map((u) => (
                <option key={u} value={u}>{rotuloUf(u)}</option>
              ))}
            </select>
          </label>

          <label>
            Cargo
            <select name="cargo" required defaultValue={meu?.cargo ?? (c.cargos.length === 1 ? c.cargos[0] : "")}>
              {c.cargos.length > 1 && <option value="" disabled>Escolha</option>}
              {c.cargos.map((x) => (
                <option key={x} value={x}>{x}</option>
              ))}
            </select>
          </label>

          <label>
            Data da prova <small>(opcional, se já souber)</small>
            <input type="date" name="dataProva" defaultValue={meu?.dataProva ?? ""} />
          </label>

          <fieldset>
            <legend>Em quais matérias você sente mais dificuldade?</legend>
            {c.materias.map((m) => (
              <label key={m} className="hub-check">
                <input type="checkbox" name="foco" value={m} defaultChecked={meu?.foco.includes(m)} />
                <span>{m}</span>
              </label>
            ))}
          </fieldset>

          <button className="pg-btn" type="submit">Salvar e continuar</button>
        </form>
      </AreaShell>
    );
  }

  const foco = c.materias.filter((m) => meu.foco.includes(m));
  const demais = c.materias.filter((m) => !meu.foco.includes(m));

  return (
    <AreaShell voltar={{ href: "/questoes", rotulo: "Escolher outra área" }}>
      <div className="hub-ico grande">{c.icone}</div>
      <h1>{c.nome}</h1>
      <p className="hub-sub">
        {rotuloUf(meu.uf)} · {meu.cargo}
      </p>
      <Contagem data={meu.dataProva} />

      <h2>Suas matérias</h2>
      <ul className="hub-materias">
        {[...foco, ...demais].map((m) => (
          <li key={m}>
            <span>{m}</span>
            {meu.foco.includes(m) && <em>seu foco</em>}
            <small>questões em breve</small>
          </li>
        ))}
      </ul>
      <p className="hub-aviso">
        Matérias típicas da carreira. Confira sempre o edital do seu concurso. O banco de
        questões desta carreira está em preparação.
      </p>

      <Link className="pg-btn hub-cta" href="/questoes/resolver">
        Treinar com questões de exemplo
      </Link>
      <Link className="hub-link" href={`/questoes/concursos/${c.id}?editar=1`}>
        Editar meu concurso
      </Link>
    </AreaShell>
  );
}
