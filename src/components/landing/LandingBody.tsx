import { CHECKOUT_URL, PRECO, ACESSO_MESES } from "../../config";
import Demo from "./Demo";

export default function LandingBody() {
  return (
    <>
<nav>
  <div className="lp-wrap">
    <a href="#topo" aria-label="Jurídico Mastigado"><img src="/landing/logo.png" alt="Jurídico Mastigado" /></a>
    <div className="lp-links">
      <a href="#como">Como funciona</a>
      <a href="#recursos">Recursos</a>
      <a href="#duvidas">Dúvidas</a>
      <a href="/entrar" className="lp-login">Área do membro</a>
      <a className="lp-btn" href={CHECKOUT_URL || "#comprar"}>Quero meu acesso</a>
    </div>
  </div>
</nav>

<header className="lp-hero" id="topo">
  <div className="lp-blob lp-b1"></div><div className="lp-blob lp-b2"></div>
  <div className="lp-wrap lp-grid">
    <div>
      <span className="lp-eyebrow">Questões da 1ª fase da OAB</span>
      <h1>Pare de errar a <em>mesma questão</em> duas vezes.</h1>
      <p className="lp-lead">O gabarito diz qual é a certa. Aqui você descobre <strong>por que a outra, a que você marcou, estava errada</strong>, com o artigo de lei na mão e o erro voltando para revisão.</p>
      <div className="lp-buy-row"><a className="lp-btn" href={CHECKOUT_URL || "#comprar"}>Quero meu acesso</a><a className="lp-btn lp-ghost" href="#como">Ver como funciona</a></div>
      <p className="lp-fine">Pagamento único de {PRECO} · acesso liberado no e-mail da compra. Já é membro? <a href="/entrar">Entrar</a>.</p>
    </div>

    <div style={{position: "relative"}}>
      <span className="lp-sticker lp-s1">teste aqui 👇</span>
      <div className="lp-capi-hero"><div className="lp-bubble">Bora mastigar?</div><img src="/landing/capi.png" alt="Capi, a capivara mascote do Jurídico Mastigado, de óculos, gravata, tesoura e livro" /></div>
      <span className="lp-sticker lp-s2">dá pra riscar ✂</span>
      <Demo />
      <p className="lp-demo-note">Exemplo ilustrativo, criado para esta página. Não é questão de prova.</p>
    </div>
  </div>
</header>

<div className="lp-strip-w"><div className="lp-strip" aria-hidden="true"><div className="lp-track">
  <span>Cada alternativa explicada</span><span>Cada erro revisado</span><span>Artigo de lei em toda explicação</span><span>Feito primeiro para o celular</span><span>Direito mastigado</span>
  <span>Cada alternativa explicada</span><span>Cada erro revisado</span><span>Artigo de lei em toda explicação</span><span>Feito primeiro para o celular</span><span>Direito mastigado</span>
</div></div></div>

<section id="problema">
  <div className="lp-wrap">
    <div className="lp-center lp-reveal">
      <img className="lp-capi-av" src="/landing/capi-avatar.png" alt="Capi" /><br /><span className="lp-eyebrow">O problema</span>
      <h2>Você resolve, erra, vê o gabarito e segue em frente.</h2>
      <p className="lp-lead">É assim que a maior parte das plataformas funciona. E é assim que o mesmo erro volta na prova.</p>
    </div>
    <div className="lp-pains">
      <div className="lp-pain lp-t1 lp-reveal"><div className="lp-n">01</div><h3>O comentário só fala da certa</h3><p>A explicação conta por que a alternativa correta está certa. Quase nunca diz por que a <em>sua</em> estava errada, que é a dúvida que ficou.</p></div>
      <div className="lp-pain lp-reveal"><div className="lp-n">02</div><h3>Quem erra raramente volta</h3><p>A questão errada some no meio de milhares. Sem revisão, o erro de hoje é o erro da prova.</p></div>
      <div className="lp-pain lp-t3 lp-reveal"><div className="lp-n">03</div><h3>Acerto chutado parece acerto firme</h3><p>Acertar no chute e errar com certeza contam igual. Você não vê a diferença, e é ela que mostra o que estudar.</p></div>
    </div>
  </div>
</section>

<section className="lp-steps" id="como">
  <div className="lp-wrap">
    <div className="lp-reveal">
      <span className="lp-eyebrow">Como funciona</span>
      <h2>Três passos. Nenhum erro some sem ser entendido.</h2>
    </div>
    <div className="lp-step-list">
      <div className="lp-step lp-reveal">
        <div className="lp-num">1</div>
        <h3>Resolva riscando</h3>
        <p>Resolva questões reais e risque as alternativas que você descarta. Dá para marcar também o quanto você tem de certeza.</p>
        <div className="lp-mini">
          <div className="lp-row lp-x"><b>A</b><span>Alternativa descartada</span></div>
          <div className="lp-row"><b>B</b><span>Alternativa marcada</span><small>CERTEZA</small></div>
          <div className="lp-row lp-x"><b>C</b><span>Outra descartada</span></div>
        </div>
      </div>
      <div className="lp-step lp-reveal">
        <div className="lp-num">2</div>
        <h3>Entenda cada alternativa</h3>
        <p>Veja por que cada uma está certa ou errada, com o artigo de lei. A que você marcou aparece em destaque.</p>
        <div className="lp-mini">
          <div className="lp-row lp-r"><b>A</b><span>Errada · art. 4º, I, CC</span><small>VOCÊ</small></div>
          <div className="lp-row lp-g"><b>B</b><span>Certa · art. 5º, p. único</span></div>
          <div className="lp-row lp-r"><b>C</b><span>Errada · incapacidade cessa</span></div>
        </div>
      </div>
      <div className="lp-step lp-reveal">
        <div className="lp-num">3</div>
        <h3>Revise no caderno</h3>
        <p>Seus erros vão para o caderno e voltam no momento certo, antes de você esquecer. <span style={{color: "var(--gold-l)", fontWeight: "700"}}>Em desenvolvimento.</span></p>
        <div className="lp-mini">
          <small style={{fontWeight: "700", color: "var(--muted)"}}>PRÓXIMAS REVISÕES</small>
          <div className="lp-cal"><i className="lp-b"></i><i></i><i className="lp-a"></i><i></i><i></i><i className="lp-a"></i><i></i><i></i><i className="lp-b"></i><i></i><i></i><i className="lp-a"></i><i></i><i></i></div>
        </div>
      </div>
    </div>
  </div>
</section>

<section id="recursos">
  <div className="lp-wrap">
    <div className="lp-center lp-reveal">
      <span className="lp-eyebrow">Diferenciais</span>
      <h2>Feito para quem quer entender, não só conferir.</h2>
      <p className="lp-lead">O que já está no protótipo e o que vem a seguir, sem enrolação.</p>
    </div>
    <div className="lp-feat-grid">
      <div className="lp-feat lp-reveal"><div className="lp-ic">✂️</div><h3>Explicação por alternativa</h3><p>Todas as alternativas comentadas, com destaque para a que você marcou.</p><span className="lp-badge lp-now">No protótipo</span></div>
      <div className="lp-feat lp-reveal"><div className="lp-ic">🚦</div><h3>Aviso de raciocínio</h3><p>Se você riscou a alternativa certa, o sistema avisa e explica onde o raciocínio escorregou.</p><span className="lp-badge lp-now">No protótipo</span></div>
      <div className="lp-feat lp-reveal"><div className="lp-ic">🎯</div><h3>Marcador de confiança</h3><p>Certeza, dúvida ou chute. Separa o acerto frágil do acerto firme.</p><span className="lp-badge lp-now">No protótipo</span></div>
      <div className="lp-feat lp-reveal"><div className="lp-ic">📖</div><h3>Artigo de lei em cada explicação</h3><p>A fonte à vista para você conferir, em vez de confiar às cegas.</p><span className="lp-badge lp-now">No protótipo</span></div>
      <div className="lp-feat lp-reveal"><div className="lp-ic">🚩</div><h3>Botão “reportar erro”</h3><p>Achou algo estranho? Avise. A equipe faz a revisão jurídica.</p><span className="lp-badge lp-now">No protótipo</span></div>
      <div className="lp-feat lp-reveal"><div className="lp-ic">📓</div><h3>Caderno de erros</h3><p>Suas questões erradas guardadas e organizadas para revisão.</p><span className="lp-badge lp-soon">Em breve</span></div>
      <div className="lp-feat lp-reveal"><div className="lp-ic">🔁</div><h3>Repetição espaçada</h3><p>O erro volta no momento certo, perto de você esquecer.</p><span className="lp-badge lp-soon">Em breve</span></div>
      <div className="lp-feat lp-reveal"><div className="lp-ic">📊</div><h3>Diagnóstico por matéria</h3><p>Veja em quais matérias você mais erra e onde vale gastar tempo.</p><span className="lp-badge lp-soon">Em breve</span></div>
      <div className="lp-feat lp-reveal"><div className="lp-ic">🧭</div><h3>Plano de estudo adaptativo</h3><p>Um roteiro que se ajusta ao seu desempenho.</p><span className="lp-badge lp-soon">Em desenvolvimento</span></div>
      <div className="lp-feat lp-reveal"><div className="lp-ic">⏱️</div><h3>Simulados cronometrados</h3><p>Treino com relógio, no ritmo da prova.</p><span className="lp-badge lp-soon">Em desenvolvimento</span></div>
    </div>
    <div className="lp-legend"><span><span className="lp-badge lp-now">No protótipo</span> já dá para ver funcionando</span><span><span className="lp-badge lp-soon">Em breve</span> estamos construindo</span></div>
  </div>
</section>

<section id="duvidas">
  <div className="lp-wrap">
    <div className="lp-center lp-reveal"><img className="lp-capi-av" src="/landing/capi-avatar.png" alt="Capi" /><br /><span className="lp-eyebrow">Perguntas frequentes</span><h2>Antes de comprar</h2></div>
    <div className="lp-faq lp-reveal">
      <details><summary>A IA erra em Direito?</summary><p>Pode errar, e por isso não confiamos só nela. As explicações usam o gabarito oficial como base, citam o artigo de lei e passam por revisão jurídica. Se mesmo assim algo parecer errado, o botão “reportar erro” leva o caso para a equipe.</p></details>
      <details><summary>Qual a diferença para as outras plataformas de questões?</summary><p>O foco aqui é entender o erro, e não só ver o gabarito. Cada alternativa é explicada, a que você marcou ganha destaque e os seus erros viram revisão.</p></details>
      <details><summary>Funciona no celular?</summary><p>Sim. O Jurídico Mastigado foi pensado primeiro para o celular, para você estudar nos intervalos do dia.</p></details>
      <details><summary>Quanto custa?</summary><p>Pagamento único de {PRECO}, sem mensalidade.{ACESSO_MESES ? ` O acesso vale por ${ACESSO_MESES} meses a partir da compra.` : ""} O pagamento é feito em ambiente seguro da plataforma de pagamento, e o direito de arrependimento do Código de Defesa do Consumidor se aplica.</p></details>
      <details><summary>Já posso usar tudo o que está na página?</summary><p>Ainda não. O protótipo já tem as questões com riscar alternativas, marcador de confiança, explicação por alternativa e aviso de raciocínio. Caderno de erros, repetição espaçada, diagnóstico, plano adaptativo e simulados estão em desenvolvimento.</p></details>
      <details><summary>Vocês garantem aprovação na OAB?</summary><p>Não, e desconfie de quem garante. O que oferecemos é uma forma de estudar com mais eficiência: entender cada erro e revisar no momento certo.</p></details>
      <details><summary>Como entro depois de comprar?</summary><p>O acesso é ligado ao e-mail que você usa na compra. Em “Entrar”, você digita esse e-mail e recebe um link para acessar. Sem compra aprovada, o acesso não é liberado. Seus dados são tratados conforme a <a href="/privacidade" style={{color: "var(--wine)"}}>política de privacidade</a>.</p></details>
    </div>
  </div>
</section>

<section className="lp-final" id="lista">
  <div className="lp-crumbs"></div>
  <div className="lp-wrap lp-reveal" style={{position: "relative"}}>
    <img className="lp-capi-final" src="/landing/capi.png" alt="Capi, a capivara mascote" />
    <h2>Direito mastigado: você entende o porquê, não só o gabarito.</h2>
    <p className="lp-lead">Pagamento único, sem mensalidade. Você compra, usa o e-mail da compra para entrar e começa a estudar.</p>
    <a className="lp-btn lp-gold" href={CHECKOUT_URL || "#comprar"}>Quero meu acesso</a>
    <p className="lp-fine">Pagamento único de {PRECO} · Veja a <a href="/privacidade">política de privacidade</a>.</p>
  </div>
</section>

<footer>
  <div className="lp-wrap">
    <div className="lp-top">
      <div style={{display: "flex", gap: "14px", alignItems: "center"}}><img src="/landing/logo.png" alt="Jurídico Mastigado" /><img src="/landing/capi-avatar.png" alt="Capi" style={{height: "56px", background: "none", padding: "0"}} /></div>
      <ul>
        <li><a href="/privacidade">Política de privacidade</a></li>
        <li><a href="/termos">Termos de uso</a></li>
        <li><a href="#duvidas">Perguntas frequentes</a></li>
      </ul>
    </div>
    <p className="lp-legal">© 2026 Jurídico Mastigado. Plataforma independente de estudo, sem vínculo com a OAB, a FGV ou qualquer banca examinadora. As explicações têm caráter educacional e não substituem a leitura da lei e do edital. Não prometemos aprovação em exame.</p>
  </div>
</footer>
    </>
  );
}
