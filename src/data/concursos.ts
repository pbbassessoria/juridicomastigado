/**
 * Catálogo de carreiras para a área de Concursos.
 * As matérias são as TÍPICAS de cada carreira: o edital de cada concurso manda.
 * Os cargos variam entre estados e bancas; "Outro cargo" cobre o que não estiver aqui.
 */

export const UFS = [
  "AC", "AL", "AP", "AM", "BA", "CE", "DF", "ES", "GO", "MA", "MT", "MS", "MG", "PA",
  "PB", "PR", "PE", "PI", "RJ", "RN", "RS", "RO", "RR", "SC", "SP", "SE", "TO",
] as const;

/** "BR" = concurso federal (sem estado). */
export const rotuloUf = (uf: string) => (uf === "BR" ? "Federal" : uf);

export type Carreira = {
  id: string;
  nome: string;
  icone: string;
  resumo: string;
  ufs: string[];
  cargos: string[];
  materias: string[];
};

const base = [
  "Língua Portuguesa",
  "Raciocínio Lógico",
  "Informática",
  "Direito Constitucional",
  "Direito Administrativo",
  "Direito Penal",
  "Direito Processual Penal",
  "Legislação Penal Especial",
  "Direitos Humanos",
];

const todosUfs = [...UFS];
const comFederal = ["BR", ...UFS];

export const CARREIRAS: Carreira[] = [
  {
    id: "policia-penal",
    nome: "Polícia Penal",
    icone: "🔒",
    resumo: "Sistema prisional estadual e federal.",
    ufs: comFederal,
    cargos: ["Policial Penal", "Outro cargo"],
    materias: [...base, "Lei de Execução Penal", "Legislação institucional"],
  },
  {
    id: "policia-civil",
    nome: "Polícia Civil",
    icone: "🕵️",
    resumo: "Investigador, escrivão, inspetor, delegado e outros.",
    ufs: todosUfs,
    cargos: ["Investigador de Polícia", "Escrivão de Polícia", "Inspetor", "Agente de Polícia", "Delegado de Polícia", "Perito", "Outro cargo"],
    materias: [...base, "Criminologia", "Legislação institucional"],
  },
  {
    id: "brigada-militar",
    nome: "Brigada Militar (RS)",
    icone: "🛡️",
    resumo: "Polícia Militar do Rio Grande do Sul.",
    ufs: ["RS"],
    cargos: ["Soldado", "Oficial", "Outro cargo"],
    materias: [
      "Língua Portuguesa",
      "Matemática / Raciocínio Lógico",
      "Direito Constitucional",
      "Direito Penal",
      "Direito Processual Penal",
      "Direito Penal Militar",
      "Direitos Humanos",
      "Legislação institucional",
      "Conhecimentos gerais e atualidades",
    ],
  },
  {
    id: "policia-militar",
    nome: "Polícia Militar (outros estados)",
    icone: "🎖️",
    resumo: "PM dos demais estados.",
    ufs: UFS.filter((u) => u !== "RS"),
    cargos: ["Soldado", "Oficial", "Outro cargo"],
    materias: [
      "Língua Portuguesa",
      "Matemática / Raciocínio Lógico",
      "Direito Constitucional",
      "Direito Penal",
      "Direito Processual Penal",
      "Direito Penal Militar",
      "Direitos Humanos",
      "Legislação institucional",
      "Conhecimentos gerais e atualidades",
    ],
  },
  {
    id: "policia-federal",
    nome: "Polícia Federal",
    icone: "🛂",
    resumo: "Agente, escrivão, papiloscopista, delegado e perito.",
    ufs: ["BR"],
    cargos: ["Agente", "Escrivão", "Papiloscopista", "Delegado", "Perito", "Outro cargo"],
    materias: base,
  },
  {
    id: "prf",
    nome: "Polícia Rodoviária Federal",
    icone: "🚓",
    resumo: "Policial rodoviário federal.",
    ufs: ["BR"],
    cargos: ["Policial Rodoviário Federal"],
    materias: [...base, "Legislação de trânsito", "Ética no serviço público"],
  },
  {
    id: "bombeiros",
    nome: "Corpo de Bombeiros",
    icone: "🚒",
    resumo: "Bombeiro militar, soldado e oficial.",
    ufs: todosUfs,
    cargos: ["Soldado", "Oficial", "Outro cargo"],
    materias: [
      "Língua Portuguesa",
      "Matemática / Raciocínio Lógico",
      "Direito Constitucional",
      "Direito Administrativo",
      "Direitos Humanos",
      "Legislação institucional",
      "Conhecimentos gerais e atualidades",
    ],
  },
  {
    id: "guarda-municipal",
    nome: "Guarda Municipal",
    icone: "🏙️",
    resumo: "Guardas municipais (escolha o estado do município).",
    ufs: todosUfs,
    cargos: ["Guarda Municipal", "Outro cargo"],
    materias: [
      "Língua Portuguesa",
      "Matemática / Raciocínio Lógico",
      "Direito Constitucional",
      "Direito Administrativo",
      "Direito Penal",
      "Direito Processual Penal",
      "Direitos Humanos",
      "Legislação municipal",
    ],
  },
  {
    id: "tribunais",
    nome: "Tribunais (TJ, TRF, TRT, TRE)",
    icone: "⚖️",
    resumo: "Técnico, analista e oficial de justiça.",
    ufs: comFederal,
    cargos: ["Técnico Judiciário", "Analista Judiciário", "Oficial de Justiça", "Outro cargo"],
    materias: [
      "Língua Portuguesa",
      "Raciocínio Lógico",
      "Informática",
      "Direito Constitucional",
      "Direito Administrativo",
      "Direito Civil",
      "Direito Processual Civil",
      "Direito Penal",
      "Direito Processual Penal",
      "Legislação institucional",
    ],
  },
];

export const carreiraPorId = (id: string) => CARREIRAS.find((c) => c.id === id);

/** Matérias da 1ª fase da OAB. */
export const MATERIAS_OAB = [
  "Ética Profissional",
  "Direito Constitucional",
  "Direito Civil",
  "Direito Processual Civil",
  "Direito Penal",
  "Direito Processual Penal",
  "Direito Tributário",
  "Direito Administrativo",
  "Direito do Trabalho",
  "Direito Processual do Trabalho",
  "Direito Empresarial",
  "Filosofia do Direito",
  "Direitos Humanos",
  "Direito Eleitoral",
  "Direito Internacional",
  "Direito Financeiro",
  "Direito do Consumidor",
  "ECA",
  "Direito Ambiental",
  "Direito Previdenciário",
];
