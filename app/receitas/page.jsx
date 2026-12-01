import {receitas,categorias} from '../../data/receitas';
import {Editorial} from '../editorial';
import {local,metadataFor} from '../seo';
import Filters from './filters';

export const metadata=metadataFor('Receitas caseiras e de Natal','Encontre receitas caseiras por nome, ingrediente ou categoria, com ingredientes e modo de preparo. Confira também o especial com 20 receitas para a ceia de Natal.','/receitas/');
export default function Recipes(){
  return <Editorial><h1>Receitas caseiras</h1><p>Escolha um prato para o café, o almoço ou a sobremesa.</p>
    <aside className="natal-callout"><p className="seo-label">Especial de dezembro</p><h2>20 novas receitas de Natal</h2><p>Clássicos da ceia, acompanhamentos e sobremesas refrescantes para reunir a família.</p><a className="seo-button" href={local('/categorias/natal/')}>Ver o especial de Natal</a></aside>
    <nav className="seo-chips" aria-label="Categorias">{categorias.map(c=><a key={c.slug} href={local('/categorias/'+c.slug+'/')}>{c.titulo}</a>)}</nav>
    <Filters entries={receitas} categories={categorias}/>
  </Editorial>;
}
