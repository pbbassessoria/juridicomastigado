// Configuração comercial. O preço fica aqui; o resto vem de variáveis de ambiente.
export const PRECO = "R$ 67,00";

// Link de checkout na Kiwify. É um link público de venda, então pode ficar no código.
// Para trocar sem mexer no código, defina NEXT_PUBLIC_CHECKOUT_URL antes do build.
export const CHECKOUT_URL =
  process.env.NEXT_PUBLIC_CHECKOUT_URL || "https://pay.kiwify.com.br/q66PvIU";

// Duração do acesso em meses a partir da compra. Vazio ou 0 = não exibe nem limita.
export const ACESSO_MESES = Number(process.env.ACESSO_MESES) || 0;
