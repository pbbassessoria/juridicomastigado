import type { Metadata } from "next";
import Link from "next/link";
import AreaShell from "../../components/AreaShell";
import Contagem from "../../components/Contagem";
import { emailDaSessao } from "../../lib/sessao";
import { lerPerfil } from "../../lib/perfis";
import { carreiraPorId, rotuloUf } from "../../data/concursos";

export const metadata: Metadata = { title: "Escolha sua área | Jurídico Mastigado", robots: { index: false } };

export default async function Page() {
  const perfil = await lerPerfil(await emailDaSessao());
  const meu = perfil.concurso;
  const carreira = meu ? carreiraPorId(meu.carreira) : undefined;

  return (
    <AreaShell>
      <img className="hub-capi" src="/landing/capi-avatar.png" alt="Capi, a capivara mascote" />
      <h1>O que você vai estudar?</h1>
      <p className="hub-sub">Escolha a sua área. Dá para trocar quando quiser.</p>

      {meu && carreira && (
        <Link className="hub-card destaque" href={`/questoes/concursos/${carreira.id}`}>
          <span className="hub-ico">{carreira.icone}</span>
          <span className="hub-txt">
            <b>Continuar: {carreira.nome}</b>
            <small>
              {rotuloUf(meu.uf)} · {meu.cargo}
            </small>
          </span>
          <span className="hub-seta">→</span>
        </Link>
      )}

      <Link className="hub-card" href="/questoes/oab">
        <span className="hub-ico">⚖️</span>
        <span className="hub-txt">
          <b>OAB</b>
          <small>1ª fase do Exame de Ordem</small>
        </span>
        <span className="hub-seta">→</span>
      </Link>
      <Link className="hub-card" href="/questoes/concursos">
        <span className="hub-ico">🛡️</span>
        <span className="hub-txt">
          <b>Concursos</b>
          <small>Polícia Penal, Polícia Civil, Brigada Militar e mais</small>
        </span>
        <span className="hub-seta">→</span>
      </Link>

      <Contagem data={perfil.oab?.dataProva} />
    </AreaShell>
  );
}
