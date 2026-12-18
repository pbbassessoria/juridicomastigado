import { promises as fs } from "node:fs";
import path from "node:path";

/**
 * Preferências de cada membro (área escolhida, concurso, data da prova), em arquivo JSON.
 * Mesma ressalva de membros.ts: o arquivo precisa ficar em disco que sobreviva aos deploys.
 * Por padrão fica ao lado do arquivo de membros. Defina PERFIS_ARQUIVO para mudar.
 */
export type PerfilConcurso = {
  carreira: string;
  uf: string;
  cargo: string;
  dataProva?: string;
  foco: string[];
};

export type Perfil = {
  oab?: { dataProva?: string };
  concurso?: PerfilConcurso;
};

type Base = Record<string, Perfil>;

const arquivo = () =>
  process.env.PERFIS_ARQUIVO ||
  path.join(
    path.dirname(process.env.MEMBROS_ARQUIVO || path.join(process.cwd(), ".data", "membros.json")),
    "perfis.json",
  );

let fila: Promise<unknown> = Promise.resolve();

async function ler(): Promise<Base> {
  try {
    return JSON.parse(await fs.readFile(arquivo(), "utf8")) as Base;
  } catch {
    return {};
  }
}

export async function lerPerfil(email: string): Promise<Perfil> {
  return (await ler())[email] ?? {};
}

export function salvarPerfil(email: string, alterar: (p: Perfil) => Perfil): Promise<void> {
  const p = fila.then(async () => {
    const b = await ler();
    b[email] = alterar(b[email] ?? {});
    const f = arquivo();
    await fs.mkdir(path.dirname(f), { recursive: true });
    await fs.writeFile(f + ".tmp", JSON.stringify(b, null, 2));
    await fs.rename(f + ".tmp", f);
  });
  fila = p.catch(() => undefined);
  return p;
}
