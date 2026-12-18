import Link from "next/link";
import { fontClasses } from "./landing/fonts";
import "../app/paginas.css";

export default function PaginaSimples({ children, doc = false }: { children: React.ReactNode; doc?: boolean }) {
  return (
    <div className={`${fontClasses} pg-wrap`}>
      <div className="pg-top">
        <Link href="/"><img src="/landing/logo.png" alt="Jurídico Mastigado" /></Link>
        <Link href="/">← Voltar ao início</Link>
      </div>
      <div className={`pg-card${doc ? " doc" : ""}`}>{children}</div>
    </div>
  );
}
