import type { Metadata } from "next";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import PaginaSimples from "../../components/PaginaSimples";
import FormEntrar from "./FormEntrar";
import { COOKIE, lerSessao } from "../../lib/auth";
import { CHECKOUT_URL } from "../../config";

export const metadata: Metadata = { title: "Entrar | Jurídico Mastigado", robots: { index: false } };

export default async function Entrar({ searchParams }: { searchParams: Promise<{ erro?: string }> }) {
  const { erro } = await searchParams;
  if (lerSessao((await cookies()).get(COOKIE)?.value)) redirect("/questoes");
  return (
    <PaginaSimples>
      <img className="capi" src="/landing/capi-avatar.png" alt="Capi, a capivara mascote" />
      <h1>Área do membro</h1>
      <p>Digite o e-mail usado na compra. Enviamos um link para você entrar, sem senha.</p>
      {erro && <div className="pg-msg err" role="alert">Esse link expirou ou não é válido. Peça um novo abaixo.</div>}
      <FormEntrar />
      <p className="pg-small">Ainda não é membro? <a href={CHECKOUT_URL || "/#comprar"}>Quero meu acesso</a></p>
    </PaginaSimples>
  );
}
