# Jurídico Mastigado

Plataforma de questões da 1ª fase da OAB com cada alternativa explicada.

## Estado atual

Protótipo da tela de resolução mobile (`src/components/Resolver.tsx`):

- riscar alternativas (tesoura) com dica opcional ao riscar
- marcador de confiança (certeza, dúvida, chute)
- aviso quando a alternativa certa foi riscada
- explicação por alternativa, com a marcada em primeiro lugar
- fundamento legal e botão de reportar erro
- resumo da rodada

As 3 questões em `src/data/questoes.ts` são **exemplos originais**, não são da FGV,
e o conteúdo jurídico precisa de revisão antes de ir ao ar.

## Rodar

```bash
npm install
npm run dev
```

## Voz da capivara

Quando o aluno erra, a capivara fala uma abertura (conforme a confiança marcada), a
explicação da alternativa marcada e a resposta certa. Hoje usa a voz do aparelho
(Web Speech API, pt-BR). Para usar áudio pré-gerado, preencha `audioErro` na questão
com a URL de um mp3: ele tem prioridade sobre a voz do aparelho.

## Site, venda e área do membro

- `/` landing de venda (pagamento único). Preço em `src/config.ts`.
- `/entrar` login por link enviado ao e-mail da compra (sem senha).
- `/questoes` a plataforma, só para membros. Reembolso derruba o acesso.
- `/api/webhook/compra` recebe o aviso da Kiwify/Hotmart/Eduzz e libera ou revoga o e-mail.
  Aceita `?signature=` (HMAC-SHA1 do corpo, formato da Kiwify, a confirmar com o envio de teste)
  ou o segredo em `?token=`. Renovação libera; reembolso, chargeback, cancelamento e atraso revogam.
  Testes da assinatura: `node --test src/lib/assinatura.test.ts`.
- `/privacidade` e `/termos`: rascunhos, precisam de revisão jurídica.

Variáveis de ambiente: veja `.env.example`. Teste local sem enviar e-mail: `EMAIL_DEV_LOG=1`
(o link de login aparece no console). Os membros ficam em `MEMBROS_ARQUIVO` (JSON); em
produção use um caminho que sobreviva aos deploys ou troque `src/lib/membros.ts` por um banco.

## Áreas do membro (OAB e Concursos)

Depois do login, `/questoes` pergunta a área:

- `/questoes/oab`: matérias da 1ª fase, data do exame e botão para resolver questões.
- `/questoes/concursos`: Polícia Penal, Polícia Civil, Brigada Militar (RS), PM, PF, PRF,
  Bombeiros, Guarda Municipal e Tribunais (`src/data/concursos.ts`).
- `/questoes/concursos/[carreira]`: o aluno informa estado, cargo, data da prova e as matérias
  em que tem mais dificuldade; o painel mostra a contagem regressiva e as matérias, com o foco
  dele em primeiro lugar.

As preferências ficam em `perfis.json`, ao lado de `membros.json` (ou em `PERFIS_ARQUIVO`).
As matérias são as típicas da carreira: o edital manda. O banco de questões de concursos ainda
não existe; `/questoes/resolver` usa 3 questões de exemplo até as provas da OAB serem carregadas.

## Banco da OAB

`src/data/oab/`: 560 questões da 1ª fase (exames 41 a 47) com gabarito definitivo, sem as anuladas.
`/questoes/oab` lista por disciplina e por exame; `/questoes/resolver?area=oab&disc=...` sorteia 10
questões. Ainda sem explicações por alternativa. Origem, método e pendências em `src/data/oab/LEIAME.md`.
