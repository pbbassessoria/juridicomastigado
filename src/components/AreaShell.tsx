import Link from "next/link";
import { fontClasses } from "./landing/fonts";
import "../app/paginas.css";

export default function AreaShell({
  children,
  voltar,
}: {
  children: React.ReactNode;
  voltar?: { href: string; rotulo: string };
}) {
  return (
    <div className={`${fontClasses} pg-wrap hub-wrap`}>
      <div className="hub">
        {voltar && (
          <Link className="hub-voltar" href={voltar.href}>
            ← {voltar.rotulo}
          </Link>
        )}
        {children}
      </div>
    </div>
  );
}
