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
