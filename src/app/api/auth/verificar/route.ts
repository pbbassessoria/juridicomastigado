import { NextResponse } from "next/server";
import { COOKIE, SESSAO_SEGUNDOS, criarSessao, lerLink } from "../../../../lib/auth";
import { ehMembro } from "../../../../lib/membros";

export const runtime = "nodejs";

export async function GET(req: Request) {
  const url = new URL(req.url);
  const base = process.env.SITE_URL?.replace(/\/$/, "") ?? `${req.headers.get("x-forwarded-proto") ?? url.protocol.replace(":", "")}://${req.headers.get("x-forwarded-host") ?? req.headers.get("host")}`;
  const email = lerLink(url.searchParams.get("token") ?? undefined);
  if (!email || !(await ehMembro(email))) {
    return NextResponse.redirect(`${base}/entrar?erro=link`, 303);
  }
  const res = NextResponse.redirect(`${base}/questoes`, 303);
  res.cookies.set(COOKIE, criarSessao(email), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSAO_SEGUNDOS,
  });
  return res;
}
