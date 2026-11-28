import {Editorial} from '../editorial';
import {local,metadataFor} from '../seo';
import ContactForm from './form';
export const metadata=metadataFor('Contato','Página de contato e sugestões de receitas da Vovó Joana.','/contato/');
export default function Contact(){
  return <Editorial><h1>Carta para a Vovó</h1><p>Este espaço é para sugestões de pratos, dúvidas sobre o preparo e correções de receitas.</p>
    <ContactForm/><p><a href={local('/privacidade/')}>Como tratamos os dados de contato</a></p>
  </Editorial>;
}
