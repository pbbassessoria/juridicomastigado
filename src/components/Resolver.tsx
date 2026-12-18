"use client";

import { useEffect, useRef, useState } from "react";
import { questoes as exemplos, type Alternativa, type Questao } from "../data/questoes";

type Confianca = "certeza" | "duvida" | "chute";

type Tentativa = {
  questaoId: string;
  marcada: string;
  correta: boolean;
  riscadas: string[];
  riscouACerta: boolean;
  confianca: Confianca;
};

const CONFIANCA: { valor: Confianca; rotulo: string; emoji: string }[] = [
  { valor: "certeza", rotulo: "Certeza", emoji: "💪" },
  { valor: "duvida", rotulo: "Dúvida", emoji: "🤔" },
  { valor: "chute", rotulo: "Chute", emoji: "🎲" },
];

function Tesoura({ ativa }: { ativa: boolean }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke={ativa ? "#E8590C" : "currentColor"}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="6" cy="6" r="3" />
      <circle cx="6" cy="18" r="3" />
      <path d="M20 4 8.12 15.88" />
      <path d="M14.47 14.48 20 20" />
      <path d="M8.12 8.12 12 12" />
    </svg>
  );
}

function leituraDaConfianca(acertou: boolean, c: Confianca): string {
  if (acertou && c === "certeza")
    return "Acertou com certeza. Esse tema está firme.";
  if (acertou && c === "duvida")
    return "Acertou, mas com dúvida. Leia o fundamento para transformar isso em certeza.";
  if (acertou && c === "chute")
    return "Acertou no chute. Vale estudar o fundamento, porque na prova isso pode virar erro.";
  if (!acertou && c === "certeza")
    return "Errou com certeza. É o erro mais perigoso, porque você não ia revisar por conta própria. Dê atenção especial a esse tema.";
  if (!acertou && c === "duvida")
    return "Errou com dúvida. Você já desconfiava, e a explicação abaixo fecha essa lacuna.";
  return "Errou no chute. Sem problema, ainda não é um tema que você domina.";
}

/** Troca abreviações por palavras, para a voz ler direito. */
function paraFala(t: string): string {
  return t
    .replace(/\barts\./g, "artigos")
    .replace(/\bart\./g, "artigo")
    .replace(/p\. único/g, "parágrafo único")
    .replace(/§/g, "parágrafo")
    .replace(/\bCDC\b/g, "Código de Defesa do Consumidor")
    .replace(/\bCF\b/g, "Constituição Federal")
    .replace(/\bCP\b/g, "Código Penal")
    .replace(/\bCC\b/g, "Código Civil")
    .replace(/\bSTF\b/g, "S T F");
}

function aberturaDaCapivara(c: Confianca): string {
  if (c === "certeza")
    return "Eita, você tinha certeza, né? Esse é o erro que mais ensina. Respira que a gente mastiga isso juntos.";
  if (c === "duvida")
    return "Você desconfiou, e fez bem em desconfiar. Vamos mastigar isso com calma.";
  return "Sem pressa. Chute errado também é aprendizado. Vamos mastigar isso.";
}

function roteiroDeFala(
  q: Questao,
  marcada: Alternativa,
  certa: Alternativa,
  c: Confianca,
): string {
  const explicacaoMarcada = (marcada.explicacao ?? "").replace(/^Errada\.\s*/, "");
  return paraFala(
    [
      aberturaDaCapivara(c),
      `Você marcou a ${marcada.letra}.`,
      explicacaoMarcada,
      `A certa é a ${certa.letra}.`,
      q.resumo ?? "",
    ]
      .filter(Boolean)
      .join(" "),
  );
}

