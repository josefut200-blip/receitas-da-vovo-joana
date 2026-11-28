import {receitas,categorias} from '../../data/receitas';
import {Editorial} from '../editorial';
import {local,metadataFor} from '../seo';
import Filters from './filters';

export const metadata=metadataFor('Receitas caseiras','Encontre receitas caseiras por nome, ingrediente ou categoria, com ingredientes e modo de preparo.','/receitas/');
export default function Recipes(){
  return <Editorial><h1>Receitas caseiras</h1><p>Escolha um prato para o café, o almoço ou a sobremesa.</p>
    <nav className="seo-chips" aria-label="Categorias">{categorias.map(c=><a key={c.slug} href={local('/categorias/'+c.slug+'/')}>{c.titulo}</a>)}</nav>
    <Filters entries={receitas} categories={categorias}/>
  </Editorial>;
}
