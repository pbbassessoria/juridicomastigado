import type { Metadata } from "next";
import PaginaSimples from "../../components/PaginaSimples";

export const metadata: Metadata = { title: "Política de privacidade | Jurídico Mastigado" };

export default function Page() {
  return (
    <PaginaSimples doc>
      <h1>Política de privacidade</h1>
      <p className="pg-draft">Rascunho para revisão jurídica antes da divulgação. Complete com razão social, CNPJ e e-mail do responsável pelos dados.</p>
      <h2>O que coletamos</h2>
      <p>Nome, e-mail e dados da compra informados no checkout. O pagamento é processado pela plataforma de pagamento, que não repassa os dados do seu cartão. No uso da plataforma, guardamos o que for necessário para o seu acesso e para a revisão dos seus erros.</p>
      <h2>Para quê</h2>
      <p>Liberar o seu acesso, enviar o link de login, prestar suporte e melhorar o produto. Base legal: execução de contrato (LGPD, art. 7º, V) e, quando for o caso, legítimo interesse.</p>
      <h2>Compartilhamento</h2>
      <p>Não vendemos seus dados. Usamos fornecedores que os tratam só para operar o serviço: plataforma de pagamento, envio de e-mail e hospedagem.</p>
      <h2>Seus direitos</h2>
      <p>Confirmar o tratamento, acessar, corrigir, pedir a exclusão e revogar consentimentos a qualquer momento (LGPD, art. 18).</p>
      <h2>Contato</h2>
      <p>[e-mail de contato do responsável pelos dados]</p>
    </PaginaSimples>
  );
}
