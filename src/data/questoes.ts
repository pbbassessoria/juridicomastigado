export type Alternativa = {
  letra: "A" | "B" | "C" | "D";
  texto: string;
  correta: boolean;
  /** Por que esta alternativa está certa ou errada. Falta nas questões ainda sem explicação. */
  explicacao?: string;
};

export type Questao = {
  id: string;
  disciplina: string;
  tema?: string;
  /** De onde veio a questão (ex.: "44º Exame de Ordem · questão 12"). Falta nas de exemplo. */
  origem?: string;
  enunciado: string;
  alternativas: Alternativa[];
  /** A resposta em uma frase. */
  resumo?: string;
  /** Dispositivos legais e súmulas citados. */
  fundamento?: string[];
  /** Áudio pré-gerado (mp3) da fala da capivara para o erro. Se faltar, usa a voz do aparelho. */
  audioErro?: string;
};

/**
 * QUESTÕES DE EXEMPLO.
 * Texto original, escrito para o protótipo. Não são questões da FGV.
 * O conteúdo jurídico deve ser conferido pela advogada antes de ir ao ar.
 */
export const questoes: Questao[] = [
  {
    id: "ex-consumidor-1",
    disciplina: "Consumidor",
    tema: "Vício do produto",
    enunciado:
      "Marina comprou um notebook em uma loja virtual. Três dias após a entrega, o aparelho deixou de ligar por defeito de fabricação. Ela reclamou ao fornecedor, que não sanou o vício no prazo de 30 dias. Com base no Código de Defesa do Consumidor, assinale a opção correta.",
    alternativas: [
      {
        letra: "A",
        texto:
          "Marina só poderá exigir a substituição do produto, pois a restituição da quantia paga depende de decisão judicial.",
        correta: false,
        explicacao:
          "Errada. A escolha é de Marina. Não sanado o vício em 30 dias, o consumidor pode exigir, à sua escolha, a substituição do produto, a restituição imediata da quantia paga ou o abatimento proporcional do preço. Não é preciso ir ao Judiciário para isso.",
      },
      {
        letra: "B",
        texto:
          "Marina poderá exigir, à sua escolha, a substituição do produto, a restituição imediata da quantia paga ou o abatimento proporcional do preço.",
        correta: true,
        explicacao:
          "Certa. É a literalidade do art. 18, § 1º, do CDC: vencido o prazo de 30 dias sem que o vício seja sanado, abre-se ao consumidor a opção entre as três soluções, e quem escolhe é ele.",
      },
      {
        letra: "C",
        texto:
          "Marina perdeu o direito de reclamar, pois o prazo de 30 dias é decadencial e já se esgotou.",
        correta: false,
        explicacao:
          "Errada. Os 30 dias do art. 18 são o prazo que o fornecedor tem para sanar o vício, e não o prazo para o consumidor reclamar. Para bens duráveis, o consumidor tem 90 dias para reclamar (art. 26, II), contados da entrega, e a reclamação feita suspende esse prazo até a resposta negativa (art. 26, § 2º, I).",
      },
      {
        letra: "D",
        texto:
          "Marina precisará provar a culpa do fabricante, pois a responsabilidade por vício do produto é subjetiva.",
        correta: false,
        explicacao:
          "Errada. A responsabilidade pelo vício do produto é objetiva e solidária entre os fornecedores da cadeia (art. 18, caput). O consumidor não precisa provar culpa.",
      },
    ],
    resumo:
      "Vício não sanado em 30 dias: o consumidor escolhe entre substituição, restituição ou abatimento.",
    fundamento: ["CDC, art. 18, caput e § 1º", "CDC, art. 26, II e § 2º, I"],
  },
  {
    id: "ex-constitucional-1",
    disciplina: "Constitucional",
    tema: "Mandado de segurança coletivo",
    enunciado:
      "A Associação dos Moradores do Bairro Alto, constituída e em funcionamento há oito meses, pretende impetrar mandado de segurança coletivo para defender direito líquido e certo de seus associados contra ato ilegal de autoridade municipal. Sobre a legitimidade da associação, assinale a opção correta.",
    alternativas: [
      {
        letra: "A",
        texto:
          "A associação tem legitimidade, pois não se exige tempo mínimo de constituição para impetrar mandado de segurança coletivo.",
        correta: false,
        explicacao:
          "Errada. Há exigência de tempo: a associação precisa estar legalmente constituída e em funcionamento há pelo menos um ano (art. 5º, LXX, b, da CF).",
      },
      {
        letra: "B",
        texto:
          "A associação não tem legitimidade, pois deve estar legalmente constituída e em funcionamento há pelo menos um ano.",
        correta: true,
        explicacao:
          "Certa. O art. 5º, LXX, b, da CF exige que a associação esteja legalmente constituída e em funcionamento há pelo menos um ano. Com oito meses, ela ainda não preenche o requisito.",
      },
      {
        letra: "C",
        texto:
          "A associação tem legitimidade, desde que apresente autorização expressa de cada um dos associados.",
        correta: false,
        explicacao:
          "Errada. Quando a associação atua como substituta processual no mandado de segurança coletivo, não precisa de autorização dos associados (Súmula 629 do STF). E o problema aqui é outro: o tempo de funcionamento.",
      },
      {
        letra: "D",
        texto:
          "A associação não tem legitimidade, pois o mandado de segurança coletivo só pode ser impetrado por partido político com representação no Congresso Nacional.",
        correta: false,
        explicacao:
          "Errada. O partido político com representação no Congresso é um dos legitimados (art. 5º, LXX, a, da CF), mas não o único. Organização sindical, entidade de classe e associação também podem impetrar, cada uma nas condições da Constituição.",
      },
    ],
    resumo:
      "Associação precisa de pelo menos 1 ano de constituição e funcionamento para impetrar MS coletivo.",
    fundamento: [
      "CF, art. 5º, LXX, a e b",
      "Súmula 629 do STF",
      "Lei 12.016/2009, art. 21",
    ],
  },
  {
    id: "ex-penal-1",
    disciplina: "Penal",
    tema: "Arrependimento posterior",
    enunciado:
      "Pedro subtraiu, sem violência ou grave ameaça, um celular de uma loja e saiu do local com o aparelho. Dois dias depois, antes de a denúncia ser recebida, devolveu o celular espontaneamente ao dono. Sobre a situação de Pedro, assinale a opção correta.",
    alternativas: [
      {
        letra: "A",
        texto: "A devolução extingue a punibilidade do crime de furto.",
        correta: false,
        explicacao:
          "Errada. Em regra, a devolução da coisa não extingue a punibilidade. Ela gera uma causa de diminuição de pena (art. 16 do CP).",
      },
      {
        letra: "B",
        texto:
          "Pedro responde pelo furto consumado, com pena reduzida de um a dois terços pelo arrependimento posterior.",
        correta: true,
        explicacao:
          "Certa. O crime se consumou com a subtração. Como foi cometido sem violência ou grave ameaça e a coisa foi restituída voluntariamente antes do recebimento da denúncia, aplica-se o art. 16 do CP: redução de pena de um a dois terços.",
      },
      {
        letra: "C",
        texto:
          "Pedro desistiu voluntariamente, e por isso só responde pelos atos já praticados.",
        correta: false,
        explicacao:
          "Errada. A desistência voluntária (art. 15 do CP) acontece antes da consumação. Aqui o furto já estava consumado quando Pedro devolveu o aparelho.",
      },
      {
        letra: "D",
        texto:
          "Houve arrependimento eficaz, o que afasta a tipicidade da conduta.",
        correta: false,
        explicacao:
          "Errada. O arrependimento eficaz (art. 15 do CP) também pressupõe um crime ainda não consumado, em que o agente impede o resultado. Com o furto consumado, o instituto aplicável é o arrependimento posterior.",
      },
    ],
    resumo:
      "Crime consumado e coisa devolvida antes da denúncia, sem violência: arrependimento posterior reduz a pena.",
    fundamento: ["CP, art. 16", "CP, art. 15 (para diferenciar)"],
  },
];
