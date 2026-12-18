// Configuração comercial. O preço fica aqui; o resto vem de variáveis de ambiente.
export const PRECO = "R$ 67,00";

// Link de checkout da plataforma de pagamento (Kiwify, Hotmart, Eduzz...).
// Variável NEXT_PUBLIC_*: precisa existir ANTES do build.
export const CHECKOUT_URL = process.env.NEXT_PUBLIC_CHECKOUT_URL ?? "";

// Duração do acesso em meses a partir da compra. Vazio ou 0 = não exibe nem limita.
export const ACESSO_MESES = Number(process.env.ACESSO_MESES) || 0;
