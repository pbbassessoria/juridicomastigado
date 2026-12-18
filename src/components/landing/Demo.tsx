"use client";

import { useState } from "react";

type Letra = "A" | "B" | "C" | "D";
type Conf = "certeza" | "dúvida" | "chute";

const ALTS: { k: Letra; texto: string }[] = [
  { k: "A", texto: "continua absolutamente incapaz até completar 18 anos." },
  { k: "B", texto: "torna-se capaz para os atos da vida civil, sem necessidade de homologação judicial." },
  { k: "C", texto: "só pode praticar atos com a assistência dos pais." },
  { k: "D", texto: "depende de sentença judicial para a emancipação produzir efeitos." },
];

const EX: Record<Letra, { ok: boolean; t: string; x: string; ref: string }> = {
  A: { ok: false, t: "Errada", x: "Com a emancipação, Júlia deixa de ser incapaz. Sem ela, aos 16 anos seria só relativamente incapaz (art. 4º, I, CC). Absolutamente incapazes são os menores de 16 (art. 3º).", ref: "CC, arts. 3º, 4º e 5º" },
  B: { ok: true, t: "Certa", x: "A concessão pelos pais, por instrumento público, dispensa homologação judicial quando o menor tem 16 anos completos. A incapacidade cessa.", ref: "CC, art. 5º, parágrafo único, I" },
  C: { ok: false, t: "Errada", x: "Assistência é o regime do relativamente incapaz. A emancipação faz cessar a incapacidade, então não há assistência a prestar.", ref: "CC, arts. 4º, I e 5º, p. único" },
  D: { ok: false, t: "Errada", x: "A sentença só entra quando a emancipação é pedida ao juiz, na hipótese de tutela. Se os pais concedem, basta o instrumento público.", ref: "CC, art. 5º, parágrafo único, I" },
};

function aviso(sel: Letra, conf: Conf, cutRight: boolean): string {
  const hit = EX[sel].ok;
  if (cutRight) return "⚠️ Aviso de raciocínio: você riscou a alternativa certa (B). Releia o art. 5º, parágrafo único, I: foi ali que o raciocínio escorregou.";
  if (hit && conf === "chute") return "🎲 Acertou, mas marcou chute. Esse acerto é frágil e vai para a sua revisão.";
  if (hit && conf === "dúvida") return "🤔 Acertou com dúvida. Vale reler o artigo abaixo.";
  if (hit) return "✅ Acertou com certeza. Acerto firme.";
  if (conf === "certeza") return "🔥 Errou com certeza. Esse é o tipo de erro que mais importa: ele entra no caderno de revisão.";
  return "📓 Errou, e tudo bem. Veja por que a sua alternativa não servia.";
}

export default function Demo() {
  const [sel, setSel] = useState<Letra | null>(null);
  const [cut, setCut] = useState<Set<Letra>>(new Set());
  const [conf, setConf] = useState<Conf | null>(null);
  const [done, setDone] = useState(false);

  const reset = () => { setSel(null); setCut(new Set()); setConf(null); setDone(false); };
  const toggleCut = (k: Letra) => {
    const n = new Set(cut);
    if (n.has(k)) n.delete(k); else { n.add(k); if (sel === k) setSel(null); }
    setCut(n);
  };
  const pick = (k: Letra) => {
    setSel(k);
    if (cut.has(k)) { const n = new Set(cut); n.delete(k); setCut(n); }
  };

  return (
    <div className="lp-phone">
      <div className="lp-screen">
        <div className="lp-ph-top"><span className="lp-tag">Direito Civil</span><span>Questão de exemplo</span></div>
        {!done ? (
          <div>
            <p className="lp-q">Júlia, de 16 anos completos, foi emancipada por seus pais, por instrumento público. Nessa situação, Júlia:</p>
            {ALTS.map((a) => (
              <div key={a.k} className={`lp-alt${sel === a.k ? " lp-sel" : ""}${cut.has(a.k) ? " lp-cut" : ""}`}>
                <button className="lp-pick" type="button" onClick={() => pick(a.k)}><b>{a.k}</b><span>{a.texto}</span></button>
                <button className="lp-cutbtn" type="button" aria-label={`Riscar alternativa ${a.k}`} onClick={() => toggleCut(a.k)}>✂</button>
              </div>
            ))}
            <div className="lp-conf"><small>Qual o seu nível de confiança?</small>
              {(["certeza", "dúvida", "chute"] as Conf[]).map((c) => (
                <button key={c} type="button" className={conf === c ? "lp-on" : ""} onClick={() => setConf(c)}>{c[0].toUpperCase() + c.slice(1)}</button>
              ))}
            </div>
            <button className="lp-go" type="button" disabled={!(sel && conf)} onClick={() => setDone(true)}>Responder</button>
            <p className="lp-hint">Toque na alternativa para marcar. Use ✂ para riscar as que você descarta.</p>
          </div>
        ) : (
          <div className="lp-expl" style={{ display: "block" }}>
            <div className="lp-warn" style={{ display: "block" }}>{aviso(sel!, conf!, cut.has("B"))}</div>
            {(Object.keys(EX) as Letra[]).map((k) => (
              <div key={k} className={`lp-ex ${EX[k].ok ? "lp-right" : "lp-wrong"}${k === sel ? " lp-mine" : ""}`}>
                <strong>{k === sel ? "Você marcou · " : ""}{k} · {EX[k].t}</strong>{EX[k].x}<br /><em>{EX[k].ref}</em>
              </div>
            ))}
            <button className="lp-again" type="button" onClick={reset}>↺ Tentar de novo</button>
          </div>
        )}
      </div>
    </div>
  );
}
