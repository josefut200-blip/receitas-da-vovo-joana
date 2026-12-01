import {Editorial} from '../editorial';
import {local,metadataFor} from '../seo';
import {AnalyticsPreferencesButton} from '../analytics-consent';
export const metadata=metadataFor('Privacidade','Saiba como funcionam os favoritos, o contato e a medição opcional de visitas.','/privacidade/');
export default function Privacy(){
  return <Editorial><h1>Política de Privacidade</h1><div className="seo-prose">
    <p><strong>Responsável:</strong> Receitas da Vovó Joana. Para dúvidas, solicitações ou assuntos relacionados a dados pessoais, escreva para <a href="mailto:mundosom200@gmaill.com">mundosom200@gmaill.com</a>.</p>
    <h2>Favoritos e informações do navegador</h2><p>Os favoritos são guardados no armazenamento local do seu navegador para que você encontre as receitas ao voltar. Você pode removê-los no site ou limpar os dados do site no navegador.</p>
    <h2>Medição de visitas</h2>
    <p>O site oferece medição opcional com Google Analytics 4 para entender quais páginas são acessadas. Ela só é ativada depois que você escolhe “Aceitar medição” no aviso. Se escolher “Recusar”, a medição não será ativada; se mudar de ideia depois, novas medições serão interrompidas neste navegador. Sua escolha fica salva no armazenamento local do navegador.</p>
    <p>Quando autorizada, a medição registra visualizações de página e envia ao Google informações de navegação associadas, como endereço e título da página. Eventos extras de rolagem, cliques, vídeos e interações com formulários estão desativados. O código do site não envia ao Analytics a lista de favoritos nem o texto digitado neles. Consulte também a <a href="https://policies.google.com/privacy?hl=pt-BR" target="_blank" rel="noreferrer">Política de Privacidade do Google</a>.</p>
    <p><AnalyticsPreferencesButton /></p>
    <h2>Contato</h2><p>Quando o formulário de contato estiver habilitado, nome, e-mail e mensagem serão enviados ao provedor configurado para encaminhar e responder à sua solicitação. Evite enviar dados sensíveis.</p>
    <h2>Publicidade</h2><p>Esta versão não inclui código do Google AdSense.</p>
    <h2>Direitos e solicitações</h2><p>Use o <a href={local('/contato/')}>canal de contato</a> quando disponível para perguntas sobre dados pessoais, acesso, correção ou exclusão.</p>
  </div></Editorial>;
}
