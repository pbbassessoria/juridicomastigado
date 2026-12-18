import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { COOKIE, lerSessao } from "../../lib/auth";
import { ehMembro } from "../../lib/membros";
import "../paginas.css";

export const dynamic = "force-dynamic";

// Só entra quem tem sessão válida E continua como membro (reembolso derruba o acesso).
export default async function Layout({ children }: { children: React.ReactNode }) {
  const email = lerSessao((await cookies()).get(COOKIE)?.value);
  if (!email || !(await ehMembro(email))) redirect("/entrar");
  return (
    <>
      <div className="pg-bar">
        <a href="/questoes">Início</a>
        <span>{email}</span>
        <form action="/api/auth/sair" method="post"><button type="submit">Sair</button></form>
      </div>
      {children}
    </>
  );
}
