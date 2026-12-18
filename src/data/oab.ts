import e41 from "./oab/exame-41.json";
import e42 from "./oab/exame-42.json";
import e43 from "./oab/exame-43.json";
import e44 from "./oab/exame-44.json";
import e45 from "./oab/exame-45.json";
import e46 from "./oab/exame-46.json";
import e47 from "./oab/exame-47.json";
import expl41 from "./oab/explicacoes/exame-41.json";
import expl42 from "./oab/explicacoes/exame-42.json";
import expl43 from "./oab/explicacoes/exame-43.json";
import expl44 from "./oab/explicacoes/exame-44.json";
import expl45 from "./oab/explicacoes/exame-45.json";
import expl46 from "./oab/explicacoes/exame-46.json";
import expl47 from "./oab/explicacoes/exame-47.json";
import type { Alternativa, Questao } from "./questoes";

/**
 * Banco da 1ª fase do Exame de Ordem (41º ao 47º), extraído das provas e dos gabaritos
 * definitivos divulgados. A disciplina vem da posição da questão na prova (estrutura fixa
 * da FGV) e precisa de conferência. Os exames 42 e 45 foram lidos por OCR: revisar o texto.
 */
type Bruta = {
  id: string;
  exame: number;
  numero: number;
  data: string;
  disciplina: string;
  enunciado: string;
  alternativas: Record<"A" | "B" | "C" | "D", string>;
  gabarito: "A" | "B" | "C" | "D" | null;
  anulada: boolean;
  fonteOcr: boolean;
};

const TODAS = [...e41, ...e42, ...e43, ...e44, ...e45, ...e46, ...e47] as Bruta[];

export const EXAMES_OAB = [41, 42, 43, 44, 45, 46, 47];

/** Questões que podem ser servidas (sem as anuladas e sem gabarito). */
const validas = () => TODAS.filter((q) => !q.anulada && q.gabarito);

export function disciplinasOab(): { nome: string; total: number }[] {
  const c = new Map<string, number>();
  for (const q of validas()) c.set(q.disciplina, (c.get(q.disciplina) ?? 0) + 1);
  return [...c.entries()].map(([nome, total]) => ({ nome, total })).sort((a, b) => b.total - a.total || a.nome.localeCompare(b.nome));
}

export const totalOab = () => validas().length;

export function sortearOab(filtro: { disciplina?: string; exame?: number }, quantas = 10): Questao[] {
  const pool = validas().filter(
    (q) => (!filtro.disciplina || q.disciplina === filtro.disciplina) && (!filtro.exame || q.exame === filtro.exame),
  );
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, quantas).map(paraQuestao);
}

type Explicacao = { resumo: string; fundamento: string[]; alts: Record<string, string> };
const EXPLICACOES = Object.assign({}, expl41, expl42, expl43, expl44, expl45, expl46, expl47) as Record<string, Explicacao>;

function paraQuestao(q: Bruta): Questao {
  const ex = EXPLICACOES[q.id];
  const letras = ["A", "B", "C", "D"] as const;
  const alternativas: Alternativa[] = letras.map((l) => ({
    letra: l,
    texto: q.alternativas[l],
    correta: l === q.gabarito,
    explicacao: ex?.alts[l],
  }));
  return {
    id: q.id,
    disciplina: q.disciplina,
    origem: `${q.exame}º Exame de Ordem · questão ${q.numero}`,
    enunciado: q.enunciado,
    alternativas,
    resumo: ex?.resumo,
    fundamento: ex?.fundamento?.length ? ex.fundamento : undefined,
  };
}
