import { promises as fs } from "node:fs";
import path from "node:path";

/**
 * Cadastro de membros em arquivo JSON.
 * ATENÇÃO: o arquivo precisa ficar em disco que sobreviva a novos deploys.
 * Defina MEMBROS_ARQUIVO para um caminho persistente. Para produção séria,
 * troque este módulo por um banco (Supabase, MySQL da Hostinger): a interface
 * (ehMembro, liberar, revogar) é a única coisa que o resto do código usa.
 */
type Registro = { liberadoEm: string; expiraEm?: string; origem: string };
type Base = Record<string, Registro>;

const arquivo = () => process.env.MEMBROS_ARQUIVO || path.join(process.cwd(), ".data", "membros.json");
let fila: Promise<unknown> = Promise.resolve();

async function ler(): Promise<Base> {
  try {
    return JSON.parse(await fs.readFile(arquivo(), "utf8")) as Base;
  } catch {
    return {};
  }
}

function alterar(fn: (b: Base) => void): Promise<void> {
  const p = fila.then(async () => {
    const b = await ler();
    fn(b);
    const f = arquivo();
    await fs.mkdir(path.dirname(f), { recursive: true });
    await fs.writeFile(f + ".tmp", JSON.stringify(b, null, 2));
    await fs.rename(f + ".tmp", f);
  });
  fila = p.catch(() => undefined);
  return p;
}

const admins = () =>
  (process.env.ADMIN_EMAILS ?? "").split(",").map((e) => e.trim().toLowerCase()).filter(Boolean);

export async function ehMembro(email: string): Promise<boolean> {
  if (admins().includes(email)) return true;
  const r = (await ler())[email];
  if (!r) return false;
  return !r.expiraEm || new Date(r.expiraEm).getTime() > Date.now();
}

export async function liberar(email: string, origem: string): Promise<void> {
  const meses = Number(process.env.ACESSO_MESES) || 0;
  const agora = new Date();
  const expira = meses ? new Date(agora.getFullYear(), agora.getMonth() + meses, agora.getDate()) : undefined;
  await alterar((b) => {
    b[email] = { liberadoEm: agora.toISOString(), expiraEm: expira?.toISOString(), origem };
  });
}

export async function revogar(email: string): Promise<void> {
  await alterar((b) => { delete b[email]; });
}
