import {Editorial} from '../editorial';
import {local,metadataFor} from '../seo';
export const metadata=metadataFor('Termos de Uso','Condições de uso da Edição Ilustrada e orientações para utilizar as receitas.','/termos/');
export default function Terms(){
  return <Editorial><h1>Termos de Uso</h1><div className="seo-prose">
    <h2>Uso das receitas</h2><p>As receitas e dicas foram reunidas para consulta culinária. Tempos e resultados podem variar conforme os ingredientes, a forma e o equipamento usados.</p>
    <h2>Correções e sugestões</h2><p>Se encontrar um erro na lista de ingredientes ou no modo de preparo, use a <a href={local('/contato/')}>página de contato</a> quando o envio estiver disponível.</p>
    <h2>Favoritos</h2><p>As receitas salvas ficam no navegador usado e podem desaparecer se os dados do site forem apagados.</p>
  </div></Editorial>;
}
