import { NextResponse } from "next/server";
import { COOKIE } from "../../../../lib/auth";

export const runtime = "nodejs";

export async function POST(req: Request) {
  const base = process.env.SITE_URL?.replace(/\/$/, "") ?? `${req.headers.get("x-forwarded-proto") ?? "https"}://${req.headers.get("x-forwarded-host") ?? req.headers.get("host")}`;
  const res = NextResponse.redirect(`${base}/`, 303);
  res.cookies.set(COOKIE, "", { path: "/", maxAge: 0 });
  return res;
}
