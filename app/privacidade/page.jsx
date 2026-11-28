import {Editorial} from '../editorial';
import {local,metadataFor} from '../seo';
export const metadata=metadataFor('Privacidade','Saiba como esta edição usa armazenamento local e como funciona o formulário de contato.','/privacidade/');
export default function Privacy(){
  return <Editorial><h1>Política de Privacidade</h1><div className="seo-prose">
    <p><strong>Responsável:</strong> Receitas da Vovó Joana. Para dúvidas, solicitações ou assuntos relacionados a dados pessoais, escreva para <a href="mailto:mundosom200@gmaill.com">mundosom200@gmaill.com</a>.</p>
    <h2>Favoritos e informações do navegador</h2><p>Os favoritos são guardados no armazenamento local do seu navegador para que você encontre as receitas ao voltar. Você pode removê-los no site ou limpar os dados do site no navegador.</p>
    <h2>Contato</h2><p>Quando o formulário de contato estiver habilitado, nome, e-mail e mensagem serão enviados ao provedor configurado para encaminhar e responder à sua solicitação. Evite enviar dados sensíveis.</p>
    <h2>Publicidade</h2><p>Esta versão não inclui código do Google AdSense. Se publicidade ou medição forem ativadas, a política precisará informar os provedores, as finalidades e as opções aplicáveis aos visitantes.</p>
    <h2>Direitos e solicitações</h2><p>Use o <a href={local('/contato/')}>canal de contato</a> quando disponível para perguntas sobre dados pessoais, acesso, correção ou exclusão.</p>
  </div></Editorial>;
}
