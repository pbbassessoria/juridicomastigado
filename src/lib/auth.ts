import { createHmac, timingSafeEqual } from "node:crypto";

export const COOKIE = "jm_sessao";
const LINK_TTL = 15 * 60; // 15 minutos
const SESSAO_TTL = 30 * 24 * 3600; // 30 dias

function secret(): string {
  const s = process.env.AUTH_SECRET;
  if (s && s.length >= 32) return s;
  if (process.env.NODE_ENV === "production") {
    throw new Error("AUTH_SECRET ausente ou curto (mínimo 32 caracteres).");
  }
  return "segredo-somente-para-desenvolvimento-local-0000";
}

const b64 = (t: string) => Buffer.from(t).toString("base64url");
const mac = (t: string) => createHmac("sha256", secret()).update(t).digest("base64url");

type Payload = { e: string; t: "link" | "sessao"; x: number };

function assinar(email: string, t: Payload["t"], ttl: number): string {
  const corpo = b64(JSON.stringify({ e: email, t, x: Math.floor(Date.now() / 1000) + ttl } satisfies Payload));
  return `${corpo}.${mac(corpo)}`;
}

function verificar(token: string | undefined, t: Payload["t"]): string | null {
  if (!token) return null;
  const [corpo, assinatura] = token.split(".");
  if (!corpo || !assinatura) return null;
  const esperado = Buffer.from(mac(corpo));
  const recebido = Buffer.from(assinatura);
  if (esperado.length !== recebido.length || !timingSafeEqual(esperado, recebido)) return null;
  try {
    const p = JSON.parse(Buffer.from(corpo, "base64url").toString()) as Payload;
    if (p.t !== t || p.x < Date.now() / 1000) return null;
    return p.e;
  } catch {
    return null;
  }
}

export const criarLink = (email: string) => assinar(email, "link", LINK_TTL);
export const lerLink = (token: string | undefined) => verificar(token, "link");
export const criarSessao = (email: string) => assinar(email, "sessao", SESSAO_TTL);
export const lerSessao = (token: string | undefined) => verificar(token, "sessao");
export const SESSAO_SEGUNDOS = SESSAO_TTL;

export const normalizarEmail = (e: unknown): string | null => {
  if (typeof e !== "string") return null;
  const v = e.trim().toLowerCase();
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) && v.length <= 254 ? v : null;
};
