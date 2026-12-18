import type { Metadata } from "next";
import PaginaSimples from "../../components/PaginaSimples";

export const metadata: Metadata = { title: "Termos de uso | Jurídico Mastigado" };

export default function Page() {
  return (
    <PaginaSimples doc>
      <h1>Termos de uso</h1>
      <p className="pg-draft">Rascunho para revisão jurídica antes da divulgação.</p>
      <h2>O serviço</h2>
      <p>O Jurídico Mastigado é uma ferramenta de estudo. O conteúdo tem finalidade educacional e não constitui aconselhamento jurídico.</p>
      <h2>Sem garantia de resultado</h2>
      <p>Não garantimos aprovação em exame ou concurso. As explicações buscam se apoiar na lei e no gabarito divulgado, mas podem conter erros: use o botão &ldquo;reportar erro&rdquo; quando encontrar algum.</p>
      <h2>Acesso pessoal</h2>
      <p>O acesso é pessoal, ligado ao e-mail da compra, e não pode ser compartilhado. Pagamento único, sem renovação automática, pelo prazo informado na página de compra. Em caso de reembolso, o acesso é encerrado.</p>
      <h2>Direito de arrependimento</h2>
      <p>Conforme o Código de Defesa do Consumidor (art. 49), compras feitas pela internet podem ser desfeitas em até 7 dias.</p>
      <h2>Vínculos</h2>
      <p>A plataforma não tem vínculo com a OAB, a FGV ou qualquer banca. O uso de questões de provas anteriores segue as regras aplicáveis de direitos autorais.</p>
    </PaginaSimples>
  );
}
