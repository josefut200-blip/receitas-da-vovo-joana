import {absolute} from './seo';
import {receitas,categorias} from '../data/receitas';
export const dynamic='force-static';
export default function sitemap(){
  return [
    '/','/receitas/','/dicas/','/sobre/','/contato/','/privacidade/','/termos/',
    ...categorias.map(c=>'/categorias/'+c.slug+'/'),
    ...receitas.map(r=>'/receitas/'+r.slug+'/')
  ].map(path=>({url:absolute(path)}));
}
