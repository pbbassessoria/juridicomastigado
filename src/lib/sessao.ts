import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { COOKIE, lerSessao } from "./auth";

/** E-mail do membro logado. O layout de /questoes já barra quem não tem acesso. */
export async function emailDaSessao(): Promise<string> {
  const email = lerSessao((await cookies()).get(COOKIE)?.value);
  if (!email) redirect("/entrar");
  return email;
}