export default function Resolver({
  questoes: recebidas,
  novaRodadaHref,
}: {
  questoes?: Questao[];
  novaRodadaHref?: string;
}) {
  const questoes = recebidas && recebidas.length > 0 ? recebidas : exemplos;
  const [idx, setIdx] = useState(0);
  const [riscadas, setRiscadas] = useState<string[]>([]);
  const [marcada, setMarcada] = useState<string | null>(null);
  const [confianca, setConfianca] = useState<Confianca | null>(null);
  const [respondida, setRespondida] = useState(false);
  const [abertas, setAbertas] = useState<string[]>([]);
  const [reportadas, setReportadas] = useState<string[]>([]);
  const [tentativas, setTentativas] = useState<Tentativa[]>([]);
  const [dicaAoRiscar, setDicaAoRiscar] = useState(true);
  const [aviso, setAviso] = useState<{ texto: string; tom: "ok" | "alerta" } | null>(
    null,
  );
  const [fim, setFim] = useState(false);
  const [vozAtiva, setVozAtiva] = useState(true);
  const [falando, setFalando] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  function parar() {
    if (typeof window === "undefined") return;
    window.speechSynthesis?.cancel();
    audioRef.current?.pause();
    audioRef.current = null;
    setFalando(false);
  }

  function falar(texto: string, audioUrl?: string) {
    if (typeof window === "undefined") return;
    parar();
    if (audioUrl) {
      const a = new Audio(audioUrl);
      audioRef.current = a;
      a.onplay = () => setFalando(true);
      a.onended = a.onerror = a.onpause = () => setFalando(false);
      a.play().catch(() => setFalando(false));
      return;
    }
    if (!("speechSynthesis" in window)) return;
    const u = new SpeechSynthesisUtterance(texto);
    u.lang = "pt-BR";
    u.rate = 0.96;
    const voz = window.speechSynthesis
      .getVoices()
      .find((v) => v.lang.toLowerCase().replace("_", "-").startsWith("pt-br"));
    if (voz) u.voice = voz;
    u.onstart = () => setFalando(true);
    u.onend = () => setFalando(false);
    u.onerror = () => setFalando(false);
    window.speechSynthesis.speak(u);
  }

  useEffect(() => () => parar(), []);

  const resultadoRef = useRef<HTMLElement | null>(null);
  useEffect(() => {
    if (respondida) {
      resultadoRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [respondida]);

  const q = questoes[idx];
  const certa = q.alternativas.find((a) => a.correta)!;

  useEffect(() => {
    if (!aviso) return;
    const t = setTimeout(() => setAviso(null), 3500);
    return () => clearTimeout(t);
  }, [aviso]);

  useEffect(() => {
    if (tentativas.length === 0) return;
    try {
      localStorage.setItem("jm:tentativas", JSON.stringify(tentativas));
    } catch {
      /* armazenamento indisponível: ignora */
    }
  }, [tentativas]);

  function alternarRisco(a: Alternativa) {
    if (respondida) return;
    const jaRiscada = riscadas.includes(a.letra);
    if (jaRiscada) {
      setRiscadas(riscadas.filter((l) => l !== a.letra));
      return;
    }
    setRiscadas([...riscadas, a.letra]);
    if (marcada === a.letra) setMarcada(null);
    if (dicaAoRiscar) {
      setAviso(
        a.correta
          ? {
              texto: `Cuidado: a ${a.letra} está correta. Releia o enunciado antes de descartar.`,
              tom: "alerta",
            }
          : {
              texto: `Boa. A ${a.letra} realmente está errada.`,
              tom: "ok",
            },
      );
    }
  }

  function marcar(a: Alternativa) {
    if (respondida || riscadas.includes(a.letra)) return;
    setMarcada(a.letra);
  }

  function responder() {
    if (!marcada || !confianca) return;
    const acertou = marcada === certa.letra;
    setTentativas((t) => [
      ...t,
      {
        questaoId: q.id,
        marcada,
        correta: acertou,
        riscadas,
        riscouACerta: riscadas.includes(certa.letra),
        confianca,
      },
    ]);
    setAviso(null);
    setAbertas(acertou ? [certa.letra] : [marcada, certa.letra]);
    setRespondida(true);
    if (!acertou && vozAtiva) {
      const alt = q.alternativas.find((a) => a.letra === marcada)!;
      falar(roteiroDeFala(q, alt, certa, confianca), q.audioErro);
    }
  }

  function ouvirDeNovo() {
    if (!marcada || !confianca) return;
    const alt = q.alternativas.find((a) => a.letra === marcada)!;
    falar(roteiroDeFala(q, alt, certa, confianca), q.audioErro);
  }

  function proxima() {
    parar();
    if (idx + 1 >= questoes.length) {
      setFim(true);
      return;
    }
    setIdx(idx + 1);
    setRiscadas([]);
    setMarcada(null);
    setConfianca(null);
    setRespondida(false);
    setAbertas([]);
    setAviso(null);
    window.scrollTo({ top: 0 });
  }

  function recomecar() {
    parar();
    setIdx(0);
    setRiscadas([]);
    setMarcada(null);
    setConfianca(null);
    setRespondida(false);
    setAbertas([]);
    setTentativas([]);
    setAviso(null);
    setFim(false);
    window.scrollTo({ top: 0 });
  }

  function alternarAberta(letra: string) {
    setAbertas((a) =>
      a.includes(letra) ? a.filter((l) => l !== letra) : [...a, letra],
    );
  }

  if (fim) {
    const acertos = tentativas.filter((t) => t.correta).length;
    const riscouCerta = tentativas.filter((t) => t.riscouACerta).length;
    const chutesCertos = tentativas.filter(
      (t) => t.correta && t.confianca === "chute",
    ).length;
    const errosComCerteza = tentativas.filter(
      (t) => !t.correta && t.confianca === "certeza",
    ).length;
    return (
      <main className="tela">
        <div className="marca">
          jurídico <strong>mastigado</strong>
        </div>
        <section className="resumo">
          <h1>Rodada concluída</h1>
          <p className="placar">
            {acertos} de {tentativas.length}
          </p>
          <ul className="insights">
            <li>
              Você riscou a alternativa certa em <b>{riscouCerta}</b> questão(ões).
            </li>
            <li>
              Acertos no chute: <b>{chutesCertos}</b>. Revise esses temas.
            </li>
            <li>
              Erros com certeza: <b>{errosComCerteza}</b>. São os mais
              perigosos.
            </li>
          </ul>
          <p className="nota">
            No produto final, essas questões entram no seu caderno de erros e
            voltam para revisão nos dias certos.
          </p>
        </section>
        <div className="barra-acao">
          {novaRodadaHref ? (
            <a className="botao botao-link" href={novaRodadaHref}>
              Nova rodada
            </a>
          ) : (
            <button className="botao" onClick={recomecar}>
              Refazer rodada
            </button>
          )}
        </div>
      </main>
    );
  }

  const acertou = marcada === certa.letra;
  const progresso = ((idx + (respondida ? 1 : 0)) / questoes.length) * 100;
  const riscouACerta = riscadas.includes(certa.letra);
  const podeResponder = !!marcada && !!confianca;

  // alternativa marcada primeiro, depois a certa, depois as demais
  const ordemExplicacao = respondida
    ? [...q.alternativas].sort((a, b) => {
        const peso = (x: Alternativa) =>
          x.letra === marcada ? 0 : x.correta ? 1 : 2;
        return peso(a) - peso(b) || a.letra.localeCompare(b.letra);
      })
    : [];

  return (
    <main className="tela">
      <header className="topo">
        <div className="progresso" aria-label={`Questão ${idx + 1} de ${questoes.length}`}>
          <div className="progresso-barra" style={{ width: `${progresso}%` }} />
        </div>
        <span className="contador">
          {idx + 1}/{questoes.length}
        </span>
        <button
          className={`dica ${vozAtiva ? "dica-on" : ""}`}
          onClick={() => {
            if (vozAtiva) parar();
            setVozAtiva(!vozAtiva);
          }}
          aria-pressed={vozAtiva}
          title="A capivara fala quando você errar"
        >
          {vozAtiva ? "🔊" : "🔇"} Voz
        </button>
        <button
          className={`dica ${dicaAoRiscar ? "dica-on" : ""}`}
          onClick={() => setDicaAoRiscar(!dicaAoRiscar)}
          aria-pressed={dicaAoRiscar}
          title="Mostra um aviso quando você risca uma alternativa"
        >
          <Tesoura ativa={dicaAoRiscar} /> Dica
        </button>
      </header>

      <div className="etiquetas">
        <span className="etiqueta">{q.disciplina}</span>
        {q.tema && <span className="etiqueta etiqueta-suave">{q.tema}</span>}
        <span className="etiqueta etiqueta-suave">{q.origem ?? "Questão de exemplo"}</span>
      </div>

      <p className="enunciado">{q.enunciado}</p>

      <ul className="alternativas">
        {q.alternativas.map((a) => {
          const riscada = riscadas.includes(a.letra);
          const sel = marcada === a.letra;
          let estado = "";
          if (respondida) {
            if (a.correta) estado = "certa";
            else if (sel) estado = "errada";
          } else if (sel) estado = "sel";
          return (
            <li key={a.letra} className="alt-linha">
              <button
                className={`alt ${estado} ${riscada ? "riscada" : ""}`}
                onClick={() => marcar(a)}
                disabled={respondida}
                aria-pressed={sel}
              >
                <span className="letra">{a.letra}</span>
                <span className="alt-texto">{a.texto}</span>
              </button>
              <button
                className={`tesoura ${riscada ? "tesoura-on" : ""}`}
                onClick={() => alternarRisco(a)}
                disabled={respondida}
                aria-label={
                  riscada
                    ? `Desfazer risco da alternativa ${a.letra}`
                    : `Riscar alternativa ${a.letra}`
                }
              >
                <Tesoura ativa={riscada} />
              </button>
            </li>
          );
        })}
      </ul>

      {!respondida && (
        <section className="confianca">
          <p className="confianca-titulo">Quão seguro você está?</p>
          <div className="confianca-opcoes">
            {CONFIANCA.map((c) => (
              <button
                key={c.valor}
                className={`chip ${confianca === c.valor ? "chip-on" : ""}`}
                onClick={() => setConfianca(c.valor)}
                aria-pressed={confianca === c.valor}
              >
                <span aria-hidden="true">{c.emoji}</span> {c.rotulo}
              </button>
            ))}
          </div>
        </section>
      )}

      {respondida && (
        <section
          ref={resultadoRef}
          className={`resultado ${acertou ? "res-ok" : "res-erro"}`}
        >
          <h2>
            {acertou
              ? "Você acertou."
              : `Você marcou a ${marcada}. A certa é a ${certa.letra}.`}
          </h2>

          {!acertou && confianca && (
            <div className="capivara">
              <img
                src="/mascote/capivara-emblema.png"
                alt="Capivara, mascote do Jurídico Mastigado"
                className={`capivara-img ${falando ? "falando" : ""}`}
                width={64}
                height={64}
              />
              <div className="balao">
                <p>{aberturaDaCapivara(confianca)}</p>
                <button className="ouvir" onClick={falando ? parar : ouvirDeNovo}>
                  {falando ? "⏹ Parar" : "▶ Ouvir de novo"}
                </button>
              </div>
            </div>
          )}

          {riscouACerta && (
            <p className="alerta-risco">
              ✂️ Você tinha riscado a alternativa certa ({certa.letra}). Veja
              abaixo por que ela está correta.
            </p>
          )}

          {q.resumo && <p className="resumo-frase">{q.resumo}</p>}
          {!q.alternativas.some((a) => a.explicacao) && (
            <p className="sem-exp">
              O gabarito acima é o definitivo da banca. A explicação desta questão
              ainda está em preparação.
            </p>
          )}
          {confianca && (
            <p className="leitura">{leituraDaConfianca(acertou, confianca)}</p>
          )}

          <h3>Alternativa por alternativa</h3>
          <ul className="explicacoes">
            {ordemExplicacao.map((a) => {
              const aberta = abertas.includes(a.letra);
              const foiRiscada = riscadas.includes(a.letra);
              const foiMarcada = marcada === a.letra;
              return (
                <li
                  key={a.letra}
                  className={`exp ${a.correta ? "exp-certa" : "exp-errada"}`}
                >
                  <button
                    className="exp-cab"
                    onClick={() => alternarAberta(a.letra)}
                    aria-expanded={aberta}
                  >
                    <span className="exp-letra">{a.letra}</span>
                    <span className="exp-rotulos">
                      <b>{a.correta ? "Certa" : "Errada"}</b>
                      {foiMarcada && <i>você marcou</i>}
                      {foiRiscada && <i>você riscou</i>}
                    </span>
                    <span className="seta" aria-hidden="true">
                      {aberta ? "−" : "+"}
                    </span>
                  </button>
                  {aberta && (
                    <div className="exp-corpo">
                      <p className="exp-alt">{a.texto}</p>
                      <p>{a.explicacao ?? "Explicação em preparação."}</p>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>

          {q.fundamento && q.fundamento.length > 0 && (
            <div className="fundamento">
              <b>Fundamento</b>
              <ul>
                {q.fundamento.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </div>
          )}

          <button
            className="reportar"
            onClick={() =>
              setReportadas((r) => (r.includes(q.id) ? r : [...r, q.id]))
            }
            disabled={reportadas.includes(q.id)}
          >
            {reportadas.includes(q.id)
              ? "Obrigado, vamos revisar esta questão."
              : "⚠️ Achou algo errado ou desatualizado? Reportar questão"}
          </button>
        </section>
      )}

      {aviso && (
        <div className={`aviso aviso-${aviso.tom}`} role="status">
          {aviso.texto}
        </div>
      )}

      <div className="barra-acao">
        {!respondida ? (
          <button className="botao" onClick={responder} disabled={!podeResponder}>
            {!marcada
              ? "Marque uma alternativa"
              : !confianca
                ? "Diga o quão seguro você está"
                : "Responder"}
          </button>
        ) : (
          <button className="botao" onClick={proxima}>
            {idx + 1 >= questoes.length ? "Ver resultado" : "Próxima"}
          </button>
        )}
      </div>
    </main>
  );
}
