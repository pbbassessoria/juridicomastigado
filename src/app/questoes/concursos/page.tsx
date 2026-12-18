import type { Metadata } from "next";
import Link from "next/link";
import AreaShell from "../../../components/AreaShell";
import { CARREIRAS } from "../../../data/concursos";

export const metadata: Metadata = { title: "Concursos | Jurídico Mastigado", robots: { index: false } };

export default function Page() {
  return (
    <AreaShell voltar={{ href: "/questoes", rotulo: "Escolher outra área" }}>
      <h1>Qual concurso você vai fazer?</h1>
      <p className="hub-sub">Vamos personalizar o seu estudo para essa carreira.</p>
      {CARREIRAS.map((c) => (
        <Link key={c.id} className="hub-card" href={`/questoes/concursos/${c.id}`}>
          <span className="hub-ico">{c.icone}</span>
          <span className="hub-txt">
            <b>{c.nome}</b>
            <small>{c.resumo}</small>
          </span>
          <span className="hub-seta">→</span>
        </Link>
      ))}
      <p className="hub-aviso">Não achou o seu concurso? Mais carreiras entram em breve.</p>
    </AreaShell>
  );
}
