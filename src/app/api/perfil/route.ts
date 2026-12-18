import { NextResponse } from "next/server";
import { COOKIE, lerSessao } from "../../../lib/auth";
import { ehMembro } from "../../../lib/membros";
import { salvarPerfil } from "../../../lib/perfis";
import { dataValida } from "../../../lib/data";
import { carreiraPorId } from "../../../data/concursos";

export const runtime = "nodejs";

function base(req: Request): string {
  return (
    process.env.SITE_URL?.replace(/\/$/, "") ??
    `${req.headers.get("x-forwarded-proto") ?? "https"}://${req.headers.get("x-forwarded-host") ?? req.headers.get("host")}`
  );
}

export async function POST(req: Request) {
  // Só aceita formulários enviados pelo próprio site.
  const origem = req.headers.get("origin");
  const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host");
  if (origem && host) {
    try {
      if (new URL(origem).host !== host) return new NextResponse("origem inválida", { status: 403 });
    } catch {
      return new NextResponse("origem inválida", { status: 403 });
    }
  }

  const cookie = req.headers.get("cookie")?.match(new RegExp(`(?:^|; )${COOKIE}=([^;]+)`))?.[1];
  const email = lerSessao(cookie);
  if (!email || !(await ehMembro(email))) return NextResponse.redirect(`${base(req)}/entrar`, 303);

  const f = await req.formData();
  const tipo = f.get("tipo");

  if (tipo === "oab") {
    const dataProva = dataValida(f.get("dataProva"));
    await salvarPerfil(email, (p) => ({ ...p, oab: { dataProva } }));
    return NextResponse.redirect(`${base(req)}/questoes/oab`, 303);
  }

  if (tipo === "concurso") {
    const c = carreiraPorId(String(f.get("carreira") ?? ""));
    const uf = String(f.get("uf") ?? "");
    const cargo = String(f.get("cargo") ?? "");
    if (!c || !c.ufs.includes(uf) || !c.cargos.includes(cargo)) {
      return NextResponse.redirect(`${base(req)}/questoes/concursos`, 303);
    }
    const foco = f.getAll("foco").map(String).filter((m) => c.materias.includes(m));
    const dataProva = dataValida(f.get("dataProva"));
    await salvarPerfil(email, (p) => ({
      ...p,
      concurso: { carreira: c.id, uf, cargo, dataProva, foco },
    }));
    return NextResponse.redirect(`${base(req)}/questoes/concursos/${c.id}`, 303);
  }

  return NextResponse.redirect(`${base(req)}/questoes`, 303);
}
